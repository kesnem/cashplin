import styles from "./modalsucess.module.scss";

interface ModalSucessProps {
    onClose?: () => void;
    id?: string;
    comeBack?: () => void;
}

const ModalSucess = ({ id = "modal", onClose, comeBack }: ModalSucessProps) => {
    const handleOutClick = (e) => {
        if (e.target.id === id) onClose();
    };
    return (
        <div id={id} className={styles.container} onClick={handleOutClick}>
            <div className={styles.modal}>
                <div onClick={comeBack} className={styles.btnClose}>
                    <img src="closedModal.svg" alt="" onClick={onClose} />
                </div>
                <div className={styles.imgSucess}>
                    <img src="modalSucessImg.svg" alt="" />
                </div>
                <div className={styles.contentFooter}>
                    <h2>Prontinho!</h2>
                    <p>
                        Sua simulação foi enviada com sucesso! <br />
                        Entraremos em contato com você em breve.
                    </p>
                    <button
                        onClick={() => {
                            window.open(
                                `https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER}?text=Olá,%20boa%20tarde.%20Tudo%20bem?`,
                                "_blank"
                            );
                        }}
                    >
                        Saiba mais
                    </button>
                </div>
            </div>
        </div>
    );
};
export default ModalSucess;
