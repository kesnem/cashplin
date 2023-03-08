import Field from "@/components/Fields";
import styles from "./admin.module.scss";
import { useEffect, useRef, useState } from "react";
import { toast } from "react-toastify";
import Lottie from "@/animations/lottie";
import animationData from "@/animations/error.json";
import { useRouter } from "next/router";
import { setUserPassword } from "@/services/requests/users";
import { withSSRGuest } from "@/hocs/noAuth2";
import { SEOAdmin } from "@/components/SEOAdmin";
import Link from "next/link";

export default function Recovery() {
    const containerRef = useRef(null);
    const [password, setPassword] = useState("");
    const [rePassword, setRePassword] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [success, setSuccess] = useState(false);

    const router = useRouter();
    const { token } = router.query;

    useEffect(() => {
        async function loadAnimation() {
            Lottie.loadAnimation({
                container: containerRef.current,
                animationData: success
                    ? await import("@/animations/success.json")
                    : animationData,
                loop: true,
            });
        }

        loadAnimation();
    }, [success]);

    function HandleSubmit(event) {
        event.preventDefault();

        const toastId = toast.loading("Enviando", {
            draggablePercent: 60,
        });

        if (password != rePassword) {
            toast.update(toastId, {
                render: "Senhas não coincidem.",
                type: "error",
                isLoading: false,
                autoClose: 5000,
            });

            return;
        }

        if (password.length < 6 || password.length > 32) {
            toast.update(toastId, {
                render: "Coloque uma senha segura. Com mínimo de 6 caract. e o máximo de 32 caract.",
                type: "error",
                isLoading: false,
                autoClose: 5000,
            });

            return;
        }

        setIsLoading(true);

        const request = setUserPassword({ token: token as string, password });

        request
            .then((response) => {
                setIsLoading(false);
                if (response.status != 204) {
                    const { message } = response.data;
                    toast.update(toastId, {
                        render: message,
                        type: "error",
                        isLoading: false,
                        autoClose: 3700,
                    });

                    return;
                }

                toast.update(toastId, {
                    render: "Sua senha foi alterada com sucesso!",
                    type: "success",
                    isLoading: false,
                    autoClose: 3700,
                });

                setSuccess(true);
            })
            .catch((e) => {
                const { data } = e?.message;
                return data;
            });
    }

    return (
        <>
            <div className={styles.mainLogin}>
                <SEOAdmin title="Alterar senha" />

                <img
                    src="/assets/horizontal.svg"
                    className={styles.logoHorizontal}
                    alt=""
                />

                <div id={styles.forgot} className={styles.login}>
                    {success && (
                        <>
                            <div
                                style={{ width: "200px" }}
                                ref={containerRef}
                            ></div>
                            <h4>Senha alterada com sucesso!</h4>
                        </>
                    )}

                    {!token && !success && (
                        <>
                            <div className={styles.closeModalToken}>
                                <Link href="/painel/forgot">
                                    <img src="/closeModalBlack.svg" />
                                </Link>
                            </div>

                            <div
                                style={{ width: "200px" }}
                                ref={containerRef}
                            ></div>
                            <h4>Oops, token inválido.</h4>
                        </>
                    )}

                    {token && !success && (
                        <h4 className={styles.title_reset_pass}>
                            Redefinir senha
                        </h4>
                    )}

                    <div className={styles.formLogin}>
                        <div id={styles.bar}></div>

                        {token && !success && (
                            <form onSubmit={HandleSubmit} action="">
                                <label htmlFor="password">
                                    Insira a nova senha
                                </label>
                                <Field
                                    min={6}
                                    max={32}
                                    id="password"
                                    type="text"
                                    name="password"
                                    onChange={(e) =>
                                        setPassword(e.target.value)
                                    }
                                    required
                                />

                                <label htmlFor="rpassword">
                                    Repita a nova senha
                                </label>
                                <Field
                                    min={6}
                                    id="rpassword"
                                    type="text"
                                    name="password"
                                    onChange={(e) =>
                                        setRePassword(e.target.value)
                                    }
                                    required
                                />

                                <div className={styles.formLinks}>
                                    <button type="submit">
                                        {isLoading ? (
                                            <div className="spinner"></div>
                                        ) : (
                                            "Salvar nova senha"
                                        )}
                                    </button>
                                </div>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </>
    );
}

export const getServerSideProps = withSSRGuest(async (ctx) => {
    return {
        props: {},
    };
});
