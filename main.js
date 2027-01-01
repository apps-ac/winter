// Flusso: menu, torneo, allenamento, classifiche, salvataggi, comandi
const VER='1.0.1';
// tempi di riferimento [ottimo, discreto] misurati con giocatori simulati; salto: punti dei due salti
const CAL={discesa:[50.5,66],slittino:[42.6,51],fondo:[94,118],salto:[310,150],gigante:[52.3,76],biathlon:[103,160],pattini:[45.8,57],bob:[46.6,55.5]};
const RIVALS=[['HOLM','NOR'],['KELLER','SUI'],['RENARD','FRA'],['HUBER','AUT'],['LINDQVIST','SWE'],['COLE','USA'],['TANABE','JPN'],['BRANDT','GER']];
const DIFF=['Facile','Medio','Difficile'];
let DB={v:1,rec:{},pl:[{n:'ROSSO',c:'ITA'},{n:'GIALLO',c:'FRA'},{n:'VERDE',c:'AUT'},{n:'VIOLA',c:'NOR'}],num:1,diff:0,tor:null,mute:false};
const store=()=>{try{localStorage.setItem('csz',JSON.stringify(DB))}catch(e){}};
const cleanName=s=>String(s||'').toUpperCase().normalize('NFD').replace(/[^A-Z0-9 .-]/g,'').slice(0,9);
const okNat=c=>NAT.some(q=>q[0]==c)?c:'ITA';
const adopt=d=>{if(!d||d.v!==1||typeof d.rec!='object'||!Array.isArray(d.pl)||d.pl.length!=4)return false;
const rec={};for(const e of EVENTS){const r=d.rec[e.id];if(r&&Number.isFinite(r.v))rec[e.id]={v:r.v,n:cleanName(r.n),c:okNat(r.c)}}
let tor=null;const t=d.tor;if(t&&Array.isArray(t.who)&&t.who.length==8&&t.idx>=0&&t.idx<EVENTS.length)tor={idx:t.idx|0,diff:clamp(t.diff|0,0,2),num:clamp(t.num|0,1,4),who:t.who.map(w=>({n:cleanName(w.n),c:okNat(w.c),ai:!!w.ai,k:+w.k||0,m:[0,1,2].map(i=>(w.m&&w.m[i])|0),pt:w.pt|0}))};
DB={v:1,rec,pl:d.pl.map(p=>({n:cleanName(p.n),c:okNat(p.c)})),num:clamp(d.num|0,1,4),diff:clamp(d.diff|0,0,2),tor,mute:!!d.mute};return true};
try{const s=localStorage.getItem('csz');if(s)adopt(JSON.parse(s));else{const o=JSON.parse(localStorage.getItem('csz-record')||'null');if(o&&o.m>0)DB.rec.salto={v:o.m,n:'DEMO',c:'ITA'}}}catch(e){}
mute=DB.mute;

