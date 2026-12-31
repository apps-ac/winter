// Cinque sotto zero: grafica, testo, suoni
const $=i=>document.getElementById(i),cv=$('c'),x=cv.getContext('2d'),W=160,H=100,FOC=115,HZ=34;
const PAL=DATA.pal,SP=DATA.sp,CH='0123456789abcdefghijklmnopqrstuvwxyz';
const rgb=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16));
// colori tuta: [luce, base, ombra, scuro]
const SUIT=[['#f07864','#ce2622','#8c1828','#5c122c'],['#fae482','#ecba1e','#b07a18','#684a24'],['#7ad69a','#2a9a5c','#1c6448','#123a38'],['#c49af0','#7a44bc','#4c2a80','#2c1a50'],['#8cc4f8','#3478d8','#204c9c','#142c64'],['#fcb870','#e87420','#a04814','#602c14'],['#fafcff','#d0dcec','#8098b8','#546c94']];
const FROM=['#f07864','#ce2622','#8c1828','#5c122c'];
const FT=Object.fromEntries('A010101111101101 B110101110101110 C011100100100011 D110101101101110 E111100110100111 F111100110100100 G011100101101011 H101101111101101 I111010010010111 J001001001101010 K101101110101101 L100100100100111 M101111111101101 N110101101101101 O010101101101010 P110101110100100 Q010101101110011 R110101110101101 S011100010001110 T111010010010010 U101101101101111 V101101101101010 W101101111111101 X101101010101101 Y101101010010010 Z111001010100111 0111101101101111 1010110010010111 2111001111100111 3111001111001111 4101101111001001 5111100111001111 6111100111101111 7111001001001001 8111101111101111 9111101111001111 :000010000010000 .000000000000010 /001001010100100 !010010010000010 +000010111010000 -000000111000000 >100010001010100 <001010100010001 ?110001010000010'.split(' ').map(s=>[s[0],s.slice(1)]));
const R=(a,b,w,h,c)=>{x.fillStyle=c;x.fillRect(Math.round(a),Math.round(b),Math.round(w),Math.round(h))};
const text=(s,a,b,c='#fafcff',k=1,al=0)=>{s=String(s);const w=s.length*4*k-k;a=Math.round(al==1?a-w/2:al==2?a-w:a);b=Math.round(b);x.fillStyle=c;for(let i=0;i<s.length;i++){const f=FT[s[i]];if(f)for(let j=0;j<15;j++)if(f[j]=='1')x.fillRect(a+(i*4+j%3)*k,b+(j/3|0)*k,k,k)}};
const box=(a,b,w,h,c='#181a30',e='#546c94')=>{R(a,b,w,h,e);R(a+1,b+1,w-2,h-2,c)};
const poly=(p,c)=>{x.fillStyle=c;let a=1e9,b=-1e9;for(const q of p){a=Math.min(a,q[1]);b=Math.max(b,q[1])}a=Math.max(0,Math.floor(a));b=Math.min(H,Math.ceil(b));for(let y=a;y<b;y++){const m=y+.5,s=[];for(let i=0;i<p.length;i++){const q=p[i],r=p[(i+1)%p.length];if((q[1]<=m)!=(r[1]<=m))s.push(q[0]+(m-q[1])*(r[0]-q[0])/(r[1]-q[1]))}s.sort((u,v)=>u-v);for(let i=0;i+1<s.length;i+=2){const l=Math.max(0,Math.round(s[i])),r=Math.min(W,Math.round(s[i+1]));if(r>l)x.fillRect(l,y,r-l,1)}}};
// ---- atleti
const cache={};
const sprite=(n,p)=>{const k=n+p;if(cache[k])return cache[k];const s=SP[n],c=document.createElement('canvas');c.width=s.w;c.height=s.h;const g=c.getContext('2d'),im=g.createImageData(s.w,s.h);
for(let i=0;i<s.d.length;i++){if(s.d[i]=='.')continue;let h=PAL[CH.indexOf(s.d[i])];const j=FROM.indexOf(h);if(j>=0)h=SUIT[p][j];const v=rgb(h);im.data.set([v[0],v[1],v[2],255],i*4)}g.putImageData(im,0,0);return cache[k]={c,s}};
const put=(n,p,a,b)=>{const{c,s}=sprite(n,p);x.drawImage(c,Math.round(a+s.x),Math.round(b+s.y))};
// appoggia i piedi a y
const stand=(n,p,a,b)=>{const{c,s}=sprite(n,p);x.drawImage(c,Math.round(a+s.x),Math.round(b-s.h))};
// ---- paesaggio fisso
const rng=s=>()=>(s=s*16807%2147483647)/2147483647;
const land=document.createElement('canvas');land.width=200;land.height=40;
{const g=land.getContext('2d'),r=rng(77),pk=[];for(let q=-10;q<215;q+=12+r()*12)pk.push([q,38-24*(.45+r()*.55),19+r()*13]);pk.sort((a,b)=>a[1]-b[1]);
const p=(a,b,c)=>{g.fillStyle=c;g.fillRect(a,b,1,1)};
for(const[X,t,w]of pk){const h=38-t;let z=0;for(let y=t|0;y<=38;y++){const d=y-t,hw=d/h*w;z+=((r()*3|0)-1)*.8;for(let q=X-hw|0;q<=X+hw;q++){const sn=d<h*.42+((q*5+500)%7-3)*.9,l=q<X+z;p(q,y,sn?(l?'#fafcff':'#b0cce8'):(l?'#8098b8':'#546c94'))}}}
for(let q=-2;q<202;q+=4){const h=4+r()*4|0;for(let y=0;y<h;y++){const w=y*.36|0;for(let d=-w;d<=w;d++)p(q+d,40-h+y,d<=0?'#246054':'#123a38')}}}
const treeC={};
const tree=(a,b,h)=>{h=Math.min(90,Math.max(3,Math.round(h)));if(!treeC[h]){const c=document.createElement('canvas'),w=Math.ceil(h*.34)*2+3;c.width=w;c.height=h;const g=c.getContext('2d'),m=w>>1,n=h<9?2:h<22?3:4,t=Math.max(1,h/9|0),u=h-t,p=(X,Y,f)=>{g.fillStyle=f;g.fillRect(X,Y,1,1)};
for(let y=0;y<t;y++)for(let d=0;d<Math.max(1,h/12|0);d++)p(m+d,h-1-y,'#603c24');
for(let y=0;y<u;y++){const k=y*n/u,i=k|0,f=k-i,q=u*.3*((i+f)/n*.62+f*.38*((i+1)/n)+.03)|0;for(let d=-q;d<=q;d++)p(m+d,y,(f<.42&&i>0||y<u*.12)&&d<=q*.35?'#f4faff':d<-q*.2?'#348454':d<q*.5?'#1c5c44':'#123a38')}treeC[h]=c}
const c=treeC[h];x.drawImage(c,Math.round(a-c.width/2),Math.round(b-h))};
// ---- suoni
let ac=null,mute=false,wind=null;
const audio=()=>{if(ac||mute)return;try{ac=new(window.AudioContext||window.webkitAudioContext)();const n=ac.sampleRate,b=ac.createBuffer(1,n*2,n),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=b;s.loop=true;f.type='bandpass';f.frequency.value=600;g.gain.value=0;s.connect(f).connect(g).connect(ac.destination);s.start();wind={f,g}}catch(e){ac=null}};
const beep=(f,t=.08,ty='square',v=.05,at=0)=>{if(!ac||mute)return;const o=ac.createOscillator(),g=ac.createGain(),n=ac.currentTime+at;o.type=ty;o.frequency.value=f;g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(.0005,n+t);o.connect(g).connect(ac.destination);o.start(n);o.stop(n+t)};
const hiss=v=>{if(wind)wind.g.gain.setTargetAtTime(mute?0:v,ac.currentTime,.1)};
const jingle=a=>a.forEach((f,i)=>beep(f,.16,'square',.05,i*.12));

