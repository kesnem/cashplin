import {
    listAllOrganizations,
    OrganizationProps,
} from "@/services/requests/organization";
import { parseCookies } from "nookies";
import { useCallback, useEffect, useState } from "react";
import Modal from "react-modal";
import Style from "./styles.module.scss";
import ModalDelete from "@/components/Dashboard/ModalDelete";
import ModalEdit from "@/components/Dashboard/ModalEdit";

type Props = {
    onUpdate?(): void;
    org: OrganizationProps;
    onOpenModalDelete?(id: string): void;
    onOpenModal?(id: string): void;
};

export default function Organization({
    onUpdate,
    org,
    onOpenModal,
    onOpenModalDelete,
}: Props) {
    return (
        <div className={Style.organization}>
            <button
                className={Style.buttonEdit}
                onClick={() => onOpenModal(org.id)}
            >
                <img src="../button_edit.svg" width={40} alt="" />
            </button>
            <div className={Style.row}>
                <h3 className={Style.name}>{org.name}</h3>
            </div>
            <div className={Style.row}>
                <span className={Style.organizationName}>
                    {org.category.name}
                </span>
            </div>
            <div className={Style.row}>
                <h3>Juros atual:</h3>
                <span>{`${org.interestPerMonth}%`} </span>
            </div>
            <div className={Style.row}>
                <h3>Parcelas: </h3>
                <span>{org.termInMonths}</span>
            </div>

            <div className={Style.row}>
                <h3>Coeficiente: </h3>
                <span>{org.coefficient}</span>
            </div>

            <div className={Style.rowBtn}>
                <button onClick={() => onOpenModalDelete(org.id)}>
                    <img src="../delete.svg" width={40} alt="" />
                </button>
            </div>
        </div>
    );
}
