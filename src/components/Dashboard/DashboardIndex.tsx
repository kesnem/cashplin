import {
    ISimulationDataProps,
    ISimulationProps,
    listAllSimulations,
} from "@/services/requests/simulation";
import { parseCookies } from "nookies";
import { useCallback, useEffect, useState } from "react";
import TituloUsuario from "./TituloUsuario";
import ListagemSimuladores from "@/components/Dashboard/listagemSimuladores";
import { Loading } from "../Loading";

type ExtendsProps = ISimulationDataProps & {
    updatedAt: string;
    updatedBy: {
        name: string;
    };
};
interface IDashboardProps {
    router: any;
}

function DashboardIndex({ router }: IDashboardProps) {
    const [data, setData] = useState<ISimulationProps>();
    const [stateCpf, setStateCpf] = useState<string>(() => {
        if (router.data) {
            const { cpf } = router.data;

            if (cpf) return cpf.toString();
        }

        return undefined;
    });
    const [statePage, setStatePage] = useState(() => {
        if (router.data) {
            const { page } = router.data;

            if (page) return Number(page);
        }

        return 0;
    });
    const [stateStatus, setStateStatus] = useState<number>(() => {
        if (router.data) {
            const { status } = router.data;

            if (status) return status.toString();
        }

        return undefined;
    });
    const [isLoading, setIsLoading] = useState(true);

    const tryLoadSimulations = useCallback(async () => {
        const { "@cashplin:auth": cookies } = parseCookies();

        const results: any = await listAllSimulations(
            cookies,
            statePage,
            stateStatus,
            stateCpf?.toString()
        );

        return results.data;
    }, [stateStatus, stateCpf, statePage]);

    const updateData = useCallback(() => {
        setIsLoading(true);
        tryLoadSimulations().then((response) => {
            setData(response);
            setIsLoading(false);
        });
    }, [stateStatus, stateCpf, statePage]);

    useEffect(() => {
        updateData();
    }, [stateStatus, stateCpf, statePage]);

    return (
        <>
            <TituloUsuario
                numberOfPages={data?.numberOfPages}
                numberOfRegisters={data?.numberOfRegisters}
                actualPage={statePage}
                onUpdate={(e, type?: string) => {
                    switch (type) {
                        case "status":
                            setStateStatus(Number(e));
                            break;

                        case "page":
                            setStatePage(Number(e.toString()));
                            break;

                        default:
                            setStateCpf(e?.toString());
                            break;
                    }
                }}
            />
            {isLoading && <Loading />}
            <ListagemSimuladores
                simulations={data?.simulations}
                onUpdate={(e: ExtendsProps) => {
                    const findSimulationsById = data?.simulations.findIndex(
                        (simulation) => simulation.id === e.id
                    );

                    const simulation =
                        data.simulations[findSimulationsById] ?? null;

                    const updateDate = {
                        ...e,
                        updated: {
                            by: e.updatedBy.name,
                            date: new Date().getTime(),
                        },
                    };

                    if (simulation) {
                        data.simulations[findSimulationsById] = updateDate;

                        const newData = {
                            numberOfPages: data.numberOfPages,
                            numberOfRegisters: data.numberOfRegisters,
                            simulations: [...data.simulations],
                        };

                        setData(newData);
                    }
                }}
            />
        </>
    );
}

export default DashboardIndex;
