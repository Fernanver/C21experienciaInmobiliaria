import { useState } from 'react'
import Banner from '../components/BannerForms.jsx'
import FormField from '../components/FormField.jsx'
import HeaderForm from '../components/HeaderForm.jsx'
import { supabase } from '../lib/supabaseClient.js'
import '../Styles/Formulario.css'

const INICIAL = { nombre: '', correo: '', telefono: '', fecha_nacimiento: '', mensaje: '' }
const OBLIGATORIOS = ['nombre', 'correo', 'telefono', 'fecha_nacimiento', 'mensaje']

// Fecha límite para tener 18 años cumplidos (formato AAAA-MM-DD)
const hoy = new Date()
const FECHA_MAXIMA = [
  hoy.getFullYear() - 18,
  String(hoy.getMonth() + 1).padStart(2, '0'),
  String(hoy.getDate()).padStart(2, '0'),
].join('-')

function validar(campo, valor) {
  const v = valor.trim()
  if (OBLIGATORIOS.includes(campo) && !v) return 'Este campo es obligatorio'
  if (campo === 'nombre' && v.length < 3) return 'Escribe tu nombre completo'
  if (campo === 'telefono' && !/^9\d{8}$/.test(v)) return 'Son 9 dígitos y empieza con 9'
  if (campo === 'correo' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return 'Revisa tu correo'
  if (campo === 'fecha_nacimiento' && v < '1900-01-01') return 'Revisa la fecha'
  if (campo === 'fecha_nacimiento' && v > FECHA_MAXIMA) return 'Debes ser mayor de 18 años'
  return ''
}

export default function Formulario() {
  const [datos, setDatos] = useState(INICIAL)
  const [tocados, setTocados] = useState({})
  const [estado, setEstado] = useState('editando') // editando | enviando | enviado
  const [errorEnvio, setErrorEnvio] = useState('')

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

  async function onSubmit(e) {
    e.preventDefault()
    if (validos < OBLIGATORIOS.length) {
      setTocados(Object.fromEntries(OBLIGATORIOS.map((c) => [c, true])))
      const primero = OBLIGATORIOS.find((c) => validar(c, datos[c]))
      document.getElementById(primero)?.focus()
      return
    }
    setEstado('enviando')
    setErrorEnvio('')

    const { error } = await supabase.from('postulaciones').insert({
      nombre: datos.nombre.trim(),
      telefono: datos.telefono,
      correo: datos.correo.trim(),
      fecha_nacimiento: datos.fecha_nacimiento,
      mensaje: datos.mensaje.trim(),
    })

    if (error) {
      console.error(error)
      setErrorEnvio('No se pudo enviar. Inténtalo otra vez.')
      setEstado('editando')
      return
    }

    setEstado('enviado')
  }

  function reiniciar() {
    setDatos(INICIAL)
    setTocados({})
    setErrorEnvio('')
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
                <p>Recibimos tu postulación. Pronto te contactaremos.</p>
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

                <FormField label="Nombre y apellidos" autoComplete="name" maxLength="100" {...campo('nombre')} />
                <FormField label="Correo electrónico" type="email" autoComplete="email" {...campo('correo')} />
                <FormField label="Número de contacto" type="tel" inputMode="numeric" autoComplete="tel" {...campo('telefono')} />
                <FormField label="Fecha de nacimiento" type="date" autoComplete="bday" min="1900-01-01" max={FECHA_MAXIMA} {...campo('fecha_nacimiento')} />
                <FormField label="Cuéntanos más de ti (dónde vives, etc.)" as="textarea" rows="4" maxLength="300" {...campo('mensaje')} />

                {errorEnvio && <p role="alert">{errorEnvio}</p>}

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