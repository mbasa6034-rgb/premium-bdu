import 'dart:async';
import 'dart:convert';
import 'dart:io';
import 'package:android_id/android_id.dart';
import 'package:crypto/crypto.dart';
import 'package:firebase_core/firebase_core.dart';
import 'package:firebase_messaging/firebase_messaging.dart';
import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:image_picker/image_picker.dart';
import 'package:open_filex/open_filex.dart';
import 'package:package_info_plus/package_info_plus.dart';
import 'package:url_launcher/url_launcher.dart';
import 'package:webview_flutter/webview_flutter.dart';

const _sec = MethodChannel('bdu/secure');
const _nat = MethodChannel('bdu/native');
void Function(String)? _onErr;

void main() {
  runZonedGuarded(() {
    WidgetsFlutterBinding.ensureInitialized();
    FlutterError.onError = (d) => _onErr?.call('${d.exception}');
    runApp(const MaterialApp(debugShowCheckedModeBanner: false, home: Shell()));
  }, (e, s) => _onErr?.call('$e'));
}

class Shell extends StatefulWidget {
  const Shell({super.key});
  @override
  State<Shell> createState() => _ShellState();
}

class _ShellState extends State<Shell> with WidgetsBindingObserver {
  late WebViewController c;
  bool ready = false, _js = false, _fcmOn = false;
  final List<Map<String, dynamic>> _q = [];
  String? _verified;
  PackageInfo? _pi;

  @override
  void initState() {
    super.initState();
    WidgetsBinding.instance.addObserver(this);
    _onErr = (m) => _emit({'t': 'err', 'm': m});
    _init();
  }

  @override
  void dispose() {
    WidgetsBinding.instance.removeObserver(this);
    super.dispose();
  }

  @override
  void didChangeAppLifecycleState(AppLifecycleState s) {
    if (s == AppLifecycleState.resumed) _emit({'t': 'resume'});
  }

  void _run(Map<String, dynamic> m) {
    c.runJavaScript('window.onNative&&window.onNative(${jsonEncode(m)})');
  }

  void _emit(Map<String, dynamic> m) {
    if (!ready || !_js) {
      _q.add(m);
      return;
    }
    _run(m);
  }

  Future<Map<String, dynamic>> _info() async {
    _pi ??= await PackageInfo.fromPlatform();
    bool n = false;
    try {
      n = await _nat.invokeMethod('notifOk') == true;
    } catch (_) {}
    return {'t': 'info', 'v': _pi!.version, 'b': int.tryParse(_pi!.buildNumber) ?? 0, 'notif': n};
  }

  Future<void> _fcm() async {
    if (_fcmOn) return;
    _fcmOn = true;
    try {
      await Firebase.initializeApp();
      final m = FirebaseMessaging.instance;
      final t = await m.getToken();
      if (t != null) _emit({'t': 'fcm', 'token': t});
      m.onTokenRefresh.listen((t) => _emit({'t': 'fcm', 'token': t}));
      FirebaseMessaging.onMessage.listen((r) => _emit({'t': 'push', 'title': r.notification?.title ?? '', 'body': r.notification?.body ?? ''}));
      FirebaseMessaging.onMessageOpenedApp.listen((r) => _emit({'t': 'open', 'to': r.data['open'] ?? 'notices'}));
      final i = await m.getInitialMessage();
      if (i != null) _emit({'t': 'open', 'to': i.data['open'] ?? 'notices'});
    } catch (_) {}
  }

  Future<Map<String, dynamic>> _dlStatus() async {
    final r = Map<String, dynamic>.from(await _nat.invokeMethod('dlstatus') as Map);
    final st = '${r['st']}';
    if (st == 'done') {
      final path = '${r['path']}';
      if (_verified != path) {
        final want = '${r['sha']}'.toLowerCase();
        if (want.isNotEmpty) {
          final got = (await sha256.bind(File(path).openRead()).first).toString();
          if (got != want) {
            try {
              File(path).deleteSync();
            } catch (_) {}
            await _nat.invokeMethod('dlclear');
            return {'t': 'dl', 'st': 'sha_bad', 'p': 100};
          }
        }
        _verified = path;
      }
    }
    return {'t': 'dl', 'st': st, 'p': r['p'] ?? 0, 'build': r['build'] ?? 0};
  }

