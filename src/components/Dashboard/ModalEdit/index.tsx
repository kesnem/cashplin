import {
    BaseSyntheticEvent,
    Dispatch,
    FormEvent,
    SetStateAction,
    useEffect,
    useState,
} from "react";
import { toast } from "react-toastify";
import { parseCookies } from "nookies";
import Style from "./styles.module.scss";
import api from "@/services/api";
import { OrganizationProps } from "@/services/requests/organization";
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

export type ModalEditProps = {
    cardId?: string;
    event?: () => void;
    name?: string;
    coefficient?: string;
    interestPerMonth?: string;
    termInMonths?: string;
    category?: {
        id?: string;
        name: string;
        createdAt?: string;
        hasUniqueOrganization: boolean;
    };
    setOrganizations: Dispatch<SetStateAction<OrganizationProps[]>>;
};

export default function ModalEdit({
    interestPerMonth,
    coefficient,
    termInMonths,
    cardId,
    setOrganizations,
    event,
    name,
    category,
}: ModalEditProps) {
    const [dataEdit, setDataEdit] = useState({
        name: "",
        categoryId: "",
        interestPerMonth,
        termInMonths,
        coefficient,
    });
    const [availableCategories, setAvailableCategories] =
        useState<Category[]>();

    useEffect(() => {
        const { "@cashplin:auth": cookies } = parseCookies();
        const { token } = JSON.parse(cookies);
        if (cookies) {
            api.get<ApiResponse>("categories", {
                headers: {
                    Authorization: `Bearer: ${token}`,
                },
            }).then((res) => {
                setAvailableCategories(res.data.categories);
            });
        }
    }, []);

    function handle(e) {
        const newData = { ...dataEdit };

        if (
            e.target.id === "interestPerMonth" ||
            e.target.id === "coefficient"
        ) {
            e.target.value = addPointInNumber(e);
        }

        newData[e.target.id] = e.target.value;
        setDataEdit(newData);
    }

    function submit(e: BaseSyntheticEvent) {
        e.preventDefault();

        const { name, categoryId } = e.target;

        const toastId = toast.loading("Enviando", {
            draggablePercent: 60,
        });

        const categoryIdValue =
            dataEdit.categoryId || categoryId.value || category.id;

        if (!categoryIdValue && !category.hasUniqueOrganization) {
            toast.update(toastId, {
                render: "Selecione uma categoria",
                type: "error",
                isLoading: false,
                autoClose: 5000,
            });

            return;
        }

        api.put(`/retirement-organizations/${cardId}`, {
            name: name.value,
            categoryId: categoryIdValue,
            interestPerMonth: dataEdit.interestPerMonth,
            termInMonths: dataEdit.termInMonths,
            coefficient: dataEdit.coefficient,
        })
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

                setOrganizations((organizations) => {
                    const index = organizations.findIndex(
                        (o) => o.id === cardId
                    );

                    organizations[index] = {
                        id: cardId,
                        name: name.value,
                        interestPerMonth: dataEdit.interestPerMonth,
                        termInMonths: dataEdit.termInMonths,
                        coefficient: dataEdit.coefficient,
                        category: availableCategories.find(
                            (c) => c.id === categoryIdValue
                        ),
                    };

                    return organizations;
                });

                toast.update(toastId, {
                    render: "Dados alterados com sucesso!",
                    type: "success",
                    isLoading: false,
                    autoClose: 5000,
                });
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
                    <img src="/closeModalBlack.svg" alt="" width={15} />
                </button>
            </div>
            <h3>Editar cadastro</h3>
            <form onSubmit={(e) => submit(e)}>
                <label htmlFor="name"> Nome:</label>
                <input
                    type="text"
                    onChange={(e) => handle(e)}
                    defaultValue={name}
                    id="name"
                />
                <>
                    <label>Categoria:</label>
                    <select
                        id="categoryId"
                        defaultValue={category?.id}
                        onChange={(e) => handle(e)}
                        disabled={
                            category.hasUniqueOrganization ||
                            !availableCategories
                        }
                    >
                        {category.hasUniqueOrganization && (
                            <option value={category.id}>{category.name}</option>
                        )}

                        {!category.hasUniqueOrganization && (
                            <>
                                {!availableCategories && (
                                    <option value="DEFAULT">
                                        Carregando...
                                    </option>
                                )}
                                {availableCategories
                                    ?.filter(
                                        (e) => e.hasUniqueOrganization === false
                                    )
                                    .map((res) => (
                                        <option
                                            value={res.id}
                                            key={res.id}
                                            selected={res.id === category.id}
                                        >
                                            {res.name}
                                        </option>
                                    ))}
                            </>
                        )}
                    </select>
                </>
                <label htmlFor="interestPerMonth">Juros:</label>
                <input
                    type="text"
                    defaultValue={interestPerMonth}
                    onChange={(e) => handle(e)}
                    id="interestPerMonth"
                />
                <label htmlFor="termInMonths">Prazos em meses:</label>
                <input
                    type="text"
                    defaultValue={termInMonths}
                    onChange={(e) => handle(e)}
                    id="termInMonths"
                />
                <label htmlFor="coefficient">Coeficiente</label>
                <input
                    type="text"
                    defaultValue={coefficient}
                    onChange={(e) => handle(e)}
                    id="coefficient"
                />
                <input
                    className={Style.confirm}
                    type="submit"
                    value="Salvar alterações"
                />
            </form>
        </div>
    );
}
