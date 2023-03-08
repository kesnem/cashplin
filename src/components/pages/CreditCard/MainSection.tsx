import styles from "./MainSection.module.scss";
import "aos/dist/aos.css";

type Props = {
  handleHireButton: () => void;
};

export const MainSection = ({ handleHireButton }: Props) => (
  <div className={styles.flex}>
    <section className={styles.section}>
      <img
        data-aos="zoom-in-up"
        data-aos-delay="50"
        data-aos-duration="2500"
        src="/credit-card.svg"
        alt="Cartão de crédito"
      />
      <main data-aos="fade-in" data-aos-delay="50" data-aos-duration="3000">
        <h1>O que é cartão de crédito consignado?</h1>
        <div>
          <p>
            O cartão de crédito consignado é aquele em que o valor mínimo da
            fatura é descontado automaticamente do contracheque ou benefício
            INSS.
          </p>
          <div
            className={styles.btnMain}
            data-aos="fade-up"
            data-aos-delay="80"
            data-aos-duration="3000"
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
        </div>
      </main>
    </section>
  </div>
);
