import { useEffect, useState } from "react";
import { useWindowDimensions } from "@/hooks";
import styles from "./Benefits.module.scss";

type CheckProps = {
  url: string;
};
const Check = ({ url }: CheckProps) => {
  return <img src={url} alt="Check icon" />;
};

type Props = {
  handleHireButton: () => void;
};

type PossibleCheck = "check.svg" | "checkpurple.svg";

export const Benefits = ({ handleHireButton }: Props) => {
  const [url, setUrl] = useState<PossibleCheck>("check.svg");
  const { width } = useWindowDimensions();

  useEffect(() => {
    if (width > 768) {
      setUrl("check.svg");
    } else {
      setUrl("checkpurple.svg");
    }
  }, [width]);

  return (
    <>
      <section className={styles.section}>
        <div className={styles.img}>
          <img
            data-aos="zoom-in-up"
            data-aos-delay="50"
            data-aos-duration="2500"
            src="/homem-celular.svg"
            alt="Homem com celular"
          />
        </div>
        <div
          data-aos="fade-in"
          data-aos-delay="50"
          data-aos-duration="3000"
          className={styles.benefits}
        >
          <div>
            <h2>Quais são as vantagens?</h2>
            <div className={styles.list}>
              <div>
                <Check url={url} />
                <span>
                  {" "}
                  Sem anuidade ou taxa <br /> de manutenção
                </span>
              </div>
              <div>
                <Check url={url} /> <span> Sem consulta SPC SERASA</span>
              </div>
              <div>
                <Check url={url} />
                <span>
                  {" "}
                  Limite até o dobro <br /> do seu salario
                </span>
              </div>
              <div>
                <Check url={url} />
                <span>
                  {" "}
                  Taxa de juros a partir de <br /> 3,99% ao mês
                </span>
              </div>
              <div>
                <Check url={url} />
                <span> Até 45 dias para pagar</span>
              </div>
              <div>
                <Check url={url} /> <span> Sem multa por atraso</span>
              </div>
            </div>
          </div>
        </div>
      </section>
      <div
        className={styles.btn}
        data-aos="zoom-in-up"
        data-aos-delay="50"
        data-aos-duration="1500"
      >
        <button
          onClick={() => {
            window.open(
              `https://wa.me/${process.env.WHATSAPP_NUMBER}?text=Olá,%20boa%20tarde.Tudo%20bem?`,
              "_blank"
            );
          }}
        >
          Contrate agora
        </button>
      </div>
    </>
  );
};
