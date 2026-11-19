package com.bdupremium.premium_bdu

import android.Manifest
import android.app.AlarmManager
import android.app.DownloadManager
import android.app.PendingIntent
import android.content.Context
import android.content.Intent
import android.content.pm.PackageManager
import android.net.Uri
import android.os.Build
import android.os.Bundle
import android.os.Environment
import android.provider.Settings
import android.view.WindowManager
import io.flutter.embedding.android.FlutterActivity
import io.flutter.embedding.engine.FlutterEngine
import io.flutter.plugin.common.MethodChannel
import java.io.File
import java.util.Calendar

class MainActivity : FlutterActivity() {
    private fun prefs() = getSharedPreferences("bdu_dl", 0)
    private fun dm() = getSystemService(Context.DOWNLOAD_SERVICE) as DownloadManager

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        window.setFlags(WindowManager.LayoutParams.FLAG_SECURE, WindowManager.LayoutParams.FLAG_SECURE)
    }

    private fun status(): Map<String, Any> {
        val p = prefs()
        val id = p.getLong("id", -1)
        val m = HashMap<String, Any>()
        m["build"] = p.getInt("build", 0)
        m["sha"] = p.getString("sha", "") ?: ""
        if (id == -1L) { m["st"] = "none"; m["p"] = 0; return m }
        val c = dm().query(DownloadManager.Query().setFilterById(id))
        if (!c.moveToFirst()) { c.close(); m["st"] = "none"; m["p"] = 0; return m }
        val st = c.getInt(c.getColumnIndexOrThrow(DownloadManager.COLUMN_STATUS))
        val got = c.getLong(c.getColumnIndexOrThrow(DownloadManager.COLUMN_BYTES_DOWNLOADED_SO_FAR))
        val tot = c.getLong(c.getColumnIndexOrThrow(DownloadManager.COLUMN_TOTAL_SIZE_BYTES))
        c.close()
        m["p"] = if (tot > 0) (got * 100 / tot).toInt() else 0
        when (st) {
            DownloadManager.STATUS_SUCCESSFUL -> {
                m["st"] = "done"
                m["path"] = File(getExternalFilesDir(Environment.DIRECTORY_DOWNLOADS), "BDU-" + p.getInt("build", 0) + ".apk").absolutePath
            }
            DownloadManager.STATUS_FAILED -> m["st"] = "failed"
            else -> m["st"] = "running"
        }
        return m
    }

    private fun startDl(url: String, wifi: Boolean, build: Int, sha: String) {
        val p = prefs()
        val old = p.getLong("id", -1)
        if (old != -1L && p.getInt("build", 0) == build && p.getString("url", "") == url && status()["st"] != "failed") return
        if (old != -1L) dm().remove(old)
        val dir = getExternalFilesDir(Environment.DIRECTORY_DOWNLOADS)
        val f = File(dir, "BDU-$build.apk")
        if (f.exists()) f.delete()
        val net = if (wifi) DownloadManager.Request.NETWORK_WIFI else (DownloadManager.Request.NETWORK_WIFI or DownloadManager.Request.NETWORK_MOBILE)
        val r = DownloadManager.Request(Uri.parse(url))
            .setTitle("BDU PREMIUM").setDescription("Update")
            .setNotificationVisibility(DownloadManager.Request.VISIBILITY_VISIBLE_NOTIFY_COMPLETED)
            .setDestinationInExternalFilesDir(this, Environment.DIRECTORY_DOWNLOADS, "BDU-$build.apk")
            .setAllowedNetworkTypes(net).setAllowedOverMetered(!wifi)
        val id = dm().enqueue(r)
        p.edit().putLong("id", id).putInt("build", build).putString("url", url).putString("sha", sha).apply()
    }

    private fun remind(on: Boolean, h: Int, mi: Int, title: String, body: String) {
        val am = getSystemService(Context.ALARM_SERVICE) as AlarmManager
        val i = Intent(this, ReminderReceiver::class.java).putExtra("t", title).putExtra("b", body)
        val pi = PendingIntent.getBroadcast(this, 7, i, PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE)
        am.cancel(pi)
        if (!on) return
        val cal = Calendar.getInstance().apply { set(Calendar.HOUR_OF_DAY, h); set(Calendar.MINUTE, mi); set(Calendar.SECOND, 0) }
        if (cal.timeInMillis <= System.currentTimeMillis()) cal.add(Calendar.DAY_OF_YEAR, 1)
        am.setInexactRepeating(AlarmManager.RTC_WAKEUP, cal.timeInMillis, AlarmManager.INTERVAL_DAY, pi)
    }

    override fun configureFlutterEngine(flutterEngine: FlutterEngine) {
        super.configureFlutterEngine(flutterEngine)
        val bm = flutterEngine.dartExecutor.binaryMessenger
        MethodChannel(bm, "bdu/secure").setMethodCallHandler { call, result ->
            if (call.method == "set") {
                val on = call.argument<Boolean>("on") ?: true
                runOnUiThread {
                    if (on) window.addFlags(WindowManager.LayoutParams.FLAG_SECURE) else window.clearFlags(WindowManager.LayoutParams.FLAG_SECURE)
                }
                result.success(true)
            } else result.notImplemented()
        }
        MethodChannel(bm, "bdu/native").setMethodCallHandler { call, result ->
            when (call.method) {
                "dl" -> {
                    startDl(call.argument<String>("url") ?: "", call.argument<Boolean>("wifi") ?: true, call.argument<Int>("build") ?: 0, call.argument<String>("sha") ?: "")
                    result.success(true)
                }
                "dlstatus" -> result.success(status())
                "dlclear" -> {
                    val id = prefs().getLong("id", -1)
                    if (id != -1L) dm().remove(id)
                    prefs().edit().clear().apply()
                    result.success(true)
                }
                "canInstall" -> result.success(if (Build.VERSION.SDK_INT >= 26) packageManager.canRequestPackageInstalls() else true)
                "installSettings" -> {
                    startActivity(Intent(Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES, Uri.parse("package:$packageName")).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK))
                    result.success(true)
                }
                "notifOk" -> result.success(Build.VERSION.SDK_INT < 33 || checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) == PackageManager.PERMISSION_GRANTED)
                "notifPerm" -> {
                    if (Build.VERSION.SDK_INT >= 33) requestPermissions(arrayOf(Manifest.permission.POST_NOTIFICATIONS), 11)
                    result.success(true)
                }
                "remind" -> {
                    remind(call.argument<Boolean>("on") ?: false, call.argument<Int>("h") ?: 19, call.argument<Int>("m") ?: 0, call.argument<String>("title") ?: "", call.argument<String>("body") ?: "")
                    result.success(true)
                }
                else -> result.notImplemented()
            }
        }
    }
}
