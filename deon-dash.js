/* Deon Dash: No Timeouts. Side Quest // 001
   No libraries and no network calls beyond its own images and typeface.
   Saves two things on this device only: best score and the sound setting. */
{
const root=document.getElementById('dd');
if(root){
const q=s=>root.querySelector(s),cv=q('canvas'),out=cv.getContext('2d'),buf=document.createElement('canvas'),x=buf.getContext('2d');
const panel=q('.dp'),msg=q('#ddmsg'),res=q('#ddres'),go=q('#ddgo'),say=q('#ddsay'),bs=document.getElementById('ddsound'),bp=document.getElementById('ddpause'),logo=q('.dp img'),name=q('.dn');
const H=190,G=160,T=48,LEAP=84,SOFT=96,ENV=['hometown','campus','overseas','cosmic'],LABEL=['Hometown Hustle','Campus Grind','Overseas Mode','Beyond the Court'],END=ENV.length-1,LAYER=['far','mid','near','ground'],PAR={far:.18,mid:.4,near:.75,ground:1};
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const DEON={idle:[0,4],run:[1,8],jump:[2,2],air:[3,1],land:[4,2],stumble:[5,3],over:[6,6]};
/* sheet row, width, height, frames, then the part that hurts: left, right, height. Always kinder than the drawing. */
const OB={
 trash:[382,66,40,1,6,49,27],dog:[152,50,38,2,5,43,27],sneaker:[114,58,38,1,6,50,27],ball:[360,22,22,4,4,18,16],pothole:[348,54,12,1,10,44,3],
 referee:[0,48,58,2,17,37,48],grandma:[58,56,56,2,23,43,45],controller:[314,50,34,2,6,44,25],rack:[422,54,46,1,6,48,37],hero:[190,64,60,2,14,53,37],defender:[250,56,64,2,18,39,52],
 suitcase:[682,46,46,1,8,38,34],clock:[728,42,44,2,9,33,35]};
const EASY=['trash','dog','sneaker','ball','pothole'],TRIP=['suitcase','clock'],ALL=Object.keys(OB).filter(k=>!TRIP.includes(k)),AWAY=[...ALL,...TRIP,...TRIP],ROLL={ball:.7,suitcase:.35};
const PW={gold:468,speed:498,double:528,wolf:558,box:588,crown:772},WOLF=[618,70,64],LAST={speed:300,double:420,wolf:360},SAY={speed:'Speed boost',double:'Double points',wolf:'Invincible'};
const LINES=['That\u2019s a turnover.','Coach saw that.','Bro forgot his vertical.','Ankle insurance not included.','Back to practice, my guy.','Somebody check his stats.','This ain\u2019t making the highlight reel.','No timeouts left.'];
const pick=a=>a[Math.random()*a.length|0],clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const store={get(k){try{return localStorage.getItem('deondash.'+k)}catch{return null}},set(k,v){try{localStorage.setItem('deondash.'+k,v)}catch{}}};
const saved=Number(store.get('best'));let best=Number.isSafeInteger(saved)&&saved>0&&saved<1e6?saved:0;

/* ---------- size: the game is drawn small, then enlarged by a whole number so that pixels stay square ---------- */
let W=420,K=3,X0=32,img={},ready=false,state='idle',seen=false,raf=0,last=0,acc=0;
function size(){const css=root.clientWidth||320,dpr=Math.min(3,devicePixelRatio||1),px=css*dpr;K=Math.max(1,Math.round(px/(innerWidth<700?236:420)));W=clamp(Math.ceil(px/K),180,480);while(W*K<px-1)K++;
 X0=W<300?8:32;buf.width=W;buf.height=H;cv.width=W*K;cv.height=H*K;root.style.setProperty('--ar',W+'/'+H);if(ready)draw()}

/* ---------- one run ---------- */
let t,off,dist,score,hearts,obs,items,floats,gap,prev,jump,land,want,safe,trip,cur,nxt,fade,edge,glow,fx,over,line=-1,toast;
function reset(){t=dist=score=0;off=300;hearts=3;obs=[];items=[];floats=[];gap=W*.75;prev='';jump=-1;land=99;want=0;safe=0;trip=99;cur=0;nxt=-1;fade=0;edge={};glow=0;fx={speed:0,double:0,wolf:0};over=0;toast=[LABEL[0],0]}
const pace=()=>{const top=W<300?3.3:4.3;return Math.min(top+.35,(2.5+(top-2.5)*(1-Math.exp(-dist/9000)))*(fx.speed?1.22:1))};
const wolfX=()=>Math.round(W<300?W-78:W/2+6);
function add(n,X,Y){const p=n*(fx.double?2:1);score+=p;if(X!=null)floats.push(['+'+p,X,Y,0])}
function power(k){if(k==='box'){k=pick(['speed','double','wolf','gold']);if(k==='gold'){add(100,X0+40,70);return}}if(k==='gold'){add(25,X0+40,78);return}if(k==='crown'){add(250,X0+40,78);return}
 fx[k]=LAST[k];floats.push([SAY[k],X0+40,72,0])}
function spawn(v){const pool=score<150?EASY:cur===2?AWAY:cur===END?[...ALL,...TRIP]:ALL;let k;do k=pick(pool);while(k===prev);prev=k;const o=OB[k],roll=ROLL[k]||0;
 const X=W+8+(roll?roll*(W/v)*.8:0);obs.push({k,x:X,roll,ok:false});
 /* room to land, see the next one and react; always at least one full jump plus a margin that shrinks slowly */
 const calmT=T+34-Math.min(12,dist/3000);gap=v*(calmT+Math.random()*58)+o[1]+(roll?X-W:0);
 const r=Math.random();
 if(cur===END&&Math.random()<.07){items.push({k:'crown',x:X+o[1]+(gap-o[1])*.52-15,y:90});return}
 if(r<.42&&o[2]<41&&!roll)items.push({k:'gold',x:X+o[1]/2-15,y:91});
 else if(r>.8)items.push({k:pick(['speed','double','wolf','box']),x:X+o[1]+(gap-o[1])*.52-15,y:104});
 else if(r>.68)items.push({k:'gold',x:X+o[1]+(gap-o[1])*.52-15,y:112})}
function hit(){hearts--;safe=100;trip=0;fx.speed=0;beep('hit');if(!hearts){state='over';over=0;jump=-1;finish()}}
function step(){
 t++;const v=pace();off+=v;dist+=v;const s0=Math.floor((dist-v)/12.5),s1=Math.floor(dist/12.5);if(s1>s0)add(s1-s0);
 for(const k in fx)if(fx[k])fx[k]--;if(safe)safe--;if(trip<99)trip++;if(land<99)land++;if(want)want--;if(toast)if(++toast[1]>130)toast=null;
 const lv=Math.min(END,score/500|0);if(nxt<0&&lv>cur){nxt=cur+1;fade=0;edge={mid:W+SOFT/2,near:W+SOFT/2,ground:W+SOFT/2};toast=[LABEL[nxt],0]}
 const clear=nxt<0?cur===END:nxt===END&&Math.max(edge.mid,edge.near)+SOFT/2<wolfX()-4;glow=clamp(glow+(clear?.02:-.03),0,1);
 if(nxt>=0){fade=Math.min(1,fade+.008);for(const k in edge)edge[k]-=v*PAR[k];if(fade>=1&&edge.mid<=-SOFT/2){cur=nxt;nxt=-1}}
 if(jump>=0&&++jump>=T){jump=-1;land=0;beep('land')}
 if(want&&jump<0){jump=0;want=0;land=99;beep('jump')}
 const p=jump<0?0:jump/T,up=LEAP*4*p*(1-p);
 for(const o of obs){o.x-=v+o.roll;const d=OB[o.k],a=o.x+d[4],b=o.x+d[5];
  if(!safe&&!fx.wolf&&a<X0+48&&b>X0+31&&up<d[6]-2){hit();if(state!=='play')return}
  if(!o.ok&&b<X0+31){o.ok=true;if(!safe)add(5)}}
 for(const i of items){i.x-=v;const cx=i.x+15,cy=i.y+15,top=G-70-up;if(!i.got&&cx>X0+20&&cx<X0+66&&cy>top-4&&cy<G-up+4){i.got=true;beep('get');power(i.k)}}
 obs=obs.filter(o=>o.x>-80);items=items.filter(i=>!i.got&&i.x>-40);for(const f of floats)f[3]++;floats=floats.filter(f=>f[3]<48);
 if((gap-=v)<=0)spawn(v)}

/* ---------- drawing ---------- */
const lay=(e,k)=>['sky',...LAYER].indexOf(k)*H;
const sky=e=>x.drawImage(img[e],0,0,480,H,Math.min(0,Math.round((W-480)/2)),0,480,H);
const tile=(e,k)=>{const o=Math.floor(off*PAR[k])%640;for(let X=-o;X<W;X+=640)x.drawImage(img[e],0,lay(e,k),640,H,X,0,640,H)};
const cut=(a,b,f)=>{if(b<=a)return;x.save();x.beginPath();x.rect(a,0,b-a,H);x.clip();f();x.restore()};
/* the next world slides in behind a soft edge, so no building or road is sliced in half */
const blend=(e,n,k)=>{const b=Math.round(edge[k])-SOFT/2;cut(0,k==='ground'?W:clamp(b,0,W),()=>tile(e,k));cut(clamp(b+SOFT,0,W),W,()=>tile(n,k));
 for(let i=0;i<SOFT;i+=4){const X=b+i;if(X<-3||X>=W)continue;const a=(i+2)/SOFT;if(k!=='ground'){x.globalAlpha=Math.min(1,2-2*a);cut(X,X+4,()=>tile(e,k))}x.globalAlpha=k==='ground'?a:Math.min(1,2*a);cut(X,X+4,()=>tile(n,k))}x.globalAlpha=1};
const deon=(k,i,X,Y)=>{const[r,n]=DEON[k];x.drawImage(img.deon,(i%n)*100,r*96,100,96,Math.round(X),Math.round(Y),100,96)};
const D={0:'111101101101111',1:'010110010010111',2:'111001111100111',3:'111001111001111',4:'101101111001001',5:'111100111001111',6:'111100111101111',7:'111001010010010',8:'111101111101111',9:'111101111001111',B:'110101110101110',E:'111100111100111',S:'111100111001111',T:'111010010010010'};
const txt=(s,X,Y,c)=>{x.fillStyle=c;[...s].forEach((k,j)=>[...(D[k]||'')].forEach((b,n)=>{if(b==='1')x.fillRect(X+j*4+n%3,Y+(n/3|0),1,1)}))};
const HEART=['.##.##.','#######','#######','.#####.','..###..','...#...'];
const box=(X,w)=>{x.fillStyle='#8a5cf0';x.fillRect(X,4,w,11);x.fillStyle='#120a2a';x.fillRect(X+1,5,w-2,9)};
function hud(){for(let h=0;h<3;h++)HEART.forEach((r,j)=>[...r].forEach((c,i)=>{if(c==='#'){x.fillStyle=h>=hearts?'#3a2a66':j<2&&i<3?'#d9c6ff':'#9a5cf0';x.fillRect(6+h*10+i,6+j,1,1)}}));
 const six=n=>String(Math.min(n,999999)).padStart(6,'0');box(W-36,31);txt(six(score),W-32,7,'#fff');box(W-88,48);txt('BEST',W-84,7,'#ffd35a');txt(six(Math.max(best,score)),W-66,7,'#fff');
 let Y=19;for(const k in fx)if(fx[k]){x.drawImage(img.things,0,PW[k],30,30,5,Y,12,12);x.fillStyle='#120a2a';x.fillRect(20,Y+4,32,5);x.fillStyle=k==='double'?'#ffd35a':k==='speed'?'#ff9cf0':'#b49af5';x.fillRect(21,Y+5,Math.ceil(30*fx[k]/LAST[k]),3);Y+=14}}
function draw(){
 const e=ENV[cur],n=nxt>=0?ENV[nxt]:null;x.globalAlpha=1;sky(e);if(n){x.globalAlpha=fade;sky(n)}
 x.globalAlpha=glow;if(glow)x.drawImage(img.things,0,WOLF[0],WOLF[1],WOLF[2],wolfX(),20,WOLF[1],WOLF[2]);x.globalAlpha=1;
 if(n){x.globalAlpha=1-fade;tile(e,'far');x.globalAlpha=fade;tile(n,'far');x.globalAlpha=1}else tile(e,'far');
 for(const k of ['mid','near','ground'])if(n)blend(e,n,k);else tile(e,k);
 const f=t;
 for(const o of obs){const[r,w,h,m]=OB[o.k],i=m>1?(o.k==='ball'?3-((f/6|0)%4):(f/10|0)%m):0;x.drawImage(img.things,i*w,r,w,h,Math.round(o.x),o.k==='pothole'?G+2:G+5-h,w,h)}
 for(const i of items){x.drawImage(img.things,((f/12|0)%2)*30,PW[i.k],30,30,Math.round(i.x),Math.round(i.y-(calm?0:2*Math.sin(f/14))),30,30)}
 const p=jump<0?0:jump/T,up=LEAP*4*p*(1-p),sh=1-up/170;x.fillStyle='rgba(10,4,26,.45)';x.fillRect(Math.round(X0+40-18*sh),G+3,Math.round(36*sh),2);
 let k='run',i=f/5|0;if(state==='idle'){k='idle';i=f/12|0}else if(state==='over'){k='over';i=Math.min(5,over/13|0)}else if(jump>=0)[k,i]=p<.07?['jump',0]:p<.35?['jump',1]:p<.88?['air',0]:['land',0];else if(trip<26){k='stumble';i=trip/9|0}else if(land<8){k='land';i=land<4?0:1}
 const y=G+3-90-up;if(fx.wolf){x.strokeStyle=fx.wolf<80&&(f>>3)%2?'#5a3fa8':'#b49af5';x.beginPath();x.ellipse(X0+41,G-34-up,29,41,0,0,7);x.lineWidth=2;x.stroke()}
 if(!(safe&&state==='play'&&trip>=26&&(f>>2)%2))deon(k,i,X0,y);
 if(state!=='idle')hud();
 out.imageSmoothingEnabled=false;out.drawImage(buf,0,0,W*K,H*K);
 out.textAlign='center';out.lineJoin='round';const word=(s,X,Y,z,a)=>{X=Math.round(X);Y=Math.round(Y);out.globalAlpha=a;out.font=`${8*z*K}px "Dash Pixel",monospace`;out.lineWidth=2*K;out.lineJoin='miter';out.strokeStyle='#120a2a';out.strokeText(s,X*K,Y*K);out.fillStyle='#fff';out.fillText(s,X*K,Y*K);if(z>1)out.fillText(s,X*K+K,Y*K);out.globalAlpha=1};
 for(const f of floats)word(f[0].toUpperCase(),Math.max(f[1],f[0].length*3+4),f[2]-(calm?0:f[3]*.35),1,Math.min(1,(48-f[3])/14));
 if(toast&&state==='play')word(toast[0].toUpperCase(),W/2,G+23,W<300?1:2,Math.min(1,toast[1]/12,(130-toast[1])/20))}

/* ---------- sound: off until asked for ---------- */
let ac=null,loud=store.get('sound')==='on';
const NOTE={jump:[[300,620,.12,'square']],land:[[150,90,.05,'triangle']],get:[[660,660,.06,'square'],[990,990,.09,'square',.06]],hit:[[220,70,.2,'sawtooth']],over:[[392,392,.13,'square'],[330,330,.13,'square',.14],[262,130,.35,'square',.28]]};
function beep(n){if(!loud)return;try{ac=ac||new AudioContext();if(ac.state==='suspended')ac.resume();for(const[a,b,d,w,at=0]of NOTE[n]){const o=ac.createOscillator(),g=ac.createGain(),s=ac.currentTime+at;o.type=w;o.frequency.setValueAtTime(a,s);o.frequency.exponentialRampToValueAtTime(b,s+d);g.gain.setValueAtTime(.05,s);g.gain.exponentialRampToValueAtTime(.0008,s+d);o.connect(g).connect(ac.destination);o.start(s);o.stop(s+d)}}catch{loud=false}}
const tellSound=()=>{bs.textContent=loud?'Sound on':'Sound off';bs.setAttribute('aria-pressed',loud)};
bs.onclick=()=>{loud=!loud;store.set('sound',loud?'on':'off');tellSound();beep('get')};tellSound();

/* ---------- start, pause, finish ---------- */
let doneAt=0;
const show=(head,sub,btn,full)=>{panel.hidden=false;logo.hidden=name.hidden=!full;msg.textContent=head;msg.hidden=!head;res.textContent=sub;go.textContent=btn};
function play(){if(!ready)return;if(state!=='pause')reset();state='play';panel.hidden=true;bp.hidden=false;bp.textContent='Pause';root.classList.add('on');say.textContent='';const b=root.getBoundingClientRect();if(b.top<70||b.bottom>innerHeight)root.scrollIntoView({block:b.height>innerHeight-150?'start':'center',behavior:'instant'});cv.focus({preventScroll:true});wake()}
function pause(){if(state!=='play')return;state='pause';root.classList.remove('on');bp.hidden=true;show('Paused','Score '+score.toLocaleString('en-US'),'Resume');draw()}
function finish(){beep('over');root.classList.remove('on');bp.hidden=true;const rec=score>best;if(rec){best=score;store.set('best',best)}doneAt=performance.now()+1300;
 let n;do n=Math.random()*LINES.length|0;while(n===line);line=n;
 setTimeout(()=>{if(state!=='over')return;show(LINES[n],`Score ${score.toLocaleString('en-US')}. ${rec?'New personal best!':'Best '+best.toLocaleString('en-US')+'.'}`,'Play again');say.textContent=`${LINES[n]} Game over. ${res.textContent}`;if(document.activeElement===cv)go.focus({preventScroll:true})},1300)}
go.onclick=play;bp.onclick=pause;
const act=()=>{if(state==='play')want=9;else if(state==='pause'||state==='idle'||(state==='over'&&performance.now()>doneAt))play()};
/* keys count only while the game itself is selected, so the page keeps its normal shortcuts */
cv.addEventListener('keydown',v=>{if(v.ctrlKey||v.metaKey||v.altKey)return;
 if(v.code==='Space'||(v.code==='ArrowUp'&&state==='play')||(v.code==='Enter'&&state!=='play')){v.preventDefault();if(!v.repeat)act()}else if(v.code==='Escape')pause()});
cv.addEventListener('pointerdown',v=>{if(state==='play'&&v.button===0){v.preventDefault();cv.focus({preventScroll:true});act()}});
cv.addEventListener('blur',()=>setTimeout(()=>{if(![cv,bs,bp].includes(document.activeElement))pause()},0));
cv.addEventListener('contextmenu',v=>{if(state==='play')v.preventDefault()});
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause();else wake()});addEventListener('blur',pause);

