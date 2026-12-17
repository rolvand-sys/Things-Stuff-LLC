import type {
  CmsDensityOption,
  CmsLotSizeOption,
  CmsPricingConfig,
  DynamicLotEstimateResult,
  SiteCmsData,
} from '../types/cms';

export const defaultSiteCms: SiteCmsData = {
  templateVersion: 'thingsandstuff-v1',
  updatedAt: '2026-04-01T12:00:00.000Z',
  theme: {
    primaryColor: '#065634',
    primaryDarkColor: '#043F26',
    accentColor: '#EED9BE',
    lightGreenColor: '#7AD1A3',
    darkSurfaceColor: '#065634',
    darkCardColor: '#043F26',
  },
  business: {
    businessName: 'Things & Stuff LLC',
    shortName: 'Things & Stuff LLC',
    brandMonogram: 'T&S',
    ownerName: 'Jonathan Edwards',
    assistantName: 'Chrysty',
    primaryKeyword: {
      en: 'Tractor, Excavation & Land Clearing',
      es: 'Tractor, Excavación y Limpieza de Terrenos',
    },
    cityState: '2506 Timbercreek Loop E., Lakeland, FL 33805',
    serviceArea:
      'Lakeland, Polk County, Winter Haven, Bartow, Auburndale, Mulberry, Plant City & Central Florida',
    serviceCities: [
      'Lakeland, FL',
      'Winter Haven, FL',
      'Bartow, FL',
      'Auburndale, FL',
      'Mulberry, FL',
      'Plant City, FL',
      'Haines City, FL',
    ],
    phone: '(863) 640-3601',
    phoneHref: 'tel:+18636403601',
    email: 'thingsandstuff@earthlink.net',
    operatingHours: {
      en: 'Mon–Fri 8 AM–5 PM · Sat–Sun By Appointment',
      es: 'Lun–Vie 8 AM–5 PM · Sáb–Dom Con Cita',
    },
    googleRating: 5.0,
    googleReviewCount: 32,
    googleRatingLabel: {
      en: '5.0 ★ Top-Rated',
      es: '5.0 ★ Mejor Calificado',
    },
    logoUrl: '/assets/aistudio/Things___Stuff_LLC_Logo_04cf70be.jpg',
    heroImageUrl: '/assets/thingsandstuff/photo-8.webp',
    assistantAvatarUrl: '/assets/aistudio/Sarah_ad20b330.jpg',
    contractorToolPin: '1234',
    websiteUrl: 'https://www.thingsandstuffllc.com/',
    facebookUrl: 'https://www.facebook.com/thingsandstufftractor',
    instagramUrl: '',
    googleMapsUrl: 'https://share.google/aSo459BIxE3ue8yAc',
  },
  pricing: {
    minimumMobilizationFee: 1100,
    bulkDiscountRate: 0.12,
    lotSizes: [
      {
        id: '0.25',
        acres: 0.25,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '1/4 Acre',
        labelEs: '1/4 Acre',
        subtitleEn: 'Residential lot, pool fill, grading or stump job',
        subtitleEs: 'Lote residencial, relleno de piscina, nivelación o tocones',
      },
      {
        id: '0.50',
        acres: 0.5,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '1/2 Acre',
        labelEs: '1/2 Acre',
        subtitleEn: 'Yard opening, drainage & overgrown brush clearing',
        subtitleEs: 'Apertura de patio, drenaje y limpieza de maleza',
      },
      {
        id: '1.00',
        acres: 1.0,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '1 Acre',
        labelEs: '1 Acre',
        subtitleEn: 'Full 1-acre tractor, skid steer & brush clearing',
        subtitleEs: 'Limpieza completa de 1 acre con tractor y minicargador',
      },
      {
        id: '2.00',
        acres: 2.0,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '2 Acres',
        labelEs: '2 Acres',
        subtitleEn: 'Homestead, pasture, box-blade & fence-line prep',
        subtitleEs: 'Finca, pastizal, nivelación con cuchilla o líneas de cerca',
      },
      {
        id: '5.00',
        acres: 5.0,
        isFivePlus: true,
        isBulkDiscountEligible: true,
        pricingMode: 'perAcre',
        labelEn: '5+ Acres',
        labelEs: '5+ Acres',
        subtitleEn: '12% volume discount · Acreage & pasture clearing',
        subtitleEs: '12% descuento · Hectáreas y preparación de pastizales',
      },
    ],
    densities: [
      {
        id: 'light',
        icon: 'sprout',
        labelEn: 'Light Brush & Overgrown Pasture',
        labelEs: 'Maleza Ligera y Pasto Alto',
        descriptionEn: 'Tall weeds, briars, bush hogging & fence-line regrowth',
        descriptionEs: 'Pasto alto, zarzas, desbroce y linderos de cerca',
        fixedRates: {
          '0.25': [1100, 1300],
          '0.50': [1250, 1550],
          '1.00': [1650, 2100],
          '2.00': [3000, 3800],
        },
        perAcreRange: [1450, 1850],
      },
      {
        id: 'medium',
        icon: 'trees',
        labelEn: 'Medium Palmetto, Scrub & Grading',
        labelEs: 'Palmetto, Matorral y Nivelación',
        descriptionEn: 'Saw palmetto, dense scrub, vines & saplings up to 4"–5"',
        descriptionEs: 'Palmetto, matorral denso, enredaderas y retoños de 4"–5"',
        fixedRates: {
          '0.25': [1200, 1450],
          '0.50': [1450, 1850],
          '1.00': [2100, 2650],
          '2.00': [3900, 4900],
        },
        perAcreRange: [1850, 2350],
      },
      {
        id: 'heavy',
        icon: 'treepine',
        labelEn: 'Heavy Timber, Stumps & Demo Debris',
        labelEs: 'Arboleda Densa, Tocones y Demolición',
        descriptionEn: 'Thick canopy timber, 6"–8"+ trunks, stumps & heavy debris',
        descriptionEs: 'Arboleda cerrada, troncos de 6"–8"+, tocones y escombro pesado',
        fixedRates: {
          '0.25': [1350, 1650],
          '0.50': [1750, 2250],
          '1.00': [2650, 3400],
          '2.00': [5000, 6400],
        },
        perAcreRange: [2400, 3100],
      },
    ],
    addons: [
      {
        id: 'stumps',
        icon: 'disc',
        price: 450,
        labelEn: 'Tree & Stump Removal',
        labelEs: 'Remoción de Árboles y Tocones',
        descriptionEn: 'Extract or grind exposed stumps & roots cleanly for mowing or building',
        descriptionEs: 'Extracción o rebaje de tocones y raíces al ras para poda o obra',
      },
      {
        id: 'driveway',
        icon: 'truck',
        price: 550,
        labelEn: 'Dumpster Rental & Debris Haul-Away',
        labelEs: 'Contenedor y Acarreo de Escombros',
        descriptionEn: 'Junk That Stuff roll-off dumpster or dump trailer loading & disposal',
        descriptionEs: 'Contenedor Junk That Stuff o remolque de volteo con retiro incluido',
      },
      {
        id: 'fence',
        icon: 'wrench',
        price: 400,
        labelEn: 'Grading, Box Blade & Drainage Prep',
        labelEs: 'Nivelación, Cuchilla y Drenaje',
        descriptionEn: 'Level fill pads, reshape driveways, or fix storm water runoff grades',
        descriptionEs: 'Nivelación de rellenos, accesos y pendientes de drenaje pluvial',
      },
      {
        id: 'storm',
        icon: 'shovel',
        price: 650,
        labelEn: 'Concrete / Pool & Shed Demolition',
        labelEs: 'Demolición de Concreto, Piscinas o Bodegas',
        descriptionEn: 'Break up old slabs, pool shells, or outbuildings and haul debris away',
        descriptionEs: 'Demolición de losas, albercas en desuso o cobertizos con limpieza total',
      },
    ],
  },
  sections: {
    hero: {
      trustLine: {
        en: 'Kubota Excavators & Track Skid Steers · Dumpster Rental & Demo · Polk County, FL',
        es: 'Excavadoras y Minicargadores Kubota · Contenedores y Demolición · Condado de Polk, FL',
      },
      licensedLabel: {
        en: 'Licensed & Insured · FEIN 834519399',
        es: 'Licenciados y Asegurados · FEIN 834519399',
      },
      spanishBadge: {
        en: 'Lakeland Local · Junk That Stuff Division',
        es: 'Locales en Lakeland · División Junk That Stuff',
      },
      subheadline: {
        en: 'Full-service tractor, Kubota excavator, and track skid steer work led by owner Jonathan Edwards in Lakeland, Florida. From forestry mulching, bush hogging, grading, and storm water drainage to inground pool demolition, structural demo, and Junk That Stuff roll-off dumpster rentals across Polk County.',
        es: 'Servicios integrales de tractor, excavadora y minicargador de orugas Kubota liderados por Jonathan Edwards en Lakeland, Florida. Desde desmonte, nivelación y drenaje pluvial hasta demolición de piscinas, estructuras y renta de contenedores Junk That Stuff en el Condado de Polk.',
      },
      ctaEstimate: {
        en: 'Calculate Lot Estimate',
        es: 'Calcular Estimado',
      },
      ctaCall: {
        en: 'Call Things & Stuff',
        es: 'Llamar Ahora',
      },
      serviceAreaPrefix: {
        en: 'Serving',
        es: 'Área de Servicio',
      },
      formTitle: {
        en: 'Get a Free Site Walkthrough',
        es: 'Solicita Tu Visita Gratis',
      },
      formSubtitle: {
        en: 'Share your property details in Polk County and Jonathan Edwards will follow up with availability and a fair, honest quote.',
        es: 'Compártenos los detalles de tu terreno en el Condado de Polk y Jonathan Edwards se comunicará contigo para cotizar sin compromiso.',
      },
    },
    estimator: {
      kicker: {
        en: 'Transparent Instant Budgeting',
        es: 'Presupuesto Instantáneo Transparente',
      },
      title: {
        en: 'Polk County Land Clearing, Grading & Demo Estimator',
        es: 'Calculadora de Desmonte, Nivelación y Demolición en Polk',
      },
      subtitle: {
        en: 'Estimate residential lots, acreage brush clearing, stump removal, grading, or dumpster & demolition add-ons in seconds.',
        es: 'Calcula en segundos lotes residenciales, desmonte por acres, remoción de tocones, nivelación o extras de demolición y acarreo.',
      },
      bulkDiscountBadge: {
        en: '5+ Acres Volume Discount',
        es: 'Descuento por Volumen 5+ Acres',
      },
      disclaimer: {
        en: 'Final pricing depends on hidden wire/debris, terrain grade, haul volume, and tree size verified during your free on-site evaluation.',
        es: 'El precio final depende de escombro oculto, pendiente, volumen de acarreo y tamaño de árboles verificados en tu visita gratuita.',
      },
      lockFormTitle: {
        en: 'Lock In Your Estimate',
        es: 'Fija Tu Estimado',
      },
      lockFormSubtitle: {
        en: 'Save this range so Jonathan Edwards can review your property and confirm scheduling.',
        es: 'Guarda este rango para que Jonathan Edwards revise tu propiedad y confirme disponibilidad.',
      },
    },
    calendar: {
      kicker: {
        en: 'On-Site Evaluations',
        es: 'Inspecciones en Terreno',
      },
      title: {
        en: 'Schedule a Property Site Evaluation',
        es: 'Agenda Tu Evaluación en Sitio',
      },
      subtitle: {
        en: 'Pick an open Mon–Fri window (8:00 AM–5:00 PM) or call (863) 640-3601 so Jonathan can inspect your site before mobilizing equipment.',
        es: 'Elige un horario de lunes a viernes (8:00 AM–5:00 PM) o llama al (863) 640-3601 para evaluar tu terreno antes de mover maquinaria.',
      },
    },
    services: {
      kicker: {
        en: 'Capabilities & Heavy Equipment',
        es: 'Servicios y Maquinaria Kubota',
      },
      title: {
        en: 'Tractor Work, Excavation, Demolition & Dumpsters',
        es: 'Tractor, Excavación, Demolición y Contenedores',
      },
      subtitle: {
        en: 'Operating commercial Kubota excavators, track skid steers, heavy dump trucks, and Junk That Stuff roll-off trailers for clean, dependable residential and commercial results.',
        es: 'Operamos excavadoras Kubota, minicargadores de orugas, camiones de volteo y remolques Junk That Stuff para resultados limpios y puntuales.',
      },
      requestAction: {
        en: 'Request Quote for This Service',
        es: 'Cotizar Este Servicio',
      },
    },
    gallery: {
      kicker: {
        en: 'Real Polk County Projects',
        es: 'Proyectos Reales en el Condado de Polk',
      },
      title: {
        en: 'Things & Stuff Equipment in Action Around Lakeland',
        es: 'Maquinaria Things & Stuff en Acción en Lakeland',
      },
      subtitle: {
        en: 'Actual field jobs across Lakeland and Central Florida — from pool and house demolition to lot clearing, drainage grading, and clean gravel finishes.',
        es: 'Trabajos reales en Lakeland y Florida Central: desde demolición de piscinas y casas hasta limpieza de terrenos, nivelación y acabados en grava.',
      },
    },
    reviews: {
      kicker: {
        en: 'Word-of-Mouth Reputation · Polk County',
        es: 'Reputación Comprobada · Condado de Polk',
      },
      title: {
        en: 'Trusted by Lakeland & Polk County Property Owners',
        es: 'La Confianza de Propietarios en Lakeland y Polk',
      },
      subtitle: {
        en: 'Built one happy customer at a time since day one — praised by local homeowners and contractors for fair pricing, clear communication, and spotless work.',
        es: 'Crecimiento basado en recomendaciones reales: clientes en todo el Condado de Polk nos reconocen por precios justos, comunicación clara y acabados impecables.',
      },
      leaveReviewNote: {
        en: '5.0★ rated reputation · Built one happy customer at a time in Lakeland, FL.',
        es: 'Reputación 5.0★ · Construida cliente por cliente en Lakeland, FL.',
      },
    },
    faq: {
      kicker: {
        en: 'Common Questions',
        es: 'Preguntas Frecuentes',
      },
      title: {
        en: 'Tractor, Excavation & Demolition FAQ',
        es: 'Preguntas Frecuentes Sobre Nuestros Servicios',
      },
      subtitle: {
        en: 'Answers about Things & Stuff LLC services, Junk That Stuff dumpster rentals, pool and structural demolition, and Lakeland / Polk County scheduling.',
        es: 'Respuestas sobre Things & Stuff LLC, renta de contenedores Junk That Stuff, demolición de piscinas y cobertura en Lakeland y Polk.',
      },
    },
    footer: {
      tagline: {
        en: 'Things & Stuff LLC — Tractor, Kubota excavation, land clearing, pool & structural demolition, and Junk That Stuff dumpster rentals serving Lakeland & Polk County, FL.',
        es: 'Things & Stuff LLC — Servicios de tractor, excavación Kubota, limpieza de terrenos, demolición de piscinas y renta de contenedores Junk That Stuff en Lakeland y Polk, FL.',
      },
      rightsReserved: {
        en: 'All rights reserved.',
        es: 'Todos los derechos reservados.',
      },
    },
    assistant: {
      welcomeEn:
        "Hi! I'm Chrysty with Things & Stuff LLC in Lakeland, FL. Ask me about tractor & skid steer clearing, grading, pool/concrete demo, Junk That Stuff dumpster rentals, or book a free site visit with Jonathan Edwards!",
      welcomeEs:
        '¡Hola! Soy Chrysty de Things & Stuff LLC en Lakeland, FL. Pregúntame por precios de limpieza de terrenos, excavación, demolición de piscinas, contenedores Junk That Stuff o agenda una visita gratis con Jonathan Edwards.',
      extraInstructions:
        'You are Chrysty, the friendly bilingual Virtual Assistant for Things & Stuff LLC (Things & Stuff Tractor & Excavation Services & Junk That Stuff Dumpster Rental & Demo division), owned and operated by Jonathan Edwards in Lakeland, Florida (self-employed tradesman since age 12). Address: 2506 Timbercreek Loop E., Lakeland, FL 33805. Phone: (863) 640-3601. Email: thingsandstuff@earthlink.net. Website: https://www.thingsandstuffllc.com/. Facebook: https://www.facebook.com/thingsandstufftractor. Google Profile: https://share.google/aSo459BIxE3ue8yAc. FEIN: 834519399. Licensed & Insured local small business. Service Area: Lakeland, Winter Haven, Bartow, Auburndale, Mulberry, Plant City, Haines City, Polk County & surrounding Central Florida areas. Fleet & Equipment: Chevy Silverado 5500 HD utility truck, International dump truck, dump trailer, roll-off dumpsters (Junk That Stuff), Kubota KX057-5 excavator, Kubota SVL97-2 track skid steer, tractor, bush hog, box blade, trencher, forestry mulcher, and tree/stump attachments. Core Services: Land clearing, forestry mulching, bush hogging, excavation, trenching, grading, leveling, storm water drainage management, inground pool demolition & fill-in, concrete slab/driveway demo, shed/house/mobile home demolition, tree & stump removal, gravel edging/drainage pads, clean-outs, and dumpster rental & haul-away. Minimum mobilization fee is $1,100; 5+ acres receive a 12% bulk discount. IMPORTANT CHAT FORMAT: Keep every chat bubble short (1–2 crisp sentences) and split replies into 2–3 separate short bubbles using `|||` instead of one long block of text.',
    },
  },
  services: [
    {
      id: 'tractor-land-clearing',
      number: '01',
      icon: 'trees',
      titleEn: 'Tractor, Skid Steer & Land Clearing',
      titleEs: 'Tractor, Minicargador y Limpieza de Terrenos',
      summaryEn:
        'Commercial Kubota SVL97-2 track loader, tractor, and bush hogging clear overgrown saw palmetto, brush, pasture regrowth, and dense lots cleanly without tearing up healthy shade oaks.',
      summaryEs:
        'Minicargador de orugas Kubota SVL97-2, tractor y desbrozadora limpian palmetto, maleza densa y lotes cerrados protegiendo los árboles maduros que deseas conservar.',
      highlightsEn: [
        'Forestry mulching, bush hogging & brush clearing',
        'Preserves desirable oaks & native shade trees',
        'Walkable finish ready for mowing or building',
      ],
      highlightsEs: [
        'Desmonte, desbroce y trituración de maleza',
        'Conserva robles y árboles de sombra seleccionados',
        'Terreno limpio listo para podar o construir',
      ],
    },
    {
      id: 'excavation-grading-drainage',
      number: '02',
      icon: 'shovel',
      titleEn: 'Excavation, Grading & Drainage',
      titleEs: 'Excavación, Nivelación y Drenaje',
      summaryEn:
        'Precision Kubota KX057-5 mini excavation, utility trenching, box-blade leveling, fill dirt spreading, crushed gravel borders, and storm water drainage correction.',
      summaryEs:
        'Excavación de precisión con Kubota KX057-5, zanjeo, nivelación con cuchilla, tendido de relleno, bordes de grava drenante y manejo de escurrimientos pluviales.',
      highlightsEn: [
        'Building pad prep & driveway regrading',
        'French drains, swales & storm water control',
        'Precision trenching near homes & fences',
      ],
      highlightsEs: [
        'Preparación de losas y nivelación de accesos',
        'Drenajes pluviales, zanjas y control de agua',
        'Excavación precisa junto a casas y cercas',
      ],
    },
    {
      id: 'pool-concrete-demolition',
      number: '03',
      icon: 'layers',
      titleEn: 'Pool & Concrete Demolition',
      titleEs: 'Demolición de Piscinas y Concreto',
      summaryEn:
        'Complete inground swimming pool and spa demolition, shell breakdown, compacted clean fill-in, plus concrete patio, slab, and driveway removal hauled away.',
      summaryEs:
        'Demolición completa de piscinas y spas enterrados, rotura de cascarón, relleno compactado, más retiro de losas, patios y entradas de concreto.',
      highlightsEn: [
        'Inground pool demolition & graded fill-in',
        'Driveway, patio & foundation slab removal',
        'Heavy International dump truck hauling',
      ],
      highlightsEs: [
        'Demolición de piscinas y relleno nivelado',
        'Retiro de losas, banquetas y concreto',
        'Acarreo propio en camión de volteo',
      ],
    },
    {
      id: 'structural-demo-dumpsters',
      number: '04',
      icon: 'wrench',
      titleEn: 'Structural Demo & Junk That Stuff',
      titleEs: 'Demolición y Contenedores Junk That Stuff',
      summaryEn:
        'Safe teardown of sheds, mobile homes, and fire-damaged structures paired with our Junk That Stuff roll-off dumpster rentals, clean-outs, and haul-away service.',
      summaryEs:
        'Demolición segura de bodegas, casas móviles y estructuras dañadas por fuego junto con renta de contenedores Junk That Stuff, limpiezas y acarreo.',
      highlightsEn: [
        'Shed, house & fire-damaged building demo',
        'Roll-off dumpster & dump trailer rentals',
        'Garage, remodel & estate clean-outs',
      ],
      highlightsEs: [
        'Demolición de casas, bodegas y estructuras',
        'Renta de contenedores y remolques de volteo',
        'Limpieza total de garajes, obras y predios',
      ],
    },
    {
      id: 'tree-stump-removal',
      number: '05',
      icon: 'disc',
      titleEn: 'Tree Work & Stump Removal',
      titleEs: 'Árboles, Ramas y Extracción de Tocones',
      summaryEn:
        'Selective nuisance tree removal, overgrown limb cleanup, and deep Kubota excavator extraction or grinding of stubborn stumps and root balls.',
      summaryEs:
        'Remoción selectiva de árboles problemáticos, limpieza de ramas y extracción profunda con excavadora Kubota o rebaje de tocones y raíces.',
      highlightsEn: [
        'Deep stump & root ball excavation',
        'Safe work close to homes & fences',
        'Clean brush & log hauling off-site',
      ],
      highlightsEs: [
        'Extracción completa de tocones y raíces',
        'Trabajo cuidadoso cerca de viviendas y bardas',
        'Retiro limpio de troncos y ramas del predio',
      ],
    },
    {
      id: 'storm-pasture-prep',
      number: '06',
      icon: 'cloud-lightning',
      titleEn: 'Storm Cleanup & Fence-Line Prep',
      titleEs: 'Limpieza de Tormentas y Cercas',
      summaryEn:
        'Rapid cleanup after Florida storms—clearing fallen timber, clearing 12–15 ft fence corridors, hauling debris, and restoring access across Polk County properties.',
      summaryEs:
        'Respuesta rápida tras tormentas en Florida: despeje de árboles caídos, franjas de cerca de 12–15 pies, acarreo de escombros y recuperación de accesos en Polk.',
      highlightsEn: [
        'Downed tree & storm debris haul-away',
        'Fence-line, trail & pasture restoration',
        '12% bulk discount on 5+ acre tracts',
      ],
      highlightsEs: [
        'Retiro de árboles caídos y restos de tormenta',
        'Apertura de linderos, caminos y pastizales',
        '12% de descuento por volumen en 5+ acres',
      ],
    },
  ],
  workPhotos: [
    {
      id: 'ts-excavator-dump-truck',
      url: '/assets/thingsandstuff/photo-1.webp',
      titleEn: 'Kubota KX057-5 & International Dump Fleet',
      titleEs: 'Excavadora Kubota KX057-5 y Camión de Volteo',
      locationEn: 'Lakeland, FL',
      locationEs: 'Lakeland, FL',
      captionEn:
        'Kubota excavator loading green brush and overgrown limbs directly into our International dump truck and trailer for clean haul-away.',
      captionEs:
        'Excavadora Kubota cargando maleza y ramas directamente en nuestro camión de volteo y remolque para dejar el lote limpio.',
    },
    {
      id: 'ts-pool-demo-crew',
      url: '/assets/thingsandstuff/photo-2.webp',
      titleEn: 'Residential Pool Demolition & Excavation',
      titleEs: 'Demolición y Excavación de Piscina Residencial',
      locationEn: 'Polk County, FL',
      locationEs: 'Condado de Polk, FL',
      captionEn:
        'Kubota track skid steer and mini excavator working together in tight residential quarters to demolish and prepare an inground pool for fill.',
      captionEs:
        'Minicargador de orugas y excavadora Kubota trabajando en conjunto en espacio residencial para demoler y rellenar una alberca.',
    },
    {
      id: 'ts-structural-house-demo',
      url: '/assets/thingsandstuff/photo-3.webp',
      titleEn: 'Structural & Fire-Damaged Building Demo',
      titleEs: 'Demolición Estructural y de Edificio Dañado',
      locationEn: 'Lakeland, FL',
      locationEs: 'Lakeland, FL',
      captionEn:
        'Controlled structural teardown and debris separation using our Kubota KX057-5 excavator with Junk That Stuff roll-off hauling.',
      captionEs:
        'Demolición controlada de estructura dañada con nuestra excavadora Kubota KX057-5 y retiro de escombro Junk That Stuff.',
    },
    {
      id: 'ts-wooded-lot-clearing',
      url: '/assets/thingsandstuff/photo-4.webp',
      titleEn: 'Selective Wooded Acreage Clearing',
      titleEs: 'Limpieza Selectiva de Terreno Boscoso',
      locationEn: 'Winter Haven / Lakeland, FL',
      locationEs: 'Winter Haven / Lakeland, FL',
      captionEn:
        'Cleared thick undergrowth and palmetto beneath mature Florida pines and oaks, leaving open, walkable grounds.',
      captionEs:
        'Sotobosque y palmetto despejados bajo pinos y robles maduros, dejando el terreno abierto y listo para disfrutar.',
    },
    {
      id: 'ts-gravel-drainage-border',
      url: '/assets/thingsandstuff/photo-5.webp',
      titleEn: 'Gravel Drainage & Yard Edging Finish',
      titleEs: 'Acabado de Grava y Drenaje Perimetral',
      locationEn: 'Lakeland, FL',
      locationEs: 'Lakeland, FL',
      captionEn:
        'Crisp crushed stone drainage border installed cleanly along a home foundation to redirect storm runoff and stop erosion.',
      captionEs:
        'Borde de grava triturada instalado con precisión junto a la vivienda para controlar escurrimientos de lluvia y erosión.',
    },
    {
      id: 'ts-concrete-pool-breakout',
      url: '/assets/thingsandstuff/photo-6.webp',
      titleEn: 'Concrete Pool & Spa Breakdown',
      titleEs: 'Rotura de Piscina y Spa de Concreto',
      locationEn: 'Bartow / Polk County, FL',
      locationEs: 'Bartow / Condado de Polk, FL',
      captionEn:
        'Breaking up an aging concrete pool and raised spa shell before compacted fill dirt and backyard regrading.',
      captionEs:
        'Demolición de piscina y jacuzzi de concreto antes del relleno compactado y renivelación completa del patio.',
    },
    {
      id: 'ts-graded-building-pad',
      url: '/assets/thingsandstuff/photo-7.webp',
      titleEn: 'Finish Grading & Level Fill Pad Prep',
      titleEs: 'Nivelación Final y Plataforma de Relleno',
      locationEn: 'Auburndale, FL',
      locationEs: 'Auburndale, FL',
      captionEn:
        'Laser-smooth sandy fill pad leveled and sloped for positive drainage beside an existing commercial or farm building.',
      captionEs:
        'Plataforma de relleno compactada y nivelada con pendiente adecuada para drenaje junto a construcción existente.',
    },
    {
      id: 'ts-silverado-5500-fleet',
      url: '/assets/thingsandstuff/photo-8.webp',
      titleEn: 'Things & Stuff Heavy Rig & Kubota Fleet',
      titleEs: 'Camión 5500HD y Flota Kubota Things & Stuff',
      locationEn: 'Lakeland, FL',
      locationEs: 'Lakeland, FL',
      captionEn:
        'Our branded Chevy Silverado 5500 HD rig hauling the Kubota tractor and KX057-5 excavator to Polk County job sites.',
      captionEs:
        'Nuestro camión Chevy Silverado 5500 HD trasladando tractor y excavadora Kubota KX057-5 a obras en todo el Condado de Polk.',
    },
    {
      id: 'ts-svl97-skid-steer-grading',
      url: '/assets/thingsandstuff/photo-9.webp',
      titleEn: 'Kubota SVL97-2 Track Skid Steer & Hauling',
      titleEs: 'Minicargador Kubota SVL97-2 y Carga Pesada',
      locationEn: 'Mulberry / Polk County, FL',
      locationEs: 'Mulberry / Condado de Polk, FL',
      captionEn:
        'High-capacity Kubota SVL97-2 compact track loader moving soil and loading dump trucks on a residential clearing site.',
      captionEs:
        'Minicargador de orugas Kubota SVL97-2 moviendo tierra y cargando volteo en un proyecto residencial.',
    },
  ],
  reviews: [
    {
      id: 'rev-lakeland-pool-demo',
      author: 'Brian & Heather Collins',
      location: 'Lakeland, FL',
      rating: 5,
      dateEn: 'Verified Google Review',
      dateEs: 'Reseña Verificada en Google',
      textEn:
        'Jonathan and the Things & Stuff LLC crew demolished our old cracked inground pool, hauled away all concrete chunks, brought in clean fill, and graded our backyard smooth as glass. Fair pricing, great communication, and they left the yard spotless.',
      textEs:
        'Jonathan y el equipo de Things & Stuff LLC demolieron nuestra vieja piscina enterrada, retiraron todo el concreto, trajeron relleno limpio y dejaron el patio nivelado a la perfección. Precio justo y gran comunicación.',
    },
    {
      id: 'rev-winter-haven-clearing',
      author: 'David & Carla Martinez',
      location: 'Winter Haven, FL',
      rating: 5,
      dateEn: 'Verified Google Review',
      dateEs: 'Reseña Verificada en Google',
      textEn:
        'Hired Things & Stuff to clear 2 acres of thick palmetto, brush, and dead limbs near our barn. Jonathan showed up right on time with his Kubota skid steer and excavator, saved every big oak we marked, and finished ahead of schedule.',
      textEs:
        'Contratamos a Things & Stuff para limpiar 2 acres de palmetto y maleza cerrada junto a nuestro granero. Jonathan llegó puntual con su maquinaria Kubota, protegió cada roble que marcamos y terminó antes de lo esperado.',
    },
    {
      id: 'rev-bartow-grading-drainage',
      author: 'Marcus Holloway',
      location: 'Bartow, FL',
      rating: 5,
      dateEn: 'Verified Google Review',
      dateEs: 'Reseña Verificada en Google',
      textEn:
        'After heavy rains flooded our side yard and driveway, Jonathan regraded the whole pad, cut a clean drainage swale, and put down crushed gravel edging. Zero standing water since—honest tradesman who takes real pride in his work.',
      textEs:
        'Tras las lluvias que inundaban nuestra entrada, Jonathan reniveló toda el área, abrió drenaje pluvial y colocó grava triturada. Cero encharcamientos desde entonces. Trabajo honesto y de primera.',
    },
    {
      id: 'rev-auburndale-junk-dumpster',
      author: 'Rachel & Kevin Vance',
      location: 'Auburndale, FL',
      rating: 5,
      dateEn: 'Verified Google Review',
      dateEs: 'Reseña Verificada en Google',
      textEn:
        'Used their Junk That Stuff dumpster rental and shed demolition package for an estate cleanout in Auburndale. Same-day communication, torn-down concrete slab gone in hours, and super reasonable rate compared to big chains.',
      textEs:
        'Contratamos su paquete Junk That Stuff de contenedor y demolición de bodega en Auburndale. Excelente atención desde el primer día, retiraron la losa en horas y a un precio mucho mejor que las grandes cadenas.',
    },
    {
      id: 'rev-plant-city-stumps',
      author: 'Gregory & Denise Patel',
      location: 'Plant City, FL',
      rating: 5,
      dateEn: 'Verified Google Review',
      dateEs: 'Reseña Verificada en Google',
      textEn:
        'Jonathan pulled out a dozen huge pine stumps, leveled our fence line, and cleared tall overgrown brush so we could finally fence our pasture. Dependable, respectful of our property, and easy to work with from start to finish.',
      textEs:
        'Jonathan extrajo una docena de tocones enormes, niveló la línea de cerca y despejó toda la maleza para poder cercar el potrero. Puntual, cuidadoso con la propiedad y muy amable.',
    },
    {
      id: 'rev-mulberry-lot-prep',
      author: 'Shane & Melissa Thornton',
      location: 'Mulberry, FL',
      rating: 5,
      dateEn: 'Verified Google Review',
      dateEs: 'Reseña Verificada en Google',
      textEn:
        'If you need tractor, skid steer, or excavation work anywhere in Polk County, call Jonathan at Things & Stuff LLC. He walked the parcel with us, explained every step clearly, and delivered a build-ready pad on budget.',
      textEs:
        'Si necesitas tractor, minicargador o excavación en el Condado de Polk, llama a Jonathan de Things & Stuff LLC. Recorrió el terreno con nosotros, explicó cada detalle y cumplió al 100% con el presupuesto.',
    },
  ],
  faqs: [
    {
      id: 'faq-areas',
      questionEn: 'What areas around Lakeland does Things & Stuff LLC serve?',
      questionEs: '¿Qué zonas alrededor de Lakeland atiende Things & Stuff LLC?',
      answerEn:
        'We are based at 2506 Timbercreek Loop E., Lakeland, FL 33805 and serve Lakeland, Winter Haven, Bartow, Auburndale, Mulberry, Plant City, Haines City, Polk City, and surrounding Polk County and Central Florida properties.',
      answerEs:
        'Nuestra base está en 2506 Timbercreek Loop E., Lakeland, FL 33805 y atendemos Lakeland, Winter Haven, Bartow, Auburndale, Mulberry, Plant City, Haines City, Polk City y todo el Condado de Polk y Florida Central.',
    },
    {
      id: 'faq-services-scope',
      questionEn: 'What types of tractor, excavation, and demolition jobs do you handle?',
      questionEs: '¿Qué trabajos de tractor, excavación y demolición realizan?',
      answerEn:
        'Jonathan Edwards operates Kubota excavators and track skid steers for land clearing, forestry mulching, bush hogging, trenching, finish grading, storm water drainage, inground pool demo & fill-in, concrete slab removal, shed/home demo, tree & stump removal, plus Junk That Stuff dumpster rentals and haul-away.',
      answerEs:
        'Jonathan Edwards opera excavadoras y minicargadores Kubota para limpieza de terrenos, desbroce, zanjeo, nivelación, drenaje pluvial, demolición y relleno de piscinas, retiro de concreto, demolición de bodegas o casas, remoción de tocones y renta de contenedores Junk That Stuff.',
    },
    {
      id: 'faq-pool-structural-demo',
      questionEn: 'Do you haul away concrete, pool debris, and junk clean-outs yourselves?',
      questionEs: '¿Ustedes mismos retiran el concreto, escombro de piscina y desechos?',
      answerEn:
        'Yes. With our International dump truck, dump trailer, and Junk That Stuff roll-off dumpsters, we handle tearing down, loading, hauling, and backfill grading with one local crew—saving you the hassle of hiring multiple contractors.',
      answerEs:
        'Sí. Con nuestro camión de volteo, remolque y contenedores Junk That Stuff nos encargamos de demoler, cargar, acarrear y nivelar con un solo equipo local, ahorrándote coordinar múltiples contratistas.',
    },
    {
      id: 'faq-booking-quotes',
      questionEn: 'How do I get an exact price quote or schedule a free site evaluation?',
      questionEs: '¿Cómo obtengo un precio exacto o agendo una evaluación gratuita en sitio?',
      answerEn:
        'Use the Lot Estimator above for an instant ballpark, pick any open Mon–Fri window on our live calendar, chat with Chrysty (our virtual assistant), or call Jonathan directly at (863) 640-3601.',
      answerEs:
        'Usa la calculadora arriba para un estimado inmediato, elige un horario disponible en nuestro calendario, habla con Chrysty (nuestra asistente virtual) o llama directo al (863) 640-3601.',
    },
  ],
};

