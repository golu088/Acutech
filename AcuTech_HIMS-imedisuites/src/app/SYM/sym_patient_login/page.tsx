"use client";

import React from "react";
import Box from "@mui/joy/Box";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { CircularProgress, Grid } from "@mui/joy";
import LoginBox from "./LoginBox";

const Page = () => {
    React.useEffect(() => {
        const timeout = setTimeout(() => {
            document.title = "Patient Login | i-medisuites";
        }, 200);
        return () => clearTimeout(timeout);
    }, []);

    return (
        <Box
            sx={{
                overflow: "hidden",
                position: "relative",
                minHeight: "100vh",
            }}
        >
            <AnimatePresence mode="wait">
                <motion.div
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    style={{
                        position: "absolute",
                        inset: 0,
                        width: "100%",
                        height: "100%",
                    }}
                >
                    <Image
                        alt="Patient Login"
                        src={"/images/loginBG.svg"}
                        quality={75}
                        fill
                        sizes="100vw"
                        style={{
                            objectFit: "fill",
                            maxWidth: 720,
                        }}
                    />
                </motion.div>
            </AnimatePresence>

            <Grid
                container
                sx={{
                    position: "relative",
                    zIndex: 1,
                    minHeight: "100vh",
                    alignItems: "flex-start",
                    justifyContent: "center",
                    px: 2,
                }}
            >
                <Grid xs={12} md={6}>
                    <React.Suspense
                        fallback={
                            <Box sx={{ p: 3, mt: 6, textAlign: "center" }}>
                                <CircularProgress />
                            </Box>
                        }
                    >
                        <LoginBox />
                    </React.Suspense>
                </Grid>
            </Grid>
        </Box>
    );
};

Page.MasterPage = null;
export default Page;
