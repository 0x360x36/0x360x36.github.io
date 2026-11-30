// Spanish default, English toggle. Text lives here, not in the markup,
// so terminal.js can read the same strings.
window.I18N = {
    es: {
        langLabel: 'Idioma',
        themeDark: 'Cambiar a tema oscuro',
        themeLight: 'Cambiar a tema claro',
        skip: 'Saltar al contenido',
        navLabel: 'Principal',
        navWork: 'Proyectos',
        navExperience: 'Experiencia',
        navContact: 'Contacto',

        heroEyebrow: 'Ingeniero de Software | Full-Stack · Santiago, Chile',
        heroLead: `Construyo aplicaciones web de punta a punta: interfaces en React y
            TypeScript, servicios en Python, modelado de datos en PostgreSQL y el despliegue
            sobre AWS y Linux. Vengo de tres años de ingeniería de seguridad en banca y
            cloud, así que la validación de entrada, el manejo de secretos y el hardening
            según OWASP y CIS están en el código desde el principio.`,
        heroWork: 'Ver Proyectos',
        heroCv: 'Descargar CV (PDF)',

        workTitle: 'Proyectos Destacados',
        workHint: 'Plataformas que diseñé, construí y desplegué — producto propio, clientes y herramientas internas en banca.',
        role: 'Mi rol',
        context: 'Contexto',

        arphyTagline: 'Capacitación agrícola en 3D: la plaga, desde todos sus ángulos.',
        arphyAlt: 'Portada de arphy.cl: «La plaga, desde todos sus ángulos» sobre fondo crema, con una ficha del pulgón del cerezo a la derecha.',
        arphyDesc: `ARPHY convierte fichas de plagas y enfermedades en modelos 3D con puntos de
            interés que la cuadrilla abre en el teléfono y reconoce en terreno. Detrás hay un
            producto completo: sitio público, inicio de sesión y una app de fichas y calendario
            donde cada organización ve solo los catálogos que contrató.`,
        arphyB1: '<strong>Producto, no una landing.</strong> Sitio público, inicio de sesión y app de fichas y calendario. ARPHY publica el contenido desde su panel y cada organización recibe solo los catálogos contratados; las cuentas las crea su administrador, sin registro abierto.',
        arphyB2: '<strong>La ficha, en 3D y en el teléfono.</strong> Modelos con puntos de interés numerados que abren identificación, ciclo y manejo, más el calendario de actividades de la organización. Se abre en el navegador, sin instalar nada.',
        arphyB3: '<strong>Entrega endurecida.</strong> CSP con nonce y <code>strict-dynamic</code>, HSTS con preload, <code>frame-ancestors \'none\'</code>, <code>nosniff</code> y <code>Permissions-Policy</code>, más manifiesto e iconos para instalarla como aplicación.',
        arphyRole: 'Ingeniero de software · producto, sitio público y app de fichas',
        arphyContext: 'Agrotecnología · Chile · 2026',

        mycoTagline: 'Colonización micorrícica medida desde una fotografía.',
        mycoAlt: 'Portada de myconova.cl: «Revela lo que esconden tus raíces» sobre fondo oscuro, junto a una micrografía de raíz teñida con micorrizas.',
        mycoDesc: `Contar arbúsculos, hifas y vesículas a ojo bajo el microscopio es lento y no
            coincide entre dos técnicos. MycoNova toma una micrografía de raíz teñida y
            devuelve un conteo por estructura, las coordenadas de cada detección y un
            porcentaje de colonización: el mismo número, siempre.`,
        mycoS1: '<b>73.5%</b><span>precisión de detección, validada en laboratorio</span>',
        mycoS2: '<b>≈1.4 s</b><span>por imagen analizada</span>',
        mycoS3: '<b>3</b><span>estructuras detectadas</span>',
        mycoB1: '<strong>Plataforma completa.</strong> Sitio público y panel de administración en Next.js y React, API en FastAPI con SQLAlchemy async y PostgreSQL.',
        mycoB2: '<strong>Pipeline de inferencia.</strong> PyTorch con U-Net++ (EfficientNet-B3) y SegFormer (MIT-B0) para segmentar arbúsculos, hifas y vesículas y calcular conteos y porcentaje de colonización.',
        mycoB3: '<strong>Entrenamiento.</strong> Etiquetado asistido con SAM, datasets COCO y aumento de datos.',
        mycoB4: '<strong>Reportes.</strong> Salidas en PDF, PNG y CSV, más informes generados con un LLM multimodal a partir de las imágenes y métricas del análisis.',
        mycoB5: '<strong>Auth y pagos.</strong> JWT con revocación, 2FA TOTP, rate limiting, Turnstile y pagos con Fintoc.',
        mycoRole: 'Ingeniero de software · plataforma, pipeline de inferencia, despliegue',
        mycoBacking: 'Investigación aplicada · tiempo parcial · Curicó, Chile',

        tiTitle: 'Suite de automatización de inteligencia de amenazas',
        tiLive: 'interna · banca',
        tiTagline: 'Del feed de amenazas al informe ejecutivo, sin trabajo manual.',
        tiDesc: `Herramientas en Python que enriquecen indicadores de amenaza (IPs, dominios,
            hashes) desde APIs públicas y scrapers propios, con almacenamiento en PostgreSQL
            y ejecución programada en AWS. Sobre eso corren las métricas de vulnerabilidades
            y los informes ejecutivos que revisa el cliente bancario cada semana.`,
        tiB1: '<strong>~35% menos trabajo manual</strong> para los analistas del equipo de inteligencia de amenazas.',
        tiB2: '<strong>~50% menos tiempo de preparación de informes</strong> con pipelines que generan métricas e informes ejecutivos.',
        tiB3: '<strong>Hardening sobre hallazgos.</strong> Evaluación contra OWASP Top 10, análisis con Semgrep y SBOM (Syft y Grype), traducido en lineamientos para desarrollo e infraestructura.',
        tiRole: 'Herramientas, pipelines y reportería',
        tiContext: 'Cliente bancario · no pública, sin link',

        payTitle: 'Integraciones de pago — Webpay Plus y Fintoc',
        payTagline: 'Checkout chileno de punta a punta, con el proveedor detrás de una capa propia.',
        payDesc: `Aplicación full-stack en React y TypeScript con flujo de pago nativo de
            Transbank para un cliente minorista: carrito, creación de la transacción,
            callback de confirmación y estados de error.`,
        payB1: '<strong>El flujo completo.</strong> Creación de transacción, callbacks y webhooks de confirmación, conciliación de estados y reintentos.',
        payB2: '<strong>Cambiar de proveedor no cuesta el checkout.</strong> Todo vive detrás de una capa de abstracción propia, así que reemplazar la pasarela no obliga a reescribir la pantalla de pago.',
        payRole: 'Desarrollo full-stack y despliegue',
        payContext: 'Cliente minorista chileno · 2025',

        aurTagline: 'Sitio corporativo de una consultora de ciberseguridad, en español e inglés.',
        aurAlt: 'Portada de aurorasys.cl: fondo oscuro con el emblema de AURORA y el titular «Ciberseguridad con contexto real de tu negocio».',
        aurDesc: `El sitio completo: portada, página de servicios, formulario de contacto que
            llega a un correo real, metadatos y datos estructurados para buscadores, y
            cabeceras de seguridad configuradas en el borde. Los textos y las imágenes de
            los tres tipos de servicio salen de archivos de traducción, así que agregar
            una página o un idioma no obliga a tocar el marcado.`,
        aurB1: '<strong>Español e inglés desde el mismo código.</strong> El idioma vive en un contexto de React y se recuerda entre visitas, con el <code>lang</code> del documento actualizándose en cada cambio.',
        aurB2: '<strong>Contacto que no se puede abusar.</strong> El formulario pasa por Cloudflare Turnstile, tiene rate limit por IP en la ruta de API y envía por Resend; la clave nunca toca el navegador.',
        aurB3: '<strong>Seguridad en la entrega.</strong> CSP, HSTS con preload, <code>X-Frame-Options</code>, <code>nosniff</code> y <code>Permissions-Policy</code> en las cabeceras de Next, más JSON-LD de organización y breadcrumbs.',
        aurRole: 'Diseño y desarrollo del sitio, integraciones y despliegue',
        aurContext: 'Consultora de ciberseguridad · Santiago, Chile',

        expTitle: 'Experiencia',
        when1: '2026 — hoy',
        when2: '2026 — hoy',
        when3: '2025 — hoy',
        whenShared: '2023 — 2026',
        job0: 'Ingeniero de Ciberseguridad · NOUS Chile',
        job1: 'Ingeniero de Ciberseguridad · CIBERNEX',
        job2: 'Ingeniero de Software · MycoNova',
        job3: 'Desarrollador de Software',
        job5: 'Administrador de Redes',
        whereCibernex: 'Santiago, Chile · Inteligencia de Amenazas',
        whereNous: 'Equipo de Inteligencia de Amenazas',
        whereMyco: 'Curicó, Chile · tiempo parcial',
        whereFreelance: 'Freelance · Santiago, Chile',
        exp0: 'Desarrollé y mantuve herramientas en Python para enriquecimiento de inteligencia, seguimiento de exploits y correlación de incidentes, que sacaron ~35% del esfuerzo manual de los analistas. Evaluación de vulnerabilidades de capa aplicativa contra OWASP Top 10, con Semgrep y SBOM.',
        exp1: 'Funcionalidades nuevas para la plataforma interna de inteligencia de amenazas, del frontend a los endpoints y consultas de datos. Pipelines de APIs y scraping que generan métricas de vulnerabilidades e informes ejecutivos, y descubrimiento proactivo de vulnerabilidades en cloud y on-premise de un cliente bancario.',
        exp2: 'Plataforma de punta a punta: sitio público y panel de administración en Next.js y React, API en FastAPI con SQLAlchemy async y PostgreSQL, y el pipeline de inferencia en PyTorch que segmenta arbúsculos, hifas y vesículas.',
        exp3: 'Aplicaciones web para clientes en React, TypeScript y Node.js, con pasarelas de pago (Transbank Webpay Plus y Fintoc) integradas sobre desarrollo seguro: autenticación, validación de entrada y manejo de secretos.',
        exp5: 'Diseñé y desplegué una topología WAN/LAN completa para una escuela rural, dando acceso a internet confiable a estudiantes y personal por primera vez.',
        edu1: 'Ingeniería en Conectividad y Redes',
        edu2: 'Certificado Profesional Google Cybersecurity · Coursera, 2026',
        certs: 'Certificaciones',

        stackLang: 'Lenguajes',
        stackLangV: 'Python · TypeScript · JavaScript (ES6+) · Rust · SQL',
        stackFront: 'Frameworks y web',
        stackFrontV: 'React · Next.js · Node.js · FastAPI · Tailwind CSS · diseño adaptable',
        stackBack: 'Datos y APIs',
        stackBackV: 'Diseño e integración de APIs REST · PostgreSQL · SQLAlchemy · web scraping · modelado y consultas',
        stackPay: 'Medios de pago',
        stackPayV: 'Transbank Webpay Plus · Fintoc (transacciones, callbacks, webhooks, conciliación)',
        stackSec: 'Seguridad',
        stackSecV: 'OWASP Top 10 y API Security Top 10 · CIS · NIST · ISO 27001 · Qualys · Semgrep · Syft/Grype · priorización por CVSS',
        stackCloud: 'Infraestructura',
        stackCloudV: 'Git · Docker · Linux (Kali, Ubuntu) · AWS · Azure · Google Cloud (fundamentos) · Wazuh (SIEM/HIDS)',

        shellHint: 'El mismo contenido, con menos scroll. Búsquedas reales de DNS, RDAP, certificados y CVE corren en tu navegador: nada pasa por mi servidor, porque no hay servidor.',
        termLabel: 'Terminal interactiva',

        contactTitle: 'Contacto',
        contactLead: 'Abierto a roles de full-stack y de ingeniería de producto. La vía más rápida es un correo con el problema que quieres resolver.',
        footNote: 'HTML, CSS y JavaScript escritos a mano. Sin framework.',

        // Terminal
        termWelcome: 'Escribe "help" para ver los comandos, o simplemente baja: la página tiene lo mismo.',
        termPlaceholder: 'ayuda',
        termInputLabel: 'Entrada de comandos de la terminal',
        tNotConnected: 'Sin conexión',
        tUsage: v => `Uso: ${v}`,
        tCmdNotFound: c => `Comando no encontrado: ${c}. Escribe "help" para ver los disponibles.`,
        tFetchingRepos: 'Obteniendo repositorios desde GitHub...',
        tNoRepos: 'No se encontraron repositorios públicos.',
        tRepos: n => `Repositorios públicos (${n}):`,
        tOpenTip: 'Usa: open <nombre> para abrirlo',
        tReposError: 'Error: no se pudieron obtener los repositorios de GitHub',
        tOpening: url => `Abriendo ${url}...`,
        tEncodeError: 'Error: no se pudo codificar el texto',
        tBase64Error: 'Error: cadena Base64 inválida',
        tCryptoError: 'Error: Web Crypto API no disponible',
        tQuerying: t => `Consultando ${t}...`,
        tIpError: 'Error: no se pudo contactar a ip-api.com',
        tResolving: d => `Resolviendo ${d}...`,
        tNoARecords: d => `Sin registros A para ${d}`,
        tARecords: d => `Registros A de ${d}:`,
        tDnsError: 'Error: la consulta DNS falló',
        tFetchingWhois: d => `Obteniendo WHOIS de ${d}...`,
        tWhoisError: d => `Error: la consulta RDAP falló para ${d}`,
        tCheckingCerts: d => `Revisando certificados de ${d}...`,
        tNoCerts: d => `Sin certificados para ${d}`,
        tLatestCerts: d => `Últimos 5 certificados de ${d}:`,
        tCertError: d => `Error: la consulta de certificados falló para ${d}`,
        tFetchingCve: c => `Obteniendo ${c} desde NVD...`,
        tCveNotFound: c => `CVE no encontrado: ${c}`,
        tCveError: c => `Error: no se pudo obtener ${c} desde NVD`,
        tNoDescription: 'Sin descripción',
        tSessionUptime: (h, m, s) => `Tiempo de sesión: ${h}h ${m}m ${s}s`,
        tWhoami: `Benjamín Sepúlveda
Ingeniero de Software | Full-Stack — Santiago, Chile
Python · TypeScript · React · PostgreSQL · AWS
Tres años de ingeniería de seguridad en banca y cloud`,
        tProjects: `ARPHY      Capacitación agrícola en 3D, con fichas de plagas para
           https://arphy.cl
           Next.js · React · TypeScript · Supabase · Vercel
           Sitio público, login y app de fichas y calendario por organización.

MycoNova   Colonización micorrícica medida desde una fotografía.
           https://myconova.cl
           Python · PyTorch · FastAPI · Next.js · React · PostgreSQL · Docker
           73.5% de precisión, ~1.4 s por imagen, 3 estructuras.

AURORA     Sitio corporativo de una consultora de ciberseguridad.
           https://aurorasys.cl
           Next.js 16 · React 19 · TypeScript · Tailwind CSS 4 · Resend · Turnstile
           Español e inglés, contacto con Turnstile, CSP y HSTS en las cabeceras.

Threat Intel Suite   Automatización de inteligencia de amenazas (interna, banca).
           Python · PostgreSQL · AWS · Qualys · Semgrep
           ~35% menos trabajo manual, ~50% menos tiempo de informes.

Pagos      Integraciones Webpay Plus y Fintoc en React y TypeScript.
           Flujos de compra, callbacks, webhooks y conciliación.

Más detalle en la página. Escribe "open arphy", "open myconova" o "open aurorasys".`,
        tStack: `Lenguajes   Python · TypeScript · JavaScript (ES6+) · Rust · SQL
Web         React · Next.js · Node.js · FastAPI · Tailwind CSS · adaptable
Datos       APIs REST · PostgreSQL · SQLAlchemy · web scraping · modelado
Pagos       Transbank Webpay Plus · Fintoc (callbacks, webhooks, conciliación)
Seguridad   OWASP Top 10 · CIS · NIST · ISO 27001 · Qualys · Semgrep · Syft/Grype
Infra       Git · Docker · Linux (Kali, Ubuntu) · AWS · Azure · Wazuh`,
        tExperience: `2026 – hoy   Ingeniero de Ciberseguridad, CIBERNEX · Santiago
             Plataforma interna de threat intel; pipelines de métricas e informes.
             Python · Rust · PostgreSQL · AWS · Azure · Qualys
2026 – hoy   Ingeniero de Software, MycoNova · Curicó (part-time)
             Plataforma completa y pipeline de inferencia en PyTorch.
             Python · PyTorch · FastAPI · Next.js · PostgreSQL · Docker
2025 – hoy   Desarrollador de Software, Freelance · Santiago
             Apps web para clientes con pasarelas de pago integradas.
             React · TypeScript · Tailwind CSS · Node.js · Rust
2023 – 2026  Ingeniero de Ciberseguridad, NOUS Chile
             Herramientas de enriquecimiento de intel; ~35% menos trabajo manual.
             Python · JavaScript · PostgreSQL · AWS · Linux
2023         Administrador de Redes, Escuela Arcoiris
             Topología WAN/LAN para una escuela rural.
             Cisco · WAN · Python`,
        tHelp: `Uso: <comando> [args]

  Navegación
    whoami                Perfil breve.
    projects              Resumen de los productos publicados.
    stack                 Lenguajes, frameworks y cloud.
    experience            Historial laboral.
    contact               Cómo contactarme.
    cv                    Descargar CV (PDF).
    socials               Links sociales.
    github                Listar repositorios públicos.
    open <nombre>         Abrir un producto o un repo (arphy, myconova, …).

  Sistema
    help                  Este mensaje.
    clear                 Limpiar la terminal (o Ctrl+L).
    date                  Fecha y hora actuales.
    uptime                Duración de la sesión.

  Codificación / Cripto
    base64 encode <texto> Codificar texto a Base64.
    base64 decode <texto> Decodificar texto Base64.
    hash <texto>          Hash SHA-256 (Web Crypto).
    rot13 <texto>         Cifrado ROT13.

  Red / OSINT
    ip <dirección>        Geolocalización e info ASN.
    nslookup <dominio>    Consultar registro DNS A.
    whois <dominio>       Información de registro RDAP.
    ssl <dominio>         Registro de transparencia de certificados.
    cve <CVE-ID>          Detalle de CVE desde NVD.

  Tip: usa comillas para argumentos con espacios — hash "hello world"`
    },

    en: {
        langLabel: 'Language',
        themeDark: 'Switch to dark theme',
        themeLight: 'Switch to light theme',
        skip: 'Skip to content',
        navLabel: 'Main',
        navWork: 'Projects',
        navExperience: 'Experience',
        navContact: 'Contact',

        heroEyebrow: 'Software Engineer | Full-Stack · Santiago, Chile',
        heroLead: `I build web applications end to end: React and TypeScript interfaces,
            Python services, data modeling in PostgreSQL, and deployment on AWS and Linux.
            I came up through three years of security engineering in banking and cloud, so
            input validation, secrets handling and hardening aligned with OWASP and CIS are
            in the code from the start.`,
        heroWork: 'View Projects',
        heroCv: 'Download CV (PDF)',

        workTitle: 'Featured Projects',
        workHint: 'Platforms I designed, built and deployed — my own product, clients, and internal tooling in banking.',
        role: 'My role',
        context: 'Context',

        arphyTagline: 'Agricultural training in 3D: the pest, from every angle.',
        arphyAlt: 'arphy.cl landing page: "The pest, from every angle" on a cream background, with a cherry aphid card on the right.',
        arphyDesc: `ARPHY turns pest and disease sheets into 3D models with points of interest
            that field crews open on their phone and recognise in the field. Behind it sits a
            complete product: a public site, sign-in, and a sheets-and-calendar app where each
            organisation sees only the catalogues it contracted.`,
        arphyB1: '<strong>A product, not a landing page.</strong> Public site, sign-in and the sheets-and-calendar app. ARPHY publishes content from its own panel and each organisation receives only the catalogues it contracted; its administrator creates the accounts, with no open sign-up.',
        arphyB2: '<strong>The sheet, in 3D and on the phone.</strong> Models with numbered points of interest that open identification, life cycle and management, plus the organisation calendar. It opens in the browser with nothing to install.',
        arphyB3: '<strong>Delivery hardened.</strong> CSP with a nonce and <code>strict-dynamic</code>, HSTS with preload, <code>frame-ancestors \'none\'</code>, <code>nosniff</code> and <code>Permissions-Policy</code>, plus a manifest and icons so it installs as an app.',
        arphyRole: 'Software engineer · product, public site and the sheets app',
        arphyContext: 'Agritech · Chile · 2026',

        mycoTagline: 'Mycorrhizal colonisation measured from a photograph.',
        mycoAlt: 'myconova.cl landing page: "Reveal what your roots hide" on a dark background, next to a micrograph of a stained root with mycorrhizae.',
        mycoDesc: `Counting arbuscules, hyphae and vesicles by eye under a microscope is slow and
            it disagrees with itself between two technicians. MycoNova takes a stained root
            micrograph and returns a count per structure, the coordinates of every detection
            and a colonisation percentage — the same number, every time.`,
        mycoS1: '<b>73.5%</b><span>detection precision, lab-validated</span>',
        mycoS2: '<b>≈1.4 s</b><span>per image analysed</span>',
        mycoS3: '<b>3</b><span>structures detected</span>',
        mycoB1: '<strong>The whole platform.</strong> Public site and admin panel in Next.js and React, a FastAPI API with async SQLAlchemy, and PostgreSQL.',
        mycoB2: '<strong>Inference pipeline.</strong> PyTorch with U-Net++ (EfficientNet-B3) and SegFormer (MIT-B0) to segment arbuscules, hyphae and vesicles and compute counts and colonisation percentage.',
        mycoB3: '<strong>Training module.</strong> SAM-assisted labeling, COCO datasets and data augmentation.',
        mycoB4: '<strong>Reports.</strong> PDF, PNG and CSV output, plus reports generated by a multimodal LLM from the analysis images and metrics.',
        mycoB5: '<strong>Auth and payments.</strong> JWT with revocation, 2FA TOTP, rate limiting, Turnstile and Fintoc payments.',
        mycoRole: 'Software engineer · platform, inference pipeline, deployment',
        mycoBacking: 'Applied research · part-time · Curicó, Chile',

        tiTitle: 'Threat Intelligence Automation Suite',
        tiLive: 'internal · banking',
        tiTagline: 'From threat feed to executive report, without the manual work.',
        tiDesc: `Python tooling that enriches threat indicators (IPs, domains, hashes) from
            public APIs and custom scrapers, with PostgreSQL storage and scheduled execution
            on AWS. On top of that run the vulnerability metrics and executive reports the
            banking client reviews every week.`,
        tiB1: '<strong>~35% less manual work</strong> for the threat-intelligence analysts.',
        tiB2: '<strong>~50% less report preparation time</strong> with pipelines that generate vulnerability metrics and executive reports.',
        tiB3: '<strong>Hardening from findings.</strong> Assessment against the OWASP Top 10, static analysis with Semgrep and SBOM scanning (Syft and Grype), turned into guidance for engineering and infrastructure teams.',
        tiRole: 'Tooling, pipelines and reporting',
        tiContext: 'Banking client · not public, no link',

        payTitle: 'Payment integrations — Webpay Plus and Fintoc',
        payTagline: 'A Chilean checkout end to end, with the provider behind our own layer.',
        payDesc: `Full-stack React and TypeScript application with a native Transbank payment
            flow for a retail client: cart, transaction creation, confirmation callback and
            error states.`,
        payB1: '<strong>The whole flow.</strong> Transaction creation, confirmation callbacks and webhooks, state reconciliation and retries.',
        payB2: '<strong>Swapping a provider costs no checkout rewrite.</strong> It all sits behind our own abstraction layer, so replacing the gateway does not mean rewriting the payment screen.',
        payRole: 'Full-stack development and deployment',
        payContext: 'Chilean retail client · 2025',

        aurTagline: 'Corporate site for a cybersecurity consultancy, in Spanish and English.',
        aurAlt: 'aurorasys.cl landing page: a dark background with the AURORA emblem and the headline "Cybersecurity with the real context of your business".',
        aurDesc: `The whole site: landing page, services page, a contact form that reaches a real
            inbox, search metadata and structured data, and security headers set at the edge.
            The copy and service icons for all three service lines come from translation
            files, so adding a page or a language does not mean touching the markup.`,
        aurB1: '<strong>Spanish and English from one codebase.</strong> The language lives in a React context and is remembered between visits, with the document <code>lang</code> updated on every change.',
        aurB2: '<strong>Contact that cannot be abused.</strong> The form goes through Cloudflare Turnstile, is rate limited per IP in the API route and sends via Resend; the key never reaches the browser.',
        aurB3: '<strong>Security at delivery.</strong> CSP, HSTS with preload, <code>X-Frame-Options</code>, <code>nosniff</code> and <code>Permissions-Policy</code> in the Next headers, plus organisation and breadcrumb JSON-LD.',
        aurRole: 'Site design and development, integrations and deployment',
        aurContext: 'Cybersecurity consultancy · Santiago, Chile',

        expTitle: 'Experience',
        when1: '2026 — present',
        when2: '2026 — present',
        when3: '2025 — present',
        whenShared: '2023 — 2026',
        job0: 'Cybersecurity Engineer · NOUS Chile',
        job1: 'Cybersecurity Engineer · CIBERNEX',
        job2: 'Software Engineer · MycoNova',
        job3: 'Software Developer',
        job5: 'Network Administrator',
        whereCibernex: 'Santiago, Chile · Threat Intelligence',
        whereNous: 'Threat Intelligence team',
        whereMyco: 'Curicó, Chile · part-time',
        whereFreelance: 'Freelance · Santiago, Chile',
        exp0: 'Built and maintained the Python tooling for automated threat-intelligence enrichment, exploit tracking and incident correlation that removed ~35% of analyst manual effort. Application-layer vulnerability assessment against the OWASP Top 10, with Semgrep and SBOM scanning.',
        exp1: 'New features for the internal threat-intelligence platform, from the frontend view down to endpoints and data queries. API and scraping pipelines that generate vulnerability metrics and executive reports, plus proactive vulnerability discovery across a banking client\'s cloud and on-premise environments.',
        exp2: 'The platform end to end: public site and admin panel in Next.js and React, a FastAPI API with async SQLAlchemy and PostgreSQL, and the PyTorch inference pipeline that segments arbuscules, hyphae and vesicles.',
        exp3: 'Client web applications in React, TypeScript and Node.js, with payment gateways (Transbank Webpay Plus and Fintoc) integrated on secure development practices: authentication, input validation and secrets handling.',
        exp5: 'Designed and deployed a full WAN/LAN topology for a rural school, providing reliable internet access to students and staff for the first time.',
        edu1: 'Network Connectivity and Engineering',
        edu2: 'Google Cybersecurity Professional Certificate · Coursera, 2026',
        certs: 'Certifications',

        stackLang: 'Programming',
        stackLangV: 'Python · TypeScript · JavaScript (ES6+) · Rust · SQL',
        stackFront: 'Frameworks & web',
        stackFrontV: 'React · Next.js · Node.js · FastAPI · Tailwind CSS · responsive design',
        stackBack: 'Data & APIs',
        stackBackV: 'REST API design and integration · PostgreSQL · SQLAlchemy · web scraping · data modeling and querying',
        stackPay: 'Payments',
        stackPayV: 'Transbank Webpay Plus · Fintoc (transactions, callbacks, webhooks, reconciliation)',
        stackSec: 'Security',
        stackSecV: 'OWASP Top 10 and API Security Top 10 · CIS · NIST · ISO 27001 · Qualys · Semgrep · Syft/Grype · CVSS-based prioritization',
        stackCloud: 'Infrastructure',
        stackCloudV: 'Git · Docker · Linux (Kali, Ubuntu) · AWS · Azure · Google Cloud (fundamentals) · Wazuh (SIEM/HIDS)',

        shellHint: 'Same content, less scrolling. Real DNS, RDAP, certificate and CVE lookups run in your browser — nothing is proxied through my server, because there isn\'t one.',
        termLabel: 'Interactive terminal',

        contactTitle: 'Contact',
        contactLead: "Open to full-stack and product engineering roles. Fastest way in is an email with the problem you're trying to solve.",
        footNote: 'Hand-written HTML, CSS and JavaScript. No framework.',

        // Terminal
        termWelcome: 'Type "help" for commands, or just scroll — the page has the same content.',
        termPlaceholder: 'help',
        termInputLabel: 'Terminal command input',
        tNotConnected: 'Not connected',
        tUsage: v => `Usage: ${v}`,
        tCmdNotFound: c => `Command not found: ${c}. Type "help" for available commands.`,
        tFetchingRepos: 'Fetching repositories from GitHub...',
        tNoRepos: 'No public repositories found.',
        tRepos: n => `Public repositories (${n}):`,
        tOpenTip: 'Use: open <name> to visit it',
        tReposError: 'Error: could not fetch GitHub repositories',
        tOpening: url => `Opening ${url}...`,
        tEncodeError: 'Error: could not encode text',
        tBase64Error: 'Error: invalid Base64 string',
        tCryptoError: 'Error: Web Crypto API unavailable',
        tQuerying: t => `Querying ${t}...`,
        tIpError: 'Error: could not reach ip-api.com',
        tResolving: d => `Resolving ${d}...`,
        tNoARecords: d => `No A records found for ${d}`,
        tARecords: d => `A records for ${d}:`,
        tDnsError: 'Error: DNS lookup failed',
        tFetchingWhois: d => `Fetching WHOIS for ${d}...`,
        tWhoisError: d => `Error: RDAP lookup failed for ${d}`,
        tCheckingCerts: d => `Checking certificates for ${d}...`,
        tNoCerts: d => `No certificates found for ${d}`,
        tLatestCerts: d => `Latest 5 certificates for ${d}:`,
        tCertError: d => `Error: certificate lookup failed for ${d}`,
        tFetchingCve: c => `Fetching ${c} from NVD...`,
        tCveNotFound: c => `CVE not found: ${c}`,
        tCveError: c => `Error: could not fetch ${c} from NVD`,
        tNoDescription: 'No description',
        tSessionUptime: (h, m, s) => `Session uptime: ${h}h ${m}m ${s}s`,
        tWhoami: `Benjamín Sepúlveda
Software Engineer | Full-Stack — Santiago, Chile
Python · TypeScript · React · PostgreSQL · AWS
Three years of security engineering across banking and cloud`,
        tProjects: `ARPHY      Agricultural training in 3D, with pest sheets for field crews.
           https://arphy.cl
           Next.js · React · TypeScript · Supabase · Vercel
           Public site, sign-in, and a per-organisation sheets-and-calendar app.

MycoNova   Mycorrhizal colonisation measured from a photograph.
           https://myconova.cl
           Python · PyTorch · FastAPI · Next.js · React · PostgreSQL · Docker
           73.5% detection precision, ~1.4 s per image, 3 structures.

AURORA     Corporate site for a cybersecurity consultancy.
           https://aurorasys.cl
           Next.js 16 · React 19 · TypeScript · Tailwind CSS 4 · Resend · Turnstile
           Spanish and English, Turnstile-protected contact, CSP and HSTS in headers.

Threat Intel Suite   Threat-intelligence automation (internal, banking).
           Python · PostgreSQL · AWS · Qualys · Semgrep
           ~35% less manual work, ~50% less report preparation time.

Payments   Webpay Plus and Fintoc integrations in React and TypeScript.
           Purchase flows, callbacks, webhooks and reconciliation.

More detail on the page above. Type "open arphy", "open myconova" or "open aurorasys".`,
        tStack: `Languages   Python · TypeScript · JavaScript (ES6+) · Rust · SQL
Web         React · Next.js · Node.js · FastAPI · Tailwind CSS · responsive
Data        REST APIs · PostgreSQL · SQLAlchemy · web scraping · modeling
Payments    Transbank Webpay Plus · Fintoc (callbacks, webhooks, reconciliation)
Security    OWASP Top 10 · CIS · NIST · ISO 27001 · Qualys · Semgrep · Syft/Grype
Infra       Git · Docker · Linux (Kali, Ubuntu) · AWS · Azure · Wazuh`,
        tExperience: `2026 – now   Cybersecurity Engineer, CIBERNEX · Santiago
             Internal threat-intel platform; metrics and reporting pipelines.
             Python · Rust · PostgreSQL · AWS · Azure · Qualys
2026 – now   Software Engineer, MycoNova · Curicó (part-time)
             Full platform and the PyTorch inference pipeline.
             Python · PyTorch · FastAPI · Next.js · PostgreSQL · Docker
2025 – now   Software Developer, Freelance · Santiago
             Client web apps with payment gateways wired in.
             React · TypeScript · Tailwind CSS · Node.js · Rust
2023 – 2026  Cybersecurity Engineer, NOUS Chile
             Threat-intel enrichment tooling; ~35% less manual effort.
             Python · JavaScript · PostgreSQL · AWS · Linux
2023         Network Administrator, Escuela Arcoiris
             WAN/LAN topology for a rural school.
             Cisco · WAN · Python`,
        tHelp: `Usage: <command> [args]

  Navigation
    whoami                Short profile.
    projects              Summary of shipped products.
    stack                 Languages, frameworks and cloud.
    experience            Work history.
    contact               How to reach me.
    cv                    Download CV (PDF).
    socials               Social links.
    github                List public repositories.
    open <name>           Open a product or repo (arphy, myconova, …).

  System
    help                  This message.
    clear                 Clear the terminal (or Ctrl+L).
    date                  Current date and time.
    uptime                Session duration.

  Encoding / Crypto
    base64 encode <text>  Encode text to Base64.
    base64 decode <text>  Decode Base64 text.
    hash <text>           SHA-256 hash (Web Crypto).
    rot13 <text>          ROT13 cipher.

  Network / OSINT
    ip <address>          Geolocation and ASN info.
    nslookup <domain>     DNS A record lookup.
    whois <domain>        RDAP registration info.
    ssl <domain>          Certificate transparency log.
    cve <CVE-ID>          CVE details from NVD.

  Tip: quote multi-word arguments — hash "hello world"`
    }
};

