import './Input.css'

type InputProps = {
  placeholder?: string
  value: string
  onChange: (value: string) => void
  type?: 'text' | 'search' | 'email' | 'password'
}

function Input({
  placeholder,
  value,
  onChange,
  type = 'text',
}: InputProps) {
  return (
    <input
      className="input"
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={(event) => onChange(event.target.value)}
    />
  )
}

export default Input