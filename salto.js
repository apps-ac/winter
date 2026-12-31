// Gara: salto con gli sci
const JUMP=(()=>{
const TR=[];{const r=rng(5);for(let i=0;i<120;i++)TR.push([(r()>.5?1:-1)*(9+r()*26),-20+i*2.1,2.6+r()*1.6]);TR.sort((a,b)=>b[1]-a[1])}
const NEAR=2.2,HALF=5.2,FINE=140,END=178;
// pos: metri dallo stacco; alt: metri sopra la neve
const hillScene=(pos,alt,hz,sway)=>{
R(0,0,W,H,'#3a8eee');R(0,hz-10,W,12,'#78befa');x.drawImage(land,-20-sway*8,hz-39);
R(0,hz,W,H-hz,'#deecf6');const h=alt+2;
const band=(X0,X1,a,b,c)=>{const za=Math.max(NEAR,a-pos),zb=Math.max(NEAR,b-pos);if(zb<=za)return;poly([pr(X0,zb,h,hz),pr(X1,zb,h,hz),pr(X1,za,h,hz),pr(X0,za,h,hz)],c)};
band(-60,-HALF-4,-60,400,'#cce0f0');band(HALF+4,60,-60,400,'#cce0f0');
for(let i=0;i<30;i++){const m=i*9;band(-HALF-3.4,-HALF-2.2,m,m+2.4,'#b0cce8');band(HALF+2,HALF+3.4,m+4,m+6.4,'#b0cce8')}
band(-HALF,HALF,0,FINE,'#fafcff');band(-16,16,FINE,END,'#fafcff');
for(let m=50;m<=130;m+=10){const k=m==90;band(-HALF,HALF,m,m+(k?1:.6),k?'#ce2622':'#96c4e8')}
for(let m=0;m<FINE;m+=5){const c=m%10?'#fafcff':'#4480be';for(const e of[-1,1]){const za=Math.max(NEAR,m-pos),zb=Math.max(NEAR,m+5-pos);if(zb<=za)continue;const X=e*HALF;poly([pr(X,zb,h-.5,hz),pr(X,za,h-.5,hz),pr(X,za,h,hz),pr(X,zb,h,hz)],c)}}
const z=END-pos;if(z>NEAR){const a=pr(-22,z,h,hz),b=pr(22,z,h,hz),u=FOC/z;const q=rng(9);for(let r=2;r>=0;r--)for(let i=0;i<44;i++){const X=a[0]+(b[0]-a[0])*(i+.5*(r%2))/44,Y=a[1]-u*(1.3+r*.8),c=['#ce2622','#ecba1e','#223ea4','#2a9a5c','#fafcff','#7a44bc'][q()*6|0];R(X,Y,Math.max(1,u*.38),Math.max(1,u*.9),c);if(u>2.5)R(X+u*.06,Y-u*.32,Math.max(1,u*.26),u*.32,'#dea078')}
R(a[0],a[1]-u*1.1,b[0]-a[0],u*1.1+1,'#223ea4');R(a[0],a[1]-u*1.1,b[0]-a[0],Math.max(1,u*.15),'#fafcff')}
for(const[X,m,s]of TR){const Z=m-pos;if(Z<3.2||Z>150)continue;const a=pr(X,Z,h,hz);if(a[0]>-40&&a[0]<200)tree(a[0],a[1],s*FOC/Z)}
for(const m of[50,60,70,80,90,100,110,120]){const Z=m-pos;if(Z>5&&Z<45){const a=pr(HALF+1.2,Z,h,hz);text(m,a[0],a[1]-6,m==90?'#ce2622':'#223ea4')}}};
const ramp=D=>{const hr=2,hz=HZ,c=D>NEAR?D:NEAR,far=Math.max(c,NEAR+.05);
const q=(X0,X1,a,b,cc,e=0)=>{a=Math.max(NEAR,a);b=Math.min(far,Math.max(NEAR,b));if(b>a)poly([pr(X0,b,hr-e,hz),pr(X1,b,hr-e,hz),pr(X1,a,hr-e,hz),pr(X0,a,hr-e,hz)],cc)};
q(-1.9,1.9,0,far,'#fafcff');q(-.62,-.42,0,far,'#96c4e8');q(.42,.62,0,far,'#96c4e8');
for(let m=0;m<96;m+=4){const a=D-m;for(const e of[-1,1]){const za=Math.max(NEAR,a-4),zb=Math.min(far,a);if(zb<=za)continue;const X=e*1.9;poly([pr(X,zb,hr-.75,hz),pr(X,za,hr-.75,hz),pr(X,za,hr,hz),pr(X,zb,hr,hz)],m/4%2?'#b07a18':e<0?'#684a24':'#603c24')}
if(m%8==0)for(const X of[-1.45,1.45])q(X-.1,X+.1,a-.8,a,'#348454')}
q(-1.9,1.9,D-.9,D,'#ce2622')};
let J=null,G={},air=[1,0];
const side=(m,y,n,label)=>{ // replay di lato
const cam=clamp(m-18,-14,80),S=2.05,X=v=>(v-cam)*S,gy=v=>v<0?48-(-v)*.5-6:52+Math.min(20,v*.2);
R(0,0,W,H,'#3a8eee');R(0,26,W,12,'#78befa');x.drawImage(land,-20-cam*.15,-4);R(0,36,W,64,'#deecf6');
for(let i=0;i<40;i++){const v=i*5-10,a=X(v)*.8;tree(a,44+(i*7%5)+Math.min(22,Math.max(0,v)*.2),9+i*5%6)}
x.fillStyle='#fafcff';for(let q=0;q<W;q++){const v=cam+q/S;if(v>=0){const t=Math.round(gy(v));x.fillRect(q,t,1,H-t)}else{const t=Math.round(gy(v));x.fillRect(q,t,1,3);x.fillStyle='#684a24';x.fillRect(q,t+3,1,2);if(Math.round(v*2)%12==0)x.fillRect(q,t+5,1,40);x.fillStyle='#fafcff'}}
for(let v=50;v<=130;v+=10){const a=X(v),b=gy(v),k=v==90;R(a,b-5,1,6,k?'#ce2622':'#4480be');R(a,b,1,10,k?'#ce2622':'#96c4e8');text(v,a,b+12,k?'#ce2622':'#4480be',1,1)}
stand(n,J.suit,X(m),gy(m)-y*1.9+1);foot(label,m>0?Math.min(m,J.dist).toFixed(1)+' M':'')};
const msg=(y=24)=>{if(J.mt>0)tip(J.msg,'#f8cc3c',y)};
const say=(m,t=.7)=>{J.msg=m;J.mt=t};
const wind=()=>{box(3,3,38,9);box(3,13,38,9);text(J.fw>0?'FRONTE+'+J.fw:J.fw<0?'CODA'+J.fw:'NEUTRO',5,15,J.fw>0?'#7ad69a':J.fw<0?'#f07864':'#b0cce8');text('VENTO',5,5);for(let i=0;i<Math.abs(J.wind);i++)text(J.wind>0?'>':'<',27+i*4,5,'#f8cc3c')};
const go=s=>{J.st=s;J.t=0};
const jump=()=>{if(J.q>.85){say('STACCO PERFETTO!',1.1);jingle([523,784])}else if(J.q>.45){say('BUONO STACCO',1.1);beep(600,.1)}else{say(J.q>0?'STACCO DEBOLE':'STACCO MANCATO',1.1);beep(180,.15,'sawtooth')}J.vh=1.15+1.05*J.q;J.h=1.5;J.pos=0;J.log=[];go('fly')};
const touch=()=>{const fall=J.land==null||Math.abs(J.tilt)>.9;J.fell=fall;J.dist=Math.round(J.pos*2)/2;J.bavg=J.bt?J.bal/J.bt:0;J.alt=0;J.sv=20;
if(fall){say(J.land==null?'NIENTE ATTERRAGGIO':'SBILANCIATO!',1.4);beep(90,.4,'sawtooth',.08)}else{say(J.land=='tele'?'TELEMARK!':'ATTERRATO',1.4);jingle(J.dist>=90?[523,659,784,1047]:[523,659])}
const base=fall?9.5:J.land=='tele'?18.2:16.4;J.j=[0,1,2,3,4].map(()=>clamp(Math.round((base+(J.bavg-.6)*3.4+(Math.random()-.5)*1.4)*2)/2,5,20));
const o=[...J.j].sort((a,b)=>a-b);J.style=o[1]+o[2]+o[3];J.tot=Math.max(0,Math.round((60+(J.dist-90)*2+J.style)*10)/10);go('slide')};
return{id:'salto',name:'SALTO CON GLI SCI',label:'Salto con gli sci',unit:'p',rounds:2,sides:true,
help:['TOCCA QUANDO SEI NEL VERDE','STACCA SULLA RIGA ROSSA','IN VOLO RESTA IN EQUILIBRIO','ALLA SCRITTA VERDE ATTERRA'],
get J(){return J},
newRound(){const w=Math.round((Math.random()*2-1)*3)||1;air=[w,Math.round((Math.random()*2-1)*3)]},
start(p,round){J={st:'run',t:0,suit:p.suit,round,D:88,v:9,sp:0,ph:0,lastBeat:-1,msg:'',mt:0,q:null,pos:0,alt:6,tilt:0,tv:0,wind:air[0],fw:air[1],seed:Math.random()*9,bal:0,bt:0,land:null,dist:0,log:[]};G=J},
down(z){const s=J.st;
if(s=='run'){if(J.D>26){const beat=Math.floor(J.ph);if(beat==J.lastBeat)return;J.lastBeat=beat;const e=Math.abs(J.ph%1-.5)*2;if(e<.5)J.sp+=.25*(1-e)**1.6;else J.sp-=.05;J.sp=clamp(J.sp,0,1);if(e<.22){say('PERFETTO!');beep(880,.09)}else if(e<.5){say('BENE');beep(660,.08)}else{say('FUORI TEMPO');beep(160,.12,'sawtooth')}}
else if(J.D<17){J.q=clamp(1-Math.max(0,Math.abs(J.D-1.6)-.4)/8,0,1);jump()}}
else if(s=='fly'&&J.land==null&&(z==0||J.vh<0&&J.alt<4.5)){if(J.alt>8||J.vh>0){say('TROPPO PRESTO!');return}J.land=J.alt<4.5?'tele':'two';beep(440,.06);return true}
else if(s=='slide'&&J.t>1.2)go('replay');else if(s=='replay'&&J.t>.4)go('card');else if(s=='card'&&J.t>.6)J.done={v:J.tot,rec:J.fell?0:J.dist}},
step(dt,hold){J.t+=dt;if(J.mt>0)J.mt-=dt;const s=J.st;moveSnow(dt,J.wind*4,s=='fly'?1.2:s=='run'?.5:0);
if(s=='run'){J.ph+=dt/.92;J.v+=(13+11*J.sp-J.v)*dt*1.1;J.D-=J.v*dt;hiss(.02+J.v*.002);if(J.D<=-1.2){J.q=0;jump()}}
else if(s=='fly'){const t=J.t,g=J.wind*.14+Math.sin(t*2.1+J.seed)*.3+Math.sin(t*5.3+J.seed*3)*.15;J.tv+=(J.land?-J.tilt*9:g+J.tilt*.8+hold*3.4)*dt;J.tv*=Math.exp(-1.5*dt);J.tilt=clamp(J.tilt+J.tv*dt,-1,1);if(Math.abs(J.tilt)==1)J.tv*=.5;
const b=1-Math.abs(J.tilt);J.bal+=b*dt;J.bt+=dt;const k=dt*(J.vh<0&&J.alt<5?.42:.82);J.vh-=(1.98-.75*b-J.fw*.055+(J.land=='two'?1.6:J.land?.7:0))*k;J.h+=J.vh*k;J.alt=Math.max(0,J.h*4);J.pos+=(18.5+7.5*J.sp)*k;hiss(.06+Math.abs(J.tilt)*.05);J.log.push([J.pos,J.alt]);if(J.h<=0)touch()}
else if(s=='slide'){J.sv*=Math.exp(-1.1*dt);J.pos=Math.min(J.pos+J.sv*dt,END-14);if(J.t>3)go('replay')}
else{hiss(0);if(s=='replay'&&J.t>3.9)go('card')}},
draw(){const s=J.st,blink=J.t%.8<.5;
if(s=='run'){hillScene(-Math.max(0,J.D),6,HZ,0);ramp(J.D);const y=88+(J.v>14&&J.t*20%2>1?1:0);shadow(80,85,12);stand(J.D<3?'push':J.t*8%2>1?'in1':'in0',J.suit,80,y);snow();wind();
if(J.D>26){box(43,3,82,13);R(46,6,76,7,'#546c94');R(65,6,38,7,'#2a9a5c');R(76,6,16,7,'#7ad69a');const u=J.ph%2,t=u<1?u:2-u;R(45+t*76,4,3,11,'#fafcff');tip('TOCCA NEL VERDE');msg(34)}
else{const near=J.D<17;box(43,3,82,13);R(46,6,76,7,'#546c94');R(46+76*(1-3.4/26),6,76*3/26,7,'#ce2622');R(46,8,clamp(76*(1-J.D/26),0,76),3,'#f8cc3c');tip(near?'TOCCA SUL ROSSO!':'PRONTO...',near?'#f07864':'#fafcff')}
foot('RINCORSA',Math.round(J.v*3.6)+' KM/H')}
else if(s=='fly'){hillScene(J.pos,J.alt,HZ,J.tilt);const gy=HZ+(J.alt+2)*FOC/4.5;if(gy<96)shadow(80+J.tilt*4,gy,13);
if(J.land)stand(J.land,J.suit,80+J.tilt*6,Math.min(87,gy+2));else put('f'+clamp(3+Math.round(J.tilt*3.6),0,6),J.suit,80+J.tilt*9,60-clamp(J.vh,-1,2)*3);
snow();wind();box(149,14,8,62);const ay=clamp(1-J.alt/15,0,1);R(151,16+58*(1-8/15),4,58*3.5/15,'#ecba1e');R(151,16+58*(1-4.5/15),4,58*4.5/15,'#2a9a5c');R(150,15+56*ay,6,2,'#fafcff');
box(55,79,50,8);R(72,80,16,6,'#2a9a5c');R(79+J.tilt*22,79,3,8,Math.abs(J.tilt)>.6?'#ce2622':'#fafcff');
if(J.land==null&&J.alt<8&&J.vh<0)tip(J.alt<4.5?'TOCCA ORA!':'PRONTO AD ATTERRARE',J.alt<4.5?'#7ad69a':'#f8cc3c');else if(J.mt<=0&&J.t<2.6)tip('< RESTA IN EQUILIBRIO >');else msg();foot('VOLO',J.pos.toFixed(1)+' M')}
else if(s=='slide'){hillScene(J.pos,0,HZ,0);const y=HZ+2*FOC/4.5+2,t=J.t;shadow(80,y-2,15);if(J.fell)stand('crash',J.suit,80,y+2);else stand(t<.9?J.land:t<1.6?'two':'joy',J.suit,80,y+(t>1.6&&J.dist>=85&&t*6%2>1?-1:0));if(t<1)for(let i=0;i<14;i++)R(80+(i%2?1:-1)*(8+i*2.2+t*18),y-Math.abs(Math.sin(i*3+t*5))*12,2,1,'#96c4e8');snow();msg();foot(J.fell?'CADUTA':'ARRIVO',J.dist.toFixed(1)+' M')}
else if(s=='replay'){const t=J.t,L=J.log;if(t<.7)side(-14+t*20,0,'s_in','REPLAY');else{const u=(t-.7)/2.2;if(u<1){const e=L[Math.min(L.length-1,u*L.length|0)]||[0,0];side(e[0],e[1],'s_fly','REPLAY')}else side(J.dist+(1-Math.exp(-(u-1)*3))*7,0,J.fell?'s_crash':'s_tele','REPLAY')}if(blink)R(4,4,4,4,'#ce2622');text('REPLAY',11,4)}
else{hillScene(END-16,0,HZ,0);box(14,6,132,80);R(15,7,130,9,'#223ea4');text('SALTO '+(J.round+1)+' DI 2',80,9,'#fafcff',1,1);text(J.dist.toFixed(1)+' M',80,21,'#f8cc3c',3,1);text(J.fell?(J.land==null?'CADUTA: NON HAI TOCCATO':'CADUTA: TROPPO INCLINATO'):J.dist>=90?'OLTRE IL PUNTO K':'PUNTO K: 90 M',80,39,'#96c4e8',1,1);
const o=J.j.map((v,i)=>[v,i]).sort((a,b)=>a[0]-b[0]),cut=[o[0][1],o[4][1]];J.j.forEach((v,i)=>{const no=cut.includes(i);box(19+i*25,48,22,11,no?'#181a30':'#223ea4');text(v.toFixed(1),30+i*25,51,no?'#546c94':'#fafcff',1,1)});
text('STILE '+J.style.toFixed(1),19,65,'#96c4e8');text('PUNTI '+J.tot.toFixed(1),141,65,'#fafcff',1,2);if(blink)text('TOCCA PER CONTINUARE',80,76,'#f8cc3c',1,1);foot('VEL '+Math.round(J.sp*100),'STACCO '+Math.round(J.q*100)+' VOLO '+Math.round(J.bavg*100))}}}
})();
