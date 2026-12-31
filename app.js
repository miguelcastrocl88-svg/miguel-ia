const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const quieto = matchMedia('(prefers-reduced-motion:reduce)').matches, fino = matchMedia('(hover:hover) and (pointer:fine)').matches;
const lim = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), mez = (a, b, t) => a + (b - a) * t, suave = t => t * t * (3 - 2 * t);
const wa = t => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(t)}`, pesos = n => '$' + n.toLocaleString('es-CL');
const leer = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d } catch { return d } }, guardar = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)) } catch {} };
const esc = t => String(t).replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`);
$$('[data-wa]').forEach(a => { a.href = wa(a.dataset.wa); a.target = '_blank'; a.rel = 'noopener' });
const raton = { x: innerWidth * .7, y: innerHeight * .4, vivo: false };
addEventListener('pointermove', e => { raton.x = e.clientX; raton.y = e.clientY; raton.vivo = e.pointerType === 'mouse' }, { passive: true });

/* ---------- contenido ---------- */
let n = 0;
$$('.ln').forEach(l => l.innerHTML = [...l.textContent].map(c => `<i style="--i:${n++}">${c}</i>`).join(''));
const letras = $$('.ln i').map(el => ({ el, a: 80 }));
const mazo = $('#mazo');
mazo.innerHTML = [2, 3, 1, 4, 5].map(i => `<button class="tel" data-v="${i}" aria-label="Ver video animado ${i}"><video src="media/v${i}.mp4" poster="media/v${i}.jpg" muted loop playsinline preload="metadata"></video></button>`).join('');
const tels = $$('.tel');
$('.onda').innerHTML = Array.from({ length: 22 }, (_, i) => `<i style="--h:${(.3 + Math.abs(Math.sin(i * 1.7)) * .7).toFixed(2)};animation-delay:-${(i * .37 % 1.3).toFixed(2)}s"></i>`).join('');
$('#cinta').innerHTML = Array(6).fill(['Videos animados', 'Aprende a usar Claude', 'Clínicas estéticas', 'Cuentas premium', 'Créditos de IA'].map(t => `<span>${t}</span>`).join('')).join('');
$('#grilla').innerHTML = PRODUCTOS.map((p, i) => `<div class="prod" style="--i:${i}"><article class="tarj"><div class="sigla${p.logo === 'vibi.jpg' ? ' foto' : ''}">${/\./.test(p.logo) ? `<img src="media/${p.logo}" alt="">` : `<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#lg-${p.logo}"/></svg>`}</div><h3>${p.nombre}</h3><p>${p.detalle}</p><div class="precio">${pesos(p.precio)}</div><button class="btn" data-suma="${p.id}" aria-label="Agregar ${p.nombre} al carrito">Agregar</button></article></div>`).join('');
$('#notas').innerHTML = [5, 4, 3, 2, 1].map(i => `<input type="radio" name="nota" id="n${i}" value="${i}" ${i === 5 ? 'checked' : ''} aria-label="${i} de 5"><label for="n${i}" aria-hidden="true">★</label>`).join('');
$('#lista').innerHTML = RESENAS.length ? RESENAS.map(r => `<div class="res"><b aria-label="${r.estrellas} de 5">${'★'.repeat(r.estrellas)}</b><p>${esc(r.texto)}</p><p class="nota">${esc(r.nombre)}</p></div>`).join('') : '<p class="bajada">Todavía no hay reseñas publicadas. Si ya trabajaste conmigo, la primera puede ser la tuya.</p>';

const sello = i => /\./.test(i) ? `<img src="media/${i}" alt="">` : `<svg viewBox="0 0 24 24"><use href="#lg-${i}"/></svg>`;
$('#planes').innerHTML = PLANES.map(p => { const n = p.monto ? `${p.antes} US$${p.monto}` : `${p.antes} ${p.titular.toLowerCase().replace(' ia', ' IA')}`; return `<div class="sube"><article class="plan"><h3 aria-label="${esc(n)}"><small>${esc(p.antes)}</small>${p.monto ? `<span class="monto"><i>US$</i><span data-n="${p.monto}">${p.monto}</span></span>` : `<span class="monto letra">${esc(p.titular)}</span>`}</h3><ul>${p.incluye.map(x => `<li>${esc(x)}</li>`).join('')}</ul><a class="btn claro" href="${esc(wa(`Hola Miguel, estoy partiendo de cero y me interesa el plan «${n}».`))}" target="_blank" rel="noopener">Quiero este plan</a></article></div>` }).join('');
$('#billetera').onclick = e => { const b = e.currentTarget; b.classList.remove('sacude'); void b.offsetWidth; b.classList.add('sacude') };
$('#faq').innerHTML = PREGUNTAS.map(([p, r]) => `<details class="tuto" name="faq"><summary><h3>${esc(p)}</h3></summary><p class="ojo">${esc(r)}</p></details>`).join('');
$('#tutos').innerHTML = TUTORIALES.map(t => `<details class="tuto" name="tuto"><summary><b class="l-${t.logo.split('.')[0]}">${sello(t.logo)}</b><h3>${esc(t.nombre)}</h3></summary><ol>${t.pasos.map(p => `<li>${esc(p.texto || p)}${p.codigo ? `<div class="cmd"><pre>${esc(p.codigo)}</pre><button class="btn claro chico" data-copia="${esc(p.codigo)}">Copiar</button></div>` : ''}</li>`).join('')}</ol><p class="ojo">${esc(t.ojo)}</p></details>`).join('');
$('#codigos').innerHTML = REFERIDOS.map(r => `<article class="cod">${r.logo ? `<img src="media/${r.logo}" alt="" width="72" height="72">` : ''}<div class="info"><h3>${esc(r.nombre)}</h3><p>${esc(r.para)}</p>${r.nota ? `<p class="nota">${esc(r.nota)}</p>` : ''}</div><div class="fila">${r.codigo ? `<button class="btn claro" data-copia="${esc(r.codigo)}">Copiar ${esc(r.codigo)}</button>` : ''}${/^https:/.test(r.link) ? `<a class="btn" target="_blank" rel="noopener sponsored" href="${esc(r.link)}">${esc(r.boton || 'Registrarme')}</a>` : ''}${r.codigo || r.link ? '' : '<span class="nota">Código en camino</span>'}</div></article>`).join('');
$$('[data-copia]').forEach(b => { const t = b.textContent; b.onclick = async () => { try { await navigator.clipboard.writeText(b.dataset.copia); b.textContent = 'Copiado' } catch { const p = b.previousElementSibling; if (p?.matches('pre')) { getSelection().selectAllChildren(p); b.textContent = 'Cópialo de arriba' } else b.textContent = b.dataset.copia } setTimeout(() => b.textContent = t, 1800) } });

$('#logos').innerHTML = Array(4).fill([['claude', 'Claude'], ['eleven', 'ElevenLabs'], ['canva.png', 'Canva'], ['capcut', 'CapCut'], ['codex', 'Codex'], ['office.svg', 'Office'], ['vibi.jpg', 'Vibi'], ['anthropic', 'Anthropic']].map(([i, t]) => `<span><b class="l-${i.split('.')[0]}">${sello(i)}</b>${t}</span>`).join('')).join('');
$('#cifras').innerHTML = CIFRAS.map(c => `<div class="cifra"><strong aria-label="${c.antes}${c.numero}">${c.antes}<span data-n="${c.numero}">${c.numero}</span></strong><p>${esc(c.texto)}</p></div>`).join('');
if (!quieto) {
  const cuenta = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; cuenta.unobserve(e.target); const n = +e.target.dataset.n, t0 = performance.now(); (function sube(t) { const p = lim((t - t0) / 1700); e.target.textContent = Math.round(n * (1 - Math.pow(1 - p, 4))); if (p < 1) requestAnimationFrame(sube) })(t0) }), { threshold: .6 });
  $$('[data-n]').forEach(e => cuenta.observe(e));
  const el = $('#tipea'), F = ['Creo videos animados', 'Muevo clínicas en redes', 'Hago anuncios que venden', 'Te enseño a usar Claude']; let f = 0, i = F[0].length, dir = 0, espera = 26; // dir 0: borra, 1: escribe
  setInterval(() => { if (espera-- > 0) return; if (dir) { el.textContent = F[f].slice(0, ++i); if (i >= F[f].length) { dir = 0; espera = 34 } } else { i = Math.max(0, i - 2); el.textContent = F[f].slice(0, i); if (!i) { dir = 1; f = (f + 1) % F.length; espera = 4 } } }, 55);
}
/* brillo que sigue al mouse en las tarjetas de vidrio */
if (fino) $$('.caja,.tarj,.cod,.tuto,.plan,.panel').forEach(v => v.addEventListener('pointermove', e => { const r = v.getBoundingClientRect(); v.style.setProperty('--bx', e.clientX - r.left + 'px'); v.style.setProperty('--by', e.clientY - r.top + 'px') }));

