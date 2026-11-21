(function(){
var W=window,B=W.BDU,R=B.R,S=B.S,T=B.T;
function L(k,en){var x=T(k);return x==k?en:x}
function wrap(fn,f){return function(){var r=fn.apply(this,arguments);return r&&r.then?r.then(f):f(r)}}
var AV=[['🦁','#F4A261'],['🐯','#E76F51'],['🦊','#E9C46A'],['🐼','#A8DADC'],['🐨','#B8C0FF'],['🐸','#8BC34A'],['🐵','#C9ADA7'],['🦉','#9D8DF1'],['🦅','#7FB3D5'],['🐬','#5DADE2'],['🦋','#CDB4DB'],['🐢','#95D5B2'],['🐙','#F28BAF'],['🦄','#FFAFCC'],['🚀','#BDE0FE'],['⚡','#FFD166'],['🧠','#FF9F9F'],['📘','#A0C4FF'],['🎓','#CAFFBF'],['🔬','#FDFFB6'],['🐧','#90E0EF'],['🦜','#B5E48C'],['🐝','#FFE066'],['🦩','#FFB3C6'],['🐳','#9BF6FF'],['🦈','#A9B4C2'],['🐻','#D4A373'],['🐰','#FFCCD5'],['🦔','#C8B6FF'],['🌟','#FFF3B0'],['🎯','#FFC8A2'],['💎','#A0E7E5'],['🏆','#FFE5B4']];
function av(i,size){var a=AV[i]||AV[0];return'<div style="width:'+size+'px;height:'+size+'px;border-radius:50%;background:'+a[1]+';display:grid;place-items:center;font-size:'+Math.round(size*.5)+'px;flex:none">'+a[0]+'</div>'}
R.avpick=function(){return{t:L('avatar','Profile picture'),h:'<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:12px">'+AV.map(function(a,i){return'<button class="cd" style="margin:0;padding:10px;display:grid;place-items:center" data-a="avset" data-v="'+i+'" aria-label="'+(i+1)+'">'+av(i,56)+'</button>'}).join('')+'</div>'}};
R.me=wrap(R.me,function(r){var pr=S.prof||{};if(r&&r.h&&pr.avatar!=null)r.h=r.h.replace(/(<button data-a="avpick"[^>]*>)[\s\S]*?(<\/button>)/,function(m,a,b){return a+av(pr.avatar,64)+b});return r});
})();
