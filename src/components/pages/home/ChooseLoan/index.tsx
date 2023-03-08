import { MouseEventHandler, useCallback, useEffect } from "react";

import styles from "./ChooseLoan.module.scss";

import { Card1 } from "../Cards/Card1";
import { Card2 } from "../Cards/Card2";
import { Card3 } from "../Cards/Card3";

type ChooseLoanProps = {
    handleAdvance: MouseEventHandler<HTMLDivElement>;
};

export function ChooseLoan({ handleAdvance }: ChooseLoanProps) {
    return (
        <>
            <div
                data-aos="fade-in"
                data-aos-delay="50"
                data-aos-duration="3000"
                className={styles.textCards}
            >
                <h1>
                    Nossos principais serviços para você mudar de vida e realizar seus sonhos.
                </h1>
            </div>

            <div className={styles.center}>
                <div
                    className={styles.divCards}
                    data-aos="zoom-in-up"
                    data-aos-delay="80"
                    data-aos-duration="3000"
                >
                    <Card1 handleClick={handleAdvance} />
                    <Card2
                        handleClick={() => {
                            window.open(
                                `https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER}?text=Olá,%20gostaria%20de%20fazer%20uma%20simulação%20de%20financiamento%20imobiliário`,
                                "_blank"
                            );
                        }}
                    />
                    <Card3
                        handleClick={() => {
                            window.open(
                                `https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER}?text=Olá,%20gostaria%20de%20simular%20um%20consórcio`,
                                "_blank"
                            );
                        }}
                    />
                </div>
            </div>
        </>
    );
}
