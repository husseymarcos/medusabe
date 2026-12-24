// Dirección 1 · Inmersión. Eje: atmósfera. La página es una bajada: cada tramo de agua es un nivel, de 0 a 5.
V.push({
  landing: () => `
<main class="v1" data-nivel="0">
  <canvas class="agua" aria-hidden="true"></canvas>
  <nav class="top"><a class="marca" href="#v1"><img src="assets/icono.png" alt="" width="36" height="36">Medusabe</a><a href="sistema.html?v=1">Sistema</a><a href="${M.REPO}">GitHub</a></nav>
  <ol class="sonda" aria-hidden="true">${[0, 1, 2, 3, 4, 5].map((n) => `<li>${n}</li>`).join('')}<i></i></ol>

  <header class="hero" id="v1" data-n="0">
    <div><h1>Sabelo<br>a fondo.</h1>
    <p>Medusabe es un tutor para finales técnicos. Resolvés a mano en el iPad y te contesta con la pregunta que te falta.</p>
    <div class="fila"><a class="btn" href="#v1-prueba">Probá una pregunta</a><a class="btn sec" href="#v1-lista">Avisame cuando salga</a></div></div>
    <div class="nada"><img src="assets/medusa.webp" alt="Una medusa azul de ojos blancos, la mascota de Medusabe" width="800" height="720"></div>
  </header>

  <section class="diag" data-n="1">
    <div class="rv"><h2>Primero averigua qué no sabés.</h2><p>Son de 3 a 5 preguntas antes de explicarte nada. Con eso arma tu mapa: cada tema va de 0 a 5 y solo sube con pruebas.</p></div>
    <div class="vidrio rv"><h3>Investigación Operativa</h3>${M.barras()}</div>
  </section>

  <section class="lienzo" data-n="2">
    <div class="rv"><h2>Resolvés a mano. Mandás la hoja.</h2><p>Sin sacar la foto, pasarla y arrastrarla en cada respuesta. La consigna y lo que significa cada variable quedan a la vista.</p></div>
    ${sesionInmersion('rv')}
  </section>

  <section class="prueba" id="v1-prueba" data-n="3">
    <h2 class="rv">¿Qué haría el solver si…?</h2>
    <p class="rv">Así encuentra fallas en tu modelo: con un caso concreto. Mové las dos perillas.</p>
    <div class="vidrio mesa rv">
      <div class="perillas">
        <button type="button" role="switch" aria-checked="false" data-k="abre"><span>${M.m('I2')}</span><em>Depósito 2</em><b></b></button>
        <button type="button" role="switch" aria-checked="true" data-k="manda"><span>${M.m('I23')}</span><em>Envío al cliente 3</em><b></b></button>
      </div>
      <div class="regla" role="radiogroup" aria-label="Restricción"><button type="button" role="radio" aria-checked="true" data-r="mal"><em>La que escribiste</em>${M.m('I2 ≤ I23')}</button><button type="button" role="radio" aria-checked="false" data-r="bien"><em>Dada vuelta</em>${M.m('I23 ≤ I2')}</button></div>
      <p class="fallo" aria-live="polite"></p>
    </div>
  </section>

  <section class="memoria" data-n="4">
    <div class="rv"><h2>Mañana seguís donde quedaste.</h2>
    <blockquote>Ayer quedaste en lógica con binarias, nivel 2. ¿Seguimos, o repasamos vínculo primero?</blockquote></div>
    <dl class="rv"><div><dt>Se acuerda de tus errores</dt><dd>Si siempre copiás mal la columna de datos, lo sabe, y te lo vuelve a poner adelante.</dd></div><div><dt>Habla como tu cátedra</dt><dd>Subís guías, diapositivas y finales en PDF. Usa esa notación y te dice de dónde salió cada ejercicio.</dd></div></dl>
  </section>

  <section class="fondo" id="v1-lista" data-n="5">
    <img class="rv" src="assets/medusa.webp" alt="" width="800" height="720">
    <h2 class="rv">Acá abajo ya te lo sabés.</h2><p class="rv">Estamos construyendo Medusabe, primero para iPad. Dejá tu mail y te avisamos cuando se pueda probar.</p>
    ${M.form()}
  </section>
</main>`,

  sistema: () => `
<main class="v1 sis"><canvas class="agua" aria-hidden="true"></canvas>
  <nav class="top"><a class="marca" href="index.html?v=1"><img src="assets/icono.png" alt="" width="36" height="36">Medusabe</a><a href="index.html?v=1">Ver la landing</a></nav>
  <header><h1>Inmersión</h1><p>La hoja flota en el agua y todo lo demás es vidrio encima. Cuanto más sabés, más hondo y más oscuro.</p></header>
  <section class="s-app"><h2 class="vh">Sesión en iPad</h2>${sesionInmersion()}</section>
  ${M.sistema({
    colores: [['Orilla', '#0FC3D5', 'nivel 0, agua'], ['Corriente', '#0675D3', 'acción', 1], ['Medusa', '#034ABA', 'marca', 1], ['Hondo', '#04173F', 'paneles', 1], ['Sol', '#FFD84A', 'foco y logro'], ['Hoja', '#F7FBFF', 'donde se escribe']],
    tipos: [['Sabelo a fondo', 'font:800 clamp(44px,7vw,88px)/.92 Gabarito;letter-spacing:-.03em', 'Gabarito 800, títulos'], ['¿Quién tiene que frenar a quién?', 'font:600 26px/1.25 Gabarito', 'Gabarito 600, preguntas del tutor'], ['Cada tema va de 0 a 5 y solo sube con pruebas.', 'font:400 18px/1.5 Gabarito', 'Gabarito 400, texto'], [M.m('I2j ≤ I2'), 'font-size:34px', 'STIX Two, matemática']],
    formas: [['Botón', '999px'], ['Panel', '28px'], ['Hoja', '20px']],
    curvas: [['Aparecer', 280, 'cubic-bezier(.23,1,.32,1)'], ['Presionar', 160, 'cubic-bezier(.23,1,.32,1)'], ['Subir de nivel', 700, 'cubic-bezier(.3,1.3,.5,1)']],
    reglas: ['El vidrio nunca tapa lo que escribiste.', 'El amarillo es para el foco, los hallazgos y una sola acción por pantalla.', 'El agua se mueve en la landing. En la sesión queda quieta.'],
  })}
</main>`,

  init(root, signal, page) {
    const el = root.querySelector('.v1');
    M.curvas(root, signal);
    const agua = aguaGL(root.querySelector('.agua'), signal);
    if (page === 'sistema') { agua?.(0.35); return; }
    const secs = [...el.querySelectorAll('[data-n]')], sonda = el.querySelector('.sonda'), marca = sonda.querySelector('i');
    const scroll = () => {
      const max = document.documentElement.scrollHeight - innerHeight, p = max > 0 ? Math.min(1, scrollY / max) : 0;
      const n = secs.filter((s) => s.getBoundingClientRect().top < innerHeight * 0.55).length - 1;
      el.dataset.nivel = n;
      marca.style.transform = `translateY(${(Math.max(0, n) / 5) * (sonda.clientHeight - 28)}px)`;
      [...sonda.children].forEach((li, i) => li.classList.toggle('on', i === n));
      agua?.(p);
    };
    addEventListener('scroll', scroll, { signal, passive: true });
    addEventListener('resize', scroll, { signal });
    scroll();

    const st = { abre: false, manda: true, regla: 'mal' }, out = el.querySelector('.fallo');
    const pinta = () => {
      el.querySelectorAll('[data-k]').forEach((b) => { const on = st[b.dataset.k]; b.setAttribute('aria-checked', on); b.querySelector('b').textContent = b.dataset.k === 'abre' ? (on ? '1, abierto' : '0, cerrado') : (on ? '1, sale' : '0, no sale'); });
      el.querySelectorAll('[data-r]').forEach((b) => b.setAttribute('aria-checked', b.dataset.r === st.regla));
      const a = +st.abre, s = +st.manda, pasa = st.regla === 'mal' ? a <= s : s <= a, sentido = !(s && !a);
      const cuenta = st.regla === 'mal' ? `${a} ≤ ${s}` : `${s} ≤ ${a}`;
      out.dataset.ok = pasa === sentido;
      out.innerHTML = `<strong>${cuenta} ${pasa ? 'se cumple' : 'no se cumple'}.</strong> ` + (pasa
        ? (sentido ? 'El solver lo acepta, y está bien.' : 'El solver manda mercadería desde un depósito cerrado. ¿Qué le falta a tu restricción?')
        : (sentido ? 'El solver lo rechaza. ¿Abrir el depósito te obliga a mandarle al cliente 3?' : 'El solver no puede mandar nada. Cerrado es cerrado.'));
    };
    el.querySelector('.mesa').addEventListener('click', (e) => {
      const k = e.target.closest('[data-k]'), r = e.target.closest('[data-r]');
      if (k) st[k.dataset.k] = !st[k.dataset.k];
      if (r) st.regla = r.dataset.r;
      if (k || r) pinta();
    }, { signal });
    pinta();

    if (matchMedia('(hover:hover)').matches && !M.reduce.matches) {
      const n = el.querySelector('.nada');
      addEventListener('pointermove', (e) => { n.style.transform = `translate(${(e.clientX / innerWidth - 0.5) * 22}px, ${(e.clientY / innerHeight - 0.5) * 16}px)`; }, { signal, passive: true });
    }
  },
});

