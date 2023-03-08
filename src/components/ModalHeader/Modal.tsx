import styles from "./modal.module.scss";
import Link from "next/link";
// import ShowModal from '../../hooks/modal';
// import { useState } from 'react';
type ModalHeaderProps = {
    onClose?: () => void;
    id?: string;
};

const ModalHeader = ({ id = "modal", onClose }: ModalHeaderProps) => {
    const handleOutClick = (e) => {
        if (e.target.id === id) onClose();
    };
    return (
        <div id={id} className={styles.modal} onClick={handleOutClick}>
            <div className={styles.content}>
                <div className={styles.headerModal}>
                    <Link href="/">
                        <a>
                            <img src="logo-cash-plin.png" alt="" />
                        </a>
                    </Link>
                    <div className={styles.closeModal} onClick={onClose}>
                        <img src="close-purple.svg" alt="" />
                    </div>
                </div>
                {/* <Link href="/emprestimo ">
          <div className={styles.linkModal}>
            <img src="loan-icon.svg" alt="" />

            <a>Emprestimo consignado</a>
          </div>
        </Link> */}
                <Link href="/">
                    <div className={styles.linkModal}>
                        <img src="iconHome.png" alt="" />

                        <a>Home</a>
                    </div>
                </Link>
                <Link href="/sobre">
                    <div className={styles.linkModal}>
                        <img src="iconSobre.png" alt="" />

                        <a>Sobre nós</a>
                    </div>
                </Link>
                <Link href="/#simule">
                    <div className={styles.linkModal}>
                        <img src="iconDollar.png" alt="" />

                        <a>Simular</a>
                    </div>
                </Link>
            </div>
        </div>
    );
};
export default ModalHeader;
