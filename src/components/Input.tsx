import type { ChangeEvent } from 'react'

interface InputProps {
  label: string
  name: string
  type?: string
  value: string | number
  placeholder?: string
  required?: boolean
  onChange: (event: ChangeEvent<HTMLInputElement>) => void
}

export function Input({
  label,
  name,
  type = 'text',
  value,
  placeholder,
  required = false,
  onChange,
}: InputProps) {
  return (
    <div className="flex flex-col gap-1">
      <label
        htmlFor={name}
        className="text-sm font-medium text-slate-700"
      >
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        placeholder={placeholder}
        required={required}
        onChange={onChange}
        className="rounded-md border border-slate-300 px-3 py-2 text-sm shadow-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
      />
    </div>
  )
}
