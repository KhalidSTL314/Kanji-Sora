import './Input.css'

type InputProps = {
  placeholder?: string
  label?: string
  value: string
  onChange: (value: string) => void
  type?: 'text' | 'search' | 'email' | 'password'
}

function Input({
  placeholder,
  label,
  value,
  onChange,
  type = 'text',
}: InputProps) {
  return (
    <input
      className="input"
      type={type}
      aria-label={label}
      placeholder={placeholder}
      value={value}
      onChange={(event) => onChange(event.target.value)}
    />
  )
}

export default Input