import React from 'react';
import styles from './Card.module.scss';

interface PitchIndicatorProps {
    value?: number;
    label?: string;
    value2?: number;
    labell2?: string
}

const PitchIndicator: React.FC<PitchIndicatorProps> = ({
    value = -7,
    label = 'Pitch',
    value2 = 19,
    labell2 = 'Roll',
}) => {
    // 确定符号
    const isNegative = value < 0;
    const absoluteValue = Math.abs(value);
    const isNegative2 = value2 < 0;
    const absoluteValue2 = Math.abs(value2);

    return (
        <div className={styles.card}>
            <div className={styles.pitchIndicator}>
                <div className={styles.pitchLabel}>{label}</div>
                <div className={styles.pitchValue}>
                    <div className={`${styles.corner} ${styles.topLeft}`}></div>
                    <div className={`${styles.corner} ${styles.topRight}`}></div>
                    <div className={`${styles.corner} ${styles.bottomLeft}`}></div>
                    <div className={`${styles.corner} ${styles.bottomRight}`}></div>

                    <div className={styles.valueContainer}>
                        {isNegative && <span className={styles.minusSign}>-</span>}
                        <span className={styles.numberValue}>{absoluteValue}</span>
                        <span className={styles.degreeSymbol}>°</span>
                    </div>
                </div>
            </div>
            <div className={styles.pitchIndicator}>
                <div className={styles.pitchLabel2}>{labell2}</div>
                <div className={styles.pitchValue}>
                    <div className={`${styles.corner} ${styles.topLeft}`}></div>
                    <div className={`${styles.corner} ${styles.topRight}`}></div>
                    <div className={`${styles.corner} ${styles.bottomLeft}`}></div>
                    <div className={`${styles.corner} ${styles.bottomRight}`}></div>

                    <div className={styles.valueContainer}>
                        {isNegative2 && <span className={styles.minusSign}>-</span>}
                        <span className={styles.numberValue}>{absoluteValue2}</span>
                        <span className={styles.degreeSymbol}>°</span>
                    </div>
                </div>
            </div>
        </div>);
};

export default PitchIndicator;