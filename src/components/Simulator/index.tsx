import { useRetirementOrganizations } from "@/contexts";
import { api } from "@/services";
import React, { useCallback, useRef, useState } from "react";
import Modal from "../Modal";
import Styles from "./Simulator.module.scss";

type ApiResponseDTO = {
    installmentAmount: string | any;
};

type ButtonActions = {
    comeBack: () => void;
};

export function Simulator({ comeBack }: ButtonActions) {
    const inputRef = useRef<HTMLParagraphElement>();
    const previewRef = useRef<HTMLDivElement>();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const { data } = useRetirementOrganizations();
    const { chosen, category } = data;

    const showModal = () => {
        setIsModalOpen(true);
    };

    const getFeesRequest = () => {
        const { innerText } = inputRef.current;
        api.get<ApiResponseDTO>(
            `/loan/payroll-linked/simulation/${chosen.id}/${innerText}`
        ).then((res) => {
            if (res.status === 200) {
                previewRef.current.innerText = `R$ ${Number(
                    res.data.installmentAmount
                ).toFixed(2)}`;
            }
        });
    };

    const handleUpdateValue = (type: "max" | "minus") => {
        let { innerText } = inputRef.current;
        const numberValue = Number(innerText) || 0;
        let calc;

        switch (type) {
            case "max":
                calc = numberValue + (numberValue >= 5000 ? 1000 : 100);
                break;

            case "minus":
                calc = numberValue - (numberValue >= 5000 ? 1000 : 100);
                break;
        }
        if (calc >= 1000) inputRef.current.innerText = calc.toFixed(2);
        getFeesRequest();
    };

    return (
        <section id="1" className={Styles.container}>
            <div className={Styles.topo}>
                <div onClick={comeBack} className={Styles.close}>
                    <img src="/closedModal.svg" />
                </div>
                <header>
                    <h2>Simule seu empréstimo consignado</h2>
                    <p>As taxas podem variar de acordo com a instituição.</p>
                </header>
            </div>

            <p>Já sabemos sobre você, agora diz para gente:</p>

            <div className={Styles.content}>
                <aside className={Styles.left}>
                    <footer>
                        <h3>
                            Qual o valor do seu <br /> empréstimo?
                        </h3>
                        <div className={Styles.choece}>
                            <span>
                                <img
                                    src="/minus.svg"
                                    onClick={() => handleUpdateValue("minus")}
                                />
                            </span>

                            <p ref={inputRef}>1000.00</p>
                            <span>
                                <img
                                    src="/max.svg"
                                    onClick={() => handleUpdateValue("max")}
                                />
                            </span>
                        </div>
                    </footer>
                </aside>
                <aside className={Styles.right}>
                    <div className={Styles.view}>
                        <h4>{chosen.termInMonths} parcelas de</h4>
                        <div className={Styles.parcelas}>
                            <strong ref={previewRef}>R$ 00.00</strong>
                        </div>
                        <span>
                            Taxa a partir de{" "}
                            <span className={Styles.taxa}>
                                {Number(chosen.interestPerMonth)}%{" "}
                            </span>{" "}
                            ao mês
                        </span>
                    </div>
                </aside>
            </div>
            <button onClick={showModal}> Ver Propostas </button>
            {isModalOpen && (
                <Modal id={1} onClose={() => setIsModalOpen(false)} />
            )}
        </section>
    );
}
