// Generado por design/build.mjs desde tokens.json. No editar a mano.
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

/// La carpeta usa siempre los valores oscuros: ponerle .environment(\.colorScheme, .dark).
/// Las hojas de adentro vuelven al tema del sistema.
enum Medusabe {
    enum Paleta {
        /// Lo que te toca hacer ahora
        static let accion = par(0xFFF04A, 0xFFF04A)
        /// El tutor y lo que ya ganaste
        static let tutor = par(0x9A94FF, 0x9A94FF)
        /// La carpeta, y el texto sobre amarillo o lavanda
        static let negro = par(0x0C0B10, 0x0C0B10)
        /// Donde leés y escribís
        static let hoja = par(0xFFFFFF, 0x1E1D25)
        /// Rellenos y cuadrícula
        static let suave = par(0xEBE9F1, 0x302E39)
        /// Texto, trazo y lápiz
        static let tinta = par(0x0C0B10, 0xF7F5FF)
        /// Fechas, ayudas y notas
        static let tinta2 = par(0x56535F, 0xB9B5C9)
    }

    /// Escalan con Dynamic Type. Las fuentes van en el bundle y en UIAppFonts.
    enum Texto {
        /// Bienvenida
        static let portada = Font.custom("Gabarito", size: 82, relativeTo: .largeTitle).weight(.heavy)
        /// Título de pantalla
        static let titulo = Font.custom("Gabarito", size: 40, relativeTo: .title).weight(.bold)
        /// La pregunta del tutor, tarjetas y diálogos
        static let seccion = Font.custom("Gabarito", size: 24, relativeTo: .title2).weight(.bold)
        /// Consigna y texto
        static let cuerpo = Font.custom("Gabarito", size: 18, relativeTo: .body).weight(.regular)
        /// Botones y etiquetas
        static let control = Font.custom("Gabarito", size: 18, relativeTo: .headline).weight(.semibold)
        /// Fechas, ayudas y citas
        static let nota = Font.custom("Gabarito", size: 16, relativeTo: .subheadline).weight(.regular)
        /// Fórmulas y lo que se escribe en la hoja
        static let mano = Font.custom("Kalam", size: 34, relativeTo: .title).weight(.regular)
        /// Lo pegado con cinta y lo marcado con círculo
        static let cinta = Font.custom("Kalam", size: 22, relativeTo: .title3).weight(.bold)
    }

    enum Espacio {
        static let xs: CGFloat = 4
        static let s: CGFloat = 8
        static let m: CGFloat = 16
        static let l: CGFloat = 24
        static let xl: CGFloat = 40
        static let xxl: CGFloat = 72
    }

    enum Radio {
        static let interior: CGFloat = 10
        static let control: CGFloat = 15
        static let tarjeta: CGFloat = 20
        static let hoja: CGFloat = 30
    }

    enum Trazo {
        static let fino: CGFloat = 2
        static let normal: CGFloat = 2.5
    }

    /// Sombra dura, sin desenfoque: solo se corre hacia abajo.
    enum Sombra {
        static let alta: CGFloat = 4
        static let apretada: CGFloat = 1
    }

    enum Toque {
        static let minimo: CGFloat = 44
        static let control: CGFloat = 54
        static let grande: CGFloat = 64
    }

    enum Movimiento {
        /// El botón baja a su base
        static let tocar = Animation.timingCurve(0.23, 1, 0.32, 1, duration: 0.14)
        /// Entra la pregunta que sigue
        static let pasar = Animation.timingCurve(0.23, 1, 0.32, 1, duration: 0.24)
        /// Entra un aviso o la medusa cambia
        static let aparecer = Animation.timingCurve(0.23, 1, 0.32, 1, duration: 0.26)
        /// Solo al subir de nivel
        static let festejar = Animation.timingCurve(0.23, 1, 0.32, 1, duration: 0.9)
        /// La medusa en calma
        static let flotar = Animation.timingCurve(0.45, 0, 0.55, 1, duration: 6)
    }
}
