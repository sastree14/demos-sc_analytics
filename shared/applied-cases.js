// Cada familia comparte la presentación, mientras cada caso define sus datos,
// sus unidades y la relación que transforma los supuestos en un resultado.
const cases = [];
function add(service, group, id, names, hook, action, controls, calculate) {
  const [es,ca,en] = names.split('|');
  cases.push({service, group, id, title:{es,ca,en}, hook, why:hook, act:action, controls, calculate});
}
function control(key,label,unit,min,max,value,step=1) {
  return {key,label,unit,min,max,default:value,step,kind:'range'};
}
const number = value => new Intl.NumberFormat('es-ES',{maximumFractionDigits:1}).format(value);
const metric = (label,value,unit,hint) => ({label,value:number(value)+' '+unit,hint});
function result(metrics,title,unit,series,summary,methodology) {
  return {metrics,chart:{kind:'bars',title:title+' ('+unit+')',series},
    decision:{summary},methodology,table:{columns:['Alternativa / segmento',unit],rows:series.map(x=>[x.label,number(x.a)])}};
}

// Coste total de cada opción factible: compra/preparación, operación y exceso
// de carga. El mínimo se obtiene recorriendo todas las alternativas mostradas.
function optimise(group,id,names,hook,action,label,unit,capacity,options,optionUnit,cost) {
  add('optimization',group,id,names,hook,action,[control('load',label,unit,Math.ceil(capacity*.5),capacity*2,capacity),control('premium','Sobrecoste operativo','%',0,100,15)],p=>{
    const series=options.map(x=>({label:x+' '+optionUnit,a:cost(x,p.load,1+p.premium/100)}));
    const best=series.reduce((a,b)=>a.a<=b.a?a:b);
    const index=series.indexOf(best),reference=series[0];
    return result([metric('Opción de menor coste',options[index],optionUnit,'Alternativa con el menor coste total de las comparadas.'),metric('Coste mínimo',best.a,'€','Coste total bajo los supuestos aplicados.'),metric('Diferencia con la primera opción',reference.a-best.a,'€','Diferencia respecto a '+reference.label+'.'),metric('Opciones evaluadas',options.length,'','Cada barra corresponde a una configuración posible.')],'Coste por configuración','€',series,'Con esta carga, prueba '+best.label+'; el coste estimado es '+number(best.a)+' €.','Se evalúa la lista finita de alternativas. Los costes y las capacidades son supuestos de ejemplo.');
  });
}
optimise('Compras y capacidad','order-lot','Lotes de compra|Lots de compra|Order batches','¿Cuánto comprarías de una vez si guardar stock también cuesta?','Elegir el tamaño de pedido.','Demanda anual','uds.',4200,[50,100,200,300,450,600],'uds.',(x,n,k)=>Math.ceil(n/x)*65+x/2*8*k);
optimise('Compras y capacidad','supplier-split','Reparto entre proveedores|Repartiment entre proveïdors|Supplier mix','¿Cuánto comprar al proveedor rápido para evitar urgencias?','Repartir el próximo pedido.','Pedido','uds.',600,[0,20,40,60,80,100],'% rápido',(x,n,k)=>n*(8+x*.025)+Math.max(0,n*(1-x/100)-320)*6*k);
optimise('Planificación','dock-slots','Muelles de carga|Molls de càrrega|Loading bays','¿Cuántos muelles abrir para que esperar cueste menos?','Reservar los muelles del turno.','Llegadas por turno','camiones',55,[2,3,4,5,6,7],'muelles',(x,n,k)=>x*150+Math.max(0,n-x*11)**1.4*16*k);
optimise('Planificación','changeovers','Cambios de formato|Canvis de format|Production changeovers','¿Cuándo conviene agrupar la producción en lotes más largos?','Acordar la longitud de las campañas.','Volumen semanal','uds.',800,[40,80,120,160,240,320],'uds./lote',(x,n,k)=>Math.ceil(n/x)*95*k+0.013*x*x);
optimise('Asignación','overtime','Horas extra|Hores extres|Overtime allocation','¿Compensa ampliar el turno o dejar pedidos para mañana?','Aprobar horas adicionales.','Pendiente al cierre','pedidos',100,[0,4,8,12,16,20],'h extra',(x,n,k)=>x*32*k+Math.max(0,n-7*x)*8);
optimise('Asignación','field-zones','Zonas de servicio|Zones de servei|Service territories','¿Cuántas zonas reducen los desplazamientos sin duplicar equipos?','Delimitar las zonas de cobertura.','Visitas semanales','visitas',160,[2,3,4,5,6,7],'zonas',(x,n,k)=>x*200+n*24*k/Math.sqrt(x));
optimise('Compras y capacidad','packing','Embalaje y expedición|Embalatge i expedició|Packing and dispatch','¿Qué formato de caja reduce el coste de enviar el pedido?','Seleccionar el formato de expedición.','Unidades a enviar','uds.',150,[6,12,18,24,36,48],'uds./caja',(x,n,k)=>Math.ceil(n/x)*(5+x*.14)+ (Math.ceil(n/x)*x-n)*1.3*k);

