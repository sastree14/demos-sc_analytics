// Plain-language explanations of the actual service model mechanics.
export const SERVICE_MODEL_PLAIN_COPY={
  "cost": {
    "es": "El modelo aprende la relación entre las características de un pedido y su coste. Se compara con pedidos reservados para comprobar el error; el rango de coste es orientativo.",
    "ca": "El model aprèn la relació entre característiques d’una comanda i cost. Es compara amb comandes reservades per comprovar l’error; el rang és orientatiu.",
    "en": "The model learns the relationship between job characteristics and cost. Held-out jobs measure prediction error; the estimated range is indicative."
  },
  "delivery": {
    "es": "La probabilidad de retraso se estima a partir de las características del envío. El umbral indica qué riesgos se envían a revisión y permite comparar falsas alarmas y casos omitidos.",
    "ca": "La probabilitat de retard s’estima a partir de característiques de l’enviament. El llindar indica quins riscos es deriven a revisió i permet comparar falses alarmes i casos omesos.",
    "en": "Delay probability is estimated from shipment characteristics. The threshold determines which risks require review and lets you compare false alarms and missed events."
  },
  "churn": {
    "es": "La actividad reciente, la relación con el cliente y las incidencias ayudan a estimar riesgo de baja. Se ajusta el umbral que determina qué cuentas se revisan; una alerta no equivale a una baja segura.",
    "ca": "L’activitat recent, la relació amb el client i les incidències ajuden a estimar el risc de baixa. S’ajusta el llindar que determina quins comptes es revisen; una alerta no equival a una baixa segura.",
    "en": "Recent activity, customer engagement and support issues help estimate churn risk. The threshold determines accounts for review; a flag is not a certain cancellation."
  },
  "multiclass": {
    "es": "Cada registro se asigna a la categoría a la que más se parece. Si las dos categorías más probables están demasiado próximas, se envía a revisión en lugar de asignarlo directamente.",
    "ca": "Cada registre s’assigna a la categoria a la qual més s’assembla. Si les dues categories més probables són massa properes, es deriva a revisió en lloc d’assignar-lo directament.",
    "en": "Each record is assigned to its closest category. If the two best matches are too close, it is routed for review rather than directly assigned."
  },
  "demand": {
    "es": "Se comparan métodos de previsión sobre meses reservados y se proyecta la demanda futura. Los rangos proceden de errores de previsión históricos del ejemplo, no de intervalos calibrados.",
    "ca": "Es comparen mètodes de previsió sobre mesos reservats i es projecta la demanda futura. Els rangs provenen d’errors de previsió històrics de l’exemple, no d’intervals calibrats.",
    "en": "Forecasting methods are compared on held-out months, then future demand is projected. Ranges use example historical forecast errors, not calibrated intervals."
  },
  "revenue": {
    "es": "Las ventas mensuales del ejemplo incluyen tendencia y estacionalidad. Los escenarios permiten ajustar las expectativas de ingresos y comparar el rango previsto antes de fijar presupuesto.",
    "ca": "Les vendes mensuals de l’exemple inclouen tendència i estacionalitat. Els escenaris permeten ajustar expectatives d’ingressos i comparar el rang previst abans de fixar pressupost.",
    "en": "Example monthly sales contain trend and seasonality. Scenarios adjust revenue expectations and compare forecast ranges before budgeting."
  },
  "workforce": {
    "es": "El volumen de actividad previsto se compara con la capacidad disponible. La diferencia indica cuándo podría faltar personal, sin asumir que todos los recursos tienen productividad idéntica en la realidad.",
    "ca": "El volum d’activitat previst es compara amb la capacitat disponible. La diferència indica quan podria faltar personal, sense assumir que tots els recursos tenen productivitat idèntica en la realitat.",
    "en": "Forecast workload is compared with available capacity. The gap indicates when staffing may fall short, without assuming all real staff are equally productive."
  },
  "anomaly": {
    "es": "Cada lectura se contrasta con las anteriores. Una señal que se aleja del comportamiento habitual activa una alerta; aumentar la sensibilidad también puede generar falsos avisos.",
    "ca": "Cada lectura es contrasta amb les anteriors. Un senyal que s’allunya del comportament habitual activa una alerta; augmentar sensibilitat també pot generar falsos avisos.",
    "en": "Each reading is compared with previous observations. Unusual signals trigger alerts; higher sensitivity can also raise false positives."
  },
  "clusters": {
    "es": "Se agrupan observaciones por semejanza. Cambiar el número de grupos o el ruido altera su composición y separación; un grupo estadístico solo es útil si tiene sentido empresarial.",
    "ca": "S’agrupen observacions per semblança. Canviar el nombre de grups o el soroll altera composició i separació; un grup estadístic només és útil si té sentit empresarial.",
    "en": "Observations are grouped by similarity. Changing cluster count or noise alters composition and separation; statistical groups are useful only if business-relevant."
  },
  "recommend": {
    "es": "El orden de opciones combina preferencias anteriores y recientes. Se compara si la opción observada aparece entre las primeras recomendaciones frente a usar solo el historial.",
    "ca": "L’ordre d’opcions combina preferències anteriors i recents. Es compara si l’opció observada apareix entre les primeres recomanacions davant d’utilitzar només l’historial.",
    "en": "Ranking combines historical and recent preferences. Check whether the observed option appears among the top recommendations versus using history alone."
  },
  "deep": {
    "es": "Se entrenan una red neuronal y un modelo lineal sobre los mismos datos simulados. Ambos se evalúan con ejemplos separados para comprobar si la complejidad adicional aporta valor.",
    "ca": "S’entrenen una xarxa neuronal i un model lineal sobre les mateixes dades simulades. Tots dos s’avaluen amb exemples separats per comprovar si la complexitat addicional aporta valor.",
    "en": "A neural network and linear model are trained on the same simulated data. Both are evaluated on separate examples to assess whether extra complexity adds value."
  },
  "vision": {
    "es": "Las imágenes se comparan con ejemplos de categorías conocidas. Los casos con clasificación ambigua se reservan para revisión y se mide el acierto sobre imágenes no utilizadas para entrenar.",
    "ca": "Les imatges es comparen amb exemples de categories conegudes. Els casos de classificació ambigua es reserven per revisió i es mesura l’encert sobre imatges no utilitzades per entrenar.",
    "en": "Images are compared with known category examples. Ambiguous classifications are held for review; accuracy is measured on images not used for training."
  },
  "text": {
    "es": "El contenido de los mensajes permite estimar a qué área pertenecen. El umbral decide cuáles se envían directamente y cuáles mantienen revisión humana.",
    "ca": "El contingut dels missatges permet estimar a quina àrea pertanyen. El llindar decideix quins s’envien directament i quins mantenen revisió humana.",
    "en": "Message content estimates the responsible department. The threshold determines direct routing versus human review."
  },
  "reinforcement": {
    "es": "Un agente aprende cuándo reponer existencias mediante recompensas por ventas y costes por pedidos, stock sobrante y faltas. Su política se compara con una regla fija en los mismos ensayos.",
    "ca": "Un agent aprèn quan reposar estoc mitjançant recompenses per vendes i costos de comandes, estoc sobrant i mancances. La política es compara amb una regla fixa en els mateixos assajos.",
    "en": "An agent learns replenishment decisions from sales rewards and ordering, excess-stock and shortage costs. Its policy is compared with a fixed rule on the same trials."
  },
  "descriptive": {
    "es": "Se generan tiempos de proceso con variabilidad controlada. La mediana y el percentil alto ayudan a decidir si la distribución contiene tiempos extremos que deben investigarse antes de modelizar.",
    "ca": "Es generen temps de procés amb variabilitat controlada. La mediana i el percentil alt ajuden a decidir si hi ha temps extrems que cal investigar abans de modelitzar.",
    "en": "Process times are generated with controlled variation. Median and upper percentiles reveal extreme times to investigate before modelling."
  },
  "exploratory": {
    "es": "Se generan pares de variables con una relación y ruido ajustables. Se mide cuánto explica una relación lineal y si resulta razonable investigar ese factor para un modelo posterior.",
    "ca": "Es generen parells de variables amb relació i soroll ajustables. Es mesura quant explica una relació lineal i si convé investigar el factor per a un model posterior.",
    "en": "Paired variables are generated with adjustable association and noise. The model measures how much a linear relationship explains and whether the factor merits further modelling."
  },
  "inference": {
    "es": "Se generan dos grupos independientes con tiempos medios potencialmente distintos. El intervalo de la diferencia permite valorar si la mejora esperada es distinguible de la variabilidad muestral.",
    "ca": "Es generen dos grups independents amb temps mitjans potencialment diferents. L’interval de la diferència permet valorar si la millora esperada és distingible de la variabilitat mostral.",
    "en": "Two independent groups are generated with potentially different mean times. The interval around their difference assesses whether expected improvement is distinguishable from sampling variation."
  },
  "resource-allocation": {
    "es": "Cada iniciativa requiere dinero y horas y aporta un valor esperado sujeto a riesgo. Se comparan combinaciones factibles, no solo el retorno aislado de cada proyecto.",
    "ca": "Cada iniciativa requereix diners i hores i aporta valor esperat subjecte a risc. Es comparen combinacions factibles, no només el retorn aïllat de cada projecte.",
    "en": "Each initiative requires money and hours and offers risk-adjusted expected value. Feasible combinations are compared, not merely standalone returns."
  },
  "workforce-allocation": {
    "es": "Los equipos tienen capacidades y costes distintos. Se comparan asignaciones que respetan la disponibilidad y el presupuesto mientras se cubre la demanda de trabajo.",
    "ca": "Els equips tenen capacitats i costos diferents. Es comparen assignacions que respecten disponibilitat i pressupost mentre es cobreix la demanda de feina.",
    "en": "Teams have different capacities and costs. Allocations are compared within availability and budget while meeting workload demand."
  },
  "fleet-allocation": {
    "es": "Cada vehículo proporciona capacidad de entrega y genera un coste. Se busca la combinación que cubra pedidos sin superar la flota disponible y el presupuesto.",
    "ca": "Cada vehicle proporciona capacitat de lliurament i genera cost. Es busca la combinació que cobreixi comandes sense superar flota disponible i pressupost.",
    "en": "Each vehicle adds delivery capacity and cost. The model searches allocations that cover orders within fleet availability and budget."
  },
  "production-mix": {
    "es": "Las familias de producto consumen materiales y horas de máquina distintos. Se compara la contribución total de combinaciones que respetan ambas restricciones.",
    "ca": "Les famílies de producte consumeixen materials i hores de màquina diferents. Es compara la contribució total de combinacions que respecten ambdues restriccions.",
    "en": "Product families consume different material quantities and machine hours. Total contribution is compared across feasible mixes."
  },
  "inventory-allocation": {
    "es": "Las compras de distintas referencias compiten por espacio y presupuesto. La asignación debe equilibrar la demanda cubierta con el coste de adquirir existencias.",
    "ca": "Les compres de referències diferents competeixen per espai i pressupost. L’assignació ha d’equilibrar demanda coberta i cost d’adquirir estoc.",
    "en": "Purchases of different items compete for space and budget. Allocation balances demand coverage with inventory acquisition cost."
  },
  "order-lot": {
    "es": "Cada pedido genera un coste de preparación y cada unidad almacenada consume recursos. Los lotes grandes reducen la frecuencia de pedido pero aumentan el stock medio.",
    "ca": "Cada comanda genera cost de preparació i cada unitat emmagatzemada consumeix recursos. Els lots grans redueixen freqüència de comanda però augmenten estoc mitjà.",
    "en": "Each order incurs setup costs and stored units consume resources. Larger batches reduce ordering frequency but increase average stock."
  },
  "supplier-split": {
    "es": "El proveedor rápido tiene mayor tarifa. Se calcula cuánto aumenta el coste de compra y cuánto se evita en carga que excede la capacidad del proveedor habitual.",
    "ca": "El proveïdor ràpid té una tarifa més alta. Es calcula quant augmenta el cost de compra i quant s’evita en càrrega que supera la capacitat del proveïdor habitual.",
    "en": "The faster supplier charges more. The model compares added purchase cost with avoiding orders above the regular supplier’s capacity."
  },
  "dock-slots": {
    "es": "Cada muelle abierto cuesta dinero y tiene capacidad por turno. Las llegadas que exceden esa capacidad generan un coste de espera creciente.",
    "ca": "Cada moll obert costa diners i té capacitat per torn. Les arribades que superen aquesta capacitat generen un cost d’espera creixent.",
    "en": "Each open bay costs money and has shift capacity. Arrivals beyond that capacity generate increasing waiting costs."
  },
  "changeovers": {
    "es": "Los lotes pequeños exigen más cambios de formato. Los grandes reducen preparaciones pero elevan el coste asociado al tamaño del lote.",
    "ca": "Els lots petits exigeixen més canvis de format. Els grans redueixen preparacions però eleven el cost associat a la mida del lot.",
    "en": "Small batches require more changeovers. Large batches reduce setups but raise batch-size-related costs."
  },
  "overtime": {
    "es": "Cada hora extra permite atender más pedidos y tiene un coste. Se compara ese importe con el coste de los pedidos que quedarían pendientes.",
    "ca": "Cada hora extra permet atendre més comandes i té cost. Es compara aquest import amb el cost de les comandes que quedarien pendents.",
    "en": "Each overtime hour serves more orders at a cost. That expense is compared with the cost of orders left outstanding."
  },
  "field-zones": {
    "es": "Abrir más zonas aumenta el coste fijo de organización pero reduce desplazamientos estimados. Se comparan ambas partidas para cada número de zonas.",
    "ca": "Obrir més zones augmenta el cost fix d’organització però redueix desplaçaments estimats. Es comparen ambdues partides per a cada nombre de zones.",
    "en": "More territories increase organisational overhead but reduce estimated travel. Both cost components are compared across territory counts."
  },
  "packing": {
    "es": "El número de cajas depende de su capacidad y del volumen a enviar. Se suman embalaje y coste del espacio desaprovechado para elegir el formato.",
    "ca": "El nombre de caixes depèn de capacitat i volum a enviar. Se sumen embalatge i cost de l’espai desaprofitat per triar format.",
    "en": "Box count depends on box capacity and shipment volume. Packing and unused-space costs are combined to choose a format."
  },
  "pricing": {
    "es": "La respuesta de la demanda al precio es una hipótesis. Las ventas se limitan a la capacidad disponible y su contribución se calcula restando el coste variable por unidad.",
    "ca": "La resposta de demanda al preu és una hipòtesi. Les vendes es limiten a la capacitat disponible i la contribució es calcula restant cost variable per unitat.",
    "en": "Demand response to price is assumed. Sales are limited by capacity and contribution deducts variable cost per unit."
  },
  "investment": {
    "es": "Los beneficios anuales dependen de la adopción y del crecimiento supuesto. Se descuentan costes de operación e inversión inicial para calcular valor actual y plazo de recuperación.",
    "ca": "Els beneficis anuals depenen de l’adopció i creixement suposat. Es descompten costos d’operació i inversió inicial per calcular valor actual i termini de recuperació.",
    "en": "Annual benefits depend on adoption and assumed growth. Operating costs and upfront investment are deducted to calculate present value and payback."
  },
  "recurring": {
    "es": "Cada mes las altas añaden cuentas y las bajas las reducen. Los ingresos recurrentes dependen de las cuentas activas; el coste de captación reduce la contribución.",
    "ca": "Cada mes les altes afegeixen comptes i les baixes els redueixen. Els ingressos recurrents depenen de comptes actius; el cost de captació redueix contribució.",
    "en": "Each month new accounts add customers and churn removes them. Recurring revenue depends on active accounts; acquisition cost reduces contribution."
  },
  "hire-outsource": {
    "es": "Cada empleado adicional cubre un volumen mensual limitado. La carga restante se externaliza a su coste por caso; se comparan distintas contrataciones.",
    "ca": "Cada empleat addicional cobreix un volum mensual limitat. La càrrega restant s’externalitza al seu cost per cas; es comparen diferents contractacions.",
    "en": "Each additional employee covers limited monthly volume. Remaining work is outsourced at its per-case rate; different hiring levels are compared."
  },
  "break-even": {
    "es": "El número de ventas necesarias se obtiene dividiendo los costes fijos por lo que queda de cada venta después del coste variable. Se redondea al alza para cubrir toda la estructura.",
    "ca": "El nombre de vendes necessàries s’obté dividint costos fixos pel que queda de cada venda després del cost variable. S’arrodoneix a l’alça per cobrir tota l’estructura.",
    "en": "Required sales equal fixed costs divided by contribution per sale, rounded up to cover all overhead."
  },
  "payment-terms": {
    "es": "Se multiplica la facturación diaria por los días medios que tarda en cobrarse. Cuanto mayor sea el plazo, más dinero queda pendiente de entrada en caja.",
    "ca": "Es multiplica la facturació diària pels dies mitjans que tarda a cobrar-se. Com més llarg és el termini, més diners queden pendents d’entrar a caixa.",
    "en": "Daily billing is multiplied by average collection days. Longer terms tie up more cash in outstanding receivables."
  },
  "discount": {
    "es": "El descuento reduce la contribución por unidad. Se calcula cuántas unidades habría que vender para mantener la contribución que se obtenía antes de descontar.",
    "ca": "El descompte redueix contribució per unitat. Es calcula quantes unitats caldria vendre per mantenir la contribució anterior al descompte.",
    "en": "Discounting reduces unit contribution. Calculate how many units must be sold to preserve pre-discount contribution."
  },
  "lease-buy": {
    "es": "Comprar exige una inversión inicial y mantenimiento posterior; alquilar genera pagos por mes. Se compara el alquiler evitado con los costes acumulados de la compra.",
    "ca": "Comprar exigeix inversió inicial i manteniment posterior; llogar genera pagaments mensuals. Es compara lloguer evitat amb costos acumulats de compra.",
    "en": "Buying incurs upfront investment and maintenance; leasing incurs monthly payments. Avoided rent is compared with accumulated ownership costs."
  },
  "cash-buffer": {
    "es": "La reserva disponible se divide por la salida mensual neta de caja. Si aumenta el gasto, se reduce el número de meses que la empresa podría sostenerlo.",
    "ca": "La reserva disponible es divideix per la sortida mensual neta de caixa. Si augmenta despesa, es redueix el nombre de mesos que l’empresa podria sostenir-la.",
    "en": "Available cash is divided by net monthly outflow. Higher spending reduces the months the company could sustain it."
  },
  "channel-mix": {
    "es": "Cada canal tiene una contribución distinta por venta. Se cambia la proporción de ventas directas y se descuenta su coste comercial incremental.",
    "ca": "Cada canal té contribució distinta per venda. Es canvia la proporció de vendes directes i es descompta el cost comercial incremental.",
    "en": "Channels have different contribution per sale. Direct-sales share is changed and its incremental commercial cost is deducted."
  },
  "ramp-up": {
    "es": "Durante la formación una incorporación tiene menor ritmo productivo. Se calcula la capacidad del trimestre combinando semanas de formación y semanas de rendimiento habitual.",
    "ca": "Durant la formació una incorporació té menor ritme productiu. Es calcula capacitat trimestral combinant setmanes de formació i de rendiment habitual.",
    "en": "New hires have lower productivity during training. Quarterly capacity combines training weeks and regular-productivity weeks."
  },
  "warranty": {
    "es": "Se multiplica el número de unidades vendidas por la frecuencia prevista de reclamación y el coste medio de reparación. El resultado orienta una provisión, no garantiza el gasto real.",
    "ca": "Es multiplica el nombre d’unitats venudes per freqüència prevista de reclamació i cost mitjà de reparació. El resultat orienta una provisió, no garanteix despesa real.",
    "en": "Units sold are multiplied by expected claim frequency and average repair cost. The result informs a provision, not guaranteed expenditure."
  },
  "stock-risk": {
    "es": "Cada simulación genera una demanda distinta durante el plazo de suministro. Se compara con las existencias y se calcula la falta, el stock restante y el coste asociado.",
    "ca": "Cada simulació genera demanda distinta durant el termini de subministrament. Es compara amb existències i es calcula manca, estoc restant i cost associat.",
    "en": "Each simulation generates different demand over the lead time. It is compared with stock to calculate shortages, remaining inventory and costs."
  },
  "queue-risk": {
    "es": "En cada turno las tareas llegan en momentos diferentes y tardan tiempos variables. Se atienden cuando queda libre un agente; así se estima la distribución de esperas.",
    "ca": "A cada torn les tasques arriben en moments diferents i duren temps variables. S’atenen quan queda lliure un agent; així s’estima distribució d’esperes.",
    "en": "Tasks arrive at different times and have variable handling durations. They are assigned when an agent becomes free, producing a waiting-time distribution."
  },
  "delivery-risk": {
    "es": "Las duraciones de las actividades del proyecto cambian entre simulaciones. Al sumar las etapas se obtiene una distribución de plazo y coste que puede compararse con el compromiso.",
    "ca": "Les durades de les activitats canvien entre simulacions. En sumar etapes s’obté distribució de termini i cost que es pot comparar amb el compromís.",
    "en": "Project activity durations vary across trials. Their sum produces a deadline and cost distribution to compare against the commitment."
  },
  "business-stress": {
    "es": "Se combinan aumentos de demanda y ausencias de personal en semanas simuladas. El déficit de capacidad genera una exposición económica según el coste unitario supuesto.",
    "ca": "Es combinen augments de demanda i absències de personal en setmanes simulades. El dèficit de capacitat genera exposició econòmica segons cost unitari suposat.",
    "en": "Demand increases and staff absences are combined in simulated weeks. Capacity shortfalls create financial exposure based on assumed unit cost."
  },
  "supplier-delay": {
    "es": "Se simulan retrasos ordinarios y retrasos adicionales. La reserva de días se compara con cada resultado para estimar la frecuencia con la que no sería suficiente.",
    "ca": "Es simulen retards ordinaris i retards addicionals. La reserva de dies es compara amb cada resultat per estimar amb quina freqüència no seria suficient.",
    "en": "Ordinary and additional supplier delays are simulated. The day buffer is compared with each result to estimate how often it falls short."
  },
  "collections-risk": {
    "es": "Varios cobros pueden retrasarse al mismo tiempo y sus importes se acumulan. Se compara la pérdida temporal de liquidez simulada con la reserva disponible.",
    "ca": "Diversos cobraments es poden retardar alhora i els imports s’acumulen. Es compara la pèrdua temporal de liquiditat simulada amb la reserva disponible.",
    "en": "Several collections may be delayed together and their amounts accumulate. Simulated temporary liquidity shortfalls are compared with cash reserves."
  },
  "absence-risk": {
    "es": "Cada ensayo representa un turno con un número variable de ausencias. Se compara cuántas personas faltan con las sustituciones que se pueden cubrir.",
    "ca": "Cada assaig representa un torn amb nombre variable d’absències. Es compara quantes persones falten amb substitucions que es poden cobrir.",
    "en": "Each trial represents a shift with varying staff absences. Missing staff are compared with available replacements."
  },
  "repair-risk": {
    "es": "Las averías pueden ocurrir simultáneamente y cada una exige diferentes horas de reparación. Se compara la carga total simulada con las horas reservadas.",
    "ca": "Les avaries poden ocórrer simultàniament i cadascuna exigeix hores de reparació diferents. Es compara càrrega total simulada amb hores reservades.",
    "en": "Breakdowns may coincide and require different repair hours. Simulated total workload is compared with reserved hours."
  },
  "returns-risk": {
    "es": "El número de unidades devueltas varía entre semanas simuladas. Se compara con la capacidad de recepción para estimar exceso de devoluciones no cubiertas.",
    "ca": "El nombre d’unitats retornades varia entre setmanes simulades. Es compara amb capacitat de recepció per estimar excés de devolucions no cobertes.",
    "en": "Returned units vary across simulated weeks. They are compared with receiving capacity to estimate uncovered returns."
  },
  "outage-risk": {
    "es": "Cada interrupción tiene una duración simulada distinta. Se mide en qué proporción de ensayos supera el tiempo de respaldo disponible.",
    "ca": "Cada interrupció té una durada simulada distinta. Es mesura en quina proporció d’assajos supera el temps de suport disponible.",
    "en": "Each outage has a different simulated duration. Measure the share of trials that exceed available backup time."
  },
  "fx-risk": {
    "es": "Las variaciones adversas de divisa generan sobrecostes hipotéticos en la compra. Se compara esa exposición con el margen de tesorería reservado.",
    "ca": "Les variacions adverses de divisa generen sobrecostos hipotètics en la compra. Es compara exposició amb marge de tresoreria reservat.",
    "en": "Adverse currency changes generate hypothetical purchase surcharges. Exposure is compared with the reserved cash buffer."
  },
  "event-risk": {
    "es": "Se simulan aumentos de asistencia sobre la capacidad de referencia. Se compara el exceso de personas con las plazas adicionales previstas, sin sustituir el aforo permitido.",
    "ca": "Es simulen augments d’assistència sobre capacitat de referència. Es compara excés de persones amb places addicionals previstes, sense substituir aforament permès.",
    "en": "Attendance increases above reference capacity are simulated. Excess people are compared with planned additional places, not a substitute for permitted capacity."
  },
  "sales-bi": {
    "es": "Se agregan registros mensuales de ventas aplicando el filtro de región. Abonos, costes y objetivos se calculan sobre la misma base para que las comparaciones sean coherentes.",
    "ca": "S’agreguen registres mensuals de vendes aplicant el filtre de regió. Abonaments, costos i objectius es calculen sobre la mateixa base per garantir comparacions coherents.",
    "en": "Monthly sales records are aggregated by region filter. Credits, costs and targets use the same selected records for consistent comparisons."
  },
  "logistics-bi": {
    "es": "Cada envío tiene transportista, región, fecha, puntualidad y coste. Los indicadores se agregan sobre los mismos envíos seleccionados, evitando mezclar periodos o poblaciones.",
    "ca": "Cada enviament té transportista, regió, data, puntualitat i cost. Els indicadors s’agreguen sobre els mateixos enviaments seleccionats, evitant barrejar períodes o poblacions.",
    "en": "Each shipment has carrier, region, date, timeliness and cost. KPIs aggregate the same filtered shipments, avoiding mismatched periods or populations."
  },
  "profitability-bi": {
    "es": "Cada producto tiene cantidad, precio, coste y canal. Tras filtrar los registros se aplican descuentos, inflación y gastos compartidos para estimar contribución por grupo.",
    "ca": "Cada producte té quantitat, preu, cost i canal. Després de filtrar registres s’apliquen descomptes, inflació i despeses compartides per estimar contribució per grup.",
    "en": "Product records have quantity, price, cost and channel. After filtering, discounts, inflation and shared overhead are applied to estimate group contribution."
  },
  "executive-bi": {
    "es": "Los indicadores financieros y de servicio comparten el mismo ámbito de región y periodo. Cambiar objetivos o costes permite ver desviaciones sin alterar los registros observados.",
    "ca": "Els indicadors financers i de servei comparteixen el mateix àmbit de regió i període. Canviar objectius o costos permet veure desviacions sense alterar registres observats.",
    "en": "Finance and service KPIs share the same region and period scope. Changing targets or costs reveals variances without altering observed records."
  },
  "bi-reporting/descriptive": {
    "es": "El cuadro de mando resume tiempos observados en una muestra. Compara media, mediana, dispersión y percentiles para establecer una referencia de seguimiento que no oculte las esperas largas.",
    "ca": "El quadre de comandament resumeix temps observats en una mostra. Compara mitjana, mediana, dispersió i percentils per establir una referència de seguiment que no oculti esperes llargues.",
    "en": "The dashboard summarises observed sample times. Compare mean, median, spread and percentiles to establish monitoring benchmarks that do not hide long waits."
  },
  "bi-reporting/exploratory": {
    "es": "El informe muestra pares de variables y su asociación. Cambiar la intensidad de la relación y el ruido permite comprobar si una visualización sugiere un patrón que dirección deba investigar.",
    "ca": "L’informe mostra parells de variables i la seva associació. Canviar intensitat de relació i soroll permet comprovar si una visualització suggereix un patró que direcció hagi d’investigar.",
    "en": "The report shows paired variables and their association. Changing strength and noise demonstrates when a visualization suggests a pattern management should investigate."
  },
  "bi-reporting/inference": {
    "es": "Se comparan tiempos medios de dos alternativas y su incertidumbre en el informe. El intervalo indica si los resultados permiten sostener una diferencia o si conviene seguir recogiendo evidencia.",
    "ca": "Es comparen temps mitjans de dues alternatives i incertesa a l’informe. L’interval indica si els resultats permeten sostenir una diferència o convé continuar recollint evidència.",
    "en": "The report compares mean times for two alternatives and uncertainty. The interval indicates whether the observed difference is supported or more evidence is needed."
  },
  "funnel-bi": {
    "es": "Se conserva una serie de conversiones mensuales. Cambiar el objetivo y la ventana modifica qué meses se consideran fuera de objetivo, no los datos de ventas.",
    "ca": "Es conserva una sèrie de conversions mensuals. Canviar objectiu i finestra modifica quins mesos es consideren fora d’objectiu, no les dades de vendes.",
    "en": "The monthly conversion series stays unchanged. Adjusting target and window changes which months fall short, not sales data."
  },
  "cash-bi": {
    "es": "Se conserva la serie de días medios de cobro. El objetivo indica cuántos días se consideran aceptables y la ventana decide qué meses entran en la comparación.",
    "ca": "Es conserva la sèrie de dies mitjans de cobrament. L’objectiu indica quants dies es consideren acceptables i la finestra decideix quins mesos entren a comparació.",
    "en": "The collection-days series remains unchanged. The target sets acceptable days and the window determines which months are compared."
  },
  "quality-bi": {
    "es": "Cada mes tiene un porcentaje de registros completos. Se cuenta cuántos meses quedan por debajo del objetivo, sin confundir el objetivo con una mejora efectiva de datos.",
    "ca": "Cada mes té un percentatge de registres complets. Es compta quants mesos queden per sota de l’objectiu, sense confondre objectiu amb millora efectiva de dades.",
    "en": "Each month has a complete-record percentage. Count months below target without treating a target change as an actual quality improvement."
  },
  "capacity-bi": {
    "es": "Las observaciones mensuales muestran el porcentaje utilizado de capacidad. Cambiar el límite permite identificar más o menos periodos saturados sin cambiar la utilización observada.",
    "ca": "Les observacions mensuals mostren percentatge utilitzat de capacitat. Canviar el límit permet identificar més o menys períodes saturats sense canviar utilització observada.",
    "en": "Monthly observations show capacity utilisation. Adjusting the limit identifies more or fewer saturated periods without changing observed utilisation."
  },
  "waste-bi": {
    "es": "La merma se mide en kilos por tonelada. Se comparan meses dentro de una ventana y se cuentan los que superan el límite fijado.",
    "ca": "La minva es mesura en quilos per tona. Es comparen mesos dins una finestra i es compten els que superen el límit fixat.",
    "en": "Waste is measured in kilograms per tonne. Compare months in a selected window and count those above the limit."
  },
  "invoice-flow": {
    "es": "Cada factura tiene importe, pedido asociado y posibles excepciones. Solo las que cumplen todas las reglas pueden pasar por aprobación automática; las demás conservan revisión.",
    "ca": "Cada factura té import, comanda associada i possibles excepcions. Només les que compleixen totes les regles poden passar per aprovació automàtica; la resta conserva revisió.",
    "en": "Each invoice has an amount, purchase order and exception flags. Only invoices satisfying all rules qualify for automatic routing; the rest retain review."
  },
  "order-exceptions": {
    "es": "Cada pedido incluye retraso, existencias, cantidad y comprobación de crédito. Las reglas asignan una vía de gestión única, sin ejecutar operaciones en sistemas reales.",
    "ca": "Cada comanda inclou retard, existències, quantitat i comprovació de crèdit. Les regles assignen una via de gestió única, sense executar operacions en sistemes reals.",
    "en": "Each order contains delay, inventory, quantity and credit-check information. Rules assign exactly one handling route without executing live operations."
  },
  "service-routing": {
    "es": "Cada solicitud tiene una puntuación y puede contener información sensible. El umbral separa las asignaciones directas de las que requieren apoyo o revisión humana.",
    "ca": "Cada sol·licitud té una puntuació i pot contenir informació sensible. El llindar separa assignacions directes de les que requereixen suport o revisió humana.",
    "en": "Each request has a score and may contain sensitive information. The threshold separates direct routing from assisted or human-reviewed cases."
  },
  "agent-workflow": {
    "es": "Se simulan solicitudes con puntuación, importe, categoría y condiciones de privacidad. Las reglas determinan qué puede prepararse automáticamente y qué debe escalarse; no se ejecuta un agente externo.",
    "ca": "Es simulen sol·licituds amb puntuació, import, categoria i condicions de privacitat. Les regles determinen què es pot preparar automàticament i què cal escalar; no s’executa un agent extern.",
    "en": "Requests have simulated scores, amounts, categories and privacy flags. Rules determine what can be prepared automatically and what requires escalation; no external agent runs."
  },
  "ocr-review": {
    "es": "Los documentos con datos ausentes se separan. Los restantes se clasifican según si la puntuación de confianza alcanza el mínimo elegido; la revisión visual se valora por tiempo.",
    "ca": "Els documents amb dades absents se separen. La resta es classifica segons si la puntuació de confiança arriba al mínim triat; la revisió visual es valora per temps.",
    "en": "Documents with missing fields are separated. The rest are classified by whether confidence reaches the chosen minimum; visual review is valued by time."
  },
  "sync-retry": {
    "es": "Cada envío necesita un número de intentos. Si supera los permitidos, pasa a escalado; los duplicados se separan para evitar procesarlos como nuevos.",
    "ca": "Cada enviament necessita un nombre d’intents. Si supera els permesos, passa a escalat; els duplicats se separen per evitar processar-los com a nous.",
    "en": "Each transfer requires a number of attempts. Exceeding allowed retries triggers escalation; duplicates are handled separately."
  },
  "match-bank": {
    "es": "Los movimientos sin referencia necesitan otro tratamiento. Los restantes se comparan con la tolerancia de diferencia de importe antes de considerarlos conciliables.",
    "ca": "Els moviments sense referència necessiten un altre tractament. La resta es compara amb tolerància de diferència d’import abans de considerar-los conciliables.",
    "en": "Transactions without references require separate handling. Others are compared with the amount-difference tolerance before being deemed matchable."
  },
  "dedupe": {
    "es": "La similitud superior al umbral envía una coincidencia a comparación manual; no fusiona fichas automáticamente. Los registros incompletos se separan.",
    "ca": "La similitud superior al llindar envia una coincidència a comparació manual; no fusiona fitxes automàticament. Els registres incomplets se separen.",
    "en": "Similarity above the threshold routes matches for manual comparison, not automatic merging. Incomplete records are separated."
  },
  "aging-alert": {
    "es": "Los expedientes ya vencidos se separan de los próximos a vencer. Cambiar la antelación modifica cuántos avisos se preparan antes de llegar al vencimiento.",
    "ca": "Els expedients ja vençuts se separen dels pròxims a vèncer. Canviar antelació modifica quants avisos es preparen abans del venciment.",
    "en": "Overdue records are separated from upcoming due dates. Changing lead time determines how many alerts are prepared before expiry."
  },
  "mail-routing": {
    "es": "Los mensajes sin contexto suficiente quedan aparte. Los restantes se envían directamente solo si alcanzan el umbral de confianza; los ambiguos requieren validar el destino.",
    "ca": "Els missatges sense context suficient queden a part. La resta s’envia directament només si arriba al llindar de confiança; els ambigus requereixen validar destinació.",
    "en": "Messages without enough context are separated. Others are routed directly only if confidence meets the threshold; ambiguous messages require destination validation."
  },
  "approval-gate": {
    "es": "Cada operación tiene un importe y documentación. Las que superan el límite delegado se envían a aprobación humana y las que carecen de soporte se separan.",
    "ca": "Cada operació té import i documentació. Les que superen el límit delegat s’envien a aprovació humana i les que no tenen suport se separen.",
    "en": "Each transaction has an amount and supporting documentation. Those exceeding delegated limits require human approval; missing evidence is handled separately."
  },
  "batch-rpa": {
    "es": "Cada trámite necesita un número de pasos. Los que superan el máximo previsto se envían a gestión manual y los que carecen de datos quedan bloqueados.",
    "ca": "Cada tràmit necessita un nombre de passos. Els que superen el màxim previst s’envien a gestió manual i els que no tenen dades queden bloquejats.",
    "en": "Each transaction requires a number of steps. Those exceeding the allowed maximum go to manual processing; incomplete records are blocked."
  },
  "sales-crm": {
    "es": "Cada oportunidad tiene fase, valor y antigüedad de actividad. El valor ponderado aplica probabilidades de cierre supuestas a oportunidades abiertas, separándolas de ventas ya ganadas.",
    "ca": "Cada oportunitat té fase, valor i antiguitat d’activitat. El valor ponderat aplica probabilitats de tancament suposades a oportunitats obertes, separant-les de vendes guanyades.",
    "en": "Each opportunity has a stage, value and activity age. Weighted pipeline applies assumed close probabilities to open deals, separately from won sales."
  },
  "purchase-approvals": {
    "es": "Cada solicitud tiene importe, departamento y controles de cumplimiento supuestos. Las reglas separan aprobables, escaladas y excepciones; el presupuesto se muestra por separado.",
    "ca": "Cada sol·licitud té import, departament i controls de compliment suposats. Les regles separen aprovables, escalades i excepcions; el pressupost es mostra a part.",
    "en": "Each request has amount, department and assumed compliance checks. Rules separate approvable, escalated and exceptional cases; budget is shown separately."
  },
  "service-workspace": {
    "es": "Cada incidencia tiene prioridad, antigüedad y plazo de resolución supuesto. Se estima cuáles podrían incumplir el plazo y se contrasta el volumen con la capacidad del equipo.",
    "ca": "Cada incidència té prioritat, antiguitat i termini de resolució suposat. S’estima quines podrien incomplir termini i es contrasta volum amb capacitat de l’equip.",
    "en": "Each ticket has priority, age and assumed resolution time. Potential deadline breaches are estimated and compared with team capacity."
  },
  "fleet-assets": {
    "es": "Cada vehículo tiene antigüedad y costes estimados de reparación y parada. Se valora sustituirlo si supera la antigüedad elegida y la diferencia económica justifica revisar la decisión.",
    "ca": "Cada vehicle té antiguitat i costos estimats de reparació i aturada. Es valora substituir-lo si supera antiguitat triada i diferència econòmica justifica revisar decisió.",
    "en": "Each vehicle has age and estimated repair and downtime costs. Replacement is considered when age and the selected cost gap justify review."
  },
  "lead-priority": {
    "es": "Los contactos con ficha completa se separan según su puntuación. El umbral determina quién pasa a la cola prioritaria, mientras las fichas incompletas requieren atención aparte.",
    "ca": "Els contactes amb fitxa completa se separen segons puntuació. El llindar determina qui passa a cua prioritària, mentre les fitxes incompletes requereixen atenció a part.",
    "en": "Complete lead records are split by score. The threshold determines priority follow-up; incomplete records require separate attention."
  },
  "renewals": {
    "es": "Cada contrato tiene días restantes hasta renovar. La ventana elegida define a quién contactar; las renovaciones que vencen hoy se muestran por separado.",
    "ca": "Cada contracte té dies restants fins a renovar. La finestra triada defineix a qui contactar; les renovacions que vencen avui es mostren a part.",
    "en": "Each contract has days remaining until renewal. The selected window determines whom to contact; renewals due today are shown separately."
  },
  "stale-quotes": {
    "es": "Se compara la antigüedad de cada presupuesto con el máximo de inactividad. Los que lo superan necesitan una próxima acción; las peticiones repetidas se revisan aparte.",
    "ca": "Es compara antiguitat de cada pressupost amb màxim d’inactivitat. Els que el superen necessiten pròxima acció; peticions repetides es revisen a part.",
    "en": "Quotation inactivity is compared with the maximum allowed. Older quotes need a next action; duplicate requests are reviewed separately."
  },
  "expenses": {
    "es": "Los gastos sin justificante se separan. Los demás se comparan con el límite delegado para determinar cuáles necesitan aprobación del responsable.",
    "ca": "Les despeses sense justificant se separen. La resta es compara amb límit delegat per determinar quines necessiten aprovació del responsable.",
    "en": "Expenses without evidence are separated. Others are compared with delegated limits to determine which require approval."
  },
  "vendor-onboarding": {
    "es": "Cada alta tiene un número de controles completados. Las fichas sin documentación se separan y las restantes se comparan con los controles requeridos.",
    "ca": "Cada alta té un nombre de controls completats. Les fitxes sense documentació se separen i la resta es compara amb controls requerits.",
    "en": "Each onboarding record has completed checks. Records missing documentation are separated and others compared with required checks."
  },
  "ticket-sla": {
    "es": "Se compara la antigüedad de la incidencia con el plazo acordado. Los casos que lo alcanzan o superan se escalan; los que carecen de responsable se gestionan aparte.",
    "ca": "Es compara antiguitat de la incidència amb termini acordat. Els casos que l’assoleixen o superen s’escalen; els que no tenen responsable es gestionen a part.",
    "en": "Ticket age is compared with the agreed deadline. Cases reaching or exceeding it are escalated; unassigned cases are handled separately."
  },
  "asset-check": {
    "es": "Cada activo tiene días desde su última revisión. Los que alcanzan el intervalo elegido pasan a inspección, mientras los que carecen de historial requieren recuperar información.",
    "ca": "Cada actiu té dies des de l’última revisió. Els que assoleixen interval triat passen a inspecció, mentre els que no tenen historial requereixen recuperar informació.",
    "en": "Each asset has days since last inspection. Those reaching the chosen interval require inspection; missing history needs investigation."
  },
  "stock-transfer": {
    "es": "Las solicitudes repetidas se separan. Las demás se comparan con el cupo para decidir cuáles pueden prepararse y cuáles necesitan validación antes del traslado.",
    "ca": "Les sol·licituds repetides se separen. La resta es compara amb quota per decidir quines es poden preparar i quines necessiten validació abans del trasllat.",
    "en": "Duplicate requests are separated. Others are compared with the quota to determine which can be prepared and which require validation before transfer."
  }
};
