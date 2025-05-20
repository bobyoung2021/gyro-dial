import React from 'react';
import styles from './Card.module.scss';
import { PitchIndicatorProps } from '../types';
import { useAtomValue } from 'jotai';
import { valueAtom } from './StateManager';



const PitchIndicator: React.FC<PitchIndicatorProps> = () => {
    const value = useAtomValue(valueAtom)
    // 确定符号
    const isNegative = value.pitchValue < 0;
    const absoluteValue = Math.abs(value.pitchValue);
    const isNegative2 = value.rollValue < 0;
    const absoluteValue2 = Math.abs(value.rollValue);

    return (
        <div className={styles.card}>
            <div className={styles.pitchIndicator}>
                <div className={styles.pitchLabel}>{value.pitchLabel}</div>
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
                <div className={styles.pitchLabel2}>{value.rollLabell}</div>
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