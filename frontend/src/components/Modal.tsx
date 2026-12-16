import { useEffect, useRef } from 'react'
import type { ReactNode } from 'react'
import Button  from './Button'

interface ModalProps {
    isOpen: boolean
    title: string
    children: ReactNode
    onClose: () => void
}
export default function Modal ({
    isOpen,
    title,
    children,
    onClose,
}: ModalProps) {
    const dialogRef = useRef<HTMLDialogElement>(null)

    useEffect(() => {
        const dialog = dialogRef.current

        if (isOpen && dialog && !dialog.open) {
            dialog.showModal()
        } else if (!isOpen && dialog?.open) {
            dialog.close()
        }
}, [isOpen])

return (
    <dialog
    ref={dialogRef}
    onCancel={(event) => {
        event.preventDefault()
        onClose()
    }}
    aria-label={title}
    className= "m-auto w-full max-w-lg rounded-xl bg-white p-6 shadow-xl backdrop:bg-black/50"
>
    <div className="mb-4 flex itmes-center justify-between border-b pb-3">
        <h2 className="text-xl font-bold text-slate-800">
            {title}
        </h2>

        <Button variant="secondary" onClick={onClose}>
         Cerrar
        </Button>
    </div>

    <div className="text-slade-900">
        {children}
    </div>
</dialog>
)

}