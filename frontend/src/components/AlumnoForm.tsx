import { useState } from 'react'
import type { SubmitEvent } from 'react'
import type { Alumno } from '../types/Alumno'
import Input from './Input'
import Button from './Button'

interface AlumnoFormProps {
    alumno?: Alumno
    onSave: (alumno: Omit<Alumno, 'id'>) => Promise<void>
    onCancel: () => void
}

export default function AlumnoForm({
    alumno,
    onSave,
    onCancel,
}: AlumnoFormProps) {
    const [nombre, setNombre] = useState(alumno?.nombre ?? '')
    const [apellidos, setApellidos] = useState(alumno?.apellidos ?? '')
    const [email, setEmail] = useState(alumno?.email ?? '')
    const [estudios, setEstudios] = useState(alumno?.estudios ?? '')
    const [estado, setEstado] = useState<Alumno['estado']>(alumno?.estado ?? 'alta')
    const [error, setError] = useState('')
    const [guardando, setGuardando] = useState(false)

  const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
  event.preventDefault()

  if (guardando) return

  if (!nombre.trim() || !apellidos.trim() || !email.trim() || !estudios.trim()) {
    setError('Debes completar todos los campos obligatorios.')
    return
  }

  if (email.trim().length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    setError('Introduce un correo electrónico válido.')
    return
  }

  setError('')
  setGuardando(true)

  try {
    await onSave({
      nombre: nombre.trim(),
      apellidos: apellidos.trim(),
      email: email.trim().toLowerCase(),
      estudios: estudios.trim(),
      estado,
    })
  } catch (error) {
    setError(error instanceof Error ? error.message : 'Error al registrar alumno.')
  } finally {
    setGuardando(false)
  }
}

    return (
        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
    {error && (
        <p role="alert" className="text-sm text-red-600">
            {error}
        </p>
    )}
            <Input
            name="nombre"
            label="Nombre"
            value={nombre}
            onChange={setNombre}
            required
            />
            <Input
            name="apellidos"
            label="Apellidos"
            value={apellidos}
            onChange={setApellidos}
            required
            />
            <Input
            name="email"
            label="Correo electrónico"
            type="email"
            value={email}
            onChange={setEmail}
            required
            />
            {alumno?.cuenta_vinculada && (
                <p className="text-xs text-slate-500">
                    Cambiar este correo de contacto no modifica el correo de inicio de sesión.
                </p>
            )}
            <Input
            name="estudios"
            label="Estudios"
            value={estudios}
            onChange={setEstudios}
            required
            />
            <div>
                <label htmlFor="estado" className="block text-sm font-medium mb-2">
                    Estado
                </label>

                <select
                id="estado"
                value={estado}
                onChange={(e) => setEstado(e.target.value as Alumno['estado'])}
                className="w-full rounded-lg border border-slate-300 p-2"
                >
                    <option value="alta">Alta</option>
                    <option value="baja">Baja</option>
                </select>
            </div>

            <div className="flex justify-end gap-3">
                <Button variant="secondary" onClick={onCancel}>
                    Cancelar
                </Button>
                <Button type="submit" disabled={guardando}>
  {guardando ? 'Guardando...' : 'Guardar alumno'}
</Button>
            </div>
        </form>
    )
}