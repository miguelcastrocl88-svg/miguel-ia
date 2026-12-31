// Lo que Miguel puede cambiar sin tocar el resto de la web.
const WHATSAPP = '56971902881';
const PRODUCTOS = [
  { id: 'canva',  logo: 'canva.png', nombre: 'Canva Pro',  detalle: '1 mes, plantillas listas para editar', precio: 2500 },
  { id: 'capcut', logo: 'capcut', nombre: 'CapCut Pro', detalle: '30 días, sin marca de agua',           precio: 4900 },
  { id: 'office', logo: 'office.svg', nombre: 'Office 365', detalle: 'Word, Excel y PowerPoint',             precio: 5470 },
  { id: 'vibi',   logo: 'vibi.jpg', nombre: 'Vibi.pro',   detalle: '131.000 créditos para tus voces',      precio: 6900 },
];
// Premios del minijuego, de menor a mayor puntaje.
const PREMIOS_JUEGO = [
  { puntos: 30, nombre: '10% de descuento' },
  { puntos: 55, nombre: '1 mes de Canva Pro' },
];
// Solo reseñas reales. Ejemplo: { nombre: 'Ana', estrellas: 5, texto: '...' }
const RESENAS = [];
// Tutoriales. Cada paso es un texto, o { texto, codigo } si lleva algo para copiar.
const TUTORIALES = [
  { logo: 'capcut', nombre: 'Entrar a CapCut Pro', pasos: [
    'Descarga CapCut en tu celular y ábrelo.',
    'Toca «Iniciar sesión» y elige el mismo método de la cuenta que te envié. Si es un correo, elige «Correo».',
    'Escribe el correo y la clave tal como te llegaron por WhatsApp.',
    'Para usarlo en el computador, instala CapCut, pulsa «Iniciar sesión» arriba a la izquierda y elige el código QR. Escanéalo con tu celular, ya con la cuenta abierta.',
  ], ojo: 'Si no ves Pro, casi siempre es porque entraste con otro método. Cierra sesión y vuelve al primer paso.' },
  { logo: 'canva.png', nombre: 'Entrar a Canva Pro', pasos: [
    'Busca en tu correo la invitación de Canva. Si no está, revisa spam.',
    'Pulsa el botón para unirte al equipo.',
    'Entra con el mismo correo que recibió la invitación. Si no tienes cuenta, créala con ese correo.',
    'En Canva, toca tu foto de perfil y elige el equipo al que te uniste.',
  ], ojo: 'La invitación vence a los 30 días. Si se te pasó, escríbeme.' },
  { logo: 'vibi.jpg', nombre: 'Crear voces de ElevenLabs en Vibi', pasos: [
    'Entra a vibi.pro, cambia el idioma a español y pulsa «Iniciar sesión con Google».',
    'Si te envié un código, abre «Código de regalo», pégalo y pulsa «Canjear».',
    'Abre «Texto a voz» y elige ElevenLabs como proveedor.',
    'Busca una voz, escucha la muestra y selecciónala.',
    'Pega tu guion, genera el audio y descárgalo.',
  ], ojo: 'Descarga tus audios altiro: Vibi los borra después de 6 horas.' },
  { logo: 'eleven', nombre: 'Usar la API de Vibi', pasos: [
    'Con tu cuenta abierta, entra a «Documentación de la API» y copia tu «Clave de API».',
    'En «Voces», copia el ID de la voz que quieras.',
    { texto: 'Pega esto en la Terminal, con tu clave y el ID de tu voz:', codigo: `curl -X POST "https://api.vibi.pro/v1/text-to-speech/ID_DE_LA_VOZ" \\
  -H "xi-api-key: TU_CLAVE" \\
  -H "Content-Type: application/json" \\
  -d '{"text": "Hola, esta es mi voz", "model_id": "eleven_v3", "language_code": "es"}'` },
    'Abre el historial de tu cuenta para escuchar y descargar el audio.',
  ], ojo: 'Cada audio descuenta créditos de tu cuenta.' },
  { logo: 'claude', nombre: 'Usar la API de Claude', pasos: [
    'Ten a mano tu clave. Si usas tu propia cuenta, créala en platform.claude.com, en «API keys».',
    { texto: 'Instala Claude Code. Luego, en la Terminal del Mac, pega esto con tu clave:', codigo: 'export ANTHROPIC_API_KEY="TU_CLAVE"' },
    { texto: 'Si usas Windows, abre PowerShell y pega esto:', codigo: '$env:ANTHROPIC_API_KEY="TU_CLAVE"' },
    { texto: 'En esa misma ventana, abre Claude y acepta usar la clave:', codigo: 'claude' },
  ], ojo: 'La clave dura mientras la ventana siga abierta. Cada mensaje gasta tokens de tu saldo.' },
  { logo: 'codex', nombre: 'Usar la API de ChatGPT', pasos: [
    'Ten a mano tu clave. Si usas tu propia cuenta, créala en platform.openai.com/api-keys.',
    'En la app de ChatGPT para computador, elige la opción para entrar de otra forma, pega tu clave y continúa.',
    { texto: 'Si prefieres Codex en la Terminal del Mac, guarda tu clave:', codigo: 'export OPENAI_API_KEY="TU_CLAVE"' },
    { texto: 'Y entra con ella:', codigo: 'printenv OPENAI_API_KEY | codex login --with-api-key' },
  ], ojo: 'La API se cobra aparte: no usa los créditos de tu plan de ChatGPT.' },
];
// Planes para partir de cero. Con monto, la tarjeta muestra la cifra; sin monto, muestra titular.
const PLANES = [
  { antes: 'Genera tus primeros', monto: 50, incluye: ['Creas tu primer video con IA', 'Eliges un servicio simple para ofrecer', 'Preparas tu mensaje para conseguir tu primer cliente'] },
  { antes: 'Genera tus primeros', monto: 200, incluye: ['Armas un portafolio con tus videos', 'Aprendes a poner precio y a cotizar', 'Buscas clientes y cierras por WhatsApp'] },
  { antes: 'Aprende a generar', titular: 'Ingresos recurrentes con IA', incluye: ['Pasas de ventas sueltas a clientes mensuales', 'Produces contenido por tandas con Claude', 'Ordenas entregas, cobros y seguimiento'] },
];
// Preguntas frecuentes: [pregunta, respuesta].
const PREGUNTAS = [
  ['¿Cómo compro?', 'Agrega lo que quieras al carrito y envíame el pedido por WhatsApp. Ahí coordinamos el pago y la entrega.'],
  ['¿Cómo pago?', 'Por transferencia y en pesos chilenos. No necesitas tarjeta de crédito.'],
  ['¿Cómo recibo mi cuenta premium?', 'Te escribo por WhatsApp con lo que necesitas para entrar. En la sección Tutoriales están los pasos de cada herramienta.'],
  ['¿Qué hago si mi cuenta falla?', 'Escríbeme por WhatsApp con una captura del error y lo reviso contigo.'],
  ['¿Cuánto demora un video?', 'Depende de la duración y del estilo. Te confirmo la fecha de entrega antes de empezar.'],
  ['¿Necesito experiencia para aprender a usar Claude?', 'No. Partes por tus primeros videos, con skills y herramientas ya listas.'],
  ['¿También haces anuncios para Facebook?', 'Sí. Cuéntame de tu negocio en el formulario de empresas y te respondo con una propuesta.'],
  ['¿Quién puede girar la ruleta?', 'Mis clientes, una vez por persona. Usa el mismo WhatsApp con el que compraste.'],
];
// Contadores. Solo cifras reales: actualízalas cuando cambien.
const CIFRAS = [
  { antes: '', numero: 238, texto: 'videos hechos con IA' },
  { antes: '', numero: 7, texto: 'negocios que ya usan mis videos' },
  { antes: '+', numero: 80, texto: 'cuentas entregadas cada semana' },
];
// Códigos de referido. Sin codigo ni link, la tarjeta dice «Código en camino». Para sumar otro, copia una línea.
const REFERIDOS = [
  { nombre: 'Evolut', logo: 'evolut.png', para: 'Vende online sin tener stock', codigo: '', link: 'https://evolut.cl/ref/mc-ads' },
  { nombre: 'OK Reviews', logo: 'ok-reviews.png', para: 'Reseñas con fotos y videos para tu tienda Shopify', codigo: 'MIGUE3PQ', link: 'https://okeyreviews.app/r/MIGUE3PQ', boton: 'Instalar', nota: 'En la app, escribe mi código donde dice «¿Te recomendó alguien?».' },
];
// Servidor de la ruleta: sortea y registra allá. En localhost la ruleta funciona en modo de prueba.
const API_RULETA = 'https://script.google.com/macros/s/AKfycby8fwpsNvxfXp0vGz2Rn8mAvkL0oWy8O_iIO6eW_oFk02wDrzGhjAVk_fGtGGB2UKfyiA/exec';
