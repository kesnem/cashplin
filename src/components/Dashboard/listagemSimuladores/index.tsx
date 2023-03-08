import React, { useEffect } from "react";
import Style from "./styles.module.scss";
import {
    ISimulationDataProps,
    ISimulationProps,
} from "@/services/requests/simulation";
import DetailsList from "./DetailsList";

export default function ListagemUsuario({
    simulations,
    onUpdate,
}: Omit<ISimulationProps, "numberOfPages" | "numberOfRegisters">) {
    return (
        <div className={Style.container}>
            {simulations?.map((el: ISimulationDataProps) => {
                return (
                    <DetailsList
                        key={el.id}
                        createdAt={el.createdAt}
                        customer={el.customer}
                        id={el.id}
                        loanType={el.loanType}
                        status={el.status}
                        updated={el.updated}
                        negotiator={el.negotiator}
                        onUpdateData={(e) => {
                            onUpdate(e);
                        }}
                    />
                );
            })}
        </div>
    );
}
