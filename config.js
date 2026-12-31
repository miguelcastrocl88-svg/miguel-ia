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
// Contadores. Solo cifras reales: actualízalas cuando cambien.
const CIFRAS = [
  { antes: '+', numero: 25, texto: 'videos hechos con IA' },
  { antes: '', numero: 4, texto: 'negocios que ya usan mis videos' },
  { antes: '+', numero: 80, texto: 'cuentas entregadas cada semana' },
];
// Códigos de referido. Sin codigo ni link, la tarjeta dice «Código en camino». Para sumar otro, copia una línea.
const REFERIDOS = [
  { nombre: 'Evolut', logo: 'evolut.png', para: 'Vende online sin tener stock', codigo: '', link: 'https://evolut.cl/ref/mc-ads' },
  { nombre: 'OK Reviews', logo: 'ok-reviews.png', para: 'Reseñas con fotos y videos para tu tienda Shopify', codigo: 'MIGUE3PQ', link: 'https://okeyreviews.app/r/MIGUE3PQ', boton: 'Instalar', nota: 'En la app, escribe mi código donde dice «¿Te recomendó alguien?».' },
];
// Servidor de la ruleta: sortea y registra allá. En localhost la ruleta funciona en modo de prueba.
const API_RULETA = 'https://script.google.com/macros/s/AKfycby8fwpsNvxfXp0vGz2Rn8mAvkL0oWy8O_iIO6eW_oFk02wDrzGhjAVk_fGtGGB2UKfyiA/exec';
