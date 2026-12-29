import '../Styles/BannerForms.css'

// Cambia aquí los textos y la foto
const TITULO = '¡Trabaja con nosotros!'
const TEXTO =
  'Buscamos asesores con pasión por el mundo inmobiliario. Si eres una persona proactiva, con habilidades para la venta y ganas de atender bien a cada cliente, ¡te queremos en el equipo!'
const FOTO = '' // ejemplo: '/asesor.png' (archivo dentro de la carpeta public)

export default function Banner() {
  return (
    <header className="cabecera">
      <h1>{TITULO}</h1>
      <p>{TEXTO}</p>
      <div className="banner">
        {FOTO && <img src={FOTO} alt="Asesor inmobiliario" />}
        <div className="lema">
          <span>Inicia hoy como</span>
          <strong>Asesor</strong>
          <b>Inmobiliario</b>
        </div>
      </div>
    </header>
  )
}