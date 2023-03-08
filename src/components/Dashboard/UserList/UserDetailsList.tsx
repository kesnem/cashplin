import React, {
  BaseSyntheticEvent,
  MutableRefObject,
  useCallback,
  useRef,
  useState,
} from "react";
import Style from "../listagemSimuladores/styles.module.scss";
import { ConvertDate } from "@/utils/Converters";
import { toast } from "react-toastify";
import { useModal } from "@/hooks/useModal";
import modalStyle from "../Modal/styles.module.scss";
import {
  deleteUserById,
  IUsersProps,
  updateUserDataById,
} from "@/services/requests/users";

const ModalContent = (
  {
    id,
    name,
    role,
    email,
    position,
    onUpdateUser,
  }: Omit<IUsersProps, "created">,
  setIsOpen
) => {
  function onSubmit(e: BaseSyntheticEvent) {
    e.preventDefault();
    const { name, role, email, position } = e.target;

    const userUpdateData = {
      id,
      name: name.value,
      email: email.value,
      position: position.value,
      role: role.value,
    };

    const toastId = toast.loading("Enviando", {
      draggablePercent: 60,
    });

    const request = updateUserDataById(userUpdateData);

    request
      .then((response: any) => {
        if (response?.status !== 200) {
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
          render: "Dados atualizados com sucesso",
          type: "success",
          isLoading: false,
          autoClose: 5000,
        });

        onUpdateUser(response.data);
        setIsOpen();
      })
      .catch((err) => {
        const { data } = err;
        return data;
      });
  }

  return (
    <>
      <h3>Editar cadastro</h3>
      <form action="" onSubmit={onSubmit}>
        <label htmlFor="name">Nome:</label>
        <input id="name" name="name" type="text" defaultValue={name} required />

        <label htmlFor="email">E-mail:</label>
        <input
          id="email"
          name="email"
          type="email"
          defaultValue={email}
          required
        />

        <label htmlFor="position">Função:</label>
        <input
          id="position"
          name="position"
          type="text"
          defaultValue={position}
          required
        />

        <label htmlFor="role">Cargo:</label>
        <select id="role" defaultValue={role} name="role">
          <option value="admin" selected={role === "admin"}>
            Admin
          </option>
          <option value="editor" selected={role === "editor"}>
            Editor
          </option>
        </select>

        <input className={modalStyle.confirm} type="submit" value="Atualizar" />
      </form>
    </>
  );
};

const ModalDelete = (
  { id, name }: Pick<IUsersProps, "id" | "name">,
  detailsRef: MutableRefObject<HTMLDetailsElement>,
  setIsOpen
) => {
  function onSubmit(e: BaseSyntheticEvent) {
    e.preventDefault();

    const toastId = toast.loading("Enviando", {
      draggablePercent: 60,
    });

    const request = deleteUserById({ id });

    request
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
          render: "Usuário dispensado com sucesso",
          type: "success",
          isLoading: false,
          autoClose: 5000,
        });

        setIsOpen();
        detailsRef.current.remove();
      })
      .catch((err) => {
        const { data } = err;
        return data;
      });
  }

  return (
    <>
      <h3>Você tem certeza que deseja dispensar {name}</h3>
      <form action="" onSubmit={onSubmit}>
        <div className={Style.btnGroup}>
          <button type="submit" className={`${Style.btn} ${Style.btnDelete}`}>
            Sim, tenho certeza
          </button>
          <button
            type="button"
            className={`${Style.btn} ${Style.btnCancel}`}
            onClick={setIsOpen}
          >
            Cancelar
          </button>
        </div>
      </form>
    </>
  );
};

export default function UserDetailsList({
  id,
  updated,
  created,
  email,
  name,
  role,
  position,
  onUpdateUser,
}: IUsersProps) {
  const detailsRef = useRef<HTMLDetailsElement>();
  const infoMoreRef = useRef<HTMLDivElement>();

  const { setIsOpen, setComponent } = useModal();

  const [optionsOpen, setOptionsOpen] = useState(false);
  const [subOptionsOpen, setSubOptionsOpen] = useState(false);

  const setOptions = useCallback((e: BaseSyntheticEvent) => {
    e.preventDefault(); // prevent details open
    setSubOptionsOpen(false);
    setOptionsOpen((prev) => !prev);
  }, []);

  const dataEdit = () => {
    setOptionsOpen(false);

    setIsOpen();

    setComponent(
      ModalContent({ id, email, role, name, position, onUpdateUser }, setIsOpen)
    );
  };

  const dataDelete = () => {
    setOptionsOpen(false);

    setIsOpen();

    setComponent(ModalDelete({ id, name }, detailsRef, setIsOpen));
  };

  return (
    <details
      ref={detailsRef}
      onClick={(e: any) => {
        if (e.target.className != Style.sumary) return;

        if (subOptionsOpen) {
          setSubOptionsOpen(false);
          setOptionsOpen(false);
        }

        const othersOptions = document.querySelectorAll(
          `.${Style.dropdownContent}#${Style.open}`
        );

        if (othersOptions.length) {
          othersOptions.forEach((element) => {
            element.id = "";
          });

          setSubOptionsOpen(false);
          setOptionsOpen(false);
        }
      }}
    >
      <summary className={Style.sumary}>
        <div title={name} className={`${Style.row} ${Style.maxSize}`}>
          <h5>Nome:</h5>
          <span className={Style.minorSize}>{name}</span>
        </div>

        <div title={email} className={`${Style.row} ${Style.maxSize}`}>
          <h5>E-mail:</h5>
          <span className={Style.minorSize}>{email}</span>
        </div>

        <div title={position} className={`${Style.row} ${Style.maxSize}`}>
          <h5>Cargo:</h5>
          <span className={Style.minorSize}>
            {position} ({role})
          </span>
        </div>

        <div
          title={ConvertDate(created?.date)}
          className={`${Style.row} ${Style.maxSize}`}
        >
          <h5>Criado em:</h5>
          <span className={Style.minorSize}>{ConvertDate(created?.date)}</span>
        </div>

        <ul className={Style.dropdown}>
          <li
            id={Style.chooseLocale}
            className={Style.optionIcon}
            onClick={(e) => setOptions(e)}
          >
            <img src={`/options.svg`} alt="Options" />
          </li>

          <>
            <div
              className={Style.dropdownContent}
              id={`${optionsOpen && Style.open}`}
            >
              <li className={Style.red} onClick={dataDelete}>
                <button>Dispensar</button>
              </li>
              <li onClick={dataEdit}>
                <button>Alterar dados</button>
              </li>
            </div>
          </>
        </ul>
      </summary>
      <div ref={infoMoreRef} className={Style.infoMore}>
        <div className={Style.info}>
          <div className={Style.row}>
            <h5>Dados alterados em:</h5>
            <div className={Style.rowEqual}>
              <span>
                {updated
                  ? `${ConvertDate(updated?.date)}`
                  : "Ainda não foi alterado."}
              </span>
            </div>
          </div>

          <div className={Style.row}>
            <h5>Quem alterou:</h5>
            <div className={Style.rowEqual}>
              <input
                type="text"
                placeholder={updated?.by ?? "Ainda não foi alterado."}
                id="noEdit"
                disabled
              />
            </div>
          </div>
        </div>
      </div>
    </details>
  );
}
