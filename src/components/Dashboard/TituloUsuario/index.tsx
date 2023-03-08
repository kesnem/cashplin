import { ISimulationProps } from "@/services/requests/simulation";
import { useRouter } from "next/router";
import React, { BaseSyntheticEvent, useCallback } from "react";
import Style from "./styles.module.scss";

export default function TituloUsuario({
    numberOfPages,
    numberOfRegisters,
    actualPage,
    onUpdate,
    showFilter = true,
}: Omit<ISimulationProps, "simulations">) {
    const router = useRouter();
    const { cpf } = router.query || undefined;

    const getPage = useCallback((type: "back" | "next") => {
        let page;

        if (type == "back") {
            page = actualPage <= 0 ? actualPage : (actualPage -= 1);
        } else {
            page =
                actualPage >= numberOfPages ? numberOfPages : (actualPage += 1);
        }

        return page;
    }, []);

    return (
        <div className={Style.container}>
            <div className={Style.container_inputSearch}>
                <input type="search" />
                <button type="button">
                    <img src="/lupa.svg" alt="aa" />
                </button>
            </div>
            <div className={Style.containerGrid}>
                <div className={Style.containerHeader}>
                    <h2>
                        Lista de {showFilter ? "Usuários" : "Colaboradores"}
                    </h2>
                </div>

                {/* <div className={Style.searchGridArea}>
          <div className={Style.inputText}>
            <input
              type="text"
              placeholder={`${
                cpf ? cpf.toString() : `Insira o ${showFilter ? "CPF" : "nome"}`
              }`}
              onKeyUp={(e: BaseSyntheticEvent) => {
                if (e.target.value.trim().length > 0) {
                  onUpdate(e.target.value);
                }
              }}
            />
            <button>
              <img src={`/search.svg`} alt="Options" />
            </button>
          </div>
        </div> */}

                {showFilter && (
                    <div className={Style.list}>
                        <div className={Style.listStatus}>
                            <div className={Style.status}>
                                <span>Contratou</span>
                                <div
                                    id={Style.green}
                                    className={Style.colors}
                                ></div>
                            </div>
                            <div className={Style.status}>
                                <span>Negociando</span>
                                <div
                                    id={Style.yellow}
                                    className={Style.colors}
                                ></div>
                            </div>
                            <div className={Style.status}>
                                <span>Não Contratou</span>
                                <div
                                    id={Style.red}
                                    className={Style.colors}
                                ></div>
                            </div>
                            <div className={Style.status}>
                                <span>Simulou</span>
                                <div
                                    id={Style.grey}
                                    className={Style.colors}
                                ></div>
                            </div>
                        </div>
                    </div>
                )}
                <div className={Style.filter}>
                    <div className={Style.row}>
                        <div className={Style.inputArea}>
                            <label>Filtrar por:</label>
                            <select
                                onChange={(e) => {
                                    onUpdate(e.target.value, "status");
                                }}
                            >
                                {showFilter && (
                                    <>
                                        {/* <option value="3"> Simulou </option> */}
                                        <option value="2"> Contratado </option>
                                        <option value="1"> Negociando </option>
                                        <option value="0">
                                            {" "}
                                            Não Contratou{" "}
                                        </option>
                                    </>
                                )}
                                <option value="undefined" selected>
                                    Listar todos
                                </option>
                            </select>
                        </div>

                        <div className={Style.row}>
                            <div className={Style.paginationArea}>
                                <div
                                    className="arrow left"
                                    id={`${actualPage <= 0 && Style.disabled}`}
                                    onClick={() => {
                                        onUpdate(getPage("back"), "page");
                                    }}
                                ></div>
                                {numberOfRegisters <= 0 && <span>0 de 0</span>}
                                {numberOfRegisters > 0 && (
                                    <span>
                                        {actualPage + 1 ?? 0} de{" "}
                                        {numberOfPages ?? 0}
                                    </span>
                                )}
                                <div
                                    className="arrow right"
                                    id={`${
                                        actualPage + 1 >= numberOfPages &&
                                        Style.disabled
                                    }`}
                                    onClick={() => {
                                        onUpdate(getPage("next"), "page");
                                    }}
                                ></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
