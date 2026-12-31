// Motore delle piste viste da dietro e gare di velocita: discesa, gigante, slittino, bob
const SEG=2;
// tratti: [metri, curva (1/raggio, + a destra), pendenza extra]
const buildTrack=list=>{const k=[],e=[];let h=0,c=0;for(const[m,cu,sl=0]of list){const n=Math.round(m/SEG);for(let i=0;i<n;i++){const u=Math.min(1,Math.min(i+1,n-i)/6);c=cu*u;k.push(c);e.push(h);h+=sl*u*SEG}}return{k,e,len:k.length*SEG,at:(a,s)=>a[clamp(Math.floor(s/SEG),0,a.length-1)],el(s){const f=s/SEG,i=clamp(Math.floor(f),0,e.length-2),q=clamp(f-i,0,1);return e[i]*(1-q)+e[i+1]*q}}};
const hash=i=>{let v=Math.sin(i*127.1)*43758.5453;return v-Math.floor(v)};
// disegna il percorso da lontano a vicino; o.band(p,i,z) fasce, o.prop(p,i,z) oggetti
const course=(T,s,camX,o)=>{const N=o.n||46,hz=o.hz||HZ,H0=o.h||2,f=s/SEG,i0=Math.floor(f),fr=f-i0,X=[],Y=[],Z=[];let q=0,dq=-(T.k[clamp(i0,0,T.k.length-1)])*SEG*SEG*fr;const e0=T.el(s+4.5);
for(let i=0;i<=N;i++){Z.push(Math.max(1.5,(i-fr)*SEG));X.push(q-camX);const j=clamp(i0+i,0,T.k.length-1);Y.push(T.e[j]-e0);dq+=T.k[j]*SEG*SEG;q+=dq}
back(hz,-X[N]*.12+(o.sway||0));
const p=(i,lx,ly=0)=>[80+(lx+X[i])*FOC/Z[i],hz+(H0-ly-Y[i])*FOC/Z[i]];
const quad=(i,a,b,c,ya=0,yb=0)=>poly([p(i+1,a,ya),p(i+1,b,yb),p(i,b,yb),p(i,a,ya)],c);
for(let i=N-1;i>=0;i--){const id=i0+i;if(Z[i+1]<=1.6)continue;const m=(id>>2)&1;
{const a=p(i,0),b=p(i+1,0),t=Math.min(a[1],b[1]),u=Math.max(a[1],b[1]);if(a[1]>b[1]||i<4){R(0,Math.round(b[1]),W,Math.max(1,Math.round(a[1])-Math.round(b[1])+(i==0?40:0)),m?'#deecf6':'#cce0f0')}}
o.band(quad,id,i,p,Z[i]);
if(Z[i]>2.6&&o.prop)o.prop(p,id,Z[i],FOC/Z[i]);
if(o.mid&&Z[i]<=4.5&&Z[i+1]>4.5)o.mid(p,i)}};
const treeRow=(p,i,id,z,u,from,dens=.45,wide=16)=>{if(z<3.4)return;for(const e of[-1,1])if(hash(id*2+(e>0?1:0))<dens){const X=e*(from+hash(id*7+e*3)*wide),a=p(i,X);if(a[0]>-40&&a[0]<200)tree(a[0],a[1],(2.6+hash(id*5+e)*1.8)*u)}};
const finish=(p,i,z,u,w,t)=>{const a=p(i,-w),b=p(i,w),h=3.4*u;R(a[0],a[1]-h,Math.max(1,u*.2),h,'#223ea4');R(b[0],b[1]-h,Math.max(1,u*.2),h,'#223ea4');R(a[0],a[1]-h,b[0]-a[0],Math.max(2,u*.7),'#ce2622');if(u>7)text(t,(a[0]+b[0])/2,a[1]-h+u*.35-2,'#fafcff',1,1)};
const panel=(p,i,X,u,c)=>{const a=p(i,X-.55),b=p(i,X+.55),h=1.35*u,w=Math.max(1,Math.round(u*.08));const l=Math.round(a[0]),r=Math.max(l+2,Math.round(b[0])),y=Math.round(a[1]);R(l,y-h,w,h,c[1]);R(r-w,y-h,w,h,c[1]);R(l,y-h,r-l,Math.max(1,h*.55),c[0])};
const REDP=['#ce2622','#8c1828'],BLUP=['#223ea4','#1c2c76'];
const miniMap=(T,s)=>{box(135,3,22,30,'#deecf6','#181a30');if(!T.map){let a=0,X=0,Y=0;const L=[];for(let i=0;i<T.k.length;i+=6){a+=T.k[i]*12*.8;X+=Math.sin(a);Y+=Math.cos(a);L.push([X,Y])}const mx=Math.min(...L.map(q=>q[0])),Mx=Math.max(...L.map(q=>q[0])),my=Math.min(...L.map(q=>q[1])),My=Math.max(...L.map(q=>q[1])),k=Math.min(17/(Mx-mx||1),24/(My-my));T.map=L.map(q=>[146+(q[0]-(mx+Mx)/2)*k,6+(q[1]-my)*k])}
for(const q of T.map)R(q[0],q[1],1,1,'#4480be');const q=T.map[clamp(Math.floor(s/T.len*T.map.length),0,T.map.length-1)];R(q[0]-1,q[1]-1,3,3,'#ce2622')};

