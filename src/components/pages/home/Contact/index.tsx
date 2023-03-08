import Fields from "@/components/Fields";
import Link from "next/link";
// import { api } from '@/services';
import { FormEvent, useCallback, useState } from "react";
import styles from "./contact.module.scss";

export const Contact = () => {
    const [nameSurname, setNameSurname] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [products, setProducts] = useState("");

    const handleSubmit = useCallback(
        (event: FormEvent) => {
            event.preventDefault();
            const data = {
                nameSurname,
                email,
                phone,
                products,
            };

            console.log({ nameSurname, email, phone, products });
            // api.post('/', data)

            clearFields();
            // e.target.reset()
        },
        [nameSurname, email, phone, products]
    );

    function clearFields() {
        setNameSurname("");
        setEmail("");
        setPhone("");
        setProducts("");
    }

    return (
        <div className={styles.container}>
            <h1>Entre em Contato</h1>
            <div className={styles.content}>
                <div className={styles.contentLeft}>
                    <Link href="https://www.instagram.com/cashplin">
                        <a target="_blank">
                            <p>
                                <img src="insta-icon.svg" alt="Instagran" />{" "}
                                @cashplin
                            </p>
                        </a>
                    </Link>
                    <Link href="https://www.instagram.com/cashplin">
                        <a target="_blank">
                            <p>
                                <img src="facebook-icon.svg" alt="Instagran" />{" "}
                                @cashplin
                            </p>
                        </a>
                    </Link>
                    <p>
                        <img src="phone.svg" alt="Phone" /> (11)93439-5456
                    </p>

                    {/* <p><img src="location.svg" alt="Instagran" /> Endereço</p> */}
                </div>
                <div className={styles.contentRight}>
                    <form action="" onSubmit={handleSubmit}>
                        <h2>Preencha os campos abaixo:</h2>
                        <div className={styles.rows}>
                            <label htmlFor="name">
                                Nome e sobrenome:
                                <Fields
                                    type="text"
                                    name="nameSurname"
                                    placeholder="Digite Nome e Sobrenome"
                                    id="name"
                                    value={nameSurname}
                                    onChange={(event) =>
                                        setNameSurname(event.target.value)
                                    }
                                />
                            </label>
                            <label htmlFor="2">
                                E-mail:
                                <Fields
                                    type="text"
                                    name="email"
                                    placeholder="Digite seu E-mail"
                                    id="2"
                                    value={email}
                                    onChange={(event) =>
                                        setEmail(event.target.value)
                                    }
                                />
                            </label>
                        </div>
                        <div className={styles.rows}>
                            <label htmlFor="3">
                                Telefone:
                                <Fields
                                    type="text"
                                    name="phone"
                                    placeholder="Digite seu Telefone"
                                    id="3"
                                    value={phone}
                                    onChange={(event) =>
                                        setPhone(event.target.value)
                                    }
                                />
                            </label>
                            <label htmlFor="4">
                                Produtos:
                                <select
                                    id="4"
                                    name="products"
                                    value={products}
                                    onChange={(event) =>
                                        setProducts(event.target.value)
                                    }
                                >
                                    <option style={{ display: "none" }}>
                                        {" "}
                                        --Selecione o produto--{" "}
                                    </option>
                                    <option value="Empréstimo consignado">
                                        Empréstimo consignado
                                    </option>
                                    <option value="Financiamento imobiliário">
                                        Financiamento imobiliário
                                    </option>
                                    <option value="Consórcio">Consórcio</option>
                                </select>
                            </label>
                        </div>
                        <button type="submit">Enviar</button>
                    </form>
                </div>
            </div>
        </div>
    );
};
