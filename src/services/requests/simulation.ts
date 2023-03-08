import api from "../api";

const statusArr = ["Não contratou", "Negociando", "Contratou", "Simulou"];

export type IStatusProps =
    | "Contratou"
    | "Negociando"
    | "Não contratou"
    | "Simulou";

export interface ISimulationDataProps {
    id: string;
    createdAt: Date;
    customer: {
        cpf: string;
        email: string;
        phone: string;
    };
    negotiator: string;
    loanType: string;
    status: IStatusProps;

    updated?: {
        by: string;
        date: number;
    };

    onUpdateData?(e): void;
}
export interface ISimulationProps {
    numberOfPages: number;
    numberOfRegisters: number;
    actualPage?: number;
    showFilter?: boolean;
    simulations: ISimulationDataProps[];

    onUpdate?(
        text: string | number | ISimulationDataProps,
        type?: string
    ): void;
}

/**
 *  Lista todas as simulações
 * @returns <Response>
 */
export const listAllSimulations = (
    bearerToken: string,
    page?: number,
    status?: number,
    cpf?: string | undefined
) => {
    if (bearerToken === undefined) return false;
    const perPage = 20;

    const { token } = JSON.parse(bearerToken);

    // remove undefined params
    const params = JSON.parse(
        JSON.stringify({
            cpf,
            status: statusArr[status],
            skip: page * perPage,
            take: perPage,
        })
    );

    const queryString = Object.keys(params)
        .map((key) => key + "=" + params[key])
        .join("&");

    const data = api.get(`simulations/payroll-linked?${queryString}`, {
        headers: {
            Authorization: `Bearer: ${token}`,
        },
    });

    return data;
};

export const setStatusSimulations = ({
    id,
    status,
}: Pick<ISimulationDataProps, "status" | "id">) => {
    const data = api.patch(`simulations/payroll-linked/${id}/status`, {
        status,
    });
    return data;
};

export const setDataSimulations = ({
    id,
    customer,
    negotiator,
    status,
}: Pick<ISimulationDataProps, "id" | "customer" | "negotiator" | "status">) => {
    const data = api.put(`simulations/payroll-linked/${id}`, {
        cpf: customer.cpf,
        email: customer.email,
        phone: customer.phone,
        negotiator,
        status: statusArr[status],
    });

    return data;
};