let S={m:'menu',t:0},hold=0;
const holds=new Map(),upd=()=>{hold=0;for(const v of holds.values())hold+=v;hold=clamp(hold,-1,1)};
const go=m=>{S.m=m;S.t=0;holds.clear();upd();ui()};
const better=(e,a,b)=>e.id=='salto'?a>b:a<b;
const show=(e,v)=>e.unit=='p'?v.toFixed(1):tm(v);
const makeWho=(num,diff)=>[...DB.pl.slice(0,num).map((p,i)=>({n:p.n||'G'+(i+1),c:p.c,ai:false,k:0,m:[0,0,0],pt:0})),...RIVALS.slice(0,8-num).map(([n,c],i)=>({n,c,ai:true,k:(i-3)*.05,m:[0,0,0],pt:0}))];
const aiScore=(e,w,diff)=>{const[a,b]=CAL[e.id],q=clamp([.95,.6,.27][diff]+w.k*1.2+(Math.random()-.5)*.34,.04,1.5);const v=a+(b-a)*q;return e.unit=='p'?Math.round(v*10)/10:Math.round(v*100)/100};
const openEvent=(ev,who,num,diff,tor)=>{audio();S={...S,ev,who,num,diff,tor,p:0,r:0,sum:Array(num).fill(0),best:Array(num).fill(0),rec:false};if(ev.newRound)ev.newRound();go('intro')};
const cur=()=>({...S.who[S.p],suit:suitOf(S.who[S.p].c)});
const nextTurn=()=>{S.p++;if(S.p>=S.num){S.p=0;S.r++;if(S.r<S.ev.rounds&&S.ev.newRound)S.ev.newRound()}if(S.r>=S.ev.rounds)ranking();else go('intro')};
const finishRun=()=>{const d=S.ev.J.done,e=S.ev;hiss(0);S.sum[S.p]=Math.round((S.sum[S.p]+d.v)*100)/100;S.last=d.v;const rv=e.id=='salto'?d.rec:d.v;S.rec=false;const o=DB.rec[e.id];if(rv>0&&(!o||better(e,rv,o.v))){DB.rec[e.id]={v:rv,n:S.who[S.p].n,c:S.who[S.p].c};S.rec=true;store();jingle([659,784,988,1319])}
if(e.id=='salto'&&!S.rec)nextTurn();else go('res')};
const ranking=()=>{const e=S.ev;S.rows=S.who.map((w,i)=>({w,v:w.ai?aiScore(e,w,S.diff):S.sum[i]})).sort((a,b)=>better(e,a.v,b.v)?-1:better(e,b.v,a.v)?1:0);
if(S.tor){S.rows.forEach((r,i)=>{if(i<3)r.w.m[i]++;r.w.pt+=[10,8,6,5,4,3,2,1][i]});S.tor.idx++;DB.tor=S.tor.idx<EVENTS.length?S.tor:null;store()}
jingle(S.rows[0].w.ai?[523,659]:[523,659,784,1047]);go('rank')};
const medalRows=()=>[...S.who].sort((a,b)=>b.m[0]-a.m[0]||b.m[1]-a.m[1]||b.m[2]-a.m[2]||b.pt-a.pt);
const press=()=>{if(S.t<.35)return;if(S.m=='intro'){S.ev.start(cur(),S.r);go('play')}
else if(S.m=='res')nextTurn();
else if(S.m=='rank'){if(S.tor)go('medals');else toMenu()}
else if(S.m=='medals'){if(S.tor.idx<EVENTS.length)openEvent(EVENTS[S.tor.idx],S.tor.who,S.tor.num,S.tor.diff,S.tor);else{jingle([523,659,784,1047,784,1047,1319]);go('podium')}}
else if(S.m=='podium'&&S.t>1)toMenu()};
const toMenu=()=>{hiss(0);go('menu');menu()};

