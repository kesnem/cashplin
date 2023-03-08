import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css"; // requires a loader
import styles from "./styles.module.scss";
import Link from "next/link";
import { useRouter } from "next/router";
import { memo, useState } from "react";
import { renderMatches } from "react-router-dom";

const CarouselHome = () => {
    const router = useRouter();

    return (
        <div>
            <Carousel autoPlay={true} infiniteLoop={true} showThumbs={false}>
                <div className={styles.container}>
                    <div className={styles.spans}>
                        <span>
                            #Vemser
                            <img src="/logo-cash-plin.png" alt="" />
                        </span>
                    </div>
                    <h1>Crédito imobiliário</h1>
                    <p>
                        Precisando quitar aquelas dívidas ou até mesmo fazer a
                        viagem dos sonhos, o crédito consignado pode ser a
                        solução, viajar para onde quiser ou quitar aquela dívida
                        que só dá dor de cabeça. Fale conosco agora e faça o seu
                        orçamento!
                    </p>
                    <div
                        className={styles.btn}
                        onClick={() => router.push("/#simule")}
                    >
                        <button>Saiba mais </button>
                        <img src="/arrow-right.svg" alt="" />
                    </div>
                </div>
                <div className={styles.container}>
                    <div className={styles.spans}>
                        <span>
                            #Vemser
                            <img src="/logo-cash-plin.png" alt="" />
                        </span>
                    </div>

                    <h1>Financiamento Imobiliário</h1>
                    <p>
                        Em busca da casa nova? A Cashplin pode te ajudar! <br />
                        Dá um alô pra gente, chama no direct ou preenche o{" "}
                        <br />
                        nosso formulário que entramos em contato com você.
                    </p>
                    <div
                        className={styles.btn}
                        onClick={() => router.push("/#simule")}
                    >
                        <button>Saiba mais </button>
                        <img src="/arrow-right.svg" alt="" />
                    </div>
                </div>
                <div className={styles.container}>
                    <div className={styles.spans}>
                        <span>
                            #<img src="/logo-cash-plin.png" alt="" />
                        </span>
                    </div>
                    <h1>Consórcios </h1>
                    <p>
                        Casa ou carro, o que você quer primeiro? <br />
                        Com consórcios você já começa a pagar <br />
                        seu novo bem e logo pode ser contemplado <br />
                        para realizar seu sonho.
                    </p>
                    <div
                        className={styles.btn}
                        onClick={() => router.push("/#simule")}
                    >
                        <button>Saiba mais </button>
                        <img src="/arrow-right.svg" alt="" />
                    </div>
                </div>
            </Carousel>
        </div>
    );
};
export default memo(CarouselHome);