/* ---------- malla de luz de la portada ---------- */
const mc = $('#malla'), mg = mc.getContext('2d'); let nodos = [], mallaViva = false;
function malla(W, H, Y, dt, x, y) {
  const ver = 1 - lim(Y / (H * 1.6)); if (ver <= 0) { if (mallaViva) { mallaViva = false; mg.clearRect(0, 0, mc.width, mc.height) } return } mallaViva = true;
  if (!nodos.length) nodos = Array.from({ length: W > 900 ? 110 : 42 }, () => ({ x: Math.random(), y: Math.random(), vx: (Math.random() - .5) * .0007, vy: (Math.random() - .5) * .0007, r: 1.4 + Math.random() * 2 }));
  const D = mc.width / W; mg.setTransform(D, 0, 0, D, 0, 0); mg.clearRect(0, 0, W, H); mg.lineWidth = 1;
  const P = nodos.map(n => { n.x = (n.x + n.vx * dt + 1) % 1; n.y = (n.y + n.vy * dt + 1) % 1; let px = n.x * W, py = n.y * H; const d = Math.hypot(px - x, py - y), c = Math.exp(-d * d / 42000); return { x: px + (x - px) * c * .16, y: py + (y - py) * c * .16, c, r: n.r } });
  for (let i = 0; i < P.length; i++) { const a = P[i];
    for (let j = i + 1; j < P.length; j++) { const b = P[j], dx = a.x - b.x, dy = a.y - b.y, d = dx * dx + dy * dy; if (d < 28900) { mg.globalAlpha = ver * (1 - Math.sqrt(d) / 170) * (.42 + .6 * Math.max(a.c, b.c)); mg.strokeStyle = '#A98BFF'; mg.beginPath(); mg.moveTo(a.x, a.y); mg.lineTo(b.x, b.y); mg.stroke() } }
    mg.globalAlpha = ver * (.45 + .55 * a.c); mg.fillStyle = a.c > .3 ? '#3DE8FF' : '#A98BFF'; mg.beginPath(); mg.arc(a.x, a.y, a.r + a.c * 1.6, 0, 7); mg.fill() }
  mg.globalAlpha = 1;
}

