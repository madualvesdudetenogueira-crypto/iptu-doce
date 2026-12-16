
import { X } from 'lucide-react'

export default function Modal({ title, onClose, children }) {
  return (
    <div className="modal-backdrop" onMouseDown={onClose}>
      <section
        className="modal"
        onMouseDown={e => e.stopPropagation()}
      >
        <div className="modal-head">
          <div>
            <span className="eyebrow">IPTU DOCE · CADASTRO</span>
            <h2>{title}</h2>
          </div>

          <button
            type="button"
            className="close-button"
            onClick={onClose}
          >
            <X size={19} />
          </button>
        </div>

        {children}
      </section>
    </div>
  )
}
