import { useModal } from "@/hooks/useModal";
import { useRef } from "react";
import Style from "./styles.module.scss";
import Modal from "react-modal";

Modal.setAppElement("body");

interface IModalProps {
    props?: object;
    children: React.ReactNode;
}

export default function ModalComponent({ props, children }: IModalProps) {
    const modalRef = useRef<HTMLDivElement>();
    const { isOpen, setIsOpen } = useModal();

    return (
        <Modal
            onRequestClose={() => {
                setIsOpen();
            }}
            isOpen={isOpen}
            overlayClassName={Style.ModalOverlay}
            className={Style.modalContent}
        >
            <div ref={modalRef} className={Style.contentModal}>
                <div className={Style.row}>
                    <button onClick={setIsOpen}>
                        <img src="../closeModalBlack.svg" alt="" width={15} />
                    </button>
                </div>
                {children}
            </div>
        </Modal>
    );
}
