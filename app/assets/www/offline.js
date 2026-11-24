
(function(){
var W=window,
    B=W.BDU,
    R=B.R,
    A=B.A,
    S=B.S,
    T=B.T,
    esc=B.esc,
    ic=B.ic;

function L(k,en){
  var x=T(k);
  return x==k?en:x;
}

var oda=A.dlall;
var os=R.subject;

A.dlall=function(a){
  var id=+a.getAttribute('data-id');

  var chs=S.chs.filter(function(x){
    return x.course_id==id && S.chOpen(x);
  });

  // Empty subjects must not be marked downloaded
  if(!chs.length){
    B.toast(T('empty_chapters'));
    return Promise.resolve();
  }

  return Promise.resolve(oda(a)).then(function(){
    var n=0;

    var iv=setInterval(function(){
      var current=S.chs.filter(function(x){
        return x.course_id==id && S.chOpen(x);
      });

      if(!current.length || ++n>1200){
        clearInterval(iv);
        return;
      }

      if(current.every(function(x){
        return !!S.dl[x.id];
      })){
        clearInterval(iv);

        B.kv.set('sdl:'+id,1).then(function(){
          B.refreshView();
        });
      }
    },500);
  });
};

R.subject=function(p){
  var r=os.apply(this,arguments);

  return B.kv.get('sdl:'+p.id).catch(function(){
    return null;
  }).then(function(d){
    if(!d && r && r.h!=null){
      r.h='<button class="bt gh" style="margin-bottom:12px" data-a="dlall" data-id="'+p.id+'">'+
        ic('download',20)+
        esc(L('download_all','Download for offline'))+
        '</button>'+r.h;
    }

    return r;
  });
};

})();
