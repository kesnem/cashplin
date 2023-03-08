import { Card, CardProps } from "./Card";
import styles from "./Card.module.scss";

export function Card3({ handleClick }: CardProps) {
    return (
        <Card handleClick={handleClick}>
            <div>
                <img src="/card3icon.svg" alt="" className={styles.img3} />
            </div>
            <h3>Consórcios</h3>
            <p>
                Seja sua casa ou seu veículo,
                <br />
                pague mensalmente pelo seu <br />
                bem e receba sua carta de <br />
                crédito com os nossos consórcio <br />
                imobiliário ou veicular.
            </p>
        </Card>
    );
}
