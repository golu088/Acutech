"use client";

import React, { useEffect, useState } from "react";
import {
    Modal,
    ModalDialog,
    Typography,
    Stack,
    Box,
    Button,
    Divider,
    LinearProgress,
    ModalClose
} from "@mui/joy";
import { IActiveSession } from "@acutech_modules/SYM/sym_user_login/Isym_user_login";
import { format } from "date-fns";
import { GlobalDateTimeFormat } from "@acutech_utils/appConstants";

interface Props {
    open: boolean;
    sessions: IActiveSession[];
    userId: number;
    onLogoutSession: (sessionId: string) => void;
    onAutoLogout: () => void;
    logoutLoadingSessionId: string | null;
    onhandleClose: () => void
}

export default function ActiveSessionModal({
    open,
    sessions,
    userId,
    onLogoutSession,
    onAutoLogout,
    logoutLoadingSessionId,
    onhandleClose
}: Props) {

    const [secondsLeft, setSecondsLeft] = useState(60);

    useEffect(() => {
        if (!open) return;

        setSecondsLeft(60);

        const timer = setInterval(() => {
            setSecondsLeft(prev => {
                if (prev <= 1) {
                    clearInterval(timer);
                    onAutoLogout();
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(timer);
    }, [open]);

    const progressValue = (secondsLeft / 60) * 100;

    return (
        <Modal open={open}>
            <ModalDialog size="lg" sx={{ minWidth: 600 }}>
                <Typography level="h4">
                    Active Sessions Detected
                </Typography>

                <ModalClose onClick={onhandleClose}></ModalClose>

                <Typography level="body-sm" sx={{ mb: 2 }}>
                    Maximum session limit reached.
                    Please close one session within{" "}
                    <b>{secondsLeft} seconds</b>.
                </Typography>

                <LinearProgress determinate value={progressValue} />

                <Stack
                    spacing={2}
                    sx={{
                        mt: 2,
                        maxHeight: 300, 
                        overflowY: "auto",
                        pr: 1  
                    }}
                >
                    {sessions?.map(session => (
                        <Box
                            key={session.session_id}
                            sx={{
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center",
                                p: 1,
                                border: "1px solid #ddd",
                                borderRadius: "8px"
                            }}
                        >
                            <Box>
                                <Typography level="title-sm">
                                    {session.browser_name} - {session.os_name}
                                </Typography>

                                {session?.ip_address && (
                                    <Typography level="body-xs">
                                        IP Address: {session.ip_address}
                                    </Typography>
                                )}

                                {session.in_server_time && session.in_server_time !== "" && (
                                    <Typography level="body-xs">
                                        Session Created on : {format(new Date(session.in_server_time), GlobalDateTimeFormat())}
                                    </Typography>
                                )}

                            </Box>

                            <Button
                                color="danger"
                                size="sm"
                                onClick={() => onLogoutSession(session.session_id)}
                                loading={logoutLoadingSessionId === session.session_id}
                            >
                                Logout
                            </Button>
                        </Box>
                    ))}
                </Stack>

                <Divider sx={{ my: 2 }} />

                <Typography level="body-xs" color="warning" textAlign={'center'}>
                    If no action is taken, you will be automatically logged out.
                </Typography>
            </ModalDialog>
        </Modal>
    );
}