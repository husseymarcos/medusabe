// Dibujos y conducta de los componentes, sin dependencias.
// Los dibujos devuelven HTML. MB.activar(raíz) prende la conducta de todo lo que haya adentro.
const MB = (() => {
  let id = 0;
  const nuevo = (p) => `${p}-${++id}`;

  /* ---------- Dibujos ---------- */
  const TRAZOS = {
    lapiz: 'M4 20l1-5L16 4l4 4L9 19zM13.5 6.5l4 4', deshacer: 'M9 5L4 10l5 5M4 10h10a5 5 0 0 1 0 10h-3',
    mas: 'M12 5v14M5 12h14', menos: 'M5 12h14', cerrar: 'M6 6l12 12M18 6L6 18', ok: 'M5 12.5l5 5L19 7', baja: 'M6 9l6 6 6-6', sigue: 'M9 6l6 6-6 6',
    libro: 'M12 6c-2-2-5-2-8-2v14c3 0 6 0 8 2 2-2 5-2 8-2V4c-3 0-6 0-8 2zM12 6v14', hoja: 'M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6',
    reloj: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3 2', lupa: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM16 16l4 4', subir: 'M12 16V4M7 9l5-5 5 5M4 16v4h16v-4', nube: 'M7 18a4 4 0 0 1 0-8 5 5 0 0 1 9-2 4.5 4.5 0 0 1 1 9M4 4l16 16',
  };
  const ico = (k) => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="${TRAZOS[k]}"/></svg>`;

  const cuerpo = 'M676 177C880 177 1035 335 1035 538C1035 690 985 778 902 778L892 778C880 777 874 782 871 794C846 905 778 997 688 997C658 997 638 977 638 948C638 922 655 905 684 888C730 862 752 825 759 762C759 734 741 717 715 717C690 717 673 734 664 762C618 930 525 1081 365 1081C321 1081 291 1057 291 1023C291 993 318 972 365 960C455 937 520 858 536 738C536 708 519 690 494 690C474 690 460 703 453 724C425 810 372 879 281 879C247 879 226 860 226 832C226 805 248 790 290 776C324 765 342 742 349 712C350 703 346 695 338 693C298 680 272 648 272 592C272 430 420 177 676 177Z';
  // Cada estado tiene su propia silueta, así se reconoce sin mirar la boca. "calma" es el logo tal cual.
  const cupula = 'M676 177C880 177 1035 335 1035 538C1035 690 985 778 902 778C740 770 520 740 338 693C298 680 272 648 272 592C272 430 420 177 676 177Z';
  const POSES = {
    calma: { cuerpo, boca: '<path d="M625 466C700 568 830 590 915 509"/>' },
    // Levanta un tentáculo, como quien pide la palabra
    pregunta: { cuerpo: cupula, brazos: ['M400 690C392 800 350 880 262 900', 'M610 730C600 850 570 960 480 1010'], mueve: 'M900 690C1050 750 1150 690 1135 560',
      boca: '<path class="llena" d="M650 500C720 520 820 520 890 500C884 600 840 640 770 640C700 640 656 600 650 500Z"/>', util: '<path d="M1010 150C1010 40 1180 30 1180 145C1180 225 1098 220 1098 290M1098 372v2"/>' },
    // Se agarra la pera y mira para arriba
    piensa: { cuerpo: cupula, brazos: ['M390 690C380 830 330 930 400 1030', 'M560 730C550 850 520 960 610 1040'], mueve: 'M680 740C660 970 930 970 915 715',
      boca: '<path d="M690 540C725 510 750 510 780 540C810 570 840 570 875 535"/>', util: '<path class="p1" d="M985 210v1"/><path class="p2" d="M1085 140v1"/><path class="p3" d="M1185 70v1"/>' },
    // Salta con todo para arriba
    festeja: { cuerpo: 'M640 190C870 190 1010 350 1010 560C1010 700 960 760 880 760L400 760C320 760 270 700 270 560C270 350 410 190 640 190Z', brazos: ['M340 660C190 700 110 590 130 430', 'M940 660C1090 700 1170 590 1150 430', 'M520 740C510 860 440 930 360 1000', 'M760 740C770 860 840 930 920 1000'],
      boca: '<path class="llena" d="M470 470C560 500 720 500 810 470C800 640 730 690 640 690C550 690 480 640 470 470Z"/>', util: '<path d="M640 50V110M360 90L395 145M920 90L885 145M150 260L205 285M1130 260L1075 285"/>' },
    // Desparramada en el piso
    descansa: { cuerpo: 'M150 880C150 640 340 500 610 500C880 500 1070 640 1070 880C1070 960 1010 990 940 990L280 990C210 990 150 960 150 880Z', brazos: ['M280 950C210 1040 150 1060 90 1050', 'M520 960C500 1050 430 1075 350 1070', 'M900 950C960 1040 1040 1070 1130 1050'],
      boca: '<path d="M520 800C570 835 660 835 710 800"/>', util: '<path class="p1" d="M830 420h80l-80 90h80"/><path class="p2" d="M990 210h120l-120 140h120"/>' },
  };
  const adentro = (e, g) => {
    const { cuerpo: c, brazos = [], mueve, boca, util = '' } = POSES[e], capa = (cls, d) => `<g class="${cls}">${d}</g>`;
    const fijos = `<path class="cupula" d="${c}"/>${brazos.map((d) => `<path class="brazo" d="${d}"/>`).join('')}`, movil = mueve ? `<path class="brazo mueve" d="${mueve}"/>` : '';
    return `<g class="util">${util}</g><g class="cuerpo" style="--g:url(#${g})">${capa('borde', fijos + (e === 'piensa' ? '' : movil))}${capa('piel', fijos + (e === 'piensa' ? '' : movil))}${e === 'piensa' ? capa('borde', movil) + capa('piel', movil) : ''}<g class="boca">${boca}</g></g>`;
  };
  const medusa = (e = 'calma', w = 120) => { const g = nuevo('mb'); return `<svg class="medusa ${e}" width="${w}" viewBox="40 20 1200 1120" aria-hidden="true"><defs><linearGradient id="${g}" gradientUnits="userSpaceOnUse" x1="712" y1="185" x2="596" y2="1050"><stop stop-color="#FF5436"/><stop offset=".42" stop-color="#FF2ACB"/><stop offset=".62" stop-color="#FF62B2"/><stop offset=".8" stop-color="#FF9A9E"/><stop offset="1" stop-color="#FCCB9B"/></linearGradient></defs><g data-pose>${adentro(e, g)}</g></svg>`; };
  const estado = (svg, e) => { svg.classList.remove(...Object.keys(POSES)); svg.classList.add(e); svg.querySelector('[data-pose]').innerHTML = adentro(e, svg.querySelector('linearGradient').id); };

  // Nivel: el nombre del tema se va subrayando, una raya por nivel ganado
  const NIVELES = ['Sin evidencia', 'Lo vio', 'Con ayuda', 'Solo, a veces', 'Solo', 'Se lo sabe'];
  const nivel = (n, t, cls = '') => `<span class="nivel ${cls}" data-n="${n}" role="img" aria-label="${t}: nivel ${n} de 5, ${NIVELES[n]}"><b>${t}</b><span class="rayas">${[1, 2, 3, 4, 5].map((i) => `<i class="${i <= n ? 'si' : ''}"></i>`).join('')}</span></span>`;
  const ponNivel = (el, n) => { el.dataset.n = n; el.setAttribute('aria-label', `${el.firstElementChild.textContent}: nivel ${n} de 5, ${NIVELES[n]}`); el.querySelectorAll('i').forEach((x, i) => x.classList.toggle('si', i < n)); };

  // Tarjeta con la medusa asomada: la cara dice de qué se trata antes de leer
  const asoma = (color, cara, titulo, nota, x = '') => `<button type="button" class="asoma c-${color}" ${x}>${medusa(cara, 112)}<span><b>${titulo}</b><small>${nota}</small></span></button>`;

  // El tutor, colgado del borde de su tarjeta. Las palabras entran de a una, en menos de medio segundo.
  const palabras = (h) => {
    const t = document.createElement('template'); t.innerHTML = h.replace(/(<span class="mano">.*?<\/span>)([.?!,:]*)/g, '<span class="junto">$1$2</span>');
    const total = t.content.textContent.split(/\s+/).length; let i = 0;
    return [...t.content.childNodes].map((n) => (n.nodeType === 3 ? n.data.split(/(\s+)/) : [n]).map((w) => (typeof w === 'string' && !w.trim() ? w : `<span class="pal" style="animation-delay:${Math.round((i++ * 420) / total)}ms">${w.outerHTML ?? w}</span>`)).join('')).join('');
  };
  const tutor = (cara, h, pie = '') => `<div class="tutor"><div class="quien">${medusa(cara, 190)}<i></i><i></i></div><div class="dicho" aria-live="polite"><p>${palabras(h)}</p></div>${pie}</div>`;
  const dice = (z, h, cara) => { z.querySelector('.dicho').innerHTML = `<p>${palabras(h)}</p>`; if (cara) estado(z.querySelector('.medusa'), cara); };

  const circulo = (t) => `<span class="circulo">${t}<svg viewBox="0 0 300 100" preserveAspectRatio="none" aria-hidden="true"><path d="M250 18C180 2 40 4 14 40-10 78 90 96 170 94 250 92 296 70 288 44 280 18 200 8 120 14"/></svg></span>`;
  const dc = 'M44 34v50a15 15 0 0 1-30 0V28a10 10 0 0 1 20 0v50a4.5 4.5 0 0 1-9 0V36';
  const clip = `<svg class="clip" viewBox="4 12 46 92" aria-hidden="true"><path d="${dc}"/><path class="centro" d="${dc}"/></svg>`;

  // m('I2j ≤ I2') → subíndices reales
  const m = (s) => `<span class="mano">${s.replace(/\b([A-Z])(\d*j?)(?![a-z])/g, (_, a, b) => a + (b ? `<sub>${b}</sub>` : ''))}</span>`;

  /* ---------- Matemática tipeada ----------
     Texto común → dibujo: I2j con subíndice, x^2, a/b, √(x). Cada letra guarda su lugar para ubicar el cursor. */
  const SIGNOS = { sum: '∑', raiz: '√', sqrt: '√', int: '∫', inf: '∞', pi: 'π' };
  const corrige = (s) => s.replace(/<=$/, '≤').replace(/>=$/, '≥').replace(/!=$/, '≠').replace(/\+-$/, '±').replace(/\*$/, '·')
    .replace(/(^|[^\p{L}])(sum|raiz|sqrt|int|inf|pi)([^\p{L}])$/u, (_, a, w, z) => a + SIGNOS[w] + (z === ' ' && /sum|raiz|sqrt|int/.test(w) ? '' : z));
  const dibuja = (s) => {
    let i = 0;
    const letra = (k) => `<span data-i="${k}">${s[k].replace('&', '&amp;').replace('<', '&lt;')}</span>`, hueco = () => `<span class="hueco" data-h="${i}"></span>`;
    const corrida = (re) => { let h = ''; while (i < s.length && re.test(s[i])) h += letra(i++); return h; };
    const grupo = () => { const ini = i++, h = seq(true) || hueco(), fin = s[i] === ')' ? i++ : -1; return { h: letra(ini) + h + (fin < 0 ? '' : letra(fin)), sin: h }; };
    const chico = (re) => { if (s[i] === '(') return grupo().sin; const signo = /[-+]/.test(s[i] ?? '') ? letra(i++) : ''; return signo + (corrida(re) || hueco()); };
    const nucleo = () => {
      if (s[i] === '(') return grupo();
      if (s[i] === '√') { const k = i++; return { h: `<span class="raiz">${letra(k)}<span>${s[i] === '(' ? grupo().sin : i < s.length && /[\p{L}\d]/u.test(s[i]) ? atomo().h : hueco()}</span></span>` }; }
      if (/\d/.test(s[i])) return { h: corrida(/[\d.,]/) };
      if (!/\p{L}/u.test(s[i])) return { h: letra(i++) };
      const ini = i, h = corrida(/\p{L}/u); if (i - ini > 1) return { h, palabra: true };
      let sub = corrida(/\d/); if (sub && /[ijkn]/.test(s[i] ?? '') && !/\p{L}/u.test(s[i + 1] ?? '')) sub += letra(i++);
      return { h: h + (sub && `<sub>${sub}</sub>`) };
    };
    const atomo = () => { const n = nucleo(); while (s[i] === '^' || s[i] === '_') { const arriba = s[i++] === '^', re = arriba ? /\d/.test(s[i] ?? '') ? /\d/ : /\p{L}/u : /[\p{L}\d]/u; n.h += arriba ? `<sup>${chico(re)}</sup>` : `<sub>${chico(re)}</sub>`; n.sin = null; } return n; };
    const corta = /[\s+\-=<>≤≥≠·±,;:¿?¡!.)/]/;
    const seq = (dentro) => {
      const l = [];
      while (i < s.length && !(dentro && s[i] === ')')) {
        if (s[i] === '/' && l.at(-1)?.a && !l.at(-1).palabra && !/(^|\s)y\/o\b/.test(s.slice(Math.max(0, i - 2), i + 2))) {
          const arriba = []; while (l.at(-1)?.a) arriba.unshift(l.pop()); i++;
          const abajo = []; while (i < s.length && !corta.test(s[i])) abajo.push(atomo());
          const une = (x) => (x.length === 1 && x[0].sin) || x.map((q) => q.h).join('') || hueco();
          l.push({ a: true, h: `<span class="frac"><span>${une(arriba)}</span><span>${une(abajo)}</span></span>` });
        } else if (corta.test(s[i])) l.push({ h: letra(i++) }); else l.push({ a: true, ...atomo() });
      }
      return l.map((q) => q.h).join('');
    };
    return seq(false);
  };

  /* ---------- Hoja: sin herramientas ni modos ----------
     Arrastrar dibuja. Un clic o un toque escribe con teclado ahí. El lápiz siempre dibuja, y si aparece la mano deja de dibujar.
     Tachar borra, dos dedos deshacen y la hoja crece sola. */
  const TECLAS = [['a/b', '/', 'Fracción', '/'], ['x²', '^2', 'Al cuadrado', '^2'], ['x₂', '_', 'Subíndice', '_'], ['√', '√', 'Raíz', 'raiz'], ['≤', '≤', 'Menor o igual', '<='], ['≥', '≥', 'Mayor o igual', '>='], ['∑', '∑', 'Sumatoria', 'sum'], ['∫', '∫', 'Integral', 'int']];
  const hoja = (boton) => `<div class="lienzo"><p class="invita"><span>Hacé clic y escribí</span><span>Escribí acá</span></p><div class="renglones"></div><input class="tipea" aria-label="Renglón" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" tabindex="-1"><canvas tabindex="0" role="img" aria-label="Hoja. Dibujá con lápiz, dedo o mouse, o empezá a tipear para escribir con teclado"></canvas>
    <div class="acciones"><button type="button" class="btn sec solo" data-deshacer aria-label="Deshacer">${ico('deshacer')}</button><small>Para borrar, tachá</small><div class="teclas" role="group" aria-label="Signos">${TECLAS.map(([t, v, n, k]) => `<button type="button" data-tecla="${v}" aria-label="${n}">${t}<kbd>${k.replace('<', '&lt;')}</kbd></button>`).join('')}<button type="button" class="repite" data-repite>Repetir renglón<kbd>Shift Enter</kbd></button></div>${boton}</div></div>`;
  // ¿Es un garabato de tachar? Devuelve la caja que tapa, o nada.
  const garabato = (P) => {
    const C = [0, 1].map((k) => { const v = P.map((q) => q[k]); return [Math.min(...v), Math.max(...v)]; });
    // Idas y vueltas: cada una tiene que recorrer al menos un tercio del ancho (o del alto)
    const vueltas = C.map(([lo, hi], k) => { const min = (hi - lo) / 3; if (hi - lo < 20) return 0; let n = 0, dir = 0, ext = P[0][k]; for (const q of P) { const v = q[k]; if (dir >= 0 && v > ext || dir <= 0 && v < ext) { if (!dir && Math.abs(v - ext) < min) continue; dir ||= Math.sign(v - ext); ext = v; } else if (Math.abs(v - ext) > min) { n++; dir = -dir; ext = v; } } return n; });
    return Math.max(...vueltas) >= 3 ? (x, y) => x > C[0][0] - 8 && x < C[0][1] + 8 && y > C[1][0] - 8 && y < C[1][1] + 8 : null;
  };
  const lienzo = (c) => {
    const x = c.getContext('2d'), z = c.closest('.lienzo'), caja = z.querySelector('.renglones'), inp = z.querySelector('.tipea');
    let trazos = [], reng = [], antes = [], t = null, d = 1, lapiz = false, suelta, ed = null, previo = null, num = 0;
    const seg = (T, i) => { const [a, b] = [T.p[i - 1], T.p[i]], o = T.p[i - 2] ?? a; x.strokeStyle = getComputedStyle(c).color; x.lineWidth = b[2]; x.beginPath(); x.moveTo((o[0] + a[0]) / 2, (o[1] + a[1]) / 2); x.quadraticCurveTo(a[0], a[1], (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); x.stroke(); };
    const pinta = (l) => l.forEach((T) => T.p.forEach((_, i) => i && seg(T, i)));
    const todo = () => { x.clearRect(0, 0, c.width, c.height); pinta(trazos); };
    const guarda = () => antes.push({ trazos, reng });
    const crece = (y) => { if (y > z.clientHeight - 130) z.style.minHeight = `${z.offsetHeight + 240}px`; };
    const cambia = () => { z.classList.toggle('vacia', !trazos.length && !reng.some((r) => r.t.trim())); z.classList.toggle('teclea', !!ed); z.querySelectorAll('[data-deshacer]').forEach((b) => { b.disabled = !antes.length && !(ed && reng !== previo && ed.t); }); };
    const desvanece = (l) => { const ini = performance.now(); const paso = (ya) => { const k = (ya - ini) / 180; todo(); if (k >= 1) return; x.globalAlpha = 1 - Math.max(0, k); pinta(l); x.globalAlpha = 1; requestAnimationFrame(paso); }; requestAnimationFrame(paso); };
    new ResizeObserver(() => { const r = c.getBoundingClientRect(); d = Math.min(devicePixelRatio, 2); const w = Math.round(r.width * d), h = Math.round(r.height * d); if (!w || (c.width === w && c.height === h)) return; c.width = w; c.height = h; x.setTransform(d, 0, 0, d, 0, 0); x.lineCap = 'round'; todo(); }).observe(c);

    /* Renglones tipeados */
    const nodo = (r) => caja.querySelector(`[data-id="${r.id}"]`), cajaDe = (r) => { const n = nodo(r), a = n.getBoundingClientRect(), b = c.getBoundingClientRect(); return { x: a.left - b.left, y: a.top - b.top, w: a.width, h: a.height }; };
    const muestra = () => { caja.innerHTML = reng.map((r) => `<p data-id="${r.id}" style="left:${r.x}px;top:${r.y}px;max-width:calc(100% - ${r.x + 12}px)">${dibuja(r.t)}</p>`).join(''); if (ed) cursor(); cambia(); };
    const cursor = () => {
      const n = nodo(ed), a = inp.selectionStart, b = inp.selectionEnd, R = n.getBoundingClientRect(), de = (s) => n.querySelector(s)?.getBoundingClientRect();
      n.querySelectorAll('[data-i]').forEach((l) => l.classList.toggle('sel', +l.dataset.i >= a && +l.dataset.i < b));
      // Los paréntesis de una fracción no se ven: ahí el cursor va a la letra más cercana
      const hue = de(`[data-h="${a}"]`), ks = [...n.querySelectorAll('[data-i]')].map((l) => +l.dataset.i), ant = Math.max(...ks.filter((k) => k < a)), sig = Math.min(...ks.filter((k) => k >= a));
      const usaIzq = ks.includes(a - 1) || (!ks.includes(a) && a - 1 - ant <= sig - a), izq = !hue && usaIzq && ant >= 0 ? de(`[data-i="${ant}"]`) : null, der = !hue && !usaIzq ? de(`[data-i="${sig}"]`) : null, q = izq ?? hue ?? der, px = hue ? hue.left + hue.width / 2 : izq ? izq.right : der ? der.left : R.right, m = document.createElement('i');
      const alto = q ? Math.min(q.height * .8, 44) : 36, medio = q ? q.top + q.height / 2 : R.top + R.height / 2;
      m.className = 'cursor'; m.style.cssText = `left:${px - R.left}px;top:${medio - R.top - alto / 2}px;height:${alto}px`; n.append(m);
    };
    const pon = (t) => { const r = { ...ed, t }; reng = reng.map((q) => (q === ed ? r : q)); ed = r; };
    const cierra = () => { if (!ed) return; const v = corrige(`${ed.t} `).trimEnd(); if (v !== ed.t.trimEnd()) pon(v); const ini = previo; ed = previo = null; const lim = reng.filter((r) => r.t.trim()); const igual = lim.length === ini.length && lim.every((r, i) => r.t === ini[i].t && r.y === ini[i].y); if (igual) reng = ini; else { antes.push({ trazos, reng: ini }); reng = lim; } muestra(); };
    const abre = (r, pos = r.t.length) => { if (ed !== r) cierra(); r = reng.find((q) => q.id === r.id) ?? r; previo = reng; if (!reng.includes(r)) reng = [...reng, r]; ed = r; inp.value = r.t; inp.style.left = `${r.x}px`; inp.style.top = `${r.y}px`; inp.focus({ preventScroll: true }); inp.setSelectionRange(pos, pos); crece(r.y + 60); muestra(); };
    const nuevoEn = (px, py, t = '') => ({ id: ++num, x: px, y: py, t });
    const toca = (px, py) => {
      cierra();
      const en = reng.find((r) => { const b = cajaDe(r); return px > b.x - 14 && px < b.x + b.w + 30 && py > b.y && py < b.y + b.h; });
      if (en) { const b = c.getBoundingClientRect(); let pos = en.t.length, mejor = 1e9; nodo(en).querySelectorAll('[data-i]').forEach((l) => { const q = l.getBoundingClientRect(), dy = Math.abs(q.top + q.height / 2 - b.top - py); for (const [lado, k] of [[q.left, 0], [q.right, 1]]) { const D = Math.abs(lado - b.left - px) + dy * 1.5; if (D < mejor) { mejor = D; pos = +l.dataset.i + k; } } }); return abre(en, pos); }
      const col = reng.map((r) => r.x).sort((a, b) => Math.abs(a - px) - Math.abs(b - px))[0], W = c.clientWidth;
      abre(nuevoEn(col !== undefined && Math.abs(col - px) < 120 ? col : Math.max(16, Math.min(W - 140, Math.round(px / 30) * 30)), Math.max(0, Math.round((py - 30) / 30) * 30)));
    };
    const baja = (copia) => { const e = ed, b = cajaDe(e), y = e.y + Math.max(60, Math.ceil(b.h / 30) * 30), ini = previo; if (!e.t.trim()) return;
      const sig = nuevoEn(e.x, y, copia ? e.t : ''); cierra(); if (reng.some((r) => r.x === e.x && r.y >= y && r.y < y + 60)) reng = reng.map((r) => (r.x === e.x && r.y >= y ? { ...r, y: r.y + 60 } : r)); abre(sig); if (copia) { previo = reng.filter((r) => r.id !== sig.id); cambia(); } };
    const vecino = (s) => reng.filter((r) => r !== ed && (r.y - ed.y) * s > 0 && Math.abs(r.x - ed.x) < 120).sort((a, b) => (a.y - b.y) * s)[0];
    const mete = (v) => { const a = inp.selectionStart, s = corrige(inp.value.slice(0, a) + v); const resto = inp.value.slice(inp.selectionEnd); inp.value = s + resto; inp.setSelectionRange(s.length, s.length); pon(inp.value); muestra(); };
    inp.addEventListener('input', (e) => { if (!ed || e.isComposing) return; const a = inp.selectionStart, s = e.inputType?.startsWith('delete') ? inp.value.slice(0, a) : corrige(inp.value.slice(0, a)); const v = s + inp.value.slice(a); if (v !== inp.value) { inp.value = v; inp.setSelectionRange(s.length, s.length); } pon(v); muestra(); });
    inp.addEventListener('compositionend', () => { if (ed) { pon(inp.value); muestra(); } });
    inp.addEventListener('keydown', (e) => {
      if (!ed || e.isComposing) return;
      if (e.key === 'Enter') { e.preventDefault(); baja(e.shiftKey); } else if (e.key === 'Escape') { e.preventDefault(); c.focus({ preventScroll: true }); } else if (e.key === 'Backspace' && !inp.value) { e.preventDefault(); const v = vecino(-1); if (v) abre(v); } else if (/^Arrow(Up|Down)$/.test(e.key)) { e.preventDefault(); const v = vecino(e.key === 'ArrowUp' ? -1 : 1); if (v) abre(v); }
    });
    inp.addEventListener('blur', cierra);
    document.addEventListener('selectionchange', () => { if (ed && document.activeElement === inp) { nodo(ed)?.querySelector('.cursor')?.remove(); cursor(); } });
    c.addEventListener('keydown', (e) => { if (e.ctrlKey || e.metaKey || e.altKey) { if (e.key === 'z') { e.preventDefault(); c.deshacer(); } return; } if (e.key !== 'Enter' && e.key.length !== 1) return; e.preventDefault(); const u = [...reng].sort((a, b) => b.y - a.y)[0]; abre(nuevoEn(u?.x ?? 30, u ? u.y + 60 : 30)); if (e.key.length === 1 && e.key !== ' ') mete(e.key); });
    z.querySelector('.teclas').addEventListener('pointerdown', (e) => e.preventDefault());

    /* Dibujo */
    const p = (e) => { const r = c.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top, e.pointerType === 'pen' ? 1.5 + e.pressure * 4 : 3.5]; };
    c.deshacer = () => { cierra(); if (antes.length) { ({ trazos, reng } = antes.pop()); todo(); muestra(); } };
    c.borrar = () => { ed = previo = null; trazos = []; reng = []; antes = []; z.style.minHeight = ''; todo(); muestra(); };
    c.escribe = (l) => { c.borrar(); reng = l.map((t, i) => nuevoEn(30, 30 + i * 60, t)); muestra(); };
    c.repintar = todo;
    c.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'pen') lapiz = true;
      if (t) { if (e.pointerType === 'touch' && t.p.length < 6) { t = null; c.deshacer(); c.deshacer(); z.classList.remove('escribe'); } return; }
      cierra(); c.setPointerCapture(e.pointerId); t = { id: e.pointerId, p: [p(e)], mano: lapiz && e.pointerType === 'touch' };
      if (t.mano) return; guarda(); trazos = [...trazos, t]; clearTimeout(suelta); z.classList.add('escribe'); cambia();
    });
    c.addEventListener('pointermove', (e) => { if (e.pointerId !== t?.id) return; const l = e.getCoalescedEvents?.() ?? []; for (const v of l.length ? l : [e]) { t.p.push(p(v)); if (!t.mano) seg(t, t.p.length - 1); } });
    for (const n of ['pointerup', 'pointercancel']) c.addEventListener(n, (e) => {
      if (e.pointerId !== t?.id) return; const T = t; t = null; suelta = setTimeout(() => z.classList.remove('escribe'), 250);
      const [ax, ay] = T.p[0], quieto = T.p.every((q) => Math.hypot(q[0] - ax, q[1] - ay) < 6);
      if (T.mano) return;
      if (quieto && e.pointerType !== 'pen') { ({ trazos, reng } = antes.pop()); todo(); z.classList.remove('escribe'); if (n === 'pointerup') toca(ax, ay); else cambia(); return; }
      if (T.p.length === 1) { T.p.push([ax + .1, ay, T.p[0][2]]); seg(T, 1); }
      const tapa = garabato(T.p), ini = antes.at(-1);
      const van = tapa ? ini.trazos.filter((o) => o.p.filter((q) => tapa(q[0], q[1])).length >= o.p.length * .45) : [];
      const vanR = tapa ? reng.filter((r) => { const l = [...nodo(r).querySelectorAll('[data-i]')], b = c.getBoundingClientRect(); return l.filter((q) => { const k = q.getBoundingClientRect(); return tapa(k.left + k.width / 2 - b.left, k.top + k.height / 2 - b.top); }).length >= l.length * .45; }) : [];
      if (van.length || vanR.length) { trazos = ini.trazos.filter((o) => !van.includes(o)); reng = reng.filter((r) => !vanR.includes(r)); desvanece([...van, T]); z.classList.add('sabe'); muestra(); } else crece(Math.max(...T.p.map((q) => q[1])));
      cambia();
    });
    z.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; if ('deshacer' in b.dataset) c.deshacer(); if (ed && b.dataset.tecla) mete(b.dataset.tecla); if (ed && 'repite' in b.dataset) baja(true); });
    cambia();
  };

  /* ---------- Aviso: uno solo, se va solo ---------- */
  let caja, reloj;
  const avisa = (t) => {
    if (!caja) { caja = document.createElement('div'); caja.className = 'aviso'; caja.setAttribute('role', 'status'); document.body.append(caja); void caja.offsetWidth; }
    clearTimeout(reloj); caja.textContent = t; caja.classList.add('si'); reloj = setTimeout(() => caja.classList.remove('si'), 2400);
  };

  /* ---------- Desplegable: flechas, Inicio, Fin, Enter y Esc ---------- */
  const desplegable = (etiqueta, opciones, elegida = 0) => {
    const d = nuevo('desp');
    return `<div class="desplegable" data-desplegable><span class="etiqueta-campo" id="${d}-t">${etiqueta}</span><button type="button" class="caja" role="combobox" aria-haspopup="listbox" aria-expanded="false" aria-controls="${d}-l" aria-labelledby="${d}-t ${d}-v"><span id="${d}-v">${opciones[elegida]}</span>${ico('baja')}</button><ul class="opciones" role="listbox" id="${d}-l" aria-labelledby="${d}-t" hidden>${opciones.map((o, i) => `<li role="option" id="${d}-${i}" aria-selected="${i === elegida}">${o}${ico('ok')}</li>`).join('')}</ul></div>`;
  };
  const prendeDesplegable = (z) => {
    const b = z.querySelector('button'), l = z.querySelector('ul'), ops = [...l.children]; let a = 0;
    const marca = (i) => { a = Math.max(0, Math.min(ops.length - 1, i)); ops.forEach((o, k) => o.classList.toggle('activa', k === a)); b.setAttribute('aria-activedescendant', ops[a].id); };
    const abre = (si) => { l.hidden = !si; b.setAttribute('aria-expanded', si); if (si) marca(ops.findIndex((o) => o.ariaSelected === 'true')); else b.removeAttribute('aria-activedescendant'); };
    const elige = (i) => { ops.forEach((o, k) => o.setAttribute('aria-selected', k === i)); b.firstElementChild.textContent = ops[i].textContent; abre(false); };
    b.addEventListener('click', () => abre(l.hidden));
    b.addEventListener('keydown', (e) => {
      const mov = { ArrowDown: a + 1, ArrowUp: a - 1, Home: 0, End: ops.length - 1 }[e.key];
      if (mov !== undefined) { e.preventDefault(); if (l.hidden) abre(true); else marca(mov); } else if (!l.hidden && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); elige(a); } else if (e.key === 'Escape') abre(false);
    });
    l.addEventListener('pointermove', (e) => { const i = ops.indexOf(e.target.closest('li')); if (i >= 0 && i !== a) marca(i); });
    l.addEventListener('pointerdown', (e) => e.preventDefault());
    l.addEventListener('click', (e) => { const i = ops.indexOf(e.target.closest('li')); if (i >= 0) elige(i); });
    b.addEventListener('blur', () => abre(false));
  };

  /* ---------- Conducta ---------- */
  const activar = (raiz) => {
    raiz.querySelectorAll('.lienzo canvas').forEach(lienzo);
    raiz.querySelectorAll('[data-desplegable]').forEach(prendeDesplegable);
    raiz.addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
      if ('uno' in d) b.parentElement.querySelectorAll('[data-uno]').forEach((x) => x.setAttribute('aria-pressed', x === b));
      if ('alterna' in d) b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true');
      if (b.getAttribute('role') === 'switch') b.setAttribute('aria-checked', b.getAttribute('aria-checked') !== 'true');
      if (d.aviso) avisa(d.aviso);
      if (d.abre) document.getElementById(d.abre).showModal();
      if ('cierra' in d) b.closest('dialog').close();
      if (d.paso) { const z = b.parentElement, o = z.querySelector('output'), n = Math.max(+z.dataset.min, Math.min(+z.dataset.max, +o.value + +d.paso)); o.value = n; z.querySelectorAll('[data-paso]').forEach((x) => { x.disabled = n === +(x.dataset.paso > 0 ? z.dataset.max : z.dataset.min); }); }
      if ('limpia' in d) { const i = b.parentElement.querySelector('input'); i.value = ''; i.dispatchEvent(new Event('input', { bubbles: true })); i.focus(); }
    });
    raiz.addEventListener('click', (e) => { if (e.target.matches('dialog')) e.target.close(); });
  };

  return { ico, iconos: Object.keys(TRAZOS), medusa, estado, estados: Object.keys(POSES), NIVELES, nivel, ponNivel, asoma, tutor, dice, hoja, circulo, clip, m, lienzo, avisa, desplegable, activar };
})();
