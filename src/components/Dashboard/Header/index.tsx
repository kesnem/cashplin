import { useAuth } from "@/hooks/useAuthContext";
import Link from "next/link";
import { useState } from "react";
import Style from "./styles.module.scss";

export default function DashboardHeader() {
    const { userData } = useAuth();
    const username = userData?.name;
    const position = userData?.position;
    const [openMenu, setOpenMenu] = useState(false);
    const [profileOpen, setProfileOpen] = useState(false);
    const [inactive, setInactive] = useState<boolean>(true);

    return (
        <header className={Style.dashboardHeader}>
            <div
                id={Style.logo}
                onClick={() => (window.location.href = "/dashboard")}
            ></div>

            <div className={Style.container_inputSearch}>
                <input type="search" />
                <button type="button">
                    <img src="/lupa.svg" alt="aa" />
                </button>
            </div>

            <button
                className={Style.button_menu_hamburguer_mobile}
                onClick={() => setOpenMenu(!openMenu)}
            >
                <img src="/menu-hamburger.svg" alt="" />
            </button>

            {openMenu && (
                <>
                    <div
                        className={Style.overlay}
                        onClick={() => setOpenMenu(!openMenu)}
                    ></div>

                    <div className={Style.menu_hamburguer_mobile}>
                        <ul>
                            <li>
                                <div
                                    className={Style.avatarContent_mobile}
                                    onClick={() =>
                                        setProfileOpen((prev) => !prev)
                                    }
                                >
                                    <div className={Style.avatarIcon}>
                                        <img
                                            src={
                                                userData?.avatarUrl
                                                    ? userData?.avatarUrl
                                                    : "/img_profile.svg"
                                            }
                                        />
                                    </div>
                                    <span>{username}</span>
                                </div>
                            </li>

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
                                                Lista de usuários
                                            </span>
                                        )}
                                    </div>
                                </Link>
                                Início
                            </li>

                            {userData?.role != "editor" && (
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
                                                <span
                                                    className={Style.nameItem}
                                                >
                                                    Tabela de Simuladores
                                                </span>
                                            )}
                                        </div>
                                    </Link>
                                    Sobre
                                </li>
                            )}

                            {userData?.role != "super" && (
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
                                                <span
                                                    className={Style.nameItem}
                                                >
                                                    Lista de colaboradores
                                                </span>
                                            )}
                                        </div>
                                    </Link>
                                    Simular
                                </li>
                            )}

                            {userData?.role != "super" && (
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
                                    Simular
                                </li>
                            )}

                            <li>
                                <Link href="/admin/logout">
                                    <div className={Style.sideMenuFooter}>
                                        <img src="/sair-dashboard.svg" alt="" />
                                        {!inactive && <span>Sair</span>}
                                    </div>
                                </Link>
                            </li>
                        </ul>
                    </div>
                </>
            )}

            <div
                className={Style.avatarContent}
                onClick={() => setProfileOpen((prev) => !prev)}
                id={`${profileOpen && Style.active}`}
            >
                <span>{username}</span>

                <div className={Style.avatarIcon}>
                    <img src={userData?.avatarUrl} />
                </div>

                <div
                    className={Style.profileOptions}
                    id={`${profileOpen && Style.open}`}
                >
                    <div className={Style.profileUserInfo}>
                        <span>{username}</span>
                        <p>{position}</p>
                    </div>
                    <div className={Style.profileEdit}>
                        <h4>Conta</h4>

                        <Link href="/dashboard/profile/user">
                            <a>Alterar dados</a>
                        </Link>

                        <Link href="/dashboard/profile/password">
                            <a>Alterar senha</a>
                        </Link>
                        <Link href="/painel/logout">
                            <a>Sair</a>
                        </Link>
                    </div>
                </div>
            </div>
        </header>
    );
}
