import PitchIndicator from './Card';
import styles from './Clock.module.scss';
import { Three } from './Three';

interface ClockProps {
    date: string,
    month: string,
    lunarDate: string, // 添加农历日期,
    weekday: string,
    hours: number,
    minutes: number,
    seconds: number,
}
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const Clock: React.FC<ClockProps> = (currentTime) => {

    // const {
    //     date,
    //     month,
    //     // lunarDate, // 添加农历日期,
    //     // weekday,
    //     hours,
    //     minutes,
    //     // seconds
    // } = currentTime;
    // 计算秒针旋转角度：每秒旋转 6 度
    // const secondRotation = seconds * 6;
    // const splineUrl = 'https://my.spline.design/plane-gPrjde9HnY0EVCDLcowwIe3p/'

    return (
        <div className={styles.container}>
            <div className={styles.background}
                children={
                    // <iframe src={splineUrl} frameBorder='0' width='100%' height='100%'></iframe>
                    <Three />
                }
            />
            {/* <div className={styles.mask} /> */}
            {/* <div className={styles.ring} >
                <div className={styles.ringShadow} />
                <div className={styles.blackRing} />
                <div className={styles.metalRing} />
            </div> */}
            <div className={styles.content}>
                {/* <PitchIndicator /> */}
                {/* <div className={styles.time}>
                    <div >{`${String(hours).padStart(2, '0')} : ${String(minutes).padStart(2, '0')}`}</div>
                    <div className={styles.date}>{`${month} ${date}`}</div>
                </div> */}
            </div>

        </div>
    );
}
export default Clock;