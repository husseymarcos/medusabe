// Contenido y conducta compartidos. El layout de cada dirección vive en su propio archivo.
const V = [];
const M = {
  REPO: 'https://github.com/husseymarcos/medusabe',
  reduce: matchMedia('(prefers-reduced-motion: reduce)'),
  // m('I2j ≤ I2') → matemática con subíndices reales
  m: (s) => `<span class="mt">${M.sub(s, 'i')}</span>`,
  h: (s) => `<span class="hand">${M.sub(s, 'span')}</span>`,
  sub: (s, t) => s.replace(/\b([A-Z])([0-9]*j?)(?![a-z])/g, (_, a, b) => `<${t}>${a}</${t}>${b ? `<sub>${b.replace('j', '<i>j</i>')}</sub>` : ''}`),
  sum: (idx) => `<span class="sum"><b>Σ</b><small>${idx}</small></span>`,

  habilidades: [['Variables de decisión', 4], ['Función objetivo', 4], ['Restricciones de capacidad', 3], ['Lógica con binarias', 2], ['Vínculo', 1]],
  errores: [['Copia mal la columna de datos', 4], ['Olvida restricciones que listó', 3], ['Da vuelta el vínculo', 2]],
  ritmos: [['nose', 'No sé'], ['pista', 'Pista'], ['directo', 'Decime directo'], ['rapido', 'Más rápido'], ['dificil', 'Más difícil']],
};
M.pregunta = `Probemos con un caso: el depósito 2 está cerrado, ${M.m('I2 = 0')}. ¿Tu restricción frena el envío al cliente 3?`;
M.respuestas = {
  nose: `Vamos de a poco. Reemplazá ${M.m('I2 = 0')} e ${M.m('I23 = 1')}. ¿Se cumple 0 ≤ 1?`,
  pista: `Mirá de qué lado quedó ${M.m('I2')}. ¿Quién tiene que frenar a quién?`,
  directo: `Está al revés. Va ${M.m('I2j ≤ I2')} para todo ${M.m('<i>j</i>')}: con el depósito cerrado, ningún envío puede valer 1. Ahora escribí la del depósito 1.`,
  rapido: `Dale: 0 ≤ 1 se cumple, así que el solver manda igual. ¿Cómo la das vuelta?`,
  dificil: `Escribilo con una sola restricción para los cuatro clientes. ¿Qué coeficiente le ponés a ${M.m('I2')}?`,
};
M.consigna = 'Una distribuidora puede abrir hasta 3 depósitos para abastecer a 4 clientes. Cada depósito abierto tiene un costo fijo y cada cliente se abastece desde un solo depósito. Minimizá el costo total.';
M.glosario = [[M.m('I2'), 'el depósito 2 está abierto'], [M.m('I2j'), `el depósito 2 abastece al cliente ${M.m('<i>j</i>')}`]];

M.botones = () => `<div class="ritmo" role="group" aria-label="Ritmo">${M.ritmos.map(([k, t]) => `<button type="button" data-ritmo="${k}">${t}</button>`).join('')}</div>`;
M.barras = (l = M.habilidades) => `<ul class="barras">${l.map(([n, v]) => `<li style="--n:${v}"><span>${n}</span><span class="pips" role="img" aria-label="Nivel ${v} de 5">${[1, 2, 3, 4, 5].map((k) => `<i ${k <= v ? 'class="on"' : ''} style="--k:${k}"></i>`).join('')}</span><b aria-hidden="true">${v}</b></li>`).join('')}</ul>`;
M.form = (cta = 'Avisame') => `<form class="espera" data-espera novalidate><label for="mail">Tu mail</label><div><input id="mail" type="email" name="mail" autocomplete="email" placeholder="vos@universidad.edu.ar" required aria-describedby="mail-msg"><button>${cta}</button></div><p role="status" id="mail-msg"></p></form>`;

// Medusa plana en SVG, para las direcciones 2 y 3
M.medusa = (cls = '') => `<svg class="medusa ${cls}" viewBox="0 0 400 350" aria-hidden="true">
  <g class="tent" fill="none" stroke="currentColor" stroke-width="40" stroke-linecap="round">
    <path d="M95 205C96 250 66 262 72 304"/><path d="M165 215C168 262 140 284 150 326"/><path d="M235 215C236 262 262 284 250 326"/><path d="M305 205C306 250 336 262 328 304"/></g>
  <path fill="currentColor" d="M26 196C26 82 104 16 200 16S374 82 374 196C374 232 346 242 324 224 304 207 284 207 266 224 246 242 220 242 200 224 180 242 154 242 134 224 116 207 96 207 76 224 54 242 26 232 26 196Z"/>
  <g class="ojos" fill="var(--ojo,#fff)"><rect x="138" y="94" width="26" height="64" rx="13"/><rect x="236" y="94" width="26" height="64" rx="13"/></g></svg>`;

