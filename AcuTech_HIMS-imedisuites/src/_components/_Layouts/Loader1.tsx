/*
 * @Author: Sandeep Kumar 
 * @Date: 2024-05-23 17:01:34 
 * @Last Modified by: Sandeep Kumar
 * @Last Modified time: 2024-05-23 19:28:55
 */
'use client'
import { Box, Typography } from '@mui/joy';
import * as React from 'react';
import { useSpring, animated, useTransition, useSpringRef } from '@react-spring/web'
interface ILoaderProps1 {
    children?: React.ReactNode;
    size?: "small" | "medium" | "large";
    msg?: React.ReactNode;
};


const sizes = {
    "small": { width: 80, height: 40 },
    "medium": { width: 160, height: 80 },
    "large": { width: 280, height: 140 }

}

const Loader1 = ({ children, size = "medium", msg }: ILoaderProps1) => {
    const [index, set] = React.useState(0);
    const transRef = useSpringRef();
    const transitions = useTransition(msg, {
        ref: transRef,
        keys: null,
        from: { opacity: 0, transform: 'translate3d(0,50%,0)' },
        enter: { opacity: 1, transform: 'translate3d(0%,0,0)' },
        leave: { opacity: 0, transform: 'translate3d(0,-25%,0)' },
        config: {
            duration: 800,

        }
    })
    React.useEffect(() => {
        transRef.start()
    }, [msg])


    return (
        <Box sx={{ display: "flex", flexGrow: 1, justifyContent: "center", alignItems: "center", height: 'calc(100vh - 70px)', flexDirection: "column" }}>

            <Box className="heart-rate" sx={{ ...sizes[size] }}>
                <svg version="1.0" x="0px" y="0px" viewBox="0 0 150 73" enableBackground="new 0 0 150 73">
                    <polyline fill="none" stroke="#009B9E" strokeWidth="3" strokeMiterlimit="10" points="0,45.486 38.514,45.486 44.595,33.324 50.676,45.486 57.771,45.486 62.838,55.622 71.959,9 80.067,63.729 84.122,45.486 97.297,45.486 103.379,40.419 110.473,45.486 150,45.486" />
                </svg>
                <Box className="fade-in-loader"></Box>
                <Box className="fade-out-loader"></Box>
            </Box>
            {msg && (
                <React.Fragment>
                    {transitions((style, i) => {

                        return (<Typography
                            component={animated.p}
                            style={{ ...style, position: 'absolute' }}
                            color="neutral"
                            level="body-xs"
                            sx={{ mt: 18 }}
                            noWrap={false}
                        >
                            {msg}
                        </Typography>)
                    })}
                </React.Fragment>
            )}

        </Box>
    )
}


export default Loader1;
