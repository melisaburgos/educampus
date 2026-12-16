import Input from './Input'

interface SearchBarProps {
    value: string
    onChange: (value: string) => void
    placeholder?: string
}
export default function SearchBar({
value,
onChange,
placeholder = 'Buscar...',
}: SearchBarProps) {
    return (
        <div className="w-full max-w-md">
            <Input
            name="busqueda"
            label="Buscar"
            type="text"
            placeholder={placeholder}
            value={value}
            onChange={onChange}
            />
        </div>
    )
}