const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const pr=(X,Z,h,hz)=>[80+X*FOC/Z,hz+h*FOC/Z];
const flakes=[];{const r=rng(3);for(let i=0;i<26;i++)flakes.push([r()*160,r()*90,.4+r()])}
const moveSnow=(dt,wx,rush)=>{for(const f of flakes){f[1]+=(f[2]*14+rush*Math.abs(f[1]-34)*.6)*dt;f[0]+=(wx+(f[0]-80)*rush)*dt;if(f[1]>90||f[0]<0||f[0]>160){f[1]=Math.random()*40;f[0]=Math.random()*160}}};
const snow=()=>{for(const f of flakes)R(f[0],f[1],1,1,'#fafcff')};
const foot=(a,b)=>{R(0,90,W,10,'#181a30');R(0,90,W,1,'#546c94');text(a,3,93,'#f8cc3c');text(b,157,93,'#fafcff',1,2)};
const tip=(s,c='#fafcff',y=24)=>{const w=s.length*4+5;box(80-w/2,y,w,9);text(s,80,y+2,c,1,1)};
const shadow=(a,b,w)=>{R(a-w,b-1,w*2,3,'#b0cce8');R(a-w+2,b-2,w*2-4,5,'#b0cce8')};
const back=(hz,sway)=>{R(0,0,W,H,'#3a8eee');R(0,hz-10,W,12,'#78befa');x.drawImage(land,-20-clamp(sway,-20,20),hz-39);R(0,hz,W,H-hz,'#deecf6')};
const small=(n,p,a,b,k)=>{const{c,s}=sprite(n,p);x.imageSmoothingEnabled=false;const w=Math.max(1,Math.round(s.w*k)),h=Math.max(1,Math.round(s.h*k));x.drawImage(c,Math.round(a-w/2),Math.round(b-h),w,h)};
// triangolo pieno: d=-1 sinistra, 1 destra
const arrow=(a,b,d,c)=>{for(let i=0;i<7;i++)R(d<0?a+i:a-i,b-i,1,i*2+1,c)};
const tm=t=>{const m=Math.floor(t/60),s=(t%60).toFixed(2).padStart(5,'0');return m+':'+s};
// ---- bandiere 12x8
const NAT=[['ITA','Italia',4],['AUT','Austria',0],['CAN','Canada',0],['CZE','Cechia',4],['FIN','Finlandia',6],['FRA','Francia',4],['GER','Germania',1],['JPN','Giappone',6],['GBR','Gran Bretagna',3],['NOR','Norvegia',0],['NED','Paesi Bassi',5],['POL','Polonia',6],['ESP','Spagna',1],['USA','Stati Uniti',3],['SWE','Svezia',1],['SUI','Svizzera',0]];
const FL={ITA:['v','#2a9a5c','#fafcff','#ce2622'],FRA:['v','#223ea4','#fafcff','#ce2622'],AUT:['h','#ce2622','#fafcff','#ce2622'],GER:['h','#181a30','#ce2622','#ecba1e'],NED:['h','#ce2622','#fafcff','#223ea4'],POL:['h','#fafcff','#fafcff','#ce2622','#ce2622'],NOR:['c','#ce2622','#fafcff','#223ea4'],SWE:['c','#3478d8','#ecba1e','#ecba1e'],FIN:['c','#fafcff','#3478d8','#3478d8']};
const flagPix=(n,F)=>{const d=FL[n];if(d&&d[0]=='v')[0,1,2].forEach(i=>F(i*4,0,4,8,d[i+1]));
else if(d&&d[0]=='h'){const k=d.length-1;if(k==4){F(0,0,12,4,d[1]);F(0,4,12,4,d[3])}else{F(0,0,12,3,d[1]);F(0,3,12,2,d[2]);F(0,5,12,3,d[3])}}
else if(d){F(0,0,12,8,d[1]);F(3,0,3,8,d[2]);F(0,3,12,3,d[2]);F(4,0,1,8,d[3]);F(0,4,12,1,d[3])}
else if(n=='CZE'){F(0,0,12,4,'#fafcff');F(0,4,12,4,'#ce2622');for(let i=0;i<4;i++){F(0,i,i+1,1,'#223ea4');F(0,7-i,i+1,1,'#223ea4')}}
else if(n=='JPN'){F(0,0,12,8,'#fafcff');F(4,2,4,4,'#ce2622')}
else if(n=='SUI'){F(0,0,12,8,'#ce2622');F(5,1,2,6,'#fafcff');F(3,3,6,2,'#fafcff')}
else if(n=='CAN'){F(0,0,12,8,'#fafcff');F(0,0,3,8,'#ce2622');F(9,0,3,8,'#ce2622');F(5,2,2,4,'#ce2622');F(4,3,4,2,'#ce2622')}
else if(n=='ESP'){F(0,0,12,8,'#ce2622');F(0,2,12,4,'#ecba1e')}
else if(n=='USA'){F(0,0,12,8,'#fafcff');for(let i=0;i<8;i+=2)F(0,i,12,1,'#ce2622');F(0,0,5,4,'#223ea4')}
else{F(0,0,12,8,'#223ea4');for(let i=0;i<8;i++){const a=Math.round(i*1.5);F(a,i,2,1,'#fafcff');F(10-a,i,2,1,'#fafcff')}F(4,0,4,8,'#fafcff');F(0,2,12,4,'#fafcff');F(5,0,2,8,'#ce2622');F(0,3,12,2,'#ce2622')}};
const flag=(n,a,b)=>flagPix(n,(X,Y,w,h,c)=>R(a+X,b+Y,w,h,c));
const suitOf=n=>(NAT.find(q=>q[0]==n)||NAT[0])[2];
