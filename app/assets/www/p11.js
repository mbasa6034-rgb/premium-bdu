(function(){
var W=window,D=document,B=W.BDU,S=B.S,A=B.A,R=B.R,T=B.T,esc=B.esc,SB=W.SB,I=W.I18N_DATA;
function am(){return B.am&&B.am()}
function L(k,en,a){var x=T(k);return x==k?(am()&&a?a:en):x}
function w(o,k,f){var p=o[k];if(p)o[k]=function(){var r=p.apply(this,arguments);return r&&r.then?r.then(f):f(r)}}
function ls(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){}return null}
function val(id){var e=D.getElementById(id);return e?e.value.trim():''}
function fail(){B.toast(T('err_server'))}
function ex(o){return B.fn('admin-extra',o)}
function two(a,f){if(!a._c){a._c=1;a._t=a.textContent;a.textContent='✔ ?';setTimeout(function(){a._c=0;a.textContent=a._t},2500);return}f()}

if(I&&I.en){I.en.coin_rule='1 coin per 1 study hour + 1 coin per 30 correct answers';I.am.coin_rule='1 ሳንቲም በ1 ሰዓት ጥናት + 1 ሳንቲም በ30 ትክክለኛ መልሶች'}

var rq=R.quiz;R.quiz=function(p){if(p&&Array.isArray(p.items)&&p.m!='practice')p.__s=1;return rq.apply(this,arguments)};

function nosci(r){if(r&&typeof r.h=='string')r.h=r.h.replace(/<button class="li" data-a="open_sci">[\s\S]*?<\/button>/g,'');return r}
w(R,'tools',nosci);w(R,'menu',nosci);
A.open_sci=function(){B.go('units')};

var FB={},og=B.get;
B.get=function(u){var r=og.apply(this,arguments);if(/^feedback\?/.test(String(u)))return Promise.resolve(r).then(function(x){(x||[]).forEach(function(f){FB[f.id]=f.created_at});return x});return r};
function tm(d){try{return new Date(d).toLocaleTimeString(am()?'am-ET':'en-US',{hour:'2-digit',minute:'2-digit'})}catch(e){return''}}
function fbt(r){if(!r||typeof r.h!='string')return r;var t=D.createElement('div');t.innerHTML=r.h;t.querySelectorAll('[data-rxs]').forEach(function(x){var id=(x.getAttribute('data-rxs')||'').split(':')[1],c=x.closest('.cd'),m=c&&c.querySelector('.fbx');if(m&&FB[id]&&!c.querySelector('.ftm')){var e=D.createElement('div');e.className='ftm';e.textContent=tm(FB[id]);m.after(e)}});r.h=t.innerHTML;return r}
w(R,'fb',fbt);w(R,'fbadm',fbt);

w(R,'adm_rel',function(r){if(!r||r.h==null)return r;return B.get('events?select=id,created_at,data&type=eq.release&order=created_at.desc&limit=30').catch(function(){return[]}).then(function(ev){
r.h+='<div class="cd"><h3>'+esc(L('rel_hist','Release history','የልቀት ታሪክ'))+'</h3>'+(ev.length?ev.map(function(e){return'<div class="row" style="padding:8px 0;align-items:center"><div><b>v'+esc((e.data&&e.data.version)||'?')+'</b><div class="sm">'+B.dt(e.created_at)+'</div></div><button class="bt gh sm" data-a="reldel" data-id="'+e.id+'">🗑</button></div>'}).join(''):'<div class="sm">—</div>')+'</div><button class="bt gh" style="margin-top:10px;color:#c0392b" data-a="relclr">🗑 '+esc(L('rel_clear','Delete current release','የአሁኑን ልቀት ሰርዝ'))+'</button>';return r})});
A.reldel=function(a){two(a,function(){ex({a:'reldel',id:+a.getAttribute('data-id')}).then(function(){B.refreshView()}).catch(fail)})};
A.relclr=function(a){two(a,function(){ex({a:'relclr'}).then(function(){B.toast(T('saved'));B.refreshView()}).catch(fail)})};

var PG=['about','terms','privacy'],PN={about:['About & contact','ስለ እኛ'],terms:['Terms of service','የአገልግሎት ውል'],privacy:['Privacy policy','የግላዊነት ፖሊሲ']},op=R.page;
function mdh(s){var h='',u=0;s.split('\n').forEach(function(l){l=l.trim();if(/^-\s+/.test(l)){if(!u){h+='<ul style="padding-inline-start:20px">';u=1}h+='<li>'+esc(l.replace(/^-\s+/,''))+'</li>'}else{if(u){h+='</ul>';u=0}if(/^##\s+/.test(l))h+='<h3 style="margin-top:8px">'+esc(l.replace(/^##\s+/,''))+'</h3>';else if(l)h+='<p>'+esc(l)+'</p>'}});if(u)h+='</ul>';return'<div class="cd nt" style="line-height:1.8">'+h+'</div>'}
function md2(h){var d=D.createElement('div');d.innerHTML=h;var o=[];d.querySelectorAll('h3,p,li').forEach(function(e){var t=e.textContent.trim();o.push(e.tagName=='H3'?'\n## '+t:e.tagName=='LI'?'- '+t:t)});return o.join('\n').trim()}
function row(k){return B.get('site_pages?select=body,body_am&key=eq.'+k).then(function(r){var x=r[0]||null;ls('bdu_pg_'+k,JSON.stringify(x));return x}).catch(function(){try{return JSON.parse(ls('bdu_pg_'+k)||'null')}catch(e){return null}})}
R.page=function(p){var k=p&&p.k;if(PG.indexOf(k)<0)return op.apply(this,arguments);return row(k).then(function(x){var t=x&&((am()&&x.body_am)||x.body);if(t)return{t:T(k),h:mdh(t)};return op.call(R,p)})};
w(R,'admin',function(r){if(r&&typeof r.h=='string')r.h+='<button class="li" data-a="adm" data-k="pg"><div class="avt">'+B.ic('file')+'</div><div class="b"><b>'+esc(L('adm_pg','Edit pages','ገጾችን አርም'))+'</b></div>'+B.ic('chev')+'</button>';return r});
R.adm_pg=function(){return Promise.all(PG.map(function(k){return row(k).then(function(x){if(x&&x.body)return[k,x];return Promise.resolve(op.call(R,{k:k})).then(function(r){return[k,{body:md2(r.h),body_am:(x&&x.body_am)||''}]})})})).then(function(z){return{t:L('adm_pg','Edit pages','ገጾችን አርም'),h:'<p class="sm">## Heading · - Bullet · plain line = paragraph</p>'+z.map(function(p){var k=p[0],x=p[1];return'<div class="cd"><h3>'+esc(PN[k][0])+'</h3><label class="lb" for="pg_'+k+'_en">English</label><textarea class="in" id="pg_'+k+'_en" rows="12">'+esc(x.body||'')+'</textarea><label class="lb" for="pg_'+k+'_am">አማርኛ</label><textarea class="in" id="pg_'+k+'_am" rows="8">'+esc(x.body_am||'')+'</textarea><button class="bt" style="margin-top:10px" data-a="pgsave" data-k="'+k+'">'+esc(T('save'))+'</button><button class="bt gh" style="margin-top:8px" data-a="pgreset" data-k="'+k+'">'+esc(L('reset','Reset to default','ወደ መጀመሪያ መልስ'))+'</button></div>'}).join('')}})};
A.pgsave=function(a){var k=a.getAttribute('data-k');ex({a:'page',key:k,body:val('pg_'+k+'_en'),body_am:val('pg_'+k+'_am')}).then(function(){B.toast(T('saved'))}).catch(fail)};
A.pgreset=function(a){var k=a.getAttribute('data-k');two(a,function(){ex({a:'page',key:k,body:'',body_am:''}).then(function(){ls('bdu_pg_'+k,'null');B.refreshView()}).catch(fail)})};

var TS=[
['📚','Your subjects','ትምህርቶችዎ',['Home lists your subjects by year and semester.','Tap a subject to open its chapters.','✓ means unlocked; a download mark means saved for offline use.'],['መነሻ ገጽ ትምህርቶችዎን በዓመትና በሴሚስተር ያሳያል።','ምዕራፎችን ለማየት ትምህርቱን ይንኩ።','✓ የተከፈተ ማለት ነው፤ የማውረድ ምልክት ያለ ኢንተርኔት ለማንበብ ተቀምጧል ማለት ነው።']],
['👑','Premium Notes','ፕሪሚየም ማስታወሻ',['Read clear step-by-step notes for each chapter.','Pinch with two fingers to zoom, or use full screen.','Highlight text and add your own notes; the app remembers where you stopped.'],['ለእያንዳንዱ ምዕራፍ ግልጽ ደረጃ በደረጃ ማስታወሻ ያንብቡ።','በሁለት ጣት በመቆንጠጥ ያጉሉ ወይም ሙሉ ማያ ይጠቀሙ።','ጽሑፍ ያደምቁ፣ የራስዎን ማስታወሻ ይጨምሩ፤ ያቆሙበትን ቦታ መተግበሪያው ያስታውሳል።']],
['📝','Exams and practice','ፈተናና ልምምድ',['Mid and final exams keep their original question order.','Practice questions are shuffled and show instant answers with explanations.','Review your wrong answers after every attempt.'],['የመካከለኛና የማጠቃለያ ፈተናዎች የመጀመሪያ ቅደም ተከተላቸውን ይጠብቃሉ።','የልምምድ ጥያቄዎች ይደባለቃሉ፤ ወዲያውኑ መልስና ማብራሪያ ያሳያሉ።','ከእያንዳንዱ ሙከራ በኋላ የተሳሳቱ መልሶችዎን ይመልከቱ።']],
['🔁','Revise and weak topics','ክለሳና ደካማ ርዕሶች',['Questions you missed come back at spaced times so you remember them.','Open Revise to see what is due today.','Weak topics shows which chapters need more work.'],['የተሳሳቱባቸው ጥያቄዎች እንዲታወሱ በተወሰነ ጊዜ ልዩነት ይመለሳሉ።','ዛሬ የሚደርሱትን ለማየት ክለሳን ይክፈቱ።','ደካማ ርዕሶች ብዙ ልምምድ የሚፈልጉ ምዕራፎችን ያሳያል።']],
['🤖','AI help (premium)','የAI እገዛ (ፕሪሚየም)',['Ask any question and get a step-by-step answer.','Get chapter summaries, glossaries and flashcards.','Use Simple mode when an explanation is too hard.'],['ማንኛውንም ጥያቄ ይጠይቁ፤ ደረጃ በደረጃ መልስ ያገኛሉ።','የምዕራፍ ማጠቃለያ፣ መዝገበ ቃላትና ፍላሽ ካርዶችን ያግኙ።','ማብራሪያ ከባድ ከሆነ ቀላል ሁነታን ይጠቀሙ።']],
['🪙','Coins and leaderboard','ሳንቲምና ደረጃ',['Earn 1 coin for every hour you study.','Earn 1 coin for every 30 correct answers.','Compare your coins with other students on the leaderboard.'],['ለእያንዳንዱ የጥናት ሰዓት 1 ሳንቲም ያግኙ።','ለእያንዳንዱ 30 ትክክለኛ መልሶች 1 ሳንቲም ያግኙ።','በደረጃ ሰንጠረዡ ከሌሎች ተማሪዎች ጋር ሳንቲሞችዎን ያወዳድሩ።']],
['🧰','Menu and tools','ምናሌና መሳሪያዎች',['Open the menu for the scientific calculator, unit converter and formula sheet.','Use the GPA calculator, grade planner and exam countdown to plan your semester.'],['ለሳይንሳዊ ካልኩሌተር፣ ለክፍል መቀየሪያና ለቀመር ሉህ ምናሌውን ይክፈቱ።','ሴሚስተርዎን ለማቀድ የGPA ማስያ፣ የውጤት እቅድና የፈተና ቆጠራ ይጠቀሙ።']],
['💳','Unlock a subject','ትምህርት ይክፈቱ',['Pay per subject; buying more subjects gives a bigger discount.','Pay by Telebirr or a bank, then upload your receipt.','The admin approves it in the app and you get a notification.'],['በትምህርት ይክፈሉ፤ ብዙ ትምህርት ሲገዙ ቅናሹ ይጨምራል።','በቴሌብር ወይም በባንክ ይክፈሉ፣ ከዚያ ደረሰኙን ይስቀሉ።','አስተዳዳሪው በመተግበሪያው ያጸድቃል፤ ማሳወቂያም ይደርስዎታል።']],
['👤','Me','እኔ',['See your report card, coins and progress.','Change your field of study, language, theme, colour and daily study reminder.','Send feedback and check for updates here.'],['የውጤት ካርድዎን፣ ሳንቲሞችዎንና እድገትዎን ይመልከቱ።','የትምህርት መስክ፣ ቋንቋ፣ ገጽታ፣ ቀለምና የዕለት ማስታወሻ ይቀይሩ።','አስተያየት ይላኩ፤ ዝመናዎችንም እዚህ ይፈትሹ።']]];
function tour(){if(D.getElementById('tr'))return;var i=0,a=am(),o=D.createElement('div');o.id='tr';D.body.appendChild(o);
function end(){o.remove();ls('bdu_tour','1');ls('bdu_tour2','1')}
function draw(){var s=TS[i],n=i==TS.length-1;o.innerHTML='<div class="tc"><div class="tn">'+(i+1)+' / '+TS.length+'</div><div class="te">'+s[0]+'</div><h3>'+esc(s[a?2:1])+'</h3><ul class="tl">'+s[a?4:3].map(function(x){return'<li>'+esc(x)+'</li>'}).join('')+'</ul><div class="td">'+TS.map(function(_,k){return'<i'+(k==i?' class="on"':'')+'></i>'}).join('')+'</div><div class="tb"><button data-t="s">'+(a?'ዝለል':'Skip')+'</button><button class="nx" data-t="n">'+(n?(a?'ጨርስ':'Done'):(a?'ቀጣይ':'Next'))+'</button></div></div>'}
o.addEventListener('click',function(e){var t=e.target.closest('[data-t]');if(!t)return;if(t.getAttribute('data-t')=='s'||i==TS.length-1)return end();i++;draw()});draw()}
var seen=ls('bdu_tour')||ls('bdu_tour2');ls('bdu_tour','1');
W.addEventListener('loggedin',function(){if(!seen)setTimeout(function(){if(!seen){seen=1;tour()}},1800)});
A.tour=function(){tour()};

var R2=D.documentElement;
D.addEventListener('focusin',function(e){if(/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName))R2.classList.add('kb')});
D.addEventListener('focusout',function(){setTimeout(function(){var e=D.activeElement;if(!e||!/^(INPUT|TEXTAREA|SELECT)$/.test(e.tagName))R2.classList.remove('kb')},80)});
})();
