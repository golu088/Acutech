//@ts-ignore
//@ts-nocheck
/*
 * @Author: Sandeep Kumar
 * @Date: 2024-05-23 17:01:34
 * @Last Modified by: Sandeep Kumar
 */

"use client";

import * as React from "react";
import { Box, Card, Typography } from "@mui/joy";
import { SxProps } from "@mui/joy/styles/types";
import { animated, useSpringRef, useTransition } from "@react-spring/web";

interface ILoaderProps1 {
    children?: React.ReactNode;
    size?: "small" | "medium" | "large";
    msg?: React.ReactNode;
    sx?: SxProps;
    layout?: "fullscreen" | "center";
}

const sizes = {
    small: {
        width: 80,
        height: 40,
    },
    medium: {
        width: 160,
        height: 80,
    },
    large: {
        width: 280,
        height: 140,
    },
};

const Loader2 = ({
    children,
    size = "small",
    msg,
    sx,
    layout,
}: ILoaderProps1) => {
    const transRef = useSpringRef();

    const transitions = useTransition(msg, {
        ref: transRef,
        keys: null,
        from: {
            opacity: 0,
            transform: "translate3d(0,50%,0)",
        },
        enter: {
            opacity: 1,
            transform: "translate3d(0,0,0)",
        },
        leave: {
            opacity: 0,
            transform: "translate3d(0,-25%,0)",
        },
        config: {
            duration: 800,
        },
    });

    React.useEffect(() => {
        transRef.start();
    }, [msg]);



    const containerSx: SxProps = {
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",

        ...(layout === "fullscreen"
            ? {
                position: "fixed",
                inset: 0,
                backgroundColor: "#ffffff",
                zIndex: 9999,
            }
            : layout === "center"
                ? {

                    backgroundColor: "#ffffff", zIndex: 9999,
                }
                : {
                    flexGrow: 1,
                    height: "100%",
                    position: "absolute",
                    top: 0,
                    bottom: 0,
                    left: 0,
                    right: 0,
                }),

        ...sx,
    };
    const content = (
        <Box sx={containerSx}>
            <Box className="heart-rate" sx={{ ...sizes[size] }}>
                <svg
                    version="1.0"
                    x="0px"
                    y="0px"
                    viewBox="0 0 150 73"
                    enableBackground="new 0 0 150 73"
                >
                    <polyline
                        fill="none"
                        stroke="#009B9E"
                        strokeWidth="3"
                        strokeMiterlimit="10"
                        points="0,45.486 38.514,45.486 44.595,33.324 50.676,45.486 57.771,45.486 62.838,55.622 71.959,9 80.067,63.729 84.122,45.486 97.297,45.486 103.379,40.419 110.473,45.486 150,45.486"
                    />
                </svg>

                <Box className="fade-in-loader" />
                <Box className="fade-out-loader" />
            </Box>

            {msg &&
                transitions((style) => (
                    <Typography
                        component={animated.p}
                        style={{ ...style, position: "absolute" }}
                        color="neutral"
                        level="body-xs"
                        sx={{ mt: 9, pb: 1 }}
                    >
                        {msg}
                    </Typography>
                ))}
        </Box>
    );
    if (layout === "center") {
        return (
            <Card
                variant="outlined"
                sx={{
                    p: 0,
                    pt: 1,
                    minWidth: "275px",
                    width: "fit-content",
                    position: "fixed",
                    zIndex: 9999,
                    inset: "50%",
                    insetInlineStart: "33%",
                    insetBlockStart: "auto",

                }}
            >
                {content}
            </Card>
        )
    }

    return content;
};

export default Loader2;