const card=(y,h,t,c='#223ea4')=>{box(8,y,144,h);R(9,y+1,142,9,c);text(t,80,y+3,'#fafcff',1,1)};
const tapHint=(s,y)=>{if(S.t%.8<.5)text(s,80,y,'#f8cc3c',1,1)};
const bg=()=>{hillScene2()};
const hillScene2=()=>{back(HZ,Math.sin(S.t*.2)*8);R(0,60,W,30,'#fafcff');for(let i=0;i<9;i++)tree(6+i*19,58+(i*7%5)*2,16+(i*5%4)*4);snow()};
const draw=()=>{const s=S.m;x.setTransform(1,0,0,1,0,0);
if(s=='menu'){back(40,Math.sin(S.t*.3)*8);R(0,66,W,34,'#fafcff');for(let i=0;i<12;i++)tree((i*31+9)%160,56+(i*7%9),12+(i*5%5)*4);
const L=[['gs0',4],['sk0',1],['bo2',0],['f3',5],['xc1',2]],k=Math.floor(S.t/2.2)%L.length,u=S.t%2.2;const n=L[k];const X=u<.25?-30+u/.25*110:u>1.95?80+(u-1.95)/.25*110:80;shadow(X,92,14);stand(n[0],n[1],X,94);snow();
R(0,4,W,24,'#181a30');R(0,4,W,1,'#f8cc3c');R(0,27,W,1,'#f8cc3c');text('CINQUE SOTTO ZERO',80,8,'#fafcff',2,1);text('OTTO GARE SULLA NEVE',80,20,'#96c4e8',1,1);return}
if(s=='play'){S.ev.draw();return}
hillScene2();const e=S.ev;
if(s=='intro'){const w=S.who[S.p];card(6,80,e.name);flag(w.c,16,21);text(w.n,32,20,SUIT[suitOf(w.c)][0],2);if(e.rounds>1)text('SALTO '+(S.r+1)+' DI '+e.rounds,146,35,'#96c4e8',1,2);
e.help.forEach((h,i)=>text(h,14,42+i*8,'#fafcff'));tapHint('TOCCA PER PARTIRE',77);const r=DB.rec[e.id];foot(S.tor?'GARA '+(S.tor.idx+1)+' DI '+EVENTS.length:'ALLENAMENTO',r?'RECORD '+(e.id=='salto'?r.v.toFixed(1)+' M':tm(r.v)):'')}
else if(s=='res'){const w=S.who[S.p];card(14,62,w.n);const rj=e.id=='salto';flag(w.c,14,28);text(rj?DB.rec.salto.v.toFixed(1)+' M':show(e,S.last),84,32,'#f8cc3c',3,1);text(S.rec?'NUOVO RECORD!':'',80,53,'#7ad69a',1,1);if(e.J.miss)text('PENALITA: '+e.J.miss,80,53+(S.rec?-7:0),'#f07864',1,1);tapHint('TOCCA PER CONTINUARE',66);foot(e.name,'')}
else if(s=='rank'){card(2,86,e.name);const lead=S.rows[0].v;S.rows.forEach((r,i)=>{const y=14+i*8;if(!r.w.ai)R(10,y-1,140,8,'#223a80');text(i+1,13,y+1,['#f8cc3c','#d0dcec','#e8954a'][i]||'#8098b8');flag(r.w.c,20,y-1);text(r.w.n,35,y+1,r.w.ai?'#d0dcec':'#fafcff');text(i&&e.unit=='t'?'+'+(r.v-lead).toFixed(2):show(e,r.v),147,y+1,'#fafcff',1,2)});tapHint('TOCCA PER CONTINUARE',80);foot('CLASSIFICA',DIFF[S.diff].toUpperCase())}
else if(s=='medals'){card(2,86,'MEDAGLIERE');['#f8cc3c','#d0dcec','#e8954a'].forEach((c,i)=>R(90+i*14,14,5,5,c));text('PUNTI',147,14,'#96c4e8',1,2);medalRows().forEach((w,i)=>{const y=22+i*7;if(!w.ai)R(10,y-1,140,7,'#223a80');text(i+1,13,y,'#8098b8');text(w.c,20,y,'#96c4e8');text(w.n,35,y);w.m.forEach((v,j)=>text(v,91+j*14,y,v?'#fafcff':'#546c94'));text(w.pt,147,y,'#fafcff',1,2)});tapHint(S.tor.idx<EVENTS.length?'TOCCA: PROSSIMA GARA':'TOCCA: PREMIAZIONE',81);foot('GARE FATTE: '+S.tor.idx+' DI '+EVENTS.length,'')}
else if(s=='podium'){const o=medalRows();[[1,48,14],[0,80,22],[2,112,9]].forEach(([i,X,h])=>{const w=o[i];box(X-16,88-h,32,h+2,'#223ea4');text(i+1,X,88-h+3,['#f8cc3c','#d0dcec','#e8954a'][i],h>10?2:1,1);small('joy',suitOf(w.c),X,89-h-(Math.sin(S.t*5+i)>.6?2:0),.62);flag(w.c,X-6,88-h-24)});box(2,2,156,19);text('CAMPIONE: '+o[0].n,80,5,'#f8cc3c',1,1);text('2. '+o[1].n+'  3. '+o[2].n,80,13,'#fafcff',1,1);for(let i=0;i<30;i++)R((i*37+S.t*9)%160,(i*23+S.t*28)%88,2,2,['#ce2622','#ecba1e','#2a9a5c','#3478d8'][i%4]);if(S.t>1)foot('FINE TORNEO',S.t%.8<.5?'TOCCA PER IL MENU':'')}};
const step=dt=>{S.t+=dt;if(S.m=='play'){const e=S.ev;e.step(dt,hold);if(e.J.done)finishRun()}else moveSnow(dt,4,0);const e=S.m=='play'?S.ev:null;const mid=!e||e.id=='salto'||(e.J.st=='push')||(e.J.st=='shoot');if($('mid').disabled==mid)$('mid').disabled=!mid};

