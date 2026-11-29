"use client";

import React, { useEffect, useState, useCallback } from "react";
import { useIdleTimer } from "react-idle-timer";
import {
    Modal,
    ModalDialog,
    Typography,
    Button,
    Stack,
    Box,
} from "@mui/joy";
import { usePathname, useRouter } from "next/navigation";
import useSession from "../../_authentication/useSession";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";

const IDLE_TIMEOUT = 8 * 60 * 1000;
const LOGOUT_COUNTDOWN = 120;

export default function SessionTimeoutGuard() {
    const router = useRouter();
    const pathname = usePathname();
    const { logout } = useSession();
    const projectMode = process.env.NEXT_PUBLIC_PROJECT_MODE;
    const { SessionUser, isAuthLoading } = useCheckAuthentication(undefined, projectMode === "HELPDESK" ? false : true);

    const [open, setOpen] = useState(false);
    const [secondsLeft, setSecondsLeft] = useState(LOGOUT_COUNTDOWN);
    const [hasLoggedOut, setHasLoggedOut] = useState(false);

    const performLogout = useCallback(
        async (broadcast = true) => {
            setHasLoggedOut(prev => {
                if (prev === true) return prev;

                if (broadcast) {
                    localStorage.setItem("GLOBAL_LOGOUT", Date.now().toString());
                }

                logout().then(() => {
                    if (pathname !== "/SYM/sym_user_login") {
                        router.replace("/SYM/sym_user_login");
                    }
                });

                return true;
            });
        },
        [logout, router, pathname]
    );

    const handleOnIdle = () => {
        const expireAt = Date.now() + LOGOUT_COUNTDOWN * 1000;

        localStorage.setItem("GLOBAL_IDLE_EXPIRE", expireAt.toString());

        setOpen(true);
    };

    const { reset } = useIdleTimer({
        timeout: IDLE_TIMEOUT,
        onIdle: handleOnIdle,
        debounce: 0,
        crossTab: true,
        syncTimers: 200,
    });

    useEffect(() => {
        const handleStorage = (event: StorageEvent) => {
            if (event.key === "GLOBAL_IDLE_EXPIRE") {
                const expireAt = Number(event.newValue);

                if (expireAt && Date.now() < expireAt) {
                    setOpen(true);
                }
            }
        };

        window.addEventListener("storage", handleStorage);
        return () => window.removeEventListener("storage", handleStorage);
    }, []);

    useEffect(() => {
        const handleStorage = (event: StorageEvent) => {
            if (event.key === "GLOBAL_LOGOUT") {
                performLogout(false);
            }
        };

        window.addEventListener("storage", handleStorage);
        return () => window.removeEventListener("storage", handleStorage);
    }, [performLogout]);

    useEffect(() => {
        if (!open || hasLoggedOut) return;

        const expireAt = Number(localStorage.getItem("GLOBAL_IDLE_EXPIRE"));
        if (!expireAt) return;

        const interval = setInterval(() => {
            const remaining = Math.max(
                0,
                Math.floor((expireAt - Date.now()) / 1000)
            );

            setSecondsLeft(remaining);

            if (remaining <= 0) {
                clearInterval(interval);
                performLogout(true);
            }
        }, 500);

        return () => clearInterval(interval);
    }, [open, hasLoggedOut, performLogout]);

    useEffect(() => {
        if (!SessionUser?.isLoggedIn) return;

        const expireAt = Number(localStorage.getItem("GLOBAL_IDLE_EXPIRE"));

        if (expireAt) {
            if (Date.now() >= expireAt) {
                localStorage.removeItem("GLOBAL_IDLE_EXPIRE");
                localStorage.setItem("GLOBAL_LOGOUT", Date.now().toString());
            } else {
                setOpen(true);
            }
        }
    }, [SessionUser?.isLoggedIn, pathname]);

    useEffect(() => {
        reset();

        const expireAt = Number(localStorage.getItem("GLOBAL_IDLE_EXPIRE"));

        if (expireAt && Date.now() < expireAt) {
            setOpen(true);
        } else {
            setOpen(false);
            setSecondsLeft(LOGOUT_COUNTDOWN);
            if (!open) {
                setHasLoggedOut(false);
            }
        }
    }, [pathname, reset, open]);

    useEffect(() => {
        const handleStorage = (event: StorageEvent) => {
            if (event.key === "GLOBAL_IDLE_RESET") {
                reset();
                setOpen(false);
                setSecondsLeft(LOGOUT_COUNTDOWN);
            }
        };

        window.addEventListener("storage", handleStorage);
        return () => window.removeEventListener("storage", handleStorage);
    }, [reset]);

    if (isAuthLoading || !SessionUser?.isLoggedIn) return null;
    if (pathname?.startsWith("/SYM/sym_user_login")) return null;

    const formatTime = (seconds: number) => {
        const m = Math.floor(seconds / 60);
        const s = seconds % 60;
        return `${m}:${s.toString().padStart(2, "0")}`;
    };

    return (
        <Modal
            open={open}
            onClose={() => { }}
            disableEscapeKeyDown
            sx={{
                backdropFilter: "blur(6px)",
                backgroundColor: "rgba(0,0,0,0.6)",
            }}
        >
            <ModalDialog
                sx={{
                    width: 360,
                    borderRadius: "14px",
                    p: 3,
                    background:
                        "linear-gradient(135deg, rgba(255,255,255,0.97), rgba(248,248,255,0.99))",
                    boxShadow: "0 14px 35px rgba(0,0,0,0.28)",
                    textAlign: "center",
                }}
            >
                <Typography level="title-md" fontWeight="lg" mb={1}>
                    Session Expiring
                </Typography>

                <Typography level="body-sm" mb={2}>
                    You will be logged out automatically.
                </Typography>

                <Box
                    sx={{
                        position: "relative",
                        width: 100,
                        height: 100,
                        mx: "auto",
                        mb: 2,
                    }}
                >
                    <svg width="100" height="100">
                        <circle
                            cx="50"
                            cy="50"
                            r="42"
                            stroke="#e0e0e0"
                            strokeWidth="6"
                            fill="none"
                        />
                        <circle
                            cx="50"
                            cy="50"
                            r="42"
                            stroke="#d32f2f"
                            strokeWidth="6"
                            fill="none"
                            strokeDasharray={2 * Math.PI * 42}
                            strokeDashoffset={
                                2 * Math.PI * 42 -
                                ((2 * Math.PI * 42) * secondsLeft) / LOGOUT_COUNTDOWN
                            }
                            strokeLinecap="round"
                            style={{ transition: "stroke-dashoffset 0.5s linear" }}
                        />
                    </svg>

                    <Box
                        sx={{
                            position: "absolute",
                            top: "50%",
                            left: "50%",
                            transform: "translate(-50%, -50%)",
                        }}
                    >
                        <Typography level="title-md" fontWeight="lg" color="danger">
                            {formatTime(secondsLeft)}
                        </Typography>
                    </Box>
                </Box>

                <Stack direction="row" spacing={2} justifyContent="center">
                    <Button
                        size="md"
                        variant="solid"
                        color="primary"
                        onClick={() => {
                            localStorage.removeItem("GLOBAL_IDLE_EXPIRE");
                            localStorage.setItem("GLOBAL_IDLE_RESET", Date.now().toString());

                            reset();
                            setOpen(false);
                            setSecondsLeft(LOGOUT_COUNTDOWN);
                            setHasLoggedOut(false);
                        }}
                        sx={{ borderRadius: "8px", px: 3 }}
                    >
                        Stay Logged In
                    </Button>

                    <Button
                        size="md"
                        variant="soft"
                        color="danger"
                        onClick={() => performLogout(true)}
                        sx={{ borderRadius: "8px", px: 3 }}
                    >
                        Logout
                    </Button>
                </Stack>
            </ModalDialog>
        </Modal>
    );
}