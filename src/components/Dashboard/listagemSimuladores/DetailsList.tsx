import React, {
    BaseSyntheticEvent,
    Dispatch,
    SetStateAction,
    useCallback,
    useRef,
    useState,
} from "react";
import Style from "./styles.module.scss";
import {
    ISimulationDataProps,
    setDataSimulations,
    setStatusSimulations,
} from "@/services/requests/simulation";
import {
    ConvertDate,
    ConvertTime,
    ConvertToCPF,
    ConvertToPhone,
} from "@/utils/Converters";
import { toast } from "react-toastify";
import { useModal } from "@/hooks/useModal";
import modalStyle from "../Modal/styles.module.scss";

type ParentElement = HTMLElement & {
    status?: {
        value: string;
    };
};

const ModalContent = (
    {
        id,
        customer,
        negotiator,
        status,
    }: Pick<ISimulationDataProps, "customer" | "negotiator" | "status" | "id">,
    onUpdate
) => {
    function setStatusIfSimulouSelected(
        e: Pick<HTMLInputElement, "parentElement">
    ) {
        const { status } = e.parentElement as ParentElement;

        // status for simulou
        if (status && status.value === "3") {
            status.value = "1"; // negociando
        }
    }

    function onSubmit(e: BaseSyntheticEvent) {
        e.preventDefault();
        const { cpf, telefone, email, status, negotiator } = e.target;

        const customer = {
            cpf: cpf.value.replace(/\D/g, ""),
            phone: telefone.value.replace(/\D/g, ""),
            email: email.value,
        };

        const toastId = toast.loading("Enviando", {
            draggablePercent: 60,
        });

        if (status.value !== "Simulou" && negotiator.value.trim().length <= 0) {
            toast.update(toastId, {
                render: "Insira um negociador.",
                type: "error",
                isLoading: false,
                autoClose: 5000,
            });

            return;
        }

        const request = setDataSimulations({
            id,
            customer,
            negotiator: negotiator.value,
            status: status.value,
        });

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

                onUpdate(response.data);
            })
            .catch((err) => {
                const { data } = err;
                return data;
            });
    }

    return (
        <>
            <h3>Alterar dados</h3>
            <form action="" onSubmit={onSubmit}>
                <label htmlFor="negotiator"> Nome do negociador</label>
                <input
                    id="negotiator"
                    onBlur={(e) => setStatusIfSimulouSelected(e.target)}
                    type="text"
                    defaultValue={negotiator}
                    required={status !== "Simulou"}
                /> 

                <label htmlFor="email">E-mail</label>
                <input
                    id="email"
                    name="email"
                    type="email"
                    defaultValue={customer.email}
                    required
                />

                <label htmlFor="cpf">CPF</label>
                <input
                    id="cpf"
                    name="cpf"
                    type="text"
                    onBlur={(e) =>
                        (e.target.value = ConvertToCPF(
                            e.target.value.replace(/\D/g, "")
                        ).toString())
                    }
                    defaultValue={ConvertToCPF(customer.cpf)}
                    required
                />

                <label htmlFor="telefone">Telefone</label>
                <input
                    id="telefone"
                    name="telefone"
                    type="text"
                    onBlur={(e) =>
                        (e.target.value = ConvertToPhone(
                            e.target.value.replace(/\D/g, "")
                        ).toString())
                    }
                    defaultValue={ConvertToPhone(customer.phone)}
                    required
                />

                <label htmlFor="status">Status</label>
                <select id="status" name="status">
                    {status === "Simulou" && (
                        <option value="3" selected={status === "Simulou"}>
                            Simulou
                        </option>
                    )}
                    <option value="2" selected={status === "Contratou"}>
                        Contratado
                    </option>
                    <option value="1" selected={status === "Negociando"}>
                        Negociando
                    </option>
                    <option value="0" selected={status === "Não contratou"}>
                        Não Contratou
                    </option>
                </select>

                <input
                    className={modalStyle.confirm}
                    type="submit"
                    value="Salvar alterações"
                />
            </form>
        </>
    );
};

