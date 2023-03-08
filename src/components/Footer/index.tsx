import Style from "./styles.module.scss";
import Link from "next/link";
// Animate Scroll

import AOS from "aos";
import "aos/dist/aos.css";
import { MouseEventHandler, useEffect } from "react";

export default function Footer() {
    useEffect(() => {
        AOS.init();
    }, []);

    function pageUp() {
        return window.scrollTo(0, 0);
    }

    return (
        <div>
            <footer
                data-aos="fade-in"
                data-aos-delay="50"
                data-aos-duration="2500"
                className={Style.container}
            >
                <div className={Style.contact}>
                    <Link href="/">
                        <a>
                            <img
                                src="/logo-cash-plin.png"
                                className={Style.logo}
                                alt="logo-cashplin"
                            />
                        </a>
                    </Link>
                </div>

                <div className={Style.containerProducedBy}>
                    <div className={Style.kmv}>
                        <p>
                            Copyright © 2022 Cashplin - Todos os Direitos
                            Reservados{" "}
                        </p>

                        <div className={Style.arrowFooter} onClick={pageUp}>
                            <img src="/arrow.svg" alt="" />
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
}