function scenario(group,id,names,hook,action,label,unit,min,max,start,output,outUnit,formula,meaning) {
 const range=control('level',label,unit,min,max,start);
 add('modelling-scenarios',group,id,names,hook,action,[range,control('activity','Nivel de actividad','%',60,140,100)],p=>{
   const value=x=>formula(x,p.activity/100);
   const series=Array.from({length:7},(_,i)=>{const x=Math.round(min+(max-min)*i/6);return {label:number(x)+' '+unit,a:value(x)};});
   const v=value(p.level),ref=value(start);
   return result([metric(output,v,outUnit,meaning),metric('Referencia',ref,outUnit,'Resultado con '+start+' '+unit+' y la actividad aplicada.'),metric('Cambio',v-ref,outUnit,'Resultado actual menos la referencia.'),metric(label,p.level,unit,'Supuesto utilizado en el cálculo.')],output+' según '+label.toLowerCase(),outUnit,series,action+' Con '+p.level+' '+unit+', el escenario da '+number(v)+' '+outUnit+'.',meaning+' Se mantiene fija la actividad al comparar escenarios.');
 });
}
scenario('Economía','break-even','Punto de equilibrio|Punt mort|Break-even volume','¿Cuántas ventas cubren tus costes fijos?','Fijar un volumen mínimo de ventas.','Margen unitario','€',4,30,12,'Ventas necesarias','uds.',(x,a)=>Math.ceil(18000*a/x),'Costes fijos ajustados a la actividad divididos por el margen unitario.');
scenario('Finanzas','payment-terms','Plazos de cobro|Terminis de cobrament|Payment terms','¿Cuánta caja queda pendiente si cobras dos semanas más tarde?','Negociar el plazo de cobro.','Plazo de cobro','días',5,90,35,'Saldo pendiente','€',(x,a)=>x*1650*a,'Facturación diaria por días medios hasta el cobro.');
scenario('Economía','discount','Descuentos|Descomptes|Discount policy','¿Qué volumen extra exige ofrecer un descuento?','Definir el volumen mínimo de la promoción.','Descuento','%',0,30,12,'Ventas equivalentes','uds.',(x,a)=>Math.ceil(800*a*40/(40-x)),'Un producto de 100 € y coste de 60 € debe mantener la contribución del volumen de referencia.');
scenario('Escenarios','lease-buy','Alquilar o comprar|Llogar o comprar|Lease or buy','¿A partir de cuántos meses sale a cuenta comprar?','Comparar la duración prevista con la inversión.','Uso previsto','meses',1,60,24,'Ventaja de comprar','€',(x,a)=>x*(600*a-140)-12500,'Alquiler evitado menos inversión y mantenimiento acumulado.');
scenario('Finanzas','cash-buffer','Reserva de tesorería|Reserva de tresoreria|Cash runway','¿Cuánto tiempo puedes sostener el gasto con la caja actual?','Programar la próxima revisión de caja.','Caja disponible','k€',20,180,80,'Autonomía','meses',(x,a)=>x/(14*a),'Reserva disponible dividida por la salida mensual neta.');
scenario('Economía','channel-mix','Mezcla de canales|Combinació de canals|Channel mix','¿Qué margen cambia al trasladar ventas al canal directo?','Priorizar un canal para la siguiente campaña.','Ventas directas','%',0,100,40,'Contribución mensual','€',(x,a)=>1200*a*(18+x*.12)-x*19,'Margen ponderado de dos canales menos el coste comercial incremental.');
scenario('Escenarios','ramp-up','Curva de incorporación|Corba d’incorporació|Hiring ramp-up','¿Cuánta capacidad ganará realmente una nueva incorporación?','Escalonar la incorporación y la formación.','Formación inicial','semanas',1,12,5,'Capacidad trimestral','h',(x,a)=>((13-x)*38+x*14)*a,'Horas productivas en trece semanas con dos ritmos de trabajo.');
scenario('Finanzas','warranty','Garantías y provisiones|Garanties i provisions|Warranty provision','¿Qué reserva necesitarás para atender garantías?','Dimensionar la provisión del periodo.','Tasa de reclamación','%',1,15,4,'Provisión esperada','€',(x,a)=>3200*a*x/100*62,'Unidades vendidas por probabilidad de reclamación y coste medio de reparación.');

