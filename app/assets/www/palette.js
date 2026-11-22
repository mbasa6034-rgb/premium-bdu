(function(){var B=window.BDU,k=['indigo','green','blue','purple','orange'];
B.PAL=k.map(function(x){return B.PAL.filter(function(p){return p.k==x})[0]}).filter(Boolean);
if(!(B.palIdx>=0&&B.palIdx<B.PAL.length))B.palIdx=0;B.accent(B.palIdx)})();
