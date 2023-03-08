import { MouseEventHandler, ReactNode } from 'react';
import styles from './Card.module.scss';

export type CardProps = {
  children?: ReactNode;
  handleClick?: MouseEventHandler<HTMLDivElement>;
};

export function Card({ children, handleClick }: CardProps) {
  return (
    <div onClick={handleClick} className={styles.container}>
      {children}
      <div className={styles.divBtn}>
        <button>Simule agora <img src="arrow-right.png" alt="" /></button>
      </div>
    </div>
  );
}