document.addEventListener('DOMContentLoaded', function () {
    const html = document.documentElement;
    const buttons = document.querySelectorAll('.lang button');
    const description = document.querySelector('meta[name="description"]');
    const ogTitle = document.querySelector('meta[property="og:title"]');
    const ogDescription = document.querySelector('meta[property="og:description"]');

    function apply(lang) {
        const t = window.I18N[lang] || window.I18N.es;
        html.lang = lang;

        document.querySelectorAll('[data-i18n]').forEach(el => {
            el.textContent = '';
            el.innerHTML = t[el.dataset.i18n] ?? '';
        });
        document.querySelectorAll('[data-i18n-aria]').forEach(el => {
            el.setAttribute('aria-label', t[el.dataset.i18nAria] ?? '');
        });
        // Screenshot alt text describes what the image shows, so it is translated
        // with the rest of the copy instead of living in the markup.
        document.querySelectorAll('[data-i18n-alt]').forEach(el => {
            el.setAttribute('alt', t[el.dataset.i18nAlt] ?? '');
        });

        document.title = lang === 'es'
            ? 'Benjamín Sepúlveda — Ingeniero de Software | Full-Stack'
            : 'Benjamín Sepúlveda — Software Engineer | Full-Stack';
        if (description) description.content = lang === 'es'
            ? 'Ingeniero de Software | Full-Stack en Santiago, Chile. Python, TypeScript, React, PostgreSQL, AWS. Construyo plataformas de extremo a extremo.'
            : 'Software Engineer | Full-Stack in Santiago, Chile. Python, TypeScript, React, PostgreSQL, AWS. I build platforms end to end.';
        if (ogTitle) ogTitle.content = document.title;
        if (ogDescription) ogDescription.content = lang === 'es'
            ? 'Python, TypeScript, React, PostgreSQL y AWS. Plataformas de punta a punta, con seguridad de base.'
            : 'Python, TypeScript, React, PostgreSQL and AWS. Platforms end to end, with security built in.';

        // Each language gets the CV rendered in that language.
        const cvFile = `assets/Benjamin_Sepulveda_CV_${lang}.pdf`;
        document.querySelectorAll('[data-cv]').forEach(a => {
            a.href = cvFile;
            a.download = `Benjamin_Sepulveda_CV_${lang}.pdf`;
        });

        buttons.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));

        // terminal.js listens for this and re-renders in the new language.
        document.dispatchEvent(new CustomEvent('langchange', { detail: { lang, t } }));
    }

    buttons.forEach(button => button.addEventListener('click', () => {
        localStorage.setItem('lang', button.dataset.lang);
        apply(button.dataset.lang);
    }));

    // Spanish default unless the visitor chose otherwise.
    apply(localStorage.getItem('lang') === 'en' ? 'en' : 'es');
});
