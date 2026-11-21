(function(){
var B=window.BDU,I=window.I18N_DATA;
[['brown','#6B4226','#C69C6D','Brown'],['sky','#0369A1','#38BDF8','Sky'],['lime','#4D7C0F','#A3E635','Lime'],['maroon','#7F1D1D','#F87171','Maroon'],['navy','#1E3A8A','#93C5FD','Navy'],['amber','#92400E','#FBBF24','Amber'],['rose','#9F1239','#FDA4AF','Rose'],['slate','#334155','#94A3B8','Slate'],['emerald','#047857','#6EE7B7','Emerald'],['magenta','#A21CAF','#E879F9','Magenta']].forEach(function(c){
 if(B.PAL.some(function(p){return p.k==c[0]}))return;
 B.PAL.push({k:c[0],l:c[1],d:c[2]});
 if(I){I.en['c_'+c[0]]=c[3];I.am['c_'+c[0]]=c[3]}
});
})();
