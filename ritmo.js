// Gare di ritmo: fondo, biathlon, pattinaggio di velocita
const NORD=(o)=>{let D=null;const T=buildTrack(o.track),HALF=3.2;
const tapEnergy=d=>.9*(.5/d)**1.6;
return{id:o.id,name:o.name,label:o.label,unit:'t',rounds:1,sides:true,alt:true,help:o.help,T,get J(){return D},
start(p){D={st:'go',t:0,suit:p.suit,s:0,v:3,e:100,last:0,lt:-1,fr:1,ft:0,n:0,msg:'VIA!',mt:.8,end:0,rg:0,miss:0,hits:[],slip:0,rs:suitOf(['NOR','SWE','GER'][Math.floor(Math.random()*3)]),rv:o.pace*(.97+Math.random()*.06)};beep(780,.25)},
down(z){const d=D;if(d.end)return;
if(d.st=='shoot'){if(d.sw>0||d.hits.length>=5)return;const h=Math.hypot(d.ax,d.ay)<6.6;d.hits.push(h);d.sw=.55;d.fl=.12;beep(h?1200:140,h?.08:.25,h?'square':'sawtooth',.08);if(!h){d.miss++;d.msg='ERRORE +'+o.pen+' S';d.mt=.9}else{d.msg='CENTRO!';d.mt=.5}if(d.hits.length==5)d.out=.9;return}
if(!z)return;const now=d.t,dl=clamp(now-d.lt,.12,.9);d.lt=now;
if(z==d.last){d.v*=.93;d.slip=.35;beep(150,.08,'sawtooth',.03)}else{const f=d.e>4?1:.45;d.v+=1.15*Math.min(1.1,dl/.5)**.6*f;d.e=Math.max(0,d.e-tapEnergy(dl)*o.tire);beep(z<0?330:392,.03,'square',.02)}
d.last=z;d.fr=z<0?0:2;d.ft=.26},
step(dt){const d=D;if(d.mt>0)d.mt-=dt;if(d.slip>0)d.slip-=dt;moveSnow(dt,0,d.v*.06);
if(d.end){d.end+=dt;d.v*=Math.exp(-1.4*dt);d.s=Math.min(d.s+d.v*dt,T.len-2);if(d.end>2.2)d.done={v:Math.round((d.t+d.miss*o.pen)*100)/100};return}
d.t+=dt;
if(d.st=='shoot'){hiss(0);d.e=Math.min(100,d.e+dt*1.2);d.wt+=dt;const A=d.amp*(d.hits.length?1:clamp(d.wt*1.5,0,1)),t=d.wt;d.ax=A*(Math.sin(t*1.9+d.sd)*.75+Math.sin(t*3.1+d.sd*2)*.3);d.ay=A*(Math.sin(t*2.5+d.sd*1.7)*.6+Math.sin(t*1.3)*.25);if(d.sw>0)d.sw-=dt;if(d.fl>0)d.fl-=dt;d.amp=Math.max(9,d.amp-dt*.8);if(d.out!=null){d.out-=dt;if(d.out<=0){d.st='go';d.rg++;d.v=3;d.lt=d.t;d.msg='RIPARTI!';d.mt=.8}}return}
const sl=T.e.length?(T.el(d.s+3)-T.el(d.s))/3:0;d.sl=sl;d.v+=(-d.v*.28-sl*6)*dt;d.v=clamp(d.v,1.2,15);const rest=d.t-d.lt>.8;d.e=Math.min(100,d.e+dt*(rest?4.5:1.9));
if(d.ft>0){d.ft-=dt;if(d.ft<=0)d.fr=1}d.s+=d.v*dt;d.tuck=rest&&sl<-.02&&d.v>6;
if(o.ranges&&d.rg<o.ranges.length&&d.s>=o.ranges[d.rg]){d.st='shoot';d.hits=[];d.wt=0;d.sw=1;d.sd=Math.random()*6;d.amp=13+(100-d.e)*.1;d.out=null;d.msg='POLIGONO';d.mt=1;return}
if(d.s>=T.len-30){d.end=.01;d.msg='TRAGUARDO!';d.mt=2;jingle([659,784,988,1319])}},
draw(){const d=D;
if(d.st=='shoot'){R(0,0,W,H,'#181a30');for(let y=-39;y<=39;y++){const w=Math.round(Math.sqrt(39*39-y*y));R(80-w,46+y,w*2,1,y<-8?'#96c4e8':'#deecf6')}
const bx=80-d.ax*2.2,by=46-d.ay*2.2;const inC=(X,Y)=>Math.hypot(X-80,Y-46)<38;
const disc=(X,Y,r,c)=>{for(let y=-r;y<=r;y++){const w=Math.round(Math.sqrt(r*r+.6-y*y));for(let q=-w;q<w;q++)if(inC(X+q,Y+y))R(X+q,Y+y,1,1,c)}};
disc(bx,by,19,'#fafcff');disc(bx,by,14,d.fl>0?(d.hits[d.hits.length-1]?'#7ad69a':'#ce2622'):'#181a30');
R(79.5,9,1,30,'#546c94');R(79.5,54,1,30,'#546c94');R(43,46,30,1,'#546c94');R(88,46,30,1,'#546c94');R(79,45,3,3,'#ce2622');
for(let i=0;i<5;i++){const h=d.hits[i];box(4,8+i*15,12,12,h==null?'#181a30':h?'#fafcff':'#ce2622')}
text('TOCCA',140,38,'#f8cc3c',1,1);text('QUANDO SEI',140,46,'#f8cc3c',1,1);text('SUL NERO',140,54,'#fafcff',1,1);if(d.mt>0)tip(d.msg,'#f8cc3c',3);foot('POLIGONO '+(d.rg+1)+' DI '+o.ranges.length,tm(d.t)+(d.miss?' +'+d.miss*o.pen:''));return}
const me=()=>{const y=HZ+2*FOC/4.5+3;shadow(80,y-2,11);stand(o.spr+(d.tuck?'g':d.fr),d.suit,80+(d.slip>0?Math.sin(d.t*40)*2:0),y)};
const rs=Math.max(0,d.rv*(d.t-(d.wtot||0)))+3;
course(T,d.s-4.5,0,{band(q,id,i){const m=(id>>2)&1;q(i,-HALF,HALF,m?'#fafcff':'#eef5fb');for(const X of[-1.9,-1.45,-.25,.2,1.4,1.85])q(i,X,X+.12,'#96c4e8')},
prop(p,id,z,u){const i=id-Math.floor((d.s-4.5)/SEG);treeRow(p,i,id,z,u,HALF+1.6,.72,14);if(o.ranges)for(const g of o.ranges)if(id==Math.floor(g/SEG))finish(p,i,z,u,HALF,'TIRO');if(id==Math.floor((T.len-30)/SEG))finish(p,i,z,u,HALF,'ARRIVO');
if(!o.ranges&&id==Math.floor(rs/SEG)&&z>5){const a=p(i,1.6);small(o.spr+(Math.floor(d.t*4)%3),d.rs,a[0],a[1],4.5/z)}},mid:me});
snow();box(3,3,54,9);R(5,5,50,5,'#546c94');R(5,5,50*d.e/100,5,d.e>35?'#2a9a5c':d.e>12?'#ecba1e':'#ce2622');text('ENERGIA',7,5,'#fafcff');
box(103,3,54,9);R(105,6,50,3,'#546c94');R(105,6,50*clamp(d.s/(T.len-30),0,1),3,'#f8cc3c');if(o.ranges)for(const g of o.ranges)R(105+50*g/(T.len-30),5,1,5,'#ce2622');
if(d.mt>0)tip(d.msg,'#f8cc3c',15);else if(d.t<5)tip('ALTERNA SINISTRA E DESTRA','#fafcff',15);else if(d.sl>.04)tip('SALITA','#f07864',15);else if(d.sl<-.04)tip('DISCESA: RIPOSA','#7ad69a',15);
const nx=-d.last||-1;arrow(5,66,-1,nx<0?'#ce2622':'#96c4e8');arrow(154,66,1,nx>0?'#ce2622':'#96c4e8');
foot(tm(d.t)+(d.miss?' +'+d.miss*o.pen:''),'KM '+(d.s/(T.len-30)*o.km).toFixed(1)+'/'+o.km)}}};
const FONDO=NORD({id:'fondo',name:'SCI DI FONDO',label:'Sci di fondo',spr:'xc',tire:1,km:5,pace:8.4,pen:0,
help:['TOCCA SINISTRA, DESTRA, SINISTRA...','SE CORRI TROPPO FINISCI LE FORZE','IN DISCESA RIPOSA'],
track:[[90,0],[70,.012,.07],[50,0],[70,-.012,-.08],[70,0,.1],[60,.014],[80,0,-.1],[60,-.012,.05],[50,0,-.04],[80,.01],[90,0]]});
const BIATHLON=NORD({id:'biathlon',name:'BIATHLON',label:'Biathlon',spr:'bi',tire:1.15,km:3,pace:8.4,pen:5,ranges:[190,370],
help:['ALTERNA SINISTRA E DESTRA','AL POLIGONO: 5 COLPI, 2 VOLTE','OGNI ERRORE: +5 SECONDI'],
track:[[80,0],[60,-.012,.08],[60,0,-.07],[70,.01],[60,0,.07],[70,-.013,-.08],[60,0],[70,.012,.05],[60,0,-.05],[60,0]]});