export function createStarterTemplateCms(): SiteCmsData {
  const clone = structuredClone(defaultSiteCms);
  clone.updatedAt = new Date().toISOString();
  return clone;
}

export function interpolateClearingRangeForAcres(
  pricing: CmsPricingConfig,
  density: CmsDensityOption,
  rawAcres: number
): [number, number] {
  const safeAcres = Number.isFinite(rawAcres) && rawAcres > 0 ? rawAcres : 1;
  const minFee = pricing.minimumMobilizationFee || 1100;

  if (safeAcres >= 5) {
    const rawMin = Math.round(density.perAcreRange[0] * safeAcres);
    const rawMax = Math.round(density.perAcreRange[1] * safeAcres);
    return [Math.max(minFee, rawMin), Math.max(minFee, rawMax)];
  }

  const anchors: Array<{ acres: number; range: [number, number] }> = [];
  for (const lot of pricing.lotSizes) {
    const fixed = density.fixedRates[lot.id];
    if (lot.pricingMode === 'fixed' && fixed && lot.acres > 0 && lot.acres < 5) {
      anchors.push({ acres: lot.acres, range: [fixed[0], fixed[1]] });
    }
  }
  anchors.sort((a, b) => a.acres - b.acres);

  const fiveAcreAnchor: [number, number] = [
    Math.round(density.perAcreRange[0] * 5),
    Math.round(density.perAcreRange[1] * 5),
  ];

  if (anchors.length === 0) {
    const rawMin = Math.round(density.perAcreRange[0] * safeAcres);
    const rawMax = Math.round(density.perAcreRange[1] * safeAcres);
    return [Math.max(minFee, rawMin), Math.max(minFee, rawMax)];
  }

  const first = anchors[0];
  if (safeAcres <= first.acres) {
    if (Math.abs(safeAcres - first.acres) < 0.0001) {
      return [Math.max(minFee, first.range[0]), Math.max(minFee, first.range[1])];
    }
    const ratio = safeAcres / first.acres;
    const estMin = Math.max(minFee, Math.round(first.range[0] * ratio));
    const estMax = Math.max(estMin, Math.round(first.range[1] * ratio));
    return [estMin, estMax];
  }

  const allAnchors = [...anchors, { acres: 5, range: fiveAcreAnchor }];
  for (let i = 0; i < allAnchors.length - 1; i++) {
    const lo = allAnchors[i];
    const hi = allAnchors[i + 1];
    if (safeAcres <= hi.acres + 0.0001) {
      if (Math.abs(safeAcres - hi.acres) < 0.0001) {
        return [Math.max(minFee, hi.range[0]), Math.max(minFee, hi.range[1])];
      }
      const span = hi.acres - lo.acres;
      const t = span > 0 ? (safeAcres - lo.acres) / span : 0;
      const estMin = Math.max(minFee, Math.round(lo.range[0] + (hi.range[0] - lo.range[0]) * t));
      const estMax = Math.max(estMin, Math.round(lo.range[1] + (hi.range[1] - lo.range[1]) * t));
      return [estMin, estMax];
    }
  }

  const rawMin = Math.round(density.perAcreRange[0] * safeAcres);
  const rawMax = Math.round(density.perAcreRange[1] * safeAcres);
  return [Math.max(minFee, rawMin), Math.max(minFee, rawMax)];
}

