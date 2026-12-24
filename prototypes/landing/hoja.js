// Dirección 2 · La hoja. Eje: interacción por escritura. La página es la hoja del final: escribís vos en azul, corrige el tutor en rojo al margen.
const circulo = '<svg class="rojo" viewBox="0 0 400 130" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M366 38C318 8 118 0 44 32 -4 54 8 104 92 118 206 134 372 118 390 72 400 40 330 16 236 12"/></svg>';
const cuadros = (n) => `<span class="cuadros" role="img" aria-label="Nivel ${n} de 5">${[1, 2, 3, 4, 5].map((k) => `<i ${k <= n ? 'class="on"' : ''}></i>`).join('')}</span>`;
const palitos = (n) => `<svg class="palitos" viewBox="0 0 60 34" role="img" aria-label="${n} veces">${Array.from({ length: n }, (_, i) => `<path d="M${8 + i * 12} ${4 + (i % 2)}l-3 ${26 - (i % 3)}"/>`).join('')}</svg>`;

V.push({
  landing: () => `
<main class="v2">
  <nav class="enc"><a class="marca" href="#v2">${M.medusa()}Medusabe</a><span>Materia: <b class="hand">Inv. Operativa</b></span><span>Tema: <b class="hand">binarias</b></span><a href="sistema.html?v=2">Sistema de diseño</a><a href="${M.REPO}">GitHub</a></nav>
  <div class="fija"><details class="consigna" open><summary>Consigna</summary><div><p>${M.consigna}</p><dl>${M.glosario.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl></div></details></div>

  <header class="hero" id="v2" data-tutor>
    <h1>Escribís vos.<br><span>Pregunta el tutor.</span></h1>
    <aside class="margen"><div class="nota" data-respuesta aria-live="polite"><p class="espera-nota">Acá al margen te va a contestar.</p></div></aside>
    <div class="zona"><p class="escrito"><span class="mal">${M.h('I2 ≤ I2j')}${circulo}</span> <span class="hand">para todo j</span></p><canvas data-tinta="#1F4FD8" aria-label="Hoja para escribir con lápiz, mouse o dedo"></canvas></div>
    <div class="pie"><button type="button" class="btn" data-enviar>Enviar hoja</button><button type="button" class="btn sec" data-borrar>Borrar lo mío</button>${M.botones()}</div>
    <p class="bajada">Medusabe es un tutor para finales técnicos. Mirá la hoja de arriba: tiene un error. Mandala, o escribí encima con el lápiz, el mouse o el dedo.</p>
  </header>

  <section><aside class="margen"><p class="nota rv">¿Cuántos pasos te ahorrás en cada respuesta?</p></aside>
    <div><h2>La hoja ya está en la app</h2>
    <ol class="pasos"><li class="tacha rv">Sacar la foto</li><li class="tacha rv">Pasarla por AirDrop</li><li class="tacha rv">Arrastrarla al chat</li><li class="tacha rv">Volver a pegar la consigna</li><li class="rv"><span class="hand">Enviar</span></li></ol></div></section>

  <section><aside class="margen"><p class="nota rv">Con ${M.m('I2 = 0')} e ${M.m('I23 = 1')}, ¿tu restricción avisa?</p></aside>
    <div><h2>Prueba tu modelo con un caso</h2><p>En vez de decirte que está mal, te hace completar la tabla. Marcá en cada fila si ${M.m('I2 ≤ I23')} la deja pasar.</p>
    <table class="tabla"><thead><tr><th scope="col">${M.m('I2')}</th><th scope="col">${M.m('I23')}</th><th scope="col">Qué significa</th><th scope="col">¿La deja pasar?</th></tr></thead><tbody>
    ${[[0, 0, 'Cerrado, no manda'], [0, 1, 'Cerrado, y manda igual'], [1, 0, 'Abierto, no manda'], [1, 1, 'Abierto, manda']].map(([a, b, t]) => `<tr data-a="${a}" data-b="${b}"><td>${a}</td><td>${b}</td><td>${t}</td><td><button type="button" data-v="1" aria-pressed="false">Sí</button><button type="button" data-v="0" aria-pressed="false">No</button></td></tr>`).join('')}
    </tbody></table><p class="nota veredicto" aria-live="polite">Completá las cuatro filas.</p></div></section>

  <section><aside class="margen"><p class="nota rv">Vínculo sigue en 1. ¿Arrancamos por ahí?</p></aside>
    <div class="dos"><div><h2>Los niveles se ganan</h2><p>Para subir hacen falta dos pruebas distintas, y al menos una sin ayuda. Si después fallás, baja.</p>
      <ul class="mapa">${M.habilidades.map(([t, n]) => `<li><span>${t}</span>${cuadros(n)}</li>`).join('')}</ul></div>
      <div><h2>Tus errores de siempre</h2><p>Los anota y te los vuelve a poner adelante, sin avisar.</p><ul class="mapa">${M.errores.map(([t, n]) => `<li><span>${t}</span>${palitos(n)}</li>`).join('')}</ul></div></div></section>

  <section><aside class="margen"><p class="nota rv">¿Con qué letra escriben las binarias en tu cátedra?</p></aside>
    <div><h2>Usa la notación de tu cátedra</h2><p>Subís las guías, las diapositivas y los finales en PDF. El tutor saca los ejercicios de ahí y te dice de dónde.</p>
    <figure class="cita"><p>${M.m(`${M.sum('j')} I2j ≤ 4 · I2`)}</p><figcaption>Guía Cap. 7, ejercicio 7.14</figcaption></figure></div></section>

  <section class="cierre"><aside class="margen"><p class="nota rv">¿Cuándo rendís?</p></aside>
    <div><h2>Firmá acá y te avisamos</h2><p>Estamos construyendo Medusabe, primero para iPad.</p>${M.form('Entregar')}</div></section>
</main>`,

  sistema: () => `
<main class="v2 sis"><nav class="enc"><a class="marca" href="index.html?v=2">${M.medusa()}Medusabe</a><a href="index.html?v=2">Ver la landing</a></nav>
  <header><h1>La hoja</h1><p>No hay chat. La pantalla es una hoja: impreso en negro, vos en azul, el tutor en rojo.</p></header>
  <section class="s-app"><h2 class="vh">Sesión en iPad</h2><div class="tablet" data-tutor>
    <div class="consigna"><b>Consigna</b><div><p>${M.consigna}</p><dl>${M.glosario.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl></div></div>
    <div class="cuerpo"><aside class="margen"><div class="nota" data-respuesta aria-live="polite"><p>${M.pregunta}</p></div><ul class="mapa">${M.habilidades.slice(3).map(([t, n]) => `<li><span>${t}</span>${cuadros(n)}</li>`).join('')}</ul></aside>
    <div class="zona"><p class="escrito"><span class="mal ya">${M.h('I2 ≤ I2j')}${circulo}</span> <span class="hand">para todo j</span></p><canvas data-tinta="#1F4FD8" aria-label="Hoja para escribir"></canvas></div></div>
    <div class="pie">${M.botones()}<button type="button" class="btn" data-borrar>Borrar lo mío</button></div></div></section>
  ${M.sistema({
    colores: [['Papel', '#FBFCFF', 'fondo'], ['Cuadrícula', '#D3E0F5', 'estructura'], ['Impreso', '#0B1B45', 'texto y bordes', 1], ['Lapicera', '#1F4FD8', 'lo que hacés vos', 1], ['Corrección', '#D0232B', 'lo que dice el tutor', 1], ['Resaltador', '#FFE45C', 'foco y selección']],
    tipos: [['Escribís vos.', 'font:800 clamp(44px,6.4vw,84px)/.98 Schibsted;letter-spacing:-.035em', 'Schibsted Grotesk 800, impreso'], ['I₂ para todo j', 'font:400 40px/1.2 Kalam;color:#1F4FD8', 'Kalam, solo lo escrito a mano'], ['Para subir hacen falta dos pruebas distintas.', 'font:400 18px/1.5 Schibsted', 'Schibsted Grotesk 400, texto'], [M.m('I2j ≤ I2'), 'font-size:34px', 'STIX Two, matemática']],
    formas: [['Todo', '0px'], ['Botón', '3px'], ['iPad', '26px']],
    curvas: [['Aparecer', 220, 'cubic-bezier(.23,1,.32,1)'], ['Presionar', 140, 'cubic-bezier(.23,1,.32,1)'], ['Trazo rojo', 650, 'cubic-bezier(.65,0,.35,1)']],
    reglas: ['Azul es tuyo y rojo es del tutor, en toda la app.', 'Todo se alinea a la cuadrícula de 28 px.', 'Sin sombras ni tarjetas: se separa con líneas y con aire.'],
  }).replace(/<ul class="barras">[\s\S]*?<\/ul>/, `<ul class="mapa">${['Sin evidencia', 'Lo vio', 'Con ayuda', 'Solo, a veces', 'Solo', 'Se lo sabe'].map((t, n) => `<li><span>${t}</span>${cuadros(n)}</li>`).join('')}</ul>`)
    .replace(/<ul class="errores">[\s\S]*?<\/ul>/, `<ul class="mapa">${M.errores.map(([t, n]) => `<li><span>${t}</span>${palitos(n)}</li>`).join('')}</ul>`)}
</main>`,

  init(root, signal) {
    M.curvas(root, signal);
    const el = root.querySelector('.v2'), tabla = el.querySelector('.tabla');
    // La consigna queda fija: se pliega sola al bajar, y el hueco reservado evita que salte la página
    const det = el.querySelector('details'), fija = el.querySelector('.fija');
    if (det) {
      let manual = false;
      if (innerWidth < 860) { det.open = false; manual = true; }
      fija.style.height = `${fija.offsetHeight}px`;
      addEventListener('resize', () => { fija.style.height = ''; const antes = det.open; if (innerWidth >= 860) det.open = true; fija.style.height = `${fija.offsetHeight}px`; det.open = antes; }, { signal });
      det.querySelector('summary').addEventListener('click', () => { manual = true; }, { signal });
      addEventListener('scroll', () => { if (!manual) det.open = scrollY < 260; }, { signal, passive: true });
    }
    el.addEventListener('click', (e) => {
      const caja = e.target.closest('[data-tutor]');
      if (e.target.closest('[data-borrar]')) caja.querySelector('canvas').borrar();
      if (e.target.closest('[data-enviar]')) {
        const mal = caja.querySelector('.mal'); mal.classList.remove('ya'); void mal.offsetWidth; mal.classList.add('ya');
        caja.classList.add('enviada');
        caja.querySelector('[data-respuesta]').innerHTML = `<p>${M.pregunta}</p>`;
        caja.querySelectorAll('[data-ritmo]').forEach((b) => b.setAttribute('aria-pressed', false));
      }
      const v = e.target.closest('button[data-v]');
      if (v) {
        v.parentElement.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', b === v));
        const filas = [...tabla.tBodies[0].rows].map((r) => { const m = r.querySelector('[aria-pressed=true]'); return m && { r, bien: (+r.dataset.a <= +r.dataset.b) === (m.dataset.v === '1') }; });
        const listas = filas.filter(Boolean), out = el.querySelector('.veredicto');
        tabla.querySelectorAll('tr.revisar').forEach((r) => r.classList.remove('revisar'));
        if (listas.length < 4) out.textContent = `Te faltan ${4 - listas.length} ${listas.length === 3 ? 'fila' : 'filas'}.`.replace('Te faltan 1', 'Te falta 1');
        else {
          const mal = listas.filter((f) => !f.bien);
          mal.forEach((f) => f.r.classList.add('revisar'));
          out.innerHTML = mal.length ? 'Revisá lo marcado. Reemplazá los dos números y fijate si la desigualdad se cumple.' : `Bien. La segunda fila pasa, y es la que tenía que frenar. ¿Cómo queda si das vuelta ${M.m('I2 ≤ I23')}?`;
        }
      }
    }, { signal });
  },
});
