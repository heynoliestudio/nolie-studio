(()=>{
 const one=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
 const groups=all('.exhibit'),tabs=all('.switch button'),more=one('.more');
 tabs.forEach((tab,i)=>tab.onclick=()=>{
  groups.forEach((g,j)=>{g.hidden=i!==j;tabs[j].setAttribute('aria-pressed',i===j)});
  more.href=i?'diseno-web.html':'invitaciones.html#colecciones';
  more.textContent=i?'Conocer diseño web ↗':'Comparar colecciones ↗';
  draw();
 });
 groups.forEach(group=>{
  const choices=group.querySelectorAll('.selection button'),slides=group.querySelectorAll('.slide'),area=group.querySelector('.slides');
  let current=0,start;
  function show(n){
   current=(n+slides.length)%slides.length;
   slides.forEach((slide,i)=>{slide.hidden=i!==current;choices[i].setAttribute('aria-pressed',i===current)});
   group.querySelector('.controls span').textContent='0'+(current+1)+' / 03';
  }
  choices.forEach((button,i)=>button.onclick=()=>show(i));
  group.querySelectorAll('.controls button').forEach((button,i)=>button.onclick=()=>show(current+(i?1:-1)));
  area.addEventListener('touchstart',e=>start=e.touches.length===1?e.touches[0]:null,{passive:true});
  area.addEventListener('touchend',e=>{
   if(!start)return;
   const dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY;
   if(Math.abs(dx)>Math.max(45,Math.abs(dy)*1.5)){if(e.cancelable)e.preventDefault();show(current+(dx<0?1:-1))}
   start=null;
  },{passive:false});
 });
 const reduce=matchMedia('(prefers-reduced-motion: reduce)'),header=one('.header'),photo=one('.frame'),steps=one('.steps'),stage=one('#proyectos');
 let last=scrollY,queued=false;
 const clamp=x=>Math.min(1,Math.max(0,x));
 function draw(){
  queued=false;
  const y=Math.max(scrollY,0),h=innerHeight,r=steps.getBoundingClientRect(),top=one('.exhibit:not([hidden]) .slides').getBoundingClientRect().top;
  if(Math.abs(y-last)>8||y<100||reduce.matches){
   header.classList.toggle('away',!reduce.matches&&y>110&&y>last&&!one('.navlinks.open'));last=y;
  }
  const ratio=reduce.matches?0:clamp(y/h);
  photo.style.setProperty('--shift',ratio*4+'%');
  photo.style.setProperty('--zoom',1+ratio*.12);
  steps.style.setProperty('--progress',reduce.matches?1:clamp((h*.67-r.top)/r.height));
  stage.style.setProperty('--drift',reduce.matches?0:clamp((top/h-.18)*1.3));
 }
 function schedule(){if(!queued){queued=true;requestAnimationFrame(draw)}}
 addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);reduce.addEventListener('change',draw);draw();
 if(!reduce.matches&&'IntersectionObserver' in window){
  const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.remove('waiting');observer.unobserve(e.target)}}));
  all('.service-card,.showhead,.step,.contact-grid>*,.section-top').forEach(el=>{
   if(el.getBoundingClientRect().top>innerHeight){el.classList.add('entry','waiting');observer.observe(el)}
  })
 }
})();
