import { useState } from 'react'
import Banner from '../components/BannerForms.jsx'
import FormField from '../components/FormField.jsx'
import HeaderForm from '../components/HeaderForm.jsx'
import '../Styles/Formulario.css'

const INICIAL = { nombre: '', telefono: '', correo: '', experiencia: '', mensaje: '' }
const OBLIGATORIOS = ['nombre', 'telefono', 'correo', 'experiencia']

function validar(campo, valor) {
  const v = valor.trim()
  if (OBLIGATORIOS.includes(campo) && !v) return 'Este campo es obligatorio'
  if (campo === 'nombre' && v.length < 3) return 'Escribe tu nombre completo'
  if (campo === 'telefono' && !/^9\d{8}$/.test(v)) return 'Son 9 dígitos y empieza con 9'
  if (campo === 'correo' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return 'Revisa tu correo'
  return ''
}

export default function Formulario() {
  const [datos, setDatos] = useState(INICIAL)
  const [tocados, setTocados] = useState({})
  const [estado, setEstado] = useState('editando') // editando | enviando | enviado

  const validos = OBLIGATORIOS.filter((c) => !validar(c, datos[c])).length
  const progreso = Math.round((validos / OBLIGATORIOS.length) * 100)

  function onChange(e) {
    const { name } = e.target
    let { value } = e.target
    if (name === 'telefono') value = value.replace(/\D/g, '').slice(0, 9)
    setDatos((d) => ({ ...d, [name]: value }))
  }

  function onBlur(e) {
    const { name } = e.target
    setTocados((t) => ({ ...t, [name]: true }))
  }

  function onSubmit(e) {
    e.preventDefault()
    if (validos < OBLIGATORIOS.length) {
      setTocados(Object.fromEntries(OBLIGATORIOS.map((c) => [c, true])))
      const primero = OBLIGATORIOS.find((c) => validar(c, datos[c]))
      document.getElementById(primero)?.focus()
      return
    }
    setEstado('enviando')
    // Envío simulado: aquí irá la llamada a tu backend o servicio.
    setTimeout(() => setEstado('enviado'), 1200)
  }

  function reiniciar() {
    setDatos(INICIAL)
    setTocados({})
    setEstado('editando')
  }

  const campo = (name) => ({
    name,
    value: datos[name],
    error: tocados[name] ? validar(name, datos[name]) : '',
    ok: Boolean(datos[name]) && !validar(name, datos[name]),
    onChange,
    onBlur,
  })

  return (
    <>
      <HeaderForm />

      <main className="pagina">
        <Banner />

        <div className="cuerpo">
          <section className="intro">
            <h2>¿Por qué trabajar con nosotros?</h2>
            <ul>
              <li>Capacitación constante</li>
              <li>Horarios flexibles</li>
              <li>Comisiones por cada venta</li>
            </ul>
          </section>

          <section className="tarjeta" id="formulario">
            {estado === 'enviado' ? (
              <div className="exito" role="status">
                <div className="circulo">✓</div>
                <h2>¡Listo, {datos.nombre.trim().split(' ')[0]}!</h2>
                <p>Esto es una prueba: tus datos todavía no se envían a ningún lado.</p>
                <button type="button" onClick={reiniciar}>Llenar otro</button>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate>
                <header>
                  <h2>Postula aquí</h2>
                  <span>{progreso}%</span>
                </header>
                <div className="barra" role="progressbar" aria-label="Avance" aria-valuenow={progreso} aria-valuemin="0" aria-valuemax="100">
                  <div style={{ width: `${progreso}%` }} />
                </div>

                <FormField label="Nombre completo" autoComplete="name" {...campo('nombre')} />
                <FormField label="Celular" type="tel" inputMode="numeric" autoComplete="tel" {...campo('telefono')} />
                <FormField label="Correo" type="email" autoComplete="email" {...campo('correo')} />
                <FormField label="Experiencia en ventas" as="select" {...campo('experiencia')}>
                  <option value="" disabled hidden></option>
                  <option>Sin experiencia</option>
                  <option>Menos de 1 año</option>
                  <option>De 1 a 3 años</option>
                  <option>Más de 3 años</option>
                </FormField>
                <FormField label="¿Por qué quieres unirte? (opcional)" as="textarea" rows="3" maxLength="300" {...campo('mensaje')} />

                <button type="submit" disabled={estado === 'enviando'}>
                  {estado === 'enviando' ? <span className="spinner" aria-label="Enviando" /> : 'Quiero ser asesor'}
                </button>
              </form>
            )}
          </section>
        </div>
      </main>
    </>
  )
}