import Field from "@/components/Fields";
import styles from "./admin.module.scss";
import Link from "next/link";
import { tryLogin } from "@/services/login";
import { BaseSyntheticEvent, useCallback, useRef, useState } from "react";
import { useAuth } from "@/hooks/useAuthContext";
import { toast } from "react-toastify";
import { withSSRGuest } from "@/hocs/noAuth2";
import { SEOAdmin } from "@/components/SEOAdmin";

export default function Admin() {
    const { signInUser } = useAuth();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const loginRef = useRef<HTMLDivElement>();

    const removeAnimation = useCallback(() => {
        loginRef.current.id = ``; // reset animation
    }, []);

    const changeInputValue = useCallback((e: BaseSyntheticEvent) => {
        switch (e.target.name) {
            case "email":
                setEmail(e.target.value);
                break;
            case "password":
                setPassword(e.target.value);
                break;
        }
    }, []);

    const HandleSubmit = useCallback(
        (e: BaseSyntheticEvent) => {
            e.preventDefault();
            setIsLoading(true);
            const request = tryLogin({ email, password });

            request
                .then((response: any) => {
                    setIsLoading(false);

                    const toastId = toast.loading("Enviando", {
                        draggablePercent: 60,
                    });

                    if (response?.status !== 200) {
                        const { message } = response?.data;

                        toast.update(toastId, {
                            render: message,
                            type: "error",
                            isLoading: false,
                            autoClose: 5000,
                        });

                        return;
                    }

                    const { token, user } = response.data;

                    signInUser({ token, user });

                    toast.update(toastId, {
                        render: "Seja bem-vindo(a)",
                        type: "success",
                        isLoading: false,
                        autoClose: 5000,
                    });

                    window.location.href = "/dashboard";
                })
                .catch((err) => {
                    const { data } = err;
                    return data;
                });
        },
        [email, password]
    );

    return (
        <>
            <SEOAdmin title="Login" />
            <div className={styles.mainLogin}>
                <div
                    ref={loginRef}
                    className={styles.login}
                    onAnimationEnd={removeAnimation}
                >
                    <div className={styles.containerImageLogo}>
                        <img src="logo-cashplin.svg" alt="" />
                    </div>

                    <div className={styles.formLogin}>
                        <form onSubmit={HandleSubmit}>
                            <label htmlFor="email">E-mail</label>
                            <Field
                                id="email"
                                type="text"
                                name="email"
                                onChange={changeInputValue}
                                required
                            />
                            <label htmlFor="password">Senha</label>
                            <Field
                                id="password"
                                type="password"
                                name="password"
                                autoComplete="off"
                                onChange={changeInputValue}
                                required
                            />
                            <div className={styles.formLinks}>
                                <Link href="/painel/forgot">
                                    <a>Esqueci a senha</a>
                                </Link>
                                <button type="submit">
                                    {isLoading ? (
                                        <div className="spinner"></div>
                                    ) : (
                                        "Entrar"
                                    )}
                                </button>
                            </div>
                        </form>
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
