// Beats. A: 108 bpm, celular. B: 120 bpm, tipografía y acercamientos. ~x~ = cobre (solo adeudo)
const E={go:23.5,end:28};
window.SPECS={
'cobranza-A':{end:'Las mensualidades, en automático.',hook:'El cobro de cada mes se genera solo.',img:'lista',ev:[
 [4.5,{cap:'Pones precio y tolerancia una sola vez'}],[5.4,{tap:['lista','nueva']}],[5.9,{img:'m0'}],[7,{img:'m1'}],[8.2,{img:'m2',key:1,cam:['m3','gracia',1.22]}],[9.2,{img:'m3a',key:1}],[9.6,{img:'m3b',key:1}],[10,{img:'m3',key:1}],[11,{tap:['m3','guardar']}],[11.5,{img:'lista',cam:0}],
 [12,{cap:'Cada mes se crea el cargo de cada inscrito'}],[13,{cam:['lista','diego',1.2,60,95]}],
 [16.5,{cap:'¿No pagó a tiempo? El ~recargo~ se suma solo',img:'cargos',chrome:'cargosv',scroll:0,cam:0}],[17.3,{scroll:760}],[19,{cam:['cargos','c2',1.14]}]]},
'cobranza-B':{end:'Las mensualidades, en automático.',sc:[
 [0,6.5,{w:['Día 1 del mes.','80 alumnos.','80 cargos a mano.']}],[6.5,9.5,{w:['O deja que se hagan solos.']}],
 [9.5,14.5,{cap:'Pones el precio una vez',crop:['m3a',[16,555,398,180]],swap:[[1.8,'m3b',[16,555,398,180]],[2.2,'m3',[16,555,398,180]]]}],
 [14.5,19,{cap:'Mavi crea cada cargo',crop:['cargos','c1']}],[19,23.5,{cap:'Y suma el ~recargo~ a quien se atrasa',stack:[['cargos','c1'],['cargos','c2']]}]]},
'deudores-A':{end:'Quién debe y cuánto, sin buscar.',hook:'¿Quién te ~debe~ este mes? Míralo al momento.',img:'v',ev:[
 [4.5,{cap:'El que más debe aparece primero',img:'long',chrome:'v',scroll:0}],[6,{cam:['long','s0',1.12]}],[7.4,{scroll:760,dur:3.4,cam:0}],[11.2,{scroll:0}],
 [12,{cap:'Filtra por categoría'}],[12.8,{tap:['v','cat']}],[13.3,{img:'f'}],[14,{cam:['f','s0',1.12]}],
 [16.8,{img:'act',cam:0,cap:'Un toque y ves el monto de cada quien'}],[18.2,{tap:['act','total']}],[18.6,{img:'act2'}],[19.2,{cam:['act2','diego',1.25,70,95]}]]},
'deudores-B':{end:'Quién debe y cuánto, sin buscar.',sc:[
 [0,5,{w:['«Profe, yo ya pagué»','¿Seguro?']}],[5,8,{w:['Que no dependa de tu memoria.']}],
 [8,14,{cap:'Quién ~debe~ y cuánto',stack:[['long','s0'],['long','s1']]}],
 [14,19,{cap:'También en cada entrenamiento',crop:['act',[4,236,422,330]],swap:[[2,'act2',[4,236,422,330]]]}],[19,23.5,{cap:'Y quién va al corriente',crop:['act2',[4,396,422,330]]}]]},
'pago-A':{end:'Pago registrado, recibo entregado.',hook:'Registra el pago y entrega el recibo ahí mismo.',img:'lista',ev:[
 [4.5,{cap:'Toca a quien ~debe~',cam:['lista','diego',1.2,60,95]}],[6.4,{tap:['lista','debe']}],[6.9,{img:'m',cam:0}],
 [7.8,{cap:'Recibe el pago completo o en partes'}],[8.4,{img:'mx',cam:['m','monto',1.18,120]}],[9,{img:'m4',key:1}],[9.4,{img:'m40',key:1}],[9.8,{img:'m400',key:1}],[11,{cam:['m400','cargos',1.12]}],
 [13.4,{cam:0}],[14.2,{tap:['m400','pagar']}],[14.7,{img:'ok',ding:1}],[16.5,{cap:'El recibo lleva el logo de tu academia',float:'recibo'}]]},
'pago-B':{end:'Pago registrado, recibo entregado.',sc:[
 [0,6.5,{w:['Te pagaron en la cancha.','En efectivo.','¿Y el recibo?']}],
 [6.5,12,{cap:'Registra lo que te dieron',crop:['mx',[14,220,402,436]],swap:[[1.5,'m4',[14,220,402,436]],[1.9,'m40',[14,220,402,436]],[2.3,'m400',[14,220,402,436]]]}],
 [12,17,{cap:'El saldo se ajusta solo',stack:[['pagosl','c'],['saldo','s']]}],[17,23.5,{cap:'Y el recibo queda listo',recibo:1,ding:1}]]},
'radar-A':{end:'El avance de cada jugador, a la vista.',hook:'Enséñale a cada papá cómo avanza su hijo.',img:'r0',ev:[
 [4.5,{cap:'Califica cada habilidad con un toque',cam:['r0','canvas',1.14]}],
 ...Array.from({length:14},(_,i)=>[6+i*.5,{img:'r'+(i+1),plus:i+1,key:1}]),
 [14,{cap:'Compara a dos jugadores',cam:0}],[14.9,{tap:['r14','cmp']}],[15.4,{img:'cmp'}],[16,{cam:['r0','canvas',1.2]}],[19.3,{cap:'Y también su actitud'}],[19.8,{img:'act',ding:0}]]},
'radar-B':{end:'El avance de cada jugador, a la vista.',sc:[
 [0,5,{w:['¿Quién es el más rápido?','¿Quién defiende mejor?']}],[5,8,{w:['No lo adivines.']}],
 [8,15,{cap:'Califícalos en cada habilidad',crop:['r0',[16,267,398,394]],swap:Array.from({length:14},(_,i)=>[1.4+i*.3,'r'+(i+1),[16,267,398,394]])}],
 [15,23.5,{cap:'Y compáralos',crop:['r14',[16,267,398,496]],swap:[[1.5,'cmp',[16,267,398,496]]]}]]},
'ficha-A':{end:'La ficha completa de cada jugador.',hook:'Todo lo de tu jugador, en una sola ficha.',img:'v',ev:[
 [4.5,{cap:'Posición, pierna hábil y número',img:'long',chrome:'v',scroll:0}],[5.4,{scroll:330,dur:2.6}],[8.4,{cam:['long','position',1.14,60]}],
 [11.2,{cap:'Sus fortalezas y lo que falta trabajar',scroll:800,dur:2,cam:0}],[13.4,{cam:['long','strengths',1.14]}],
 [17,{cap:'Y las notas de cada entrenamiento',img:'obsl',chrome:'obs',scroll:0,cam:0}],[17.8,{scroll:260,dur:2}]]},
'ficha-B':{end:'La ficha completa de cada jugador.',sc:[
 [0,3,{w:['¿Zurdo o derecho?']}],[3,7.5,{cap:'Aquí está',crop:['long',[24,424,382,196]]}],
 [7.5,10,{w:['¿Con qué número juega?']}],[10,14,{cap:'También está',crop:['long',[24,770,382,196]]}],
 [14,16.5,{w:['¿Qué le falta trabajar?']}],[16.5,23.5,{cap:'Todo en su ficha',crop:['long',[24,1160,382,290]]}]]},
'torneo-A':{end:'Torneos y entrenamientos, bajo control.',hook:'Inscribe a tu equipo al torneo sin listas en papel.',img:'a',ev:[
 [4.5,{cap:'Abre el torneo'}],[5.8,{tap:['a','add']}],[6.3,{img:'m0'}],[7,{cap:'Elige a los jugadores',cam:['m0','s1',1.12]}],[8.4,{tap:['m0','s0']}],[8.7,{img:'m1'}],[9.8,{tap:['m0','s1']}],[10.1,{img:'m2'}],[11.2,{tap:[215,650]}],[11.5,{img:'m3'}],
 [12.6,{cam:0}],[13.6,{tap:['m3','ok']}],[14.1,{img:'fin',ding:1}],[15.5,{cap:'Su cargo queda listo para cobrar'}],[16.5,{cam:['fin','t4',1.18,-20,110]}]]},
'torneo-B':{end:'Torneos y entrenamientos, bajo control.',sc:[
 [0,6.5,{w:['Hay torneo.','¿Quién va?','¿Quién ya pagó?']}],[6.5,9,{w:['Sin perseguir a nadie en el chat.']}],
 [9,15.5,{cap:'Inscríbelos a todos juntos',crop:['m0',[28,325,374,415]],swap:[[1.6,'m1',[28,325,374,415]],[2.6,'m2',[28,325,374,415]],[3.6,'m3',[28,325,374,415]]]}],
 [15.5,23.5,{cap:'Y mira quién falta de pagar',crop:['fin',[4,240,422,480]]}]]},
'descuento-A':{end:'Becas y descuentos, bien calculados.',hook:'Becas y descuentos sin sacar la calculadora.',img:'s',ev:[
 [4.5,{cap:'Elige el cargo del alumno',cam:['s','c',1.14]}],[6.8,{tap:['s','b']}],[7.3,{img:'m0',cam:0}],[8.2,{cap:'Anota el motivo y el tipo de beca'}],[9,{img:'m1',cam:['m2','razon',1.14,60]}],[10.8,{tap:['m2','tipo']}],[11.3,{img:'m2'}],
 [12.4,{cap:'Mavi calcula cuánto queda',cam:['m2',[29,520,372,70],1.18]}],[15.2,{cam:0}],[15.8,{tap:['m2','ok']}],[16.3,{img:'fin',ding:1}],[17.2,{cap:'Y el adeudo se actualiza',cam:['fin','c',1.14]}]]},
'descuento-B':{end:'Becas y descuentos, bien calculados.',sc:[
 [0,6.5,{w:['Beca del 50%.','Descuento de hermanos.','Pronto pago.']}],[6.5,9.5,{w:['¿Y quién se acuerda de todo?']}],
 [9.5,16.5,{cap:'Eliges el tipo y se calcula',crop:['m1',[12,320,406,350]],swap:[[2.5,'m2',[12,320,406,350]]]}],
 [16.5,23.5,{cap:'El adeudo se ajusta solo',crop:['s','c'],swap:[[2,'fin','c']],ding:2}]]},
'numeros-A':{end:'Tu academia, en números.',hook:'Los números de tu academia, sin Excel.',img:'long',chrome:'v',scroll:482,ev:[
 [4.5,{cap:'Lo que cargaste y lo que ya cobraste'}],[6,{cam:['long','k0',1.12,40]}],[8.6,{cam:['long','k1',1.12]}],
 [11.5,{cap:'Quién tiene más observaciones del profe',cam:0,scroll:1000,dur:2}],[14,{cam:['long','k4',1.08]}],
 [17,{cap:'Y cuántos alumnos hay por categoría',scroll:1330,cam:0}],[18.6,{cam:['long','k5',1.12]}]]},
'numeros-B':{end:'Tu academia, en números.',sc:[
 [0,3,{w:['¿Cuánto has cobrado?']}],[3,8,{cap:'Aquí está',stack:[['long','k0'],['long','k1']]}],
 [8,11,{w:['¿Cuántos alumnos tienes por categoría?']}],[11,16,{cap:'También está',crop:['long','k5']}],
 [16,18.5,{w:['¿Y sin abrir Excel?']}],[18.5,23.5,{cap:'Todo en una pantalla',stack:[['long','k0'],['long','k1'],['long','k2']]}]]},
};
