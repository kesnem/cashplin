import Link from "next/link";
import styles from "./header.module.scss";

// Animate Scroll

import AOS from "aos";
import "aos/dist/aos.css";

import { useEffect, useState } from "react";
import ModalHeader from "../ModalHeader/Modal";
import { useRouter } from "next/router";
import { ActiveLinks } from "../ActiveLinks";

export default function Header() {
  const [showModal, setshowModal] = useState<boolean>(false);
  const router = useRouter();
  const handleShowModal = (): void => {
    setshowModal(true);
  };
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const handleCloseModal = (): void => {
    setshowModal(false);
  };


  return (
    <div
      data-aos="fade-in"
      data-aos-delay="50"
      data-aos-duration="2500"
      className={styles.container}
    >
      <div className={styles.linkMenu}>
        <Link href="#">
          <a onClick={handleShowModal}>
            <img src="Union.svg" alt="" />
          </a>
        </Link>
        {showModal && <ModalHeader onClose={() => setshowModal(false)} />}
      </div>
      <div
        data-aos="fade-right"
        data-aos-delay="50"
        data-aos-duration="2500"
        className={styles.nameLogo}
      >
        <Link href="/">
          <img src="logo-cash-plin.png" alt="" />
        </Link>
      </div>

      <div className={styles.headerLinks}>
        <span>
          <img className={styles.logo} src="logo-horizontal.svg" alt="" />
        </span>
        <span >
          <ActiveLinks href="/" activeClassName={styles.active}>
            <a>Início</a>
          </ActiveLinks>
        </span>
        <span>
          <ActiveLinks href="/sobre" activeClassName={styles.active}>
            <a>Sobre</a>
          </ActiveLinks>
        </span>
      <div>
        <Link
          href={`${router.pathname != "/" ? "./" : router.pathname}#simule`}
        >
          <button
            data-aos="fade-down"
            data-aos-delay="50"
            data-aos-duration="3000"
            className={styles.headerBtn}
          >
            Simule Agora <img src="arrow-right.svg" alt="" />
          </button>
        </Link>
      </div>
      </div>
    </div>
  );
}
