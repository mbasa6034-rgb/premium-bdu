(function(){
var W=window,B=W.BDU,D=document,I=W.I18N_DATA,MQ=W.matchMedia&&matchMedia('(prefers-color-scheme: dark)');
B.PAL=[['indigo','#27338F','#8C9BFF','#DFE3F7','#1E2550','#5C6BC0'],['green','#0F7A50','#4FD9A2','#D7F4E6','#12352A','#2F9E6E'],['blue','#1A5FB4','#6AB0FF','#DCEBFB','#1A2F4D','#4A8FD9'],['purple','#6A2BD1','#B79CFF','#EBDFFB','#2C1F4D','#9B6BEA'],['orange','#C2410C','#FF9A62','#FCE3D3','#3D2216','#F08A4B'],['bdu','#A95F00','#F6B85A','#FBE7C6','#3A2B10','#E8A317'],['yellow','#8A6A00','#FFD84D','#FFF1B8','#3A3210','#E0B100']].map(function(p){return{k:p[0],l:p[1],d:p[2],s:p[3],sd:p[4],g:p[5]}});
var OLD=['indigo','green','blue','purple','orange','bdu'];
if(I){I.en.c_yellow='Yellow';I.am.c_yellow='ቢጫ';I.en.c_bdu='BDU Amber';I.am.c_bdu='BDU Amber'}
function dark(){var t=D.documentElement.getAttribute('data-theme');return t=='dark'||(t!='light'&&!!(MQ&&MQ.matches))}
function idx(){var k=null;try{k=localStorage.getItem('bdu_palk');if(k==null){var o=localStorage.getItem('bdu_pal');if(o!=null)k=OLD[+o]}}catch(e){}var i=B.PAL.map(function(p){return p.k}).indexOf(k);return i<0?0:i}
function apply(){var i=idx(),p=B.PAL[i],d=dark(),r=D.documentElement.style;B.palIdx=i;
 r.setProperty('--pr',d?p.d:p.l);r.setProperty('--ps',d?p.sd:p.s);r.setProperty('--gold',d?p.d:p.g);r.setProperty('--prt',d?'#1A1204':'#fff')}
B.accent=function(i){var p=B.PAL[i]||B.PAL[0];try{localStorage.setItem('bdu_palk',p.k)}catch(e){}apply()};
var th=B.theme;B.theme=function(v){th(v);apply()};
if(MQ&&MQ.addEventListener)MQ.addEventListener('change',apply);
apply();
})();
