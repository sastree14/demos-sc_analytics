// Plain-language, model-specific explanations based on the existing model contracts and assumptions.
export const COMMERCIAL_MODEL_COPY={
  "routeMargin": {
    "es": "De cada servicio se restan los costes de todos los kilómetros recorridos, incluidos los vacíos, y del tiempo de espera. Así puedes saber cuánto queda realmente de la facturación.",
    "ca": "De cada servei es resten els costos de tots els quilòmetres recorreguts, inclosos els buits, i del temps d’espera. Així pots saber què queda realment de la facturació.",
    "en": "Subtract the cost of all kilometres, including empty mileage, and waiting time from service revenue to see the contribution left."
  },
  "backhaul": {
    "es": "El vehículo debe regresar aunque vaya vacío. El modelo añade los ingresos de los retornos con carga y resta únicamente los costes adicionales de prepararlos.",
    "ca": "El vehicle ha de tornar encara que vagi buit. El model afegeix els ingressos dels retorns amb càrrega i resta només els costos addicionals de preparar-los.",
    "en": "The vehicle must return even when empty. The model adds revenue from loaded backhauls and deducts only their additional handling costs."
  },
  "incident": {
    "es": "Las averías reducen los vehículos disponibles justo cuando hay entregas comprometidas. Compara el coste de recuperar entregas con proveedores externos frente al de dejarlas pendientes.",
    "ca": "Les avaries redueixen els vehicles disponibles just quan hi ha lliuraments compromesos. Compara el cost de recuperar lliuraments amb proveïdors externs amb el de deixar-los pendents.",
    "en": "Breakdowns reduce available vehicles while deliveries remain committed. Compare the cost of recovering deliveries through external providers against leaving them unserved."
  },
  "forecast": {
    "es": "Se proyecta la demanda futura con una tendencia y variaciones periódicas supuestas. Si la parte alta del rango supera la capacidad, conviene valorar recursos de reserva.",
    "ca": "Es projecta la demanda futura amb una tendència i variacions periòdiques suposades. Si la part alta del rang supera la capacitat, convé valorar recursos de reserva.",
    "en": "Demand is projected from assumed trends and recurring patterns. If the upper range exceeds capacity, consider backup resources."
  },
  "subcontract": {
    "es": "La flota propia y los proveedores tienen capacidad y costes distintos. Se comparan repartos de entregas que respetan la capacidad y el nivel de servicio exigido.",
    "ca": "La flota pròpia i els proveïdors tenen capacitats i costos diferents. Es comparen repartiments de lliuraments que respecten la capacitat i el nivell de servei exigit.",
    "en": "In-house and external fleets have different capacities and costs. The model compares delivery allocations that respect capacity and the required service level."
  },
  "fleet": {
    "es": "Se distribuyen recursos enteros entre tres zonas. El coste total incluye los vehículos utilizados y la penalización supuesta por las entregas que no se pueden cubrir.",
    "ca": "Es distribueixen recursos enters entre tres zones. El cost total inclou els vehicles utilitzats i la penalització suposada pels lliuraments que no es poden cobrir.",
    "en": "Whole vehicles are allocated across three zones. Total cost combines operating vehicles with the assumed impact of unserved deliveries."
  },
  "inventory": {
    "es": "La demanda es incierta. Comprar demasiado genera existencias sobrantes y comprar demasiado poco provoca faltas; el modelo compara el coste esperado de ambas situaciones.",
    "ca": "La demanda és incerta. Comprar massa genera estoc sobrant i comprar massa poc provoca mancances; el model compara el cost esperat d’ambdues situacions.",
    "en": "Demand is uncertain. Buying too much creates excess stock, while buying too little creates shortages; the model compares expected costs of both."
  },
  "transfer": {
    "es": "Se prueban cantidades de traslado entre dos almacenes. Solo son válidos los movimientos que caben en el stock disponible; se suman los costes de traslado, exceso y falta de producto.",
    "ca": "Es proven quantitats de trasllat entre dos magatzems. Només són vàlids els moviments que caben en l’estoc disponible; se sumen costos de trasllat, excés i manca de producte.",
    "en": "The model tests transfer quantities between two warehouses within available stock, adding transfer, excess-stock and shortage costs."
  },
  "supplierRisk": {
    "es": "Se consideran dos plazos de entrega del proveedor, normal y retrasado. La demanda durante esos plazos determina las unidades que podrían faltar y su coste esperado.",
    "ca": "Es consideren dos terminis de lliurament del proveïdor, normal i retardat. La demanda durant aquests terminis determina les unitats que podrien faltar i el cost esperat.",
    "en": "The model considers normal and delayed supplier lead times. Demand during each determines potential shortages and their expected cost."
  },
  "purchaseLots": {
    "es": "Los proveedores obligan a comprar por múltiplos de un lote mínimo. Se comparan pedidos posibles dentro del presupuesto y el espacio disponible, incluyendo el coste de faltas y sobrantes.",
    "ca": "Els proveïdors obliguen a comprar per múltiples d’un lot mínim. Es comparen comandes possibles dins pressupost i espai disponible, incloent costos de mancances i sobrants.",
    "en": "Suppliers require purchases in minimum-lot multiples. Feasible orders are compared within budget and space limits, including shortage and excess costs."
  },
  "customerMargin": {
    "es": "La facturación de un cliente no es su margen. Se descuentan producto, preparación, distribución y la gestión de devoluciones esperadas.",
    "ca": "La facturació d’un client no és el seu marge. Es descompten producte, preparació, distribució i gestió de devolucions esperades.",
    "en": "Customer revenue is not the same as margin. Product, handling, distribution and expected return-management costs are deducted."
  },
  "assortment": {
    "es": "Mantener referencias que apenas se venden consume capital y espacio. Se compara conservar el stock a su precio habitual con liquidarlo y asumir la rebaja.",
    "ca": "Mantenir referències que gairebé no es venen consumeix capital i espai. Es compara conservar l’estoc al preu habitual amb liquidar-lo i assumir la rebaixa.",
    "en": "Slow-moving items tie up capital and space. The model compares keeping stock at regular prices against clearing it at a discount."
  },
  "mfSequence": {
    "es": "Las órdenes de fabricación tienen duraciones, familias y fechas de entrega. Cambiar su orden puede ahorrar preparaciones o reducir retrasos, pero no siempre ambas cosas a la vez.",
    "ca": "Les ordres de fabricació tenen durades, famílies i dates de lliurament. Canviar-ne l’ordre pot estalviar preparacions o reduir retards, però no sempre totes dues coses alhora.",
    "en": "Production orders have durations, families and due dates. Changing their sequence can reduce setup work or delays, but not always both at once."
  },
  "mfCapacity": {
    "es": "Las máquinas, los operarios y los turnos determinan la capacidad nominal. Se aplica una eficiencia supuesta para estimar la producción real y valorar si compensa añadir horas extra.",
    "ca": "Les màquines, els operaris i els torns determinen la capacitat nominal. S’aplica una eficiència suposada per estimar la producció real i valorar si compensen les hores extra.",
    "en": "Machines, staff and shifts determine nominal capacity. Assumed efficiency converts it into expected output and helps assess overtime."
  },
  "mfMaintenance": {
    "es": "Cada equipo puede fallar y detener producción. El modelo compara las pérdidas esperadas por esas paradas con el coste de las intervenciones preventivas dentro del presupuesto.",
    "ca": "Cada equip pot fallar i aturar producció. El model compara les pèrdues esperades per aquestes aturades amb el cost de les intervencions preventives dins pressupost.",
    "en": "Equipment can fail and stop production. The model compares expected downtime losses against preventive intervention costs within budget."
  },
  "mfQuality": {
    "es": "La producción puede generar defectos, algunos no detectados y otros señalados incorrectamente. Se suman los costes de defectos, inspección e intervención para comparar alternativas.",
    "ca": "La producció pot generar defectes, alguns no detectats i altres assenyalats incorrectament. Se sumen costos de defectes, inspecció i intervenció per comparar alternatives.",
    "en": "Production can generate defects, some missed and some flagged incorrectly. Defect, inspection and intervention costs are combined to compare alternatives."
  },
  "mfMaterials": {
    "es": "Cada familia consume distintas cantidades de materias primas y horas de producción. Se busca la combinación de lotes que aporta más contribución sin superar las restricciones.",
    "ca": "Cada família consumeix quantitats diferents de matèries primeres i hores de producció. Es busca la combinació de lots amb més contribució sense superar restriccions.",
    "en": "Product families consume different material quantities and machine hours. The model finds the batch mix with greatest contribution within constraints."
  },
  "mfEnergy": {
    "es": "Una parte de la producción puede desplazarse a horas de electricidad más barata. El modelo compara la diferencia de tarifa con el coste adicional de reprogramar el trabajo.",
    "ca": "Una part de la producció es pot desplaçar a hores d’electricitat més barata. El model compara la diferència de tarifa amb el cost addicional de reprogramar la feina.",
    "en": "Some production can move to cheaper electricity periods. The model compares tariff savings with the extra cost of rescheduling work."
  },
  "fbDemand": {
    "es": "La previsión semanal combina tendencia, variaciones diarias y el efecto supuesto de una promoción. La demanda que supera la capacidad disponible queda sin atender.",
    "ca": "La previsió setmanal combina tendència, variacions diàries i l’efecte suposat d’una promoció. La demanda que supera la capacitat disponible queda sense atendre.",
    "en": "Weekly demand combines trend, daily variation and assumed promotion uplift. Demand above available capacity remains unserved."
  },
  "fbExpiry": {
    "es": "Los lotes tienen fechas de caducidad distintas. Se compara vender primero los que caducan antes con despachar por orden de llegada para comprobar qué cantidad termina descartándose.",
    "ca": "Els lots tenen dates de caducitat diferents. Es compara vendre primer els que caduquen abans amb expedir per ordre d’arribada per comprovar quina quantitat acaba descartant-se.",
    "en": "Batches have different expiry dates. Compare using soonest-expiring stock first against arrival order to see how much ends up discarded."
  },
  "fbBatch": {
    "es": "Producir más lotes reduce algunas faltas, pero puede aumentar preparaciones y producto sobrante. Se comparan tamaños de producción que respetan la capacidad disponible.",
    "ca": "Produir més lots redueix algunes mancances, però pot augmentar preparacions i producte sobrant. Es comparen mides de producció que respecten la capacitat disponible.",
    "en": "More batches can reduce shortages but increase setup work and leftovers. The model compares production quantities within available capacity."
  },
  "fbPromo": {
    "es": "La promoción reduce el precio y puede aumentar la demanda. Se calcula cuánto contribuyen las ventas realmente cubiertas después del coste variable y se compara con el precio habitual.",
    "ca": "La promoció redueix el preu i pot augmentar la demanda. Es calcula quant contribueixen les vendes cobertes després del cost variable i es compara amb el preu habitual.",
    "en": "A promotion lowers price and may increase demand. The contribution from sales actually fulfilled, after variable costs, is compared with regular pricing."
  },
  "fbColdRoute": {
    "es": "Las entregas tienen ventanas horarias y tiempos de descarga. Se comparan recorridos por distancia, retrasos y duración de jornada; no se modeliza la temperatura de la mercancía.",
    "ca": "Els lliuraments tenen finestres horàries i temps de descàrrega. Es comparen recorreguts per distància, retards i durada de jornada; no es modelitza la temperatura de la mercaderia.",
    "en": "Deliveries have time windows and unloading times. Routes are compared by distance, delay and shift duration; cargo temperature is not modelled."
  },
  "fbSupply": {
    "es": "Un retraso de materia prima puede dejar producción sin ingredientes. Se compara una compra urgente más cara con el coste de no poder producir, respetando la disponibilidad del otro material.",
    "ca": "Un retard de matèria primera pot deixar producció sense ingredients. Es compara una compra urgent més cara amb el cost de no poder produir, respectant la disponibilitat de l’altre material.",
    "en": "A material delay can leave production without ingredients. Compare costly urgent purchases with the cost of unmet production, subject to availability of the other material."
  },
  "phBatch": {
    "es": "Se estima qué parte de los lotes quedaría dentro de un rango matemático cuando cambia la desviación o dispersión del proceso. Es un análisis hipotético, no una decisión de liberación.",
    "ca": "S’estima quina part dels lots quedaria dins d’un rang matemàtic quan canvia la desviació o dispersió del procés. És una anàlisi hipotètica, no una decisió d’alliberament.",
    "en": "Estimate the share of batches within a mathematical range as process deviation or spread changes. This is hypothetical analysis, not a release decision."
  },
  "phRelease": {
    "es": "Cada lote necesita horas de revisión y algunos requieren aclaraciones adicionales. Se proyecta cómo evoluciona la cola cuando cambian los revisores disponibles y la duración de cada revisión.",
    "ca": "Cada lot necessita hores de revisió i alguns requereixen aclariments addicionals. Es projecta com evoluciona la cua quan canvien els revisors disponibles i la durada de cada revisió.",
    "en": "Each batch requires review hours and some require additional clarification. The queue is projected as reviewer capacity and review duration change."
  },
  "phCritical": {
    "es": "El stock disponible, el material pendiente y los suministros programados no tienen la misma certeza. Se estima la cantidad que podría faltar bajo supuestos de liberación, caducidad y retrasos.",
    "ca": "L’estoc disponible, el material pendent i els subministraments programats no tenen la mateixa certesa. S’estima la quantitat que podria faltar sota supòsits d’alliberament, caducitat i retards.",
    "en": "Released stock, pending material and scheduled supplies have different certainty. Estimate shortages under assumed release, expiry and delay scenarios."
  },
  "phCampaign": {
    "es": "Cada campaña ocupa equipos durante fabricación, limpieza y espera documental. Se comparan secuencias para reducir retrasos sin eliminar las etapas de control requeridas.",
    "ca": "Cada campanya ocupa equips durant fabricació, neteja i espera documental. Es comparen seqüències per reduir retards sense eliminar les etapes de control requerides.",
    "en": "Each campaign occupies equipment during production, cleaning and document waits. Sequences are compared to reduce delays without removing required controls."
  },
  "phAnomaly": {
    "es": "Las lecturas del proceso se comparan con límites estadísticos supuestos. Una señal fuera de rango requiere investigación humana; no demuestra que el producto sea defectuoso.",
    "ca": "Les lectures del procés es comparen amb límits estadístics suposats. Un senyal fora de rang requereix investigació humana; no demostra que el producte sigui defectuós.",
    "en": "Process readings are compared with assumed statistical limits. An out-of-range signal requires human investigation; it does not prove a defective product."
  },
  "phTrace": {
    "es": "Los registros completos pueden conciliarse mediante reglas. Las diferencias y los datos ausentes se derivan a revisión; se estima el tiempo que requiere cada grupo.",
    "ca": "Els registres complets es poden conciliar mitjançant regles. Les diferències i dades absents es deriven a revisió; s’estima el temps que requereix cada grup.",
    "en": "Complete records can be reconciled using rules. Discrepancies and missing data require review; the model estimates time needed by each group."
  },
  "rsShifts": {
    "es": "Cada franja de servicio tiene una demanda y capacidad distintas. Se compara el coste del personal disponible con el impacto de los pedidos que no se pueden atender.",
    "ca": "Cada franja de servei té demanda i capacitat diferents. Es compara el cost del personal disponible amb l’impacte de les comandes que no es poden atendre.",
    "en": "Each service period has different demand and capacity. Staffing cost is compared with the impact of orders that cannot be served."
  },
  "rsPrep": {
    "es": "Preparar raciones por adelantado evita algunas ventas perdidas, pero también puede generar desperdicio. Se comparan cantidades de preparación dentro de la capacidad de cocina.",
    "ca": "Preparar racions per endavant evita algunes vendes perdudes, però també pot generar malbaratament. Es comparen quantitats de preparació dins la capacitat de cuina.",
    "en": "Preparing portions in advance prevents some lost sales but can generate waste. Preparation quantities are compared within kitchen capacity."
  },
  "rsStoreProfit": {
    "es": "Se calcula la contribución de cada local descontando ingredientes, personal, comisiones y gastos fijos de sus ventas. Facturar más no garantiza que un local sea más rentable.",
    "ca": "Es calcula la contribució de cada local descomptant ingredients, personal, comissions i despeses fixes de les vendes. Facturar més no garanteix que un local sigui més rendible.",
    "en": "Each restaurant’s contribution deducts ingredients, staff, commissions and fixed expenses from sales. Higher revenue does not guarantee higher profitability."
  },
  "rsMenu": {
    "es": "Cambiar el precio de un plato puede alterar sus ventas. Se compara la contribución de varias combinaciones de precio, coste y demanda respetando un volumen mínimo.",
    "ca": "Canviar el preu d’un plat pot alterar-ne les vendes. Es compara la contribució de diverses combinacions de preu, cost i demanda respectant un volum mínim.",
    "en": "Changing dish prices may alter sales. Contribution is compared across price, cost and demand combinations subject to minimum volume."
  },
  "rsDelivery": {
    "es": "Los pedidos de sala y reparto compiten por capacidad de cocina durante el mismo servicio. Se compara la acumulación de pedidos con el coste de reforzar las horas punta.",
    "ca": "Les comandes de sala i repartiment competeixen per capacitat de cuina durant el mateix servei. Es compara l’acumulació de comandes amb el cost de reforçar les hores punta.",
    "en": "Dine-in and delivery orders compete for kitchen capacity during the same service. Backlogs are compared with the cost of reinforcing peak hours."
  },
  "rsPurchasing": {
    "es": "Los ingredientes se compran en cajas con cantidades y precios distintos. Se comparan combinaciones que cubren necesidades dentro del presupuesto, incluyendo descuentos y distribución.",
    "ca": "Els ingredients es compren en caixes amb quantitats i preus diferents. Es comparen combinacions que cobreixen necessitats dins pressupost, incloent descomptes i distribució.",
    "en": "Ingredients are bought in boxes of different quantities and prices. The model compares feasible purchases within budget, including discounts and distribution."
  },
  "htOccupancy": {
    "es": "Las reservas existentes, nuevas reservas, cancelaciones y no presentaciones determinan la ocupación prevista. Las habitaciones vendidas no pueden superar la capacidad del hotel.",
    "ca": "Les reserves existents, noves reserves, cancel·lacions i no presentacions determinen l’ocupació prevista. Les habitacions venudes no poden superar la capacitat de l’hotel.",
    "en": "Existing and new bookings, cancellations and no-shows determine expected occupancy. Room sales cannot exceed hotel capacity."
  },
  "htChannels": {
    "es": "Una reserva directa y una intermediada pueden tener el mismo precio pero distinta contribución. Se descuentan comisiones y costes de atender cada estancia.",
    "ca": "Una reserva directa i una intermediada poden tenir el mateix preu però distinta contribució. Es descompten comissions i costos d’atendre cada estada.",
    "en": "Direct and intermediary bookings may have the same room price but different contribution. Commissions and service costs are deducted."
  },
  "htHousekeeping": {
    "es": "Las habitaciones de salida y las de estancia requieren distintos minutos de limpieza. Se compara el trabajo necesario con las horas disponibles del equipo.",
    "ca": "Les habitacions de sortida i les d’estada requereixen minuts de neteja diferents. Es compara la feina necessària amb les hores disponibles de l’equip.",
    "en": "Checkout and stayover rooms require different cleaning times. Required work is compared with available staff hours."
  },
  "htReception": {
    "es": "Las llegadas se concentran en determinadas horas. El registro digital reduce las llegadas presenciales y más recepcionistas aumentan la capacidad; se estima su efecto sobre la espera.",
    "ca": "Les arribades es concentren en determinades hores. El registre digital redueix les arribades presencials i més recepcionistes augmenten capacitat; s’estima l’efecte sobre l’espera.",
    "en": "Arrivals concentrate at certain times. Digital check-in reduces in-person arrivals, and extra staff increase service capacity; their effect on waiting is estimated."
  },
  "htEnergy": {
    "es": "El hotel tiene un consumo fijo y otro que depende de las habitaciones ocupadas y del clima supuesto. Se compara cómo una mejora de eficiencia altera el consumo y su coste.",
    "ca": "L’hotel té un consum fix i un altre que depèn d’habitacions ocupades i del clima suposat. Es compara com una millora d’eficiència altera consum i cost.",
    "en": "The hotel has fixed consumption plus occupancy- and weather-dependent demand. The model estimates how efficiency improvements change energy use and cost."
  },
  "htGroupBooking": {
    "es": "Aceptar un grupo garantiza una tarifa supuesta para varias habitaciones, pero limita las que se pueden vender individualmente. Se comparan contribuciones considerando cancelaciones.",
    "ca": "Acceptar un grup garanteix una tarifa suposada per a diverses habitacions, però limita les que es poden vendre individualment. Es comparen contribucions considerant cancel·lacions.",
    "en": "A group booking reserves several rooms at an assumed rate but limits individual sales. Contributions are compared allowing for cancellations."
  },
  "rtPromo": {
    "es": "El descuento reduce lo que se gana por unidad. La demanda adicional, el stock y el coste de publicidad determinan si la campaña compensa frente a vender al precio habitual.",
    "ca": "El descompte redueix el que es guanya per unitat. La demanda addicional, l’estoc i el cost publicitari determinen si la campanya compensa davant del preu habitual.",
    "en": "Discounts reduce unit contribution. Extra demand, available stock and advertising cost determine whether the campaign pays off versus regular pricing."
  },
  "rtSizes": {
    "es": "Cada talla tiene una demanda distinta. Se distribuye el stock limitado para reducir el coste de las faltas, teniendo en cuenta las prioridades de cada talla.",
    "ca": "Cada talla té una demanda diferent. Es distribueix l’estoc limitat per reduir el cost de les mancances tenint en compte les prioritats de cada talla.",
    "en": "Each size has different demand. Limited stock is allocated to reduce shortage cost while accounting for size priorities."
  },
  "rtReturns": {
    "es": "Las devoluciones reducen ventas netas y generan costes de gestión; algunos artículos pueden recuperarse. El modelo separa estos efectos en tienda y canal online.",
    "ca": "Les devolucions redueixen vendes netes i generen costos de gestió; alguns articles es poden recuperar. El model separa aquests efectes a botiga i canal en línia.",
    "en": "Returns reduce net sales and incur handling costs; some items can be recovered. The model separates these effects in stores and online."
  },
  "rtOmnichannel": {
    "es": "El stock puede sobrar en una tienda mientras faltan unidades en otra o en el canal online. Se comparan traslados por coste y demanda recuperada.",
    "ca": "L’estoc pot sobrar en una botiga mentre falten unitats en una altra o al canal en línia. Es comparen trasllats per cost i demanda recuperada.",
    "en": "Stock may be excessive in one store while another or online channel runs short. Transfers are compared by cost and demand served."
  },
  "rtAcquisition": {
    "es": "El coste de captar clientes depende de visitas y conversión. Se compara con la contribución de la primera compra y la recompra supuesta.",
    "ca": "El cost de captar clients depèn de visites i conversió. Es compara amb la contribució de la primera compra i la recompra suposada.",
    "en": "Acquisition cost depends on visits and conversion. It is compared with first-purchase contribution and assumed repeat purchases."
  },
  "rtAssortment": {
    "es": "Una referencia lenta ocupa espacio y puede perder valor. Se compara conservarla al precio habitual con aplicar una rebaja para acelerar su salida.",
    "ca": "Una referència lenta ocupa espai i pot perdre valor. Es compara conservar-la al preu habitual amb aplicar una rebaixa per accelerar-ne la sortida.",
    "en": "A slow-moving item occupies space and may lose value. Compare keeping it at regular price against a markdown to clear it faster."
  },
  "clNoShow": {
    "es": "Las citas que quedan vacías por ausencias pueden cubrirse mediante recordatorios y una lista voluntaria. Se estima el número agregado de huecos recuperables, sin decidir prioridades clínicas.",
    "ca": "Les cites buides per absències es poden cobrir mitjançant recordatoris i una llista voluntària. S’estima el nombre agregat de buits recuperables, sense decidir prioritats clíniques.",
    "en": "Missed appointments may be covered by reminders and a voluntary replacement list. The model estimates aggregate recoverable slots without deciding clinical priorities."
  },
  "clWaitlist": {
    "es": "Cada semana llegan solicitudes de cita y hay un número limitado de huecos. Se proyecta la lista de espera según entradas, citas atendidas y cancelaciones, sin clasificar urgencia médica.",
    "ca": "Cada setmana arriben sol·licituds de cita i hi ha places limitades. Es projecta la llista d’espera segons entrades, cites ateses i cancel·lacions, sense classificar urgència mèdica.",
    "en": "Appointment requests arrive weekly and slots are limited. The waiting list is projected from arrivals, appointments served and cancellations without classifying medical urgency."
  },
  "clRooms": {
    "es": "Algunas sesiones necesitan salas con equipamiento específico. Se asigna capacidad general y especializada respetando esa compatibilidad, en lugar de tratar todas las salas como iguales.",
    "ca": "Algunes sessions necessiten sales amb equipament específic. S’assigna capacitat general i especialitzada respectant aquesta compatibilitat, sense tractar totes les sales com iguals.",
    "en": "Some sessions require equipped rooms. General and specialist capacity are allocated according to compatibility rather than treating every room as identical."
  },
  "clAdmin": {
    "es": "La gestión manual requiere tiempo por documento. Se calcula qué parte podría simplificarse mediante reglas verificables y cuánto trabajo de revisión seguiría siendo necesario.",
    "ca": "La gestió manual requereix temps per document. Es calcula quina part es podria simplificar mitjançant regles verificables i quanta revisió continuaria sent necessària.",
    "en": "Manual administration takes time per document. The model estimates the share that verifiable rules could simplify and the review workload that remains."
  },
  "clReception": {
    "es": "La atención administrativa depende del número de llegadas, la duración de cada trámite y los puestos disponibles. El autoservicio opcional puede reducir la carga presencial.",
    "ca": "L’atenció administrativa depèn del nombre d’arribades, la durada de cada tràmit i els llocs disponibles. L’autoservei opcional pot reduir la càrrega presencial.",
    "en": "Administrative waiting depends on arrivals, handling time and available desks. Optional self-service can reduce in-person workload."
  },
  "clUnitCost": {
    "es": "La contribución por servicio atendido se calcula restando costes variables, horas de personal y gastos fijos. Es una evaluación económica agregada, no clínica.",
    "ca": "La contribució per servei atès es calcula restant costos variables, hores de personal i despeses fixes. És una avaluació econòmica agregada, no clínica.",
    "en": "Contribution per completed service deducts variable costs, staff hours and fixed expenses. This is an aggregate economic assessment, not a clinical one."
  },
  "coTimeline": {
    "es": "Cada tarea de obra tiene duración y dependencias. Se buscan combinaciones de aceleración que adelanten la fecha final sin que su coste supere el impacto supuesto del retraso.",
    "ca": "Cada tasca d’obra té durada i dependències. Es busquen combinacions d’acceleració que avancin la data final sense que el cost superi l’impacte suposat del retard.",
    "en": "Construction tasks have durations and dependencies. The model compares acceleration combinations that improve the finish date against assumed delay costs."
  },
  "coBudget": {
    "es": "Se compara el avance previsto, el trabajo realmente completado y el gasto acumulado. Su relación permite estimar el coste final si se mantiene la eficiencia observada.",
    "ca": "Es compara l’avanç previst, la feina realment completada i la despesa acumulada. La seva relació permet estimar el cost final si es manté l’eficiència observada.",
    "en": "Compare planned progress, work actually completed and cumulative spending. Their relationship estimates final cost if observed efficiency continues."
  },
  "coCrews": {
    "es": "Las cuadrillas disponibles se reparten entre tres zonas de obra. Se compara el trabajo cubierto con el coste de contratar equipos externos para reforzar capacidad.",
    "ca": "Les quadrilles disponibles es reparteixen entre tres zones d’obra. Es compara la feina coberta amb el cost de contractar equips externs per reforçar capacitat.",
    "en": "Available crews are allocated across three work zones. Covered work is compared with the cost of adding external crews."
  },
  "coMaterials": {
    "es": "La llegada tardía de un material crítico puede detener trabajos. Se compara el impacto esperado de esa parada con el coste de una alternativa de suministro urgente.",
    "ca": "L’arribada tardana d’un material crític pot aturar treballs. Es compara l’impacte esperat d’aquesta aturada amb el cost d’una alternativa de subministrament urgent.",
    "en": "Late critical materials can halt work. Expected downtime impact is compared with the cost of urgent alternative supply."
  },
  "coPartners": {
    "es": "El trabajo pasa entre subcontratas. Una entrega incompleta puede generar retrabajo y retrasar la siguiente; se compara esa exposición con el coste de coordinar mejor los traspasos.",
    "ca": "La feina passa entre subcontractes. Un lliurament incomplet pot generar retraball i retardar el següent; es compara aquesta exposició amb el cost de coordinar millor els traspassos.",
    "en": "Work passes between subcontractors. Incomplete handoffs can cause rework and delay the next step; the model compares this exposure with coordination cost."
  },
  "coCash": {
    "es": "Cada hito genera una certificación que se cobra más adelante y puede tener una retención. Se proyecta la caja descontando los pagos a proveedores en su momento.",
    "ca": "Cada fita genera una certificació que es cobra més endavant i pot tenir una retenció. Es projecta la caixa descomptant pagaments a proveïdors quan corresponen.",
    "en": "Each milestone generates a later receipt that may include retention. Cash is projected after supplier payments when they fall due."
  },
  "reVacancy": {
    "es": "Los contratos que terminan reducen ocupación hasta que entran nuevos inquilinos. Se proyectan las viviendas ocupadas, rentas cobradas y gastos del parque.",
    "ca": "Els contractes que acaben redueixen ocupació fins que entren nous llogaters. Es projecten habitatges ocupats, rendes cobrades i despeses del parc.",
    "en": "Ending leases reduce occupancy until new tenants arrive. Occupied units, rent receipts and portfolio expenses are projected."
  },
  "reMaintenance": {
    "es": "Los avisos de mantenimiento llegan cada semana y consumen capacidad del equipo. Se compara la cola resultante con el coste de utilizar refuerzo externo.",
    "ca": "Els avisos de manteniment arriben cada setmana i consumeixen capacitat de l’equip. Es compara la cua resultant amb el cost d’utilitzar reforç extern.",
    "en": "Maintenance requests arrive weekly and consume team capacity. The resulting backlog is compared with the cost of external reinforcement."
  },
  "reAssets": {
    "es": "Se compara lo que ingresa cada inmueble por rentas con sus gastos de explotación. El rendimiento operativo permite distinguir activos que facturan más de los que realmente aportan más.",
    "ca": "Es compara el que ingressa cada immoble per rendes amb les seves despeses d’explotació. El rendiment operatiu distingeix actius que facturen més dels que aporten més.",
    "en": "Rent revenue is compared with operating expenses for each property. Operating return distinguishes higher-revenue assets from higher-contribution ones."
  },
  "reCapex": {
    "es": "Varias mejoras compiten por presupuesto y horas de ejecución. Se descuentan los beneficios futuros y se busca la cartera viable con mayor valor actual neto.",
    "ca": "Diverses millores competeixen per pressupost i hores d’execució. Es descompten els beneficis futurs i es busca la cartera viable amb major valor actual net.",
    "en": "Improvements compete for budget and delivery hours. Future benefits are discounted to find the feasible portfolio with greatest net present value."
  },
  "reArrears": {
    "es": "Parte de las rentas no se cobra a tiempo y una parte de los atrasos puede recuperarse. Se calcula el efecto sobre caja y saldo pendiente agregado.",
    "ca": "Part de les rendes no es cobra a temps i una part dels retards es pot recuperar. Es calcula l’efecte sobre tresoreria i saldo pendent agregat.",
    "en": "Some rent is collected late and some arrears may be recovered. The model calculates effects on aggregate cash and outstanding balances."
  },
  "reVendors": {
    "es": "Los proveedores tienen distintos cupos y precios por intervención. Se comparan asignaciones de trabajos incluyendo el coste de las intervenciones pendientes o retrasadas.",
    "ca": "Els proveïdors tenen cupos i preus per intervenció diferents. Es comparen assignacions de treballs incloent el cost de les intervencions pendents o retardades.",
    "en": "Suppliers have different capacity and intervention rates. Work allocations are compared including the cost of outstanding or delayed jobs."
  },
  "fiAlerts": {
    "es": "Un umbral más sensible puede detectar más casos, pero también enviar más falsas alarmas a revisión. Se compara la carga de alertas con la capacidad humana; el rendimiento del detector es supuesto.",
    "ca": "Un llindar més sensible pot detectar més casos, però també enviar més falses alarmes a revisió. Es compara la càrrega d’alertes amb la capacitat humana; el rendiment del detector és suposat.",
    "en": "A more sensitive threshold may catch more cases but also create more false alarms. Alert workload is compared with human capacity; detector performance is assumed."
  },
  "fiPortfolio": {
    "es": "La exposición agregada se reparte entre operaciones al día y en seguimiento. Se proyecta cómo cambian ambos grupos según supuestos de migración y recuperación.",
    "ca": "L’exposició agregada es reparteix entre operacions al dia i en seguiment. Es projecta com canvien els grups segons supòsits de migració i recuperació.",
    "en": "Aggregate exposure is split into current and monitored transactions. Both groups are projected under assumed migration and recovery."
  },
  "fiReconcile": {
    "es": "Las operaciones que coinciden con las reglas pueden conciliarse automáticamente. Las diferencias restantes necesitan revisión y determinan la carga del equipo.",
    "ca": "Les operacions que coincideixen amb les regles es poden conciliar automàticament. Les diferències restants necessiten revisió i determinen la càrrega de l’equip.",
    "en": "Transactions matching defined rules can be reconciled automatically. Remaining discrepancies require review and determine staff workload."
  },
  "fiClaimsDocs": {
    "es": "Los expedientes administrativos completos pueden avanzar, mientras los incompletos requieren aclaraciones. Se calcula el volumen y tiempo de tramitación, sin decidir cobertura ni prioridad de atención.",
    "ca": "Els expedients administratius complets poden avançar, mentre els incomplets requereixen aclariments. Es calcula volum i temps de tramitació, sense decidir cobertura ni prioritat d’atenció.",
    "en": "Complete administrative claims can proceed while incomplete records require clarification. Processing volume and time are estimated without deciding coverage or service priority."
  },
  "fiReserve": {
    "es": "Se simulan distintos volúmenes y costes de siniestros agregados. La reserva se compara con la distribución de pérdidas; no es un cálculo actuarial validado.",
    "ca": "Es simulen diferents volums i costos de sinistres agregats. La reserva es compara amb la distribució de pèrdues; no és un càlcul actuarial validat.",
    "en": "Different aggregate claim frequencies and costs are simulated. The reserve is compared with the loss distribution; this is not a validated actuarial calculation."
  },
  "fiCapacity": {
    "es": "Las entradas semanales de expedientes y la duración de la tramitación determinan la cola. Se proyecta cómo evoluciona al cambiar la capacidad de los equipos.",
    "ca": "Les entrades setmanals d’expedients i la durada de la tramitació determinen la cua. Es projecta com evoluciona en canviar la capacitat dels equips.",
    "en": "Weekly case arrivals and processing duration determine the backlog. Its evolution is projected as team capacity changes."
  },
  "csProjects": {
    "es": "En un proyecto de precio cerrado, las horas adicionales, las tareas no facturables y la subcontratación reducen la contribución. Se compara con los ingresos comprometidos.",
    "ca": "En un projecte de preu tancat, hores addicionals, tasques no facturables i subcontractació redueixen contribució. Es compara amb ingressos compromesos.",
    "en": "On a fixed-fee project, additional hours, non-billable work and subcontracting reduce contribution. They are compared with contracted revenue."
  },
  "csCapacity": {
    "es": "Las tareas requieren especialidades distintas. Se compara la carga por habilidad con la capacidad interna y externa disponible sin asumir que todos los consultores pueden hacer lo mismo.",
    "ca": "Les tasques requereixen especialitats diferents. Es compara la càrrega per habilitat amb la capacitat interna i externa disponible sense assumir que tots els consultors poden fer el mateix.",
    "en": "Tasks require different skills. Workload by specialism is compared with available internal and external capacity without treating all consultants as interchangeable."
  },
  "csPipeline": {
    "es": "Las oportunidades comerciales tienen distintas probabilidades supuestas de cierre según su fase. Se convierten en ingresos esperados y necesidades futuras de horas de proyecto.",
    "ca": "Les oportunitats comercials tenen probabilitats suposades de tancament diferents segons la fase. Es converteixen en ingressos esperats i necessitats futures d’hores de projecte.",
    "en": "Sales opportunities have different assumed closing probabilities by stage. They translate into expected revenue and future project-hour requirements."
  },
  "csScope": {
    "es": "Los cambios de alcance consumen horas. Si no se aprueban ni facturan, el coste adicional lo absorbe el proyecto y reduce su margen.",
    "ca": "Els canvis d’abast consumeixen hores. Si no s’aproven ni facturen, el cost addicional l’absorbeix el projecte i en redueix el marge.",
    "en": "Scope changes consume hours. If unapproved and unbilled, their additional cost is absorbed by the project and reduces its margin."
  },
  "csDocs": {
    "es": "Las plantillas reducen el trabajo repetitivo de preparar entregables, pero se mantiene revisión humana. Se estima cuánto tiempo queda disponible y cuánto trabajo de corrección continúa.",
    "ca": "Les plantilles redueixen la feina repetitiva de preparar lliurables, però es manté revisió humana. S’estima quant temps queda disponible i quanta feina de correcció continua.",
    "en": "Templates reduce repetitive deliverable preparation while retaining human review. Estimate time released and remaining correction work."
  },
  "csPartner": {
    "es": "Un colaborador aporta horas y habilidades específicas a un coste. Se compara qué parte de la carga puede cubrir dentro del presupuesto disponible.",
    "ca": "Un col·laborador aporta hores i habilitats específiques a un cost. Es compara quina part de la càrrega pot cobrir dins del pressupost disponible.",
    "en": "A delivery partner contributes specific skills and hours at a cost. The model compares workload they can cover within available budget."
  },
  "svDispatch": {
    "es": "Los avisos eléctricos y mecánicos necesitan técnicos cualificados. Se compara la demanda de cada especialidad con técnicos disponibles y polivalentes.",
    "ca": "Els avisos elèctrics i mecànics necessiten tècnics qualificats. Es compara la demanda de cada especialitat amb tècnics disponibles i polivalents.",
    "en": "Electrical and mechanical requests require qualified technicians. Demand by skill is compared with specialist and multi-skilled capacity."
  },
  "svFirstFix": {
    "es": "Resolver en la primera visita depende de disponer de repuestos, acertar en el diagnóstico y contar con la habilidad necesaria. Se estima cómo cambia la resolución al mejorar esos factores.",
    "ca": "Resoldre en la primera visita depèn de disposar de recanvis, encertar el diagnòstic i comptar amb habilitat necessària. S’estima com canvia la resolució en millorar aquests factors.",
    "en": "First-time resolution depends on spare parts, diagnosis and skills. The model estimates how improvements in these factors change resolution rates."
  },
  "svPreventive": {
    "es": "Los equipos tienen riesgos y costes de parada distintos. Se comparan intervenciones preventivas que caben dentro del presupuesto y la ventana disponible.",
    "ca": "Els equips tenen riscos i costos d’aturada diferents. Es comparen intervencions preventives que caben dins del pressupost i la finestra disponible.",
    "en": "Equipment groups have different downtime risks and costs. Preventive interventions are compared within available budget and operating windows."
  },
  "svUrgent": {
    "es": "Reservar técnicos para urgencias reduce la capacidad para visitas programadas. Se compara el impacto de ambos tipos de servicio pendiente al cambiar esa reserva.",
    "ca": "Reservar tècnics per a urgències redueix capacitat per a visites programades. Es compara l’impacte dels dos tipus de servei pendent en canviar la reserva.",
    "en": "Reserving technicians for emergencies reduces capacity for scheduled jobs. Compare the impact of both kinds of outstanding work as reserve capacity changes."
  },
  "svContract": {
    "es": "La cuota de un contrato debe cubrir visitas, desplazamientos, horas de técnico y repuestos. El modelo calcula la contribución restante con distintos niveles de servicio.",
    "ca": "La quota d’un contracte ha de cobrir visites, desplaçaments, hores de tècnic i recanvis. El model calcula la contribució restant amb diferents nivells de servei.",
    "en": "A contract fee must cover visits, travel, technician hours and parts. The model calculates remaining contribution under different service volumes."
  },
  "svVans": {
    "es": "Las furgonetas tienen espacio y presupuesto de repuestos limitados. Se comparan cantidades de tres referencias para reducir el riesgo de no poder completar una intervención.",
    "ca": "Les furgonetes tenen espai i pressupost de recanvis limitats. Es comparen quantitats de tres referències per reduir el risc de no completar una intervenció.",
    "en": "Vans have limited spare-parts space and budget. Quantities of three items are compared to reduce the risk of incomplete service jobs."
  },
  "saRetention": {
    "es": "La retención neta compara los ingresos de los clientes que ya existían, incluyendo sus bajas y ampliaciones. Las nuevas altas se cuentan aparte, para no ocultar pérdida de clientes.",
    "ca": "La retenció neta compara els ingressos dels clients que ja existien, incloent baixes i ampliacions. Les noves altes es compten a part per no ocultar pèrdua de clients.",
    "en": "Net retention compares revenue from existing customers including churn and expansion. New accounts are counted separately so they cannot conceal customer losses."
  },
  "saActivation": {
    "es": "La activación requiere completar pasos como verificación y configuración hasta obtener valor. Se estima cuántos usuarios llegan al final al cambiar la eficacia del acompañamiento.",
    "ca": "L’activació requereix completar passos com verificació i configuració fins a obtenir valor. S’estima quants usuaris arriben al final en canviar l’eficàcia de l’acompanyament.",
    "en": "Activation requires completing verification and setup steps until first value. The model estimates completion as assisted onboarding effectiveness changes."
  },
  "saAgents": {
    "es": "El agente puede producir errores y falsas alarmas. Se compara la carga de revisión con la capacidad humana disponible para entender qué excepciones quedarían pendientes.",
    "ca": "L’agent pot produir errors i falses alarmes. Es compara la càrrega de revisió amb la capacitat humana disponible per entendre quines excepcions quedarien pendents.",
    "en": "The agent may make errors and generate false alerts. Review workload is compared with human capacity to identify exceptions that remain outstanding."
  },
  "saCost": {
    "es": "El gasto del agente depende de los tokens de entrada, salida, reutilización de caché y apoyo humano. Se separan esos costes para saber qué ajuste puede reducir el total.",
    "ca": "La despesa de l’agent depèn dels tokens d’entrada, sortida, reutilització de memòria cau i suport humà. Se separen aquests costos per saber quin ajust pot reduir el total.",
    "en": "Agent cost depends on input and output tokens, cache reuse and human support. These components are separated to see which adjustment can reduce total cost."
  },
  "saMRR": {
    "es": "Los ingresos recurrentes evolucionan con nuevas altas, bajas y ampliaciones de cuentas existentes. Se proyecta el importe mensual y su equivalente anual bajo esos supuestos.",
    "ca": "Els ingressos recurrents evolucionen amb noves altes, baixes i ampliacions de comptes existents. Es projecta l’import mensual i l’equivalent anual sota aquests supòsits.",
    "en": "Recurring revenue changes with new accounts, churn and expansion of existing accounts. Monthly revenue and its annual equivalent are projected under those assumptions."
  },
  "saSupport": {
    "es": "Cada semana llegan tickets de soporte y cada agente tiene una capacidad limitada. Se proyecta la cola y se compara con el coste de reforzar el equipo.",
    "ca": "Cada setmana arriben tiquets de suport i cada agent té capacitat limitada. Es projecta la cua i es compara amb el cost de reforçar l’equip.",
    "en": "Support tickets arrive each week and each agent has limited capacity. The backlog is projected and compared with the cost of adding support capacity."
  },
  "edEngagement": {
    "es": "Se analiza la continuidad de un grupo de estudiantes a partir de participación y medidas voluntarias de acompañamiento agregadas. No se clasifica a estudiantes individuales.",
    "ca": "S’analitza la continuïtat d’un grup d’estudiants a partir de participació i mesures voluntàries d’acompanyament agregades. No es classifiquen estudiants individuals.",
    "en": "Group-level student continuation is assessed from participation and voluntary support assumptions. Individual students are not classified."
  },
  "edTimetable": {
    "es": "Las sesiones necesitan aulas y docentes disponibles; algunas requieren equipamiento. Se compara el horario que cabe en esas restricciones con las sesiones pendientes.",
    "ca": "Les sessions necessiten aules i docents disponibles; algunes requereixen equipament. Es compara l’horari que cap en aquestes restriccions amb les sessions pendents.",
    "en": "Sessions need available rooms and teachers; some require equipment. The model compares feasible timetable coverage with outstanding sessions."
  },
  "edCourse": {
    "es": "Las matrículas generan ingresos y cada edición necesita profesorado y estructura. Se calcula la contribución restante según el número de plazas ocupadas.",
    "ca": "Les matrícules generen ingressos i cada edició necessita professorat i estructura. Es calcula la contribució restant segons el nombre de places ocupades.",
    "en": "Enrolments generate revenue and each course requires teaching and overhead. Remaining contribution is calculated by occupied places."
  },
  "edEnroll": {
    "es": "Las consultas pasan por varias fases antes de convertirse en matrículas. El número de plazas disponibles limita las altas, aunque mejoren las conversiones.",
    "ca": "Les consultes passen per diverses fases abans de convertir-se en matrícules. El nombre de places disponibles limita les altes, encara que millorin conversions.",
    "en": "Enquiries pass through several stages before becoming enrolments. Available places cap enrolments even when conversion improves."
  },
  "edSupport": {
    "es": "Las consultas administrativas requieren tiempo y se acumulan cuando la capacidad de respuesta es insuficiente. Se proyecta el trabajo pendiente por semana.",
    "ca": "Les consultes administratives requereixen temps i s’acumulen quan la capacitat de resposta és insuficient. Es projecta la feina pendent per setmana.",
    "en": "Administrative enquiries take time and accumulate when response capacity is insufficient. Outstanding workload is projected by week."
  },
  "edResources": {
    "es": "Las horas de teoría, laboratorio y tutoría requieren docentes habilitados. Se compara la demanda por actividad con las horas disponibles de cada perfil.",
    "ca": "Les hores de teoria, laboratori i tutoria requereixen docents habilitats. Es compara la demanda per activitat amb les hores disponibles de cada perfil.",
    "en": "Theory, lab and tutoring hours require qualified teaching staff. Demand by activity is compared with available hours by staff profile."
  },
  "enPeak": {
    "es": "Parte del consumo en horas punta puede desplazarse a otros momentos. Se estima cuánto baja el pico respetando la capacidad disponible fuera de punta.",
    "ca": "Part del consum en hores punta es pot desplaçar a altres moments. S’estima quant baixa el pic respectant la capacitat disponible fora de punta.",
    "en": "Some peak consumption can move to other periods. The model estimates peak reduction within available off-peak capacity."
  },
  "enForecast": {
    "es": "El consumo semanal depende de la actividad productiva, el clima y el calendario. Se proyecta su evolución con esos supuestos; no hay un modelo entrenado con datos reales.",
    "ca": "El consum setmanal depèn de l’activitat productiva, el clima i el calendari. Se’n projecta l’evolució amb aquests supòsits; no hi ha un model entrenat amb dades reals.",
    "en": "Weekly energy consumption depends on production, weather and calendar effects. Its evolution is projected under those assumptions, not a model trained on real data."
  },
  "enSensors": {
    "es": "Las lecturas de sensores se comparan con un criterio de alerta. Cambiarlo altera qué señales debe revisar el equipo técnico; una alarma no demuestra un fallo de seguridad.",
    "ca": "Les lectures de sensors es comparen amb un criteri d’alerta. Canviar-lo altera quins senyals ha de revisar l’equip tècnic; una alarma no demostra una fallada de seguretat.",
    "en": "Sensor readings are compared with an alert criterion. Changing it alters which signals require technical review; an alert does not prove a safety failure."
  },
  "enPrevent": {
    "es": "Una parada tiene una probabilidad y un coste supuesto. Se compara el coste preventivo con la exposición restante respetando el presupuesto y la ventana operativa.",
    "ca": "Una aturada té probabilitat i cost suposat. Es compara el cost preventiu amb l’exposició restant respectant pressupost i finestra operativa.",
    "en": "An outage has assumed probability and cost. Preventive expense is compared with remaining exposure within budget and operating windows."
  },
  "enTariff": {
    "es": "La energía cuesta distinto según la franja. Se compara el ahorro por desplazar consumo a horas más económicas con el coste de adaptar la operación.",
    "ca": "L’energia costa diferent segons la franja. Es compara l’estalvi per desplaçar consum a hores més econòmiques amb el cost d’adaptar l’operació.",
    "en": "Energy prices differ by period. Savings from shifting consumption to cheaper hours are compared with the cost of adapting operations."
  },
  "enEfficiency": {
    "es": "Se compara la energía consumida con las unidades producidas por línea. Así se estima el consumo por unidad y el efecto de una inversión de eficiencia bajo sus supuestos.",
    "ca": "Es compara energia consumida amb unitats produïdes per línia. Així s’estima consum per unitat i efecte d’una inversió d’eficiència sota els seus supòsits.",
    "en": "Energy used is compared with units produced by line. This estimates energy per unit and the modelled effect of an efficiency investment."
  },
  "evAttendance": {
    "es": "La asistencia esperada depende de entradas vendidas, cancelaciones y personas que no se presentan. Se compara con la capacidad hipotética del recinto, no con un aforo legal certificado.",
    "ca": "L’assistència esperada depèn d’entrades venudes, cancel·lacions i persones que no es presenten. Es compara amb capacitat hipotètica del recinte, no amb aforament legal certificat.",
    "en": "Expected attendance depends on tickets sold, cancellations and no-shows. It is compared with hypothetical venue capacity, not a certified legal occupancy limit."
  },
  "evPricing": {
    "es": "Cada zona del recinto tiene precio, demanda y capacidad distintos. Se estima cómo cambia la contribución al ajustar precios sin vender por encima de la capacidad.",
    "ca": "Cada zona del recinte té preu, demanda i capacitat diferents. S’estima com canvia la contribució en ajustar preus sense vendre per sobre de la capacitat.",
    "en": "Venue zones have different prices, demand and capacity. Contribution is estimated as prices change without selling beyond capacity."
  },
  "evStaff": {
    "es": "Los accesos pueden convertirse en un cuello de botella si llegan más asistentes de los que admite el personal. Se compara la carga pendiente con el coste de abrir más accesos.",
    "ca": "Els accessos es poden convertir en coll d’ampolla si arriben més assistents dels que admet el personal. Es compara la càrrega pendent amb el cost d’obrir més accessos.",
    "en": "Entrances can bottleneck when arrivals exceed staff throughput. Outstanding workload is compared with the cost of opening more entry points."
  },
  "evWeather": {
    "es": "Celebrar o suspender un evento tiene consecuencias económicas distintas bajo condiciones adversas. Se comparan contribución esperada, contingencia y cobertura supuesta, sin sustituir criterios de seguridad.",
    "ca": "Celebrar o suspendre un esdeveniment té conseqüències econòmiques diferents sota condicions adverses. Es comparen contribució esperada, contingència i cobertura suposada, sense substituir criteris de seguretat.",
    "en": "Holding or cancelling an event has different financial consequences under adverse conditions. Expected contribution, contingency and assumed coverage are compared without replacing safety decisions."
  },
  "evQueue": {
    "es": "El acceso y la restauración tienen sus propias llegadas y tiempos de atención. Se estima cuánto cambia la espera al añadir puntos de servicio.",
    "ca": "L’accés i la restauració tenen les seves arribades i temps d’atenció. S’estima quant canvia l’espera en afegir punts de servei.",
    "en": "Entry and catering have different arrival and service times. The model estimates waiting-time changes when adding service points."
  },
  "evProfit": {
    "es": "Los ingresos por entradas y patrocinio se comparan con producción, personal, recinto, comisiones y costes por asistente. Un evento lleno puede seguir sin ser rentable.",
    "ca": "Els ingressos per entrades i patrocini es comparen amb producció, personal, recinte, comissions i costos per assistent. Un esdeveniment ple pot continuar sense ser rendible.",
    "en": "Ticket and sponsorship revenue is compared with production, staffing, venue, commissions and per-attendee costs. A sold-out event can still be unprofitable."
  }
};