function risk(group,id,names,hook,action,unit,typical,shock) {
 add('simulations',group,id,names,hook,action,[control('buffer','Reserva disponible',unit,0,typical*3,typical),control('variability','Intensidad del imprevisto','%',10,110,55)],p=>{
   let seed=127;
   const rand=()=>{seed=(1664525*seed+1013904223)>>>0;return seed/4294967296;};
   const sample=Array.from({length:600},()=>shock(rand,p.variability/100)).sort((a,b)=>a-b);
   const excess=sample.filter(x=>x>p.buffer),rate=100*excess.length/sample.length;
   const series=Array.from({length:8},(_,i)=>{const limit=Math.round(typical*3*i/7);return {label:limit+' '+unit,a:100*sample.filter(x=>x>limit).length/sample.length};});
   return result([metric('Riesgo de superar la reserva',rate,'%','Proporción de los 600 ensayos que superan la reserva.'),metric('Necesidad P90',sample[539],unit,'En nueve de cada diez ensayos la necesidad queda por debajo de este valor.'),metric('Exceso medio',excess.reduce((a,b)=>a+b-p.buffer,0)/600,unit,'Falta media contando también los ensayos sin déficit.'),metric('Reserva probada',p.buffer,unit,'Capacidad adicional disponible en este escenario.')],'Riesgo según la reserva','%',series,action+' En '+excess.length+' de 600 ensayos se agotaría la reserva.','600 ensayos sintéticos con semilla fija. Los percentiles dependen de la distribución supuesta.');
 });
}
risk('Continuidad','supplier-delay','Retraso del proveedor|Retard del proveïdor|Supplier delay','¿Cuántos días de margen protegen la entrega?','Acordar un plazo de respaldo.','días',5,(r,v)=>2+r()*4+(r()<v*.4?8*r():0));
risk('Finanzas y demanda','collections-risk','Cobros tardíos|Cobraments tardans|Late collections','¿Qué colchón cubre varios cobros tardíos a la vez?','Reservar liquidez temporal.','k€',25,(r,v)=>Array.from({length:12},()=>r()<v*.38?5+9*r():0).reduce((a,b)=>a+b,0));
risk('Capacidad','absence-risk','Ausencias simultáneas|Absències simultànies|Simultaneous absences','¿Cuántas sustituciones necesita un turno difícil?','Preparar una bolsa de sustituciones.','personas',4,(r,v)=>Array.from({length:28},()=>Number(r()<v*.23)).reduce((a,b)=>a+b,0));
risk('Capacidad','repair-risk','Averías y reparación|Avaries i reparació|Repair workload','¿Cuántas horas de mantenimiento reservar para averías?','Reservar horas de mantenimiento.','h',16,(r,v)=>Array.from({length:9},()=>r()<v*.55?2+8*r():0).reduce((a,b)=>a+b,0));
risk('Finanzas y demanda','returns-risk','Picos de devoluciones|Pics de devolucions|Return spikes','¿Podrás absorber una semana de devoluciones?','Dimensionar la recepción de devoluciones.','uds.',60,(r,v)=>Math.round(250*(.07+r()*v*.4)));
risk('Continuidad','outage-risk','Interrupción operativa|Interrupció operativa|Service outage','¿Cuánto tiempo de respaldo necesita el servicio?','Contratar una ventana de respaldo.','min',50,(r,v)=>-Math.log(Math.max(.0001,r()))*(15+75*v));
risk('Finanzas y demanda','fx-risk','Variación de divisas|Variació de divises|Currency variation','¿Qué sobrecoste puede sufrir una compra en otra moneda?','Reservar margen para el pago.','€',1500,(r,v)=>Math.max(0,(r()+r()+r()-1.45)*4600*v));
risk('Capacidad','event-risk','Afluencia extraordinaria|Afluència extraordinària|Demand surge','¿Qué aforo adicional cubriría un pico de asistencia?','Preparar plazas de refuerzo.','plazas',45,(r,v)=>Math.round(Math.max(0,200*(.85+v*r())-200)));

