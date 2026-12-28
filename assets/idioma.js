(()=>{
const strings={
 "Inicio · Nolié Studio": "Home · Nolié Studio",
 "Estudio creativo de invitaciones digitales para casamientos y sitios web a medida. Descubrí colecciones desde $75.000 ARS y diseños personalizados.": "Independent design studio creating digital wedding invitations and custom websites. Explore collections from ARS 75,000.",
 "Saltar al contenido": "Skip to content",
 "Nolié Studio, inicio": "Nolié Studio, home",
 "Nolié Studio": "Nolié Studio",
 "Menú": "Menu",
 "Navegación principal": "Main navigation",
 "Inicio": "Home",
 "Invitaciones": "Invitations",
 "Diseño web": "Web design",
 "Estudio": "Studio",
 "Contacto": "Contact",
 "Estudio creativo digital": "Independent creative studio",
 "Diseño digital.": "Digital design.",
 "Identidad propia.": "Distinctly yours.",
 "Invitaciones digitales": "Digital invitations",
 "01 / Celebraciones": "01 / Celebrations",
 "digitales.": "invitations.",
 "Ver colecciones ↗": "View collections ↗",
 "02 / Marcas": "02 / Brands",
 "Diseño": "Web",
 "web.": "design.",
 "Explorar proyectos ↗": "Explore projects ↗",
 "Descubrir": "Discover",
 "Qué hacemos": "What we do",
 "Dos formas de": "Two ways to",
 "crear.": "create.",
 "Explorar las demos ↓": "Explore the demos ↓",
 "Invitación de boda con sello de lacre y cinta de seda": "Wedding invitation with a wax seal and silk ribbon",
 "digitales": "invitations",
 "Casamientos y celebraciones. Invitaciones digitales con confirmación de asistencia, todos los detalles del evento y un enlace personalizado.": "Digital invitations for weddings and celebrations, with RSVPs and all the details in one link.",
 "Desde $75.000 ARS": "From ARS 75,000",
 "Ver colecciones y precios": "Collections and pricing",
 "Sitio de Orilla, hotel boutique en la Patagonia, en una MacBook junto al cuaderno de Nolié Studio": "Orilla boutique hotel website on a MacBook beside a Nolié notebook",
 "web": "design",
 "Sitios web para marcas, profesionales y proyectos que quieren una presencia digital auténtica, cuidada y funcional.": "Custom websites for brands and independent professionals who want a distinctive, easy-to-use online presence.",
 "Presupuesto a medida": "Custom quote",
 "Descubrir diseño web": "Explore web design",
 "Proyectos destacados": "Featured projects",
 "Proyectos conceptuales": "Concept projects",
 "El diseño": "Design",
 "en acción.": "in motion.",
 "Tipo de proyecto": "Project category",
 "Toscana": "Tuscany",
 "Ver demo de Classic": "View Classic demo",
 "Clara y Tomás te invitan a conocer la hostería frente al lago y confirmar tu asistencia.": "Join Clara and Tomás at a lakeside lodge and try the RSVP form.",
 "Ver demo ↗": "View demo ↗",
 "Ver demo de Editorial": "View Editorial demo",
 "Abrí el sobre de Julia y Nicolás, recorré su álbum y sugerí una canción para la fiesta.": "Open Julia and Nicolás’s envelope, browse their album and suggest a song for the party.",
 "Ver demo de Bespoke": "View Bespoke demo",
 "Un fin de semana con Elena y Mateo. Explorá la agenda, el video y la guía de viaje en dos idiomas.": "A weekend with Elena and Mateo. Explore the itinerary, short film and bilingual travel guide.",
 "Anterior": "Previous",
 "Siguiente": "Next",
 "Orilla": "Orilla",
 "Hotelería": "Hospitality",
 "LUME": "LUME",
 "Indumentaria": "Fashion",
 "Forma": "Forma",
 "Arquitectura": "Architecture",
 "Ver demo de Orilla": "View Orilla demo",
 "Recorré las habitaciones de un hotel en la Patagonia y simulá el costo de tu estadía.": "Explore a Patagonian hotel, choose a room and estimate the cost of your stay.",
 "Ver demo de LUME": "View LUME demo",
 "Filtrá la colección, elegí tu talle y armá tu bolsa de compras.": "Filter the collection, choose a size and build your shopping bag.",
 "Ver demo de Forma": "View Forma demo",
 "Recorré las obras del estudio y abrí cada proyecto para ver las fotos y su ficha técnica.": "Browse the studio’s work and open each project for photos and details.",
 "Comparar colecciones ↗": "Compare collections ↗",
 "Cómo trabajamos": "How we work",
 "De la idea al": "From first idea to",
 "detalle.": "final detail.",
 "Conversamos.": "We listen.",
 "Conocemos tu idea, las necesidades del proyecto y la identidad que querés transmitir.": "We get to know your goals, your audience and what makes the project yours.",
 "Diseñamos.": "We design.",
 "Desarrollamos una propuesta visual y ajustamos juntos los detalles.": "We propose a visual direction and refine the details together.",
 "Publicamos.": "We launch.",
 "Con tu aprobación, publicamos el sitio y comprobamos que todo funcione en celular y computadora.": "Once you approve, we publish and check your site on mobile and desktop.",
 "Empecemos algo": "Let’s get started",
 "Tu próxima": "Your next",
 "idea.": "idea.",
 "Contanos qué tenés en mente. Nos encantará conocer tu proyecto.": "Tell us what you have in mind. We’d love to hear about your project.",
 "Nombre": "Name",
 "Tu nombre": "Your name",
 "Email": "Email",
 "tu@email.com": "you@example.com",
 "Servicio": "Service",
 "Elegí un servicio": "Choose a service",
 "Tu proyecto": "Your project",
 "Contanos qué estás imaginando": "What do you have in mind?",
 "Enviar consulta": "Send inquiry",
 "Estudio creativo independiente · Diseño con intención.": "Independent creative studio · Design with purpose.",
 "Hablemos de tu proyecto": "Let’s talk about your project",
 "Estudio · Nolié Studio": "Studio · Nolié Studio",
 "Conocé Nolié Studio, un estudio creativo independiente de invitaciones digitales y diseño web.": "Meet Nolié Studio, an independent studio designing digital invitations and custom websites.",
 "El estudio": "The studio",
 "Diseño con": "Design with",
 "intención.": "purpose.",
 "Nolié Studio es un estudio creativo independiente. Nos gustan las ideas claras, las identidades que se sienten auténticas y los detalles que hacen la diferencia.": "Nolié Studio is an independent creative studio. We bring an editorial eye to digital invitations and websites, from the first sketch to the final interaction.",
 "Conversemos": "Let’s talk",
 "Mesa de trabajo de inspiración editorial": "An editorial-inspired workspace",
 "Nuestra forma de trabajar": "Our approach",
 "Menos ruido.": "Less noise.",
 "Más sentido.": "More meaning.",
 "Escuchar.": "Listen.",
 "Todo empieza por entender lo que querés comunicar.": "We start by understanding what you want to say.",
 "Crear.": "Create.",
 "Buscamos una dirección visual que esté alineada con tu historia.": "We find a visual direction that reflects your story.",
 "Cuidar.": "Refine.",
 "Trabajamos los detalles, la navegación y la experiencia para que todo conviva naturalmente.": "We fine-tune the details and navigation so your site feels effortless to use.",
 "Contacto · Nolié Studio": "Contact · Nolié Studio",
 "Consultá por invitaciones digitales o diseño web a medida. Elegí tu colección y contanos tu proyecto.": "Get in touch about digital invitations or a custom website. Tell us about your project and request a quote.",
 "¿Estás planeando una celebración o querés darle una nueva presencia digital a tu marca? Contanos qué tenés en mente.": "Planning a celebration or looking to refresh your online presence? Tell us about your idea and we’ll help you get started.",
 "Tu selección": "Your selection",
 "Colección": "Collection",
 "Todavía no sé": "Not sure yet",
 "Diseño web · Nolié Studio": "Web design · Nolié Studio",
 "Diseñamos landing pages, sitios de marca y portfolios con SEO y GEO para mejorar tu visibilidad en Google y en las respuestas de asistentes de IA.": "Custom landing pages, brand websites and portfolios with SEO and GEO built in.",
 "Diseño y desarrollo web": "Web design and development",
 "Tu negocio, en su": "Your business,",
 "mejor versión digital.": "at its best online.",
 "Diseñamos sitios web a medida para que tus clientes te encuentren, entiendan qué ofrecés y sepan cómo contactarte.": "We design custom websites that help customers find you, understand your offer and get in touch.",
 "Solicitar presupuesto": "Request a quote",
 "Ver nuestros proyectos ↓": "Explore our projects ↓",
 "Explorar la demo de arquitectura Forma": "Explore Forma’s architecture demo",
 "MacBook sobre un escritorio de madera clara": "MacBook on a pale wood desk",
 "Proyectos Estudio Contacto": "Projects Studio Contact",
 "Casa del patio": "Courtyard House",
 "Tres marcas.": "Three brands.",
 "Tres experiencias.": "Three experiences.",
 "Explorá las demos y descubrí cómo adaptamos el diseño y la tecnología a cada negocio.": "Explore the demos to see how we tailor design and technology to each business.",
 "Recorré las habitaciones, elegí fechas y simulá el costo de tu estadía.": "Browse the rooms, pick your dates and estimate your stay.",
 "Hotelería boutique · Ver demo ↗": "Boutique hotel · View demo ↗",
 "Vista previa de Orilla": "Preview Orilla",
 "Vista previa ↓": "Preview ↓",
 "Filtrá la colección, elegí tu talle y sumá prendas a la bolsa de compras.": "Filter the collection, pick a size and add items to your bag.",
 "Indumentaria · Ver demo ↗": "Fashion · View demo ↗",
 "Vista previa de LUME": "Preview LUME",
 "Explorá las obras en grilla o índice y abrí cada ficha con fotos y datos del proyecto.": "Browse the grid or index and open a project to see photos and details.",
 "Arquitectura · Ver demo ↗": "Architecture · View demo ↗",
 "Vista previa de Forma": "Preview Forma",
 "Servicios de diseño web": "Web design services",
 "¿Qué querés": "What’s your",
 "lograr?": "goal?",
 "Elegí tu objetivo para ver qué tipo de sitio te conviene.": "Choose your goal to find the right kind of website.",
 "Quiero conseguir más clientes": "I want more customers",
 "Landing page": "Landing page",
 "Para campañas y lanzamientos. Reunimos tu propuesta, beneficios y preguntas frecuentes en una página con un formulario o un botón de reserva.": "For campaigns and launches. Bring the offer, benefits and a clear call to action together on one page.",
 "Solicitar presupuesto ↗": "Request a quote ↗",
 "Quiero presentar mi negocio": "I want to introduce my business",
 "Sitio web institucional": "Business website",
 "Para empresas y profesionales. Organizamos tus servicios, equipo y casos de trabajo en páginas conectadas con accesos directos al contacto.": "For companies and professionals. We organize services, team information and contact options into clear sections.",
 "Quiero mostrar mis trabajos": "I want to showcase my work",
 "Portfolio profesional": "Professional portfolio",
 "Para estudios y creativos. Diseñamos galerías, fichas de proyectos y filtros por categoría para que cada visita pueda convertirse en una consulta.": "For studios and creatives. Present your work with galleries, individual project pages and a direct way to get in touch.",
 "Quiero vender por internet": "I want to sell online",
 "Tienda online": "Online store",
 "Para marcas que venden productos. Armamos un catálogo con variantes, carrito y proceso de compra. Definimos los medios de pago y las opciones de envío según tu operación.": "For product brands. We build a catalog with product options and a clear path to checkout.",
 "Quiero renovar mi página actual": "I want to update my website",
 "Rediseño web": "Website redesign",
 "Para sitios que quedaron desactualizados. Revisamos la navegación, el contenido y la velocidad. Planificamos la migración y las redirecciones para conservar tus enlaces.": "For sites that need a refresh. We review navigation, content and design to make the site easier to use.",
 "Incluido en cada proyecto": "Included in every project",
 "Diseño responsive": "Responsive design",
 "Velocidad de carga": "Fast loading",
 "SEO y GEO": "SEO and GEO",
 "Seguridad SSL": "SSL security",
 "WhatsApp": "WhatsApp",
 "Formularios de contacto": "Contact forms",
 "SEO y GEO incluidos": "SEO and GEO included",
 "¿Cómo te": "How do people",
 "encuentran?": "find you?",
 "Un ejemplo": "An example",
 "“¿Qué hotel boutique en Bariloche ofrece habitaciones para tres personas con desayuno incluido?”": "“Which boutique hotel in Bariloche has rooms for three with breakfast included?”",
 "En la demo de": "In the demo for",
 ", la ficha de la Suite Lago indica que admite tres huéspedes y el simulador indica qué incluye la tarifa. Así, quien busca alojamiento puede resolver ambas dudas antes de reservar.": ", the Lake Suite lists its capacity and the booking tool explains what the rate covers. Guests can check both before booking.",
 "SEO · Búsquedas en Google": "SEO · Google Search",
 "Partimos de las palabras que usan tus clientes. Trabajamos los títulos, las descripciones y los enlaces internos para que Google entienda qué ofrecés y pueda mostrar tu página en los resultados orgánicos.": "We start with the terms your customers use. We refine page titles, descriptions and internal links so search engines understand what you offer.",
 "GEO · Respuestas de IA": "GEO · AI answers",
 "Organizamos la información sobre tus servicios, tu zona de atención y tu forma de trabajar en respuestas concretas. Así, asistentes como ChatGPT o Gemini pueden interpretar y citar tu web cuando consultan fuentes en internet.": "We organize information about your services, location and approach into clear answers that AI assistants can interpret and cite when searching the web.",
 "¿Qué incluye cada proyecto?": "What does each project include?",
 "Tanto en una landing page como en un sitio de marca o un portfolio, optimizamos las imágenes, adaptamos el diseño a celulares y revisamos que los buscadores puedan leer el contenido. La posición en Google y las menciones en IA dependen de cada plataforma.": "We optimize images, adapt layouts to mobile screens and check that search engines can read the content. Rankings and AI mentions depend on each platform.",
 "Nuestro proceso": "Our process",
 "De la idea": "From idea",
 "a la web.": "to website.",
 "01 / Conversamos": "01 / Discovery",
 "Definimos a quién querés llegar y qué querés que haga al visitar tu web.": "We define who you want to reach and what they should be able to do on your site.",
 "02 / Diseñamos": "02 / Design",
 "Te mostramos la estructura y la dirección visual para que puedas revisarlas.": "We share the structure and visual direction for review.",
 "03 / Desarrollamos": "03 / Development",
 "Armamos las páginas, conectamos los formularios y probamos la navegación.": "We build the pages, connect forms and test navigation.",
 "04 / Publicamos": "04 / Launch",
 "Con tu aprobación conectamos el dominio y revisamos el sitio en línea.": "With your approval, we connect your domain and check the live site.",
 "Formas de pago": "Payment methods",
 "Pagá como": "Pay your",
 "prefieras.": "way.",
 "Reservá con el 50% y aboná el resto cuando apruebes el diseño, antes de publicar tu sitio.": "Reserve with 50% upfront. Pay the balance after design approval and before launch.",
 "Desde Argentina": "In Argentina",
 "Podés pagar por transferencia bancaria o con tarjeta de crédito o débito a través de Mercado Pago. Consultanos por las opciones de financiación.": "Pay by bank transfer or by credit or debit card through Mercado Pago. Ask us about installment options.",
 "Desde el exterior": "International payments",
 "Pedinos tu presupuesto en dólares. Te enviamos un enlace de PayPal para que puedas pagar desde el exterior.": "Request a quote in US dollars. We’ll send you a PayPal link to pay from abroad.",
 "Preguntas frecuentes": "Frequently asked questions",
 "Antes de": "Before we",
 "empezar.": "start.",
 "¿Cuánto cuesta y cuánto tarda?": "How much will it cost and how long will it take?",
 "Depende de las páginas, el contenido y las funciones que necesites. Antes de empezar te enviamos un presupuesto con el alcance, el precio y las fechas de entrega.": "It depends on the pages, content and features you need. We provide a quote with scope, price and delivery dates before we begin.",
 "¿Qué pasa con el dominio y el hosting?": "What about domains and hosting?",
 "El dominio es tu dirección y el hosting es donde se aloja la web. Si ya los tenés, revisamos cómo aprovecharlos. Si necesitás contratarlos, detallamos los costos y las renovaciones en la propuesta.": "Your domain is your address and hosting is where your site lives. We can review your existing setup or outline purchase and renewal costs in the proposal.",
 "¿Necesito pagar mantenimiento todos los meses?": "Is monthly maintenance required?",
 "Depende de la tecnología y de la frecuencia de los cambios. Definimos el soporte y las actualizaciones por separado de los costos de dominio y alojamiento.": "It depends on the technology and how often the site changes. Support and updates are quoted separately from domain and hosting fees.",
 "¿Pueden rediseñar mi sitio actual?": "Can you redesign my existing site?",
 "Sí. Mandanos el enlace y contanos qué querés conservar y qué te gustaría mejorar.": "Yes. Send the link and tell us what you’d like to keep and what you’d like to change.",
 "¿Cuándo voy a aparecer en Google o en respuestas de IA?": "When will my site appear in Google or AI answers?",
 "No hay un plazo fijo ni posiciones garantizadas. Preparamos tu sitio para que los buscadores puedan leerlo. Cada plataforma decide cuándo mostrarlo y qué fuentes citar.": "There’s no fixed timeline or guaranteed ranking. We make the content easy to read and index. Each platform decides what to display.",
 "¿Puedo pedir cambios antes de publicar?": "Can I request changes before launch?",
 "Sí. Revisamos juntos el sitio antes de publicarlo. Acordamos las rondas de ajustes y el alcance del soporte posterior en el presupuesto.": "Yes. We review the site together before launch and agree on revision rounds in advance.",
 "¿Empezamos": "Ready to build",
 "con tu web?": "your website?",
 "Contanos qué tenés en mente. Te ayudamos a definir qué necesitás y preparamos una propuesta a medida.": "Tell us about your plans. We’ll help you define the scope and prepare a quote.",
 "Sin compromiso": "No obligation",
 "Invitaciones · Nolié Studio": "Invitations · Nolié Studio",
 "Invitaciones digitales de casamiento personalizadas desde $75.000 ARS. Compará Classic, Editorial y Bespoke, con RSVP y diseño para celulares.": "Personalized digital wedding invitations from ARS 75,000. Compare collections with online RSVPs and responsive layouts.",
 "Tu historia": "Your story",
 "empieza aquí.": "starts here.",
 "Una invitación con todos los detalles de tu casamiento y las confirmaciones de asistencia en un solo enlace.": "Your wedding details and guest RSVPs, all in one invitation.",
 "· sin abono mensual": "· no monthly fee",
 "Ver colecciones ↓": "View collections ↓",
 "Cotizar ahora": "Get a quote",
 "Ver invitación de ejemplo Classic": "View the Classic sample invitation",
 "NOS CASAMOS": "WE’RE GETTING MARRIED",
 "Clara": "Clara",
 "Tomás": "Tomás",
 "Ver invitación de ejemplo ↗": "View sample invitation ↗",
 "Las": "Our",
 "colecciones.": "collections.",
 "Comparar las tres ↓": "Compare all three ↓",
 "Abrir demo Classic": "Open Classic demo",
 "Vista previa de Classic": "Preview Classic",
 "16,7% OFF": "16.7% OFF",
 "ARS · sin abono mensual": "ARS · no monthly fee",
 "Un diseño de catálogo que adaptamos a ustedes.": "A design from our collection, tailored to you.",
 "Colores y textos personalizados": "Custom colors and wording",
 "Información del evento y RSVP": "Event details and RSVP",
 "1 ronda de ajustes": "1 revision round",
 "Cotizar Classic →": "Quote Classic →",
 "Ver demo interactiva": "View interactive demo",
 "Abrir demo Editorial": "Open Editorial demo",
 "Vista previa de Editorial": "Preview Editorial",
 "Recomendada": "Recommended",
 "20% OFF": "20% OFF",
 "Todo lo de Classic, con espacio para contar su historia.": "Everything in Classic, with space to tell your story.",
 "Sobre interactivo": "Interactive envelope",
 "Galería, historia y sugerencias de canciones": "Gallery, story and song requests",
 "2 rondas de ajustes": "2 revision rounds",
 "Cotizar Editorial →": "Quote Editorial →",
 "Abrir demo Bespoke": "Open Bespoke demo",
 "Vista previa de Bespoke": "Preview Bespoke",
 "35% OFF": "35% OFF",
 "Todo lo de Editorial, con un diseño exclusivo desde cero.": "Everything in Editorial, with a design created from scratch.",
 "Video y animaciones a medida": "Custom video and animation",
 "Secciones de viaje o alojamiento": "Travel and accommodation sections",
 "Cotizar Bespoke →": "Quote Bespoke →",
 "Los descuentos se calculan sobre los precios de lista tachados.": "Discounts are calculated from the crossed-out list prices.",
 "Incluido en las tres colecciones": "Included in all three collections",
 "Todo lo esencial,": "All the essentials,",
 "sin extras.": "at no extra cost.",
 "La invitación": "The invitation",
 "Adaptamos los colores y los textos a tu estilo. Sumamos horarios, mapa, cuenta regresiva, código de vestimenta y regalos.": "We adapt the colors and wording to your style and add the schedule, map, countdown, dress code and gift information.",
 "Los invitados": "Your guests",
 "Cada invitado puede confirmar si asiste, indicar cuántas personas van y avisar sobre alergias o preferencias alimentarias.": "Guests can RSVP, indicate party size and share dietary preferences or allergies.",
 "Un solo enlace": "One link",
 "Compartí la invitación por WhatsApp o email. Incluye alojamiento y un enlace personalizado que se abre en celulares y computadoras.": "Share by WhatsApp or email. Hosting and a personalized link are included.",
 "Gestión de invitados": "Guest management",
 "Todos tus invitados": "Your guest list,",
 "en orden.": "organized.",
 "¿Cuántos vienen? ¿Qué menús hay que pedir? Probá los filtros del ejemplo para ver cómo se organizan las respuestas.": "Who’s coming? Which meals do you need? Try the filters in this example.",
 "Probar el formulario RSVP ↗": "Try the RSVP form ↗",
 "Estamos preparando el registro automático en una planilla privada de Google Sheets. La demo solo guarda respuestas en tu navegador.": "Automatic recording in a private Google Sheet is in development.",
 "Confirmaciones de asistencia": "RSVP overview",
 "Ejemplo": "Sample",
 "Filtrar respuestas del ejemplo": "Filter sample replies",
 "Respuestas": "Replies",
 "Asisten": "Attending",
 "No asiste": "Declined",
 "Ejemplo de respuestas": "Sample replies",
 "Invitado": "Guest",
 "Asistencia": "RSVP",
 "María L.": "María L.",
 "Sí": "Yes",
 "Vegetariano": "Vegetarian",
 "Juan G.": "Juan G.",
 "Sin gluten": "Gluten-free",
 "Pedro M.": "Pedro M.",
 "No": "No",
 "Ana D.": "Ana D.",
 "Tradicional": "Standard",
 "Comparación de colecciones": "Compare collections",
 "¿Cuál": "Which one",
 "elegir?": "fits?",
 "Ver solo las diferencias": "Show differences only",
 "Funcionalidades y precios en pesos argentinos": "Features and prices in Argentine pesos",
 "Funciones": "Features",
 "Elegís la paleta de colores y adaptamos los textos al tono de tu celebración.": "Choose a palette and we’ll tailor the wording to the tone of your celebration.",
 "Incluido": "Included",
 "Fecha, horarios, mapa y cuenta regresiva": "Date, schedule, map and countdown",
 "Tus invitados pueden consultar los horarios, abrir el mapa y ver cuánto falta para el gran día.": "Guests can check the schedule, open the map and see the countdown to the big day.",
 "Vestimenta y regalos": "Dress code and gifts",
 "Podés sugerir qué ponerse y compartir una lista de regalos o los datos para hacer una transferencia.": "Suggest what to wear and share a gift registry or contribution details.",
 "RSVP y cantidad de asistentes": "RSVP and party size",
 "Cada invitado confirma desde la invitación si va a asistir e indica cuántas personas van en total.": "Guests can confirm attendance and let you know how many people are coming.",
 "Alergias y preferencias alimentarias": "Allergies and dietary preferences",
 "Al confirmar, tus invitados pueden avisar si tienen alergias o necesitan un menú especial.": "Guests can mention allergies and dietary needs when they RSVP.",
 "Alojamiento y enlace personalizado": "Hosting and personalized link",
 "Publicamos la invitación en un sitio con un enlace propio que podés compartir por WhatsApp o correo.": "We publish your invitation at a custom link you can send to everyone.",
 "Diseño para celular y computadora": "Mobile and desktop design",
 "El texto, las fotos y los botones se adaptan al tamaño de cada pantalla.": "Text, photos and buttons adapt to different screen sizes.",
 "Planilla de invitados": "Guest spreadsheet",
 "Estamos preparando una planilla privada para reunir las confirmaciones y los pedidos de menú. Todavía no está disponible.": "We’re building a private spreadsheet for RSVPs, allergies and meal preferences.",
 "En preparación": "In development",
 "Al tocar el sobre en pantalla, se abre con una animación y aparece la invitación.": "Tap the envelope to watch it open and reveal the invitation.",
 "Galería de fotos e historia de pareja": "Photo gallery and couple’s story",
 "Combinamos las fotos que elijan con un relato breve de cómo se conocieron y los momentos que quieren compartir.": "We pair your photos with a short account of how you met.",
 "No incluido": "Not included",
 "Sugerencias de canciones": "Song requests",
 "Tus invitados pueden proponer canciones para la fiesta desde la invitación.": "Guests can suggest songs for the party directly from the invitation.",
 "Diseño exclusivo y secciones a medida": "Exclusive design and custom sections",
 "Creamos un diseño propio para tu evento y armamos secciones especiales, como una agenda de actividades para todo el fin de semana.": "We create an original layout and build sections around your event.",
 "Video y animaciones personalizadas": "Custom video and animation",
 "Integramos video y animaciones pensadas para ustedes, como una apertura con sus iniciales.": "We incorporate video and motion designed especially for you.",
 "Viaje y alojamiento de invitados": "Guest travel and accommodation",
 "Quienes viajan pueden consultar cómo llegar, las opciones de traslado y dónde alojarse cerca del evento.": "Traveling guests can find directions, transport and accommodation options.",
 "Rondas de ajustes": "Revision rounds",
 "Cada ronda es una revisión de la invitación. Nos mandás todos tus cambios juntos y te devolvemos la versión actualizada.": "Each round is one review. Send us your changes together and we’ll prepare the next version.",
 "Segundo idioma": "Second language",
 "Podés sumar otro idioma al principal para que cada invitado elija en cuál leer la invitación.": "Add another language so guests can read the invitation in their preferred language.",
 "Save the Date digital": "Digital save the date",
 "Es un anuncio digital que enviás antes de la invitación completa para que tus invitados reserven la fecha.": "A digital announcement to share before the full invitation so guests can reserve the date.",
 "Ronda extra de ajustes": "Extra revision round",
 "Si ya usaste las rondas incluidas, podés sumar una revisión más para enviarnos nuevos cambios.": "Add another review if you’ve used the revisions included in your collection.",
 "✓ Incluido · — No incluido · + Adicional opcional · Precios en ARS": "✓ Included · — Not included · + Optional extra · Prices in ARS",
 "Calcular mi presupuesto ↓": "Calculate my quote ↓",
 "Cotizador": "Price calculator",
 "Armá tu": "Build your",
 "presupuesto.": "quote.",
 "Elegí tu colección y sumá los adicionales que quieras. El total se actualiza al instante.": "Choose a collection and add any extras. Your total updates automatically.",
 "50% al contratar · 50% antes de publicar": "50% upfront · 50% before launch",
 "Presupuesto válido por 15 días desde su emisión.": "Quotes are valid for 15 days from issue.",
 "Classic — $75.000": "Classic — $75,000",
 "Editorial — $100.000": "Editorial — $100,000",
 "Bespoke — $130.000": "Bespoke — $130,000",
 "Adicionales opcionales": "Optional extras",
 "Otra ronda de ajustes": "Another revision round",
 "Total estimado": "Estimated total",
 "$100.000 ARS": "$100,000 ARS",
 "Para reservar (50%)": "Deposit (50%)",
 "Consultar disponibilidad →": "Check availability →",
 "Sin compromiso de compra. Dominio propio del evento, si lo deseás, se cotiza aparte.": "No obligation to purchase. A separate domain for your event is quoted on request.",
 "Reservá con el 50% y aboná el resto cuando apruebes el diseño, antes de publicar tu invitación.": "Reserve with 50% upfront. Pay the balance after approving the design, before publication.",
 "gran día.": "big day.",
 "Elegí.": "Choose.",
 "Seleccioná tu colección y contanos los detalles de tu celebración.": "Select a collection and tell us about your celebration.",
 "Personalizamos.": "Personalize.",
 "Recibimos tus fotos, textos y datos del evento. Preparamos la invitación para que la revises.": "Send us your photos, wording and event details. We’ll prepare the invitation for review.",
 "Compartí.": "Share.",
 "Publicamos la invitación y te entregamos el enlace para compartir con tus invitados.": "We publish your invitation and send you the link to share with guests.",
 "¿Puedo elegir y agregar cualquier idioma?": "Can I choose any language and add another?",
 "¡Sí! Podés elegir cualquier idioma como principal para tu invitación. Si querés sumar un segundo idioma, podés hacerlo en cualquiera de las tres colecciones por $25.000 adicionales.": "Yes. Choose any primary language and add a second one to any collection for ARS 25,000.",
 "¿Cómo reciben los novios las confirmaciones?": "How do we receive RSVPs?",
 "El RSVP recoge las respuestas en un formulario. La integración prevista con Google Sheets permitirá verlas en una planilla privada. La automatización se está validando antes del lanzamiento comercial.": "The RSVP form collects your guests’ replies. Automatic integration with Google Sheets is in development.",
 "¿Cuánto tiempo permanece disponible mi invitación?": "How long will our invitation stay online?",
 "El alojamiento se propone hasta 30 días después del evento, con un máximo de 12 meses desde la publicación. Si necesitás más tiempo, podemos presupuestarlo.": "Hosting is planned until 30 days after the event, up to 12 months from publication. We can quote an extension if needed.",
 "¿Cómo se realiza el pago?": "How does payment work?",
 "Cuando confirmamos el presupuesto, te enviamos los datos para transferir o un enlace de pago. Abonás el 50% para reservar y el resto cuando aprobás el diseño, antes de publicar.": "Once you approve the quote, we send payment details. Pay 50% upfront and the remaining 50% before publication.",
 "Ver medios de pago": "See payment methods",
 "¿Qué pasa si necesito cambiar algún detalle?": "What if I need to change a detail?",
 "Classic incluye una ronda de ajustes; Editorial y Bespoke incluyen dos. Los cambios adicionales tienen un costo según su alcance.": "Classic includes one revision round. Editorial and Bespoke include two. Extra rounds cost ARS 10,000 each.",
 "¿Puedo usar mi propio dominio?": "Can I use my own domain?",
 "Sí. Todas las propuestas incluyen un enlace personalizado del estudio. Si preferís un dominio independiente, se cotiza aparte.": "Yes. Every collection includes a personalized studio link. A separate domain is quoted individually.",
 "Hagamos de ese día": "Let’s make your day",
 "algo inolvidable.": "unforgettable.",
 "Cotizar mi invitación": "Get my invitation quote",
 "Volver arriba ↑": "Back to top ↑",
 "Conocer diseño web ↗": "Explore web design ↗",
 "Sin adicionales seleccionados": "No extras selected",
 "¡Gracias! Esta vista previa no envía correos. En producción, la consulta llegará a Nolié Studio.": "Thank you! This preview doesn’t send emails.",
 "¡Gracias por tu consulta! Nos pondremos en contacto pronto.": "Thank you! We’ll be in touch soon.",
 "Enviando consulta…": "Sending…",
 "No pudimos enviar tu consulta. Por favor, intentá nuevamente.": "We couldn’t send your inquiry. Please try again."
};
const root=document.documentElement,buttons=[...document.querySelectorAll('.langs button')];
const original=new Map(),attrs=[],norm=s=>s.trim().replace(/\s+/gu,' ');
const url=new URL(location.href);
let en=url.searchParams.get('lang')==='en';
try{if(!url.searchParams.has('lang'))en=localStorage.getItem('nolieLang')==='en'}catch{}
document.querySelectorAll('option:not([value])').forEach(el=>el.value=el.textContent.trim());
function translate(raw,parent){
 const key=norm(raw);
 let val=strings[key];
 if(key==='Invitaciones'&&parent.querySelector('em'))val='Digital';
 if(key==="Menú"&&parent.closest("table"))val='Meal';
 if(key==='De la idea al'&&parent.textContent.includes('gran día'))val='From your idea to the';
 if(key.startsWith('Total estimado:'))val=key.replace('Total estimado:','Estimated total:');
 if(key.startsWith('Adicionales:'))val=key.replace('Adicionales:','Extras:').replace('Segundo idioma','Second language').replace('Sobre interactivo','Interactive envelope').replace('Ronda adicional','Extra revision');
 return raw.replace(raw.trim(),val||raw.trim()).replace(/(\$\d+)\.(\d{3})/g,'$1,$2');
}
const picker=document.createElement('select');
picker.className='fx';
picker.innerHTML='<option value="ARS">ARS</option><option value="USD">USD</option><option value="EUR">EUR</option>';
document.querySelector('.langs').append(picker);
const note=document.createElement('div');
note.className='fx-info';note.setAttribute('role','status');
document.querySelector('.header').after(note);
const read=k=>{try{return localStorage.getItem('nolie-'+k)}catch{return null}};
const save=(k,v)=>{try{localStorage.setItem('nolie-'+k,v)}catch{}};
let unit='ARS',rate=1,request=0,quote,failed=false,loading=false;
const tr=(a,b)=>en?b:a;
function formatPrice(s){
 if(unit==='ARS')return s;
 return s.replace(/(?:ARS\s+|\$)(\d{1,3}(?:[.,]\d{3})+)(?:\s+ARS)?/g,(_,v)=>{
  const amount=Number(v.replace(/[.,]/g,''))/rate;
  return (unit==='USD'?'US$':'€')+amount.toLocaleString(en?'en-US':'es-AR',{minimumFractionDigits:2,maximumFractionDigits:2});
 }).replace(/\bARS\b/g,unit).replace('pesos argentinos',unit);
}
function display(){
 picker.setAttribute('aria-label',tr('Moneda','Currency'));
 picker.value=unit;
 note.hidden=unit==='ARS'&&!failed&&!loading;
 if(loading)note.textContent=tr('Consultando cotización…','Checking exchange rate…');
 else if(failed)note.textContent=tr('Cotización no disponible. Mostramos pesos argentinos.','Rate unavailable. Showing Argentine pesos.');
 else if(unit!=='ARS'){
 const date=v=>new Date(v).toLocaleDateString(en?'en-GB':'es-AR',{timeZone:'America/Argentina/Buenos_Aires',day:'2-digit',month:'short',year:'numeric'});
 const num=v=>v.toLocaleString(en?'en-US':'es-AR',{maximumFractionDigits:4});
 note.textContent=tr('Valores orientativos','Indicative prices')+' · 1 '+unit+' ≈ '+num(rate)+' ARS · '+tr('MEP venta','MEP sell rate')+' (DolarAPI, '+date(quote.mdate)+')'+(unit==='EUR'?' · EUR/USD '+num(quote.eur)+' (Frankfurter, '+date(quote.edate)+')':'');
 }
}
function fresh(v){const age=Date.now()-Date.parse(v);return age>=-3600000&&age<5*86400000}
function valid(q,code){return q&&Number.isFinite(q.mep)&&q.mep>0&&fresh(q.mdate)&&(code==='USD'||(Number.isFinite(q.eur)&&q.eur>0&&fresh(q.edate)))}
async function json(endpoint){
 const res=await fetch(endpoint,{signal:AbortSignal.timeout(8000),referrerPolicy:'no-referrer',credentials:'omit'});
 if(!res.ok)throw Error();return res.json()
}
async function choose(code){
 if(!['USD','EUR'].includes(code))code='ARS';
 const id=++request;
 failed=false;loading=code!=='ARS';
 if(loading){
 display();picker.value=code;
 let q;try{q=JSON.parse(read('rates'))}catch{}
 if(!valid(q,code)||Date.now()-q.time>3600000||!q.time){
 try{
 const [m,e]=await Promise.all([json('https://dolarapi.com/v1/dolares/bolsa'),code==='EUR'?json('https://api.frankfurter.dev/v1/latest?base=EUR&symbols=USD'):null]);
 if(m.casa!=='bolsa'||m.moneda!=='USD'||(e&&e.base!=='EUR'))throw Error();
 const next={mep:m.venta,mdate:m.fechaActualizacion,eur:e?.rates?.USD,edate:e?.date+'T12:00:00Z',time:Date.now()};
 if(!valid(next,code))throw Error();
 q=next;save('rates',JSON.stringify(q))
 }catch{if(!valid(q,code)||!q.time||Date.now()-q.time>86400000)q=null}
 }
 if(id!==request)return;
 if(q){quote=q;rate=q.mep*(code==='EUR'?q.eur:1)}
 else{failed=true;code='ARS'}
 }
 loading=false;unit=code;
 if(!failed)save('currency',unit);
 apply();
}
picker.onchange=()=>choose(picker.value);
document.addEventListener('formdata',e=>{
 if(unit!=='ARS'&&e.target.id==='contactForm'){
 e.formData.set('currency',unit);
 e.formData.set('exchange_rate_ars',String(rate));
 const total=document.querySelector('#selection-total');
 if(total?.textContent&&e.formData.get('estimate'))e.formData.set('display_estimate',total.textContent)
 }
});
function refresh(){if(!document.hidden&&!loading&&read('currency')!=='ARS')choose(read('currency'))}
document.addEventListener('visibilitychange',refresh);
setInterval(refresh,3600000);

function track(node){
 if(!node.parentElement||node.parentElement.closest('script,style,.langs,textarea,.fx-info')||!node.textContent.trim())return;
 const es=node.textContent,eng=translate(es,node.parentElement);
 if(es!==eng||/ARS|\$\d/.test(es)){original.set(node,[es,eng]);node.nodeValue=formatPrice(en?eng:es)}
}
const walker=document.createTreeWalker(document,NodeFilter.SHOW_TEXT);
while(walker.nextNode())track(walker.currentNode);
for(const el of document.querySelectorAll('[alt],[aria-label],[placeholder],meta[name=description]')){
 for(const a of ['alt','aria-label','placeholder','content']){
 const s=el.getAttribute(a);if(s&&strings[norm(s)])attrs.push([el,a,s,strings[norm(s)]])
 }}
function apply(){
 root.lang=en?'en':'es';
 buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.lang===root.lang)));
 for(const [node,pair] of original){if(node.isConnected)node.nodeValue=formatPrice(pair[+en]);else original.delete(node)}
 for(const [el,a,es,eng] of attrs)el.setAttribute(a,a==="aria-label"?formatPrice(en?eng:es):(en?eng:es));
 display();
 try{localStorage.setItem('nolieLang',root.lang)}catch{}
 const msg=document.querySelector('textarea[name=message]'),kind=url.searchParams.get('tipo');
 if(msg&&kind&&!msg.dataset.edited){
 const names={orilla:'a landing page',landing:'a landing page',lume:'a brand website',forma:'a portfolio',marca:'a business website',portfolio:'a professional portfolio',tienda:'an online store',renovar:'a website redesign'};
 if(names[kind]){msg.dataset.es??=msg.value;msg.value=en?'I’m interested in '+names[kind]+'. ':msg.dataset.es}
 msg.oninput=()=>msg.dataset.edited='true';
 }
}
buttons.forEach(b=>b.onclick=()=>{en=b.lang==='en';url.search=location.search;url.hash=location.hash;url.searchParams.set('lang',b.lang);history.replaceState(null,'',url);apply()});
choose(read("currency"));
new MutationObserver(records=>{
 for(const record of records)for(const child of record.addedNodes)if(child.nodeType===3)track(child)
}).observe(document.body,{subtree:true,childList:true});
})();
