import { SEO, SideButtons } from "@/components";
import { Carrousel } from "@/components/Carrousel";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import styles from "./styles.module.scss";
import Link from "next/link";
import { useRouter } from "next/router";

export default function About() {
    const router = useRouter();
    return (
        <>
            <SEO title="Sobre" />
            <Header />
            <div className={styles.container}>
                <div
                    data-aos="flip-up"
                    data-aos-delay="50"
                    data-aos-duration="3000"
                    className={styles.bannerHero}
                >
                    <h1>Sobre nós</h1>
                    <p>
                        Somos a solução para você quando se trata da sua vida
                        financeira. Somos <br />
                        correspondente bancário de diversos bancos e estamos
                        aqui para te ajudar.
                        <br />
                        <br />
                        <p>
                            A prioridade é o seu sonho. Queremos te conhecer,
                            fale conosco agora!
                        </p>
                    </p>
                </div>
                <div className={styles.section1}>
                    <div
                        className={styles.mainImg}
                        data-aos="zoom-in"
                        data-aos-delay="50"
                        data-aos-duration="2500"
                    >
                        <img src="/mission.svg" alt="" />
                    </div>
                    <div className={styles.textSection1}>
                        <h1>Nossa missão</h1>
                        <p>
                            Nossa missão é melhorar a vida dos Brasileiros,
                            apoiando e lutando pelos seus sonhos. Como
                            correspondente bancário nós buscamos fazer a conexão
                            entre você e as instituições financeiras, sempre em
                            busca do melhor para você.
                        </p>
                    </div>
                </div>

                <div className={styles.section2}>
                    <div
                        className={styles.mainImg}
                        data-aos="zoom-in-up"
                        data-aos-delay="50"
                        data-aos-duration="2500"
                    >
                        <img src="/section2about.svg" alt="" />
                    </div>
                    <div className={styles.textSection2}>
                        <h1>Visão</h1>
                        <p>
                            Queremos ser o parceiro ideal para seus sonhos e
                            necessidades financeiras, <br />
                            acreditamos que podemos ajudar todos os Brasileiros
                            na sua caminhada.
                        </p>
                    </div>
                </div>

                {/* <div className={styles.section3}>
          <div
            className={styles.mainImg}
            data-aos="zoom-in-up"
            data-aos-delay="50"
            data-aos-duration="2500"
          >
            <img src="/section3about.svg" alt="" />
          </div>
          <div className={styles.textSection3}>
            <h1>Nossos objetivos</h1>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
              incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.
            </p>
            <div className={styles.contentText}>
              <div className={styles.textAward}>
                <img src="/award.svg" alt="" />
                <p>Lorem ipsum dolor sit amet, <br />
                  consectetur adipiscing elit, sed do<br />
                  eiusmod tempor incididunt ut labore.</p>
              </div>
              <div className={styles.textAward}>
                <img src="/award.svg" alt="" />
                <p>Lorem ipsum dolor sit amet, <br />
                  consectetur adipiscing elit, sed do<br />
                  eiusmod tempor incididunt ut labore.</p>
              </div>
            </div>
            <div className={styles.contentText}>
              <div className={styles.textAward}>
                <img src="/award.svg" alt="" />
                <p>Lorem ipsum dolor sit amet, <br />
                  consectetur adipiscing elit, sed do<br />
                  eiusmod tempor incididunt ut labore.</p>
              </div>
              <div className={styles.textAward}>
                <img src="/award.svg" alt="" />
                <p>Lorem ipsum dolor sit amet, <br />
                  consectetur adipiscing elit, sed do<br />
                  eiusmod tempor incididunt ut labore.</p>
              </div>
            </div>
          </div>
        </div> */}

                <div className={styles.valuesSection}>
                    <div className={styles.contentValues}>
                        <h1>Valores</h1>
                        <p>
                            Transparência para que você não tenha mais dúvidas.
                            Respeito para que possamos ser inspiradores para
                            outras empresas e pessoas. Dedicação para que nossa
                            missão não falhe e nossa visão seja única.
                        </p>
                    </div>
                    <div className={styles.imgValues}>
                        <img
                            src="/values.svg"
                            alt="ValoresIMG"
                            data-aos="flip-left"
                            data-aos-delay="50"
                            data-aos-duration="2500"
                        />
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
                            A Cashplin está aqui para que você consiga atingir
                            seus objetivos, <br />
                            estaremos o tempo todo lado a lado com você até o
                            final do processo, <br />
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
                                Simule Agora{" "}
                                <img src="arrow-right.svg" alt="" />
                            </button>
                        </Link>
                    </div>
                </div>
            </div>

            <Footer />
        </>
    );
}