M.wire = (root, signal) => {
  root.addEventListener('click', (e) => {
    const b = e.target.closest('[data-ritmo]');
    if (!b) return;
    const box = b.closest('[data-tutor]');
    box.querySelector('[data-respuesta]').innerHTML = `<p>${M.respuestas[b.dataset.ritmo]}</p>`;
    box.querySelectorAll('[data-ritmo]').forEach((x) => x.setAttribute('aria-pressed', x === b));
  }, { signal });

  root.addEventListener('submit', (e) => {
    e.preventDefault();
    const f = e.target, i = f.elements.mail, p = f.querySelector('[role=status]');
    const ok = i.value && i.checkValidity();
    i.setAttribute('aria-invalid', !ok);
    p.textContent = ok ? 'Así se va a ver cuando te anotes. Esto es un prototipo: tu mail no se guardó.' : 'Escribí un mail completo, por ejemplo vos@universidad.edu.ar.';
    if (!ok) i.focus();
  }, { signal });

  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('on'); io.unobserve(e.target); } }), { threshold: 0.2 });
  root.querySelectorAll('.rv, .barras').forEach((el) => io.observe(el));
  signal.addEventListener('abort', () => io.disconnect());
  root.querySelectorAll('canvas[data-tinta]').forEach((c) => M.tinta(c, signal));
};

// Lienzo: lápiz, mouse o dedo, con trazo suavizado y grosor por presión
M.tinta = (c, signal) => {
  const x = c.getContext('2d');
  let last, mid;
  const size = () => {
    const r = c.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2);
    if (!r.width || (c.width === Math.round(r.width * d) && c.height === Math.round(r.height * d))) return;
    c.width = Math.round(r.width * d); c.height = Math.round(r.height * d);
    x.scale(d, d); x.lineCap = 'round'; x.lineJoin = 'round';
  };
  size();
  const ro = new ResizeObserver(size); ro.observe(c);
  signal.addEventListener('abort', () => ro.disconnect());
  const pt = (e) => { const r = c.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  c.addEventListener('pointerdown', (e) => { c.setPointerCapture(e.pointerId); last = mid = pt(e); c.dispatchEvent(new CustomEvent('escribe', { bubbles: true })); }, { signal });
  c.addEventListener('pointermove', (e) => {
    if (!last) return;
    x.strokeStyle = c.dataset.tinta;
    for (const ev of (e.getCoalescedEvents?.() || []).concat(e.getCoalescedEvents?.().length ? [] : [e])) {
      const p = pt(ev), m = [(last[0] + p[0]) / 2, (last[1] + p[1]) / 2];
      x.lineWidth = ev.pointerType === 'pen' ? 1.5 + ev.pressure * 4 : 3.5;
      x.beginPath(); x.moveTo(...mid); x.quadraticCurveTo(...last, ...m); x.stroke();
      last = p; mid = m;
    }
  }, { signal });
  for (const t of ['pointerup', 'pointercancel']) c.addEventListener(t, () => { last = null; }, { signal });
  c.borrar = () => x.clearRect(0, 0, c.width, c.height);
};

// Documentación del sistema: mismo contenido para comparar, cada dirección lo viste
M.sistema = ({ colores, tipos, formas, curvas, reglas }) => `
  <section class="s-colores"><h2>Color</h2><ul>${colores.map(([n, hex, uso, claro]) => `<li style="background:${hex};color:${claro ? '#fff' : '#06173F'}"><b>${n}</b><span>${uso}</span><code>${hex}</code></li>`).join('')}</ul></section>
  <section class="s-tipos"><h2>Tipografía</h2><ul>${tipos.map(([muestra, css, nota]) => `<li><p style="${css}">${muestra}</p><span>${nota}</span></li>`).join('')}</ul></section>
  <section class="s-comp"><h2>Componentes</h2><div class="s-grid">
    <div><h3>Acciones</h3><div class="fila"><button type="button" class="btn">Enviar hoja</button><button type="button" class="btn sec">Borrar</button><button type="button" class="btn" disabled>Enviando…</button></div></div>
    <div data-tutor><h3>Ritmo</h3><div class="msj" data-respuesta aria-live="polite"><p>${M.pregunta}</p></div>${M.botones()}</div>
    <div><h3>Niveles 0 a 5</h3>${M.barras([['Sin evidencia', 0], ['Lo vio', 1], ['Con ayuda', 2], ['Solo, a veces', 3], ['Solo', 4], ['Se lo sabe', 5]])}</div>
    <div><h3>Errores típicos</h3><ul class="errores">${M.errores.map(([t, n]) => `<li><span>${t}</span><b aria-label="${n} veces">${n}</b></li>`).join('')}</ul></div>
  </div></section>
  <section class="s-forma"><h2>Forma y movimiento</h2><div class="s-grid">
    <ul class="formas">${formas.map(([n, r]) => `<li><i style="border-radius:${r}"></i><span>${n}</span><code>${r}</code></li>`).join('')}</ul>
    <ul class="curvas">${curvas.map(([n, d, c]) => `<li><button type="button" class="btn sec" data-curva="${d}|${c}">${n}</button><span class="riel"><i></i></span><code>${d} ms</code></li>`).join('')}</ul>
  </div></section>
  <section class="s-reglas"><h2>Reglas</h2><ol>${reglas.map((r) => `<li>${r}</li>`).join('')}</ol></section>`;
M.curvas = (root, signal) => root.addEventListener('click', (e) => {
  const b = e.target.closest('[data-curva]');
  if (!b) return;
  const [d, c] = b.dataset.curva.split('|'), riel = b.parentElement.querySelector('.riel'), i = riel.firstElementChild;
  const x = riel.clientWidth - i.offsetWidth;
  i.getAnimations().forEach((a) => a.cancel());
  i.animate([{ transform: 'none' }, { transform: `translateX(${x}px)` }], { duration: M.reduce.matches ? 1 : +d, easing: c, fill: 'forwards' });
}, { signal });