/* ---------- aparición y videos ---------- */
const ve = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('ya'); ve.unobserve(e.target) } }), { threshold: .12 });
$$('.sube,.prod').forEach(e => ve.observe(e));
const reproduce = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && !quieto ? e.target.play().catch(() => {}) : e.target.pause()), { threshold: .05 });
$$('main video').forEach(v => reproduce.observe(v));
const enlaces = $$('nav a');
const donde = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) enlaces.forEach(a => a.classList.toggle('aqui', a.hash === '#' + e.target.id)) }), { rootMargin: '-45% 0px -50%' });
$$('main>section').forEach(s => donde.observe(s));

const pant = $('#pantalla'), vc = pant.querySelector('video');
$('#sonido').onclick = e => { vc.muted = !vc.muted; e.currentTarget.textContent = vc.muted ? 'Activar sonido' : 'Silenciar'; if (!vc.muted) { vc.currentTime = 0; vc.play().catch(() => {}) } };

/* ---------- servicios ---------- */
const paneles = $$('.panel');
const activa = p => paneles.forEach(q => { q.classList.toggle('activo', q === p); q.querySelector('.cab').setAttribute('aria-expanded', q === p) });
paneles.forEach(p => { p.querySelector('.cab').addEventListener('click', () => {
  if (quieto) return activa(p);
  const y = serv.offsetTop + (serv.offsetHeight - fija.clientHeight) * (paneles.indexOf(p) + .5) / paneles.length;
  lenis ? lenis.scrollTo(y) : scrollTo({ top: y, behavior: 'smooth' });
}) });
/* servicios: la sección queda fija y el scroll abre cada panel; la lista se corre para que el abierto se vea entero */
const serv = $('#servicios'), fija = $('.fija'), corre = $('.corre'); let abierto = 0, altos = [];
const corrida = () => { const lista = $('#paneles'), i = abierto, arriba = lista.offsetTop + (innerWidth <= 900 ? i * (92 + 16) : 0); corre.style.transform = `translateY(${Math.min(0, Math.max(76, fija.clientHeight - altos[i] - 24) - arriba)}px)` };
const midePaneles = () => { if (quieto) return; serv.classList.add('mide'); altos = paneles.map(p => { activa(p); return p.offsetHeight }); activa(paneles[abierto]); corrida(); void corre.offsetHeight; serv.classList.remove('mide') };
midePaneles(); addEventListener('resize', midePaneles); document.fonts?.ready.then(midePaneles);

{ const el = $('#escribe'), F = ['Crea un video para mi tienda', 'Escribe un gancho que venda', 'Agrega voz y subtítulos'], pan = el.closest('.panel'); let f = 0, i = 0, pausa = 0;
  el.textContent = F[0];
  if (!quieto) setInterval(() => { if (!pan.classList.contains('activo')) return; if (pausa-- > 0) return; if (++i > F[f].length) { i = 0; f = (f + 1) % F.length } el.textContent = F[f].slice(0, i); if (i === F[f].length) pausa = 26 }, 60) }

/* ---------- botones con imán, tarjetas que se inclinan ---------- */
$$('.btn').forEach(b => b.addEventListener('pointerenter', e => { const r = b.getBoundingClientRect(); b.style.setProperty('--x', e.clientX - r.left + 'px'); b.style.setProperty('--y', e.clientY - r.top + 'px') }));
if (fino && !quieto) {
  $$('.iman').forEach(b => {
    b.addEventListener('pointermove', e => { const r = b.getBoundingClientRect(); b.style.translate = `${(e.clientX - r.left - r.width / 2) * .22}px ${(e.clientY - r.top - r.height / 2) * .3}px` });
    b.addEventListener('pointerleave', () => { b.animate([{ translate: b.style.translate }, { translate: '0 0' }], { duration: 600, easing: 'cubic-bezier(.2,1.8,.4,1)' }); b.style.translate = '' });
  });
  $$('.prod').forEach(c => {
    const t = c.firstElementChild;
    c.addEventListener('pointermove', e => { const r = c.getBoundingClientRect(); t.style.setProperty('--ry', ((e.clientX - r.left) / r.width - .5) * 22 + 'deg'); t.style.setProperty('--rx', (.5 - (e.clientY - r.top) / r.height) * 18 + 'deg') });
    c.addEventListener('pointerleave', () => { t.style.removeProperty('--rx'); t.style.removeProperty('--ry') });
  });
}

/* ---------- chispas al pinchar ---------- */
const cv = $('#chispas'), cx = cv.getContext('2d'); let ch = [];
function estalla(x, y, cant = 14, f = 1) { if (quieto) return; for (let i = 0; i < cant; i++) { const a = Math.random() * 6.283, v = (2 + Math.random() * 6) * f; ch.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, l: 1, c: i % 4 ? '#A98BFF' : '#3DE8FF' }) } }
addEventListener('click', e => { if (e.clientX || e.clientY) estalla(e.clientX, e.clientY) });