  Future<void> _msg(String s) async {
    if (s == 'exit') {
      SystemNavigator.pop();
      return;
    }
    if (s.startsWith('secure:')) {
      try {
        await _sec.invokeMethod('set', {'on': s == 'secure:on'});
      } catch (_) {}
      return;
    }
    if (s.startsWith('copy:')) {
      await Clipboard.setData(ClipboardData(text: s.substring(5)));
      return;
    }
    if (s == 'pick') {
      final f = await ImagePicker().pickImage(source: ImageSource.gallery, maxWidth: 1280, imageQuality: 70);
      if (f == null) return;
      final b64 = base64Encode(await f.readAsBytes());
      c.runJavaScript("window.onPicked('$b64')");
      return;
    }
    Map<String, dynamic> j;
    try {
      j = jsonDecode(s) as Map<String, dynamic>;
    } catch (_) {
      return;
    }
    try {
      switch (j['a']) {
        case 'ready':
          _js = true;
          final q = List<Map<String, dynamic>>.from(_q);
          _q.clear();
          for (final m in q) {
            _run(m);
          }
          _fcm();
          break;
        case 'info':
          _emit(await _info());
          break;
        case 'perm':
          await _nat.invokeMethod('notifPerm');
          break;
        case 'dl':
          await _nat.invokeMethod('dl', {'url': j['url'], 'sha': j['sha'] ?? '', 'build': j['build'] ?? 0, 'wifi': j['wifi'] != false});
          _emit(await _dlStatus());
          break;
        case 'dlstatus':
          _emit(await _dlStatus());
          break;
        case 'install':
          final r = Map<String, dynamic>.from(await _nat.invokeMethod('dlstatus') as Map);
          if (r['st'] != 'done') break;
          if (await _nat.invokeMethod('canInstall') != true) {
            _emit({'t': 'need_unknown'});
            break;
          }
          await OpenFilex.open('${r['path']}', type: 'application/vnd.android.package-archive');
          break;
        case 'unknown':
          await _nat.invokeMethod('installSettings');
          break;
        case 'remind':
          await _nat.invokeMethod('remind', {'on': j['on'] == true, 'h': j['h'] ?? 19, 'm': j['m'] ?? 0, 'title': j['title'] ?? '', 'body': j['body'] ?? ''});
          break;
      }
    } catch (_) {}
  }

  Future<void> _init() async {
    final id = await AndroidId().getId() ?? 'unknown';
    c = WebViewController()
      ..setJavaScriptMode(JavaScriptMode.unrestricted)
      ..setBackgroundColor(const Color(0xFF1E1B4B))
      ..addJavaScriptChannel('Native', onMessageReceived: (m) => _msg(m.message))
      ..setNavigationDelegate(NavigationDelegate(
        onNavigationRequest: (req) {
          final u = req.url;
          if (u.startsWith('file:') || u.startsWith('about:') || u.startsWith('data:') || u.startsWith('blob:')) {
            return NavigationDecision.navigate;
          }
          launchUrl(Uri.parse(u), mode: LaunchMode.externalApplication);
          return NavigationDecision.prevent;
        },
        onPageFinished: (_) {
          c.runJavaScript("window.DEVICE_ID='$id';window.dispatchEvent(new Event('deviceready'));");
        },
      ))
      ..loadFlutterAsset('assets/www/splash.html');
    setState(() => ready = true);
    Future.delayed(const Duration(seconds: 5), () async {
      final u = await c.currentUrl() ?? '';
      if (u.contains('splash.html')) {
        c.loadFlutterAsset('assets/www/index.html');
      }
    });
  }

  @override
  Widget build(BuildContext context) {
    return PopScope(
      canPop: false,
      onPopInvokedWithResult: (didPop, _) async {
        if (didPop || !ready) return;
        final r = await c.runJavaScriptReturningResult('window.goBack?(window.goBack()?"1":"0"):"0"');
        if (!r.toString().contains('1')) SystemNavigator.pop();
      },
      child: Scaffold(
        backgroundColor: const Color(0xFF1E1B4B),
        body: SafeArea(
          child: ready ? WebViewWidget(controller: c) : const Center(child: CircularProgressIndicator()),
        ),
      ),
    );
  }
}
