import Style from "./styles.module.scss";
import Link from "next/link";
import React, { useCallback, useState } from "react";
import { useAuth } from "@/hooks/useAuthContext";

export default function Sidebar() {
    // constante pra mudar o className do SideMenu
    const { userData } = useAuth();
    const [inactive, setInactive] = useState<boolean>(true);

    const changeMenu = useCallback(() => {
        setInactive(!inactive);
    }, [inactive]);

    return (
        <div>
            <div
                className={`${Style.sideMenu} ${
                    inactive ? Style.inactive : ""
                }`}
            >
                {/* <div className={Style.topSection}>
                    {inactive ? (
                        <>
                            <div className={Style.logo} onClick={changeMenu}>
                                <img src="/sideBar/menu.svg" alt="" />
                            </div>
                        </>
                    ) : (
                        <div
                            onClick={changeMenu}
                            className={Style.toggleMenuBtn}
                        >
                            <img src="/x.svg" />
                        </div>
                    )}
                </div> */}

                <div className={Style.mainMenu}>
                    {!inactive && (
                        <img
                            src="/horizontal.svg"
                            width="100"
                            height="100"
                            alt=""
                        />
                    )}
                    <ul>
                        <li>
                            <Link href="/dashboard">
                                <div className={Style.menuItem}>
                                    <div className={Style.menuIcon}>
                                        <img
                                            src="/sideBar/listaSimulacoes.svg"
                                            alt=""
                                        />
                                    </div>
                                    {!inactive && (
                                        <span className={Style.nameItem}>
                                            Lista de Usuários
                                        </span>
                                    )}
                                </div>
                            </Link>
                        </li>

                        {/* {userData?.role != "editor" && ( */}
                        <li>
                            <Link href="/dashboard/simuladores">
                                <div className={Style.menuItem}>
                                    <div className={Style.menuIcon}>
                                        <img
                                            src="/sideBar/tabelaSimulador.svg"
                                            alt=""
                                        />
                                    </div>
                                    {!inactive && (
                                        <span className={Style.nameItem}>
                                            Tabela de Simuladores
                                        </span>
                                    )}
                                </div>
                            </Link>
                        </li>
                        {/* )} */}

                        {/* {userData?.role != "super" && ( */}
                        <li>
                            <Link href="/dashboard/register">
                                <div className={Style.menuItem}>
                                    <div className={Style.menuIcon}>
                                        {" "}
                                        <img
                                            src="/sideBar/addColaborador.svg"
                                            alt=""
                                        />
                                    </div>
                                    {!inactive && (
                                        <span className={Style.nameItem}>
                                            Lista de colaboradores
                                        </span>
                                    )}
                                </div>
                            </Link>
                        </li>
                        {/* )} */}

                        {/* {userData?.role != "super" && ( */}
                        <li>
                            <Link href="/dashboard/users">
                                <div className={Style.menuItem}>
                                    <div className={Style.menuIcon}>
                                        {" "}
                                        <img
                                            src="/sideBar/listaDeColaboradores.svg"
                                            alt=""
                                        />
                                    </div>
                                    {!inactive && (
                                        <span className={Style.nameItem}>
                                            Lista de colaboradores
                                        </span>
                                    )}
                                </div>
                            </Link>
                        </li>
                        {/* )} */}

                        {/* {userData?.role == "super" && (
                            <>
                                <li>
                                    <Link href="/dashboard/register">
                                        <div className={Style.menuItem}>
                                            <div className={Style.menuIcon}>
                                                <img
                                                    src="/sideBar/addColaborador.svg"
                                                    alt=""
                                                />
                                            </div>
                                            {!inactive && (
                                                <span
                                                    className={Style.nameItem}
                                                >
                                                    Adicionar colaborador
                                                </span>
                                            )}
                                        </div>
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/dashboard/users">
                                        <div className={Style.menuItem}>
                                            <div className={Style.menuIcon}>
                                                {" "}
                                                <img
                                                    src="/sideBar/listaDeColaboradores.svg"
                                                    alt=""
                                                />
                                            </div>
                                            {!inactive && (
                                                <span
                                                    className={Style.nameItem}
                                                >
                                                    Lista de colaboradores
                                                </span>
                                            )}
                                        </div>
                                    </Link>
                                </li>
                            </>
                        )} */}
                    </ul>
                </div>
                <Link href="/painel/logout">
                    <div className={Style.sideMenuFooter}>
                        <img src="/sair-dashboard.svg" alt="" />
                        {!inactive && <span>Sair</span>}
                    </div>
                </Link>
            </div>
        </div>
    );
}
