
'use client'
import * as React from 'react';
import { Box } from '@mui/material';
import { useScrollTrigger } from '@mui/material';

interface ScrollerTriggerProps {
    children: React.ReactNode;
}

const onscrollcss = {

    paddingTop: "12px",
    paddingBottom: "12px",
    position: "sticky",
    top: "-12px",
    zIndex: 2,
    background: "white",

    transition: 'all 0.4s ease-out'


}
const offscrollcss = {
    transition: 'all 0.2s ease-in'
}

const ScrollerTrigger: React.FC<ScrollerTriggerProps> = (props) => {
    let cTarget: HTMLElement | Window | undefined = undefined;
    if (typeof document !== 'undefined' &&
        typeof document.getElementById('main_container') !== 'undefined') {
        cTarget = document.getElementById('main_container') ?? undefined;
    } else if (typeof window !== 'undefined') {
        cTarget = window;
    }

    const trigger = useScrollTrigger({
        disableHysteresis: true,
        threshold: 5,
        target: cTarget
    });

    return (
        <Box sx={{ display: trigger ? onscrollcss : offscrollcss }}>
            {props.children}
        </Box>
    );
};

export default ScrollerTrigger;
