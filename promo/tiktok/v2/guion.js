// Guiones con voz. l: líneas [archivo, texto en pantalla, voz]. «setecientos_pesos|$700» = lo que se oye | lo que se lee.
// ev: [línea, segundos desde que empieza la línea, acción]. sub:0 = sin subtítulo. «/» corta el subtítulo.
const G={};
G['pago-A']={l:[
 ['a1','Te pagaron en la cancha,/ y lo apuntaste en la mano.'],['a2','Y luego, te lavaste las manos.'],
 ['a3','Con Mavi, la aplicación/ para academias de fútbol,/ registras el pago ahí mismo.'],
 ['a4','Diego debía setecientos_pesos|$700/ y te dio cuatrocientos.|$400./ Quedan trescientos,|$300,/ y eso no se borra.'],
 ['a5','El recibo sale/ con el logo de tu academia.'],['a6','Y la mano,/ ya te la puedes lavar tranquilo.']],
 entra:'a3',esc:[['mano',0,0,'a3',-.12],['tel','a3',-.12,'a6',-.1],['mano2','a6',-.1,'fin',0]],
 tel:[['a3',-.12,{img:'lista'}],['a3',1.9,{cam:['lista',[16,215,340,190],1.3]}],['a3',3.35,{tap:['lista','debe']}],['a3',3.6,{img:'m',cam:0}],
  ['a4',.1,{cam:['m',[29,215,372,150],1.22]}],['a4',2.0,{img:'mx',tap:['m','monto']}],['a4',2.35,{img:'m4',key:1}],['a4',2.55,{img:'m40',key:1}],['a4',2.75,{img:'m400',key:1}],
  ['a4',3.45,{marca:[22,288,196,31]}],['a4',4.3,{cam:['m400',[180,640,220,140],1.12]}],['a4',4.75,{tap:['m400','pagar']}],['a4',5.05,{img:'ok',cam:0}],['a5',-.1,{recibo:[[.95,'logo']]}]]};
G['pago-B']={l:[
 ['b1','Profe, ya le pagué.',0],['b1b','¿Cuándo?',0],['b1c','El otro día.',0],['b2','“El otro día”/ no es una fecha.'],
 ['b3','Con Mavi, la aplicación/ para academias de fútbol,/ cada pago queda/ con fecha, monto y recibo.'],
 ['b4','Buscas a Diego,/ y ahí está:/ cuatrocientos_pesos,|$400,/ el veintiséis|26 de diciembre.'],
 ['b5','Y todavía le faltan trescientos.|$300.'],['b6','Por fin, “el otro día”/ ya tiene fecha.']],
 entra:'b3',esc:[['chat',0,0,'b2',-.12],['cal','b2',-.12,'b3',-.1],['tel','b3',-.1,'b6',-.1],['cal2','b6',-.1,'fin',0]],
 tel:[['b3',-.1,{img:'lista'}],['b3',3.2,{recibo:[[3.95,'fecha'],[4.55,'monto']]}],['b4',-.1,{img:'saldo',recibo:0}],['b4',.35,{marca:[12,157,406,46]}],['b4',1.0,{tap:[37,496,241,34]}],['b4',1.4,{img:'pagosl'}],['b4',1.5,{cam:['pagosl','c',1.12]}],
  ['b4',2.2,{marca:[30,424,124,30]}],['b4',3.75,{marca:[318,424,82,30]}],['b5',.1,{cam:['pagosl',[70,150,300,170],1.25]}],['b5',.7,{marca:[66,254,130,48]}]]};
const CIERRE={voz:1.35,dur:4.0,toques:[.34,.62,.88,1.12]};
if(typeof module!='undefined')module.exports={G,CIERRE};
