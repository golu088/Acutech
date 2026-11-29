import {
    Alert,
    Box,
    Button,
    Card,
    Divider,
    Skeleton,
    Stack,
    Typography,
} from "@mui/joy";

import { motion, AnimatePresence } from "framer-motion";
import dayjs from "dayjs";
import { useState, useEffect } from "react";
import React from "react";

import WarningRoundedIcon from "@mui/icons-material/WarningRounded";
import CalendarMonthRoundedIcon from "@mui/icons-material/CalendarMonthRounded";
import ShieldRoundedIcon from "@mui/icons-material/ShieldRounded";
import PhoneRoundedIcon from "@mui/icons-material/PhoneRounded";
import EmailRoundedIcon from "@mui/icons-material/EmailRounded";
import LanguageRoundedIcon from "@mui/icons-material/LanguageRounded";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import LocalHospitalRoundedIcon from "@mui/icons-material/LocalHospitalRounded";
import HeadsetMicRoundedIcon from "@mui/icons-material/HeadsetMicRounded";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import WarningAmberRoundedIcon from "@mui/icons-material/WarningAmberRounded";
import { GlobalDateFormat } from "@acutech_utils/appConstants";
import parse from "html-react-parser"; import utc from "dayjs/plugin/utc";
import timezone from "dayjs/plugin/timezone";
interface SymLicenseSegProps {
    isExpiringSoon?: boolean;
    expiryingDurationDays?: number | null;
    expiryingDurationHours?: number | null;
    expriryDate?: Date | null;
    hospital_code?: string | null;
    hospital_name?: string | null;
    title?: string | null;
    errorCode?: string | null;
    onAcknowledge?: () => void;
    isExpired?: boolean;
}

/* ─── Animated Digit ─── */
function AnimatedDigit({ digit, prevDigit }: { digit: string; prevDigit: string | null }) {
    const height = 21;

    return (
        <Box
            sx={{
                position: "relative",
                width: digit === "1" ? "0.45em" : "0.6em",
                height,
                overflow: "hidden",
                display: "inline-block",
                verticalAlign: "bottom",
            }}
        >
            <AnimatePresence mode="popLayout">
                <motion.span
                    key={digit}
                    initial={{ y: height }}
                    animate={{ y: 0 }}
                    exit={{ y: -height }}
                    transition={{ duration: 0.25, ease: "easeInOut" }}
                    style={{
                        position: "absolute",
                        width: "100%",
                        textAlign: "center",
                        display: "inline-block",
                        lineHeight: "20px"
                    }}
                >
                    {digit}
                </motion.span>
            </AnimatePresence>
        </Box>
    );
}


function AnimatedCountdown({ timeNum = 15 }: { timeNum?: number | null }) {
    const target = typeof timeNum === 'number' && !isNaN(timeNum) ? timeNum : 15;
    const [count, setCount] = useState(target + 5);

    // Reset state when target prop changes during render phase
    const [prevTarget, setPrevTarget] = useState(target);
    if (target !== prevTarget) {
        setPrevTarget(target);
        setCount(target + 5);
    }

    useEffect(() => {
        let timeoutId: ReturnType<typeof setTimeout>;

        function getDelay(current: number) {
            const startVal = target + 5;
            if (current === startVal) {
                return 500; // Show skeleton loading state for 500ms
            }
            return 250; // Snappy 250ms tick delay matching animation duration
        }

        function tick(current: number) {
            if (current <= target) {
                return;
            }
            const next = current - 1;
            timeoutId = setTimeout(() => {
                setCount(next);
                tick(next);
            }, getDelay(current));
        }

        tick(target + 5);

        return () => clearTimeout(timeoutId);
    }, [target]);

    const digits = String(count).split("");



    return (
        <Box component="span" sx={{ display: "inline-flex", alignItems: "center", gap: "2px", mr: 0.5, mt: -0.5 }}>
            {digits.map((digit, idx) => (
                <AnimatedDigit key={`slot-${idx}`} digit={digit} prevDigit={null} />
            ))}
        </Box>
    );
}

const MotionCard = motion(Card);
const MotionBox = motion(Box);
const MotionStack = motion(Stack);