function sesionInmersion(cls = '') {
  return `<div class="ipad ${cls}" data-tutor>
    <div class="papel"><p class="escrito">${M.h('I2 ≤ I2j')} <span class="hand">para todo j</span></p><canvas data-tinta="#0B3FC4" aria-label="Lienzo para escribir"></canvas></div>
    <div class="vidrio cons"><p>${M.consigna}</p><dl>${M.glosario.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl></div>
    <div class="vidrio tutor"><div data-respuesta aria-live="polite"><p>${M.pregunta}</p></div>${M.botones()}</div>
  </div>`;
}

// Agua: un solo shader. La profundidad (0 a 1) sale del scroll.
function aguaGL(c, signal) {
  const g = c.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power' });
  if (!g) return null;
  const fs = `precision highp float;uniform vec2 r;uniform float t,d;
  float ca(vec2 p,float T){p=mod(p*6.2831,6.2831)-250.;vec2 i=p;float c=1.;for(int n=0;n<4;n++){float a=T*(1.-3.5/float(n+1));i=p+vec2(cos(a-i.x)+sin(a+i.y),sin(a-i.y)+cos(a+i.x));c+=1./length(vec2(p.x/(sin(i.x+a)/.005),p.y/(cos(i.y+a)/.005)));}c/=4.;c=1.17-pow(c,1.4);return pow(abs(c),8.);}
  void main(){vec2 u=gl_FragCoord.xy/r;float as=r.x/r.y;vec2 q=vec2(u.x*as,u.y);
  float y=d*1.25+(1.-u.y)*.30;
  vec3 a=vec3(.02,.60,.76),b=vec3(.01,.36,.74),e=vec3(.008,.17,.50),f=vec3(.008,.045,.15);
  vec3 k=mix(a,b,smoothstep(0.,.34,y));k=mix(k,e,smoothstep(.3,.72,y));k=mix(k,f,smoothstep(.68,1.25,y));
  float s=1.-smoothstep(0.,.55,d);
  k=mix(k,vec3(.01,.30,.66),(1.-smoothstep(.1,.62,u.x))*.62*s);
  float sup=smoothstep(.62,1.05,u.y+d*-1.6);
  k+=vec3(.55,.85,.9)*ca(vec2(q.x*.55,pow(1.02-u.y,.5)*1.5),t*.35)*sup*.55*smoothstep(.15,.75,u.x+.1);
  vec2 sol=vec2(as*.86,1.12);vec2 v=q-sol;float an=atan(v.x,-v.y);
  float ra=.5+.5*sin(an*17.+t*.22);ra*=.5+.5*sin(an*29.-t*.31);
  k+=vec3(1.,.93,.62)*ra*exp(-length(v)*1.35)*.55*s;
  k+=vec3(1.,.86,.42)*exp(-length(v)*3.6)*1.1*s;
  float fl=(1.-smoothstep(.0,.34,u.y))*s;float z=1./(.42-u.y*.8+.02);
  k+=vec3(.5,.95,.85)*ca(vec2((q.x-as*.5)*z*.22,z*.42),t*.3)*fl*.34;
  gl_FragColor=vec4(k,1.);}`;
  const p = g.createProgram();
  for (const [ty, src] of [[g.VERTEX_SHADER, 'attribute vec2 p;void main(){gl_Position=vec4(p,0,1);}'], [g.FRAGMENT_SHADER, fs]]) {
    const s = g.createShader(ty); g.shaderSource(s, src); g.compileShader(s);
    if (!g.getShaderParameter(s, g.COMPILE_STATUS)) { console.warn(g.getShaderInfoLog(s)); return null; }
    g.attachShader(p, s);
  }
  g.linkProgram(p); g.useProgram(p);
  g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer());
  g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW);
  g.enableVertexAttribArray(0); g.bindAttribLocation(p, 0, 'p'); g.vertexAttribPointer(g.getAttribLocation(p, 'p'), 2, g.FLOAT, false, 0, 0);
  const U = (n) => g.getUniformLocation(p, n), ur = U('r'), ut = U('t'), ud = U('d');
  let d = 0, dv = 0, ultimo = 0;
  const quieta = document.documentElement.dataset.page === 'sistema';
  const dibuja = (ms) => { g.uniform2f(ur, c.width, c.height); g.uniform1f(ut, ms / 1000 + 20); g.uniform1f(ud, dv); g.drawArrays(g.TRIANGLES, 0, 3); };
  const talla = () => { const k = 0.6; c.width = innerWidth * k; c.height = innerHeight * k; g.viewport(0, 0, c.width, c.height); dibuja(ultimo); };
  addEventListener('resize', talla, { signal }); talla();
  const loop = (ms) => {
    if (signal.aborted) { g.getExtension('WEBGL_lose_context')?.loseContext(); return; }
    // 30 cuadros por segundo alcanzan para el agua
    if (!document.hidden && ms - ultimo > 32) { ultimo = ms; dv += (d - dv) * 0.18; dibuja(ms); }
    requestAnimationFrame(loop);
  };
  const fijo = M.reduce.matches || quieta;
  if (!fijo) requestAnimationFrame(loop);
  return (x) => { d = x; if (fijo) { dv = x; dibuja(0); } };
}
