(function(){
var W=window,B=W.BDU,R=B.R,A=B.A,T=B.T,esc=B.esc;
function L(k,en){var x=T(k);return x==k?en:x}
var U={
length:{n:'Length',u:{m:1,km:1e3,cm:.01,mm:.001,um:1e-6,nm:1e-9,'Å':1e-10,mi:1609.344,yd:.9144,ft:.3048,in:.0254,mil:2.54e-5,fathom:1.8288,chain:20.1168,furlong:201.168,league:4828.032,nmi:1852,AU:1.495978707e11,ly:9.4607304725808e15,pc:3.0856775814914e16}},
area:{n:'Area',u:{m2:1,km2:1e6,cm2:1e-4,mm2:1e-6,ha:1e4,are:100,acre:4046.8564224,yd2:.83612736,ft2:.09290304,in2:6.4516e-4,mi2:2589988.110336}},
volume:{n:'Volume',u:{m3:1,L:.001,mL:1e-6,cm3:1e-6,mm3:1e-9,gal:.003785411784,'gal UK':.00454609,qt:9.46352946e-4,pt:4.73176473e-4,cup:2.365882365e-4,'fl oz':2.95735295625e-5,tbsp:1.47867647813e-5,tsp:4.92892159375e-6,ft3:.028316846592,in3:1.6387064e-5,yd3:.764554857984,bbl:.158987294928}},
mass:{n:'Mass',u:{kg:1,g:.001,mg:1e-6,ug:1e-9,t:1000,lb:.45359237,oz:.028349523125,st:6.35029318,'ton US':907.18474,'ton UK':1016.0469088,ct:2e-4,gr:6.479891e-5,slug:14.5939029,u:1.66053906660e-27}},
time:{n:'Time',u:{s:1,ms:.001,us:1e-6,ns:1e-9,min:60,h:3600,day:86400,week:604800,fortnight:1209600,month:2629800,year:31557600,decade:315576000,century:3155760000}},
speed:{n:'Speed',u:{'m/s':1,'km/h':1/3.6,mph:.44704,'ft/s':.3048,knot:.514444,mach:340.29,c:299792458}},
energy:{n:'Energy',u:{J:1,kJ:1e3,MJ:1e6,cal:4.184,kcal:4184,Wh:3600,kWh:3.6e6,eV:1.602176634e-19,BTU:1055.05585,'ft·lbf':1.3558179483,erg:1e-7,therm:105505585.262}},
power:{n:'Power',u:{W:1,mW:.001,kW:1e3,MW:1e6,hp:745.7,'hp (metric)':735.49875,'BTU/h':.29307107,'kcal/h':1.163,'ft·lbf/s':1.3558179483}},
pressure:{n:'Pressure',u:{Pa:1,kPa:1e3,MPa:1e6,bar:1e5,mbar:100,atm:101325,psi:6894.757,ksi:6894757,mmHg:133.322,torr:133.3224,inHg:3386.389,'kgf/cm2':98066.5}},
force:{n:'Force',u:{N:1,kN:1e3,MN:1e6,lbf:4.448222,kgf:9.80665,ozf:.2780139,dyn:1e-5}},
torque:{n:'Torque',u:{'N·m':1,'kN·m':1e3,'N·cm':.01,'lbf·ft':1.3558179483,'lbf·in':.1129848,'kgf·m':9.80665}},
density:{n:'Density',u:{'kg/m3':1,'g/cm3':1e3,'g/mL':1e3,'g/L':1,'t/m3':1e3,'lb/ft3':16.01846337,'lb/gal':119.826427,'oz/in3':1729.994}},
flow:{n:'Flow rate',u:{'m3/s':1,'L/s':.001,'L/min':1.6667e-5,'m3/h':2.77778e-4,'gal/min':6.30902e-5,'ft3/s':.028316847,'ft3/min':4.71947e-4}},
current:{n:'Current',u:{A:1,mA:.001,uA:1e-6,kA:1e3}},
voltage:{n:'Voltage',u:{V:1,mV:.001,kV:1e3,MV:1e6}},
resistance:{n:'Resistance',u:{'Ω':1,'mΩ':.001,'kΩ':1e3,'MΩ':1e6}},
capacitance:{n:'Capacitance',u:{F:1,mF:.001,uF:1e-6,nF:1e-9,pF:1e-12}},
magnetic:{n:'Magnetic field',u:{T:1,mT:.001,uT:1e-6,G:1e-4}},
data:{n:'Digital data',u:{bit:.125,B:1,KB:1024,MB:1048576,GB:1073741824,TB:1099511627776,PB:1125899906842624}},
angle:{n:'Angle',u:{rad:1,deg:Math.PI/180,grad:Math.PI/200,arcmin:Math.PI/10800,arcsec:Math.PI/648000,turn:2*Math.PI}},
frequency:{n:'Frequency',u:{Hz:1,kHz:1e3,MHz:1e6,GHz:1e9,rpm:1/60}},
temp:{n:'Temperature',u:{C:1,F:1,K:1,R:1}}};
var US={k:'length',f:'m',t:'km',v:'1'};
function toBase(v,c,u){if(c=='temp')return u=='C'?v:u=='F'?(v-32)*5/9:u=='K'?v-273.15:(v-491.67)*5/9;return v*U[c].u[u]}
function fromBase(b,c,u){if(c=='temp')return u=='C'?b:u=='F'?b*9/5+32:u=='K'?b+273.15:b*9/5+491.67;return b/U[c].u[u]}
function res(){var v=+US.v;if(US.v===''||isNaN(v))return'—';var r=fromBase(toBase(v,US.k,US.f),US.k,US.t);return isFinite(r)?String(Number(r.toPrecision(8))):'—'}
function opts(c,sel){return Object.keys(U[c].u).map(function(x){return'<option value="'+esc(x)+'"'+(x==sel?' selected':'')+'>'+esc(x)+'</option>'}).join('')}
function out(){B.$('#ur').textContent=res();B.$('#ul').textContent=US.f+' → '+US.t}
R.units=function(){return{t:L('units','Unit converter'),h:'<select class="in" id="uk">'+Object.keys(U).map(function(k){return'<option value="'+k+'"'+(k==US.k?' selected':'')+'>'+esc(U[k].n)+'</option>'}).join('')+'</select><input class="in" id="uv" type="number" inputmode="decimal" value="'+esc(US.v)+'"><div class="row"><select class="in" id="uf" style="margin:0">'+opts(US.k,US.f)+'</select><button class="ib" data-a="uswap" aria-label="swap">⇄</button><select class="in" id="ut" style="margin:0">'+opts(US.k,US.t)+'</select></div><div class="cd" style="text-align:center"><h2 id="ur" style="margin:0">'+esc(res())+'</h2><div class="sm" id="ul">'+esc(US.f+' → '+US.t)+'</div></div>',
 after:function(){
  B.$('#uk').onchange=function(){US.k=this.value;var ks=Object.keys(U[US.k].u);US.f=ks[0];US.t=ks[1]||ks[0];US.v='1';B.refreshView()};
  B.$('#uv').oninput=function(){US.v=this.value;out()};
  B.$('#uf').onchange=function(){US.f=this.value;out()};
  B.$('#ut').onchange=function(){US.t=this.value;out()}
 }}};
A.uswap=function(){var x=US.f;US.f=US.t;US.t=x;B.refreshView()};
})();
