(function(){
var D=document,st=D.createElement('style');
st.textContent='#sum .tb tr:first-child td{font-size:12px;color:var(--sub);font-weight:500;border-bottom:0}#sum .tb:not(.nd) tr:first-child td:last-child{text-decoration:line-through;text-decoration-thickness:1.5px}#sum .tb tr:nth-child(2) td{font-size:13px;color:var(--ok)}#sum .tb tr:last-child td{border-bottom:0;padding-top:10px;font-size:15px;font-weight:700}#sum .tb tr:last-child td:last-child{font-size:26px!important;font-weight:800!important;color:var(--pr)}';
D.head.appendChild(st);
var raf=0,mn=D.getElementById('mn');
function mark(){raf=0;[].forEach.call(D.querySelectorAll('#sum .tb'),function(t){var r=t.rows[1];t.classList.toggle('nd',!r||/\(0%\)/.test(r.cells[0].textContent))})}
if(mn)new MutationObserver(function(){if(!raf)raf=requestAnimationFrame(mark)}).observe(mn,{childList:true,subtree:true});
})();
