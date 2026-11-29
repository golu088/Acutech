import * as React from 'react';
import { Box, SxProps, Theme } from '@mui/system';
import { motion, useAnimation } from 'framer-motion';

interface CountTimerCircleATProps {
    duration?: number;
    colors?: string[];
    colorsTime?: number[];
    size?: 'xs' | 'sm' | 'md' | 'lg';
    sx?: SxProps<Theme>;
}

const sizeMap = {
    xs: 30,
    sm: 40,
    md: 50,
    lg: 60,
};

const CountTimerCircleAT: React.FC<CountTimerCircleATProps> = ({
    duration,
    colors,
    colorsTime,
    size,
    sx,
}) => {
    const finalDuration = duration ?? 600;
    const finalColors = colors ?? ['#ADD8E6', '#FFFFE0', '#FFB6C1', '#FFE4B5'];
    const finalColorsTime = colorsTime ?? [600, 420, 180, 0];
    const finalSize = size ?? 'sm';

    const [remainingTime, setRemainingTime] = React.useState<number>(finalDuration);
    const [color, setColor] = React.useState<string>(finalColors[0]);
    const timerRef = React.useRef<NodeJS.Timeout | null>(null);

    const sizeValue = sizeMap[finalSize];
    const radius = sizeValue / 2;
    const strokeRadius = radius - 5;
    const circumference = 2 * Math.PI * strokeRadius;

    const controls = useAnimation();

    const formatTime = (totalSeconds: number): string => {
        const minutes = Math.floor(totalSeconds / 60).toString().padStart(2, '0');
        const seconds = (totalSeconds % 60).toString().padStart(2, '0');
        return `${minutes}:${seconds}`;
    };

    React.useEffect(() => {
        setRemainingTime(finalDuration);

        if (timerRef.current) clearInterval(timerRef.current);

        timerRef.current = setInterval(() => {
            setRemainingTime((prevTime) => {
                if (prevTime <= 1) {
                    clearInterval(timerRef.current!);
                    return 0;
                }
                return prevTime - 1;
            });
        }, 1000);

        return () => {
            if (timerRef.current) clearInterval(timerRef.current);
        };
    }, [finalDuration]);

    React.useEffect(() => {
        let selectedColor = finalColors[0];
        for (let i = 0; i < finalColorsTime.length; i++) {
            if (remainingTime <= finalColorsTime[i]) {
                selectedColor = finalColors[i];
            } else {
                break;
            }
        }
        setColor(selectedColor);

        // Animate stroke offset on time change
        controls.start({
            strokeDashoffset: circumference - (remainingTime / finalDuration) * circumference,
            transition: { duration: 0.8, ease: 'easeOut' },
        });

    }, [remainingTime, finalColors, finalColorsTime, controls, circumference, finalDuration]);

    if (remainingTime <= 0) return null;

    return (
        <Box sx={sx}>
            <motion.svg
                width={sizeValue}
                height={sizeValue}
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5 }}
            >
                <motion.circle
                    cx={radius}
                    cy={radius}
                    r={strokeRadius}
                    stroke={color}
                    strokeWidth="4"
                    fill="none"
                    strokeDasharray={circumference}
                    animate={controls}
                    initial={{ strokeDashoffset: circumference }}
                />
                <text
                    x="50%"
                    y="50%"
                    textAnchor="middle"
                    dy=".3em"
                    fontSize="10"
                    fill="#000"
                >
                    {formatTime(remainingTime)}
                </text>
            </motion.svg>
        </Box>
    );
};

export default CountTimerCircleAT;
