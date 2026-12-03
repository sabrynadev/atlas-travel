import { useEffect, useRef, type ReactNode } from 'react'
import { X } from 'lucide-react'

export function Overlay({ children, titleId, onClose, className = '' } : {
  children: ReactNode; titleId: string; onClose: () => void; className?: string
}) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    const previous = document.activeElement instanceof HTMLElement ? document.activeElement : null
    dialog.showModal()
    return () => {
      dialog.close()
      previous?.focus({ preventScroll: true })
    }
  }, [])

  return <dialog ref={ref} className={'overlay ' + className} aria-labelledby={titleId} data-lenis-prevent
    onCancel={(event) => { event.preventDefault(); onClose() }}
    onClick={(event) => { if (event.target === event.currentTarget) onClose() }}>
    <div className="overlay-panel">
      <button className="icon-button overlay-close" type="button" aria-label="Fechar" onClick={onClose} autoFocus><X size={20} /></button>
      {children}
    </div>
  </dialog>
}