const SKI=(o)=>{let D=null;const T=buildTrack(o.track),gates=[];
{const r=rng(o.seed);let s=70,e=1;while(s<T.len-60){const c=T.at(T.k,s);gates.push({s,x:o.off*e*(.55+r()*.45)-Math.sign(c)*1.2,c:gates.length%2});e=o.alt||r()>.35?-e:e;s+=o.gap*(.9+r()*.25)}}
const gmap={};gates.forEach((g,i)=>gmap[Math.floor(g.s/SEG)]=i);
return{id:o.id,name:o.name,label:o.label,unit:'t',rounds:1,sides:true,help:o.help,T,gates,get J(){return D},
start(p){D={t:0,suit:p.suit,s:0,v:6,x:0,lv:0,g:0,miss:0,fall:0,msg:'VIA!',mt:.8,dir:0,end:0,prev:0};beep(780,.25)},
down(){},
step(dt,hold){const d=D;if(d.mt>0)d.mt-=dt;moveSnow(dt,0,.4+d.v*.05);
if(d.end){d.end+=dt;d.v*=Math.exp(-1.6*dt);d.s=Math.min(d.s+d.v*dt,T.len-2);if(d.end>2.2)d.done={v:Math.round((d.t+d.miss*o.pen)*100)/100};return}
d.t+=dt;const k=T.at(T.k,d.s);
if(d.fall>0){d.fall-=dt;d.v*=Math.exp(-2.5*dt);d.lv*=Math.exp(-5*dt);if(d.fall<=0){d.x*=.4;d.v=5;d.lv=0}}
else{d.dir=hold;const vt=hold?o.vs:o.vt;d.v+=(vt-d.v)*dt*(d.v<vt?.42:.75);d.lv+=(hold*o.grip-k*d.v*d.v*.5)*dt;d.lv*=Math.exp(-2.6*dt);
if(Math.abs(d.x)>o.half){d.v*=Math.exp(-.9*dt);if(d.t*12%2<1)hiss(.12)}
if(Math.abs(d.x)>o.half+4.2){d.fall=1.5;d.msg='CADUTA!';d.mt=1.2;beep(90,.4,'sawtooth',.08)}}
const p=d.s;d.s+=d.v*dt;d.x+=d.lv*dt;hiss(.03+d.v*.0022);
while(d.g<gates.length&&gates[d.g].s-0<=d.s){const g=gates[d.g++];if(Math.abs(d.x-g.x)<=o.gw){beep(990,.05)}else{d.miss++;d.msg='PORTA SALTATA +'+o.pen+' S';d.mt=1;beep(150,.2,'sawtooth')}}
if(d.s>=T.len-24){d.end=.01;d.msg='TRAGUARDO!';d.mt=2;jingle([659,784,988,1319])}},
draw(){const d=D,cam=d.x*.82;
const me=()=>{const X=80+(d.x-cam)*FOC/4.5,y=HZ+2*FOC/4.5+2;shadow(X,y-2,13);const dn=d.fall>0;if(dn){stand('crash',d.suit,X,y+2)}else{const n=o.spr+(d.dir<0?'l':d.dir>0?'r':'0');stand(n,d.suit,X,y+(d.t*18%2>1?1:0));if(d.dir&&d.v>10)for(let i=0;i<9;i++)R(X-d.dir*(9+hash(i+Math.floor(d.t*20))*16),y-hash(i*3+Math.floor(d.t*20))*9,2,1,i%2?'#96c4e8':'#fafcff')}};
course(T,d.s-4.5,cam,{sway:0,band(q,id,i,p,z){const m=(id>>2)&1;q(i,-o.half,o.half,m?'#fafcff':'#eef5fb');q(i,-o.half,-o.half+.25,'#4480be');q(i,o.half-.25,o.half,'#4480be')},
prop(p,id,z,u){const i=id-Math.floor((d.s-4.5)/SEG);treeRow(p,i,id,z,u,o.half+3.5,.42);const g=gates[gmap[id]];if(g){const c=o.two&&g.c?BLUP:REDP;for(const e of[-1,1])panel(p,i,g.x+e*o.gw,u*(o.two?.95:1.1),c)}
if(id==Math.floor((T.len-24)/SEG))finish(p,i,z,u,o.half,'ARRIVO')},mid:me});
snow();miniMap(T,d.s);
const n=gates[d.g];if(n&&!d.end&&!d.fall){const e=n.x-d.x;if(Math.abs(e)>o.gw*.6&&n.s-d.s<45)arrow(e<0?4:155,56,e<0?-1:1,d.t%.3<.2?'#f8cc3c':'#ce2622')}
if(d.mt>0)tip(d.msg,'#f8cc3c');else if(d.t<4)tip('TIENI < O > PER CURVARE');
box(3,3,42,9);text('PORTE '+(d.g-d.miss)+'/'+gates.length,5,5);
foot(tm(d.t)+(d.miss?' +'+d.miss*o.pen:''),Math.round(d.v*3.6)+' KM/H')}}};
const DISCESA=SKI({id:'discesa',name:'DISCESA LIBERA',label:'Discesa libera',seed:21,spr:'dh',half:8,off:4.2,gw:3,gap:52,pen:2,vt:36,vs:29,grip:26,two:0,
help:['TIENI PREMUTO < O > PER CURVARE','SE NON CURVI VAI A UOVO E ACCELERI','OGNI PORTA SALTATA: +2 SECONDI'],
track:[[120,0],[110,.007],[60,0],[130,-.009],[50,0],[100,.011],[90,-.008],[120,0],[120,.009],[60,0],[110,-.012],[80,.006],[140,0],[100,-.008],[90,.01],[130,0]]});
const GIGANTE=SKI({id:'gigante',name:'SLALOM GIGANTE',label:'Slalom gigante',seed:8,spr:'gs',half:8.5,off:4.6,gw:2.1,gap:31,alt:1,pen:2,vt:23,vs:20,grip:27,two:1,
help:['TIENI PREMUTO < O > PER CURVARE','PORTE ROSSE E BLU ALTERNATE','OGNI PORTA SALTATA: +2 SECONDI'],
track:[[90,0],[80,.006],[60,0],[90,-.008],[60,0],[80,.009],[90,-.006],[90,0],[90,.008],[80,-.009],[100,0],[70,.007],[120,0]]});

