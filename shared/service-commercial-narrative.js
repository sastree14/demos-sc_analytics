// Commercial narrative: distinct problem and model solution for each service path.
export const SERVICE_NARRATIVE={
  "cost": {
    "es": [
      "Cotizar sin una estimación fiable puede erosionar el margen.",
      "Estima el coste y su intervalo según volumen, distancia y condiciones del pedido."
    ],
    "ca": [
      "Pressupostar sense una estimació fiable pot erosionar el marge.",
      "Estima el cost i el seu interval segons volum, distància i condicions de la comanda."
    ],
    "en": [
      "Quoting without a reliable estimate can erode margins.",
      "Estimate cost and its range from order volume, distance and conditions."
    ]
  },
  "delivery": {
    "es": [
      "Los retrasos se detectan a menudo cuando ya no queda margen de reacción.",
      "Calcula el riesgo de retraso y ajusta el umbral de revisión según aciertos y errores."
    ],
    "ca": [
      "Els retards sovint es detecten quan ja no hi ha marge de reacció.",
      "Calcula el risc de retard i ajusta el llindar de revisió segons encerts i errors."
    ],
    "en": [
      "Delays are often detected when it is too late to respond.",
      "Estimate delay risk and tune the review threshold against hits and errors."
    ]
  },
  "churn": {
    "es": [
      "El equipo no puede intervenir sobre todas las cuentas con la misma intensidad.",
      "Estima el riesgo de baja para priorizar revisiones sin tratar la probabilidad como certeza."
    ],
    "ca": [
      "L’equip no pot intervenir sobre tots els comptes amb la mateixa intensitat.",
      "Estima el risc de baixa per prioritzar revisions sense tractar la probabilitat com una certesa."
    ],
    "en": [
      "The team cannot intervene equally intensively across all accounts.",
      "Estimate churn risk to prioritise reviews without treating probability as certainty."
    ]
  },
  "multiclass": {
    "es": [
      "Una solicitud asignada al equipo equivocado genera retrabajo.",
      "Clasifica solicitudes por categoría y reserva revisión para las ambiguas."
    ],
    "ca": [
      "Una sol·licitud assignada a l’equip equivocat genera retraball.",
      "Classifica les sol·licituds per categoria i reserva revisió per a les ambigües."
    ],
    "en": [
      "Misrouted requests create rework.",
      "Classify requests by category and reserve human review for ambiguous cases."
    ]
  },
  "demand": {
    "es": [
      "Comprar o reservar capacidad sin anticipar la demanda provoca faltantes y exceso de recursos.",
      "Proyecta la demanda, compara su incertidumbre y contrasta el resultado con la capacidad."
    ],
    "ca": [
      "Comprar o reservar capacitat sense anticipar la demanda provoca mancances i excés de recursos.",
      "Projecta la demanda, compara la seva incertesa i contrasta el resultat amb la capacitat."
    ],
    "en": [
      "Buying or reserving capacity without anticipating demand causes shortages and excess resources.",
      "Forecast demand, compare uncertainty and check against capacity."
    ]
  },
  "revenue": {
    "es": [
      "Un presupuesto basado en una única previsión puede ocultar un escenario de ventas adverso.",
      "Proyecta ingresos con distintos supuestos y un rango orientativo de incertidumbre."
    ],
    "ca": [
      "Un pressupost basat en una sola previsió pot ocultar un escenari de vendes advers.",
      "Projecta ingressos amb diferents supòsits i un rang orientatiu d’incertesa."
    ],
    "en": [
      "A budget based on a single forecast can hide a downside sales scenario.",
      "Forecast revenue under alternative assumptions and an indicative uncertainty range."
    ]
  },
  "workforce": {
    "es": [
      "Los turnos fijos pueden resultar insuficientes durante los picos de trabajo.",
      "Convierte la previsión de actividad en necesidades de personal y capacidad."
    ],
    "ca": [
      "Els torns fixos poden ser insuficients durant els pics de feina.",
      "Converteix la previsió d’activitat en necessitats de personal i capacitat."
    ],
    "en": [
      "Fixed shifts can fall short during workload peaks.",
      "Translate workload forecasts into staffing and capacity needs."
    ]
  },
  "anomaly": {
    "es": [
      "Una desviación no detectada puede convertirse en una incidencia costosa.",
      "Ajusta la sensibilidad del detector y compara alertas correctas, falsas y omitidas."
    ],
    "ca": [
      "Una desviació no detectada pot convertir-se en una incidència costosa.",
      "Ajusta la sensibilitat del detector i compara alertes correctes, falses i omeses."
    ],
    "en": [
      "An undetected deviation can become a costly incident.",
      "Tune detector sensitivity and compare correct, false and missed alerts."
    ]
  },
  "clusters": {
    "es": [
      "Tratar a todos los perfiles por igual puede ocultar necesidades distintas.",
      "Agrupa registros por semejanza y comprueba si los segmentos resultan útiles."
    ],
    "ca": [
      "Tractar tots els perfils igual pot ocultar necessitats diferents.",
      "Agrupa registres per semblança i comprova si els segments són útils."
    ],
    "en": [
      "Treating all profiles alike can hide different needs.",
      "Group records by similarity and assess whether the segments are useful."
    ]
  },
  "recommend": {
    "es": [
      "Un catálogo amplio dificulta identificar qué opción es relevante para cada perfil.",
      "Ordena alternativas según las preferencias y compara el efecto de su ponderación."
    ],
    "ca": [
      "Un catàleg ampli dificulta identificar quina opció és rellevant per a cada perfil.",
      "Ordena alternatives segons les preferències i compara l’efecte de la ponderació."
    ],
    "en": [
      "A large catalogue makes it difficult to identify relevant options for each profile.",
      "Rank alternatives by preferences and compare the effect of weighting them."
    ]
  },
  "deep": {
    "es": [
      "Un modelo sencillo puede no captar relaciones complejas entre variables.",
      "Compara el aprendizaje de una red neuronal con una referencia sencilla y su error de validación."
    ],
    "ca": [
      "Un model senzill pot no captar relacions complexes entre variables.",
      "Compara l’aprenentatge d’una xarxa neuronal amb una referència senzilla i el seu error de validació."
    ],
    "en": [
      "A simple model may miss complex relationships between variables.",
      "Compare neural network learning with a simple reference and validation error."
    ]
  },
  "vision": {
    "es": [
      "Inspeccionar imágenes manualmente consume tiempo y puede dejar defectos sin identificar.",
      "Clasifica imágenes y separa predicciones claras de casos que requieren revisión."
    ],
    "ca": [
      "Inspeccionar imatges manualment consumeix temps i pot deixar defectes sense identificar.",
      "Classifica imatges i separa prediccions clares de casos que requereixen revisió."
    ],
    "en": [
      "Manual image inspection takes time and can miss defects.",
      "Classify images and separate clear predictions from cases requiring review."
    ]
  },
  "text": {
    "es": [
      "Leer y distribuir cada mensaje manualmente retrasa su atención.",
      "Clasifica textos por contenido y deriva las predicciones ambiguas a revisión."
    ],
    "ca": [
      "Llegir i distribuir cada missatge manualment en retarda l’atenció.",
      "Classifica textos pel contingut i deriva prediccions ambigües a revisió."
    ],
    "en": [
      "Reading and routing every message manually delays handling.",
      "Classify text by content and route ambiguous predictions for review."
    ]
  },
  "reinforcement": {
    "es": [
      "Una decisión que parece rentable ahora puede perjudicar resultados posteriores.",
      "Compara estrategias aprendidas mediante recompensas en un entorno de prueba."
    ],
    "ca": [
      "Una decisió que sembla rendible ara pot perjudicar resultats posteriors.",
      "Compara estratègies apreses mitjançant recompenses en un entorn de prova."
    ],
    "en": [
      "A decision that looks profitable now may harm later outcomes.",
      "Compare policies learned through rewards in a test environment."
    ]
  },
  "descriptive": {
    "es": [
      "La media puede esconder dispersión, asimetrías y valores extremos.",
      "Resume y compara distribuciones para definir referencias realistas."
    ],
    "ca": [
      "La mitjana pot ocultar dispersió, asimetries i valors extrems.",
      "Resumeix i compara distribucions per definir referències realistes."
    ],
    "en": [
      "An average can hide variation, asymmetry and outliers.",
      "Summarise and compare distributions to set realistic benchmarks."
    ]
  },
  "exploratory": {
    "es": [
      "Las relaciones aparentes pueden llevar a investigar el factor equivocado.",
      "Visualiza asociaciones y compara su intensidad sin inferir causalidad."
    ],
    "ca": [
      "Les relacions aparents poden portar a investigar el factor equivocat.",
      "Visualitza associacions i compara la seva intensitat sense inferir causalitat."
    ],
    "en": [
      "Apparent associations can lead teams to investigate the wrong factor.",
      "Visualise associations and compare their strength without inferring causality."
    ]
  },
  "inference": {
    "es": [
      "Una diferencia observada puede deberse al azar de la muestra.",
      "Compara grupos, intervalos y evidencia antes de extender una intervención."
    ],
    "ca": [
      "Una diferència observada pot ser deguda a l’atzar de la mostra.",
      "Compara grups, intervals i evidència abans d’estendre una intervenció."
    ],
    "en": [
      "An observed difference may arise from sampling variation.",
      "Compare groups, intervals and evidence before scaling an intervention."
    ]
  },
  "resource-allocation": {
    "es": [
      "Las iniciativas compiten por un presupuesto y unas horas limitadas.",
      "Compara carteras factibles por valor, coste y restricciones."
    ],
    "ca": [
      "Les iniciatives competeixen per pressupost i hores limitats.",
      "Compara carteres factibles per valor, cost i restriccions."
    ],
    "en": [
      "Initiatives compete for limited budget and hours.",
      "Compare feasible portfolios by value, cost and constraints."
    ]
  },
  "workforce-allocation": {
    "es": [
      "Una distribución desigual de personal deja carga sin cubrir o recursos ociosos.",
      "Asigna personal dentro de la capacidad y presupuesto disponibles."
    ],
    "ca": [
      "Una distribució desigual de personal deixa càrrega pendent o recursos ociosos.",
      "Assigna personal dins la capacitat i el pressupost disponibles."
    ],
    "en": [
      "Uneven staffing leaves work unserved or resources idle.",
      "Allocate staff within available capacity and budget."
    ]
  },
  "fleet-allocation": {
    "es": [
      "Los vehículos disponibles no siempre coinciden con la demanda de cada zona.",
      "Compara asignaciones de flota por coste, cobertura y pedidos pendientes."
    ],
    "ca": [
      "Els vehicles disponibles no sempre coincideixen amb la demanda de cada zona.",
      "Compara assignacions de flota per cost, cobertura i comandes pendents."
    ],
    "en": [
      "Available vehicles do not always match demand by area.",
      "Compare fleet allocations by cost, coverage and unserved orders."
    ]
  },
  "production-mix": {
    "es": [
      "El producto de mayor margen no siempre es la mejor combinación bajo restricciones.",
      "Optimiza las cantidades considerando horas, material y contribución."
    ],
    "ca": [
      "El producte de més marge no sempre forma la millor combinació sota restriccions.",
      "Optimitza les quantitats considerant hores, material i contribució."
    ],
    "en": [
      "The highest-margin product is not always part of the best constrained mix.",
      "Optimise quantities subject to hours, materials and contribution."
    ]
  },
  "inventory-allocation": {
    "es": [
      "El presupuesto de compras obliga a elegir qué referencias reponer primero.",
      "Compara compras factibles considerando disponibilidad, demanda y espacio."
    ],
    "ca": [
      "El pressupost de compres obliga a triar quines referències reposar primer.",
      "Compara compres factibles considerant disponibilitat, demanda i espai."
    ],
    "en": [
      "Purchasing budgets force choices about which items to replenish first.",
      "Compare feasible purchases considering availability, demand and space."
    ]
  },
  "order-lot": {
    "es": [
      "Pedir frecuentemente cuesta gestión; pedir demasiado aumenta el stock medio.",
      "Compara el coste anual de los distintos tamaños de lote."
    ],
    "ca": [
      "Demanar sovint costa gestió; demanar massa augmenta l’estoc mitjà.",
      "Compara el cost anual de les diferents mides de lot."
    ],
    "en": [
      "Frequent orders incur handling costs; large orders increase average inventory.",
      "Compare annual costs across order batch sizes."
    ]
  },
  "supplier-split": {
    "es": [
      "Un proveedor rápido cuesta más, pero puede evitar compras urgentes.",
      "Evalúa repartos de pedido por coste de compra y exceso de carga."
    ],
    "ca": [
      "Un proveïdor ràpid costa més, però pot evitar compres urgents.",
      "Avalua repartiments de comanda per cost de compra i excés de càrrega."
    ],
    "en": [
      "A faster supplier costs more but may avoid urgent purchases.",
      "Evaluate order splits by purchase cost and excess workload."
    ]
  },
  "dock-slots": {
    "es": [
      "Abrir muelles adicionales cuesta dinero; las colas también.",
      "Compara configuraciones de muelles incluyendo coste de apertura y espera."
    ],
    "ca": [
      "Obrir molls addicionals costa diners; les cues també.",
      "Compara configuracions de molls incloent cost d’obertura i espera."
    ],
    "en": [
      "Opening extra bays costs money; queues do too.",
      "Compare bay configurations including opening and waiting costs."
    ]
  },
  "changeovers": {
    "es": [
      "Los lotes cortos multiplican cambios de formato; los largos inmovilizan recursos.",
      "Compara el coste de distintas longitudes de campaña."
    ],
    "ca": [
      "Els lots curts multipliquen canvis de format; els llargs immobilitzen recursos.",
      "Compara el cost de diferents durades de campanya."
    ],
    "en": [
      "Short batches multiply changeovers; long batches tie up resources.",
      "Compare costs across campaign lengths."
    ]
  },
  "overtime": {
    "es": [
      "Dejar pedidos pendientes puede costar más que ampliar el turno.",
      "Contrasta horas extra con el coste de pedidos sin atender."
    ],
    "ca": [
      "Deixar comandes pendents pot costar més que ampliar el torn.",
      "Contrasta hores extres amb el cost de comandes pendents."
    ],
    "en": [
      "Leaving orders outstanding may cost more than extending a shift.",
      "Compare overtime against the cost of unserved orders."
    ]
  },
  "field-zones": {
    "es": [
      "Una zona demasiado amplia aumenta desplazamientos; demasiadas zonas duplican estructura.",
      "Compara divisiones territoriales por coste fijo y desplazamientos."
    ],
    "ca": [
      "Una zona massa àmplia augmenta desplaçaments; massa zones dupliquen estructura.",
      "Compara divisions territorials per cost fix i desplaçaments."
    ],
    "en": [
      "Large territories increase travel; too many territories duplicate overhead.",
      "Compare territory configurations by fixed and travel costs."
    ]
  },
  "packing": {
    "es": [
      "Una caja inadecuada puede desperdiciar material y encarecer la expedición.",
      "Compara tamaños de caja por coste de embalaje y espacio sobrante."
    ],
    "ca": [
      "Una caixa inadequada pot malbaratar material i encarir l’expedició.",
      "Compara mides de caixa per cost d’embalatge i espai sobrant."
    ],
    "en": [
      "Unsuitable boxes can waste material and increase shipping costs.",
      "Compare box sizes by packing cost and unused capacity."
    ]
  },
  "pricing": {
    "es": [
      "Subir precios mejora el margen unitario pero puede reducir el volumen vendido.",
      "Modeliza la elasticidad, los costes y la capacidad para comparar precios."
    ],
    "ca": [
      "Apujar preus millora el marge unitari però pot reduir el volum venut.",
      "Modelitza l’elasticitat, els costos i la capacitat per comparar preus."
    ],
    "en": [
      "Higher prices improve unit margins but may reduce sales volume.",
      "Model elasticity, costs and capacity to compare prices."
    ]
  },
  "investment": {
    "es": [
      "Una inversión atractiva puede perder valor si la adopción o los ahorros son menores.",
      "Proyecta flujos de caja y contrasta retorno y escenario adverso."
    ],
    "ca": [
      "Una inversió atractiva pot perdre valor si l’adopció o els estalvis són menors.",
      "Projecta fluxos de caixa i contrasta retorn i escenari advers."
    ],
    "en": [
      "An attractive investment may lose value if adoption or savings fall short.",
      "Project cash flows and compare return and downside scenarios."
    ]
  },
  "recurring": {
    "es": [
      "Captar cuentas no garantiza crecimiento si las bajas y costes absorben los ingresos.",
      "Compara la evolución de ingresos recurrentes, captación y retención."
    ],
    "ca": [
      "Captar comptes no garanteix creixement si les baixes i costos absorbeixen ingressos.",
      "Compara l’evolució d’ingressos recurrents, captació i retenció."
    ],
    "en": [
      "Acquiring accounts does not guarantee growth if churn and costs absorb revenue.",
      "Compare recurring revenue, acquisition and retention trajectories."
    ]
  },
  "hire-outsource": {
    "es": [
      "Contratar personal fijo antes de validar la demanda puede generar capacidad ociosa.",
      "Compara coste y cobertura de capacidad interna, externa y mixta."
    ],
    "ca": [
      "Contractar personal fix abans de validar la demanda pot generar capacitat ociosa.",
      "Compara cost i cobertura de capacitat interna, externa i mixta."
    ],
    "en": [
      "Hiring permanent staff before validating demand may create idle capacity.",
      "Compare costs and coverage of internal, outsourced and blended capacity."
    ]
  },
  "break-even": {
    "es": [
      "Un margen unitario positivo no garantiza que se cubran los costes fijos.",
      "Calcula las ventas necesarias para alcanzar el punto de equilibrio."
    ],
    "ca": [
      "Un marge unitari positiu no garanteix cobrir els costos fixos.",
      "Calcula les vendes necessàries per assolir el punt mort."
    ],
    "en": [
      "Positive unit margins do not guarantee fixed-cost coverage.",
      "Calculate sales volume required to break even."
    ]
  },
  "payment-terms": {
    "es": [
      "Cobrar más tarde inmoviliza caja aunque la venta sea rentable.",
      "Compara el saldo pendiente bajo distintos plazos de cobro."
    ],
    "ca": [
      "Cobrar més tard immobilitza caixa encara que la venda sigui rendible.",
      "Compara el saldo pendent sota diferents terminis de cobrament."
    ],
    "en": [
      "Late payment ties up cash even when sales are profitable.",
      "Compare outstanding receivables under different payment terms."
    ]
  },
  "discount": {
    "es": [
      "Un descuento puede exigir muchas más ventas para conservar la contribución.",
      "Calcula el volumen equivalente que mantiene la contribución de referencia."
    ],
    "ca": [
      "Un descompte pot exigir moltes més vendes per conservar la contribució.",
      "Calcula el volum equivalent que manté la contribució de referència."
    ],
    "en": [
      "A discount may require substantially more sales to preserve contribution.",
      "Calculate the equivalent volume that preserves reference contribution."
    ]
  },
  "lease-buy": {
    "es": [
      "Alquilar reduce la inversión inicial pero puede costar más con un uso prolongado.",
      "Compara el coste acumulado de ambas alternativas según duración."
    ],
    "ca": [
      "Llogar redueix la inversió inicial però pot costar més amb un ús prolongat.",
      "Compara el cost acumulat d’ambdues alternatives segons la durada."
    ],
    "en": [
      "Leasing reduces upfront investment but may cost more over extended use.",
      "Compare cumulative costs of both alternatives by duration."
    ]
  },
  "cash-buffer": {
    "es": [
      "La caja disponible puede agotarse antes de que lleguen nuevos cobros.",
      "Estima la cobertura de gasto que permite la reserva actual."
    ],
    "ca": [
      "La caixa disponible pot esgotar-se abans que arribin nous cobraments.",
      "Estima la cobertura de despesa que permet la reserva actual."
    ],
    "en": [
      "Available cash may run out before new collections arrive.",
      "Estimate the spending coverage provided by current cash reserves."
    ]
  },
  "channel-mix": {
    "es": [
      "Dos canales con ventas similares pueden aportar márgenes muy diferentes.",
      "Compara la contribución al desplazar ventas entre canales."
    ],
    "ca": [
      "Dos canals amb vendes similars poden aportar marges molt diferents.",
      "Compara la contribució en desplaçar vendes entre canals."
    ],
    "en": [
      "Channels with similar sales can produce very different margins.",
      "Compare contribution when shifting sales between channels."
    ]
  },
  "ramp-up": {
    "es": [
      "Una incorporación no produce toda su capacidad desde el primer día.",
      "Modeliza la productividad durante la incorporación y formación."
    ],
    "ca": [
      "Una incorporació no produeix tota la seva capacitat des del primer dia.",
      "Modelitza la productivitat durant la incorporació i formació."
    ],
    "en": [
      "New hires do not deliver full capacity from day one.",
      "Model productivity during onboarding and training."
    ]
  },
  "warranty": {
    "es": [
      "Las reclamaciones futuras pueden consumir el margen si no existe una provisión.",
      "Calcula la reserva esperada según la frecuencia y coste de reclamaciones."
    ],
    "ca": [
      "Les reclamacions futures poden consumir marge si no hi ha una provisió.",
      "Calcula la reserva esperada segons freqüència i cost de reclamacions."
    ],
    "en": [
      "Future claims can consume margin without an adequate provision.",
      "Calculate expected reserves from claim frequency and cost."
    ]
  },
  "stock-risk": {
    "es": [
      "La demanda y la reposición varían; una reserva fija puede resultar insuficiente.",
      "Simula escenarios de demanda para comparar roturas, cobertura y reserva."
    ],
    "ca": [
      "La demanda i reposició varien; una reserva fixa pot ser insuficient.",
      "Simula escenaris de demanda per comparar ruptures, cobertura i reserva."
    ],
    "en": [
      "Demand and replenishment vary; a fixed buffer may fall short.",
      "Simulate demand scenarios to compare stockouts, coverage and buffers."
    ]
  },
  "queue-risk": {
    "es": [
      "Las llegadas irregulares pueden saturar al equipo aunque la carga media sea asumible.",
      "Simula llegadas y atención para comparar las esperas bajo diferentes capacidades."
    ],
    "ca": [
      "Les arribades irregulars poden saturar l’equip encara que la càrrega mitjana sigui assumible.",
      "Simula arribades i atenció per comparar esperes amb diferents capacitats."
    ],
    "en": [
      "Uneven arrivals can overload teams even when average demand is manageable.",
      "Simulate arrivals and service to compare waiting times under different capacities."
    ]
  },
  "delivery-risk": {
    "es": [
      "Un plazo calculado solo con duraciones medias oculta el riesgo de retraso.",
      "Simula duraciones y costes posibles y compara el riesgo de incumplimiento."
    ],
    "ca": [
      "Un termini calculat només amb durades mitjanes oculta el risc de retard.",
      "Simula durades i costos possibles i compara el risc d’incompliment."
    ],
    "en": [
      "A deadline based only on average durations hides delay risk.",
      "Simulate possible durations and costs and compare deadline risk."
    ]
  },
  "business-stress": {
    "es": [
      "Una caída de capacidad puede coincidir con una subida de demanda.",
      "Prueba escenarios adversos simultáneos para valorar cobertura y exposición."
    ],
    "ca": [
      "Una caiguda de capacitat pot coincidir amb una pujada de demanda.",
      "Prova escenaris adversos simultanis per valorar cobertura i exposició."
    ],
    "en": [
      "A capacity loss can coincide with a demand surge.",
      "Test concurrent adverse scenarios to assess coverage and exposure."
    ]
  },
  "supplier-delay": {
    "es": [
      "Un retraso del proveedor puede paralizar una entrega comprometida.",
      "Compara el margen de seguridad con la distribución de retrasos posibles."
    ],
    "ca": [
      "Un retard del proveïdor pot paralitzar un lliurament compromès.",
      "Compara el marge de seguretat amb la distribució de retards possibles."
    ],
    "en": [
      "A supplier delay can disrupt a committed delivery.",
      "Compare the safety buffer with the distribution of possible delays."
    ]
  },
  "collections-risk": {
    "es": [
      "Varios cobros tardíos pueden coincidir y tensionar la liquidez.",
      "Compara la reserva de caja con escenarios de retrasos acumulados."
    ],
    "ca": [
      "Diversos cobraments tardans poden coincidir i tensionar la liquiditat.",
      "Compara la reserva de caixa amb escenaris de retards acumulats."
    ],
    "en": [
      "Several late payments may coincide and strain liquidity.",
      "Compare cash reserves with scenarios of cumulative payment delays."
    ]
  },
  "absence-risk": {
    "es": [
      "Un turno puede quedarse sin cobertura por varias ausencias simultáneas.",
      "Simula ausencias y compara la capacidad de sustitución."
    ],
    "ca": [
      "Un torn pot quedar-se sense cobertura per diverses absències simultànies.",
      "Simula absències i compara la capacitat de substitució."
    ],
    "en": [
      "A shift can lose coverage due to simultaneous absences.",
      "Simulate absences and compare replacement capacity."
    ]
  },
  "repair-risk": {
    "es": [
      "Las averías compiten por horas de mantenimiento limitadas.",
      "Compara las horas reservadas con la carga de reparación posible."
    ],
    "ca": [
      "Les avaries competeixen per hores de manteniment limitades.",
      "Compara les hores reservades amb la càrrega de reparació possible."
    ],
    "en": [
      "Breakdowns compete for limited maintenance hours.",
      "Compare reserved hours with potential repair workload."
    ]
  },
  "returns-risk": {
    "es": [
      "Un pico de devoluciones puede desbordar la capacidad de recepción.",
      "Simula el volumen de devoluciones y compara capacidad y pendientes."
    ],
    "ca": [
      "Un pic de devolucions pot desbordar la capacitat de recepció.",
      "Simula el volum de devolucions i compara capacitat i pendents."
    ],
    "en": [
      "A spike in returns can overwhelm receiving capacity.",
      "Simulate returns volume and compare capacity and outstanding work."
    ]
  },
  "outage-risk": {
    "es": [
      "Una interrupción larga puede superar la cobertura de respaldo contratada.",
      "Compara la duración de respaldo con la incertidumbre de las interrupciones."
    ],
    "ca": [
      "Una interrupció llarga pot superar la cobertura de suport contractada.",
      "Compara la durada de suport amb la incertesa de les interrupcions."
    ],
    "en": [
      "A prolonged outage can exceed contracted backup coverage.",
      "Compare backup duration with outage uncertainty."
    ]
  },
  "fx-risk": {
    "es": [
      "El tipo de cambio puede aumentar el coste de una compra antes de pagarla.",
      "Simula variaciones de divisa y compara la exposición con la reserva."
    ],
    "ca": [
      "El tipus de canvi pot augmentar el cost d’una compra abans de pagar-la.",
      "Simula variacions de divisa i compara l’exposició amb la reserva."
    ],
    "en": [
      "Exchange rates can increase purchase costs before payment.",
      "Simulate exchange-rate changes and compare exposure with reserves."
    ]
  },
  "event-risk": {
    "es": [
      "Una asistencia superior a la prevista puede comprometer el servicio del evento.",
      "Simula asistencia y compara capacidad disponible y demanda no cubierta."
    ],
    "ca": [
      "Una assistència superior a la prevista pot comprometre el servei de l’esdeveniment.",
      "Simula assistència i compara capacitat disponible i demanda no coberta."
    ],
    "en": [
      "Higher-than-expected attendance can compromise event service.",
      "Simulate attendance and compare available capacity and unmet demand."
    ]
  },
  "sales-bi": {
    "es": [
      "Los resultados agregados pueden ocultar mercados que no alcanzan objetivos.",
      "Compara periodos, mercados y objetivos para localizar desviaciones."
    ],
    "ca": [
      "Els resultats agregats poden ocultar mercats que no assoleixen objectius.",
      "Compara períodes, mercats i objectius per localitzar desviacions."
    ],
    "en": [
      "Aggregate results can hide markets missing their targets.",
      "Compare periods, markets and targets to identify variances."
    ]
  },
  "logistics-bi": {
    "es": [
      "Un buen indicador global puede esconder incumplimientos de un transportista o zona.",
      "Desglosa puntualidad, coste y excepciones por segmento operativo."
    ],
    "ca": [
      "Un bon indicador global pot ocultar incompliments d’un transportista o zona.",
      "Desglossa puntualitat, cost i excepcions per segment operatiu."
    ],
    "en": [
      "A strong overall KPI can hide failures by carrier or area.",
      "Break down punctuality, cost and exceptions by operational segment."
    ]
  },
  "profitability-bi": {
    "es": [
      "Los grupos con mayores ingresos no siempre son los más rentables.",
      "Separa ingresos, costes y contribución para comparar segmentos."
    ],
    "ca": [
      "Els grups amb més ingressos no sempre són els més rendibles.",
      "Separa ingressos, costos i contribució per comparar segments."
    ],
    "en": [
      "The highest-revenue groups are not necessarily the most profitable.",
      "Separate revenue, costs and contribution to compare segments."
    ]
  },
  "executive-bi": {
    "es": [
      "Dirección recibe indicadores dispersos y le cuesta decidir prioridades.",
      "Reúne ingresos, margen y servicio en una vista para orientar acciones."
    ],
    "ca": [
      "Direcció rep indicadors dispersos i li costa decidir prioritats.",
      "Reuneix ingressos, marge i servei en una vista per orientar accions."
    ],
    "en": [
      "Management receives fragmented indicators and struggles to set priorities.",
      "Combine revenue, margin and service in a view that supports action."
    ]
  },
  "funnel-bi": {
    "es": [
      "Una caída de conversión puede pasar inadvertida si solo se miran las ventas totales.",
      "Compara la conversión por periodo e identifica cuándo aparece la desviación."
    ],
    "ca": [
      "Una caiguda de conversió pot passar desapercebuda si només es miren les vendes totals.",
      "Compara la conversió per període i identifica quan apareix la desviació."
    ],
    "en": [
      "Falling conversion can go unnoticed if only total sales are monitored.",
      "Compare conversion by period and identify when deviations emerge."
    ]
  },
  "cash-bi": {
    "es": [
      "Los retrasos de cobro pueden crecer gradualmente sin verse en ingresos.",
      "Compara los plazos de cobro y localiza los periodos con deterioro."
    ],
    "ca": [
      "Els retards de cobrament poden créixer gradualment sense veure’s en ingressos.",
      "Compara els terminis de cobrament i localitza els períodes de deteriorament."
    ],
    "en": [
      "Payment delays can increase gradually without appearing in revenue.",
      "Compare collection times and identify deteriorating periods."
    ]
  },
  "quality-bi": {
    "es": [
      "Los registros incompletos perjudican informes y decisiones posteriores.",
      "Compara la completitud por periodo para priorizar la corrección."
    ],
    "ca": [
      "Els registres incomplets perjudiquen informes i decisions posteriors.",
      "Compara la completesa per període per prioritzar la correcció."
    ],
    "en": [
      "Incomplete records undermine reports and downstream decisions.",
      "Compare completeness by period to prioritise remediation."
    ]
  },
  "capacity-bi": {
    "es": [
      "La utilización media puede esconder periodos de saturación.",
      "Compara utilización y objetivo para identificar los periodos críticos."
    ],
    "ca": [
      "La utilització mitjana pot ocultar períodes de saturació.",
      "Compara utilització i objectiu per identificar els períodes crítics."
    ],
    "en": [
      "Average utilisation can hide periods of saturation.",
      "Compare utilisation against the target to identify critical periods."
    ]
  },
  "waste-bi": {
    "es": [
      "La merma puede aumentar antes de que el coste agregado lo haga evidente.",
      "Compara la merma por periodo para enfocar la investigación."
    ],
    "ca": [
      "La minva pot augmentar abans que el cost agregat ho faci evident.",
      "Compara la minva per període per enfocar la investigació."
    ],
    "en": [
      "Waste can rise before aggregate cost makes it obvious.",
      "Compare waste by period to focus the investigation."
    ]
  },
  "invoice-flow": {
    "es": [
      "Revisar todas las facturas manualmente consume capacidad para resolver excepciones.",
      "Aplica reglas de aprobación y separa operaciones rutinarias de casos dudosos."
    ],
    "ca": [
      "Revisar totes les factures manualment consumeix capacitat per resoldre excepcions.",
      "Aplica regles d’aprovació i separa operacions rutinàries de casos dubtosos."
    ],
    "en": [
      "Reviewing every invoice manually consumes capacity for resolving exceptions.",
      "Apply approval rules and separate routine transactions from uncertain cases."
    ]
  },
  "order-exceptions": {
    "es": [
      "Copiar datos entre sistemas retrasa la detección de problemas en pedidos.",
      "Verifica eventos de pedido y deriva excepciones según reglas."
    ],
    "ca": [
      "Copiar dades entre sistemes retarda la detecció de problemes en comandes.",
      "Verifica esdeveniments de comanda i deriva excepcions segons regles."
    ],
    "en": [
      "Copying data between systems delays detection of order issues.",
      "Validate order events and route exceptions according to rules."
    ]
  },
  "service-routing": {
    "es": [
      "La asignación manual puede llevar una solicitud al equipo incorrecto.",
      "Compara umbrales de asignación automática y carga de revisión humana."
    ],
    "ca": [
      "L’assignació manual pot portar una sol·licitud a l’equip incorrecte.",
      "Compara llindars d’assignació automàtica i càrrega de revisió humana."
    ],
    "en": [
      "Manual routing can send requests to the wrong team.",
      "Compare automatic routing thresholds and human review workload."
    ]
  },
  "agent-workflow": {
    "es": [
      "Preparar tareas rutinarias consume tiempo, pero decisiones sensibles requieren control.",
      "Simula preparación asistida, reglas y puntos de aprobación humana."
    ],
    "ca": [
      "Preparar tasques rutinàries consumeix temps, però decisions sensibles requereixen control.",
      "Simula preparació assistida, regles i punts d’aprovació humana."
    ],
    "en": [
      "Routine preparation takes time, but sensitive decisions require oversight.",
      "Simulate assisted preparation, rules and human approval points."
    ]
  },
  "ocr-review": {
    "es": [
      "Los campos extraídos de documentos pueden contener errores que afectan procesos posteriores.",
      "Compara los documentos aptos para procesamiento y los que deben revisarse."
    ],
    "ca": [
      "Els camps extrets de documents poden contenir errors que afecten processos posteriors.",
      "Compara documents aptes per processar i els que cal revisar."
    ],
    "en": [
      "Extracted document fields may contain errors that affect downstream processes.",
      "Compare documents eligible for processing with those requiring review."
    ]
  },
  "sync-retry": {
    "es": [
      "Una sincronización fallida puede quedar pendiente indefinidamente.",
      "Ajusta la política de reintentos y separa recuperaciones de escalados."
    ],
    "ca": [
      "Una sincronització fallida pot quedar pendent indefinidament.",
      "Ajusta la política de reintents i separa recuperacions d’escalats."
    ],
    "en": [
      "A failed synchronisation can remain outstanding indefinitely.",
      "Tune retry policy and separate recovered jobs from escalations."
    ]
  },
  "match-bank": {
    "es": [
      "Conciliar movimientos con diferencias sin control puede producir errores contables.",
      "Compara coincidencias dentro de tolerancia y diferencias que requieren revisión."
    ],
    "ca": [
      "Conciliar moviments amb diferències sense control pot produir errors comptables.",
      "Compara coincidències dins tolerància i diferències que requereixen revisió."
    ],
    "en": [
      "Reconciling transactions with uncontrolled differences can create accounting errors.",
      "Compare matches within tolerance and discrepancies requiring review."
    ]
  },
  "dedupe": {
    "es": [
      "Los registros duplicados deterioran la calidad; fusionarlos incorrectamente también.",
      "Compara umbrales de similitud y reserva revisión para coincidencias dudosas."
    ],
    "ca": [
      "Els registres duplicats deterioren la qualitat; fusionar-los incorrectament també.",
      "Compara llindars de similitud i reserva revisió per a coincidències dubtoses."
    ],
    "en": [
      "Duplicate records reduce quality; incorrect merges do too.",
      "Compare similarity thresholds and reserve review for uncertain matches."
    ]
  },
  "aging-alert": {
    "es": [
      "Avisar demasiado tarde reduce el tiempo disponible para resolver vencimientos.",
      "Ajusta la anticipación y compara el volumen de avisos y pendientes."
    ],
    "ca": [
      "Avisar massa tard redueix el temps disponible per resoldre venciments.",
      "Ajusta l’antelació i compara el volum d’avisos i pendents."
    ],
    "en": [
      "Late alerts reduce the time available to resolve upcoming deadlines.",
      "Tune alert lead time and compare alert and outstanding volumes."
    ]
  },
  "mail-routing": {
    "es": [
      "Los mensajes ambiguos pueden llegar al área equivocada.",
      "Compara la distribución automática con los mensajes enviados a revisión."
    ],
    "ca": [
      "Els missatges ambigus poden arribar a l’àrea equivocada.",
      "Compara la distribució automàtica amb els missatges enviats a revisió."
    ],
    "en": [
      "Ambiguous messages can reach the wrong department.",
      "Compare automatic routing with messages sent for review."
    ]
  },
  "approval-gate": {
    "es": [
      "Automatizar importes sensibles sin autorización puede debilitar los controles.",
      "Ajusta el límite delegado y deriva operaciones sensibles a aprobación."
    ],
    "ca": [
      "Automatitzar imports sensibles sense autorització pot debilitar els controls.",
      "Ajusta el límit delegat i deriva operacions sensibles a aprovació."
    ],
    "en": [
      "Automating sensitive amounts without authorisation can weaken controls.",
      "Tune delegated limits and route sensitive transactions for approval."
    ]
  },
  "batch-rpa": {
    "es": [
      "Los trámites largos pueden bloquear una cola de automatización.",
      "Compara la capacidad del lote con trámites completados y pendientes."
    ],
    "ca": [
      "Els tràmits llargs poden bloquejar una cua d’automatització.",
      "Compara la capacitat del lot amb tràmits completats i pendents."
    ],
    "en": [
      "Lengthy transactions can block an automation queue.",
      "Compare batch capacity with completed and outstanding transactions."
    ]
  },
  "sales-crm": {
    "es": [
      "Las oportunidades se enfrían cuando no tienen responsable ni siguiente acción.",
      "Centraliza el embudo y prioriza oportunidades según estado y capacidad."
    ],
    "ca": [
      "Les oportunitats es refreden quan no tenen responsable ni pròxima acció.",
      "Centralitza l’embut i prioritza oportunitats segons estat i capacitat."
    ],
    "en": [
      "Opportunities go cold without an owner and next action.",
      "Centralise the pipeline and prioritise opportunities by status and capacity."
    ]
  },
  "purchase-approvals": {
    "es": [
      "Las solicitudes de compra pierden trazabilidad al repartirse entre correos y sistemas.",
      "Compara solicitudes aprobables, escaladas y pendientes dentro del presupuesto."
    ],
    "ca": [
      "Les sol·licituds de compra perden traçabilitat en repartir-se entre correus i sistemes.",
      "Compara sol·licituds aprovables, escalades i pendents dins el pressupost."
    ],
    "en": [
      "Purchase requests lose traceability when scattered across email and systems.",
      "Compare approvable, escalated and outstanding requests within budget."
    ]
  },
  "service-workspace": {
    "es": [
      "Los casos pendientes crecen cuando no existe una cola priorizada.",
      "Organiza responsables y carga de trabajo según prioridad y capacidad."
    ],
    "ca": [
      "Els casos pendents creixen quan no hi ha una cua prioritzada.",
      "Organitza responsables i càrrega de treball segons prioritat i capacitat."
    ],
    "en": [
      "Backlogs grow when there is no prioritised queue.",
      "Organise ownership and workload by priority and capacity."
    ]
  },
  "fleet-assets": {
    "es": [
      "Reparar un activo repetidamente puede resultar más caro que renovarlo.",
      "Compara costes de mantenimiento, indisponibilidad y sustitución."
    ],
    "ca": [
      "Reparar un actiu repetidament pot resultar més car que renovar-lo.",
      "Compara costos de manteniment, indisponibilitat i substitució."
    ],
    "en": [
      "Repeated repairs can cost more than replacing an asset.",
      "Compare maintenance, downtime and replacement costs."
    ]
  },
  "lead-priority": {
    "es": [
      "El equipo comercial tiene tiempo limitado y no puede llamar a todos los contactos.",
      "Compara umbrales de prioridad y el volumen asignado a cada cola."
    ],
    "ca": [
      "L’equip comercial té temps limitat i no pot trucar a tots els contactes.",
      "Compara llindars de prioritat i volum assignat a cada cua."
    ],
    "en": [
      "Sales teams have limited time and cannot call every lead.",
      "Compare priority thresholds and volumes assigned to each queue."
    ]
  },
  "renewals": {
    "es": [
      "Una renovación próxima sin seguimiento puede terminar en pérdida de cliente.",
      "Identifica renovaciones dentro de la ventana de contacto y prioriza seguimiento."
    ],
    "ca": [
      "Una renovació pròxima sense seguiment pot acabar en pèrdua de client.",
      "Identifica renovacions dins la finestra de contacte i prioritza seguiment."
    ],
    "en": [
      "An upcoming renewal without follow-up may result in customer loss.",
      "Identify renewals within the contact window and prioritise follow-up."
    ]
  },
  "stale-quotes": {
    "es": [
      "Los presupuestos sin actividad pueden quedar olvidados en el embudo.",
      "Ajusta el límite de inactividad y separa presupuestos que requieren acción."
    ],
    "ca": [
      "Els pressupostos sense activitat poden quedar oblidats a l’embut.",
      "Ajusta el límit d’inactivitat i separa pressupostos que requereixen acció."
    ],
    "en": [
      "Inactive quotations can be forgotten in the pipeline.",
      "Tune inactivity limits and identify quotations requiring action."
    ]
  },
  "expenses": {
    "es": [
      "Los gastos sin autorización pueden dificultar el cierre contable.",
      "Compara el límite delegado con los gastos que requieren aprobación."
    ],
    "ca": [
      "Les despeses sense autorització poden dificultar el tancament comptable.",
      "Compara el límit delegat amb despeses que requereixen aprovació."
    ],
    "en": [
      "Unauthorised expenses can complicate period close.",
      "Compare delegated limits against expenses requiring approval."
    ]
  },
  "vendor-onboarding": {
    "es": [
      "Un proveedor con documentación incompleta puede iniciar actividad sin controles suficientes.",
      "Clasifica altas según controles requeridos y pendientes de revisión."
    ],
    "ca": [
      "Un proveïdor amb documentació incompleta pot iniciar activitat sense controls suficients.",
      "Classifica altes segons controls requerits i pendents de revisió."
    ],
    "en": [
      "A vendor with incomplete documentation may start operating without sufficient checks.",
      "Classify vendor onboarding by required checks and outstanding reviews."
    ]
  },
  "ticket-sla": {
    "es": [
      "Una incidencia sin responsable puede superar el plazo de servicio.",
      "Compara los plazos comprometidos y los casos que requieren escalado."
    ],
    "ca": [
      "Una incidència sense responsable pot superar el termini de servei.",
      "Compara terminis compromesos i casos que requereixen escalat."
    ],
    "en": [
      "An unowned ticket can breach its service deadline.",
      "Compare committed deadlines and tickets requiring escalation."
    ]
  },
  "asset-check": {
    "es": [
      "Los activos con inspecciones pendientes pueden seguir utilizándose sin revisión.",
      "Compara intervalos de inspección y activos pendientes de comprobar."
    ],
    "ca": [
      "Els actius amb inspeccions pendents poden continuar utilitzant-se sense revisió.",
      "Compara intervals d’inspecció i actius pendents de comprovar."
    ],
    "en": [
      "Assets with overdue inspections may remain in use without review.",
      "Compare inspection intervals and assets awaiting checks."
    ]
  },
  "stock-transfer": {
    "es": [
      "Autorizar traslados sin verificar el cupo puede comprometer el stock de origen.",
      "Compara solicitudes que cumplen el cupo con las que requieren aprobación."
    ],
    "ca": [
      "Autoritzar trasllats sense verificar la quota pot comprometre l’estoc d’origen.",
      "Compara sol·licituds que compleixen la quota amb les que requereixen aprovació."
    ],
    "en": [
      "Approving transfers without checking quotas may compromise source inventory.",
      "Compare requests within quota with those requiring approval."
    ]
  }
};
