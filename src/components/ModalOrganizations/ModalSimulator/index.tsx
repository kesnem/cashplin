import Modal from "@/components/Modal";
import React, { MouseEventHandler, useContext, useState } from "react";
import Styles from "./ModalSimulator.module.scss";

type ButtonActions = {
  divComeBack?: MouseEventHandler<HTMLDivElement>;
};

export function ModalSimulator({ divComeBack }: ButtonActions) {
  const [isModalOpen, setIsModalOpen] = useState(false);


  const showModal = () => {
    setIsModalOpen(true);
  };

  return (
    <section id="1" className={Styles.container}>
      <div onClick={divComeBack} className={Styles.close}>
        {/* <span className={Styles.line}></span>
        <span className={Styles.line2}></span> */}
        <img src="/close-purple.svg" />
      </div>

      <aside className={Styles.left}>
        <header>
          <h2>Empréstimo Consiginado</h2>
          <p>Empréstimo Consiginado para {'organizationSelected'}</p>
        </header>
        <footer>
          <h3>De quanto você precisa?</h3>
          <div className={Styles.choece}>
            <button className={Styles.minusButton}>
              <div id={Styles.line1}></div>{" "}
            </button>
            <span>00,00</span>
            <button className={Styles.plusButton}>
              <span id={Styles.line2}></span>
            </button>
          </div>
        </footer>
      </aside>

      <aside className={Styles.right}>
        <div className={Styles.view}>
          <h4>85 parcelas de</h4>
          <strong>R$ 00,00</strong>
          <span>Taxa a partir de 1,97% ao mês</span>
          <button onClick={showModal}> Ver Proposta </button>
          {isModalOpen && (
            <Modal id={1} onClose={() => setIsModalOpen(false)} />
          )}
        </div>
      </aside>
    </section>
  );
}