const PATTINI=(()=>{let D=null;const LAP=200,LAPS=3,T=buildTrack(Array(LAPS+1).fill([[50,0],[50,-.045],[50,0],[50,-.045]]).flat()),LEN=LAP*LAPS;
const beat=d=>T.at(T.k,d.s+3)?.46:.56;
return{id:'pattini',name:'PATTINAGGIO DI VELOCITA',label:'Pattinaggio di velocità',unit:'t',rounds:1,sides:true,alt:true,help:['ALTERNA SINISTRA E DESTRA','SPINGI QUANDO SEI NEL VERDE','IN CURVA ACCELERA IL RITMO'],T,get J(){return D},
start(p){D={t:0,suit:p.suit,s:0,v:5,last:0,lt:0,fr:1,msg:'VIA!',mt:.8,end:0,rs:suitOf('NED'),rv:12.6+Math.random()*.7};beep(780,.25)},
down(z){const d=D;if(!z||d.end)return;const dl=d.t-d.lt;if(dl<.08)return;const b=beat(d),e=Math.abs(dl-b);
if(z==d.last){d.v*=.92;d.msg='ALTRA GAMBA!';d.mt=.5;beep(150,.1,'sawtooth',.04)}
else if(e<.07){d.v+=1.7;d.msg='PERFETTO!';d.mt=.35;beep(880,.05)}else if(e<.15){d.v+=1.3;beep(660,.04)}else if(dl<b){d.v+=.45;d.msg='TROPPO PRESTO';d.mt=.4;beep(200,.06)}else{d.v+=.95;d.msg='TARDI';d.mt=.4;beep(260,.06)}
d.last=z;d.lt=d.t;d.fr=z<0?2:0},
step(dt){const d=D;if(d.mt>0)d.mt-=dt;
if(d.end){d.end+=dt;d.v*=Math.exp(-.7*dt);d.s=Math.min(d.s+d.v*dt,T.len-4);if(d.end>2.4)d.done={v:Math.round(d.t*100)/100};return}
d.t+=dt;d.v-=d.v*.235*dt;d.v=Math.max(2,d.v);d.s+=d.v*dt;if(d.t-d.lt>.34)d.fr=1;hiss(.02+d.v*.002);if(d.s>=LEN){d.end=.01;d.msg='TRAGUARDO!';d.mt=2;jingle([659,784,988,1319])}},
draw(){const d=D,rs=4+d.rv*d.t*clamp(d.t/3,.6,1);
const me=()=>{const y=HZ+2*FOC/4.5+3;const X=80-(T.at(T.k,d.s)?4:0);shadow(X,y-2,11);stand('sk'+(d.end?1:d.fr),d.suit,X,y)};
course(T,d.s-4.5,-1.6,{n:40,sway:d.s*.25%40-20,band(q,id,i){const m=(id>>2)&1;q(i,-9,9,m?'#cce0f0':'#c2dbee');for(const[X,c]of[[-5,'#ce2622'],[0,'#223ea4'],[5,'#ce2622']])q(i,X-.09,X+.09,c);for(const e of[-1,1])q(i,e*9,e*9.05,(id>>2)%2?'#223ea4':'#ce2622',0,.9);if(id%(LAP/SEG)==0)q(i,-5,5,'#fafcff')},
prop(p,id,z,u){const i=id-Math.floor((d.s-4.5)/SEG);if(z>4)for(const e of[-1,1])for(let r=0;r<2;r++){const a=p(i,e*(9.7+r*1.1),.5+r*.5),c=['#ce2622','#ecba1e','#223ea4','#2a9a5c','#fafcff','#7a44bc'][Math.floor(hash(id*4+r*2+e)*6)];R(a[0]-u*.35,a[1]-u*1.1,Math.max(1,u*.75),Math.max(1,u*1.1),c);R(a[0]-u*.18,a[1]-u*1.5,Math.max(1,u*.4),Math.max(1,u*.42),'#dea078')}
if(id==Math.floor(rs/SEG)&&z>5&&z<70){const a=p(i,4.2);small('sk'+(Math.floor(d.t*2)%2*2),d.rs,a[0],a[1],4.5/z)}if(id==Math.floor(LEN/SEG))finish(p,i,z,u,5,'ARRIVO')},mid:me});
const b=beat(d),dl=d.t-d.lt,f=clamp(dl/(b*1.6),0,1);box(43,3,82,13);R(46,6,76,7,'#546c94');R(46+76*(b-.15)/(b*1.6),6,76*.3/(b*1.6),7,'#2a9a5c');R(46+76*(b-.07)/(b*1.6),6,76*.14/(b*1.6),7,'#7ad69a');if(!d.end)R(45+76*f,4,3,11,'#fafcff');
if(d.mt>0)tip(d.msg,'#f8cc3c',18);else if(d.t<5)tip('SPINGI NEL VERDE','#fafcff',18);
const nx=-d.last||-1;if(!d.end){arrow(5,66,-1,nx<0?'#ce2622':'#96c4e8');arrow(154,66,1,nx>0?'#ce2622':'#96c4e8')}
box(3,3,36,9);text('GIRO '+Math.min(LAPS,Math.floor(d.s/LAP)+1)+'/'+LAPS,5,5);foot(tm(d.t),Math.round(d.v*3.6)+' KM/H')}}})();
const EVENTS=[DISCESA,SLITTINO,FONDO,JUMP,GIGANTE,BIATHLON,PATTINI,BOB];
