import React, { Dispatch, SetStateAction, useCallback, useState } from "react";
import Style from "./FiltroSimuladores.module.scss";
import Modal from "react-modal";
import ModalAdd from "../ModalAdd";
import { OrganizationProps } from "@/services/requests/organization";

type Props = {
    setOrganizations?: Dispatch<SetStateAction<OrganizationProps[]>>;
};

export default function TituloUsuario({ setOrganizations }: Props) {
    const [modalIsOpen, setModalIsOpen] = useState<boolean>(false);

    /* Função para abrir e fechar modal */
    const openModal = useCallback(() => {
        setModalIsOpen((prev) => !prev);
    }, []);

    return (
        <div className={Style.container}>
            <div className={Style.container_input}>
                <input type="text" />
                <button>
                    <img src="/lupa.svg" alt="" />
                </button>
            </div>

            <div className={Style.titulo}>
                <h2>Tabela de Simuladores</h2>
            </div>
            <div className={Style.filter}>
                <div className={Style.filter_input}>
                    <label htmlFor="">Filtrar por:</label>
                    <select>
                        <option>Empréstimo consignado 1</option>
                        <option>Empréstimo consignado 2</option>
                        <option>Empréstimo consignado 3</option>
                    </select>
                </div>
                <div className={Style.btnAdicionar}>
                    <button onClick={openModal}>
                        {/* <img src="../addOrg.svg" alt="" />  */}
                        Adicionar Simulador
                    </button>
                </div>
                <Modal
                    overlayClassName={Style.ModalOverlay}
                    className={Style.modalContent}
                    isOpen={modalIsOpen}
                    ariaHideApp={false}
                    onRequestClose={() => {
                        openModal();
                    }}
                >
                    <ModalAdd
                        event={openModal}
                        setOrganizations={setOrganizations}
                    />
                </Modal>
            </div>
        </div>
    );
}
