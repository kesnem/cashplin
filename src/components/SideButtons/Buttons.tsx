import styles from "./Buttons.module.scss";

const WhatsappButton = () => {
  return (
    <div>
      <img src="/whatsapp.svg" alt="Whatsapp" />
    </div>
  );
};

export const SideButtons = () => (
<div
    className={styles.buttons}
    onClick={() => {
      window.open(
        `https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER}?text=Olá,%20boa%20tarde.%20Tudo%20bem?`,
        "_blank"
      );
    }}
  >
    <WhatsappButton />
  </div>
);
