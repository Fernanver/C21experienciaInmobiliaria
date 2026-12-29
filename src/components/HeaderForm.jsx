import '../Styles/HeaderForm.css'

// El logo va dentro de la carpeta public
const LOGO = '/logo.png'

export default function HeaderForm() {
  return (
    <nav className="header-form">
      <div className="header-form__contenido">
        <img className="header-form__logo" src={LOGO} alt="C21" />
        <a className="header-form__boton" href="#formulario">
          Quiero ser Asesor
        </a>
      </div>
    </nav>
  )
}
