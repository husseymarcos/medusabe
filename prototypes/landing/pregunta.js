// Dirección 3 · La pregunta. Eje: conversación. La landing no se scrollea: te pregunta de a una, a pantalla completa, y se comporta como el tutor.
const PASOS = [
  { color: 'sol', q: '¿Te lo sabés o te suena?', sub: 'Medusabe es un tutor para finales técnicos. No te da la respuesta: te hace la pregunta que te falta.',
    ops: [['Me lo sé', 1, 'Bien. Lo vemos con un ejercicio.'], ['Me suena', 1, 'En el final, “me suena” no alcanza. Probemos.']] },
  { color: 'agua', q: 'El depósito 2 está cerrado. ¿Le puede mandar algo al cliente 3?',
    ops: [['Sí', 0, 'Está cerrado: no sale nada. Pensalo de nuevo.'], ['No', 1, 'Eso. Ahora veamos si tu modelo también lo sabe.']],
    pista: `Cerrado quiere decir ${M.m('I2 = 0')}.`, directo: 'No puede. De un depósito cerrado no sale mercadería.' },
  { color: 'azul', q: `Escribiste ${M.m('I2 ≤ I23')}. Con el depósito cerrado, ¿frena el envío?`,
    ops: [['Lo frena', 0, `Reemplazá: ${M.m('I2 = 0')} e ${M.m('I23 = 1')}. ¿0 ≤ 1 se cumple?`], ['Lo deja pasar', 1, 'Lo deja pasar: 0 ≤ 1 se cumple. El solver manda igual.']],
    pista: `Reemplazá ${M.m('I2')} por 0 e ${M.m('I23')} por 1.`, directo: 'Lo deja pasar. 0 ≤ 1 se cumple, así que el solver manda desde un depósito cerrado.' },
  { color: 'espuma', q: 'Entonces, ¿cómo va?',
    ops: [[M.m('I2 + I23 = 1'), 0, 'Así, si abrís el depósito no le podés mandar nunca. ¿Eso querías?'], [M.m('I23 ≤ I2'), 1, ''], [M.m('I2 = I23'), 0, 'Así, abrir el depósito te obliga a mandarle al cliente 3. ¿Hace falta?']],
    pista: 'El envío depende del depósito. ¿Cuál de los dos tiene que ser el tope?', directo: `Va ${M.m('I23 ≤ I2')}: el envío vale 1 solo si el depósito vale 1.` },
];
const FICHA = [
  ['¿Qué es?', 'Un tutor para finales técnicos, primero para iPad. Pregunta de a una, y te corrige lo que escribís a mano.'],
  ['¿Cómo le mando lo que hice?', 'Escribís con el Apple Pencil y tocás Enviar. En iPhone, escaneás la hoja.'],
  ['¿Y si no me sale?', 'Pedís una pista, que te lo diga directo, ir más rápido o algo más difícil. El ritmo es tuyo.'],
  ['¿Cómo sabe en qué estoy flojo?', 'Arranca con 3 a 5 preguntas. Después cada tema tiene un nivel de 0 a 5, que solo sube con dos pruebas distintas.'],
  ['¿Mañana empiezo de cero?', 'No. Se acuerda de tus niveles, de tus errores típicos y de dónde quedaste.'],
  ['¿Usa la notación de mi cátedra?', 'Sí. Subís tus guías y finales en PDF, saca los ejercicios de ahí y te cita la página.'],
];

