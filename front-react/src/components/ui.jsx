import { useEffect } from 'react'
import { CircleCheck, X } from 'lucide-react'

import { STATUS } from '../data'

const STATUS_CLASS = {
  [STATUS.CANCELLED]: 'cancelled',
  [STATUS.DONE]: 'completed',
  [STATUS.IN_PROGRESS]: 'in-progress'
}

export function StatusBadge({ status }) {
  return <span className={`status ${STATUS_CLASS[status] || ''}`}>{status}</span>
}

export function Toast({ message, visible }) {
  return (
    <div className={`toast ${visible ? 'show' : ''}`} role="status" aria-live="polite">
      <CircleCheck className="icon icon-sm" />
      <span>{message}</span>
    </div>
  )
}

export function Modal({ title, text, confirmLabel = 'Confirmar', onConfirm, onClose }) {
  useEffect(() => {
    function handleKey(event) {
      if (event.key === 'Escape') onClose?.()
    }

    document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [onClose])

  return (
    <div
      className="modal-backdrop open"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modalTitle"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose?.()
      }}
    >
      <div className="modal">
        <div className="modal-head">
          <h2 id="modalTitle">{title}</h2>
          <button type="button" className="modal-close" aria-label="Fechar" onClick={onClose}>
            <X className="icon icon-sm" />
          </button>
        </div>

        <p>{text}</p>

        <div className="modal-actions">
          <button type="button" className="button button-light" onClick={onClose}>
            Voltar
          </button>
          <button type="button" className="button button-dark" onClick={onConfirm}>
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  )
}

