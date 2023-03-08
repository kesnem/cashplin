import styles from "./content.module.scss";
import Link from "next/link";
import { useRouter } from "next/router";

import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect, useState } from "react";
import { ProgressBar } from "../Progress";
import { ProgressBar2 } from "../progressBar";

export function Content() {
    useEffect(() => {
        AOS.init();
    }, []);

    const router = useRouter();

    const [progress, setProgress] = useState<number>(0);

    useEffect(() => {
        const countProgress = progress < 101 ? progress + 0.05 : progress;

        setTimeout(() => {
            setProgress(countProgress);
        }, 10);
    }, [progress]);

    const [showSpan, setShowSpan] = useState("");

    setTimeout(() => {
        return setShowSpan("Plin!");
    }, 13500);

    return (
        <>
            <div className={styles.container}>
                <div
                    className={styles.imgSection3}
                    data-aos="zoom-in"
                    data-aos-delay="50"
                    data-aos-duration="2500"
                >
                    <img src="img-section-icons.png" alt="" />
                </div>
                <div className={styles.textSection3}>
                    <h1>CashPlin</h1>
                    <span>
                        Somos a solução para você quando se trata da sua vida
                        financeira. Somos correspondente bancário de diversos
                        bancos e estamos aqui para te ajudar.
                        <br />
                        <br />
                        Na CashPlin oferecemos:
                    </span>
                    <div className={styles.contentText}>
                        <div className={styles.textAward}>
                            <img src="/give-money.svg" alt="" />
                            <p>
                                Crédito consignado para você comprar aquela TV,
                                fogão, sofá ou até mesmo começar a se
                                estabilizar financeiramente. Nossa missão é
                                ajudar você!
                            </p>
                        </div>
                        <div className={styles.textAward}>
                            <img src="/bank-money.svg" alt="" />
                            <p>
                                Financiar seu novo lar, casa nova e vida nova.
                                Junto com você vamos atrás de realizar o sonho
                                da casa própria.
                            </p>
                        </div>
                    </div>
                    <div className={styles.contentText}>
                        <div className={styles.textAward}>
                            <img src="/car-loan.svg" alt="" />
                            <p>
                                Começar um consórcio é uma boa ideia na hora de
                                comprar seu imovel ou veículo.
                            </p>
                        </div>
                        <div className={styles.textAward}>
                            <img src="/credit-card.svg" alt="" />
                            <p>
                                Temos diversos outros serviços como saque via
                                cartão de crédito, abrimos conta nos bancos
                                parceiros para você e ainda você pode solicitar
                                um cartão de crédito de um desses bancos, entre
                                outros.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* ######################## Progress Section ######################## */}

            <div className={styles.progressSection}>
                <h2>Como contratar nossos serviços</h2>
                <div className={styles.contentUp}>
                    <div className={styles.contents}>
                        <strong>
                            {" "}
                            <img src="/award.svg" alt="" /> 2° Fase
                        </strong>
                        <p>
                            Pedimos algumas informações para você <br />
                            para checar com nossos parceiros as
                            <br />
                            melhores taxas ou negociações do <br />
                            produto que você precisa.
                        </p>
                    </div>
                    <div className={styles.contents}>
                        <strong>
                            {" "}
                            <img src="/Trophy.svg" alt="" /> 4° Fase
                        </strong>
                        <p>
                            Contrato assinado! Plin, seu sonho <br />
                            começou a se realizar, a partir daqui <br />
                            estaremos sempre em contato para te <br />
                            dar todo suporte necessário.
                        </p>
                    </div>
                </div>
                <ProgressBar value={progress} max={100} />
                <ProgressBar2 />
                <div className={styles.circles}>
                    <div className={styles.circleOut}>
                        <div className={styles.circleInn}></div>
                    </div>
                    <div className={styles.circleOut}>
                        <div className={styles.circleInn}></div>
                    </div>
                    <div className={styles.circleOut}>
                        <div className={styles.circleInn}></div>
                    </div>
                    <div className={styles.circleOut}>
                        <div className={styles.circleInn}></div>
                    </div>
                    <div className={styles.check}>
                        <img src="/check.svg" alt="" />
                    </div>
                </div>
                <div className={styles.contentDown}>
                    <div className={styles.contents}>
                        <strong>
                            {" "}
                            <img src="/award.svg" alt="" /> 1° Fase
                        </strong>
                        <p>
                            Você entra em contato via nosso <br />
                            formulário ou direct do instagram, para <br />
                            entendermos no que podemos te ajudar.
                        </p>
                    </div>
                    <div className={styles.contents}>
                        <strong>
                            {" "}
                            <img src="/award.svg" alt="" /> 3° Fase
                        </strong>
                        <p>
                            Assim que recebemos o retorno do banco, <br />
                            passamos todas as informações, estamos <br />
                            quase lá.
                        </p>
                    </div>
                    <span>{showSpan}</span>
                </div>
            </div>

            <div
                className={styles.bannerBackground}
                data-aos="flip-up"
                data-aos-delay="50"
                data-aos-duration="2500"
            >
                <div className={styles.textBanner}>
                    <h1>Vamos juntos?</h1>
                    <p>
                        A Cashplin está aqui para que você consiga atingir seus
                        objetivos, <br />
                        estaremos o tempo todo lado a lado com você até o final
                        do processo, <br />
                        seja do seu financiamento, empréstimo ou consórcio,
                        somos seus <br />
                        parceiros na realização do seu sonho.
                    </p>
                </div>
                <div className={styles.btn}>
                    <Link
                        href={`${
                            router.pathname != "/" ? "./" : router.pathname
                        }#simule`}
                    >
                        <button
                            data-aos="fade-down"
                            data-aos-delay="50"
                            data-aos-duration="3000"
                        >
                            Simule Agora <img src="arrow-right.svg" alt="" />
                        </button>
                    </Link>
                </div>
            </div>

            {/* ######################## Woman Section ######################## */}

            <div className={styles.womanSection}>
                <div
                    className={styles.womanImg}
                    data-aos="fade-right"
                    data-aos-delay="50"
                    data-aos-duration="2500"
                >
                    <img src="woman.svg" alt="WomanIMG" />
                </div>
                <div className={styles.womanContent}>
                    <h1>Por que escolher a Cashplin?</h1>
                    <p>
                        Somos correspondentes bancários certificados pela
                        FEBRABAN e trabalhamos com os maiores bancos do Brasil,
                        queremos que vocês cresçam junto conosco o seu sonho
                        realizado é a nossa missão.
                        <br />
                        <br />
                        Prezamos pela transparência e foco total no seu
                        objetivo, temos diversos produtos que podem te ajudar a
                        melhorar de vida.
                    </p>
                    <div className={styles.womanAwards}>
                        <p>
                            <img src="/award1.svg" alt="" />
                            Você e seu sonho em 1° lugar.
                        </p>
                        <p>
                            <img src="/checkok.svg" alt="" />
                            Processo transparente, <br /> humanizado e seguro.
                        </p>
                    </div>
                    <div>
                        <Link
                            href={`${
                                router.pathname != "/" ? "./" : router.pathname
                            }#simule`}
                        >
                            <button
                                data-aos="fade-down"
                                data-aos-delay="50"
                                data-aos-duration="3000"
                            >
                                Entre em contato{" "}
                                <img src="arrow-right.svg" alt="" />
                            </button>
                        </Link>
                    </div>
                </div>
            </div>
        </>
    );
}