/* ---------- fondo WebGL ---------- */
const fc = $('#fondo'), gl = fc.getContext('webgl', { antialias: false, alpha: false }); let U;
if (gl) {
  const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(o)); return o }, p = gl.createProgram();
  gl.attachShader(p, sh(gl.VERTEX_SHADER, 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'));
  gl.attachShader(p, sh(gl.FRAGMENT_SHADER, `precision highp float;uniform vec2 r,m;uniform float t,s,v,k;
  vec3 h(vec3 x){return mod(((x*34.)+1.)*x,289.);}
  float n(vec2 u){const vec4 C=vec4(.211324865,.366025404,-.577350269,.024390244);vec2 i=floor(u+dot(u,C.yy)),x0=u-i+dot(i,C.xx),j=x0.x>x0.y?vec2(1,0):vec2(0,1);vec4 x=x0.xyxy+C.xxzz;x.xy-=j;i=mod(i,289.);vec3 p=h(h(i.y+vec3(0,j.y,1))+i.x+vec3(0,j.x,1)),q=max(.5-vec3(dot(x0,x0),dot(x.xy,x.xy),dot(x.zw,x.zw)),0.);q*=q;q*=q;vec3 f=2.*fract(p*C.www)-1.,g=abs(f)-.5,o=floor(f+.5),a=f-o;q*=1.79284291-.85373473*(a*a+g*g);vec3 w;w.x=a.x*x0.x+g.x*x0.y;w.yz=a.yz*x.xz+g.yz*x.yw;return 130.*dot(q,w);}
  void main(){vec2 u=gl_FragCoord.xy/r.y;float d=distance(u,m/r.y);
  float f=n(u*.75+vec2(t*.03,-s*.35+t*.02))+.35*n(u*1.7-vec2(t*.04,s*.5));f+=.55*exp(-d*d*9.);
  float w=abs(fract(f*6.)-.5);float px=6./r.y*2.2;float l=1.-smoothstep(0.,px*(1.6+v*3.)+.03,w);
  vec3 c=vec3(.043,.035,.125);c=mix(c,vec3(.13,.08,.36),smoothstep(-.2,1.4,f)*.75);c+=vec3(.486,.302,1.)*l*(.2+.55*exp(-d*d*7.)+v*.25)*k;gl_FragColor=vec4(c,1.);}`));
  gl.linkProgram(p); gl.useProgram(p); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const a = gl.getAttribLocation(p, 'a'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
  U = Object.fromEntries('r m t s v k'.split(' ').map(k => [k, gl.getUniformLocation(p, k)]));
}
let DP = 1, FE = 1;
function mide() { DP = Math.min(devicePixelRatio, 2); FE = Math.min(devicePixelRatio, 1.25); cv.width = innerWidth * DP; cv.height = innerHeight * DP; mc.width = innerWidth * FE; mc.height = innerHeight * FE; fc.width = innerWidth * FE; fc.height = innerHeight * FE; gl?.viewport(0, 0, fc.width, fc.height) }
mide(); addEventListener('resize', mide);

/* ---------- ruleta: dibujo ---------- */
const CAS = [['d10', '10%', 'dcto.', 1], ['regalo', 'Regalo', 'sorpresa', 0], ['d20', '20%', 'dcto.', 2], ['d10', '10%', 'dcto.', 1], ['doble', '10% en 2', 'compras', 0], ['sorpresa', 'Premio', 'sorpresa', 2]];
{ const q = (a, r) => [Math.sin(a) * r, -Math.cos(a) * r].map(v => v.toFixed(1)).join(' '), C = [['#fff', '#0B0920'], ['#7C4DFF', '#fff'], ['#2A1C73', '#fff']];
  $('#rueda').innerHTML = '<circle r="296" fill="#171338" stroke="#7C4DFF" stroke-width="6"/><g id="disco">' + CAS.map((c, i) => { const a = i * Math.PI / 3, [f, t] = C[c[3]], g = /^\d+%$/.test(c[1]); return `<path d="M0 0L${q(a - Math.PI / 6, 252)}A252 252 0 0 1 ${q(a + Math.PI / 6, 252)}Z" fill="${f}" stroke="#0B0920" stroke-width="6"/><g transform="rotate(${i * 60})" text-anchor="middle" font-family="Anybody" font-weight="800" fill="${t}"><text y="-168" font-size="${g ? 58 : 32}" style="font-stretch:75%">${c[1]}</text><text y="-132" font-size="25" style="font-stretch:75%">${c[2]}</text></g>` }).join('') + '</g>' +
  Array.from({ length: 24 }, (_, i) => { const [x, y] = q(i * Math.PI / 12 + .13, 274).split(' '); return `<circle class="foco" cx="${x}" cy="${y}" r="6"/>` }).join('') + '<circle r="44" fill="#0B0920" stroke="#7C4DFF" stroke-width="6"/><path id="aguja" d="M-27-322H27L0-250Z" fill="#3DE8FF" stroke="#0B0920" stroke-width="6" stroke-linejoin="round"/>' }
const disco = $('#disco'), focos = $$('.foco'); let ang = 0, girando = false, girada = false;

/* ---------- un solo ciclo de animación ---------- */
const viaje = $('.viaje'), intro = $('#intro'), rotulo = $('#rotulo'), barra = $('#barra'), estiran = $$('.estira'), cinta = $('#cinta'), rueda = $('.rueda');
let sy = scrollY, vel = 0, prev = scrollY, cin = 0, mx = raton.x, my = raton.y, pv = 0, t0 = performance.now(), ultBarra = scrollY;
const alto = () => document.documentElement.scrollHeight - innerHeight;
const lenis = !quieto && fino && window.Lenis ? new Lenis({ lerp: .12, anchors: true }) : null;
$$('dialog').forEach(d => new MutationObserver(() => d.open ? lenis?.stop() : lenis?.start()).observe(d, { attributes: true, attributeFilter: ['open'] }));
const logos = $('#logos'); let lx = 0;
function cuadro(t) {
  lenis?.raf(t);
  const dt = Math.min((t - t0) / 16.67, 3); t0 = t;
  const W = innerWidth, H = innerHeight, movil = W <= 900, Y = scrollY;
  vel = mez(vel, lim((Y - prev) / 40, -1.5, 1.5), .12 * dt); prev = Y; sy = mez(sy, Y, 1 - Math.pow(.86, dt));
  mx = mez(mx, raton.x, .08 * dt); my = mez(my, raton.y, .08 * dt);
  // lecturas
  const meta = lim(Y / Math.max(1, viaje.offsetHeight - H)), rs = estiran.map(e => e.getBoundingClientRect().top), rr = rueda.getBoundingClientRect(), pt = pant.parentNode.getBoundingClientRect().top, total = alto(), enViaje = Y < viaje.offsetHeight;
  const lr = Y < H * .8 ? letras.map(l => { const r = l.el.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2] }) : null;
  const xCinta = cinta.scrollWidth / 6, xLogos = logos.scrollWidth / 4;
  const ps = -serv.getBoundingClientRect().top / Math.max(1, serv.offsetHeight - fija.clientHeight);
  // escrituras
  if (!quieto) { const n = Math.min(paneles.length - 1, Math.floor(lim(ps) * paneles.length)); if (n !== abierto) { abierto = n; activa(paneles[n]); corrida() } }
  pv = quieto ? 0 : mez(pv, meta, 1 - Math.pow(.88, dt));
  $('#progreso').style.scale = `${total ? Y / total : 0} 1`; barra.classList.toggle('baja', Y > H * .6);
  if (Math.abs(Y - ultBarra) > 12) { barra.classList.toggle('oculta', Y > ultBarra && Y > H * 2 && !barra.contains(document.activeElement)); ultBarra = Y }
  if (lr && !quieto) lr.forEach(([x, y], i) => { const l = letras[i], d = Math.hypot(x - raton.x, y - raton.y), o = raton.vivo ? 72 + 72 * Math.exp(-d * d / 26000) : 82 + 24 * Math.sin(t / 900 - i * .7); l.a = mez(l.a, o, .12 * dt); l.el.style.fontStretch = l.a.toFixed(1) + '%' });
  if (enViaje) {
    const a = suave(lim(pv / .42)), b = lim((pv - .45) / .5), sal = suave(lim(pv / .22));
    intro.style.transform = movil ? `translateY(${-sal * 120}px)` : `translateX(${-sal * 45}vw) rotate(${-sal * 6}deg)`; intro.style.opacity = 1 - sal; intro.style.visibility = sal > .97 ? 'hidden' : '';
    rotulo.style.opacity = suave(lim((pv - .24) / .16)); rotulo.style.transform = `translateY(${(1 - a) * 60}px)`;
    const tw = tels[0].offsetWidth, paso = movil ? tw + 22 : Math.min(tw + 26, (W - 60 - tw) / 4), pan = movil ? mez(2, -2, b) * paso : 0;
    tels.forEach((el, i) => { const k = i - 2, flota = Math.sin(t / 1100 + i * 1.3) * 9;
      const x0 = movil ? k * W * .15 : W * .235 + k * tw * .42, y0 = (movil ? H * .31 : 10) + Math.abs(k) * 20 + flota, x1 = k * paso + pan, c = movil ? x1 / W : k * .2, y1 = H * .09 + (movil ? 0 : Math.sin(b * Math.PI * 2 + i) * 16) + flota * .4;
      const px = (mx / W - .5), py = (my / H - .5);
      el.style.zIndex = 5 - Math.abs(k);
      el.style.transform = `translate3d(${mez(x0, x1, a) + (1 - a) * px * 30 * (3 - Math.abs(k))}px,${mez(y0, y1, a) + (1 - a) * py * 20}px,${mez(-Math.abs(k) * 70, -Math.abs(c) * 90, a)}px) rotateY(${mez(k * -5 + px * 16, -c * 42, a) + vel * 12}deg) rotateZ(${mez(k * 7, 0, a)}deg)` });
  }
  const tope = movil ? 84 : 118; estiran.forEach((e, i) => e.style.setProperty('--an', quieto ? tope * .85 + '%' : mez(50, tope, suave(lim((H - rs[i]) / (H * .62)))).toFixed(1) + '%'));
  if (!quieto) { cin = (cin + (1.1 + Math.abs(vel) * 9) * dt) % xCinta; cinta.style.transform = `translateX(${-cin}px) skewX(${-vel * 14}deg)`; lx = (lx + (.8 + Math.abs(vel) * 7) * dt) % xLogos; logos.style.transform = `translateX(${lx - xLogos}px)`; malla(W, H, Y, dt, mx, my) }
  if (!quieto && pt < H * 1.2 && pt > -H * 1.5) { const p = suave(lim((H - pt) / (H * .8))); pant.style.transform = `perspective(1200px) translateY(${(1 - p) * 90}px) rotateY(${(1 - p) * -38 + (fino ? (mx / W - .5) * 10 : 0)}deg) rotateZ(${(1 - p) * 9}deg) scale(${mez(.7, 1, p)})` }
  if (rr.top < H && rr.bottom > 0) {
    if (!girando && !girada && !quieto) { ang = (H - rr.top) * .06; disco.setAttribute('transform', `rotate(${ang})`) }
    const f = Math.floor(t / (girando ? 70 : 420)); focos.forEach((c, i) => c.setAttribute('fill', (i + f) % 3 ? '#4B3F94' : '#3DE8FF'));
  }
  if (gl && (!quieto || !cuadro.ya)) { cuadro.ya = 1; gl.uniform2f(U.r, fc.width, fc.height); gl.uniform2f(U.m, mx * FE, (H - my) * FE); gl.uniform1f(U.t, t / 1000); gl.uniform1f(U.s, sy / H); gl.uniform1f(U.v, Math.min(1, Math.abs(vel))); gl.uniform1f(U.k, mez(1, .38, lim(Y / (H * 1.5)))); gl.drawArrays(gl.TRIANGLES, 0, 3) }
  if (ch.length || cuadro.s) { cuadro.s = ch.length; cx.setTransform(DP, 0, 0, DP, 0, 0); cx.clearRect(0, 0, W, H); ch = ch.filter(p => p.l > 0); for (const p of ch) { cx.strokeStyle = p.c; cx.globalAlpha = p.l; cx.lineWidth = 3; cx.lineCap = 'round'; cx.beginPath(); cx.moveTo(p.x, p.y); cx.lineTo(p.x - p.vx * 2.2, p.y - p.vy * 2.2); cx.stroke(); p.x += p.vx * dt; p.y += p.vy * dt; p.vx *= .95; p.vy = p.vy * .95 + .14 * dt; p.l -= .024 * dt } cx.globalAlpha = 1 }
  requestAnimationFrame(cuadro);
}
requestAnimationFrame(cuadro);

/* ---------- ventanas ---------- */
$$('dialog').forEach(d => { d.querySelector('.cerrar').onclick = () => d.close(); d.addEventListener('click', e => { if (e.target === d) { const r = d.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) d.close() } }) });
tels.forEach(b => b.onclick = () => { const v = $('#grande'); v.src = `media/v${b.dataset.v}.mp4`; $('#dVideo').showModal(); v.play().catch(() => {}) });
$('#dVideo').addEventListener('close', () => $('#grande').pause());

