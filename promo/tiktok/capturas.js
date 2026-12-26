const cap=require('./captura');
const HIDE='header,.nav-app,.main-nav,.mavi-bottom-actions{visibility:hidden!important}';
const long=async(k,n)=>{const h=await k.p.addStyleTag({content:HIDE});await k.shot(n,{fullPage:true});await h.evaluate(e=>e.remove())};
const F={
cobranza:k=>(async()=>{const p=k.p;await k.go('/app/actividades');await k.shot('lista');
 await k.rect('lista',p.locator('button:has-text("Nueva actividad")'),'nueva');await k.rect('lista',p.locator('.avatar-tile').first(),'diego');
 await p.click('button:has-text("Nueva actividad")');await k.wait(700);await k.clean();await k.shot('m0');
 await p.fill('#description','Entrenamiento');await p.selectOption('#newActivityCategoryId',{label:'2012'});await p.selectOption('#newActivityTypeId',{label:'Mensualidad'});await k.clean();await k.shot('m1');
 await k.rect('m1',p.locator('#newActivityTypeId'),'tipo');
 await p.fill('#newActivityEndDate','2027-01-31T21:00');await p.fill('#newActivityStartDate','2027-01-01T09:00');await p.selectOption('#newActivityGracePeriod','15d');
 const pr=p.locator('#newActivityPrice');await pr.scrollIntoViewIfNeeded();await p.evaluate(()=>{const e=document.querySelector('#newActivityPrice');let q=e.parentElement;while(q){q.scrollTop=9999;q=q.parentElement}});await k.wait(200);await k.clean();await k.shot('m2');
 for(const [v,n] of [['6','m3a'],['60','m3b'],['600','m3']]){await pr.fill(v);await k.clean();await k.wait(200);await k.shot(n);}await k.rect('m3',pr,'precio');await k.rect('m3',p.locator('#newActivityGracePeriod'),'gracia');await k.rect('m3',p.locator('button:has-text("Guardar")').last(),'guardar');
 await k.go('/app/estudiantes/7/actividades');await long(k,'cargos');await k.shot('cargosv');
 const c=p.locator('.mavi-card .mavi-border');for(let i=0;i<await c.count();i++)await k.rect('cargos',c.nth(i),'c'+i);
 for(let i=0;i<await c.count();i++)await k.el('cargo'+i,c.nth(i));})(),
deudores:k=>(async()=>{const p=k.p;await k.go('/app/estudiantes');await k.shot('v');await long(k,'long');
 const c=p.locator('.student-item');for(let i=0;i<6;i++)await k.rect('long',c.nth(i),'s'+i);
 await k.rect('v',p.locator('#categoryId'),'cat');await k.rect('v',p.locator('#debt'),'ord');
 await p.selectOption('#categoryId',{label:'2012'});await k.wait(500);await k.clean();await k.shot('f');const c2=p.locator('.student-item');for(let i=0;i<2;i++)await k.rect('f',c2.nth(i),'s'+i);
 await k.go('/app/actividades');await k.shot('act');await k.rect('act',p.locator('button:has-text("Mostrar total")'),'total');
 await p.click('button:has-text("Mostrar total")');await k.wait(300);await k.clean();await k.shot('act2');await k.rect('act2',p.locator('.avatar-tile').first(),'diego');})(),
pago:k=>(async()=>{const p=k.p;await k.go('/app/actividades');await k.shot('lista');await k.rect('lista',p.locator('.tag-debt').first(),'debe');await k.rect('lista',p.locator('.avatar-tile').first(),'diego');
 await p.locator('.tag-debt').first().click();await k.wait(800);await k.clean();await k.shot('m');const a=p.locator('#paymentAmount');await k.rect('m',a,'monto');
 for(const v of ['','4','40','400']){await a.fill(v);await k.clean();await k.wait(80);await k.shot('m'+(v||'x'));}
 const mb=p.locator('.payment-container .mavi-border');await k.rect('m400',mb.nth(0),'c0');await k.rect('m400',mb.nth(1),'c1');await k.rect('m400',p.locator('.payment-container'),'cargos');
 const pagar=p.locator('button:has-text("Realizar pago")').last();await k.rect('m400',pagar,'pagar');
 await pagar.click();await k.wait(1300);await k.clean();await k.shot('ok');
 await k.go('/app/estudiantes/1/pagos');await k.shot('pagos');await long(k,'pagosl');const v=p.locator('button:has-text("Voucher")').first();
 await p.evaluate(()=>{const o=document.createElement.bind(document);document.createElement=(t,...a)=>{const e=o(t,...a);if(t==='canvas'){const P=HTMLCanvasElement.prototype,W=Object.getOwnPropertyDescriptor(P,'width'),H=Object.getOwnPropertyDescriptor(P,'height');let hi=false;
 Object.defineProperty(e,'width',{get(){return hi?W.get.call(e)/3:W.get.call(e)},set(x){hi=x===800;W.set.call(e,hi?x*3:x);if(hi)e.getContext('2d').scale(3,3)}});
 Object.defineProperty(e,'height',{get(){return hi?H.get.call(e)/3:H.get.call(e)},set(x){H.set.call(e,hi?x*3:x);if(hi)e.getContext('2d').scale(3,3)}});}return e}});await k.rect('pagos',v,'v');await k.rect('pagosl',p.locator('.mavi-card').first(),'c');
 await v.click();await k.wait(900);await k.clean();await k.shot('voucher');await k.rect('voucher',p.locator('#voucher-preview-canvas canvas'),'canvas');
 const d=await p.evaluate(()=>document.querySelector('#voucher-preview-canvas canvas').toDataURL());require('fs').writeFileSync('/tmp/w/cap/pago-recibo.png',Buffer.from(d.split(',')[1],'base64'));
 await k.go('/app/estudiantes');await k.p.fill('#name','Diego');await k.wait(500);await k.clean();await k.shot('saldo');await k.rect('saldo',p.locator('.student-item').first(),'s');})(),
radar:k=>(async()=>{const p=k.p;await k.go('/app/estudiantes/2/radares');const pan=p.locator('.mavi-panel').last();
 await pan.evaluate(e=>window.scrollTo(0,e.getBoundingClientRect().top+scrollY-90));await k.wait(300);await k.shot('r0');await k.rect('r0',pan,'panel');await k.rect('r0',p.locator('canvas'),'canvas');
 const plus=l=>p.locator('app-graph-radar button').filter({hasText:'+'}).nth(l);
 for(let i=0;i<6;i++)await k.rect('r0',plus(i),'p'+i);
 let n=0;for(const [i,t] of [[0,4],[1,3],[5,3],[2,4]])for(let j=0;j<t;j++){await plus(i).click();await k.wait(130);await k.clean();await k.shot('r'+(++n));(k.meta['r'+n]||={}).i=i}
 await k.rect('r'+n,p.locator('#compare-with'),'cmp');
 await p.selectOption('#compare-with',{label:'Emiliano Cantú Leal'});await k.wait(400);await k.clean();await k.shot('cmp');
 await p.selectOption('#compare-with','');await p.click('button:has-text("Actitud")');await k.wait(400);await k.clean();await k.shot('act');})(),
ficha:k=>(async()=>{const p=k.p;await k.go('/app/estudiantes/2/ficha-tecnica');await k.shot('v');await long(k,'long');
 for(const i of ['foot','position','height','weight','number','observations','strengths','weaknesses'])await k.rect('long',p.locator('#'+i),i);
 await k.go('/app/estudiantes/2/observaciones');await k.shot('obs');await long(k,'obsl');const c=p.locator('.mavi-card');for(let i=0;i<3;i++)await k.rect('obsl',c.nth(i),'o'+i);
 await k.rect('obs',p.locator('button:has-text("Agregar observación")'),'add');})(),
torneo:k=>(async()=>{const p=k.p;await k.go('/app/actividades');await p.selectOption('#categories',{label:' Categoría 2014 '}).catch(()=>p.locator('#categories').selectOption({index:1}));await k.wait(600);
 await p.locator('.mavi-tab:has-text("Copa Invierno")').click();await k.wait(700);await k.clean();await k.shot('a');const add=p.locator('.avatar-add');await k.rect('a',add,'add');
 await add.click();await k.wait(900);const all=p.locator('.mavi-border .row .mavi-border');await all.filter({hasText:'Sebastián'}).evaluate(e=>{let q=e.parentElement;while(q&&getComputedStyle(q).overflowY!='auto')q=q.parentElement;q.scrollTop+=e.getBoundingClientRect().top-q.getBoundingClientRect().top-2});await k.wait(200);await k.clean();await k.shot('m0');
 const it=all.filter({hasText:/Sebastián|Tomás|Regina/});const n=3;for(let i=0;i<n;i++){await k.rect('m0',it.nth(i),'s'+i);await it.nth(i).click();await k.wait(200);await k.shot('m'+(i+1));}
 const ok=p.locator('button:has-text("Guardar"),button:has-text("Inscribir")').last();await k.rect('m'+n,ok,'ok');await ok.click();await k.wait(1500);await k.clean();await k.shot('fin');
 const t=p.locator('.avatar-tile');for(let i=0;i<await t.count();i++)await k.rect('fin',t.nth(i),'t'+i)})(),
descuento:k=>(async()=>{const p=k.p;await k.go('/app/estudiantes/9/actividades');await k.shot('v');await long(k,'long');const b=p.locator('button:has-text("Aplicar descuento")').first();await k.rect('long',b,'b');
 const card=p.locator('.mavi-card .mavi-border').filter({hasText:'Aplicar'}).first();await k.rect('long',card,'c');
 await card.evaluate(e=>window.scrollTo(0,e.getBoundingClientRect().top+scrollY-260));await k.wait(300);await k.shot('s');await k.rect('s',b,'b');await k.rect('s',card,'c');
 await b.click();await k.wait(800);await p.selectOption('#discountTypeId',{label:'Hermanos 20%'});await k.wait(200);await k.clean();await k.shot('m0');await p.fill('#reason','Beca deportiva 2026');await k.clean();await k.shot('m1');
 await p.selectOption('#discountTypeId',{label:'Beca 50%'});await k.wait(200);await k.clean();await k.shot('m2');await k.rect('m2',p.locator('#discountTypeId'),'tipo');await k.rect('m2',p.locator('#reason'),'razon');await k.rect('m2',p.locator('.detail-row:has-text("Final")').last(),'final');
 const ok=p.locator('button:has-text("Guardar"),button:has-text("Aplicar")').last();await k.rect('m2',ok,'ok');await ok.click();await k.wait(1300);await k.clean();
 await p.locator('.mavi-card .mavi-border').filter({hasText:'Descuento'}).first().evaluate(e=>window.scrollTo(0,e.getBoundingClientRect().top+scrollY-260)).catch(()=>{});await k.wait(300);await k.shot('fin');await k.rect('fin',p.locator('.mavi-card .mavi-border').filter({hasText:'Descuento'}).first(),'c');})(),
};
(async()=>{const want=process.argv.slice(2);await Promise.all(Object.entries(F).filter(([n])=>!want.length||want.includes(n)).map(([n,f])=>cap(n,f)));
 // al final, con becas y pagos ya registrados
 if(!want.length||want.includes('numeros'))await cap('numeros',async k=>{const p=k.p;await k.go('/app/configuración/indicadores');await k.shot('v');await long(k,'long');const c=p.locator('.card');for(let i=0;i<await c.count();i++)await k.rect('long',c.nth(i),'k'+i);})})();
