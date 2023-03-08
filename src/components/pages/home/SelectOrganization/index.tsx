import Modal from "@/components/Modal";
import ModalSucess from "@/components/ModalSucess";
import { useRetirementOrganizations } from "@/contexts";
import { api } from "@/services";
import { useCallback, useEffect, useState } from "react";
import styles from "./SelectOrganization.module.scss";

type SelectOrganizationProps = {
    comeBack: () => void;
    renderOptions: () => void;
    renderSimulator: () => void;
};

type PossibleSelectedButton = "estadual" | "municipal" | "inss";

type ApiResponseDTO = {
    category?: {
        id: string;
        hasUniqueOrganization: boolean;
        name: string;
    };
    retirementOrganizations: Array<{
        id: string;
        name: string;
        termInMonths: number;
        interestPerMonth: string;
    }>;
};

export const SelectOrganization = ({
    comeBack,
    renderOptions,
    renderSimulator,
}: SelectOrganizationProps) => {
    const [showModal, setShowModal] = useState(false);
    const [selectedRadioBtn, setSelectedRadioBtn] =
        useState<PossibleSelectedButton>("estadual");

    // verifica se o valor informado é o valor selecionado
    const isRadioSelected = useCallback(
        (value: PossibleSelectedButton) => selectedRadioBtn === value,
        [selectedRadioBtn]
    );

    // altera o botão selecionado botão selecionado no state
    const handleRadioClick = useCallback(
        (e: React.ChangeEvent<HTMLInputElement>): void => {
            setSelectedRadioBtn(
                e.currentTarget.value as PossibleSelectedButton
            );
        },
        [setSelectedRadioBtn]
    );

    const { setRetirementOrganizations, data: retirementOrganizations } =
        useRetirementOrganizations();

    useEffect(() => {
        // Faz chamada para API
        async function fetch() {
            try {
                const { data } = await api.get<ApiResponseDTO>(
                    `/categories/${selectedRadioBtn}/retirement-organizations/`
                );

                return data;
            } catch (error) {
                // TODO: tratar erros 5xx da API e serverIsOut
            }
        }

        fetch().then(({ category, retirementOrganizations }) => {
            setRetirementOrganizations({
                category,
                retirementOrganizations,
                chosen: retirementOrganizations[0],
            });
        });
    }, [selectedRadioBtn]);

    function handleShowModal() {
        setShowModal(true);
    }

    function handleNextStep() {
        if (retirementOrganizations.category.hasUniqueOrganization)
            renderSimulator();
        else renderOptions();
    }

    return (
        <div className={styles.container}>
            <div className={styles.card}>
                <div className={styles.cardTopo}>
                    <div onClick={comeBack} className={styles.close}>
                        <img src="/close-purple.svg" alt="Close button" />
                    </div>
                    <h1>Vamos Começar!</h1>
                </div>
                <div className={styles.content}>
                    <div className={styles.left}>
                        <h2>Selecione um órgão</h2>
                        <p>Selecione a categoria de servidor ou INSS</p>

                        <label htmlFor="estadual">
                            <input
                                type="radio"
                                id="estadual"
                                value="estadual"
                                checked={isRadioSelected("estadual")}
                                onChange={handleRadioClick}
                            />
                            Servidor público Estadual
                        </label>

                        <label htmlFor="municipal">
                            <input
                                type="radio"
                                id="municipal"
                                value="municipal"
                                checked={isRadioSelected("municipal")}
                                onChange={handleRadioClick}
                            />
                            Servidor público Municipal
                        </label>

                        <label htmlFor="inss">
                            <input
                                type="radio"
                                id="inss"
                                value="inss"
                                checked={isRadioSelected("inss")}
                                onChange={handleRadioClick}
                            />
                            Aposentados e pensionistas INSS
                        </label>
                    </div>
                    <div className={styles.right}>
                        <div className={styles.imgSelectRadio}>
                            <img src="card1icon.svg" alt="" />
                        </div>
                    </div>
                </div>
                <div className={styles.divBtn}>
                    <button onClick={handleNextStep}>Próximo</button>

                    {showModal && (
                        <ModalSucess
                            id="1"
                            onClose={() => setShowModal(false)}
                        />
                    )}
                </div>
            </div>
        </div>
    );
};
