/* Mini Deon: one reusable character. MiniDeon(button, options)
   options: moves, flip, scale, hint, onGo. Artwork: mini-deon.png (5 moves x 4 frames, facing right then left). */
const PIX=(()=>{const F={A:'0e11111f111111',B:'1e11111e11111e',C:'0e11101010110e',D:'1e11111111111e',E:'1f10101e10101f',F:'1f10101e101010',G:'0e11101713110f',H:'1111111f111111',I:'0e04040404040e',J:'0702020202120c',K:'11121418141211',L:'1010101010101f',M:'111b1515111111',N:'11191915131311',O:'0e11111111110e',P:'1e11111e101010',Q:'0e11111115120d',R:'1e11111e141211',S:'0f10100e01011e',T:'1f040404040404',U:'1111111111110e',V:'11111111110a04',W:'11111115151b11',X:'11110a040a1111',Y:'11110a04040404',Z:'1f01020408101f',0:'0e11131519110e',1:'040c040404040e',2:'0e11010204081f',3:'1f02040201110e',4:'02060a121f0202',5:'1f101e0101110e',6:'0608101e11110e',7:'1f010204080808',8:'0e11110e11110e',9:'0e11110f01020c','.':'00000000000c0c',',':'000000000c0408','?':'0e110102040004','!':'04040404040004',"'":'0c040800000000','/':'01010204081010','-':'0000001f000000','+':'0004041f040400'};
 return{w:s=>s.length*6-1,draw(x,s,X,Y,c){x.fillStyle=c;[...s.toUpperCase().replace(/\u2019/g,"'")].forEach((k,j)=>{const g=F[k];if(g)for(let r=0;r<7;r++){const b=parseInt(g.substr(r*2,2),16);for(let i=0;i<5;i++)if(b>>(4-i)&1)x.fillRect(X+j*6+i,Y+r,1,1)}})}}})();
function MiniDeon(btn,o={}){
 const MOVE={stand:[0,3],dribble:[1,7],spin:[2,9],hop:[3,6],wave:[4,6]},CX=o.flip?26:6,CY=6,CW=68,CH=87;
 const SAY=['You got hops?','Side quest unlocked.','Think you can keep up?','No timeouts.','Let\u2019s hoop.','Beat my high score.'];
 const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,cv=document.createElement('canvas'),x=cv.getContext('2d'),im=new Image(),talk=document.createElement('canvas');
 cv.width=CW;cv.height=CH;cv.className='md-c';talk.className='md-t';talk.hidden=true;cv.setAttribute('aria-hidden',true);talk.setAttribute('aria-hidden',true);btn.append(talk,cv);
 if(o.hint){const c=document.createElement('canvas'),h=c.getContext('2d');c.width=9;c.height=6;c.className='md-h';c.setAttribute('aria-hidden',true);h.fillStyle='#120a22';h.fillRect(0,0,9,3);h.fillRect(1,3,7,1);h.fillRect(2,4,5,1);h.fillRect(3,5,3,1);h.fillStyle='#d6c6ff';h.fillRect(1,1,7,1);h.fillRect(2,2,5,1);h.fillRect(3,3,3,1);h.fillRect(4,4,1,1);btn.append(c)}
 const moves=o.moves||['stand','dribble','dribble','spin','dribble','wave','stand','hop'];let at=0,f=0,left=0,timer=0,seen=true,last=-1,move='stand';
 const draw=()=>{const[r]=MOVE[move];x.clearRect(0,0,CW,CH);x.drawImage(im,(o.flip?400:0)+f%4*100+CX,r*96+CY,CW,CH,0,0,CW,CH)};
 const next=()=>{move=moves[at++%moves.length];f=0;left=move==='hop'?4:move==='dribble'?16:move==='stand'?6:12};
 function tick(){timer=0;if(!seen||document.hidden)return;draw();f++;if(--left<=0)next();timer=setTimeout(tick,1000/MOVE[move][1])}
 const wake=()=>{if(!timer&&!calm&&im.naturalWidth)tick()};
 im.onload=()=>{btn.hidden=false;next();draw();wake()};if(document.readyState==='complete')im.src='mini-deon.png';else addEventListener('load',()=>{im.src='mini-deon.png'},{once:true});
 new IntersectionObserver(v=>{seen=v[v.length-1].isIntersecting;wake()}).observe(btn);document.addEventListener('visibilitychange',wake);
 const lines=s=>{if(s.length<14)return[s];const w=s.split(' ');let a='';while(w.length&&(a+w[0]).length<=s.length/2+2)a+=w.shift()+' ';return[a.trim(),w.join(' ')]};
 function speak(){let n;do n=Math.random()*SAY.length|0;while(n===last);last=n;const L=lines(SAY[n]),W=Math.max(...L.map(PIX.w))+12,H=L.length*10+8,t=talk.getContext('2d'),tip=o.flip&&innerWidth<=560?W-26:8;talk.width=W;talk.height=H+6;talk.style.width=W*(innerWidth<=560?4/3:innerWidth<1600?1.5:2)+'px';
  t.fillStyle='#120a22';t.fillRect(1,0,W-2,H);t.fillRect(0,1,W,H-2);t.fillStyle='#F5EDE5';t.fillRect(1,1,W-2,H-2);t.fillStyle='#120a22';t.fillRect(tip-1,H-1,8,1);t.fillRect(tip,H,6,2);t.fillRect(tip+1,H+2,4,2);t.fillRect(tip+2,H+4,2,2);t.fillStyle='#F5EDE5';t.fillRect(tip,H-1,6,1);t.fillRect(tip+1,H,4,2);t.fillRect(tip+2,H+2,2,2);
  L.forEach((s,i)=>PIX.draw(t,s,6+((W-12-PIX.w(s))/2|0),5+i*10,'#2c1560'));talk.hidden=false;if(!calm){at=0;move='wave';f=0;left=8}else{move='wave';f=0;draw()}}
 const hush=()=>{if(document.activeElement!==btn&&!btn.matches(':hover'))talk.hidden=true};
 btn.addEventListener('pointerenter',v=>{if(v.pointerType!=='touch')speak()});btn.addEventListener('focus',()=>{if(btn.matches(':focus-visible'))speak()});btn.addEventListener('pointerleave',hush);btn.addEventListener('blur',()=>{talk.hidden=true});
 btn.addEventListener('click',()=>o.onGo&&o.onGo(calm));return{speak,play(m){move=m;f=0;left=99}}}
/* Homepage: beside his title. Glides to the game and selects Play; never starts it. */
{const b=document.getElementById('mini'),s=document.getElementById('deon-dash'),g=document.getElementById('ddgo');
if(b&&s&&g)MiniDeon(b,{flip:true,hint:true,onGo(calm){let n=0,stop=false;const quit=()=>{stop=true};for(const k of['wheel','touchstart'])addEventListener(k,quit,{once:true,passive:true});
 s.scrollIntoView({behavior:calm?'auto':'smooth'});
 const t=setInterval(()=>{if(stop){clearInterval(t);return}const there=Math.abs(s.getBoundingClientRect().top-76)<6;if(++n>60&&!there)s.scrollIntoView({behavior:'auto'});if((there&&!g.disabled)||n>90){clearInterval(t);if(!g.disabled)g.focus({preventScroll:true})}},80)}})}