function monitor(id,names,hook,action,label,unit,values,target,highIsGood) {
 add('bi-reporting','Seguimiento',id,names,hook,action,[control('goal','Objetivo',unit,Math.max(1,Math.floor(target*.5)),Math.ceil(target*1.5),target),control('window','Periodos a revisar','meses',3,12,6)],p=>{
   const recent=values.slice(-p.window),last=recent.at(-1),miss=x=>highIsGood?x<p.goal:x>p.goal;
   const series=recent.map((a,i)=>({label:'Mes '+(13-p.window+i),a}));
   return result([metric(label,last,unit,'Última observación del periodo.'),metric('Objetivo',p.goal,unit,'Referencia elegida para detectar desviaciones.'),metric('Periodos fuera de objetivo',recent.filter(miss).length,'meses','Meses que incumplen el objetivo dentro de la ventana.'),metric('Cambio en la ventana',last-recent[0],unit,'Último valor menos el primero de la ventana seleccionada.')],label,unit,series,miss(last)?action+' El último mes queda fuera del objetivo.':'El último mes cumple el objetivo. Comprueba los meses anteriores antes de modificar el proceso.','Serie mensual sintética. Cambiar el objetivo modifica la evaluación y conserva los datos observados.');
 });
}
monitor('funnel-bi','Conversión por periodo|Conversió per període|Conversion over time','¿En qué mes empezó a caer la conversión?','Revisar el paso de propuesta a cierre.','Conversión','%',[28,30,31,29,32,28,26,25,24,27,25,23],28,true);
monitor('cash-bi','Días de cobro|Dies de cobrament|Collection days','¿Cuándo empezaste a cobrar más tarde?','Revisar vencimientos y clientes con retrasos.','Plazo medio','días',[34,32,35,34,36,39,42,46,43,48,47,45],40,false);
monitor('quality-bi','Calidad de datos|Qualitat de dades|Data quality','¿Cuándo dejaron de llegar completos los registros?','Investigar el origen de los campos vacíos.','Registros completos','%',[98,99,97,96,98,94,90,93,91,95,96,92],96,true);
monitor('capacity-bi','Uso de capacidad|Ús de capacitat|Capacity usage','¿Qué meses se acercaron al límite de capacidad?','Revisar turnos y periodos de saturación.','Capacidad utilizada','%',[64,69,72,83,79,86,88,92,87,94,90,89],85,false);
monitor('waste-bi','Merma de materiales|Minva de materials|Material waste','¿Cuándo empezó a crecer la merma?','Localizar la línea y el lote del periodo afectado.','Merma por tonelada','kg',[12,11,14,13,16,19,17,20,22,18,21,24],16,false);

