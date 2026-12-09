(function(){
var W=window,B=W.BDU,T=B.T,esc=B.esc,SB=W.SB,R=B.R;
function L(k,e){var x=T(k);return x==k?e:x}
var rb=R.buy;
R.buy=function(){var a=arguments;return Promise.resolve(rb.apply(this,a)).then(function(r){
if(!r||typeof r.h!='string'||!SB.uid()||r.h.indexOf('lb-st')>=0)return r;
return B.get('payments?select=status,total,created_at&user_id=eq.'+SB.uid()+'&order=created_at.desc&limit=1').catch(function(){return[]}).then(function(pm){
var l=pm[0];if(!l)return r;
var m={pending:[L('st_pending_msg','Your last payment is waiting for review.'),'g'],approved:[L('st_approved_msg','Your last payment was approved.'),'ok'],declined:[L('st_declined_msg','Your last payment was declined. Check the amount and receipt, then submit again.'),'er']}[l.status];
if(!m)return r;
r.h='<div class="cd lb-st"><span class="bdg f0 '+m[1]+'">'+esc(T('st_'+l.status))+'</span><p class="sm" style="margin-top:6px">'+esc(m[0])+'</p></div>'+r.h;
return r;
});
});};
})();
