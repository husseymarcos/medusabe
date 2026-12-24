// tokens.json → tokens.css, tokens.js (para el catálogo) y MedusabeTheme.swift. Falla si un par de texto no llega a 4,5:1.
import { readFileSync, writeFileSync } from 'node:fs';
const dir = new URL('.', import.meta.url), T = JSON.parse(readFileSync(new URL('tokens.json', dir)));
const kebab = (s) => s.replace(/[A-Z]/g, (c) => '-' + c.toLowerCase()).replace(/(\d)/, '-$1');
const lum = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)).reduce((a, v, i) => a + v * [0.2126, 0.7152, 0.0722][i], 0);
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };

let mal = 0, pares = 0;
for (const [a, b, modos = ['claro', 'oscuro']] of T.contraste) for (const m of modos) {
  pares++;
  const r = ratio(T.color[a][m], T.color[b][m]);
  if (r < 4.5) { mal++; console.error(`✗ ${a} sobre ${b} (${m}): ${r.toFixed(2)}`); }
}
if (mal) process.exit(1);

const E = Object.entries, aviso = 'Generado por design/build.mjs desde tokens.json. No editar a mano.';
writeFileSync(new URL('tokens.css', dir), `/* ${aviso} */
:root {
  --tema: light;
  color-scheme: var(--tema);
${E(T.color).map(([k, v]) => `  --${kebab(k)}: light-dark(${v.claro}, ${v.oscuro});`).join('\n')}
${E(T.texto).map(([k, v]) => `  --t-${k}: ${v.peso} ${v.tam / 16}rem/${v.alto} ${v.fuente}, system-ui, sans-serif;`).join('\n')}
${E(T.espacio).map(([k, v]) => `  --e-${k}: ${v}px;`).join('\n')}
${E(T.radio).map(([k, v]) => `  --r-${k}: ${v}px;`).join('\n')}
${E(T.trazo).map(([k, v]) => `  --z-${k}: ${v}px;`).join('\n')}
${E(T.sombra).map(([k, v]) => `  --s-${k}: 0 ${v}px 0;`).join('\n')}
${E(T.toque).map(([k, v]) => `  --d-${k}: ${v}px;`).join('\n')}
${E(T.tiempo).map(([k, v]) => `  --m-${k}: ${v.ms}ms cubic-bezier(${v.curva.join(', ')});`).join('\n')}
}
@media (prefers-color-scheme: dark) { :root:not([data-tema=claro]) { --tema: dark; } }
:root[data-tema=oscuro] { --tema: dark; }
`);

writeFileSync(new URL('tokens.js', dir), `// ${aviso}\nconst TOKENS = ${JSON.stringify(T, null, 2)};\n`);

const hex = (h) => '0x' + h.slice(1), peso = { 400: 'regular', 500: 'medium', 600: 'semibold', 700: 'bold', 800: 'heavy' };
writeFileSync(new URL('MedusabeTheme.swift', dir), `// ${aviso}
import SwiftUI
import UIKit

private extension UIColor {
    convenience init(hex: UInt32) {
        self.init(red: CGFloat((hex >> 16) & 0xFF) / 255, green: CGFloat((hex >> 8) & 0xFF) / 255, blue: CGFloat(hex & 0xFF) / 255, alpha: 1)
    }
}

private func par(_ claro: UInt32, _ oscuro: UInt32) -> Color {
    Color(uiColor: UIColor { $0.userInterfaceStyle == .dark ? UIColor(hex: oscuro) : UIColor(hex: claro) })
}

/// La carpeta usa siempre los valores oscuros: ponerle .environment(\\.colorScheme, .dark).
/// Las hojas de adentro vuelven al tema del sistema.
enum Medusabe {
    enum Paleta {
${E(T.color).map(([k, v]) => `        /// ${v.uso}\n        static let ${k} = par(${hex(v.claro)}, ${hex(v.oscuro)})`).join('\n')}
    }

    /// Escalan con Dynamic Type. Las fuentes van en el bundle y en UIAppFonts.
    enum Texto {
${E(T.texto).map(([k, v]) => `        /// ${v.uso}\n        static let ${k} = Font.custom("${v.familia ?? v.fuente}", size: ${v.tam}, relativeTo: .${v.ios}).weight(.${peso[v.peso]})`).join('\n')}
    }

    enum Espacio {
${E(T.espacio).map(([k, v]) => `        static let ${k}: CGFloat = ${v}`).join('\n')}
    }

    enum Radio {
${E(T.radio).map(([k, v]) => `        static let ${k}: CGFloat = ${v}`).join('\n')}
    }

    enum Trazo {
${E(T.trazo).map(([k, v]) => `        static let ${k}: CGFloat = ${v}`).join('\n')}
    }

    /// Sombra dura, sin desenfoque: solo se corre hacia abajo.
    enum Sombra {
${E(T.sombra).map(([k, v]) => `        static let ${k}: CGFloat = ${v}`).join('\n')}
    }

    enum Toque {
${E(T.toque).map(([k, v]) => `        static let ${k}: CGFloat = ${v}`).join('\n')}
    }

    enum Movimiento {
${E(T.tiempo).map(([k, v]) => `        /// ${v.uso}\n        static let ${k} = Animation.timingCurve(${v.curva.join(', ')}, duration: ${v.ms / 1000})`).join('\n')}
    }
}
`);
console.log(`${pares} pares de contraste OK · tokens.css · tokens.js · MedusabeTheme.swift`);
