'use strict';
const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
const money=n=>'$'+n.toLocaleString('es-AR');
const asset=id=>'assets/'+(typeof id==='number'?'escenas/'+id+'.webp':id+'.jpg');
function menu(on){
 $('nav').classList.toggle('open',on);
 $('.toggle').setAttribute('aria-expanded',on);
 $('.toggle').textContent=on?'Cerrar':'Menú';
}
$('.toggle').onclick=()=>menu(!$('nav').classList.contains('open'));
document.addEventListener('click',e=>{if(!e.target.closest('.toggle'))menu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
const dialog=$('dialog'), panel=$('#panel');
function modal(html){
 panel.innerHTML=html;
 if(!dialog.open)dialog.showModal();
 dialog.scrollTop=0;
 $('.close').focus({preventScroll:true});
}
$('.close').onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
const scene=$('.stay').parentElement;
const reduce=matchMedia('(prefers-reduced-motion: reduce), (max-height:500px)');
let pending=false;
function frame(){
 pending=false;
 if(reduce.matches){scene.style.removeProperty('--p');return}
 const progress=($('header').offsetHeight-scene.getBoundingClientRect().top)/(scene.offsetHeight-$('.stay').offsetHeight);
 scene.style.setProperty('--p',Math.min(1,Math.max(0,progress)).toFixed(4));
}
function update(){if(!pending){pending=true;requestAnimationFrame(frame)}}
addEventListener('scroll',update,{passive:true});
addEventListener('resize',update);
reduce.addEventListener('change',update);
frame();
if('IntersectionObserver' in window&&!reduce.matches){
 const io=new IntersectionObserver(items=>items.forEach(item=>{
 if(item.isIntersecting){item.target.classList.remove('waiting');io.unobserve(item.target)}
 }),{rootMargin:'0px 0px 4% 0px'});
 all('.reveal').forEach(el=>{el.classList.add('waiting');io.observe(el)});
}
function tabs(selector,fn){
 const buttons=all(selector);
 buttons.forEach((b,i)=>b.onclick=()=>{
 buttons.forEach(x=>x.setAttribute('aria-pressed',x===b));fn(i,b.textContent);
 });
}
if($('.orilla')){
 const rooms=[
 ['Doble Bosque','hotel',2,32,145000,'Madera cálida, ducha de lluvia y una cama king para descansar después de la caminata.'],
 ['Suite Lago',2,3,46,195000,'Un estar junto al ventanal, cama king y una cama individual para una tercera persona.'],
 ['Casa Familiar',22,4,78,265000,'Dos dormitorios, cocina y un living con hogar a leña para compartir la tarde.']
 ];
 let index=0;
 const form=$('#booking'),{room,guests}=form.elements,inDate=form.elements.in,outDate=form.elements.out;
 const result=$('#result');
 rooms.forEach(([name],i)=>room.add(new Option(name,i)));
 function choose(i){
 index=(i+rooms.length)%rooms.length;
 const [name,id,max,m,rate,desc]=rooms[index];
 room.value=index;
 $('#counter').textContent='0'+(index+1)+' — 03';
 const photo=$('.roomphoto img');
 photo.src=asset(id);photo.alt=name;
 $('#suite').innerHTML='<h2>'+name+'</h2><p>'+m+' m² · Hasta '+max+' personas</p><p>'+desc+'</p><b>'+money(rate)+' ARS por noche</b>';
 result.replaceChildren();
 }
 all('[data-room]').forEach(btn=>btn.onclick=()=>choose(index+Number(btn.dataset.room)));
 room.onchange=()=>choose(+room.value);choose(0);
 const today=new Date();
 inDate.min=new Date(today.getTime()-today.getTimezoneOffset()*60000).toISOString().slice(0,10);
 const tomorrow=date=>new Date(Date.parse(date)+86400000).toISOString().slice(0,10);
 function fixDates(){
 outDate.min=tomorrow(inDate.value||inDate.min);
 if(outDate.value&&outDate.value<outDate.min)outDate.value=outDate.min;
 }
 inDate.onchange=fixDates;fixDates();
 form.oninput=()=>result.replaceChildren();
 form.onsubmit=e=>{
 e.preventDefault();
 const nights=(outDate.valueAsNumber-inDate.valueAsNumber)/86400000;
 const [name,,max,,rate]=rooms[index];
 if(+guests.value>max){
 const next=rooms.findIndex(r=>r[2]>=+guests.value);
 result.innerHTML='Esta habitación admite hasta '+max+' huéspedes. <button class="cta">Probar '+rooms[next][0]+'</button>';
 result.querySelector('button').onclick=()=>{choose(next);form.requestSubmit()};return;
 }
 result.innerHTML='<h3>'+name+' · '+money(rate*nights)+' ARS</h3><p>'+nights+' noche'+(nights===1?'':'s')+' × '+money(rate)+' · Desayuno incluido</p><button class="cta">Simular reserva</button>';
 result.querySelector('button').onclick=()=>modal('<h2 id="modalTitle">Tu estadía de ejemplo</h2><p>'+name+' · '+guests.value+' huésped(es)<br>'+inDate.value.split('-').reverse().join('/')+' — '+outDate.value.split('-').reverse().join('/')+'</p><b>'+money(rate*nights)+' ARS</b><p>Fin de la simulación. No se reservó ninguna habitación.</p>');
 };
}
if($('.lume')){
 const items=[
 ['Dúo Solar','Conjuntos',12,128000,'Buzo y pantalón de algodón en amarillo azafrán. Calce amplio.'],
 ['Vestido Brisa','Vestidos',14,98000,'Vestido largo celeste con caída fluida y abertura lateral.'],
 ['Campera Motor','Abrigos',16,164000,'Campera negra con cierres metálicos y solapa ancha.'],
 ['Jean Distrito','Denim',15,82000,'Denim azul con roturas y terminación al tobillo.'],
 ['Set Milano','Conjuntos',9,140000,'Dos piezas de denim claro de corte relajado.'],
 ['Remera Fuego','Remeras',13,45000,'Remera roja de algodón con estampa frontal.']
 ];
 const bag=new Map();
 function catalog(filter){
 $('#catalog').innerHTML=items.map(([name,group,pic,price],i)=>filter&&filter!==group?'':'<button class="item" data-id="'+i+'"><div><img src="'+asset(pic)+'" alt=""><i aria-hidden="true">+</i></div><b>'+name+'</b><small>'+money(price)+' ARS</small></button>').join('');
 all('.item').forEach(btn=>btn.onclick=()=>product(+btn.dataset.id));
 }
 tabs('.filters button',(i,name)=>catalog(i?name:null));catalog();
 function product(i){
 const [name,,pic,price,description]=items[i];
 modal('<div class="product"><img src="'+asset(pic)+'" alt="'+name+'"><div><h2 id="modalTitle">'+name+'</h2><p>'+money(price)+' ARS</p><p>'+description+'</p><a href="#guia" id="guideLink"><u>Guía de talles</u></a><div class="sizes">'+['XS','S','M','L','XL'].map(t=>'<button aria-pressed="false">'+t+'</button>').join('')+'</div><button id="add" class="cta" disabled>Elegí tu talle</button></div></div>');
 $('#guideLink').onclick=()=>dialog.close();
 tabs('.sizes button',(_,size)=>{
 const btn=$('#add');btn.disabled=false;btn.textContent='Sumar a la bolsa';
 btn.onclick=()=>{const key=i+'-'+size;bag.set(key,(bag.get(key)||0)+1);showBag()};
 });
 }
 function showBag(){
 let total=0,count=0,html='';
 for(const [key,n] of bag){
 const [i,size]=key.split('-'),[name,,pic,price]=items[i];
 count+=n;total+=price*n;
 html+='<div class="row"><img alt="" src="'+asset(pic)+'"><div>'+name+' · '+size+'<br>'+money(price*n)+'</div><div class="qty"><button data-key="'+key+'" data-d="-1" aria-label="Restar '+name+' '+size+'">−</button>'+n+'<button data-key="'+key+'" data-d="1" aria-label="Sumar '+name+' '+size+'">+</button></div></div>';
 }
 $('.bag').textContent='Bolsa ('+count+')';
 modal('<h2 id="modalTitle">Tu bolsa</h2><p>Tienda de muestra · Sin cobros ni envíos reales</p>'+html+(count?'<div class="row"><b>Total</b>'+money(total)+' ARS</div><button class="cta" id="checkout">Simular compra</button>':'<p>Tu bolsa está vacía.</p>')+'<p><a href="#tienda" id="more"><u>Seguir comprando</u></a></p>');
 $('#more').onclick=()=>dialog.close();
 all('.qty button').forEach(b=>b.onclick=()=>{let k=b.dataset.key,n=bag.get(k)+Number(b.dataset.d);if(n)bag.set(k,n);else bag.delete(k);showBag()});
 if(count)$('#checkout').onclick=()=>{bag.clear();$('.bag').textContent='Bolsa (0)';modal('<h2 id="modalTitle">Compra simulada</h2><p>Total de ejemplo · '+money(total)+' ARS</p><p>No se realizó ningún pago ni pedido.</p>')};
 }
 $('.bag').onclick=showBag;
}
if($('.forma')){
 const works=[
 ['Casa del patio','Tigre','Vivienda',2025,245,'house',21,'Un patio organiza la circulación de la casa. La escalera abierta permite que la luz llegue al centro de la planta, entre planos de hormigón y listones de madera.'],
 ['Piso Botánico','Palermo','Interiorismo',2024,116,'arch',25,'La reforma recupera las ventanas originales y libera la planta social. Un mueble bajo marca el límite del comedor sin interrumpir las vistas al parque.'],
 ['Pabellón Sur','La Plata','Cultura',2023,840,23,24,'Una cubierta plegada protege el acceso público. En el interior, grandes mesas móviles permiten pasar de un taller a una sala de exposición.'],
 ['Casa del roble','Pilar','Vivienda',2022,320,20,22,'Dos volúmenes bajos rodean un árbol existente. Las galerías prolongan las áreas comunes y regulan la entrada de sol durante el verano.']
 ];
 $('#works').innerHTML=works.map(([name,place,type,year,,pic],i)=>'<button class="work" data-work="'+i+'"><img src="'+asset(pic)+'" alt=""><b>'+name+' ↗</b><span class="meta">'+place+' / '+type+' / '+year+'</span></button>').join('');
 tabs('.views button',i=>$('#works').classList.toggle('list',i===1));
 function work(i){
 const [name,place,type,year,m,a,b,desc]=works[i];
 modal('<small class="over">Obra 0'+(i+1)+' / 04</small><h2 id="modalTitle">'+name+'</h2><p class="meta">'+place+' · '+year+' · '+type+' · '+m+' m²</p><img src="'+asset(a)+'" alt="'+name+'"><p>'+desc+'</p><img src="'+asset(b)+'" alt="Interior de '+name+'"><button class="cta">Siguiente obra →</button>');
 $('#panel button').onclick=()=>work((i+1)%works.length);
 }
 all('[data-work]').forEach(btn=>btn.onclick=()=>work(+btn.dataset.work));
 const brief=$('#brief');
 brief.oninput=()=>$('#reply').textContent='No se envían datos al estudio.';
 brief.onsubmit=e=>{e.preventDefault();const d=new FormData(brief);$('#reply').textContent='Hola, Forma. Quisiera consultar por un proyecto de '+d.get('type').toLowerCase()+' de '+d.get('meters')+' m² en '+d.get('place')+'. ¿Podemos coordinar una visita? (Ejemplo sin enviar)'};
}
