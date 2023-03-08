import { ProgressHTMLAttributes } from "react";

import styles from './progress.module.scss'

interface ProgressProps extends ProgressHTMLAttributes<HTMLProgressElement> {
    max: number;
    value: number;

}

export const ProgressBar = ({ value, max, ...rest }: ProgressProps) => {
    return (
        <div className={styles.barBackground}>
            <progress value={value} max={max} {...rest} className={styles.loading} />
        </div>
    )
}