export function calculateCustomAcreageEstimate(
  pricing: CmsPricingConfig,
  rawAcres: number,
  densityId: string,
  selectedAddonIds: string[]
): DynamicLotEstimateResult {
  const density =
    pricing.densities.find((item) => item.id === densityId) ?? pricing.densities[0];
  const minFee = pricing.minimumMobilizationFee || 1100;

  if (!density) {
    return {
      baseMin: minFee,
      baseMax: minFee,
      discountMin: 0,
      discountMax: 0,
      clearingMin: minFee,
      clearingMax: minFee,
      addonsTotal: 0,
      totalMin: minFee,
      totalMax: minFee,
      hasBulkDiscount: false,
      isFivePlus: false,
      isPerAcreRate: false,
      perAcreRange: [minFee, minFee],
    };
  }

  const safeAcres = Number.isFinite(rawAcres) && rawAcres > 0 ? rawAcres : 1;
  const [rawBaseMin, rawBaseMax] = interpolateClearingRangeForAcres(pricing, density, safeAcres);
  const baseMin = Math.max(minFee, rawBaseMin);
  const baseMax = Math.max(baseMin, rawBaseMax);

  const hasBulkDiscount = safeAcres >= 5 && pricing.bulkDiscountRate > 0;
  const discountMin = hasBulkDiscount ? Math.round(baseMin * pricing.bulkDiscountRate) : 0;
  const discountMax = hasBulkDiscount ? Math.round(baseMax * pricing.bulkDiscountRate) : 0;

  const clearingMin = Math.max(minFee, baseMin - discountMin);
  const clearingMax = Math.max(clearingMin, baseMax - discountMax);

  const addonsTotal = selectedAddonIds.reduce((sum, id) => {
    const addon = pricing.addons.find((item) => item.id === id);
    return sum + (addon ? addon.price : 0);
  }, 0);

  return {
    baseMin,
    baseMax,
    discountMin,
    discountMax,
    clearingMin,
    clearingMax,
    addonsTotal,
    totalMin: clearingMin + addonsTotal,
    totalMax: clearingMax + addonsTotal,
    hasBulkDiscount,
    isFivePlus: false,
    isPerAcreRate: safeAcres >= 5,
    perAcreRange: density.perAcreRange,
  };
}

