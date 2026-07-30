import type { PropsWithChildren } from 'react'
import { createPortal } from 'react-dom'

type ModalProps = {
  isOpen: boolean
  onClose: () => void
}

const portalNode = document.getElementById('portal')

export function Modal({ isOpen, onClose, children }: PropsWithChildren<ModalProps>) {
  if (!isOpen || !portalNode) return null
  return (
    createPortal(<>
        <div className="modal">
          <div className="modal-content">
            <div>Ошибка:</div>
            <span>{children}</span>
            <button className="button" onClick={() => onClose()}>Закрыть</button>
          </div>
        </div>
        <div className="overlay"></div>
      </>, portalNode,
    )
  )
}






