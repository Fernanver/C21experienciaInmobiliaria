export default function FormField({ label, name, value, error, ok, onChange, onBlur, as = 'input', children, ...props }) {
  const Control = as
  const estado = error ? 'con-error' : ok ? 'ok' : ''

  return (
    <div className={`campo ${as} ${value ? 'lleno' : ''} ${estado}`}>
      <Control
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        placeholder=" "
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${name}-error` : undefined}
        {...props}
      >
        {children}
      </Control>
      <label htmlFor={name}>{label}</label>
      {ok && as !== 'select' && <span className="check" aria-hidden="true">✓</span>}
      {error && <small id={`${name}-error`} role="alert">{error}</small>}
    </div>
  )
}