// Reglas evaluadas sobre expedientes individuales. Los indicadores y el gráfico
// se reconstruyen tras aplicar el umbral, usando siempre la misma población.
function workflow(service,group,id,names,hook,action,field,unit,min,max,start,rule,labels,minutes) {
 const seed=Array.from(id).reduce((a,c)=>a+c.charCodeAt(0),0);
 const records=Array.from({length:160},(_,i)=>({score:(i*37+seed)%101,days:(i*13+seed)%91,amount:50+(i*421+seed)%9950,missing:(i*11+seed)%17===0,duplicate:(i*7+seed)%19===0,steps:1+(i*5+seed)%9}));
 add(service,group,id,names,hook,action,[control('limit',field,unit,min,max,start),control('count','Expedientes del lote','',20,160,100)],p=>{
   const slice=records.slice(0,p.count);
   const counts=[0,0,0];for(const row of slice)counts[rule(row,p.limit)]++;
   const series=counts.map((a,i)=>({label:labels[i],a}));
   return result([metric(labels[0],counts[0],'casos','Expedientes que cumplen la primera regla del flujo.'),metric(labels[1],counts[1],'casos','Expedientes que siguen la segunda vía.'),metric(labels[2],counts[2],'casos','Expedientes que requieren la tercera vía.'),metric('Tiempo de la segunda vía',counts[1]*minutes/60,'h','Se suponen '+minutes+' minutos por expediente de esta cola.')],'Distribución del lote','casos',series,action+' Con el umbral aplicado hay '+counts[1]+' expedientes en «'+labels[1]+'».','Clasificación reproducible sobre expedientes sintéticos. '+field+' se compara con cada registro. La estimación de tiempo corresponde a la segunda vía.');
 });
}
const automation=(...args)=>workflow('automation-ai',...args);
automation('Documentos y registros','ocr-review','Lectura de documentos|Lectura de documents|Document extraction','¿Qué documentos puede leer el sistema y cuáles necesitan otra mirada?','Asignar una revisión a las extracciones dudosas.','Confianza mínima','%',40,99,80,(r,t)=>r.missing?2:r.score<t?1:0,['Extraídos','Revisión visual','Datos ausentes'],6);
automation('Integración','sync-retry','Reintentos de sincronización|Reintents de sincronització|Sync retries','¿Cuándo dejar de reintentar un envío y avisar al equipo?','Escalar las sincronizaciones agotadas.','Intentos permitidos','',1,9,4,(r,t)=>r.duplicate?2:r.steps>t?1:0,['Sincronizados','Escalar fallo','Duplicados'],8);
automation('Documentos y registros','match-bank','Conciliación de movimientos|Conciliació de moviments|Transaction matching','¿Qué movimientos cuadran dentro de la tolerancia?','Revisar diferencias antes de conciliar.','Tolerancia de importe','€',0,50,12,(r,t)=>r.missing?2:r.score/2>t?1:0,['Conciliables','Diferencia','Sin referencia'],5);
automation('Documentos y registros','dedupe','Detección de duplicados|Detecció de duplicats|Duplicate detection','¿Qué coincidencias merecen una revisión antes de unir fichas?','Revisar coincidencias de alta similitud.','Similitud mínima','%',35,99,75,(r,t)=>r.missing?2:r.score>=t?1:0,['Conservar','Comparar fichas','Incompletos'],7);
automation('Integración','aging-alert','Avisos por vencimiento|Avisos per venciment|Due-date alerts','¿Con cuánta antelación conviene preparar un aviso?','Preparar avisos según el vencimiento.','Antelación','días',1,30,10,(r,t)=>r.days<10?2:r.days-10<=t?1:0,['En plazo','Preparar aviso','Vencidos'],3);
automation('IA asistida','mail-routing','Clasificación de correo|Classificació de correu|Inbox classification','¿Qué mensajes pueden llegar directamente al equipo adecuado?','Validar los mensajes ambiguos.','Confianza de asignación','%',35,95,68,(r,t)=>r.missing||r.duplicate?2:r.score<t?1:0,['Derivados','Validar destino','Sin contexto'],4);
automation('Agentes','approval-gate','Aprobación humana|Aprovació humana|Human approval','¿A partir de qué importe debe intervenir una persona?','Enviar los importes sensibles a aprobación.','Límite delegado','€',500,9000,3500,(r,t)=>r.missing?2:r.amount>t?1:0,['Preparados','Aprobar importe','Falta soporte'],10);
automation('Automatización','batch-rpa','Procesamiento por lotes|Processament per lots|Batch processing','¿Qué trámites puede completar un robot en el siguiente lote?','Reservar atención para los trámites largos.','Pasos máximos','',1,9,5,(r,t)=>r.missing?2:r.steps>t?1:0,['Automatizables','Gestión manual','Bloqueados'],12);
const app=(...args)=>workflow('custom-apps',...args);
app('CRM','lead-priority','Priorización comercial|Priorització comercial|Lead priority','¿Qué oportunidades debería llamar primero el equipo?','Asignar la cola prioritaria a ventas.','Puntuación prioritaria','pts.',20,95,70,(r,t)=>r.missing?2:r.score>=t?1:0,['Seguimiento','Llamar hoy','Completar ficha'],12);
app('CRM','renewals','Renovaciones|Renovacions|Renewals','¿Qué renovaciones necesitan conversación esta semana?','Preparar las renovaciones cercanas.','Ventana de contacto','días',5,60,25,(r,t)=>r.days===0?2:r.days<=t?1:0,['En cartera','Contactar','Vence hoy'],15);
app('CRM','stale-quotes','Presupuestos sin respuesta|Pressupostos sense resposta|Stale quotations','¿Qué presupuestos se han quedado sin seguimiento?','Asignar una próxima acción por presupuesto.','Inactividad máxima','días',3,60,18,(r,t)=>r.duplicate?2:r.days>t?1:0,['Recientes','Retomar','Revisar duplicado'],8);
app('ERP y procesos','expenses','Gastos y justificantes|Despeses i justificants|Expense claims','¿Qué gastos necesitan aprobación antes del cierre?','Revisar gastos por encima del límite.','Gasto delegado','€',200,8000,2000,(r,t)=>r.missing?2:r.amount>=t?1:0,['Listos','Aprobar gasto','Falta justificante'],6);
app('ERP y procesos','vendor-onboarding','Alta de proveedores|Alta de proveïdors|Vendor onboarding','¿Qué proveedores pueden empezar a operar?','Asignar las altas pendientes a compras.','Controles exigidos','',1,9,5,(r,t)=>r.missing?2:r.steps<t?1:0,['Alta preparada','Completar controles','Falta documentación'],16);
app('Aplicaciones','ticket-sla','Plazos de incidencias|Terminis d’incidències|Ticket deadlines','¿Qué incidencias necesitan un responsable hoy?','Escalar los casos que superan el plazo.','Plazo comprometido','días',3,45,14,(r,t)=>r.missing?2:r.days>=t?1:0,['En plazo','Escalar','Sin responsable'],9);
app('Aplicaciones','asset-check','Inspecciones de activos|Inspeccions d’actius|Asset inspections','¿Qué activos deben pasar inspección antes de seguir en uso?','Programar las inspecciones pendientes.','Intervalo de inspección','días',10,90,45,(r,t)=>r.missing?2:r.days>=t?1:0,['Vigentes','Inspeccionar','Sin historial'],25);
app('ERP y procesos','stock-transfer','Traslados entre centros|Trasllats entre centres|Inter-site transfers','¿Qué solicitudes de traslado puede preparar el almacén?','Validar los traslados por encima del cupo.','Cupo de traslado','uds.',10,90,50,(r,t)=>r.duplicate?2:r.score>t?1:0,['Preparar','Validar cupo','Petición repetida'],8);
export const appliedCases=cases;
export const appliedById=new Map(cases.map(c=>[c.id,c]));
