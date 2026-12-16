interface InputProps {
    name: string
    label: string
    type?: 'text' | 'email' | 'password' | 'number' | 'date'
    placeholder?: string
    value: string
    onChange: (value: string) => void
    required?: boolean
    disabled?: boolean
}
export default function Input({
    name,
    label,
    type = 'text',
    placeholder,
    value,
    onChange,
    required = false,
    disabled = false, 
}: InputProps) {
    return (
        <div className="flex flex-col gap-2">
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
            placeholder={placeholder}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            required={required}
            disabled={disabled}
            className="w-full rounded-lg border border-slade-300 bg-white px-4 py-2 text-slade-900 focus:outline-none fucus:ring-2 focus:ring-blue-500 disabled:opacity-50"
            />
        </div>
    )
}