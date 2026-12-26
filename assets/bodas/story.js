const b=document.body.className==='bespoke',it=b&&location.search==='?it',t=(a,c)=>it?c:a;
document.documentElement.lang=it?'it':'es';
const names=b?'Elena & Mateo':'Julia & Nicolás',mono=b?'E & M':'J + N',place=b?'Val d’Orcia · Toscana':'Valle de Uco · Mendoza',date=b?'12 · 12 · 2027':'14 · 02 · 2027',pics=b?[11,7,43,3,1]:[29,18,27,15,10],src=n=>'../assets/bodas/'+n+'.webp';
const branch=b?'<svg aria-hidden="true" viewBox="0 0 180 65" width="128" fill="currentColor"><path d="M5 57Q100 56 160 12" stroke="currentColor" fill="none"/>'+[0,1,2,3].map(i=>'<path transform="translate('+ (24+i*33)+' '+(56-i*i*2.15)+') rotate('+(-6*i)+')" d="M0 0Q7 -18 29 -21Q17 -3 0 0M6 0Q26 0 40 14Q20 14 6 0"/>').join('')+'</svg>':'';
const events=b?[
 ['11 DIC · 18:30',t('Aperitivo de bienvenida','Aperitivo di benvenuto'),t('Nos encontramos junto al fuego en la enoteca de Villa Cipressa.','Ci troviamo davanti al camino nell’enoteca di Villa Cipressa.')],
 ['12 DIC · 16:00',t('La ceremonia','La cerimonia'),t('Los esperamos en la capilla de la villa. A las 18 brindamos en la galería y a las 20 pasamos al salón para la cena.','Vi aspettiamo nella cappella della villa. Brindisi in veranda alle 18 e cena nel salone alle 20.')],
 ['13 DIC · 10:30',t('Desayuno de despedida','Colazione di saluto'),t('Antes de volver, compartamos un último café en el invernadero.','Prima di ripartire, prendiamo un ultimo caffè nella serra.')]]:[
 ['18:00','Ceremonia','Nos damos el sí entre las hileras de la finca Los Aromos, en Tunuyán. Llegá unos minutos antes para elegir tu lugar.'],
 ['19:00','El primer brindis','Nos espera un malbec de la casa en la terraza, con la última luz sobre la cordillera.'],
 ['21:00','Cena y baile','Pasamos al salón de barricas. Guardá lugar para el postre y traé zapatos cómodos para bailar.']];
const info=b?[
 [t('Vuelos y trenes','Voli e treni'),t('Desde los aeropuertos de Roma o Florencia, buscá un tren a Chiusi-Chianciano Terme. El viernes 10 ya vamos a estar en la zona.','Da Roma o Firenze prendete un treno per Chiusi-Chianciano Terme. Saremo in zona da venerdì 10.')],
 [t('Dónde alojarse','Dove dormire'),t('Te recomendamos quedarte en Pienza del 11 al 13 de diciembre. Hay posadas en el centro y casas rurales entre los olivares.','Vi consigliamo di soggiornare a Pienza dall’11 al 13 dicembre, in centro o in un agriturismo tra gli ulivi.')],
 [t('Traslados','Trasferimenti'),t('El domingo salimos de Porta al Prato, en Pienza, a las 15. Volvemos a la 1 y a las 3. Reservá tu asiento al confirmar.','Domenica partiamo da Porta al Prato a Pienza alle 15. Rientro all’una e alle tre. Prenotate il posto nella conferma.')]]:[];
