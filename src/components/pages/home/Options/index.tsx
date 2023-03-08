import { useRetirementOrganizations } from "@/contexts";
import { useCallback, useState } from "react";
import styles from "./styles.module.scss";

type ButtonActions = {
    comeBack: () => void;
    handleNextStep: () => void;
};

export const Options = ({ handleNextStep, comeBack }: ButtonActions) => {
    const [selectRadioBtn, setSelectRadioBtn] = useState("");

    const isRadioSelected = (value: string): boolean =>
        selectRadioBtn === value;
    const { data, setRetirementOrganizations } = useRetirementOrganizations();

    // armazena botão selecionado no state
    const handleRadioClick = useCallback(
        (e: React.ChangeEvent<HTMLInputElement>): void => {
            setSelectRadioBtn(e.currentTarget.value);
            const chosenName = e.currentTarget.value;
            const chosen = data.retirementOrganizations.find(
                (r) => r.name === chosenName
            );
            setRetirementOrganizations({
                ...data,
                chosen,
            });
        },
        [data]
    );

    return (
        <div className={styles.container}>
            <div className={styles.card}>
                <div className={styles.topo}>
                    <div className={styles.close}>
                        <img onClick={comeBack} src="/close-purple.svg" />
                    </div>
                    <h1>Vamos começar!</h1>
                </div>
                <div className={styles.content}>
                    <div className={styles.left}>
                        <h2>Selecione o seu convênio</h2>
                        <p>Selecione o seu convênio</p>

                        {data.retirementOrganizations.map((r) => (
                            <label htmlFor={r.name}>
                                <input
                                    type="radio"
                                    id={r.name}
                                    name="fav_language"
                                    value={r.name}
                                    checked={isRadioSelected(r.name)}
                                    onChange={handleRadioClick}
                                />
                                {r.name}
                            </label>
                        ))}
                    </div>

                    <div className={styles.right}>
                        <img src="card1icon.svg" alt="" />
                    </div>
                </div>
                <div className={styles.divBtn}>
                    <button onClick={handleNextStep}>Próximo</button>
                </div>
            </div>
        </div>
    );
};
