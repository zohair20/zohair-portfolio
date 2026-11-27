import { useEffect, useRef } from 'react'

// Points d’arrière-plan discrets qui réagissent légèrement à la souris
export default function DotsBackground() {
  const ref = useRef(null)
  useEffect(() => {
 const cv=ref.current,ac_=new AbortController(),cx=cv.getContext('2d'),S=26,reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;let W,H,mx=-999,my=-999,raf=0;
 function paint(){raf=0;cx.clearRect(0,0,W,H);const dark=document.documentElement.classList.contains('dark'),base=dark?'148,163,184':'100,116,139',ac=dark?'96,165,250':'37,99,235';
  if(!reduce&&mx>-900){const g=cx.createRadialGradient(mx,my,0,mx,my,200);g.addColorStop(0,`rgba(${ac},.06)`);g.addColorStop(1,`rgba(${ac},0)`);cx.fillStyle=g;cx.fillRect(0,0,W,H)}
  for(let x=S/2;x<W;x+=S)for(let y=S/2;y<H;y+=S){let px=x,py=y,r=1.1,col=`rgba(${base},.28)`;
   if(!reduce){const dx=mx-x,dy=my-y,d=Math.hypot(dx,dy);if(d<110){const f=1-d/110;r=1.1+f*.9;col=`rgba(${ac},${.28+f*.3})`}}
   cx.fillStyle=col;cx.beginPath();cx.arc(px,py,r,0,7);cx.fill()}}
 const req=()=>{if(!raf)raf=requestAnimationFrame(paint)};
 const size=()=>{const d=devicePixelRatio||1;W=innerWidth;H=innerHeight;cv.width=W*d;cv.height=H*d;cx.setTransform(d,0,0,d,0,0);paint()};
 addEventListener('pointermove',e=>{mx=e.clientX;my=e.clientY;req()},{passive:true,signal:ac_.signal});
 document.addEventListener('pointerleave',()=>{mx=my=-999;req()},{signal:ac_.signal});
 const mo=new MutationObserver(req);mo.observe(document.documentElement,{attributes:true,attributeFilter:['class']});
 addEventListener('resize',size,{signal:ac_.signal});size()
 return()=>{ac_.abort();mo.disconnect();cancelAnimationFrame(raf)}
 }, [])
  return <canvas ref={ref} className="pointer-events-none fixed inset-0 -z-10 size-full" aria-hidden="true" />
}
