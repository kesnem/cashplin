// import Field from "../Fields";
import React, { BaseSyntheticEvent, useEffect, useState } from "react";
import Styles from "./Modal.module.scss";
import api from "../../services/api";
import { toast } from "react-toastify";
import * as yup from "yup";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { ptForm } from "yup-locale-pt";
import { phoneNumberMask } from "../FgtsSimulator/Input/masks";
import ModalSucess from "../ModalSucess";

yup.setLocale(ptForm);
interface IFormProps {
    email: string;
    phone: string;
    cpf: string;
}

const schema = yup.object({
    email: yup.string().email().required(),
    cpf: yup.string().min(10).required(),
    phone: yup.string().max(20).required(),
});

export default function Modal({ id, onClose = () => {} }) {
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<IFormProps>({
        resolver: yupResolver(schema),
    });

    const [isLoading, setIsLoading] = useState(false);
    const [showModal, setshowModal] = useState(false);

    async function onSubmit(data: IFormProps) {
        setIsLoading(true);

        const toastId = toast.loading("Enviando", {
            draggablePercent: 60,
        });

        try {
            setIsLoading(false);
            // eslint-disable-next-line @typescript-eslint/no-unused-vars
            data.cpf = data.cpf.replace(/[^\d]/gi, "");
            data.phone = data.phone.replace(/[^\d]/gi, "");

            const response = await api.post("simulations/payroll-linked", data);

            if (response.status === 400) {
                toast.update(toastId, {
                    render: response.data?.message,
                    type: "error",
                    isLoading: false,
                    autoClose: 5000,
                });
                return;
            }

            toast.update(toastId, {
                render: "Cadastro efetuado com sucesso! Entraremos em contato.",
                type: "success",
                isLoading: false,
                autoClose: 5000,
            });

            setTimeout(() => {
                handleShowModal();
            }, 5000);
        } catch (err) {
            toast.update(toastId, {
                render: "Erro no cadastro, tente novamente.",
                type: "error",
                isLoading: false,
                autoClose: 5000,
            });
            setshowModal(true);
        }
    }

    const handleOutsideClick = (e) => {
        if (e.target.id == id) {
            onClose();
        }
    };

    function handleShowModal() {
        setshowModal(true);
    }
    // setTimeout(() => {
    //   return
    // }, 15500)

    return (
        <div id={id} className={Styles.container} onClick={handleOutsideClick}>
            <div className={Styles.modal}>
                <div onClick={onClose} className={Styles.close}>
                    <img src="/closedModal.svg" alt="Modal fechar" />
                </div>
                <h1>Estamos quase lá!</h1>
                <h2>
                    Preencha os campos a baixo <br />
                    para entrarmos em contato
                </h2>
                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className={Styles.forms}
                    autoComplete="off"
                >
                    <div
                        className={`${Styles.camp} ${
                            errors?.email && Styles.error
                        }`}
                    >
                        <label htmlFor="email">E-mail</label>
                        <input id="email" type="email" {...register("email")} />

                        <span>{errors.email && errors.email?.message}</span>
                    </div>
                    <div
                        className={`${Styles.camp} ${
                            errors?.phone && Styles.error
                        }`}
                    >
                        <label htmlFor="phone">Telefone</label>
                        <input
                            id="phone"
                            maxLength={20}
                            {...register("phone")}
                            onChange={(e) =>
                                (e.target.value = phoneNumberMask(e))
                            }
                        />

                        <span>{errors?.phone && errors.phone?.message}</span>
                    </div>
                    <div
                        className={`${Styles.camp} ${
                            errors?.cpf && Styles.error
                        }`}
                    >
                        <label htmlFor="cpf">CPF</label>
                        <input
                            id="cpf"
                            type="text"
                            {...register("cpf")}
                            onKeyUp={(e: BaseSyntheticEvent) => {
                                e.target.value = e.target.value
                                    .replace(/\D/g, "")
                                    .replace(/(\d{3})(\d)/, "$1.$2")
                                    .replace(/(\d{3})(\d)/, "$1.$2")
                                    .replace(/(\d{3})(\d{1,2})/, "$1-$2")
                                    .replace(/(-\d{2})\d+?$/, "$1");
                            }}
                        />

                        <span>{errors.cpf && errors.cpf?.message}</span>
                    </div>
                    <button type="submit" className={Styles.btn}>
                        {isLoading ? (
                            <div className="spinner"></div>
                        ) : (
                            "Enviar cadastro"
                        )}
                    </button>
                </form>
                {showModal && (
                    <ModalSucess id={id} onClose={() => setshowModal(false)} />
                )}
            </div>
        </div>
    );
}
