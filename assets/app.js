const menu=document.querySelector('.menu'),nav=document.querySelector('.navlinks');
menu?.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.textContent=open?'×':'☰'});
nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.textContent='☰'}));
const preview = false;
const prices={Classic:75000,Editorial:100000,Bespoke:130000};
const extraPrices={'Segundo idioma':25000,'Save the Date':20000,'Sobre interactivo':15000,'Ronda adicional':10000};
const validPlan=x=>Object.hasOwn(prices,x);
const currency=n=>'$'+n.toLocaleString('es-AR')+' ARS';
const budget=document.querySelector('#budget');
if(budget){
 const selectedPlan=new URLSearchParams(location.search).get('collection');
 if(validPlan(selectedPlan))budget.elements.package.value=selectedPlan;
 const select=budget.elements.package,env=document.querySelector('#extra-envelope'),envInput=env.querySelector('input');
 const getExtras=()=>[...budget.querySelectorAll('input[name=extra]:checked:not(:disabled)')].map(e=>e.value);
 const update=()=>{const show=select.value==='Classic';env.hidden=!show;envInput.disabled=!show;if(!show)envInput.checked=false;const total=prices[select.value]+getExtras().reduce((s,e)=>s+extraPrices[e],0);document.querySelector('#total').value=currency(total);document.querySelector('#deposit').textContent=currency(total / 2);return total;};
 budget.addEventListener('change',update);
 document.querySelectorAll('[data-plan]').forEach(a=>a.addEventListener('click',()=>{select.value=a.dataset.plan;update()}));
 budget.addEventListener('submit',e=>{e.preventDefault();const q=new URLSearchParams({service:'Invitaciones digitales',collection:select.value,extras:getExtras().join('|')});location.href='contacto.html?'+q;});update();
}
const form=document.querySelector('#contactForm');
if(form){
 const q=new URLSearchParams(location.search),select=form.elements.service,requested=q.get('service');
 if(requested&&[...select.options].some(o=>o.value===requested))select.value=requested;
 const cp=document.querySelector('#contact-package'),wrap=document.querySelector('#collection-choice'),selection=document.querySelector('#selection');
 let extras=(q.get('extras')||'').split('|').filter(e=>Object.hasOwn(extraPrices,e));
 extras=[...new Set(extras)];
 let plan=validPlan(q.get('collection'))?q.get('collection'):'';
 if(cp&&plan){cp.value=plan;select.value='Invitaciones digitales'}
 function updateSelection(){if(!cp)return;const invited=select.value==='Invitaciones digitales';wrap.hidden=!invited;plan=invited?cp.value:'';const valid=validPlan(plan);let chosen=valid?extras.filter(e=>e!=='Sobre interactivo'||plan==='Classic'):[];const total=valid?prices[plan]+chosen.reduce((t,e)=>t+extraPrices[e],0):0;selection.hidden=!valid;if(valid){document.querySelector('#selection-title').textContent=plan;document.querySelector('#selection-extras').textContent=chosen.length?'Adicionales: '+chosen.join(', '):'Sin adicionales seleccionados';document.querySelector('#selection-total').textContent='Total estimado: '+currency(total);}form.elements.collection.value=plan;form.elements.extras.value=chosen.join(', ');form.elements.estimate.value=valid?currency(total):'';}
 if(cp){cp.addEventListener('change',updateSelection);select.addEventListener('change',updateSelection);updateSelection();}
 const feedback=document.querySelector('#feedback'),button=form.querySelector('button[type=submit]');
 form.addEventListener('submit',async e=>{e.preventDefault();if(button.disabled)return;if(preview){feedback.textContent='¡Gracias! Esta vista previa no envía correos. En producción, la consulta llegará a Nolié Studio.';return;}button.disabled=true;feedback.style.color='';feedback.textContent='Enviando consulta…';const data=new FormData(form);const clean=v=>String(v||'').replace(/[\r\n]+/g,' ').trim().slice(0,100);data.set('subject','Nueva consulta | '+clean(data.get('name'))+' | '+clean(data.get('service'))+' #'+Date.now());try{const response=await fetch(form.action,{method:'POST',body:data,headers:{Accept:'application/json'}});if(!response.ok)throw Error();form.reset();feedback.style.color='#287548';feedback.textContent='¡Gracias por tu consulta! Nos pondremos en contacto pronto.';if(cp){extras=[];updateSelection()}}catch{feedback.style.color='#a83232';feedback.textContent='No pudimos enviar tu consulta. Por favor, intentá nuevamente.';}finally{button.disabled=false}});
}

const webKind = new URLSearchParams(location.search).get('tipo');
const webTypes = new Map([['orilla','una landing page'],['lume','una web de marca'],['forma','un portfolio'],['landing','una landing page'],['marca','un sitio web institucional'],['portfolio','un portfolio profesional'],['tienda','una tienda online'],['renovar','el rediseño de mi página actual']]);
const webMessage = document.querySelector('textarea[name="message"]');
if(webMessage && !webMessage.value && webTypes.has(webKind)) webMessage.value = 'Me interesa ' + webTypes.get(webKind) + '. ';

