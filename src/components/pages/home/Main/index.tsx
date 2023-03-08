import styles from "./main.module.scss";

import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";
import CarouselHome  from "../Carousel";

export function Main() {
  useEffect(() => {
    AOS.init();
  }, []);
  return (
    <>
      <div className={styles.container}>
        <div className={styles.main}>
          <CarouselHome />
        </div>
        <div
          className={styles.mainImg}
          data-aos="zoom-in-up"
          data-aos-delay="50"
          data-aos-duration="2500"
        >
          <img src="bannerHero.png" alt="BannerHero" />
        </div>
      </div>
    </>
  );
}
