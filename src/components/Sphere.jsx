import { useEffect, useRef } from 'react'
import { T } from '../data/site'

// Sphère 3D interactive : rotation libre, inertie, survol = zoom + étiquette
export default function Sphere() {
  const ref = useRef(null)
  useEffect(() => {
 const root=ref.current,g=document.createElement('div'),N=84,pts=[],cv=document.createElement('canvas');cv.className='absolute inset-0 size-full';g.appendChild(cv);const cx=cv.getContext('2d');
 for(let i=0;i<N;i++){const y=1-2*(i+.5)/N,r=Math.sqrt(1-y*y),th=i*2.399963;pts.push({x:Math.cos(th)*r,y,z:Math.sin(th)*r})}
 const BC={'HTML5':'#e44d26','CSS3':'#2965f1','JavaScript':'#b8a400','React.js':'#149eca','PHP':'#777bb4','Laravel':'#ff2d20','Spring Boot':'#6db33f','Python':'#3776ab','MySQL':'#00758f','MongoDB':'#47a248','Oracle':'#f80000','Docker':'#2496ed','Git':'#f05032','GitHub':'#24292f','Postman':'#ff6c37','PL/SQL':'#c74634','UML':'#7c3aed','Microservices':'#0ea5e9','Scrum':'#16a34a','Cybersécurité':'#0f766e','Tests':'#f59e0b','Design Patterns':'#ec4899','CI/CD':'#2563eb'};
 const idx=T.map((_,k)=>Math.round(k*N/T.length+1)%N);let hov=-1;
 const els=pts.map((p,i)=>{const k=idx.indexOf(i),el=document.createElement('div');el.className='sp';
  if(k>-1){const t=T[k];p.t=t;p.c=BC[t[0]]||'#7c3aed';
   el.innerHTML=`<div class="ic flex flex-col items-center gap-1.5" style="transition:transform .2s"><div class="size-12 text-slate-700 drop-shadow-md dark:text-slate-200"><svg viewBox="0 0 48 48" class="size-full" aria-label="${t[0]}">${t[1]}</svg></div><span class="lb whitespace-nowrap rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-500" style="transition:background-color .2s,color .2s,opacity .2s">${t[0]}</span></div>`;
   el.addEventListener('pointerenter',()=>{if(!drag){hov=i;draw()}});el.addEventListener('pointerleave',()=>{if(hov===i){hov=-1;draw()}})}
  else{el.style.pointerEvents='none';el.innerHTML='<i class="block size-1.5 rounded-full bg-accent/60"></i>'}
  g.appendChild(el);return el});
 g.className='absolute inset-0 select-none';g.style.touchAction='pan-y';root.appendChild(g);
 const mul=(A,B)=>{const C=[];for(let r=0;r<3;r++)for(let c=0;c<3;c++)C[r*3+c]=A[r*3]*B[c]+A[r*3+1]*B[3+c]+A[r*3+2]*B[6+c];return C};
 const Ry=t=>{const c=Math.cos(t),s=Math.sin(t);return[c,0,s,0,1,0,-s,0,c]},Rx=t=>{const c=Math.cos(t),s=Math.sin(t);return[1,0,0,0,c,-s,0,s,c]};
 let M=Rx(.35),drag=null,lx=0,ly=0,vx=.001,vy=0,vis=true;
 const rot=(th,ph)=>{M=mul(Ry(th),mul(Rx(ph),M))};
 const pr=(x,y,z)=>[M[0]*x+M[1]*y+M[2]*z,M[3]*x+M[4]*y+M[5]*z,M[6]*x+M[7]*y+M[8]*z];
 function draw(){
  const W=g.clientWidth,R=W*.36,c=W/2,dpr=devicePixelRatio||1;
  if(cv.width!==Math.round(W*dpr))cv.width=cv.height=Math.round(W*dpr);
  cx.setTransform(dpr,0,0,dpr,0,0);cx.clearRect(0,0,W,W);
  const gr=cx.createRadialGradient(c,c,R*.3,c,c,R);gr.addColorStop(0,'rgba(124,140,255,.03)');gr.addColorStop(1,'rgba(124,140,255,.06)');
  cx.fillStyle=gr;cx.beginPath();cx.arc(c,c,R,0,7);cx.fill();
  const B=[[],[],[],[],[]];
  const seg=(p,q)=>{const d=(p[2]+q[2]+2)/4;B[Math.min(4,(d*5)|0)].push(c+p[0]*R,c+p[1]*R,c+q[0]*R,c+q[1]*R)};
  for(let m=0;m<18;m++){const ph=m*Math.PI/9;let pv=null;for(let t=0;t<=36;t++){const la=-Math.PI/2+Math.PI*t/36,p=pr(Math.cos(la)*Math.cos(ph),Math.sin(la),Math.cos(la)*Math.sin(ph));if(pv)seg(pv,p);pv=p}}
  for(let l=-75;l<=75;l+=15){const la=l*Math.PI/180;let pv=null;for(let t=0;t<=48;t++){const lo=2*Math.PI*t/48,p=pr(Math.cos(la)*Math.cos(lo),Math.sin(la),Math.cos(la)*Math.sin(lo));if(pv)seg(pv,p);pv=p}}
  cx.lineWidth=1;B.forEach((a,k)=>{cx.strokeStyle=`rgba(120,135,255,${.012+.018*k})`;cx.beginPath();for(let i=0;i<a.length;i+=4){cx.moveTo(a[i],a[i+1]);cx.lineTo(a[i+2],a[i+3])}cx.stroke()});
  cx.strokeStyle='rgba(120,135,255,.12)';cx.beginPath();cx.arc(c,c,R,0,7);cx.stroke();
  pts.forEach((p,i)=>{const [x,y,z]=pr(p.x,p.y,p.z),d=(z+1)/2,e=els[i],h=i===hov;
   e.style.transform=`translate(-50%,-50%) translate(${x*R}px,${y*R}px) scale(${.55+.65*d})`;
   e.style.zIndex=h?50:Math.round(d*10);
   if(!p.t){e.style.opacity=.1+.5*d;return}
   const fr=d>.55;e.style.pointerEvents=fr?'auto':'none';e.style.opacity=h?1:.22+.78*d;e.style.filter=(h||fr)?'none':'grayscale(1)';
   const lb=e.querySelector('.lb'),ic=e.querySelector('.ic');
   ic.style.transform=h?'scale(1.25)':'scale(1)';
   lb.style.backgroundColor=h?p.c:'transparent';lb.style.color=h?'#fff':'';lb.style.opacity=(h||d>.62)?1:0})}
 g.addEventListener('pointerdown',e=>{drag=1;hov=-1;lx=e.clientX;ly=e.clientY;g.setPointerCapture(e.pointerId);g.style.cursor='grabbing'});
 g.addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-lx,dy=e.clientY-ly;lx=e.clientX;ly=e.clientY;vx=dx*.008;vy=-dy*.008;rot(vx,vy);draw()});
 ['pointerup','pointercancel'].forEach(n=>g.addEventListener(n,()=>{drag=null;g.style.cursor='grab'}));
 const ob=new IntersectionObserver(e=>vis=e[0].isIntersecting);ob.observe(g);
 addEventListener('resize',draw);draw();
 let raf=0;if(!matchMedia('(prefers-reduced-motion:reduce)').matches)(function f(){if(vis&&!drag){if(hov<0){rot(vx,vy);vx=.001+(vx-.001)*.95;vy*=.95}draw()}raf=requestAnimationFrame(f)})();
 return()=>{cancelAnimationFrame(raf);removeEventListener('resize',draw);ob.disconnect();root.removeChild(g)}
 }, [])
  return <div ref={ref} className="relative mx-auto aspect-square w-full cursor-grab rounded-full" style={{ touchAction: 'pan-y', background: 'radial-gradient(circle,rgb(var(--ac)/.10),transparent 70%)' }} />
}
