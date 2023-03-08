import React, { Dispatch, SetStateAction } from "react";
import { parseCookies } from "nookies";
import { toast } from "react-toastify";
import Style from "./styles.module.scss";

import api from "@/services/api";
import { OrganizationProps } from "@/services/requests/organization";

type ModalEditProps = {
  cardId: string
  closeModal: () => void
  setOrganizations: Dispatch<SetStateAction<OrganizationProps[]>>
}

export default function ModalDelete({ cardId, closeModal, setOrganizations }: ModalEditProps) {
  function submit(e) {
    const { "@cashplin:auth": cookies } = parseCookies();
    const { token } = JSON.parse(cookies);
    e.preventDefault();

    const toastId = toast.loading("Enviando", {
      draggablePercent: 60,
    });

    api
      .delete(`/retirement-organizations/${cardId}`, {
        headers: {
          Authorization: `Bearer: ${token}`,
        },
      })
      .then((response: any) => {
        if (response?.status !== 204) {
          const { message } = response?.data;

          toast.update(toastId, {
            render: message,
            type: "error",
            isLoading: false,
            autoClose: 5000,
          });

          return;
        }
        toast.update(toastId, {
          render: "Dados deletados com sucesso",
          type: "success",
          isLoading: false,
          autoClose: 5000,
        });

        setOrganizations(organizations => {
          return organizations.filter(o => !(o.id === cardId))
        })

        closeModal()
      })
      .catch((err) => {
        const { data } = err;
        return data;
      });
  }

  return (
    <div className={Style.contentModalDelete}>
      <img src="../warning.svg" alt="" width={100} />
      <div className={Style.Title}>
        <h3>Você tem certeza que deseja apagar esse card?</h3>
      </div>
      <span>Você não será capaz de reverter isso!</span>
      <div className={Style.row}>
        <button className={Style.btnDelete} onClick={(e) => submit(e)}>
          Deletar
        </button>
        <button onClick={closeModal} className={Style.btnCancel}>
          Cancelar
        </button>
      </div>
    </div>
  );
}
