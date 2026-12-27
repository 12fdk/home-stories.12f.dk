import type { UseCaseLocaleFile } from "../useCases";

// Español, con "tú" como en la App Store. Los términos de la app siguen la app
// en español: "artículo", "tarea", "nota", "documento". Reglas: src/i18n/useCases.ts.
const es: UseCaseLocaleFile = {
  locale: "es",
  ui: {
    home: "Inicio",
    useCases: "Casos de uso",
    trackHeading: "Qué anotar en el proyecto",
    stepsHeading: "Cómo montarlo en Home Stories",
    faqHeading: "Preguntas frecuentes",
    proNote:
      "Gratis para iPhone y iPad (iOS 17 o posterior). Sin cuenta, funciona sin conexión. Pro es una compra única opcional para el gráfico de presupuesto frente a real, recordatorios de tareas, exportación PDF, sincronización con iCloud y compartir proyectos.",
    heroCta: "Descarga Home Stories, gratis",
    footerHeading: "Empieza el proyecto hoy",
    footerBody:
      "Home Stories es un gestor de reformas gratis para iPhone y iPad. El presupuesto, las tareas, las fotos, las notas y los documentos están en un solo proyecto, en tu propio dispositivo.",
    footerCta: "Descarga Home Stories gratis en la App Store",
    otherHeading: "Otros casos de uso",
    moreInEnglish: "Más casos de uso (en inglés)",
    readingHeading: "Para leer más (en inglés)",
  },
  hub: {
    metaTitle: "App para controlar la reforma de casa | Home Stories",
    metaDescription:
      "Lleva la reforma en el iPhone y el iPad: presupuesto, tareas y fotos para la cocina, el baño, un piso antiguo o el mantenimiento de la casa.",
    h1: ["Una app,", "cada obra"],
    intro:
      "Home Stories reúne el presupuesto, las tareas, las fotos, las notas y los documentos de un proyecto en un solo sitio. Un proyecto puede ser una cocina, un baño, un piso antiguo que restauras habitación por habitación, o la larga lista de pequeñas reparaciones. Elige la obra que tienes entre manos.",
    imageAlt: "Planos de obra sobre un tablero de contrachapado con un caballete, un lápiz, un escalímetro y una taza de café",
    englishNote:
      "El desván, el sótano, la ampliación, el garaje, el jardín, el alquiler y los demás casos de uso están por ahora solo en inglés:",
    englishLink: "ver todos los casos de uso",
  },
  entries: [
    {
      slug: "kitchen-renovation",
      label: "Cocina nueva",
      h1: "Cocina nueva: controla el presupuesto, los gremios y las fotos",
      metaTitle: "Reformar la cocina: presupuesto y plazos | Home Stories",
      metaDescription:
        "Controla la reforma de tu cocina en el iPhone: precio de electrodomésticos y encimera, orden de los gremios, presupuestos y fotos antes y después.",
      imageAlt: "Una cocina con armarios nuevos blancos y encimera de piedra, con el suelo aún sin acabar",
      intro: [
        "Una cocina es la reforma con más partidas sueltas: armarios, encimera, electrodomésticos, fregadero, grifo, azulejos e iluminación, más el fontanero, el electricista y el instalador de cocinas. En Home Stories cada partida se convierte en un artículo con precio, y el total acumulado cuadra siempre.",
        "El orden pesa tanto como el dinero. El agua, el desagüe y la luz tienen que estar listos antes de que lleguen los armarios, y la encimera solo se mide cuando los armarios están colocados. Anota cada paso como tarea con fecha, y verás qué gremio espera al siguiente.",
        "Si eliges inducción, pregunta al electricista si tu cuadro eléctrico necesita un circuito nuevo. Su presupuesto va en el mismo proyecto.",
      ],
      track: [
        { title: "Cada producto con su precio", body: "Haz una foto del fregadero en la tienda o comparte el horno desde Safari. El precio, la tienda y una nota quedan en el artículo, y el artículo se suma al total." },
        { title: "La mano de obra aparte", body: "Anota lo que pagas al montador y al electricista como mano de obra. Así verás qué pesa más en el presupuesto: la instalación o el material." },
        { title: "Presupuesto y pedido de la encimera", body: "El presupuesto de la tienda de cocinas, el pedido de la encimera y el albarán se guardan como documentos en el proyecto." },
        { title: "El orden de los gremios", body: "Demolición, fontanería y electricidad, yeso y pintura, armarios, medición de la encimera, colocación de la encimera, frente de cocina, conexiones. Una tarea por paso." },
        { title: "Antes y después", body: "Fotografía la cocina vieja antes de que se desmonte. La comparación lado a lado al final es la foto que todo el mundo quiere ver." },
      ],
      steps: [
        "Crea un proyecto «Cocina» con una fecha de inicio y el presupuesto total en euros.",
        "Añade un artículo por cada bloque de armarios, electrodoméstico, encimera y grifo en cuanto los elijas.",
        "Anota el orden de los gremios como tareas con fecha límite.",
        "Registra cada pago como material, mano de obra o contratista.",
        "Haz fotos en cada fase. La cronología se construye sola.",
      ],
      screenshotAlt: "Lista de artículos en Home Stories: cada producto con su precio, sumados al total del proyecto",
      faq: [
        { q: "¿Puedo llevar el presupuesto de una cocina nueva en el iPhone?", a: "Sí. Crea un proyecto con un presupuesto y añade cada electrodoméstico, armario y grifo como artículo con precio. Home Stories lleva el total acumulado. La app es gratis, funciona sin conexión y no necesita cuenta." },
        { q: "¿Necesito algún permiso para una cocina nueva?", a: "Para cambiar una cocina, por lo general no. Si quieres derribar un muro de carga para abrir la cocina, necesitas un arquitecto o aparejador que lo calcule, y pregunta en tu ayuntamiento si hace falta una licencia de obra, una declaración responsable o una comunicación previa. Guarda el cálculo y la respuesta como documentos en el proyecto." },
        { q: "¿Me entero si la cocina se pasa de presupuesto?", a: "El total acumulado es gratis y siempre visible. El gráfico de presupuesto frente a real, que avisa del exceso, forma parte de la compra única Pro, opcional." },
      ],
      howToName: "Cómo montar un proyecto de cocina en Home Stories",
    },
    {
      slug: "bathroom-remodel",
      label: "Reformar el baño",
      h1: "Reformar el baño: planéalo de la demolición a la última baldosa",
      metaTitle: "Reformar el baño: plan y presupuesto | Home Stories",
      metaDescription:
        "Planifica la reforma del baño en iPhone y iPad: azulejos, sanitarios y mano de obra en un presupuesto, impermeabilización y secado como tareas.",
      imageAlt: "Una bañera nueva blanca en un baño en obras, con montantes de madera a la vista y tuberías de cobre en la pared",
      intro: [
        "Un baño es un espacio pequeño con un orden largo. Demolición, instalación de fontanería, solera, impermeabilización, tiempo de secado, azulejos y montaje deben ocurrir en ese orden, y la mayor parte del coste es trabajo que ya no se ve cuando los azulejos están puestos.",
        "Home Stories reúne los azulejos, los sanitarios y la mano de obra en un presupuesto, y el orden como tareas. El hábito clave: una foto de cada tubería y de la impermeabilización antes de que la pared se cierre. Esa foto te puede hacer falta dentro de cinco años.",
      ],
      track: [
        { title: "Fotos de lo que desaparece tras los azulejos", body: "Tuberías, impermeabilización, el sifón del desagüe, suelo radiante. Hazlas el mismo día y quedarán con fecha en la cronología." },
        { title: "Azulejos por metro cuadrado", body: "Azulejos, pegamento y lechada como artículos. Anota nombre, color y número de lote, para que una compra posterior coincida." },
        { title: "Sanitarios y papeleo", body: "Ducha, inodoro y lavabo como artículos, instrucciones y certificados de garantía como documentos." },
        { title: "El secado, como tarea", body: "La solera y la impermeabilización tienen que secar. Una tarea con fecha evita que el alicatador empiece un día demasiado pronto." },
        { title: "Fontanero y alicatador por separado", body: "Registra los pagos de cada gremio como mano de obra o contratista, y al final sabrás cuánto costó cada trabajo." },
      ],
      steps: [
        "Crea un proyecto «Baño» con una fecha de inicio y un presupuesto.",
        "Fotografía el baño antes de empezar la demolición.",
        "Añade azulejos, sanitarios y materiales como artículos con precio.",
        "Anota el orden como tareas, con el tiempo de secado como tarea propia.",
        "Fotografía las tuberías y la impermeabilización antes de que las paredes se cierren.",
      ],
      screenshotAlt: "Pantalla de proyecto en Home Stories con la cronología de fotos y tareas con tiempo registrado",
      faq: [
        { q: "¿Qué debo fotografiar durante una reforma de baño?", a: "Todo lo que los azulejos van a tapar: las tuberías de agua y desagüe, la impermeabilización, el sifón del desagüe y la electricidad cerca de la ducha. Esas fotos te servirán si más adelante hay una fuga." },
        { q: "¿Puedo guardar el número de lote de los azulejos en la app?", a: "Sí. Añade los azulejos como artículo y escribe nombre, color y número de lote en la nota. Lo necesitarás si un azulejo se raja y tienes que comprar más." },
        { q: "¿Home Stories es gratis para un solo baño?", a: "Sí. Proyectos, artículos, fotos, notas, documentos y tareas son gratis e ilimitados. Pro es una compra única opcional para el gráfico, los recordatorios, la exportación PDF, la sincronización con iCloud y compartir." },
      ],
      howToName: "Cómo montar una reforma de baño en Home Stories",
    },
    {
      slug: "fixer-upper",
      label: "Piso para reformar",
      h1: "¿Has comprado un piso para reformar? Ponlo a punto, proyecto por proyecto",
      metaTitle: "Reformar un piso antiguo por habitaciones | Home Stories",
      metaDescription:
        "Restaura un piso antiguo mientras vives en él: fotos de cada habitación el primer día, primero cubierta y humedades, luego un presupuesto por habitación.",
      imageAlt: "Una habitación vacía de una casa antigua recién comprada con luz de la mañana, paredes desnudas y una caja de mudanza",
      intro: [
        "Un piso antiguo no es una sola reforma. Son muchas, pequeñas, repartidas por unos años, mientras vives en él. El orden importa: las filtraciones, la seguridad y la calefacción primero, las habitaciones bonitas después.",
        "Si encargaste un informe técnico antes de comprar, es un buen comienzo: los defectos marcados como urgentes van en el primer proyecto. En Home Stories cada obra recibe su propio proyecto, con su presupuesto y sus fotos.",
        "Las casas antiguas pueden contener amianto, como la uralita. Encarga una revisión antes de demoler y guarda el informe en el proyecto.",
      ],
      track: [
        { title: "El estado de la casa el primer día", body: "Fotografía cada habitación antes de desembalar. Así verás siempre en qué estado compraste la casa." },
        { title: "Lo que hay que hacer ya y lo que puede esperar", body: "Un proyecto para lo urgente, proyectos aparte para las habitaciones que pueden esperar." },
        { title: "Lo que hay dentro de las paredes", body: "Si un profesional abre una pared o un suelo, fotografía lo que hay dentro y añade el coste nuevo como artículo." },
        { title: "Años de tickets", body: "Cada reparación y mejora con su ticket, en el proyecto al que pertenece. Útil si algún día vendes la casa." },
      ],
      steps: [
        "Crea un proyecto «Día uno» y fotografía cada habitación.",
        "Guarda el informe técnico como documento.",
        "Crea un proyecto «Urgente» para cubierta, humedades, electricidad y calefacción.",
        "Crea un proyecto por habitación para el trabajo que puede esperar.",
        "Añade cada sorpresa como artículo con foto.",
      ],
      screenshotAlt: "Lista de proyectos en Home Stories, cada proyecto con su presupuesto",
      faq: [
        { q: "¿Por dónde empiezo con un piso antiguo?", a: "Por lo que es peligroso o deja pasar agua: cubiertas, electricidad, calefacción. Lo estético viene después." },
        { q: "¿Cada habitación necesita su propio proyecto?", a: "Sí, si las habitaciones se reforman en momentos distintos. Cada proyecto tiene entonces su presupuesto, sus tareas y su cronología de fotos." },
        { q: "¿Puedo guardar años de datos de la reforma?", a: "Sí. Las copias locales y la exportación completa de datos son gratis. La sincronización con iCloud (Pro) mantiene los proyectos también en tus otros dispositivos." },
      ],
      howToName: "Cómo montar la reforma de un piso antiguo en Home Stories",
    },
    {
      slug: "home-repairs-and-maintenance",
      label: "Mantenimiento del hogar",
      h1: "Lleva un registro de las reparaciones y el mantenimiento de tu casa",
      metaTitle: "Mantenimiento del hogar – app para el iPhone | Home Stories",
      metaDescription:
        "Registra cada reparación y mantenimiento de tu casa: qué se hizo, quién, cuánto costó y cuándo hay que repetirlo. Con fotos y facturas.",
      imageAlt: "La puerta de entrada de una casa revocada con una escalera de madera apoyada en la pared, una caja de herramientas y guantes de trabajo en la acera",
      intro: [
        "Cada casa acumula una larga lista de pequeños trabajos: un grifo que gotea, el canalón, el mantenimiento de la caldera, una puerta que roza. Cada uno es pequeño, pero juntos son buena parte de lo que una casa cuesta al año.",
        "En Home Stories creas un proyecto de mantenimiento para la casa, con cada reparación como tarea y cada gasto como artículo. Si algo se vuelve a estropear, verás quién lo hizo la última vez y cuánto cobró.",
      ],
      track: [
        { title: "Cada trabajo como tarea", body: "Lo que hay que hacer, con una fecha. Las tareas completadas quedan en el registro." },
        { title: "Quién lo hizo", body: "Una nota con el nombre y el teléfono del profesional, junto al trabajo que hizo." },
        { title: "Lo que se repite", body: "Revisar la caldera, limpiar el canalón, probar los detectores de humo. Crea la tarea para la próxima vez en cuanto termines esta." },
        { title: "Gastos del año", body: "Cada reparación como artículo, para tener el total anual cuando prepares el presupuesto de mantenimiento del año que viene." },
      ],
      steps: [
        "Crea un proyecto «Mantenimiento» para la casa.",
        "Añade cada reparación o mantenimiento como tarea con una fecha.",
        "Registra los costes como artículo.",
        "Guarda la factura como documento y al profesional en una nota.",
      ],
      screenshotAlt: "Lista de tareas en Home Stories con fechas límite y tiempo registrado",
      faq: [
        { q: "¿Cómo creo un plan de mantenimiento para mi casa?", a: "Crea un proyecto para la casa. Anota el mantenimiento fijo como tareas con fecha, como la caldera, los canalones y los detectores de humo, y cada reparación con su precio como artículo. La factura se guarda como documento." },
        { q: "¿La app me recuerda el próximo mantenimiento?", a: "Las tareas con fecha límite son gratis. Los recordatorios de esas tareas forman parte de la compra única Pro, opcional." },
        { q: "¿Puedo ver qué toca sin abrir la app?", a: "Sí. Los widgets gratis de la pantalla de inicio muestran el avance del presupuesto y lo que viene después." },
      ],
      howToName: "Cómo montar un registro de mantenimiento de tu casa en Home Stories",
    },
    {
      slug: "renovating-with-a-partner",
      label: "Reformar en pareja",
      h1: "Reformar en pareja desde un único proyecto compartido",
      metaTitle: "Reformar en pareja – app para parejas | Home Stories",
      metaDescription:
        "Comparte un proyecto de reforma con tu pareja (Pro): el mismo presupuesto, tareas, artículos y fotos en cada iPhone y iPad, al día por iCloud.",
      imageAlt: "Una mujer en una habitación a medio reformar mirando notas en la pared desnuda",
      intro: [
        "La mayoría de las discusiones durante una reforma giran en torno a dinero que nadie anotó y decisiones de las que el otro no sabía nada. Un proyecto compartido evita muchas.",
        "Con Pro compartes un proyecto de Home Stories con tu pareja o tu familia. Los dos veis el mismo presupuesto, las mismas tareas, artículos y fotos, y los cambios llegan por iCloud al teléfono del otro.",
      ],
      track: [
        { title: "Un presupuesto", body: "Los dos anotáis lo que pagáis. El total acumulado cuadra, incluso después de un sábado en la tienda de bricolaje." },
        { title: "Quién hace qué", body: "Tareas con fecha, para que la lista esté clara para los dos." },
        { title: "Las decisiones en un sitio", body: "Los dos compartís productos desde Safari al proyecto y decidís juntos, con el precio delante." },
        { title: "Vuestro propio iCloud", body: "Compartir va por iCloud. No hay cuenta ni servidor nuestro en medio." },
      ],
      steps: [
        "Crea el proyecto y fija el presupuesto entre los dos.",
        "Pásate a Pro (una sola compra, con En familia incluido).",
        "Comparte el proyecto con tu pareja.",
        "Añade artículos, pagos y fotos por el camino.",
      ],
      screenshotAlt: "Lista de tareas en Home Stories con fechas límite y tiempo registrado",
      faq: [
        { q: "¿Mi pareja y yo podemos usar el mismo proyecto de reforma?", a: "Sí, con Pro. Al compartir el proyecto invitas a una pareja o un familiar, y todos veis por iCloud las mismas tareas, artículos y fotos." },
        { q: "¿Tenemos que comprar Pro los dos?", a: "Pro es una sola compra compatible con En familia, así que las personas de tu grupo familiar de Apple también lo tienen." },
        { q: "¿Compartir necesita una cuenta?", a: "No. No hay cuenta de Home Stories. Compartir y sincronizar va por vuestro propio iCloud." },
      ],
      howToName: "Cómo compartir un proyecto de reforma con tu pareja en Home Stories",
    },
  ],
};

export default es;