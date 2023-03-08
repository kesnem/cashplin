import Sidebar from "@/components/Dashboard/Sidebar";
import FiltroSimuladores from "@/components/Dashboard/FiltroSimuladores";
import DashboardHeader from "@/components/Dashboard/Header";
import Organizations from "@/components/Dashboard/Organizations";
import { useAuth } from "@/hooks/useAuthContext";
import { useCallback, useEffect, useState } from "react";
import { withSSRAuth } from "@/hocs/withAuth";
import { SEOAdmin } from "@/components/SEOAdmin";
import {
  listAllOrganizations,
  OrganizationProps,
} from "@/services/requests/organization";
import { parseCookies } from "nookies";
import ModalEdit from "@/components/Dashboard/ModalEdit";
import ModalDelete from "@/components/Dashboard/ModalDelete";
import Modal from "react-modal";
import Style from "@/components/Dashboard/Organizations/styles.module.scss";

export default function Simuladores() {
  const [orgData, setOrgData] = useState<OrganizationProps[]>([]);
  const [modalIsOpen, setModalIsOpen] = useState<boolean>(false);
  const [deleteModalIsOpen, setDeleteModalIsOpen] = useState<boolean>(false);
  const [idDelete, setIdDelete] = useState<string>("");
  const [dataEdit, setDataEdit] = useState<OrganizationProps>();

  const { userData } = useAuth();

  useEffect(() => {
    const { "@cashplin:auth": cookies } = parseCookies();

    if (cookies) {
      listAllOrganizations(cookies).then((data) => {
        setOrgData(data);
      });
    }
  }, []);

  /* Função para abrir e fechar modal */
  function openModal(id: string) {
    const organizationToEdit = orgData.find((o) => o.id === id);
    setDataEdit(organizationToEdit);
    setModalIsOpen(!modalIsOpen);
  }

  const closedOpenModal = useCallback(
    () => setModalIsOpen(!modalIsOpen),
    [modalIsOpen]
  );

  const openModalDelete = useCallback((id: string) => {
    setIdDelete(id);
    setDeleteModalIsOpen(!deleteModalIsOpen);
  }, []);

  const closedModalDelete = useCallback(
    () => setDeleteModalIsOpen(!deleteModalIsOpen),
    [deleteModalIsOpen]
  );

  useEffect(() => {
    if (userData?.role == "editor") {
      window.location.href = "/dashboard";
    }
  }, [userData]);

  return (
    <div>
      <SEOAdmin title="Simuladores" />
      <Sidebar />
      <DashboardHeader />
      <FiltroSimuladores setOrganizations={setOrgData} />

      <div className={Style.container}>
        {orgData?.map((el) => {
          return (
            <Organizations
              key={el.id}
              org={el}
              onOpenModal={(e: string) => openModal(e)}
              onOpenModalDelete={(e: string) => openModalDelete(e)}
            />
          );
        })}
      </div>
      <Modal
        overlayClassName={Style.ModalOverlay}
        className={Style.modalContent}
        isOpen={deleteModalIsOpen}
        ariaHideApp={false}
        onRequestClose={closedModalDelete}
      >
        <ModalDelete
          cardId={idDelete}
          closeModal={closedModalDelete}
          setOrganizations={setOrgData}
        />
      </Modal>
      <Modal
        overlayClassName={Style.ModalOverlay}
        className={Style.modalContent}
        isOpen={modalIsOpen}
        appElement={global.document?.getElementById("app")}
        ariaHideApp={false}
        onRequestClose={closedOpenModal}
      >
        <ModalEdit
          cardId={dataEdit?.id}
          event={closedOpenModal}
          name={dataEdit?.name}
          coefficient={dataEdit?.coefficient}
          interestPerMonth={dataEdit?.interestPerMonth}
          termInMonths={dataEdit?.termInMonths}
          setOrganizations={setOrgData}
          category={dataEdit?.category}
        />
      </Modal>
    </div>
  );
}

export const getServerSideProps = withSSRAuth(async (ctx) => {
  return {
    props: {
      data: ctx.query,
    },
  };
});
