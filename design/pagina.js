// Catálogo: cada renglón muestra un componente sobre la carpeta y sobre la hoja.
// Los valores de los tokens los escribe build.mjs en tokens.js.
{
  const { ico, medusa, nivel, NIVELES, asoma, tutor, hoja, circulo, clip, m, desplegable } = MB, mano = MB.m, T = TOKENS;
  const kebab = (s) => s.replace(/[A-Z]/g, (c) => '-' + c.toLowerCase()).replace(/(\d)/, '-$1');
  const parte = (t, h) => `<div class="parte">${t ? `<small>${t}</small>` : ''}<div>${h}</div></div>`;
  const btn = (t, c = '', x = '') => `<button type="button" class="btn ${c}" ${x}>${t}</button>`;
  const uno = (ops, cls, dibujo = (t) => t) => (et) => `<div class="${cls}" role="group" aria-label="${et}">${ops.map((o, i) => `<button type="button" data-uno aria-pressed="${!i}">${dibujo(o)}</button>`).join('')}</div>`;
  const RITMOS = [['nose', 'No sé'], ['pista', 'Pista'], ['directo', 'Decime directo'], ['rapido', 'Más rápido'], ['dificil', 'Más difícil']];
  const ritmo = () => `<div class="fichas" role="group" aria-label="Ritmo">${RITMOS.map(([k, t]) => `<button type="button" class="ficha" data-ritmo="${k}" aria-pressed="false">${t}</button>`).join('')}</div>`;

  /* ---------- Contenido de ejemplo ---------- */
  const PASOS = [
    { dice: `Probemos con un caso. El depósito 2 está cerrado: ${m('I2 = 0')}. ¿Tu restricción frena el envío al cliente 3?`, hoja: ['I2 ≤ I2j'], sigue: 'Darla vuelta',
      r: { nose: `Vamos de a poco. Reemplazá ${m('I2 = 0')} e ${m('I23 = 1')}. ¿Se cumple 0 ≤ 1?`, pista: `Mirá de qué lado quedó ${m('I2')}. ¿Quién tiene que frenar a quién?`, directo: `Está al revés. Va ${m('I2j ≤ I2')}: con el depósito cerrado, ningún envío puede valer 1. Escribila vos.`, rapido: 'Dale: 0 ≤ 1 se cumple, así que no frena nada. ¿Cómo la das vuelta?', dificil: `Hacelo con una sola restricción para los cuatro clientes. ¿Qué número multiplica a ${m('I2')}?` } },
    { dice: 'La diste vuelta. Antes de mandarla, ¿qué pasa ahora si el depósito está cerrado?', hoja: ['I2 ≤ I2j', 'I2j ≤ I2'], sigue: 'Enviar hoja',
      r: { nose: `Hacé la misma cuenta: ${m('I2 = 0')} e ${m('I23 = 1')}. ¿Se cumple 1 ≤ 0?`, pista: 'Ahora el depósito quedó del lado que pone el tope.', directo: 'No sale nada: 1 ≤ 0 no se cumple, así que el envío tiene que valer 0.', rapido: 'Dale, mandala y seguimos.', dificil: '¿Y si el depósito está abierto? ¿Te obliga a mandarle a alguien?' } },
    { r: { nose: 'Empezá por la variable: ¿qué decide si el depósito 1 está abierto?', pista: 'Es la misma estructura. Cambia un solo subíndice.', directo: `Es ${m('I1j ≤ I1')}, una por cada cliente.`, rapido: 'Vamos a la función objetivo. ¿Qué costo se paga por abrir?', dificil: '¿Cómo escribís que se abren como mucho 2 depósitos?' } },
  ];
  const TEMAS = [['Variables de decisión', 'Hace 2 días', 4], ['Lógica con binarias', 'Ayer', 2], ['Vínculo', 'Ayer', 1]];
  const enunciado = '<p>Una distribuidora puede abrir hasta 3 depósitos para abastecer a 4 clientes. Cada depósito abierto tiene un costo fijo y cada cliente se abastece desde un solo depósito. Minimizá el costo total.</p>';
  const glosario = `<dl class="glosario"><div><dt>${m('I2')}</dt><dd>el depósito 2 está abierto</dd></div><div><dt>${m('I2j')}</dt><dd>el depósito 2 abastece al cliente&nbsp; <span class="mano">j</span></dd></div></dl>`;
  const consigna = `<details class="consigna" open><summary>Depósitos y clientes${ico('baja')}</summary>${enunciado}${glosario}</details>`;
  const filas = () => `<div class="filas">${TEMAS.map(([t, f, n]) => `<button type="button" class="fila" data-aviso="Abre ${t}"><span>${nivel(n, t)}</span><small>${f}</small></button>`).join('')}</div>`;
  const subida = (e) => ({
    vacia: `<button type="button" class="subida" data-sube>${ico('subir')}<span><b>Subí una guía</b><small>PDF de hasta 20 MB</small></span></button>`,
    lista: `<div class="subida lista">${ico('hoja')}<span><b>Guia-cap-7.pdf</b><small>24 páginas</small></span><button type="button" class="btn sec c solo" data-saca aria-label="Quitar Guia-cap-7.pdf">${ico('cerrar')}</button></div>`,
    mal: `<div class="subida mal" role="group">${ico('hoja')}<span><b>Parcial-2025.pdf</b><small>No se puede leer. ¿Tiene contraseña?</small></span><button type="button" class="btn sec c" data-aviso="Elegí otro archivo">Cambiar</button></div>`,
    sube: `<div class="subida lista">${ico('hoja')}<span><b>Guia-cap-7.pdf</b><span class="barra" role="progressbar" aria-label="Subiendo" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><i style="transform:scaleX(0)"></i></span></span></div>`,
  })[e];

  /* ---------- Renglones: [nombre, nota, dibujo, ancho] ---------- */
  const muestraTexto = { portada: 'Sabelo a fondo', titulo: 'Lógica con binarias', seccion: '¿Quién tiene que frenar a quién?', cuerpo: 'Cada depósito abierto tiene un costo fijo.', control: 'Decime directo', nota: 'Guía Cap. 7, ejercicio 7.14', mano: m('4 · I2 ≥ I21 + I22 + I23'), cinta: 'Consigna' };
  const lista = (o, f) => `<ul class="reglas">${Object.entries(o).map(f).join('')}</ul>`;
  const GRUPOS = {
    Base: [
      ['Color', 'Dos colores y el resto neutros. El rosa es solo de la medusa. Izquierda claro, derecha oscuro.', () => `<ul class="colores">${Object.entries(T.color).map(([k, v]) => `<li><div class="muestrario">${['claro', 'oscuro'].map((t) => `<button type="button" data-copia="${v[t]}" style="background:${v[t]}" aria-label="Copiar ${k} ${t}, ${v[t]}"></button>`).join('')}</div><b>${kebab(k)}</b><code>${v.claro === v.oscuro ? v.claro : `${v.claro} · ${v.oscuro}`}</code><small>${v.uso}</small></li>`).join('')}</ul>`, 1],
      ['Letra', 'Dos: Gabarito para leer y tocar, Kalam para lo escrito a mano.', () => `<ul class="letras">${Object.entries(T.texto).map(([k, v]) => `<li><p style="font:var(--t-${k})" class="t-${k}">${muestraTexto[k]}</p><span><b>${k}</b><small>${v.familia ?? v.fuente} ${v.peso}, ${v.tam} px</small></span></li>`).join('')}</ul>`, 1],
      ['Medidas', 'Trazo de 2,5 y sombra dura hacia abajo, sin desenfoque.', () => `<div class="dos">
        ${parte('Espacio', lista(T.espacio, ([k, v]) => `<li><b>${v}</b><span class="esp" style="width:${v}px"></span>${k}</li>`))}
        ${parte('Esquinas', lista(T.radio, ([k, v]) => `<li><b>${v}</b><span class="rad" style="border-top-left-radius:${v}px"></span>${k}</li>`))}
        ${parte('Zona para el dedo', lista(T.toque, ([k, v]) => `<li><span class="toq" style="width:${v}px;height:${v}px"><b style="min-width:0">${v}</b></span>${k}</li>`))}
        ${parte('Sombra', lista(T.sombra, ([k, v]) => `<li><b>${v}</b><span class="som" style="box-shadow:var(--s-${k}) var(--tinta)"></span>${k}</li>`))}</div>`, 1],
      ['Íconos', 'Trazo de 2,4 sobre 24 px.', () => `<ul class="iconos">${MB.iconos.map((k) => `<li>${ico(k)}${k}</li>`).join('')}</ul>`],
      ['Medusa', 'Un cuerpo distinto por estado. Tocá una para verla moverse.', () => `<div class="caras">${[['calma', 'En calma', 'Mientras escribís'], ['pregunta', 'Pregunta', 'Cuando te da pie'], ['piensa', 'Piensa', 'Lee tu hoja'], ['festeja', 'Festeja', 'Subiste de nivel'], ['descansa', 'Descansa', 'Todavía no hay nada']].map(([e, t, c]) => `<button type="button" data-cara="${e}">${medusa(e, 124)}<b>${t}</b><small>${c}</small></button>`).join('')}</div>`],
      ['Movimiento', 'Tocá un riel para probarlo.', () => `<div class="rieles">${Object.entries(T.tiempo).filter(([k]) => k !== 'flotar').map(([k, v]) => `<div><button type="button" class="riel" data-riel="${k}" aria-label="Probar ${k}"><i></i></button><b>${k}, ${v.ms} ms</b><small>${v.uso}</small></div>`).join('')}</div>`, 1],
    ],
    Papel: [
      ['Cinta', 'Título de una hoja, a mano y torcida 2 grados. Amarilla si es para hoy.', () => parte('', '<p class="cinta">Consigna</p><p class="cinta c-accion">Para hoy</p>')],
      ['Círculo a mano', 'Una palabra por pantalla, no más.', () => `<p class="t-seccion">Diste vuelta el vínculo ${circulo('2 veces')}</p>`],
      ['Clip', 'Hay algo adjunto.', () => `<div style="display:flex;align-items:center;gap:20px">${clip}<span><b class="t-control">Guía Cap. 7</b><br><span class="t-nota">24 páginas</span></span></div>`],
      ['Tarjeta con medusa', 'La medusa dice de qué se trata antes de leer. Amarilla si es para hoy.', () => `<div class="asomadas">${asoma('accion', 'piensa', 'Repasar hoy', 'Vínculo, 5 minutos', 'data-aviso="Arranca el repaso"')}${asoma('tutor', 'calma', 'Seguimos acá', 'Lógica con binarias', 'data-aviso="Abre la sesión"')}${asoma('tutor', 'festeja', 'Subiste a 3', 'Variables de decisión', 'data-aviso="Abre el tema"')}</div>`],
      ['Hoja', 'Con agujeros cuando va suelta en la carpeta.', () => `<div class="hoja agujereada" style="padding-inline:28px;padding-bottom:28px"><p class="cinta" style="margin-bottom:16px">Consigna</p>${enunciado}</div>`, 'libre'],
    ],
    Acciones: [
      ['Botón', 'Una sola acción amarilla por pantalla.', () => parte('Tipo', btn('Enviar hoja') + btn('Borrar', 'sec') + btn('Saltar', 'texto')) + parte('Tamaño', btn('Grande', 'g') + btn('Normal') + btn('Chico', 'c')) + parte('Estado', btn('Apretado', 'apretado') + btn('Con foco', 'foco') + btn('Deshabilitado', '', 'disabled')) + parte('Con espera, probalo', btn('Enviar hoja', '', 'data-espera'))],
      ['Botón de ícono', 'Siempre lleva nombre para VoiceOver.', () => parte('', btn(ico('mas'), 'solo', 'aria-label="Agregar"') + btn(ico('deshacer'), 'sec solo', 'aria-label="Deshacer"') + btn(ico('cerrar'), 'sec solo c', 'aria-label="Cerrar"') + btn(ico('subir'), 'solo', 'aria-label="Subir" disabled'))],
      ['Campo', 'El error dice qué pasa y cómo seguir.', (k) => `<label class="campo"><span class="etiqueta-campo">Materia</span><input class="caja" placeholder="Investigación Operativa" autocomplete="off" aria-describedby="campo-${k}-materia"><small id="campo-${k}-materia">Como figura en tu plan de estudios.</small></label><label class="campo"><span class="etiqueta-campo">Fecha del final</span><input class="caja" value="31 de febrero" aria-invalid="true" aria-describedby="campo-${k}-fecha"><small class="mal" id="campo-${k}-fecha">Esa fecha no existe. ¿Es el 28?</small></label><label class="campo"><span class="etiqueta-campo">Cátedra</span><input class="caja" value="Se completa con la guía" disabled></label>`],
      ['Respuesta escrita', 'Crece con el texto. Para contestar sin lápiz.', () => `<label class="campo"><span class="etiqueta-campo">Tu respuesta</span><textarea class="caja" placeholder="Escribí cómo lo pensaste"></textarea></label>`],
      ['Buscador', 'La cruz aparece cuando hay texto.', () => `<div class="buscador">${ico('lupa')}<input type="search" class="caja" placeholder="Buscar tema" aria-label="Buscar tema" value="binarias"><button type="button" data-limpia aria-label="Borrar búsqueda">${ico('cerrar')}</button></div>`],
      ['Desplegable', 'Flechas, Enter y Esc.', () => desplegable('Materia', ['Investigación Operativa', 'Análisis Matemático II', 'Física I'])],
      ['Subir guía', 'Tocá la primera para ver la subida.', () => `<div data-subida>${subida('vacia')}</div>${subida('mal')}`],
      ['Selector', 'Entre 2 y 4 opciones cortas.', () => uno(['Hoy', 'Semana', 'Todo'], 'selector')('Período') + uno([['hoja', 'Hoja'], ['lapiz', 'Lápiz']], 'selector', ([k, t]) => ico(k) + t)('Vista')],
      ['Fichas', 'Filtros. Se pueden prender varias.', () => `<div class="fichas" data-fichas>${['Lógica', 'Vínculo', 'Costos'].map((t, i) => `<button type="button" class="ficha" data-alterna aria-pressed="${!i}">${t}</button>`).join('')}<button type="button" class="ficha" data-quita>Guía Cap. 7${ico('cerrar')}</button><button type="button" class="ficha" disabled>Redes</button></div>`],
      ['Interruptor', 'Se aplica en el momento.', (k) => ['Recordarme repasar', 'Sonidos'].map((t, i) => `<div class="interruptor"><span id="int-${k}-${i}">${t}</span><button type="button" role="switch" aria-checked="${!i}" aria-labelledby="int-${k}-${i}"><i></i></button></div>`).join('')],
      ['Casilla y opción', 'Casilla para varias, opción para una.', (k) => `<div class="dos" style="grid-template-columns:repeat(2,minmax(0,1fr));gap:12px"><div>${['Teoría', 'Práctica'].map((t, i) => `<label class="casilla"><input type="checkbox" ${i ? '' : 'checked'}>${t}</label>`).join('')}</div><div>${['Oral', 'Escrito'].map((t, i) => `<label class="casilla"><input type="radio" name="final-${k}" ${i ? '' : 'checked'}>${t}</label>`).join('')}</div></div>`],
      ['Contador', 'Para números chicos.', () => parte('Preguntas por sesión', '<div class="contador" data-min="3" data-max="5"><button type="button" data-paso="-1" aria-label="Menos">' + ico('menos') + '</button><output aria-live="polite">4</output><button type="button" data-paso="1" aria-label="Más">' + ico('mas') + '</button></div>')],
    ],
    Datos: [
      ['Etiqueta', 'Para revisar va con borde cortado. Nunca una cruz ni fondo rojo.', () => parte('', '<span class="tag c-accion">Nuevo</span><span class="tag">Ayer</span><span class="tag">Con ayuda</span><span class="tag c-tutor">Subió</span><span class="tag revisar">Para revisar</span>')],
      ['Número', 'Cuántos hay sin ver.', () => parte('', '<span class="numero">3</span><span class="numero c-accion">12</span><span class="numero">99+</span>')],
      ['Nivel', 'El nombre del tema se va subrayando. Probá subir y bajar.', () => `<div data-prueba style="display:flex;flex-wrap:wrap;align-items:center;gap:26px">${nivel(2, 'Vínculo', 'g')}<div><p class="t-seccion" data-dicho>${NIVELES[2]}</p><div class="fichas" style="margin-top:14px">${btn('Bajar', 'sec c', 'data-suma="-1"')}${btn('Subir', 'c', 'data-suma="1"')}</div></div></div>`],
      ['Escala', 'Qué significa cada nivel.', () => `<ol class="escala">${NIVELES.map((t, n) => `<li>${nivel(n, 'Vínculo')}${t}</li>`).join('')}</ol>`, 1],
      ['Avance', 'Un casillero por tema.', () => `<div class="avance"><p>Investigación Operativa<small>5 de 8 temas</small></p><div class="pasos" role="img" aria-label="5 de 8 temas">${Array.from({ length: 8 }, (_, i) => `<i class="${i < 5 ? 'si' : ''}"></i>`).join('')}</div></div>`],
      ['Fila de tema', 'Se toca entera.', filas],
      ['Tarjeta de materia', 'La entrada a cada materia.', () => `<button type="button" class="materia color c-tutor" data-aviso="Abre Investigación Operativa"><span><b>Investigación Operativa</b>Final el 18 de febrero</span><span><span class="tag c-accion">2 para repasar</span><span class="tag">8 temas</span></span></button>`],
      ['Errores típicos', 'Los que se repiten. El círculo marca el primero.', () => `<ul class="errores"><li><span>Copia mal la columna de datos</span>${circulo('4 veces')}</li><li><span>Olvida restricciones que listó</span><span>3 veces</span></li><li><span>Da vuelta el vínculo</span><span>2 veces</span></li></ul>`],
      ['Cita', 'De dónde sale lo que dice el tutor.', () => `<blockquote class="cita"><p>${m('4 · I2 ≥ I21 + I22 + I23')}</p><footer>${ico('hoja')}Guía Cap. 7, ejercicio 7.14</footer></blockquote>`],
    ],
    Estudio: [
      ['Pregunta del tutor', 'Una sola pregunta. Tocá un ritmo: cambian la pregunta y la medusa.', () => `<div data-tutor>${tutor('pregunta', PASOS[0].dice, ritmo())}</div>`],
      ['Consigna', 'Se pliega para dejarle lugar a la hoja.', () => consigna],
      ['Hoja para escribir', 'Clic y tipeás: 3/4, x^2, raiz, <=. Arrastrás y dibujás. Tachar borra. Si llegás abajo, la hoja crece.'.replace('<', '&lt;'), () => hoja(btn('Enviar hoja', '', 'data-aviso="Hoja enviada"')), 1],
    ],
    Mensajes: [
      ['Aviso', 'Se va solo a los 2,4 segundos.', () => parte('', '<span class="aviso quieto">Hoja guardada</span>' + btn('Mostrar', 'sec', 'data-aviso="Hoja guardada"'))],
      ['Cartel', 'Se queda hasta que se resuelve.', () => `<div class="cartel color c-accion">${ico('reloj')}<span><b>Hoy toca repasar Vínculo</b>Son 5 minutos.</span>${btn('Repasar', 'c', 'data-aviso="Arranca el repaso"')}</div><div class="cartel color liso">${ico('nube')}<span><b>Sin conexión</b>Podés seguir escribiendo. Se manda cuando vuelva.</span></div>`],
      ['Diálogo', 'Solo si podés perder algo.', () => parte('', btn('Cerrar sesión', 'sec', 'data-abre="salir"'))],
      ['Pantalla vacía', 'Dice qué hacer.', () => `<div class="vacio">${medusa('descansa', 140)}<div><b>Todavía no hay materias</b><p>Cargá una guía y arrancamos con 3 a 5 preguntas.</p>${btn('Crear materia', '', 'data-aviso="Materia creada"')}</div></div>`],
      ['Cargando', 'Ocupa el lugar de lo que viene.', () => `<div class="hueso" role="status" aria-label="Cargando"><i style="width:55%"></i><i></i><i style="width:80%"></i></div>`],
      ['Barra de navegación', 'iPhone.', () => uno([['libro', 'Materias'], ['hoja', 'Sesión'], ['reloj', 'Repaso']], 'nav', ([k, t]) => `${ico(k)}<span>${t}</span>`)('Navegación')],
      ['Menú lateral', 'iPad.', () => uno([['libro', 'Materias', ''], ['hoja', 'Sesión', ''], ['reloj', 'Repaso', '<span class="numero">3</span>']], 'lateral', ([k, t, n]) => ico(k) + t + n)('Menú')],
    ],
    'En uso': [
      ['Sesión en iPad', 'Dos hojas anilladas: a la izquierda el tutor, a la derecha tu hoja. Se puede usar.', () => `<div class="anillada sesion" data-sesion><section class="hoja"><p class="cinta">Consigna</p>${consigna}${tutor('calma', PASOS[0].dice, ritmo())}</section><span class="aros" aria-hidden="true"></span><section class="hoja"><div class="tema">${nivel(1, 'Vínculo')}<small class="t-nota" data-estado></small></div>${hoja(btn('', '', 'data-sigue'))}</section></div>`, 'libre'],
      ['Inicio en iPhone', 'Qué toca hoy y cómo venís.', () => `<div class="telefono hoja"><h4>Investigación Operativa</h4>${tutor('calma', 'Ayer quedaste en lógica con binarias. ¿Seguimos, o repasamos vínculo primero?')}<div class="botones">${btn('Seguir', '', 'data-aviso="Seguimos con binarias"')}${btn('Repasar vínculo', 'sec', 'data-aviso="Arrancamos por vínculo"')}</div>${filas()}${uno([['libro', 'Materias'], ['hoja', 'Sesión'], ['reloj', 'Repaso']], 'nav', ([k, t]) => `${ico(k)}<span>${t}</span>`)('Navegación del teléfono')}</div>`, 'libre'],
    ],
  };

  const $ = (s, z = document) => z.querySelector(s), $$ = (s, z = document) => [...z.querySelectorAll(s)];
  const slug = (s) => s.toLowerCase().replace(/\s/g, '-');
  $('[data-logo]').innerHTML = medusa('calma', 62);
  $('.indice').innerHTML = Object.keys(GRUPOS).map((g) => `<a href="#${slug(g)}">${g}</a>`).join('');
  $('main').innerHTML = Object.entries(GRUPOS).map(([g, fs]) => `<section class="grupo" id="${slug(g)}"><h2>${g}</h2>${fs.map(([n, nota, f, ancho]) => `<article class="renglon"><header><h3>${n}</h3><p>${nota}</p></header>${ancho ? `<div class="muestra ancha ${ancho === 'libre' ? 'libre' : 'hoja'}">${f('u')}</div>` : `<div class="muestra carpeta">${f('c')}</div><div class="muestra hoja">${f('h')}</div>`}</article>`).join('')}</section>`).join('');
  MB.activar(document.body);

  /* ---------- Tema ---------- */
  const pinta = (t) => { document.documentElement.dataset.tema = t; $$('[data-temas] button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.tema === t)); $$('.lienzo canvas').forEach((c) => c.repintar()); };
  let guardado; try { guardado = localStorage.getItem('medusabe-tema'); } catch { /* sin permiso */ }
  pinta(guardado ?? (matchMedia('(prefers-color-scheme: dark)').matches ? 'oscuro' : 'claro'));

  /* ---------- Índice ---------- */
  const marca = () => { const y = $$('.grupo').filter((s) => s.getBoundingClientRect().top < 140).pop() ?? $('.grupo'); $$('.indice a').forEach((a) => a.setAttribute('aria-current', a.hash === `#${y.id}`)); };
  addEventListener('scroll', marca, { passive: true }); marca();

  /* ---------- Demos ---------- */
  const responde = MB.dice, CARAS = { nose: 'calma', pista: 'pregunta', directo: 'calma', rapido: 'festeja', dificil: 'piensa' };
  const prendeRitmo = (b) => $$('[data-ritmo]', b.parentElement).forEach((x) => x.setAttribute('aria-pressed', x === b));
  document.addEventListener('click', async (e) => {
    const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
    if (b.closest('[data-temas]')) { pinta(d.tema); try { localStorage.setItem('medusabe-tema', d.tema); } catch { /* sin permiso */ } }
    if (d.copia) { try { await navigator.clipboard.writeText(d.copia); MB.avisa(`${d.copia} copiado`); } catch { MB.avisa(`${d.copia}: no se pudo copiar`); } }
    if (d.cara) MB.estado($('.medusa', b), d.cara);
    if (d.riel) { const i = b.firstElementChild, si = b.classList.toggle('on'); i.style.transition = `transform var(--m-${d.riel})`; i.style.transform = si ? `translateX(${b.clientWidth - i.offsetWidth - 12}px)` : ''; }
    if ('espera' in d) { b.disabled = true; b.classList.add('cargando'); b.innerHTML = `${medusa('piensa', 34)}Leyendo la hoja`; setTimeout(() => { b.disabled = false; b.classList.remove('cargando'); b.textContent = 'Enviar hoja'; MB.avisa('Hoja leída'); }, 1400); }
    if ('quita' in d) { const z = b.parentElement; b.remove(); const r = document.createElement('button'); r.type = 'button'; r.className = 'btn texto c'; r.textContent = 'Restaurar'; r.onclick = () => { r.replaceWith(b); b.focus(); }; z.append(r); r.focus(); }
    if (d.suma) { const z = b.closest('[data-prueba]'), el = $('.nivel', z), n = Math.max(0, Math.min(5, +el.dataset.n + +d.suma)); MB.ponNivel(el, n); $('[data-dicho]', z).textContent = NIVELES[n]; $$('[data-suma]', z).forEach((x) => { x.disabled = n === (x.dataset.suma === '1' ? 5 : 0); }); }
    if (d.ritmo && b.closest('[data-tutor]')) { prendeRitmo(b); responde(b.closest('[data-tutor]'), PASOS[0].r[d.ritmo], CARAS[d.ritmo]); }
    const z = b.closest('[data-subida]');
    if (z && 'saca' in d) z.innerHTML = subida('vacia');
    if (z && 'sube' in d) { z.innerHTML = subida('sube'); let p = 0; const r = setInterval(() => { p += 10; const x = $('.barra', z); x.setAttribute('aria-valuenow', p); x.firstElementChild.style.transform = `scaleX(${p / 100})`; if (p >= 100) { clearInterval(r); setTimeout(() => { z.innerHTML = subida('lista'); }, 250); } }, 140); }
  });

  /* ---------- Sesión ---------- */
  {
    const z = $('[data-sesion]'), cara = $('.medusa', z), sigue = $('[data-sigue]', z), niv = $('.tema .nivel', z), est = $('[data-estado]', z), c = $('canvas', z), rit = $$('[data-ritmo]', z);
    let paso, ayuda;
    const suelta = () => rit.forEach((x) => { x.disabled = false; x.setAttribute('aria-pressed', false); });
    const pon = (n) => { paso = n; const p = PASOS[n]; responde(z, p.dice); sigue.textContent = p.sigue; c.escribe(p.hoja); suelta(); MB.estado(cara, 'calma'); };
    const empieza = () => { ayuda = false; MB.ponNivel(niv, 1); est.textContent = '1 prueba guardada'; pon(0); };
    empieza();
    z.addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.ritmo) { if (paso < 2 && !/rapido|dificil/.test(b.dataset.ritmo)) ayuda = true; prendeRitmo(b); responde(z, PASOS[paso].r[b.dataset.ritmo], CARAS[b.dataset.ritmo]); }
      if (b !== sigue) return;
      if (paso === 2) return empieza();
      if (paso === 0) return pon(1);
      sigue.disabled = true; sigue.textContent = 'Leyendo la hoja'; rit.forEach((x) => { x.disabled = true; }); MB.estado(cara, 'piensa');
      setTimeout(() => {
        paso = 2; suelta(); sigue.disabled = false; sigue.textContent = 'Empezar de nuevo';
        responde(z, ayuda ? 'Eso: con el depósito cerrado no sale nada. Como hubo ayuda, el nivel queda igual. ¿Hacemos otra sin pistas?' : 'Eso: con el depósito cerrado no sale nada. Dos pruebas, una sin ayuda: Vínculo sube a 2. ¿Y la del depósito 1?');
        est.textContent = ayuda ? '2 pruebas, falta una sin ayuda' : 'Recién subió'; MB.estado(cara, ayuda ? 'calma' : 'festeja'); if (!ayuda) MB.ponNivel(niv, 2);
      }, 1100);
    });
  }
}
