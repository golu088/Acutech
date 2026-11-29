"use client";

import React from "react";
import Box from "@mui/joy/Box";
import Typography from "@mui/joy/Typography";
import Button from "@mui/joy/Button";

type Props = {
    onLogin?: () => void;
};

export default function LoginBox({ onLogin }: Props) {
    return (
        <Box
            sx={{
                p: 2,
                borderRadius: "md",
                background: "rgba(255,255,255,0.9)",
                maxWidth: 420,
                mx: "auto",
                mt: 6,
            }}
        >
            <Typography level="h2" sx={{ mb: 1 }}>
                Patient Login
            </Typography>
            <Typography level="body-md" sx={{ mb: 2 }}>
                Patient portal access for managing appointments and records.
            </Typography>

            {/* Placeholder UI - wire to real patient auth flow later */}
            <Button
                variant="solid"
                color="primary"
                onClick={() => onLogin?.()}
                sx={{ width: "100%" }}
            >
                Continue
            </Button>
        </Box>
    );
}
