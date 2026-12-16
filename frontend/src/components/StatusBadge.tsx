type Status =
| 'alta'
| 'baja'
| 'activa'
| 'pendiente'
| 'cancelada'
| 'en curso'
| 'finalizado'

interface StatusBadgeProps {
    status: Status
}
export default function StatusBadge({
    status,
}:StatusBadgeProps ) {
    const styles: Record<Status, string> = {
        alta: 'bg-green-100 text-green-700',
        baja: 'bg-red-100 text-red-700',
        activa: 'bg-green-100 text-green-700',
        pendiente:'bg-amber-100 text-amber-700',
        cancelada: 'bg-red-100 text-red-700',
        'en curso': 'bg-blue-100 text-blue-700',
        finalizado: 'bg-green-100 text-green-700',
    }
    return (
        <span
        className={`inline-flex rounded-full px-3 py-1 text-xs font-medium capitalize ${styles[status]}`}
        >
            {status}
        </span>   
    )
}