V.push({
  landing: () => `
<main class="v3" data-color="sol">
  <nav class="arriba"><a class="marca" href="index.html?v=3">Medusabe</a><p class="nivel"><span>Vínculo</span><span class="pips" role="img" aria-label="Nivel 1 de 5"><i class="on"></i><i class="prox"></i><i></i><i></i><i></i></span></p><a href="sistema.html?v=3">Sistema de diseño</a><a href="${M.REPO}">GitHub</a></nav>
  <div class="escena" aria-live="polite"></div>
  <div class="bicho">${M.medusa()}</div>
</main>`,

  sistema: () => `
<main class="v3 sis" data-color="sol">
  <nav class="arriba"><a class="marca" href="index.html?v=3">Medusabe</a><a href="index.html?v=3">Ver la landing</a></nav>
  <header><div><h1>La pregunta</h1><p>Una pregunta por pantalla, lo más grande que entre. El color cambia con cada paso y la medusa te mira.</p></div>${M.medusa()}</header>
  <section class="s-app"><h2 class="vh">Sesión en iPad</h2><div class="tablet" data-tutor>
    <div class="lado"><details><summary>Consigna</summary><p>${M.consigna}</p></details><div class="grande" data-respuesta aria-live="polite"><p>${M.pregunta}</p></div>${M.medusa()}</div>
    <div class="zona"><dl>${M.glosario.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl><p class="escrito">${M.h('I2 ≤ I2j')}</p><canvas data-tinta="#0B3FC4" aria-label="Lienzo para escribir"></canvas></div>
    ${M.botones()}</div></section>
  ${M.sistema({
    colores: [['Sol', '#FFD21F', 'arranque'], ['Agua', '#43D3DD', 'diagnóstico'], ['Medusa', '#0B3FC4', 'prueba', 1], ['Espuma', '#E2F6F7', 'respuesta'], ['Tinta', '#0A1F5C', 'texto', 1], ['Coral', '#FF6F52', 'para revisar']],
    tipos: [['¿Te suena?', 'font:400 clamp(56px,9vw,120px)/.92 Bagel;letter-spacing:-.02em', 'Bagel Fat One, preguntas'], ['Lo deja pasar', 'font:700 26px/1.2 Onest', 'Onest 700, opciones'], ['Pedís una pista, o que te lo diga directo.', 'font:400 18px/1.5 Onest', 'Onest 400, texto'], [M.m('I2j ≤ I2'), 'font-size:34px', 'STIX Two, matemática']],
    formas: [['Botón', '999px'], ['Bloque', '40px'], ['Nivel', '50%']],
    curvas: [['Pregunta nueva', 240, 'cubic-bezier(.23,1,.32,1)'], ['Presionar', 160, 'cubic-bezier(.23,1,.32,1)'], ['Salto de la medusa', 520, 'cubic-bezier(.3,1.5,.5,1)']],
    reglas: ['Una sola pregunta por pantalla. Si hay dos, sobra una.', 'Sin bordes, sombras ni degradés: color plano.', 'La medusa reacciona, no decora. Si no cambia nada, se queda quieta.'],
  })}
</main>`,

  init(root, signal, page) {
    const el = root.querySelector('.v3');
    M.curvas(root, signal);
    // Los ojos siguen al puntero
    const ojos = [...el.querySelectorAll('.ojos')];
    addEventListener('pointermove', (e) => ojos.forEach((o) => {
      const r = o.ownerSVGElement.getBoundingClientRect(), dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height * 0.36), k = Math.min(1, Math.hypot(dx, dy) / 260), a = Math.atan2(dy, dx);
      o.style.transform = `translate(${Math.cos(a) * 24 * k}px, ${Math.sin(a) * 16 * k}px)`;
    }), { signal, passive: true });
    if (page === 'sistema') return;

    const esc = el.querySelector('.escena'), bicho = el.querySelector('.bicho .medusa'), nivel = el.querySelector('.nivel');
    let i = 0, ayuda = false;
    const gesto = (g) => { if (M.reduce.matches) return; bicho.getAnimations().forEach((a) => a.cancel()); bicho.animate(g === 'si' ? [{ transform: 'none' }, { transform: 'translateY(-34px) scale(.97,1.05)', offset: 0.4 }, { transform: 'none' }] : [{ transform: 'none' }, { transform: 'rotate(-7deg)', offset: 0.35 }, { transform: 'none' }], { duration: 520, easing: 'cubic-bezier(.23,1,.32,1)' }); };
    const foco = () => esc.querySelector('h1')?.focus({ preventScroll: true });
    const ver = (previo = '', enfocar = true) => {
      const p = PASOS[i];
      el.dataset.color = p.color; el.classList.remove('ficha'); nivel.hidden = !i;
      esc.innerHTML = `${previo ? `<p class="previo">${previo}</p>` : ''}<h1 tabindex="-1" class="${p.q.length > 60 ? 'larga' : ''}">${p.q}</h1>${p.sub ? `<p class="sub">${p.sub}</p>` : ''}
        <div class="ops">${p.ops.map(([t], k) => `<button type="button" data-op="${k}">${t}</button>`).join('')}</div>
        <p class="dice" role="status"></p>
        <div class="ayudas">${p.pista ? '<button type="button" data-pista>Pista</button>' : ''}<button type="button" data-directo>Decime directo</button></div>`;
      if (enfocar) foco();
    };
    const fin = () => {
      el.dataset.color = 'sol'; nivel.hidden = false; nivel.classList.toggle('media', !ayuda);
      esc.innerHTML = `<p class="previo">${ayuda ? 'Bien, con una ayuda.' : 'Bien, y sin ayuda.'}</p><h1 tabindex="-1">Así se estudia acá.</h1><p class="sub">${ayuda ? 'Todavía no subís de nivel: necesitás dos pruebas, y al menos una sin ayuda.' : 'Es una prueba. Para subir al nivel 2 te falta otra, con un ejercicio distinto.'} Dejá tu mail y te avisamos cuando se pueda usar.</p>${M.form()}<div class="ayudas"><button type="button" data-ficha>¿Qué más hace?</button><button type="button" data-otra>Empezar de nuevo</button></div>`;
      gesto('si'); foco();
    };
    const ficha = () => {
      el.dataset.color = 'espuma'; el.classList.add('ficha'); nivel.hidden = true;
      esc.innerHTML = `<h1 tabindex="-1">Directo, entonces.</h1><dl>${FICHA.map(([q, a]) => `<div><dt>${q}</dt><dd>${a}</dd></div>`).join('')}</dl><h2>¿Te avisamos cuando salga?</h2>${M.form()}<div class="ayudas"><button type="button" data-otra>Prefiero que me preguntes</button></div>`;
      scrollTo(0, 0); foco();
    };
    esc.addEventListener('click', (e) => {
      const b = e.target.closest('button'), p = PASOS[i], dice = esc.querySelector('.dice');
      if (!b) return;
      const habla = (t) => { dice.innerHTML = `<span>${t}</span>`; };
      if ('op' in b.dataset) {
        const [, bien, resp] = p.ops[b.dataset.op];
        if (bien) { gesto('si'); i++; if (i < PASOS.length) ver(resp); else fin(); }
        else { b.dataset.mal = ''; gesto('no'); habla(resp); }
      } else if ('pista' in b.dataset) { ayuda = true; habla(p.pista); }
      else if ('directo' in b.dataset) {
        if (!p.directo) return ficha();
        ayuda = true; habla(p.directo);
        esc.querySelector('.ops').innerHTML = '<button type="button" data-sigue>Entendido, seguí</button>'; b.parentElement.hidden = true;
        esc.querySelector('[data-sigue]').focus();
      } else if ('sigue' in b.dataset) { i++; if (i < PASOS.length) ver(); else fin(); }
      else if ('ficha' in b.dataset) ficha();
      else if ('otra' in b.dataset) { i = 0; ayuda = false; nivel.classList.remove('media'); ver(); }
    }, { signal });
    ver('', false);
  },
});