/* ---------- carrito ---------- */
let carro = leer('mia-carrito', {}), premioJ = leer('mia-premio', null);
function pinta() {
  const L = PRODUCTOS.filter(p => carro[p.id] > 0), total = L.reduce((s, p) => s + p.precio * carro[p.id], 0), cant = L.reduce((s, p) => s + carro[p.id], 0);
  $('#cuenta').textContent = cant; $('#abrirCarrito').setAttribute('aria-label', `Abrir carrito, ${cant} productos`); guardar('mia-carrito', carro);
  $('#items').innerHTML = L.length ? L.map(p => `<div class="item"><b>${p.nombre}</b><span>${pesos(p.precio * carro[p.id])}</span><span class="nota">${pesos(p.precio)} c/u</span><div class="cant"><button data-id="${p.id}" data-d="-1" aria-label="Quitar uno de ${p.nombre}">−</button><span>${carro[p.id]}</span><button data-id="${p.id}" data-d="1" aria-label="Sumar uno de ${p.nombre}">+</button></div></div>`).join('') : '<p class="bajada">Está vacío. Agrega un producto y aparecerá aquí.</p>';
  const msj = `Hola Miguel, quiero este pedido:\n${L.map(p => `${carro[p.id]} x ${p.nombre}: ${pesos(p.precio * carro[p.id])}`).join('\n')}\nTotal: ${pesos(total)}${premioJ ? `\nPremio del minijuego: ${premioJ.nombre}` : ''}`;
  $('#pie').innerHTML = L.length ? `${premioJ ? `<p class="nota">Premio del minijuego: ${premioJ.nombre}. Lo confirmo al responder.</p>` : ''}<div class="total"><span>Total</span><span>${pesos(total)}</span></div><a class="btn" target="_blank" rel="noopener" href="${wa(msj)}">Enviar pedido por WhatsApp</a>` : '';
}
pinta();
$('#abrirCarrito').onclick = () => $('#dCarrito').showModal();
$('#items').addEventListener('click', e => { const b = e.target.closest('[data-d]'); if (b) { const { id, d } = b.dataset; carro[id] += +d; pinta(); ($(`[data-id=${id}][data-d="${d}"]`) || $('#dCarrito .cerrar')).focus() } });
$$('[data-suma]').forEach(b => b.onclick = () => {
  const id = b.dataset.suma, s = b.parentNode.querySelector('.sigla'), llega = () => { carro[id] = (carro[id] || 0) + 1; pinta(); $('#abrirCarrito').animate([{ scale: 1 }, { scale: 1.35 }, { scale: 1 }], { duration: 450 }) };
  if (quieto) return llega();
  barra.classList.remove('oculta'); const a = s.getBoundingClientRect(), c = s.cloneNode(true); c.style.cssText = `position:fixed;z-index:50;margin:0;left:${a.left}px;top:${a.top}px;pointer-events:none`; document.body.append(c);
  const dx = $('#abrirCarrito').getBoundingClientRect().left - a.left, dy = 14 - a.top;
  c.animate([{ transform: 'none' }, { transform: `translate(${dx * .4}px,${dy * .4 - 130}px) scale(1.25) rotate(150deg)`, offset: .45 }, { transform: `translate(${dx}px,${dy}px) scale(.3) rotate(360deg)` }], { duration: 850, easing: 'cubic-bezier(.4,0,.3,1)' }).onfinish = () => { c.remove(); llega(); estalla(a.left + dx + 20, 36, 18) };
});

