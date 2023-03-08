import Field from "@/components/Fields";
import styles from "./admin.module.scss";
import { useRef, useState } from "react";
import Link from "next/link";
import { sendForgotPassword } from "@/services/requests/users";
import { toast } from "react-toastify";
import Lottie from "@/animations/lottie";
import animationData from "@/animations/emailSent.json";
import { withSSRGuest } from "@/hocs/noAuth2";
import { SEOAdmin } from "@/components/SEOAdmin";

export default function Forgot() {
    const [email, setEmail] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [success, setSuccess] = useState(false);

    const containerRef = useRef(null);

    function HandleSubmit(event) {
        event.preventDefault();

        setIsLoading(true);
        const request = sendForgotPassword({ email });

        request
            .then((response: any) => {
                setIsLoading(false);

                const { message } = response?.data;
                if (response?.status == 204) {
                    setSuccess(true);

                    Lottie.loadAnimation({
                        container: containerRef.current,
                        animationData,
                        loop: false,
                    });

                    return;
                }
                const toastId = toast.loading("Enviando", {
                    draggablePercent: 60,
                });

                toast.update(toastId, {
                    render: message,
                    type: "error",
                    isLoading: false,
                    autoClose: 5000,
                });
            })
            .catch((err) => {
                const { data } = err;
                return data;
            });
    }

    return (
        <>
            <div className={styles.mainLogin}>
                <SEOAdmin title="Esqueceu sua senha" />

                <img
                    src="/assets/horizontal.svg"
                    className={styles.logoHorizontal}
                    alt=""
                />
                <div id={styles.forgot} className={styles.login}>
                    <Link href="/painel">
                        <div id={styles.closeBtn}></div>
                    </Link>
                    <div style={{ width: "200px" }} ref={containerRef}></div>

                    {success && (
                        <p className={styles.send_email}>
                            {" "}
                            "Enviamos um e-mail com as informações para alterar
                            a sua senha. "
                        </p>
                    )}

                    {!success && (
                        <>
                            <h4>Redefinir Senha</h4>
                            <div className={styles.formLogin}>
                                <div id={styles.bar}></div>
                                <p>Insira seu email para redefinir senha</p>
                                <form onSubmit={HandleSubmit} action="">
                                    <label htmlFor="email">E-mail</label>
                                    <Field
                                        id="email"
                                        type="text"
                                        name="email"
                                        onChange={(e) =>
                                            setEmail(e.target.value)
                                        }
                                        required
                                    />
                                    <div className={styles.formLinks}>
                                        <button type="submit">
                                            {isLoading ? (
                                                <div className="spinner"></div>
                                            ) : (
                                                "Enviar"
                                            )}
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </>
                    )}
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
