
import './Modal.css'

type ModalProps = {
  isOpen: boolean
  title: string
  children: React.ReactNode
  onClose: () => void
}

function Modal({ isOpen, title, children, onClose }: ModalProps) {
  if (!isOpen) return null

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-label={title}
        onClick={(event) => event.stopPropagation()}
      >
        <button className="modal__close" onClick={onClose} aria-label="Close">
          &times;
        </button>
        <h2>{title}</h2>
        <div className="modal__content">{children}</div>
      </div>
    </div>
  )
}

export default Modal
