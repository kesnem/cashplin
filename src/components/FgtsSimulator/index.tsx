import React, { useState, useCallback, MouseEventHandler } from "react";
import Input from "@/components/FgtsSimulator/Input";
import Styles from "./Simulator.module.scss";

interface Text {
  title: string;
  description: string;
  plots?: string;
  rage?: string;
  comeBack?: MouseEventHandler<HTMLDivElement>;
  footerTitle?: string;
  currentTypeFooter?: boolean;
}

const Simulador: React.FC<Text> = ({ comeBack, ...props }: Text) => {
  // Usando o Hook useState para setar as variáveis de valor.
  // Ao clicar nos botões - ou + o valor de cout é mudado de acordo com o botão clicado.
  const [count, setCount] = useState({
    valueCount: Number,
  });

  // Esta função recebe os dados do input.
  const [user, setUser] = useState({
    value: "",
  });

  // Este use CallBack recebe os valores digitados no input.
  const handleInput = useCallback(
    (e: React.FormEvent<HTMLInputElement>) => {
      const valor = e.currentTarget.value;
      setUser({
        ...user,
        [e.currentTarget.name]: valor,
      });
      setCount({
        ...count,
        // valueCount: valor,
      });
    },
    [user, count]
  );
  return (
    <section className={Styles.container}>
      <div onClick={comeBack} className={Styles.close}>
        <img src="/close-purple.svg" alt="Close button" />
      </div>
      <aside className={Styles.left}>
        <header>
          <h2>{props.title}</h2>
          <p>{props.description}</p>
        </header>
        <footer>
          <h3>{props.footerTitle}</h3>
          {props.currentTypeFooter == true ? (
            <div className={Styles.choece}>
              <button className={Styles.sub}>
                <span className={Styles.line3}></span>
              </button>
              <span>
                <strong>
                  <Input
                    mask="currency"
                    type="text"
                    onKeyUp={handleInput}
                    placeholder="00,00"
                    onChange={handleInput}
                  />
                </strong>
              </span>
              <button className={Styles.add}>
                <span className={Styles.line4}></span>
                <span className={Styles.line5}></span>
              </button>
            </div>
          ) : (
            <span className={Styles.choece}>
              <strong>
                <Input type="date" className={Styles.inputDate} />
              </strong>
            </span>
          )}
        </footer>
      </aside>
      <aside className={Styles.right}>
        {props.currentTypeFooter === true ? (
          <div className={Styles.view}>
            <h4>{props.plots} parcelas de</h4>
            <strong>
              R${" "}
              <span>
                {/* {count.valueCount === '' ? '00,00' : count.valueCount} */}
              </span>
            </strong>
            <span>Taxa a partir de {props.rage}% ao mês</span>
            <button>ver proposta</button>
          </div>
        ) : (
          <div className={Styles.view}>
            <p>
              Antecipe seu saque aniversário com a gente, aqui você simula até
              quanto pode pegar
            </p>
            <button>ver proposta</button>
          </div>
        )}
      </aside>
    </section>
  );
};

export default Simulador;
