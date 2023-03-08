import styles from "./styles.module.scss";
import React, { BaseSyntheticEvent, useRef, useState } from "react";
import { SEO } from "@/components";
import Field from "@/components/Fields";
import { toast } from "react-toastify";
import api from "@/services/api";
import { withSSRAuth } from "@/hocs/withAuth";

interface IResponseDTO {
    email?: string;
    password?: string;
    message?: string;
}

export default function RegisterUser() {
    const contentCopyRef = useRef<HTMLDivElement>();

    const [copied, setCopied] = useState(false);
    const [isSuccess, setIsSuccess] = useState<IResponseDTO>({});
    const [isLoading, setIsLoading] = useState(false);

    async function copyDivToClipboard() {
        const { innerText } = contentCopyRef.current;
        setCopied(true);

        setTimeout(() => {
            setCopied(false);
        }, 1500);

        if ("clipboard" in navigator) {
            return await navigator.clipboard.writeText(innerText);
        } else {
            return document.execCommand("copy", true, innerText);
        }
    }

    function handleSubmit(e: BaseSyntheticEvent) {
        e.preventDefault();

        const { email, sendOnEmailCheckbox, username, roleName, role } =
            e.target;
        const nameValue = username?.value;
        const emailValue = email?.value;
        const roleNameValue = roleName?.value;
        const roleValue = role?.value;
        const sendOnEmailValue = sendOnEmailCheckbox?.checked;

        const toastId = toast.loading("Enviando", {
            draggablePercent: 60,
        });

        if (emailValue.trim().length <= 1) {
            toast.update(toastId, {
                render: "Insira um email válido.",
                type: "error",
                isLoading: false,
                autoClose: 5000,
            });

            return;
        }

        if (nameValue.trim().length <= 6) {
            toast.update(toastId, {
                render: "Insira um nome válido. Com mínimo de 6 caract. e o máximo de 32 caract.",
                type: "error",
                isLoading: false,
                autoClose: 5000,
            });

            return;
        }

        setIsLoading(true);

        const request = api.post<IResponseDTO>("/users", {
            name: nameValue,
            email: emailValue,
            role: roleValue,
            sendPasswordViaEmail: sendOnEmailValue,
            position: roleNameValue,
        });

        request
            .then((response) => {
                setIsLoading(false);
                if (response.status != 200) {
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
                    render: "Cadastro efetuado com sucesso!",
                    type: "success",
                    isLoading: false,
                    autoClose: 3700,
                });

                setIsSuccess({
                    email: response.data?.email,
                    password: response.data?.password,
                });
            })
            .catch((e) => {
                const { data } = e?.message;
                return data;
            });
    }

    return (
        <>
            <SEO title="Registrar usuário" />
            <div className={styles.mainLogin}>
                <img
                    src="/assets/horizontal.svg"
                    className={styles.logoHorizontal}
                    alt=""
                />
                <div id={styles.forgot} className={styles.login}>
                    <div style={{ width: "200px" }}></div>

                    <h4>Cadastrar novo colaborador</h4>
                    <div className={styles.formLogin}>
                        <div id={styles.bar}></div>
                        {Object.keys(isSuccess).length <= 0 && (
                            <>
                                <p>Será gerado login e senha</p>
                                <form action="" onSubmit={handleSubmit}>
                                    <label htmlFor="username">
                                        Nome do colaborador
                                    </label>
                                    <Field
                                        id="username"
                                        type="text"
                                        name="username"
                                        required
                                    />

                                    <label htmlFor="email">
                                        E-mail colaborador
                                    </label>
                                    <Field
                                        id="email"
                                        type="text"
                                        name="email"
                                        required
                                    />

                                    <label htmlFor="roleName">Cargo</label>
                                    <Field
                                        id="roleName"
                                        type="text"
                                        name="roleName"
                                        required
                                    />

                                    <label htmlFor="role">Função</label>
                                    <select id="role" name="role" required>
                                        <option value="editor">Editor</option>
                                        <option value="admin">Admin</option>
                                    </select>

                                    <div className={styles.round}>
                                        <input
                                            type="checkbox"
                                            name="sendOnEmailCheckbox"
                                            id="sendOnEmailCheckbox"
                                        />
                                        <label htmlFor="defaultChecked" />

                                        <span className={styles.sendEmail}>
                                            Enviar por email
                                        </span>
                                    </div>
                                    <div className={styles.formLinks}>
                                        <button type="submit">
                                            {isLoading ? (
                                                <div className="spinner"></div>
                                            ) : (
                                                "Gerar"
                                            )}
                                        </button>
                                    </div>
                                </form>
                            </>
                        )}

                        {Object.keys(isSuccess).length > 0 && (
                            <>
                                <div ref={contentCopyRef}>
                                    <p>Login: {isSuccess.email}</p>
                                    <p>Senha: {isSuccess.password}</p>
                                </div>
                                <div className={styles.formLinks}>
                                    <button
                                        type="submit"
                                        onClick={copyDivToClipboard}
                                    >
                                        {copied ? "Copiado!" : "Copiar"}
                                    </button>
                                </div>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </>
    );
}

export const getServerSideProps = withSSRAuth(async (ctx) => {
    return {
        props: {},
    };
});