/* ---------- formularios que salen por WhatsApp ---------- */
$('#fEmpresa').onsubmit = e => { e.preventDefault(); const d = new FormData(e.target); open(wa(`Hola Miguel, soy ${d.get('nombre')} de ${d.get('empresa')}.\nNecesito: ${d.get('tipo')}\n${d.get('mensaje')}`), '_blank', 'noopener') };
$('#fResena').onsubmit = e => { e.preventDefault(); const d = new FormData(e.target); open(wa(`Reseña para tu web\nNota: ${d.get('nota')} de 5\nNombre: ${d.get('nombre')}\n${d.get('texto')}`), '_blank', 'noopener') };

/* ---------- ruleta: giro ---------- */
const local = location.protocol !== 'https:', NOM = { d10: '10% de descuento', doble: '10% en tus próximas 2 compras', regalo: 'Regalo sorpresa: 1 mes de Canva Pro', d20: '20% de descuento', sorpresa: 'Premio sorpresa: 1 mes de CapCut Pro' };
$('#demo').hidden = !local;
async function pide(d) {
  if (!local) return (await fetch(API_RULETA, { method: 'POST', credentials: 'omit', body: JSON.stringify(d) })).json();
  if (!d.nombre.trim()) return { error: 'Escribe tu nombre.' };
  if (!/^(56)?9\d{8}$/.test(d.fono.replace(/\D/g, ''))) return { error: 'Revisa tu WhatsApp: son 9 números y parte con 9.' };
  if (!/^\S+@\S+\.\S+$/.test(d.correo)) return { error: 'Revisa tu correo.' };
  if (!d.acepta) return { error: 'Marca la casilla para poder girar.' };
  const id = CAS[Math.floor(Math.random() * 6)][0]; return { id, nombre: NOM[id], codigo: 'PRUEBA' };
}
function muestra(r) { $('#premioR').textContent = r.nombre; $('#codigoR').textContent = r.codigo; const a = $('#waR'); a.href = wa(`Hola Miguel, gané "${r.nombre}" en la ruleta. Mi código es ${r.codigo}`); a.target = '_blank'; a.rel = 'noopener'; $('#fRuleta').hidden = true; $('#gano').hidden = false }
$('#fRuleta').onsubmit = async e => {
  e.preventDefault(); const f = e.target, b = f.querySelector('button'), er = $('#errRuleta'), libre = () => { b.disabled = false; b.textContent = 'Girar la ruleta' };
  b.disabled = true; b.textContent = 'Girando…'; er.textContent = ''; let r;
  try { r = await pide({ nombre: f.nombre.value, fono: f.fono.value, correo: f.correo.value, acepta: f.acepta.checked }) } catch { r = null }
  if (!r || r.error) { er.textContent = r ? r.error : 'No se pudo conectar. Intenta de nuevo.'; return libre() }
  if (!local) guardar('mia-ruleta', r);
  const op = CAS.map((c, i) => c[0] === r.id ? i : -1).filter(i => i >= 0), i = op[Math.floor(Math.random() * op.length)] ?? 0;
  girando = girada = true; const de = ang, a = 360 * 7 - i * 60 + (Math.random() - .5) * 34, dur = quieto ? 1 : 5600, ini = performance.now(); let ult = 0;
  if (innerWidth <= 900) rueda.scrollIntoView({ block: 'center' });
  (function gira(t) { const p = lim((t - ini) / dur); ang = mez(de, a, 1 - Math.pow(1 - p, 4)); disco.setAttribute('transform', `rotate(${ang})`); const c = Math.floor((ang + 30) / 60); if (c !== ult) { ult = c; if (!quieto) $('#aguja').animate([{ transform: 'rotate(0)' }, { transform: 'rotate(-3deg)' }, { transform: 'rotate(0)' }], 130) }
    if (p < 1) return requestAnimationFrame(gira); girando = false; const q = rueda.getBoundingClientRect(); for (let k = 0; k < 4; k++) setTimeout(() => estalla(q.left + q.width * Math.random(), q.top + q.height * Math.random() * .7, 40, 1.6), k * 180); muestra(r); $('#gano').focus({ preventScroll: innerWidth > 900 }) })(ini);
};
{ const r = !local && leer('mia-ruleta', null); if (r?.codigo) muestra(r) }

