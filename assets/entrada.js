(()=>{
const film=document.querySelector('.cinema'),stage=film.firstElementChild,canvas=film.querySelector('canvas'),ctx=canvas.getContext('2d');
const titles=[...film.querySelector('.titles').children],images=film.querySelectorAll('img'),reduced=matchMedia('(prefers-reduced-motion: reduce)');
const clamp=v=>Math.max(0,Math.min(1,v));
function smooth(a,b,v){let x=clamp((v-a)/(b-a));return x*x*(3-2*x)}
let px=.5,py=.5,x=.5,y=.5,last=-100,frame,visible=true;
const stops=[[0,'#16020800'],[.17,'#33030e'],[.35,'#63101e'],[.49,'#942638'],[.55,'#ac3b46'],[.63,'#7c1426'],[.82,'#39050f'],[1,'#14010700']];
function resize(){
 film.classList.toggle('active',!reduced.matches);
 const scale=Math.min(devicePixelRatio,1750/stage.offsetWidth,1.65);
 canvas.width=stage.offsetWidth*scale;canvas.height=stage.offsetHeight*scale;
 run();
}
function silk(t,open){
 const w=canvas.width,h=canvas.height;
 ctx.clearRect(0,0,w,h);
 if(open>=1)return;
 for(let side of [-1,1]){
 ctx.save();ctx.translate(w/2,0);ctx.scale(side,1);
 const edge=open*w*.68-1;
 ctx.beginPath();ctx.moveTo(edge,0);ctx.bezierCurveTo(edge+w*.16*open,h*.35,edge-w*.15*open,h*.74,edge,h);ctx.lineTo(w,h);ctx.lineTo(w,0);ctx.clip();
 ctx.fillStyle='#28040d';ctx.fillRect(-2,0,w,h);
 for(let i=8;i>=-3;i--){
 const phase=i*1.93+side*.65+t*.38;
 const a=w*(i*.105+.04*Math.sin(phase)+.035*(x-.5)*side+open*.54);
 const b=a+w*(.19+.09*Math.sin(phase*.7+t*.27));
 const spread=w*(.16+.05*Math.cos(phase));
 const g=ctx.createLinearGradient(a,h*.42,a+spread,h*.42-spread*(b-a)/h);
 stops.forEach(([s,c])=>g.addColorStop(s,c));
 ctx.save();ctx.globalAlpha=.55+.23*Math.sin(phase+i);
 ctx.fillStyle=g;ctx.fillRect(-2,0,w,h);ctx.restore()
 }
 ctx.restore()
 }
 const light=ctx.createRadialGradient(w*(.28+x*.45),h*(.2+.4*y),0,w*.5,h*.5,Math.max(w,h)*.69);
 light.addColorStop(0,'#21000a33');light.addColorStop(.7,'#17000780');light.addColorStop(1,'#100005d9');
 ctx.globalCompositeOperation='source-atop';ctx.fillStyle=light;ctx.fillRect(0,0,w,h);ctx.globalCompositeOperation='source-over'
}
function draw(now){
 frame=0;if(!visible)return;
 const rect=film.getBoundingClientRect(),scroll=Math.max(0,-rect.top),p=reduced.matches?0:clamp(scroll/Math.max(1,rect.height-stage.offsetHeight));
 const start=Math.max(0,rect.top);
 film.querySelector('.titles').style.setProperty('--offset',start/2+'px');
 film.querySelector('.discover').style.setProperty('--bottom',start+'px');
 x+=(px-x)*.075;y+=(py-y)*.075;
 const open=smooth(0,.39,p),mix=smooth(.46,.79,p);
 if(now-last>32||reduced.matches||open===1){silk(reduced.matches?0:now/1000,open);last=now}
 images[0].style.setProperty('--scale',1.22-.26*p);images[1].style.opacity=mix;images[1].style.setProperty('--scale',1+.2*(1-p));
 const weights=[1-smooth(.03,.25,p),smooth(.19,.37,p)*(1-smooth(.49,.67,p)),smooth(.61,.8,p)];
 titles.forEach((el,i)=>{
 const v=weights[i];el.style.opacity=v;el.style.visibility=v?'visible':'hidden';el.style.pointerEvents=v>.45?'auto':'none';el.inert=v<=.45;
 el.style.transform='translateY('+((i*.41-p)*75)+'px) scale('+(i?1.06-.1*p:1+.45*p)+')'
 });
 if(!reduced.matches&&open<1)run()
}
function run(){if(!frame)frame=requestAnimationFrame(draw)}
stage.addEventListener('pointermove',e=>{px=e.clientX/innerWidth;py=e.clientY/innerHeight});
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;run()}).observe(film);
addEventListener('scroll',run,{passive:true});addEventListener('resize',resize);reduced.addEventListener('change',resize);resize()
})();