export default function Sym_license_seg({
    isExpiringSoon = true,
    isExpired = false,
    expiryingDurationDays = 3,
    expiryingDurationHours = 2,
    expriryDate = null,
    hospital_code = null,
    hospital_name = null,
    title = null,
    errorCode = null,
    onAcknowledge,
}: SymLicenseSegProps) {
    dayjs.extend(utc);
    dayjs.extend(timezone);
    const segment_properties = React.useState({
        phone: '+91-97714 92228',
        whatsapp: 'https://chat.whatsapp.com/your-group-link',
        email: 'info@acutechsolutions.com',
        url: 'https://acutechsolutions.com/',
    });


    const [countdown, setCountdown] = React.useState(115);
    const countdownRef = React.useRef<ReturnType<typeof setInterval> | null>(null);

    React.useEffect(() => {
        if (!onAcknowledge) return;
        setCountdown(countdown);
        countdownRef.current = setInterval(() => {
            setCountdown((prev) => {
                if (prev <= 1) {
                    if (countdownRef.current) clearInterval(countdownRef.current);
                    countdownRef.current = null;
                    // Trigger acknowledge after 5 seconds
                    onAcknowledge();
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);
        return () => {
            if (countdownRef.current) {
                clearInterval(countdownRef.current);
                countdownRef.current = null;
            }
        };
    }, [onAcknowledge]);


    React.useEffect(() => {
        if (errorCode === "ATLIC_011" && countdownRef.current) {
            clearInterval(countdownRef.current);
            countdownRef.current = null;
        }
    }, [errorCode]);

    const handleAcknowledge = React.useCallback(() => {
        if (countdownRef.current) {
            clearInterval(countdownRef.current);
            countdownRef.current = null;
        }
        onAcknowledge?.();
    }, [onAcknowledge]);

    const contactItems = [
        {
            icon: <PhoneRoundedIcon sx={{ fontSize: '16px' }} />,
            title: "Phone",
            value: segment_properties[0].phone,
            bg: "#a5c8f7",
            color: "#2563eb",
            onClick: () => window.open("tel:+919876543210"),
        },
        {
            icon: <EmailRoundedIcon sx={{ fontSize: '16px' }} />,
            title: "Email",
            value: segment_properties[0].email,
            bg: "#f3e8ff",
            color: "#7c3aed",
            onClick: () => window.open("mailto:" + segment_properties[0].email),
        },
        {
            icon: <LanguageRoundedIcon sx={{ fontSize: '16px' }} />,
            title: "Website",
            value: segment_properties[0].url,
            bg: "#52c7c7",
            color: "#2563eb",
            onClick: () => window.open(segment_properties[0].url, "_blank"),
        },
        {
            icon: <WhatsAppIcon sx={{ fontSize: '16px' }} />,
            title: "WhatsApp Group",
            value: "Join Group",
            bg: "#dcfce7",
            color: "#16a34a",
            onClick: () =>
                window.open(segment_properties[0].whatsapp, "_blank"),
        },
    ];

    return (
        <MotionCard
            initial={{ opacity: 0, y: 30, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{
                duration: 0.5,
                ease: "easeOut",
            }}
            sx={{
                maxWidth: 800,
                borderRadius: "36px",
                p: 2,
                overflow: "hidden",

                background:
                    "linear-gradient(180deg, rgba(255,255,255,0.96) 0%, rgba(255,255,255,0.92) 100%)",

                border: "1px solid rgba(255,255,255,0.7)",

                boxShadow: `
          0px 10px 30px rgba(15, 23, 42, 0.05),
          0px 30px 80px rgba(15, 23, 42, 0.08),
          0px 60px 140px rgba(15, 23, 42, 0.06)
        `,
            }}
        >
            {/* HEADER */}
            <MotionStack
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
                direction="row"
                justifyContent="space-between"
                alignItems="center"
                sx={{
                    px: 2,
                    py: 1,
                    borderBottom: "1px solid #e5e7eb",
                }}
            >
                {hospital_name && (
                    <Stack direction="row" spacing={1} alignItems="center">
                        <MotionBox
                            animate={{
                                boxShadow: [
                                    "0 0 0 rgba(239,68,68,0.2)",
                                    "0 0 25px rgba(239,68,68,0.35)",
                                    "0 0 0 rgba(239,68,68,0.2)",
                                ],
                            }}
                            transition={{
                                repeat: Infinity,
                                duration: 2.5,
                            }}
                            sx={{
                                width: 52,
                                height: 52,
                                borderRadius: "10px",
                                border: "2px solid #ef4444",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                            }}
                        >
                            <LocalHospitalRoundedIcon
                                sx={{
                                    fontSize: 36,
                                    color: "#ef4444",
                                }}
                            />
                        </MotionBox>

                        <Box>
                            <Typography
                                level="h3"
                                gutterBottom
                                sx={{ color: "var(--Highlighter-Foreground-Color)" }}
                            >
                                {hospital_name ?? ""}
                            </Typography>

                            <Typography level="body-sm" color="neutral">

                            </Typography>
                        </Box>


                    </Stack>
                )}
            </MotionStack>


            <MotionCard
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                whileHover={{
                    y: -2,
                }}
                sx={{
                    overflow: "hidden",
                    borderRadius: "32px",

                    background: isExpiringSoon ? "linear-gradient(180deg, #f7ecdc 0%, #fff9f0 100%)" : "linear - gradient(135deg, #fff5f5 0 %, #fff1f2 100 %)",

                    border: "1px solid #fecdd3",

                    boxShadow: `
            0 20px 70px rgba(255,0,60,0.06),
            inset 0 1px 0 rgba(255,255,255,0.9)
            `,
                }}
            >
                <Stack direction="row" justifyContent="space-between">
                    {/* LEFT */}
                    <Stack
                        direction="row"
                        spacing={4}
                        sx={{
                            p: 1,
                            alignItems: "center",
                        }}
                    >
                        <MotionBox
                            animate={{
                                scale: [1, 1.04, 1],
                            }}
                            transition={{
                                repeat: Infinity,
                                duration: 2,
                            }}
                            sx={{
                                width: 96,
                                height: 96,
                                borderRadius: "22px",

                                background: isExpiringSoon ? "#fff9f0" :
                                    "linear-gradient(180deg, #ff335f 0%, #ff0033 100%)",

                                display: "flex",
                                justifyContent: "center",
                                alignItems: "center",

                                boxShadow: `
                  0 15px 30px rgba(255,0,60,0.25),
                  inset 0 2px 10px rgba(255,255,255,0.3)
                `,
                            }}
                        >
                            <ShieldRoundedIcon
                                sx={{
                                    fontSize: 86,
                                    color: isExpiringSoon ? "#f59e0b" : "#ccc",
                                }}
                            />
                        </MotionBox>

                        <Box>
                            <Typography
                                sx={{
                                    fontSize: 28,
                                    fontWeight: 900,
                                    color: isExpiringSoon ? "#78350f" : "#dc2626",
                                    letterSpacing: "0px",
                                    mb: 1,
                                }}
                            >
                                {isExpiringSoon ? "License Expiring Soon" : "License Expired"}
                            </Typography>

                            <Typography
                                sx={{
                                    fontSize: 20,
                                    lineHeight: 1.4,
                                    color: "#1e293b",
                                }}
                            >
                                {parse(title ?? '')}
                            </Typography>
                        </Box>
                    </Stack>

                    {/* RIGHT */}
                    <Box
                        sx={{
                            borderLeft: "1px solid #fecdd3",

                            background:
                                "radial-gradient(circle at center, rgba(255,0,60,0.06) 0%, transparent 70%)",

                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                            flexDirection: "column",
                            gap: 2,
                            px: 1,

                        }}
                    >
                        {isExpiringSoon && (
                            <Card
                                variant="soft"
                                color="warning"
                                sx={{
                                    px: 2,
                                    py: 1,
                                    borderRadius: "24px",
                                    minWidth: 240,
                                    border: "1px solid #fed7aa",
                                    boxShadow: `0 15px 30px rgba(203, 132, 17, 0.24), inset 0 2px 10px rgba(255,255,255,0.3)`,
                                }}
                            >
                                <Stack direction="row" spacing={1} alignItems="center">
                                    <CalendarMonthRoundedIcon sx={{ fontSize: 40 }} />

                                    <Box>
                                        <Typography level="body-md" gutterBottom>
                                            Expires in
                                        </Typography>

                                        <Typography
                                            level="h3"
                                            sx={{
                                                color: "#ea580c",
                                                fontWeight: 700,
                                                display: "flex",
                                            }}
                                        >
                                            {expiryingDurationDays != null && expiryingDurationDays > 1 ? (
                                                <>
                                                    <AnimatedCountdown timeNum={expiryingDurationDays} /> day(s)
                                                </>
                                            ) : (
                                                <>
                                                    <AnimatedCountdown timeNum={expiryingDurationHours} /> Hour(s)
                                                </>
                                            )}
                                        </Typography>
                                    </Box>
                                </Stack>
                            </Card>
                        )}
                        {expriryDate && (
                            <MotionCard
                                whileHover={{
                                    scale: 1.03,
                                }}
                                transition={{
                                    type: "spring",
                                    stiffness: 250,
                                }}
                                sx={{
                                    borderRadius: "30px",

                                    py: 1,
                                    minWidth: 240,

                                    background:
                                        "linear-gradient(180deg, #fff1f2 0%, #ffffff 100%)",

                                    border: "1px solid #ffe4e6",

                                    boxShadow: `
                  0 20px 60px rgba(255,0,60,0.08),
                  inset 0 1px 0 rgba(255,255,255,0.8)
                `,
                                }}
                            >
                                <Stack direction="row" spacing={1} alignItems="center">
                                    <Box
                                        sx={{
                                            width: 48,
                                            height: 48,
                                            borderRadius: "22px",

                                            background: isExpiringSoon ? "linear-gradient(180deg, #ffb020 0%, #ff8f00 100%)" :
                                                "linear-gradient(180deg, #ff335f 0%, #ff0033 100%)",

                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",

                                            boxShadow: isExpiringSoon ?
                                                `0 20px 40px rgba(255,160,0,0.22), inset 0 2px 8px rgba(255,255,255,0.28)` : `
                      0 20px 40px rgba(255,0,60,0.2),
                      inset 0 2px 8px rgba(255,255,255,0.3)
                    `,
                                        }}
                                    >
                                        <CalendarMonthRoundedIcon
                                            sx={{
                                                fontSize: 36,
                                                color: "#fff",
                                            }}
                                        />
                                    </Box>



                                    <Box>
                                        <Typography
                                            gutterBottom
                                            sx={{
                                                fontSize: 16,
                                                color: "#64748b",
                                            }}
                                        >
                                            {isExpiringSoon ? "Expiring " : "Expired"} on
                                        </Typography>

                                        <Typography
                                            sx={{
                                                fontSize: 22,
                                                fontWeight: 900,
                                                color: isExpiringSoon ? "#78350f" : "#dc2626",
                                            }}
                                        >
                                            {dayjs(expriryDate).tz("Asia/Kolkata").format("DD/MM/YYYY")}
                                        </Typography>
                                    </Box>

                                </Stack>
                            </MotionCard>)}
                        {!isExpiringSoon && (
                            <Stack
                                direction="row"
                                spacing={3}
                                alignItems="center"
                                sx={{
                                    width: "100%",
                                    justifyContent: "flex-start",
                                    ml: 2,
                                }}
                            >
                                <Box
                                    sx={{
                                        width: 48,
                                        height: 48,
                                        borderRadius: "50%",

                                        background:
                                            "linear-gradient(180deg, #fff1f2 0%, #ffffff 100%)",

                                        display: "flex",
                                        justifyContent: "center",
                                        alignItems: "center",

                                        boxShadow: `0 15px 35px rgba(255,0,60,0.08) `,
                                    }}
                                >
                                    <WarningRoundedIcon
                                        color={isExpiringSoon ? "warning" : "error"}
                                        sx={{
                                            fontSize: 36,

                                        }}
                                    />
                                </Box>

                                <Box sx={{ marginLeft: "16px !important" }}>
                                    <Typography
                                        sx={{
                                            fontSize: 16,
                                            color: "#64748b",
                                        }}
                                    >
                                        Status
                                    </Typography>

                                    <Typography
                                        sx={{
                                            fontSize: 22,
                                            fontWeight: 800,
                                            color: isExpiringSoon ? "#78350f" : "#dc2626",
                                            lineHeight: 1.2,
                                        }}
                                    >
                                        Expired
                                    </Typography>
                                </Box>
                            </Stack>
                        )}
                    </Box>
                </Stack>
            </MotionCard>

            {/* CONTACT ROW */}
            <MotionCard
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35 }}
                variant="soft"
                color="primary"
                sx={{
                    borderRadius: "28px",
                    px: 1,
                    py: 0.5,

                    border: "1px solid #dbeafe",

                    boxShadow: `0 10px 40px rgba(59,130,246,0.04) `,
                    rowGap: "4px",
                }}
            >
                <Typography color="primary" sx={{ fontSize: 11.5, textAlign: "center", fontWeight: 600 }}>
                    For assistance with license renewal, Please contact our  team
                    using any of the following methods:
                </Typography>
                <Stack
                    direction="row"
                    alignItems="center"
                    flexWrap={"wrap"}
                    gap={0.5}
                    justifyContent="space-between"
                >
                    {contactItems.map((item, index) => (
                        <Button
                            key={index}
                            variant="plain"
                            onClick={item.onClick}
                            component={motion.button}
                            whileHover={{
                                scale: 1.04,
                                y: -2,
                            }}
                            whileTap={{
                                scale: 0.96,
                            }}
                            sx={{
                                borderRadius: "18px",
                                px: 1,
                                py: 0.5,
                                height: "100%",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "flex-start",

                                gap: 0.5,

                                textAlign: "left",

                                transition: "all .2s ease",

                                "&:hover": {
                                    backgroundColor: "rgba(255,255,255,0.7)",
                                    boxShadow: "0 10px 25px rgba(15,23,42,0.08)",
                                },
                            }}
                        >
                            <Box
                                sx={{
                                    width: 24,
                                    height: 24,
                                    borderRadius: "50%",
                                    bgcolor: item.bg,

                                    display: "flex",
                                    justifyContent: "center",
                                    alignItems: "center",

                                    boxShadow: `
                    0 10px 30px rgba(15,23,42,0.05),
                    inset 0 1px 0 rgba(255,255,255,0.7)
                  `,
                                }}
                            >
                                {item.icon}
                            </Box>

                            <Box>
                                <Typography
                                    sx={{
                                        fontSize: 11.5,
                                        color: "#475569",
                                    }}
                                >
                                    {item.title}
                                </Typography>

                                <Typography
                                    sx={{
                                        fontSize: 11.5,
                                        fontWeight: 600,
                                        color: item.color,
                                    }}
                                >
                                    {item.value}
                                </Typography>
                            </Box>
                        </Button>
                    ))}
                </Stack>
            </MotionCard>


            {/* FOOTER */}
            <Stack
                direction="row"
                justifyContent="space-between"
                sx={{ mt: 1 }}
            >
                {/* <Button
                    startDecorator={<HeadsetMicRoundedIcon />}
                    variant="outlined"
                    sx={{
                        borderRadius: "22px",


                        fontWeight: 700,

                        borderColor: "#bfdbfe",

                        background: "linear-gradient(180deg, #ffffff 0%, #f8fbff 100%)",

                        boxShadow: `0 10px 30px rgba(59,130,246,0.08) `,
                    }}
                >
                    Contact Support
                </Button> */}

                <Stack direction="row" spacing={3} flex={1} justifyContent="space-between">
                    {/* <Button
                        variant="outlined"
                        sx={{
                            borderRadius: "22px",

                            fontWeight: 700,

                            borderColor: "#bfdbfe",

                            background:
                                "linear-gradient(180deg, #ffffff 0%, #f8fbff 100%)",

                            boxShadow: ` 0 10px 30px rgba(59,130,246,0.08)`,
                        }}
                    >
                        View Details
                    </Button> */}
                    {(onAcknowledge) && (
                        <Typography level="title-sm" color="neutral" sx={{ alignSelf: "center", display: errorCode && errorCode === "ATLIC_011" ? "none" : "block" }}>
                            Auto closing in {countdown} seconds ....
                        </Typography>
                    )}
                    {errorCode !== "ATLIC_011" && (
                        <Button
                            endDecorator={<ArrowForwardRoundedIcon />}
                            onClick={handleAcknowledge}
                        >
                            Ok, I Understand
                        </Button>
                    )}




                </Stack>
            </Stack>
            {/* FOOTER ALERT */}
            <MotionBox
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.45 }}
            >
                <Alert
                    invertedColors
                    variant="soft"
                    color={isExpiringSoon ? "warning" : "danger"}
                    size="sm"
                    sx={{
                        borderRadius: "20px",
                    }}
                >
                    <Stack
                        direction="row"
                        spacing={1}
                        justifyContent="center"
                        alignItems="center"
                    >
                        <WarningRoundedIcon />

                        <Typography level="title-sm">
                            Timely renewal helps you continue uninterrupted patient care and
                            data security.
                        </Typography>
                    </Stack>
                </Alert>
            </MotionBox>

            <MotionBox
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.55 }}
            >
                <Typography
                    level="title-sm"
                    variant="plain"
                    color="success"
                    textAlign="center"
                >
                    Thank you for choosing i-medisuites. We are committed to supporting
                    your healthcare journey with reliable and secure solutions.
                </Typography>
            </MotionBox>
        </MotionCard>
    );
}