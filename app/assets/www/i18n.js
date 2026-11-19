(function(){
var D=window.I18N_DATA||{en:{},am:{}};
function det(){try{var s=localStorage.getItem('bdu_lang');if(s&&D[s])return s}catch(e){}return(navigator.language||'en').toLowerCase().indexOf('am')==0?'am':'en'}
window.I18N={lang:det(),
set:function(l){if(!D[l])return;this.lang=l;try{localStorage.setItem('bdu_lang',l)}catch(e){}document.documentElement.lang=l;window.dispatchEvent(new CustomEvent('langchange',{detail:l}))},
t:function(k,v){var s=(D[this.lang]||{})[k];if(s==null)s=D.en[k];if(s==null)s=k;if(v)for(var i in v)s=s.split('{'+i+'}').join(v[i]);return s}};
document.documentElement.lang=I18N.lang;
})();