/* ---------- minijuego ---------- */
const dj = $('#dJuego'), jc = $('#cancha'), g = jc.getContext('2d'), av = $('#aviso'); let J = null;
const inicio = () => { J = null; av.hidden = false; av.innerHTML = `<h2>Atrapa los créditos</h2><p>Mueve la barra con el dedo, el mouse o las flechas.<br>Violeta suma 1, cian suma 3 y blanco resta 3.</p><p>${PREMIOS_JUEGO.map(p => `${p.puntos} puntos: <b>${p.nombre}</b>`).join('<br>')}</p><button class="btn" id="parte">Empezar</button>`; $('#parte').onclick = parte; $('#puntos').textContent = 0; $('#tiempo').textContent = 20 };
$('#jugar').onclick = () => { dj.showModal(); inicio() }; dj.addEventListener('close', () => J = null);
const teclas = {}; dj.addEventListener('keydown', e => { if (e.key.startsWith('Arrow')) { teclas[e.key] = 1; e.preventDefault() } }); addEventListener('keyup', e => delete teclas[e.key]);
const apunta = e => { if (J) J.meta = e.clientX - jc.getBoundingClientRect().left }; jc.addEventListener('pointermove', apunta); jc.addEventListener('pointerdown', apunta);
function parte() {
  av.hidden = true; const W = jc.clientWidth, H = jc.clientHeight, D = Math.min(devicePixelRatio, 2); jc.width = W * D; jc.height = H * D; g.setTransform(D, 0, 0, D, 0, 0);
  const yo = J = { W, H, x: W / 2, meta: W / 2, pts: 0, cosas: [], ef: [], sig: 0, t: 0, u: performance.now(), golpe: 0 };
  requestAnimationFrame(function paso(ahora) {
    if (J !== yo) return; const dt = Math.min((ahora - yo.u) / 1000, .05); yo.u = ahora; yo.t += dt; const queda = 20 - yo.t, B = Math.max(86, W * .2);
    if (teclas.ArrowLeft) yo.meta -= 760 * dt; if (teclas.ArrowRight) yo.meta += 760 * dt; yo.meta = lim(yo.meta, B / 2, W - B / 2); yo.x = mez(yo.x, yo.meta, 1 - Math.pow(.000001, dt));
    if (yo.t > yo.sig && queda > 1) { yo.sig = yo.t + mez(.42, .2, yo.t / 20); const z = Math.random(); yo.cosas.push({ x: 24 + Math.random() * (W - 48), y: -20, v: mez(H * .5, H * .95, yo.t / 20) * (.85 + Math.random() * .3), k: z < .16 ? 'malo' : z < .3 ? 'oro' : 'uno', f: Math.random() * 6 }) }
    g.fillStyle = '#0B0920'; g.fillRect(0, 0, W, H); const by = H - 34;
    yo.cosas = yo.cosas.filter(c => { c.y += c.v * dt; c.f += dt * 5;
      if (c.y > by - 16 && c.y < by + 20 && Math.abs(c.x - yo.x) < B / 2 + 12) { const s = c.k === 'malo' ? -3 : c.k === 'oro' ? 3 : 1; yo.pts = Math.max(0, yo.pts + s); yo.golpe = 1; $('#puntos').textContent = yo.pts; yo.ef.push({ x: c.x, y: by - 20, l: 1, s: s > 0 ? '+' + s : s }); return false }
      g.save(); g.translate(c.x, c.y); g.rotate(c.f * (c.k === 'malo' ? 1 : .35)); g.fillStyle = c.k === 'malo' ? '#fff' : c.k === 'oro' ? '#3DE8FF' : '#8C63FF'; g.beginPath();
      if (c.k === 'malo') for (let i = 0; i < 16; i++) { const r = i % 2 ? 9 : 18; g.lineTo(Math.cos(i * Math.PI / 8) * r, Math.sin(i * Math.PI / 8) * r) } else g.arc(0, 0, c.k === 'oro' ? 13 : 15, 0, 7);
      g.fill(); g.restore(); return c.y < H + 30 });
    yo.golpe *= Math.pow(.001, dt); g.fillStyle = '#7C4DFF'; g.beginPath(); g.roundRect(yo.x - B / 2 - yo.golpe * 8, by + yo.golpe * 6, B + yo.golpe * 16, 18, 9); g.fill();
    g.textAlign = 'center'; g.font = '800 26px Anybody'; g.fillStyle = '#fff'; yo.ef = yo.ef.filter(e => { g.globalAlpha = Math.max(0, e.l); g.fillText(e.s, e.x, e.y - (1 - e.l) * 60); return (e.l -= dt * 1.6) > 0 }); g.globalAlpha = 1;
    $('#tiempo').textContent = Math.max(0, Math.ceil(queda)); if (queda <= 0) return fin(yo.pts); requestAnimationFrame(paso);
  });
}
function fin(p) {
  J = null; const pr = PREMIOS_JUEGO.filter(x => p >= x.puntos).pop(), mejor = pr && (!premioJ || pr.puntos > premioJ.puntos); if (mejor) { premioJ = pr; guardar('mia-premio', pr); pinta() }
  av.hidden = false; av.innerHTML = pr ? `<h2>Ganaste</h2><p>${p} puntos. Tu premio: <b>${premioJ.nombre}</b></p><a class="btn" target="_blank" rel="noopener" href="${wa(`Hola Miguel, hice ${p} puntos en el minijuego y gané: ${premioJ.nombre}`)}">Pedir mi premio</a><button class="btn borde" id="parte">Jugar otra vez</button><p class="nota">Un premio por persona. Lo confirmo por WhatsApp.</p>` : `<h2>${p} puntos</h2><p>Te faltaron ${PREMIOS_JUEGO[0].puntos - p} para ganar ${PREMIOS_JUEGO[0].nombre}.</p><button class="btn" id="parte">Jugar otra vez</button>`;
  $('#parte').onclick = () => { $('#puntos').textContent = 0; parte() }; av.querySelector('.btn').focus();
}
