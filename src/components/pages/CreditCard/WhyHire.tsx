import styles from "./WhyHire.module.scss";

export const WhyHire = () => (
  <section className={styles.section}>
    <div className={styles.whyHire}>
      <div>
        <div data-aos="fade-in" data-aos-delay="50" data-aos-duration="3000">
          <h2>Porque contratar?</h2>
          <p>
            Por ser descontado o valor mínimo diretamente no contracheque, tem
            taxas de juros mais baratas que os cartões de créditos comuns. A
            diferença pode chegar a ser 5 vezes mais barata.
          </p>
        </div>
      </div>
    </div>
    <img
      data-aos="zoom-in-up"
      data-aos-delay="50"
      data-aos-duration="2500"
      src="/dinheiro-porcentagem.svg"
      alt="Imagem de um cifrão"
    />
  </section>
);