/* ---------- loop: sleeps when off screen, hidden or still ---------- */
const busy=()=>ready&&seen&&!document.hidden&&(state==='play'||(state==='over'&&over<90)||(state==='idle'&&!calm));
function wake(){if(!raf&&busy()){last=performance.now();acc=0;raf=requestAnimationFrame(tick)}}
function tick(n){raf=0;if(!busy())return;acc+=Math.min(100,n-last);last=n;let k=0;while(acc>=1000/60){acc-=1000/60;k++;if(state==='play')step();else{t++;if(state==='over')over++}}if(k)draw();raf=requestAnimationFrame(tick)}

/* ---------- artwork loads only when the section is close ---------- */
function load(){show('','Loading','Play',true);go.disabled=true;
 Promise.all([...ENV,'deon','things'].map(n=>new Promise((r,j)=>{const i=new Image();i.onload=()=>r(img[n]=i);i.onerror=j;i.src='dash-'+n+'.png'})).concat(document.fonts.load('16px "Dash Pixel"').catch(()=>{}))).then(()=>{ready=true;go.disabled=false;reset();show('',best?'Best '+best.toLocaleString('en-US'):'Space or tap to jump','Play',true);size();wake()})
 .catch(()=>{img={};show('','The game did not load.','Try again',true);go.disabled=false;go.onclick=()=>{go.onclick=play;load()}})}
size();reset();new ResizeObserver(size).observe(root);
new IntersectionObserver((v,o)=>{if(v[0].isIntersecting){o.disconnect();load()}},{rootMargin:'900px 0px'}).observe(root);
new IntersectionObserver(v=>{const r=v[v.length-1];seen=r.isIntersecting;if(r.intersectionRatio<.35)pause();wake()},{threshold:[0,.35]}).observe(root);
}}