// ---- comandi
const ui=()=>{const p=S.m!='menu';document.body.className=p?'play':'';$('menu').hidden=p;$('pad').hidden=!p;$('quit').hidden=!p;$('ask').hidden=true;$('mid').textContent=S.m=='play'?'Tocca':'Avanti';$('lf').disabled=$('rt').disabled=S.m!='play'};
const down=(id,z)=>{audio();if(ac&&ac.state=='suspended')ac.resume();if(!$('ask').hidden)return;if(S.m=='menu')return;if(S.m!='play'){press();return}
const e=S.ev,used=e.down(z);if(z&&!used&&!e.alt){holds.set(id,z);upd()}};
const up=id=>{if(holds.delete(id))upd()};
cv.addEventListener('pointerdown',e=>{e.preventDefault();const r=cv.getBoundingClientRect(),u=(e.clientX-r.left)/r.width;const j=S.m=='play'&&S.ev.id=='salto';down(e.pointerId,j?(u<.34?-1:u>.66?1:0):(u<.5?-1:1))});
[['lf',-1],['mid',0],['rt',1]].forEach(([i,z])=>{$(i).addEventListener('pointerdown',e=>{e.preventDefault();if(!$(i).disabled)down(e.pointerId,z)});$(i).addEventListener('click',e=>{if(e.detail==0&&!z)down('k',0)})});
// in orizzontale anche i bordi fuori dallo schermo di gioco valgono come sinistra e destra
document.body.addEventListener('pointerdown',e=>{if(e.target===document.body&&S.m!='menu')down(e.pointerId,e.clientX<innerWidth/2?-1:1)});
for(const t of['pointerup','pointercancel'])addEventListener(t,e=>up(e.pointerId));
addEventListener('blur',()=>{holds.clear();upd()});
addEventListener('keydown',e=>{if(e.repeat||S.m=='menu'||e.target.tagName=='BUTTON'&&e.key!='ArrowLeft'&&e.key!='ArrowRight')return;const k=e.key;if(k=='ArrowLeft'||k=='ArrowRight'){e.preventDefault();down(k,k=='ArrowLeft'?-1:1)}else if(k==' '||k=='Enter'){e.preventDefault();down('s',0)}});
addEventListener('keyup',e=>up(e.key));
addEventListener('contextmenu',e=>{if(S.m!='menu')e.preventDefault()});
$('quit').addEventListener('click',()=>{$('ask').hidden=!$('ask').hidden;$('askt').textContent=S.tor?'Uscire? Il torneo resta salvato: riparti da questa gara.':'Uscire dalla gara?'});
$('no').addEventListener('click',()=>$('ask').hidden=true);$('yes').addEventListener('click',toMenu);
// ---- menu
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const drawFlags=()=>document.querySelectorAll('canvas[data-f]').forEach(c=>{const g=c.getContext('2d');flagPix(c.dataset.f,(X,Y,w,h,k)=>{g.fillStyle=k;g.fillRect(X,Y,w,h)})});
const menu=()=>{document.querySelectorAll('#num button').forEach((b,i)=>b.setAttribute('aria-pressed',i+1==DB.num));document.querySelectorAll('#diff button').forEach((b,i)=>b.setAttribute('aria-pressed',i==DB.diff));
$('pl').innerHTML=DB.pl.slice(0,DB.num).map((p,i)=>`<div class="row"><canvas width="12" height="8" data-f="${p.c}" aria-hidden="true"></canvas><input id="n${i}" value="${esc(p.n)}" maxlength="9" autocomplete="off" aria-label="Nome giocatore ${i+1}" placeholder="Nome"><select id="c${i}" aria-label="Nazione giocatore ${i+1}">${NAT.map(q=>`<option value="${q[0]}"${q[0]==p.c?' selected':''}>${q[1]}</option>`).join('')}</select></div>`).join('');
DB.pl.slice(0,DB.num).forEach((p,i)=>{$('n'+i).addEventListener('input',e=>{const v=cleanName(e.target.value);if(e.target.value!==v)e.target.value=v;p.n=v;store()});$('c'+i).addEventListener('change',e=>{p.c=e.target.value;store();menu()})});
const t=DB.tor;$('res').hidden=!t;if(t)$('res').textContent=`Riprendi torneo: gara ${t.idx+1} di ${EVENTS.length}`;
$('evs').innerHTML=EVENTS.map((e,i)=>{const r=DB.rec[e.id];return`<button data-i="${i}"><b>${e.label}</b><span>${r?(e.id=='salto'?r.v.toFixed(1)+' m':tm(r.v))+' '+esc(r.n):'Nessun record'}</span></button>`}).join('');
$('evs').querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>openEvent(EVENTS[b.dataset.i],makeWho(DB.num,DB.diff),DB.num,DB.diff,null)));
$('snd').textContent=mute?'Audio spento':'Audio acceso';drawFlags()};
document.querySelectorAll('#num button').forEach((b,i)=>b.addEventListener('click',()=>{DB.num=i+1;store();menu()}));
document.querySelectorAll('#diff button').forEach((b,i)=>b.addEventListener('click',()=>{DB.diff=i;store();menu()}));
$('new').addEventListener('click',()=>{const t={idx:0,diff:DB.diff,num:DB.num,who:makeWho(DB.num,DB.diff)};DB.tor=t;store();openEvent(EVENTS[0],t.who,t.num,t.diff,t)});
$('res').addEventListener('click',()=>{const t=DB.tor;if(t)openEvent(EVENTS[t.idx],t.who,t.num,t.diff,t)});
$('snd').addEventListener('click',()=>{mute=!mute;DB.mute=mute;store();if(!mute)audio();hiss(0);menu()});
$('code').addEventListener('focus',e=>e.target.select());
$('mk').addEventListener('click',()=>{const c=btoa(unescape(encodeURIComponent(JSON.stringify(DB))));$('code').value=c;$('cm').textContent='Codice creato: copialo e conservalo.';try{navigator.clipboard.writeText(c).then(()=>$('cm').textContent='Codice creato e copiato.',()=>{})}catch(e){}});
$('ld').addEventListener('click',()=>{let ok=false;try{ok=adopt(JSON.parse(decodeURIComponent(escape(atob($('code').value.trim())))))}catch(e){}$('cm').textContent=ok?'Salvataggio ripristinato.':'Codice non valido: non ho cambiato nulla.';if(ok){mute=DB.mute;store();menu()}});
$('ver').textContent='Versione '+VER;
let last=0;const loop=t=>{const dt=Math.min(.05,(t-last)/1000||0);last=t;if($('ask').hidden)step(dt);draw();requestAnimationFrame(loop)};
ui();menu();requestAnimationFrame(loop);