info.push([t('Vestimenta','Abbigliamento'),b?t('Elegante. Traé un abrigo para la salida de la capilla.','Elegante. Portate un cappotto per l’uscita dalla cappella.'):'Elegante de verano. La ceremonia es sobre césped, así que te recomendamos tacos anchos.'],[t('Regalos','Regali'),t('Que estés con nosotros es lo que más queremos. Si querés sumar algo a nuestra luna de miel, escribinos para coordinarlo.','Il regalo più bello è avervi con noi. Se volete contribuire al viaggio di nozze, scriveteci.')]);
const open=t('Abrir invitación','Apri l’invito'),gallery=t('Fotos','Foto');
document.querySelector('main').innerHTML=`
<header><a href="#inicio">${mono}</a><a href="#agenda">Agenda</a><a href="#album">${gallery}</a><a href="#rsvp">RSVP</a>${b?'<a href="'+(it?'?es':'?it')+'">'+(it?'ES':'IT')+'</a>':''}</header>
<section id="inicio"><img class="back" src="${src(pics[0])}" alt=""><div class="front">${branch}<small>${b?t('Nos casamos','Ci sposiamo'):'Edición especial   /   Nº 01'}</small><h1>${names.replace('&','<i>&</i>')}</h1><small>${place} &nbsp; / &nbsp; ${date}</small>
<button class="letter"><span class="mail"><b>${b?'EM':'JN'}</b></span>${open}</button></div></section>
<section class="story" id="historia"><figure><img src="${src(pics[1])}" alt=""></figure><div><small>${b?'I　/　'+t('Nuestra historia','La nostra storia'):'01　/　Nuestra historia'}</small>
<h2>${b?t('Volver a <i>Toscana.</i>','Di nuovo in <i>Toscana.</i>'):'Un domingo<br><i>de febrero.</i>'}</h2>
<p>${b?t('El primer viaje que hicimos juntos terminó en Pienza. Habíamos perdido el último colectivo y nos quedamos a cenar en la plaza.','Il nostro primo viaggio insieme è finito a Pienza. Avevamo perso l’ultimo autobus e siamo rimasti a cena in piazza.'):'Nos conocimos en un almuerzo que se estiró hasta la noche. Cuando levantaron la mesa, seguíamos ahí, hablando de los viajes que queríamos hacer.'}</p>
${b?'<details><summary>'+t('Siete años después','Sette anni dopo')+'</summary><p>'+t('En esa misma plaza, con dos cafés sobre la mesa, decidimos casarnos. Esta vez queremos que vengan todos.','Nella stessa piazza, davanti a due caffè, abbiamo deciso di sposarci. Questa volta vi vogliamo tutti con noi.')+'</p></details>':'<p>El primero fue a Mendoza. Siete años después, volvemos para compartir otra mesa larga con ustedes.</p>'}
</div></section>
${b?'<section class="film"><small>Elena & Mateo　/　00:18</small><video preload="none" controls playsinline muted poster="'+src(43)+'" aria-label="'+t('Corto fotográfico sin sonido','Film fotografico senza audio')+'" src="../assets/bodas/em.mp4"></video></section>':''}
<section id="agenda"><div>${branch}<small>${place}</small><h2>${b?t('Tres días <i>juntos.</i>','Tre giorni <i>insieme.</i>'):'El día <i>del sí.</i>'}</h2><p id="clock"></p><a target="_blank" rel="noopener" href="https://maps.google.com/?q=${b?'Pienza+Italia':'Tunuyan+Mendoza'}">${t('Ver la zona','Vedi la zona')} ↗</a></div><div>${events.map(([d,h,p])=>'<article><small>'+d+'</small><h3>'+h+'</h3><p>'+p+'</p></article>').join('')}</div></section>
<section id="album"><small>${t('El álbum','L’album')}　/　${date}</small><h2>${t('Entre <i>nosotros.</i>','Tra <i>noi.</i>')}</h2><div class="photos">${pics.slice(2).map((n,i)=>'<button aria-label="'+gallery+' '+(i+1)+'"><img loading="lazy" src="'+src(n)+'" alt=""></button>').join('')}</div></section>
<dialog><button aria-label="${t('Cerrar','Chiudi')}">×</button><img alt=""><button aria-label="${t('Anterior','Precedente')}">←</button><button aria-label="${t('Siguiente','Successiva')}">→</button></dialog>
<section class="details"><h2>${b?t('El <i>viaje.</i>','Il <i>viaggio.</i>'):'Los <i>detalles.</i>'}</h2><div>${info.map(([q,a])=>'<details><summary>'+q+'</summary><p>'+a+'</p></details>').join('')}</div></section>
<section id="rsvp"><div>${branch}<small>RSVP　/　${date}</small><h2>${t('¿Nos <i>acompañás?</i>','Ci <i>sarete?</i>')}</h2><p>${t('Confirmá antes del ','Confermate entro il ')}${b?t('12 de noviembre.','12 novembre.'):'14 de enero.'}</p><p>Demo · ${t('Las respuestas no se guardan ni se envían.','Le risposte non vengono salvate né inviate.')}</p></div>
<form><label>${t('Nombre y apellido','Nome e cognome')}<input required pattern=".*\\S.*"></label><label>${t('Asistencia','Partecipazione')}<select><option>${t('Sí, voy','Ci sarò')}</option><option>${t('No voy a poder ir','Non potrò venire')}</option></select></label><div>
<label>${t('Personas, incluyéndote','Persone, te compreso')}<input type="number" value="1" min="1" required></label>
${b?'<label><input type="checkbox"> '+t('Me sumo al aperitivo','Partecipo all’aperitivo')+'</label><label><input type="checkbox"> '+t('Necesito traslado','Vorrei la navetta')+'</label>':''}
<label>${t('Menú, alergias o restricciones','Menù e allergie')}<input></label><label>${t('¿Qué canción querés bailar?','Quale canzone vorresti ballare?')}<input></label></div><button>${t('Confirmar respuesta','Conferma')} ↗</button><output role="status"></output></form></section>`;
const $=s=>document.querySelector(s),f=$('form'),sel=$('select');
sel.onchange=()=>{$('form div').hidden=!!sel.selectedIndex;$('form div input').disabled=!!sel.selectedIndex};
f.oninput=()=>$('output').textContent='';
f.onsubmit=e=>{e.preventDefault();$('output').textContent=t('¡Gracias por responder! Fin de la demostración.','Grazie per la risposta! Fine della demo.')};
const dialog=$('dialog');let index=0;
function show(i){index=(i+3)%3;dialog.querySelector('img').src=src(pics[index+2])}
document.querySelectorAll('.photos button').forEach((el,i)=>el.onclick=()=>{show(i);dialog.showModal()});
dialog.querySelectorAll('button').forEach((el,i)=>el.onclick=()=>i?show(index+(i===1?-1:1)):dialog.close());
dialog.onkeydown=e=>{if(e.key==='ArrowRight')show(index+1);if(e.key==='ArrowLeft')show(index-1)};
function tick(){let s=Math.max(0,Math.floor((Date.parse(b?'2027-12-12T16:00:00+01:00':'2027-02-14T18:00:00-03:00')-Date.now())/1000));$('#clock').textContent=Math.floor(s/86400)+t(' días　',' giorni　')+[Math.floor(s/3600)%24,Math.floor(s/60)%60,s%60].map(x=>String(x).padStart(2,'0')).join(' : ')}
tick();setInterval(tick,1000);
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
$('.letter').onclick=()=>{if(!$('#inicio').classList.contains('opened')){$('#inicio').classList.add('opened');setTimeout(()=>$('.story').scrollIntoView(),reduce.matches?0:1050)}else $('.story').scrollIntoView()};
function move(){if(reduce.matches)return;const y=$('#inicio').getBoundingClientRect().top;$('.back').style.transform='scale(1.05) translateY('+Math.max(0,-y*.21)+'px)';
const progress=Math.max(0,Math.min(1,$('.photos').getBoundingClientRect().top/innerHeight));
document.querySelectorAll('.photos button').forEach((el,i)=>el.style.transform='translateY('+progress*progress*(i===1?-50:90)+'px) rotate('+((i-1)*progress*6)+'deg)')}
addEventListener('scroll',move,{passive:true});move()