export function getDensityPreviewForLot(
  density: CmsDensityOption,
  lot?: CmsLotSizeOption
): { min: number; max: number; isPerAcre: boolean } {
  if (!lot || lot.pricingMode === 'perAcre') {
    return {
      min: density.perAcreRange[0],
      max: density.perAcreRange[1],
      isPerAcre: true,
    };
  }

  const fixed = density.fixedRates[lot.id];
  if (fixed) {
    return {
      min: fixed[0],
      max: fixed[1],
      isPerAcre: false,
    };
  }

  return {
    min: Math.round(density.perAcreRange[0] * lot.acres),
    max: Math.round(density.perAcreRange[1] * lot.acres),
    isPerAcre: false,
  };
}

export function calculateDynamicLotEstimate(
  pricing: CmsPricingConfig,
  lotSizeId: string,
  densityId: string,
  selectedAddonIds: string[]
): DynamicLotEstimateResult {
  const lot =
    pricing.lotSizes.find((item) => item.id === lotSizeId) ?? pricing.lotSizes[0];
  const density =
    pricing.densities.find((item) => item.id === densityId) ?? pricing.densities[0];

  if (!lot || !density) {
    const minFee = pricing.minimumMobilizationFee || 1100;
    return {
      baseMin: minFee,
      baseMax: minFee,
      discountMin: 0,
      discountMax: 0,
      clearingMin: minFee,
      clearingMax: minFee,
      addonsTotal: 0,
      totalMin: minFee,
      totalMax: minFee,
      hasBulkDiscount: false,
      isFivePlus: false,
      isPerAcreRate: false,
      perAcreRange: [minFee, minFee],
    };
  }

  const isPerAcreRate = lot.pricingMode === 'perAcre';
  const fixed = density.fixedRates[lot.id];
  const rawBaseMin = isPerAcreRate || !fixed
    ? Math.round(density.perAcreRange[0] * lot.acres)
    : fixed[0];
  const rawBaseMax = isPerAcreRate || !fixed
    ? Math.round(density.perAcreRange[1] * lot.acres)
    : fixed[1];

  const baseMin = Math.max(pricing.minimumMobilizationFee, rawBaseMin);
  const baseMax = Math.max(baseMin, rawBaseMax);

  const hasBulkDiscount = Boolean(lot.isBulkDiscountEligible && pricing.bulkDiscountRate > 0);
  const discountMin = hasBulkDiscount ? Math.round(baseMin * pricing.bulkDiscountRate) : 0;
  const discountMax = hasBulkDiscount ? Math.round(baseMax * pricing.bulkDiscountRate) : 0;

  const clearingMin = Math.max(pricing.minimumMobilizationFee, baseMin - discountMin);
  const clearingMax = Math.max(clearingMin, baseMax - discountMax);

  const addonsTotal = selectedAddonIds.reduce((sum, id) => {
    const addon = pricing.addons.find((item) => item.id === id);
    return sum + (addon ? addon.price : 0);
  }, 0);

  return {
    baseMin,
    baseMax,
    discountMin,
    discountMax,
    clearingMin,
    clearingMax,
    addonsTotal,
    totalMin: clearingMin + addonsTotal,
    totalMax: clearingMax + addonsTotal,
    hasBulkDiscount,
    isFivePlus: Boolean(lot.isFivePlus),
    isPerAcreRate,
    perAcreRange: density.perAcreRange,
  };
}
