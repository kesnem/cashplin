import { Card, CardProps } from './Card';
import styles from './Card.module.scss';

export function Card2({ handleClick }: CardProps) {
  return (
    <Card handleClick={handleClick}>
      <div>
        <img src="/card2icon.svg" alt="" className={styles.img2} />
      </div>
      <h3>
        Financiamento imobiliário
      </h3>
      <p>
        Em busca do financiamento para <br /> 
        sua casa dos sonhos, fale <br /> 
        conosco e compre já a sua casa <br /> própria.
      </p>
    </Card>
  );
}
