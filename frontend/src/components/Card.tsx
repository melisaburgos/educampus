import type {ReactNode} from 'react'

interface CardProps {
    title: string
    children: ReactNode
    description?: string
}

export default function Card({
    title,
    children,
    description,
}: CardProps) {
    return (
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-sm font-medium text-slate-600">
                {title}
            </h2>
            
            <div className="mt-3 text-slate-900">
                {children}
            </div>

            {description && (
                <p className="mt-2 text-sm text-slate-500">
                    {description}
                </p>
            )}
        </div>
    )
}