interface ModalStatusContentProps {
    id: string;
    subOptionsOpen: boolean;
    setOptionsOpen: Dispatch<SetStateAction<boolean>>;
    toastRef: React.MutableRefObject<any>;
    statusRef: React.MutableRefObject<HTMLSpanElement>;
    getId: (status?: string) => { id: string; actualStatus: string };
    status: any;
}

function DetailsList({
    createdAt,
    customer,
    updated,
    id,
    loanType,
    status,
    negotiator,
    onUpdateData,
}: ISimulationDataProps) {
    const detailsRef = useRef<HTMLDetailsElement>();
    const infoMoreRef = useRef<HTMLDivElement>();
    const statusRef = useRef<HTMLSpanElement>();
    const toastRef = useRef(null);

    const { setIsOpen, setComponent } = useModal();

    const [optionsOpen, setOptionsOpen] = useState(false);
    const [subOptionsOpen, setSubOptionsOpen] = useState(false);

    function ModalStatusContent({
        id,
        subOptionsOpen,
        setOptionsOpen,
        getId,
        toastRef,
        statusRef,
        status,
    }: ModalStatusContentProps) {
        let statusText;
        const setStatus = async (e: BaseSyntheticEvent) => {
            // e.preventDefault();

            setOptionsOpen(false);

            let statusText;

            if (e.target.id === "hired") {
                statusText = "Contratou";
            }

            if (e.target.id === "did_not_hire") {
                statusText = "Não contratou";
            }

            if (e.target.id === "dealing") {
                statusText = "Negociando";
            }

            toastRef.current = toast.loading("Alterando dados", {
                draggablePercent: 60,
            });

            const response = await setStatusSimulations({
                id,
                status: statusText,
            });

            if (response.status === 200) {
                toast.update(toastRef.current, {
                    render: "Status alterado com sucesso!",
                    type: "success",
                    isLoading: false,
                    autoClose: 5000,
                });

                // Set HTML and send request
                statusRef.current.id = getId(statusText).id;
                return;
            }
        };

        return (
            <div className={Style.modalStatusContainer}>
                <h3>Editar status {status}</h3>
                <div className={Style.modalStatusContainerButtons}>
                    <div className={Style.item}>
                        <label htmlFor="hired">
                            <input
                                id="hired"
                                name="status[]"
                                type="radio"
                                onClick={(e) => setStatus(e)}
                            />
                            <span className={Style.green}>Contratou</span>
                            <div className={Style.checkmarkGreen} />
                        </label>
                    </div>
                    <div className={Style.item}>
                        <label htmlFor="dealing">
                            <input
                                id="dealing"
                                name="status[]"
                                type="radio"
                                onClick={(e) => setStatus(e)}
                            />
                            <span className={Style.yellow}>Negociando</span>
                            <div className={Style.checkmarkYellow} />
                        </label>
                    </div>
                    <div className={Style.item}>
                        <label htmlFor="did_not_hire">
                            <input
                                id="did_not_hire"
                                name="status[]"
                                type="radio"
                                onClick={(e) => setStatus(e)}
                            />
                            <span className={Style.red}>Não Contratou</span>
                            <div className={Style.checkmarkRed} />
                        </label>
                    </div>
                </div>
            </div>
        );
    }

    const setSubOptions = useCallback((e: BaseSyntheticEvent) => {
        e.preventDefault(); // prevent details open

        setIsOpen();
        setComponent(
            ModalStatusContent({
                id,
                subOptionsOpen,
                setOptionsOpen,
                getId,
                toastRef,
                statusRef,
                status,
            })
        );

        setOptionsOpen((prev) => !prev);

        const inputs = infoMoreRef.current.querySelectorAll(
            "input:not(disabled)"
        );

        // disable edit inputs
        if (inputs.length) {
            inputs.forEach((el) => {
                el.setAttribute("disabled", "true");
                el.classList.remove(Style.active);
            });
        }
    }, []);

    const setOptions = useCallback((e: BaseSyntheticEvent) => {
        e.preventDefault(); // prevent details open
        setSubOptionsOpen(false);
        setOptionsOpen((prev) => !prev);
    }, []);

    const getId = useCallback(
        (customStatus?: string) => {
            let id;
            let actualStatus;

            const stats = customStatus != undefined ? customStatus : status;

            switch (stats) {
                case "Não contratou":
                    id = Style.red;
                    actualStatus = "Empréstimo não contratado";
                    break;

                case "Negociando":
                    id = Style.yellow;
                    actualStatus = "Negociando";
                    break;

                case "Contratou":
                    id = Style.green;
                    actualStatus = "Empréstimo contratado";
                    break;

                default:
                    id = Style.grey;
                    actualStatus = "Simulado";
                    break;
            }

            return { id, actualStatus };
        },
        [loanType, status]
    );

    // Adiciona o modo edição
    const dataEdit = () => {
        setOptionsOpen(false);

        // to do open modal
        setIsOpen();
        setComponent(
            ModalContent({ id, customer, negotiator, status }, onUpdateData)
        );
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
                <div
                    title={customer.email}
                    className={`${Style.row} ${Style.maxSize}`}
                >
                    <h5>Email:</h5>
                    <span>{customer.email}</span>
                </div>
                <div className={Style.row}>
                    <h5>Telefone:</h5>
                    <span>{ConvertToPhone(customer.phone)}</span>
                </div>
                <div className={Style.row}>
                    <h5>CPF:</h5>
                    <span>{ConvertToCPF(customer.cpf)}</span>
                </div>

                <div className={Style.row}>
                    <span
                        className={Style.status}
                        ref={statusRef}
                        id={getId().id}
                    ></span>
                </div>

                <ul className={Style.dropdown}>
                    <li
                        id={Style.chooseLocale}
                        className={Style.optionIcon}
                        onClick={(e) => setOptions(e)}
                    >
                        <img src="./options.svg" alt="Options" />
                    </li>

                    <>
                        <div
                            className={Style.dropdownContent}
                            id={`${optionsOpen && Style.open}`}
                        >
                            {status != "Simulou" && (
                                <ul className={Style.dropdown}>
                                    <li
                                        id={Style.chooseLocale}
                                        onClick={(e) => setSubOptions(e)}
                                    >
                                        <button>Editar status</button>
                                    </li>
                                </ul>
                            )}
                            <li onClick={(e) => dataEdit()}>
                                <button>Alterar dados</button>
                            </li>
                        </div>
                    </>
                </ul>
            </summary>
            <div ref={infoMoreRef} className={Style.infoMore}>
                <div className={Style.info}>
                    <div className={Style.row}>
                        <h5>Status alterado:</h5>
                        <div className={Style.rowEqual}>
                            <span>
                                {updated
                                    ? `${ConvertDate(
                                          updated?.date
                                      )} às ${ConvertTime(updated?.date)}`
                                    : ""}
                            </span>
                        </div>
                    </div>

                    <div className={Style.row}>
                        <h5>Status atual:</h5>
                        <div className={Style.rowEqual}>
                            <input
                                type="text"
                                placeholder={getId().actualStatus}
                                id="noEdit"
                                disabled
                            />
                        </div>
                    </div>

                    <div className={Style.row}>
                        <h5>Quem alterou:</h5>
                        <div className={Style.rowEqual}>
                            <input
                                type="text"
                                placeholder={
                                    updated?.by ?? "Ainda não alterado"
                                }
                                id="noEdit"
                                disabled
                            />
                        </div>
                    </div>
                </div>

                <div className={Style.info}>
                    <div className={Style.row}>
                        <h5>Negociador:</h5>
                        <div className={Style.rowEqual}>
                            <input
                                type="text"
                                placeholder={negotiator ?? "Sem negociador"}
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

export default DetailsList;
