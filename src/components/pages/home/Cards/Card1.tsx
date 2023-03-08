import { Card, CardProps } from './Card';
import styles from './Card.module.scss';

export function Card1({ handleClick }: CardProps) {
  return (
    <Card handleClick={handleClick}>
      <div>
        <img src="/card1icon.svg" alt="" className={styles.img1} />
      </div>
      <h3>
        Crédito consignado
      </h3>
      <div>
        <p>
          Precisando quitar aquelas dívidas <br />
          ou até mesmo fazer a viagem dos <br />
          sonhos, o crédito consignado <br />
          pode ser a solução, viajar para <br />
          onde quiser ou quitar aquela <br />
          dívida que só dá dor de cabeça. <br />
          Fale conosco agora e faça o seu <br />
          empréstimo.
        </p>
      </div>
    </Card>
  );
}