const SLED=(o)=>{let D=null;const T=buildTrack(o.track),RR=1.75,A=[-1.45,-1.05,-.7,-.35,0,.35,.7,1.05,1.45],CL=['#fafcff','#deecf6','#b0cce8','#96c4e8','#96c4e8','#b0cce8','#68a8d8','#4480be'];
return{id:o.id,name:o.name,label:o.label,unit:'t',rounds:1,sides:true,help:o.help,T,get J(){return D},
start(p){D={st:o.push?'push':'go',pt:4,taps:0,t:0,suit:p.suit,s:0,v:o.push?3:9,a:0,av:0,fall:0,msg:o.push?'TOCCA VELOCE!':'VIA!',mt:o.push?0:.8,end:0,scr:0};beep(780,.25)},
down(){if(D.st=='push'){D.taps++;D.v=Math.min(13,D.v+.42*(1-D.v/16));beep(300+D.v*30,.04)}},
step(dt,hold){const d=D;if(d.mt>0)d.mt-=dt;moveSnow(dt,0,.3+d.v*.05);
if(d.end){d.end+=dt;d.v*=Math.exp(-1.3*dt);d.a*=Math.exp(-3*dt);d.s=Math.min(d.s+d.v*dt,T.len-2);if(d.end>2.2)d.done={v:Math.round(d.t*100)/100};return}
d.t+=dt;const k=T.at(T.k,d.s);
if(d.st=='push'){d.pt-=dt;d.v=Math.max(3,d.v-dt*.7);if(d.pt<=0){d.st='go';d.msg='A BORDO!';d.mt=.8;jingle([523,784])}}
else if(d.fall>0){d.fall-=dt;d.v=Math.max(7,d.v*Math.exp(-1.1*dt));d.a*=Math.exp(-2*dt);d.av=0;if(d.fall<=0)d.a=0}
else{const eq=Math.atan2(-k*d.v*d.v,9.8),off=Math.abs(d.a-eq);
d.av+=((-k*d.v*d.v*Math.cos(d.a)-9.8*Math.sin(d.a))/o.inert+hold*o.steer)*dt;d.av*=Math.exp(-o.damp*dt);d.a+=d.av*dt;
d.v+=(o.vt-d.v)*dt*o.acc-(off*off*o.loss+Math.abs(hold)*o.drag+Math.abs(d.av)*.25)*dt;
if(Math.abs(d.a)>1.32){d.scr+=dt;d.v-=5*dt;if(Math.abs(d.a)>1.5&&d.scr>.35){d.fall=1.8;d.scr=0;d.msg='RIBALTATO!';d.mt=1.4;beep(90,.5,'sawtooth',.08)}d.a=clamp(d.a,-1.52,1.52);if(Math.abs(d.a)>1.5)d.av*=.3}else d.scr=0}
d.v=Math.max(3,d.v);d.s+=d.v*dt;hiss(.03+d.v*.0024+(d.scr>0?.08:0));
if(d.s>=T.len-40){d.end=.01;d.msg='TRAGUARDO!';d.mt=2;jingle([659,784,988,1319])}},
draw(){const d=D,px=RR*Math.sin(d.a),py=RR*(1-Math.cos(d.a)),cam=px*.7;
const me=()=>{const X=80+(px-cam)*FOC/4.5,y=HZ+(2-py)*FOC/4.5+3;const n=clamp(2-Math.round(d.a/.6),0,4);
if(d.st=='push'){shadow(X,y-1,13);stand('bp'+(d.t*(5+d.v)%2>1?1:0),d.suit,X,y+2)}
else if(d.fall>0){stand(d.fall%.4<.2?o.spr+'0':o.spr+'4',d.suit,X,y+2)}
else{R(X-13,y-2,26,3,'#4480be');stand(o.spr+n,d.suit,X,y+(d.t*22%2>1?1:0))}};
course(T,d.s-4.5,cam,{n:44,band(q,id,i,p){const m=(id>>1)&1;for(const e of[-1,1]){q(i,e*RR*1.05,e*(RR+3),'#fafcff',1.75,1.1);}
for(let j=0;j<8;j++)q(i,RR*Math.sin(A[j]),RR*Math.sin(A[j+1]),CL[m&&j%2==0?Math.max(0,j-1):j],RR*(1-Math.cos(A[j])),RR*(1-Math.cos(A[j+1])));
const c=(id>>2)&1?o.rail:'#fafcff';q(i,-RR*1.08,-RR,c,1.72,1.55);q(i,RR,RR*1.08,c,1.55,1.72)},
prop(p,id,z,u){const i=id-Math.floor((d.s-4.5)/SEG);treeRow(p,i,id,z,u,5,.4,14);if(id==Math.floor((T.len-40)/SEG))finish((a,b)=>p(a,b,1.6),i,z,u,2.2,'ARRIVO')},mid:me});
snow();miniMap(T,d.s);
if(d.st=='push'){tip('TOCCA VELOCE! '+Math.ceil(d.pt),'#f8cc3c');box(43,3,82,9);R(45,5,78*clamp((d.v-3)/9,0,1),5,'#2a9a5c')}
else{box(55,3,50,8);const eq=Math.atan2(-T.at(T.k,d.s+4)*d.v*d.v,9.8);R(79+clamp(eq,-1.4,1.4)*16-5,4,12,6,'#2a9a5c');R(79+d.a*16,3,3,8,Math.abs(d.a)>1.25?'#ce2622':'#fafcff');if(d.mt>0)tip(d.msg,'#f8cc3c',14);else if(d.t<(o.push?9:5))tip('TIENI IL SEGNO NEL VERDE','#fafcff',14)}
foot(tm(d.t),Math.round(d.v*3.6)+' KM/H')}}};
const SLITTINO=SLED({id:'slittino',name:'SLITTINO',label:'Slittino',spr:'lu',rail:'#223ea4',vt:37,acc:.11,inert:3,steer:5.2,damp:.75,loss:1.5,drag:.5,
help:['TIENI < O > PER GUIDARE','SEGNO NEL VERDE: LINEA VELOCE','TROPPO IN ALTO TI RIBALTI'],
track:[[70,0],[60,.016],[30,0],[70,-.02],[24,0],[60,.024],[40,-.016],[60,0],[90,.022],[24,0],[44,-.02],[44,.02],[44,-.02],[50,0],[100,-.024],[30,0],[70,.018],[40,-.014],[60,0],[90,.022],[120,0]]});
const BOB=SLED({id:'bob',name:'BOB A DUE',label:'Bob a due',push:1,spr:'bo',rail:'#ce2622',vt:39,acc:.1,inert:3.8,steer:3.8,damp:.7,loss:1.7,drag:.7,
help:['SPINTA: TOCCA VELOCISSIMO','POI TIENI < O > PER GUIDARE','SEGNO NEL VERDE: LINEA VELOCE'],
track:[[90,0],[70,-.015],[40,0],[80,.02],[30,0],[90,-.022],[40,0],[50,.018],[50,-.018],[60,0],[110,.02],[40,0],[80,-.021],[40,.014],[50,0],[100,-.02],[30,0],[70,.02],[130,0]]});
