import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import './EinsteinMascota.css'

type Pose =
  | 'normal'
  | 'izquierda'
  | 'derecha'
  | 'pensando'
  | 'privado'
  | 'celebrando'

export default function EinsteinMascota() {
  const [pose, setPose] = useState<Pose>('normal')
  const { pathname } = useLocation()

  useEffect(() => {
    let mirada: Pose = 'normal'
    let navegando = true
    let celebrando = false
    let temporizador: number | undefined

    function actualizar(
      elemento: EventTarget | null = document.activeElement
    ) {
      if (
        elemento instanceof HTMLInputElement &&
        (elemento.type === 'password' ||
          elemento.dataset.privado === 'true')
      ) {
        setPose('privado')
      } else if (celebrando) {
        setPose('celebrando')
      } else if (
        navegando ||
        elemento instanceof HTMLInputElement ||
        elemento instanceof HTMLTextAreaElement ||
        elemento instanceof HTMLSelectElement
      ) {
        setPose('pensando')
      } else {
        setPose(mirada)
      }
    }

    function mover(evento: PointerEvent) {
      const centro = window.innerWidth - 99

      mirada =
        evento.clientX < centro - 30
          ? 'izquierda'
          : evento.clientX > centro + 30
            ? 'derecha'
            : 'normal'

      actualizar()
    }

    function enfocar(evento: FocusEvent) {
      actualizar(evento.target)
    }

    function desenfocar(evento: FocusEvent) {
      actualizar(evento.relatedTarget)
    }

    function celebrar() {
      celebrando = true
      actualizar()

      window.clearTimeout(temporizador)

      temporizador = window.setTimeout(() => {
        celebrando = false
        actualizar()
      }, 2000)
    }

    const inicio = window.setTimeout(() => actualizar(), 0)

    const finNavegacion = window.setTimeout(() => {
      navegando = false
      actualizar()
    }, 1000)

    window.addEventListener('pointermove', mover)
    document.addEventListener('focusin', enfocar)
    document.addEventListener('focusout', desenfocar)
    window.addEventListener('educampus:celebrar', celebrar)

    return () => {
      window.removeEventListener('pointermove', mover)
      document.removeEventListener('focusin', enfocar)
      document.removeEventListener('focusout', desenfocar)
      window.removeEventListener('educampus:celebrar', celebrar)

      window.clearTimeout(inicio)
      window.clearTimeout(finNavegacion)
      window.clearTimeout(temporizador)
    }
  }, [pathname])

  return (
    <div
      className={`einstein einstein--${pose}`}
      aria-hidden="true"
    />
  )
}