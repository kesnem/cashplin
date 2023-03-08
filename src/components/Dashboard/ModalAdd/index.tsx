import { parseCookies } from "nookies";
import { Dispatch, SetStateAction, useEffect, useState } from "react";
import { toast } from "react-toastify";
import { OrganizationProps } from "@/services/requests/organization";
import Style from "./styles.module.scss";
import api from "@/services/api";
import { addPointInNumber } from "@/components/FgtsSimulator/Input/masks";

type Category = {
    id: string;
    name: string;
    hasUniqueOrganization: boolean;
};

type ApiResponse = {
    categories: Category[];
    numberOfCategories: number;
};

type ModalAddProps = {
    event: () => void;
    setOrganizations?: Dispatch<SetStateAction<OrganizationProps[]>>;
};

export default function ModalAdd({ event, setOrganizations }: ModalAddProps) {
    const [orgData, setOrgData] = useState<Category[]>([]);
    const [dataAdd, setDataAdd] = useState({
        name: "",
        categoryId: "",
        interestPerMonth: "",
        termInMonths: "",
        coefficient: "",
    });

    useEffect(() => {
        const { "@cashplin:auth": cookies } = parseCookies();
        const { token } = JSON.parse(cookies);
        if (cookies) {
            api.get<ApiResponse>("categories", {
                headers: {
                    Authorization: `Bearer: ${token}`,
                },
            }).then((res) => {
                setOrgData(res.data.categories);
            });
        }
    }, []);

    function handle(e) {
        const newData = { ...dataAdd };

        if (
            e.target.id === "interestPerMonth" ||
            e.target.id === "coefficient"
        ) {
            e.target.value = addPointInNumber(e);
        }

        newData[e.target.id] = e.target.value;

        setDataAdd(newData);
    }

    function submit(e) {
        e.preventDefault();
        const { "@cashplin:auth": cookies } = parseCookies();
        const { token } = JSON.parse(cookies);

        const toastId = toast.loading("Enviando", {
            draggablePercent: 60,
        });

        if (dataAdd.categoryId == "") {
            toast.update(toastId, {
                render: "Selecione uma categoria",
                type: "error",
                isLoading: false,
                autoClose: 5000,
            });

            return;
        }

        api.post(
            "/retirement-organizations",
            {
                name: dataAdd.name,
                categoryId: dataAdd.categoryId,
                interestPerMonth: Number(dataAdd.interestPerMonth),
                termInMonths: Number(dataAdd.termInMonths),
                coefficient: Number(dataAdd.coefficient),
            },
            {
                headers: {
                    Authorization: `Bearer: ${token}`,
                },
            }
        )
            .then((response) => {
                if (response?.status !== 200) {
                    const { message } = response.data;

                    toast.update(toastId, {
                        render: message,
                        type: "error",
                        isLoading: false,
                        autoClose: 5000,
                    });

                    return;
                }

                setOrganizations((organizations) => {
                    return [...organizations, response.data];
                });

                toast.update(toastId, {
                    render: "Dados adicionados com sucesso",
                    type: "success",
                    isLoading: false,
                    autoClose: 5000,
                });

                event();
            })
            .catch((err) => {
                const { data } = err;
                return data;
            });
    }

    return (
        <div className={Style.contentModal}>
            <div className={Style.row}>
                <button onClick={event}>
                    <img
                        src="../closeModalBlack.svg"
                        alt="Fechar modal"
                        width={15}
                    />
                </button>
            </div>
            <h3>Adicionar simulador</h3>
            <form onSubmit={submit}>
                <label> Nome:</label>
                <input
                    type="text"
                    onChange={(e) => handle(e)}
                    value={dataAdd.name}
                    id="name"
                />
                <label>Categoria:</label>
                <select
                    id="categoryId"
                    defaultValue="DEFAULT"
                    onChange={(e) => handle(e)}
                >
                    <option value="DEAFULT">Selecione um valor</option>
                    {orgData
                        .filter((res) => res.hasUniqueOrganization === false)
                        .map((res) => {
                            return (
                                <option value={res.id} key={res.id}>
                                    {res.name}
                                </option>
                            );
                        })}
                </select>
                <label>Juros:</label>
                <input
                    type="text"
                    onChange={(e) => handle(e)}
                    value={dataAdd.interestPerMonth}
                    id="interestPerMonth"
                />
                <label>Prazos em meses:</label>
                <input
                    type="text"
                    name="termImMonths"
                    onChange={(e) => handle(e)}
                    value={dataAdd.termInMonths}
                    id="termInMonths"
                />
                <label>Coeficiente</label>
                <input
                    type="text"
                    onChange={(e) => handle(e)}
                    value={dataAdd.coefficient}
                    id="coefficient"
                />
                <input
                    className={Style.confirm}
                    type="submit"
                    value="Salvar novo simulador"
                />
            </form>
        </div>
    );
}
