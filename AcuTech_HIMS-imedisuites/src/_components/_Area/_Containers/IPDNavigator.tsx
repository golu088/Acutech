"use client";

import * as React from "react";
import dynamic from "next/dynamic";
import {
    motion,
    useMotionValue,
    useSpring,
    useTransform,
    AnimatePresence,
} from "framer-motion";

import Box from "@mui/joy/Box";
import Tooltip from "@mui/joy/Tooltip";
import IconButton from "@mui/joy/IconButton";
import Fab from "@mui/material/Fab";
import Divider from "@mui/joy/Divider";

import FileCopyOutlinedIcon from "@mui/icons-material/FileCopyOutlined";
import PrintOutlinedIcon from "@mui/icons-material/PrintOutlined";
import SaveOutlinedIcon from "@mui/icons-material/SaveOutlined";
import DirectionsWalkOutlinedIcon from "@mui/icons-material/DirectionsWalkOutlined";
import CloseIcon from "@mui/icons-material/Close";
import AddchartIcon from '@mui/icons-material/Addchart';
import FormatListBulletedIcon from '@mui/icons-material/FormatListBulleted';
import PaymentsIcon from '@mui/icons-material/Payments';
import AssignmentReturnIcon from '@mui/icons-material/AssignmentReturn';
import FactCheckIcon from '@mui/icons-material/FactCheck';
import LocationCityIcon from '@mui/icons-material/LocationCity';
import ExitToAppIcon from '@mui/icons-material/ExitToApp';
import NavigationIcon from '@mui/icons-material/Navigation';
import { Sheet, Typography } from "@mui/joy";
import { AppRouterInstance } from 'next/dist/shared/lib/app-router-context.shared-runtime';
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";

type SpeedDialActionDef = {
    name: string;
    tooltip?: string;
    icon?: React.ReactNode;
    actionId: string;
    color?: 'default' | 'primary' | 'danger' | 'success' | 'warning' | 'info';
    targetUrlPath?: string; // URL path to match for active state detection
};

const actions: SpeedDialActionDef[] = [
    // Registration
    { name: "Registration", tooltip: "Registration", icon: <FileCopyOutlinedIcon />, actionId: "registration", color: "default", targetUrlPath: "/FDS/fds_patient_registration_form" },

    // EMR
    { name: "Progress", tooltip: "Progress Sheet", icon: <AddchartIcon />, actionId: "progress_sheet", color: "primary", targetUrlPath: "/EMR/Eprescription" },
    { name: "Wellness", tooltip: "Patient Wellness", icon: <DirectionsWalkOutlinedIcon />, actionId: "patient_wellness", color: "default", targetUrlPath: "/EMR/emr_patient_wellness" },
    { name: "Health Document", tooltip: "Health Document", icon: <DirectionsWalkOutlinedIcon />, actionId: "patient_health_document", color: "default", targetUrlPath: "/EMR/emr_patient_health_document" },

    { name: "Billing", actionId: "divider" },
    { name: "IPD Bill", tooltip: "IPD Billing", icon: <FormatListBulletedIcon />, actionId: "ipd_billing", color: "primary", targetUrlPath: "/BMS/bms_billing" },
    { name: "₹ Receipt", tooltip: "Money Receipts", icon: <PaymentsIcon />, actionId: "money_receipt", color: "success", targetUrlPath: "/BMS/bms_payment_receipt_cash" },
    { name: "₹ Return", tooltip: "Money Return", icon: <AssignmentReturnIcon />, actionId: "money_return", color: "warning", targetUrlPath: "/BMS/bms_payment_return_cash" },
    { name: "View Bill", tooltip: "View bill", icon: <FileCopyOutlinedIcon />, actionId: "view_bill", color: "default", targetUrlPath: "/BMS/bms_ipd_opd_bill_details" },
    { name: "Finalize", tooltip: "Finalized Bill", icon: <FactCheckIcon />, actionId: "finalize_bill", color: "danger", targetUrlPath: "/BMS/bms_finalize_bill" },

    { name: "Discharge", actionId: "divider" },
    { name: "eDischarge", tooltip: "eDischarge Summary", icon: <ExitToAppIcon />, actionId: "edischarge_summary", color: "info", targetUrlPath: "/HCS/hcs_patient_edischarge_summary" },
    { name: "Discharge", tooltip: "Discharge Patient", icon: <ExitToAppIcon />, actionId: "discharge_patient", color: "danger", targetUrlPath: "/HCS/hcs_patient_discharge" },
    { name: "Insurance", tooltip: "Insurance corporate", icon: <LocationCityIcon />, actionId: "insurance_corporate", color: "primary", targetUrlPath: "/HCS/hcs_patient_sponsor_details" },

    { name: "Other", actionId: "divider" },

    { name: "Sponsor", tooltip: "Sponsor / Insurance Detail", icon: <SaveOutlinedIcon />, actionId: "sponsor_insurance", color: "default", targetUrlPath: "/HCS/hcs_patient_sponsor_details" },
    { name: "Bill Breakup", tooltip: "View Bill Break ups", icon: <SaveOutlinedIcon />, actionId: "view_bill_breakups", color: "default", targetUrlPath: "/BMS/bms_ipd_opd_bill_details" },
    { name: "OPD Bill", tooltip: "OPD Billings", icon: <DirectionsWalkOutlinedIcon />, actionId: "opd_billings", color: "default", targetUrlPath: "/BMS/bms_ipd_opd_bill_details" },

    { name: "Admission", tooltip: "Patient Admission", icon: <DirectionsWalkOutlinedIcon />, actionId: "patient_admission", color: "primary", targetUrlPath: "/HCS/hcs_patient_admission" },
    { name: "Visiting Dr", tooltip: "Visiting Doctor", icon: <DirectionsWalkOutlinedIcon />, actionId: "visiting_doctor", color: "default" },
    { name: "Case Summary", tooltip: "Patient Case Summary", icon: <DirectionsWalkOutlinedIcon />, actionId: "patient_case_summary", color: "default" },
    { name: "File Cabinet", tooltip: "Patient File Cabinet", icon: <DirectionsWalkOutlinedIcon />, actionId: "patient_file_cabinet", color: "default" },
    { name: "Attendant", tooltip: "Attendant Room/Bed", icon: <DirectionsWalkOutlinedIcon />, actionId: "attendant_room_bed", color: "default" },
    { name: "Death Cert", tooltip: "Death Certificate", icon: <DirectionsWalkOutlinedIcon />, actionId: "death_certificate", color: "danger" },
    { name: "Discharge Sum", tooltip: "Discharge Summary", icon: <DirectionsWalkOutlinedIcon />, actionId: "discharge_summary", color: "default" },
    { name: "Authorization", tooltip: "Patient Authorization", icon: <DirectionsWalkOutlinedIcon />, actionId: "patient_authorization", color: "default" },
];

function handleAction(
    actionId: string,
    opts?: { patientEncounterId?: string; patientAdmissionNo?: string; billingHeaderId?: number; router?: AppRouterInstance; },
    openOpts?: { openInNewTab?: boolean }
) {
    const patientEncounterId = opts?.patientEncounterId;
    const patientAdmissionNo = opts?.patientAdmissionNo;
    const billingHeaderId = opts?.billingHeaderId;
    const router = opts?.router;

    const safeOpen = (url: string) => {
        if (typeof window !== "undefined") {
            if (openOpts?.openInNewTab) {
                window.open(url, "_blank", "noopener,noreferrer");
            } else {
                window.location.href = url;
            }
        } else {
            opts?.router?.push(url);
        }
    };

    switch (actionId) {
        case 'progress_sheet': {
            if (!patientEncounterId) return;
            safeOpen(`/EMR/Eprescription?ref=PRS&patient_encounter_id=${patientEncounterId}&doctor_id=null&prescription_detail_id=0`);
            return;
        }
        case 'ipd_billing': {
            if (!patientEncounterId) return;
            let url = `/BMS/bms_billing?bill_type=IPD&patient_encounter_id=${patientEncounterId}`;
            if (billingHeaderId && billingHeaderId > 0) url += `&billing_header_id=${billingHeaderId}`;
            safeOpen(url);
            return;
        }
        case 'money_receipt': {
            if (!billingHeaderId || billingHeaderId <= 0) return;
            safeOpen(`/BMS/bms_payment_receipt_cash?pay_for=IPD&billing_header_id=${billingHeaderId}`);
            return;
        }
        case 'money_return': {
            if (!billingHeaderId || billingHeaderId <= 0) return;
            safeOpen(`/BMS/bms_payment_return_cash?pay_for=IPD&billing_header_id=${billingHeaderId}`);
            return;
        }
        case 'view_bill': {
            if (!patientEncounterId) return;
            let url = `/BMS/bms_ipd_opd_bill_details?patient_encounter_id=${patientEncounterId}&bill_type=%27IPD%27`;
            if (billingHeaderId && billingHeaderId > 0) url += `&billing_header_id=${billingHeaderId}`;
            if (patientAdmissionNo) url += `&admission_number=${patientAdmissionNo}`;
            safeOpen(url);
            return;
        }
        case 'finalize_bill': {
            if (!patientEncounterId) return;
            let url = `/BMS/bms_finalize_bill?patient_encounter_id=${patientEncounterId}&bill_type=%27IPD%27`;
            if (billingHeaderId && billingHeaderId > 0) url += `&billing_header_id=${billingHeaderId}`;
            if (patientAdmissionNo) url += `&admission_number=${patientAdmissionNo}`;
            safeOpen(url);
            return;
        }
        case 'registration': {
            if (!patientEncounterId) return;
            // patient_id / registration_id are read from querystring when present
            const url = `/FDS/fds_patient_registration_form?patient_encounter_id=${patientEncounterId}`;
            safeOpen(url);
            return;
        }
        case 'patient_wellness': {
            if (!patientEncounterId) return;
            safeOpen(`/EMR/emr_patient_wellness?patient_encounter_id=${patientEncounterId}&bill_type=%27IPD%27`);
            return;
        }
        case 'patient_health_document': {
            if (!patientEncounterId) return;
            safeOpen(`/EMR/emr_patient_health_document?bill_type=%27IPD%27&patient_encounter_id=${patientEncounterId}`);
            return;
        }
        case 'edischarge_summary': {
            if (!patientEncounterId) return;
            safeOpen(`/HCS/hcs_patient_edischarge_summary?patient_encounter_id=${patientEncounterId}`);
            return;
        }
        case 'discharge_patient': {
            if (!patientEncounterId) return;
            let url = `/HCS/hcs_patient_discharge?patient_encounter_id=${patientEncounterId}&type=%27IPD%27`;
            if (billingHeaderId && billingHeaderId > 0) url += `&billing_header_id=${billingHeaderId}`;
            safeOpen(url);
            return;
        }
        case 'insurance_corporate': {
            if (!patientEncounterId) return;
            safeOpen(`/HCS/hcs_patient_sponsor_details?patient_encounter_id=${patientEncounterId}&bill_type=%27IPD%27`);
            return;
        }
        default:
            console.log('Unhandled action:', actionId);
            return;
    }
}

function DockItem({
    action,
    mouseY,
    isFab = false,
    index = 0,
    onActionClick,
    actionOpts,
    isActive = false,
}: {
    action: SpeedDialActionDef;
    mouseY?: any;
    isFab?: boolean;
    index?: number;
    onActionClick?: () => void;
    actionOpts?: { patientEncounterId?: string; patientAdmissionNo?: string; billingHeaderId?: number; router?: AppRouterInstance; };
    isActive?: boolean;
}) {
    const ref = React.useRef<HTMLDivElement>(null);

    const distance = isFab
        ? useMotionValue(0)
        : useTransform(mouseY || useMotionValue(Infinity), (y: number) => {
            if (y === Infinity) return 9999;
            const rect = ref.current?.getBoundingClientRect();
            if (!rect) return 9999;
            return y - rect.top - rect.height / 2;
        });

    const size = useTransform(
        distance,
        [-150, -75, 0, 75, 150],
        [40, 50, 68, 50, 40]
    );

    const animatedSize = useSpring(size, {
        stiffness: 320,
        damping: 24,
        mass: 0.2,
    });

    const fabVariants = {
        hidden: {
            opacity: 0,
            scale: 0.5,
            y: 30
        },
        visible: {
            opacity: 1,
            scale: 1,
            y: 0,
            transition: {
                delay: index * 0.04,
                stiffness: 400,
                damping: 28,
            }
        },
        exit: {
            opacity: 0,
            scale: 0.5,
            y: 30,
            transition: {
                duration: 0.15,
                delay: (actions.length - 1 - index) * 0.02,
            }
        }
    } as const;

    const needsScrolling = action.name.length > 14;

    const colorMap = {
        default: { bg: '#fff', text: 'var(--Highlighter-Foreground-Color)', hoverBg: 'var(--Highlighter-Foreground-Color)', hoverText: '#fff' },
        primary: { bg: '#fff', text: 'var(--Highlighter-Foreground-Color)', hoverBg: '#1976d2', hoverText: '#fff' },
        danger: { bg: '#fff', text: 'var(--Highlighter-Foreground-Color)', hoverBg: '#d32f2f', hoverText: '#fff' },
        success: { bg: '#fff', text: 'var(--Highlighter-Foreground-Color)', hoverBg: '#2e7d32', hoverText: '#fff' },
        warning: { bg: '#fff', text: 'var(--Highlighter-Foreground-Color)', hoverBg: '#ed6c02', hoverText: '#fff' },
        info: { bg: '#fff', text: 'var(--Highlighter-Foreground-Color)', hoverBg: '#0288d1', hoverText: '#fff' },
    };
    const color = action.color || 'default';
    const colors = colorMap[color];

    // When active, use filled style (hoverBg color as bg, hoverText as text)
    const activeStyles = isActive ? {
        color: colors.hoverText,
        bgcolor: colors.hoverBg,
    } : {};

    return (
        <Tooltip title={action.tooltip || action.name} placement="left">
            <motion.div
                ref={ref}
                style={!isFab ? {
                    width: animatedSize,
                    height: animatedSize,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                    position: "relative",
                    zIndex: 1,
                } : {
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    flexShrink: 0,
                    position: "relative",
                    zIndex: 1,
                    width: "56px",
                }}
                whileHover={!isFab ? {
                    x: -20,
                    scale: 1.08,
                    zIndex: 1000,
                    transition: {
                        type: "spring",
                        stiffness: 300,
                        damping: 20,
                    }
                } : {
                    scale: 1.08,
                    zIndex: 1000,
                    transition: {
                        type: "spring",
                        stiffness: 300,
                        damping: 20,
                    }
                }}
                variants={isFab ? fabVariants : undefined}
                initial={isFab ? "hidden" : undefined}
                animate={isFab ? "visible" : undefined}
                exit={isFab ? "exit" : undefined}
            >
                <IconButton
                    size="sm"
                    onClick={(e) => {
                        handleAction(
                            action.actionId,
                            actionOpts,
                            {
                                openInNewTab: e.ctrlKey || e.metaKey
                            }
                        );

                        onActionClick?.();
                    }}
                    onMouseDown={(e) => {
                        if (e.button === 1) {
                            e.preventDefault();

                            handleAction(
                                action.actionId,
                                actionOpts,
                                { openInNewTab: true }
                            );

                            onActionClick?.();
                        }
                    }}
                    onContextMenu={(e) => {
                        e.preventDefault();

                        handleAction(
                            action.actionId,
                            actionOpts,
                            { openInNewTab: true }
                        );

                        onActionClick?.();
                    }}
                    onKeyDown={(e) => {
                        if (e.key === "Enter") {
                            e.preventDefault();

                            handleAction(
                                action.actionId,
                                actionOpts,
                                {
                                    openInNewTab: e.ctrlKey || e.metaKey
                                }
                            );

                            onActionClick?.();
                        }
                    }}
                    sx={{
                        mt: .3,
                        width: isFab ? 55 : "100%",
                        height: isFab ? 36 : "100%",
                        borderRadius: "14px",
                        color: activeStyles.color || colors.text,
                        bgcolor: activeStyles.bgcolor || colors.bg,
                        border: color === 'default' ? "1px solid" : "none",
                        borderColor: "divider",
                        boxShadow: isActive ? "md" : "sm",
                        "&:hover": {
                            boxShadow: "md",
                            bgcolor: colors.hoverBg,
                            color: colors.hoverText,
                            '& ~ .text-container .scroll-wrapper': {
                                animationPlayState: 'paused',
                            },
                        },
                        "&:focus-visible": {
                            outline: "none",
                            borderColor: "primary.500",
                            boxShadow: "0 0 0 3px rgba(25,118,210,.25)",
                        },
                    }}
                >
                    {action.icon}
                </IconButton>
                {isFab && (
                    <Box
                        className="text-container"
                        sx={{
                            width: "66px",
                            overflow: "hidden",
                            position: "relative",
                            display: "flex",
                            justifyContent: "center",
                            px: "1px",
                            paddingTop: .4
                        }}
                    >
                        {needsScrolling ? (
                            <Box
                                className="scroll-wrapper"
                                sx={{
                                    display: 'flex',
                                    whiteSpace: 'nowrap',
                                    animation: 'scroll 10s linear infinite',
                                    animationDelay: '1s',
                                    '&:hover': {
                                        animationPlayState: 'paused',
                                    },
                                    '@keyframes scroll': {
                                        '0%': {
                                            transform: 'translateX(0%)',
                                        },
                                        '100%': {
                                            transform: 'translateX(-50%)',
                                        },
                                    },
                                }}
                            >
                                <Typography
                                    level="body-xs"
                                    sx={{
                                        fontSize: "8.5px",
                                        fontWeight: "600",
                                        color: "var(--Highlighter-Foreground-Color)",
                                        display: "inline-block",
                                        whiteSpace: "nowrap",
                                        paddingRight: '20px',
                                        lineHeight: '9px'
                                    }}
                                >
                                    {action.name}
                                </Typography>
                                <Typography
                                    level="body-xs"
                                    sx={{
                                        fontSize: "8.5px",
                                        fontWeight: "600",
                                        color: "var(--Highlighter-Foreground-Color)",
                                        display: "inline-block",
                                        whiteSpace: "nowrap",
                                        paddingRight: '20px', lineHeight: '9px'
                                    }}
                                >
                                    {action.name}
                                </Typography>
                                <Typography
                                    level="body-xs"
                                    sx={{
                                        fontSize: "8.5px",
                                        fontWeight: "600",
                                        color: "var(--Highlighter-Foreground-Color)",
                                        display: "inline-block",
                                        whiteSpace: "nowrap",
                                        paddingRight: '20px', lineHeight: '9px'
                                    }}
                                >
                                    {action.name}
                                </Typography>
                            </Box>
                        ) : (
                            <Typography
                                level="body-xs"
                                sx={{
                                    fontSize: "8.5px",
                                    fontWeight: "600",
                                    color: "var(--Highlighter-Foreground-Color)",
                                    display: "inline-block",
                                    whiteSpace: "nowrap", lineHeight: '9px'
                                }}
                            >
                                {action.name}
                            </Typography>
                        )}
                    </Box>
                )}
            </motion.div>
        </Tooltip>
    );
}

type DockDirection = "RIGHT" | "TOP" | "FAB";

interface IPDNavigatorProps {
    direction?: DockDirection;
    patientEncounterId?: string;
    patientAdmissionNo?: string;
    billingHeaderId?: number;
    isDischarged?: boolean;
    router?: AppRouterInstance;
    currentPathname?: string;
}

const IPDNavigator = ({ direction: initialDirection = "FAB", patientEncounterId, patientAdmissionNo, billingHeaderId = 0, isDischarged = false, router: externalRouter, currentPathname }: IPDNavigatorProps) => {
    const [direction] = React.useState<DockDirection>(initialDirection);
    const [expanded, setExpanded] = React.useState(false);
    const [fabOpen, setFabOpen] = React.useState(false);
    const [animationKey, setAnimationKey] = React.useState(0);
    const [prevPatientEncounterId, setPrevPatientEncounterId] = React.useState<number>(0);

    const router = externalRouter;

    // Build semicolon-separated string of all targetUrlPath values from actions for permission check
    // Remove leading '/' so permission API can match `web_page_name` consistently
    const targetUrlPaths = actions
        .map(a => a.targetUrlPath)
        .filter((url): url is string => Boolean(url))
        .map(url => url.replace(/^\//, ''));

    const targetUrlPathKey = targetUrlPaths.length > 0 ? targetUrlPaths.join(';') : undefined;

    const { isAuthLoading: isNavAuthLoading, userPermission: navUserPermission, isPermissionError: isNavPermissionError, is_view_allowed: isNavViewAllowed } = useCheckAuthentication(targetUrlPathKey);

    const permittedActions = React.useMemo(() => {
        if (!navUserPermission) {
            return [];
        }

        return actions.filter((action) => {
            debugger;
            if (!action.targetUrlPath) return false;

            const normalizedTarget = action.targetUrlPath.replace(/^\//, '');

            // `navUserPermission` can be an array from API.
            const apiWebPageUrls: string[] = Array.isArray(navUserPermission)
                ? (navUserPermission as any[]).map(x => x?.web_page_url).filter(Boolean)
                : [(navUserPermission as any)?.web_page_url].filter(Boolean);

            return apiWebPageUrls.includes(normalizedTarget);
        });
    }, [navUserPermission]);






    // Resolve patientEncounterId: use prop if valid (>0), otherwise fallback to URL query param
    const patient_encounter_id = React.useMemo(() => {
        const propId = Number(patientEncounterId ?? 0);
        return propId > 0 ? propId : 0;
    }, [patientEncounterId]);

    // Monitor patient_encounter_id changes and trigger re-animation when value > 0 and changed
    React.useEffect(() => {
        if (patient_encounter_id > 0 && patient_encounter_id !== prevPatientEncounterId) {
            setAnimationKey(prev => prev + 1);
            setPrevPatientEncounterId(patient_encounter_id);
        }
        setPrevPatientEncounterId(patient_encounter_id);
    }, [patient_encounter_id, prevPatientEncounterId]);

    const patient_admission_number = patientAdmissionNo ?? "";

    // Track neon glow animation completion before changing FAB color based on discharge status
    const [neonAnimationComplete, setNeonAnimationComplete] = React.useState(false);
    React.useEffect(() => {
        setNeonAnimationComplete(false);
        if (patient_encounter_id > 0) {
            const timer = setTimeout(() => setNeonAnimationComplete(true), 2700);
            return () => clearTimeout(timer);
        }
    }, [patient_encounter_id]);

    // Resolve FAB color: primary during neon animation, then based on discharge status after animation completes
    const fabColor = React.useMemo(() => {
        if (!neonAnimationComplete) return "primary";
        return isDischarged ? "error" : "primary";
    }, [neonAnimationComplete, isDischarged]);

    // Build the action options to pass to DockItem for page redirects
    const actionOpts = React.useMemo(() => ({
        patientEncounterId: String(patient_encounter_id),
        patientAdmissionNo: patient_admission_number,
        billingHeaderId: billingHeaderId,
        router,
    }), [patient_encounter_id, patient_admission_number, billingHeaderId, router]);

    const containerRef = React.useRef<HTMLDivElement>(null);

    const pointer = useMotionValue(Infinity);

    const DOCK_SIZE = 72;
    const VISIBLE_SIZE = 30;
    const HIDDEN_OFFSET = DOCK_SIZE - VISIBLE_SIZE;

    // Handle click outside using a custom listener
    React.useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
                if (fabOpen) {
                    setFabOpen(false);
                }
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [fabOpen]);

    // Handle mouse enter for FAB container
    const handleFabMouseEnter = () => {
        setFabOpen(true);
    };

    // Handle mouse leave for FAB container
    const handleFabMouseLeave = () => {
        setTimeout(() => {
            if (containerRef.current) {
                const dockElement = containerRef.current.querySelector('.dock-sheet');
                if (dockElement) {
                    const rect = dockElement.getBoundingClientRect();
                    const isOverDock =
                        pointer.get() !== Infinity &&
                        false;

                    if (isOverDock) return;
                }
            }
            setFabOpen(false);
        }, 100);
    };

    // Handle action click - close the dock
    const handleActionClick = () => {
        setFabOpen(false);
    };

    // Toggle FAB on click (as fallback)
    const handleFabClick = () => {
        setFabOpen(!fabOpen);
    };

    // Animation configurations for TOP and RIGHT modes
    const animate = direction === "TOP"
        ? { y: expanded ? HIDDEN_OFFSET : 0 }
        : direction === "RIGHT"
            ? { x: expanded ? -HIDDEN_OFFSET : 0 }
            : { x: 0, y: 0 };

    const motionStyle = direction === "TOP"
        ? {
            position: "fixed" as const,
            top: -HIDDEN_OFFSET,
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: 1500,
        }
        : direction === "RIGHT"
            ? {
                position: "fixed" as const,
                right: -HIDDEN_OFFSET,
                top: "10%",
                zIndex: 1500,
            }
            : {
                position: "fixed" as const,
                bottom: 32,
                right: 32,
                zIndex: 1500,
            };

    // For FAB mode - render the dock anchored to FAB
    if (direction === "FAB") {
        return (
            <div
                ref={containerRef}
                className="fab-container"
                style={{ position: "fixed", bottom: 32, right: 32, zIndex: 1500 }}
            >
                <Box
                    sx={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        gap: .75
                    }}
                    onMouseEnter={handleFabMouseEnter}
                    onMouseLeave={handleFabMouseLeave}
                >
                    {/* Dock - shown when hovering */}
                    <AnimatePresence>
                        {fabOpen && (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.8, y: 20 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.8, y: 20 }}
                                transition={{
                                    type: "spring",
                                    stiffness: 400,
                                    damping: 30,
                                }}
                                style={{
                                    overflow: "visible",
                                    width: "100%",
                                }}
                            >
                                <Sheet
                                    className="dock-sheet"
                                    variant="soft"
                                    color="primary"
                                    sx={{
                                        display: "flex",
                                        flexDirection: "column",
                                        alignItems: "center",
                                        gap: 0.5,
                                        mb: 1,
                                        p: 1,
                                        borderRadius: "20px",
                                        backdropFilter: "blur(20px)",
                                        WebkitBackdropFilter: "blur(20px)",
                                        border: "1px solid",
                                        borderColor: "divider",
                                        boxShadow: "lg",
                                        maxHeight: "75vh",
                                        overflowY: "auto",
                                        overflowX: "visible",
                                        "&::-webkit-scrollbar": {
                                            width: 4,
                                        },
                                        "&::-webkit-scrollbar-thumb": {
                                            borderRadius: 999,
                                            backgroundColor: "rgba(0,0,0,.2)",
                                        },
                                        "&::-webkit-scrollbar-track": {
                                            backgroundColor: "transparent",
                                        },
                                        "& > *": {
                                            flexShrink: 0,
                                            position: "relative",
                                            zIndex: 1,
                                        },
                                        "&:hover > *": {
                                            overflow: "visible",
                                        },
                                    }}
                                >
                                    {permittedActions.map((action, index) => {
                                        if (action.actionId === "divider") {

                                            return (

                                                <Divider
                                                    key={`divider-${index}`}
                                                    sx={{
                                                        width: "100%",
                                                        my: 0.5,
                                                        '&::before, &::after': {
                                                            borderColor: 'divider',
                                                        },
                                                        fontSize: "8px",
                                                        "--joy-palette-divider": 'var(--joy-palette-warning-800)',
                                                        color: "var(--joy-palette-warning-600)",
                                                        "--Divider-gap": "4px"
                                                    }
                                                    }
                                                >
                                                    {action.name}
                                                </Divider>
                                            );
                                        }

                                        const isActive = currentPathname ? (action.targetUrlPath ? currentPathname.startsWith(action.targetUrlPath) : false) : false;
                                        return (
                                            <DockItem
                                                key={action.actionId}
                                                action={action}
                                                isFab={true}
                                                index={index}
                                                onActionClick={handleActionClick}
                                                actionOpts={actionOpts}
                                                isActive={isActive}
                                            />
                                        );
                                    })}
                                </Sheet>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* FAB Button with Neon Border Glow Effect - Left to Right Animation */}
                    <Box sx={{ position: 'relative', display: 'inline-flex' }}>
                        <AnimatePresence mode="wait">
                            {patient_encounter_id > 0 && (
                                <motion.div
                                    key={animationKey}
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    transition={{ duration: 0.3 }}
                                    style={{
                                        position: 'absolute',
                                        top: -6,
                                        left: -6,
                                        right: -6,
                                        bottom: -6,
                                        pointerEvents: 'none',
                                        borderRadius: '20px',
                                        overflow: 'hidden',
                                    }}
                                >
                                    {/* Neon border with gradient that moves left to right */}
                                    <motion.div
                                        initial={{
                                            x: '-100%',
                                            opacity: 0.8
                                        }}
                                        animate={{
                                            x: ['-100%', '100%'],
                                            opacity: [0.8, 0.8, 0.8]
                                        }}
                                        transition={{
                                            duration: 2.5,
                                            ease: "linear",
                                            repeat: 0,
                                            times: [0, 1],
                                        }}
                                        style={{
                                            position: 'absolute',
                                            top: 0,
                                            left: 0,
                                            right: 0,
                                            bottom: 0,
                                            background: 'linear-gradient(90deg, transparent, rgba(25, 118, 210, 0.9), rgba(25, 118, 210, 0.5), rgba(25, 118, 210, 0.9), transparent)',
                                            borderRadius: '20px',
                                            padding: '3px',
                                            mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                                            maskComposite: 'exclude',
                                            WebkitMaskComposite: 'xor',
                                            WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                                        }}
                                    />

                                    {/* Second layer for glow effect with slight delay */}
                                    <motion.div
                                        initial={{
                                            x: '-100%',
                                            opacity: 0.4
                                        }}
                                        animate={{
                                            x: ['-100%', '100%'],
                                            opacity: [0.4, 0.4, 0.4]
                                        }}
                                        transition={{
                                            duration: 2.5,
                                            ease: "linear",
                                            repeat: 0,
                                            times: [0, 1],
                                            delay: 0.3,
                                        }}
                                        style={{
                                            position: 'absolute',
                                            top: -4,
                                            left: -4,
                                            right: -4,
                                            bottom: -4,
                                            background: 'linear-gradient(90deg, transparent, rgba(25, 118, 210, 0.4), rgba(25, 118, 210, 0.2), rgba(25, 118, 210, 0.4), transparent)',
                                            borderRadius: '24px',
                                            padding: '3px',
                                            filter: 'blur(8px)',
                                        }}
                                    />

                                    {/* Third layer for outer glow */}
                                    <motion.div
                                        initial={{
                                            x: '-100%',
                                            opacity: 0.3
                                        }}
                                        animate={{
                                            x: ['-100%', '100%'],
                                            opacity: [0.3, 0.3, 0.3]
                                        }}
                                        transition={{
                                            duration: 2.5,
                                            ease: "linear",
                                            repeat: 0,
                                            times: [0, 1],
                                            delay: 0.6,
                                        }}
                                        style={{
                                            position: 'absolute',
                                            top: -10,
                                            left: -10,
                                            right: -10,
                                            bottom: -10,
                                            background: 'linear-gradient(90deg, transparent, rgba(25, 118, 210, 0.2), transparent)',
                                            borderRadius: '28px',
                                            padding: '3px',
                                            filter: 'blur(15px)',
                                        }}
                                    />
                                </motion.div>
                            )}
                        </AnimatePresence>

                        <Fab
                            className="fab-button"
                            color={fabColor}
                            onClick={handleFabClick}
                            sx={{
                                width: 48,
                                height: 48,
                                borderRadius: "16px",
                                boxShadow: patient_encounter_id > 0 ? '0 0 20px rgba(25, 118, 210, 0.3)' : 'lg',
                                display: "flex",
                                flexDirection: "column",
                                alignItems: "center",
                                justifyContent: "center",
                                transition: "all 0.2s ease",
                                padding: "1px",
                                position: 'relative',
                                zIndex: 1,
                                "&:hover": {
                                    transform: "scale(1.05)",
                                    boxShadow: "xl",
                                }
                            }}
                        >
                            <motion.div
                                animate={{ rotate: fabOpen ? 180 : 0 }}
                                transition={{ duration: 0.2 }}
                                style={{
                                    display: "flex",
                                    flexDirection: "column",
                                    alignItems: "center",
                                    justifyContent: "center",
                                }}
                            >
                                {fabOpen ? (
                                    <CloseIcon sx={{ fontSize: 24 }} />
                                ) : (
                                    <>
                                        <NavigationIcon sx={{ fontSize: 20 }} />
                                        <Typography
                                            level="body-xs"
                                            sx={{
                                                fontWeight: "bold",
                                                fontSize: "9px",
                                                color: "#fff",
                                                marginTop: "1px",
                                                lineHeight: 1
                                            }}
                                        >
                                            IPD
                                        </Typography>
                                    </>
                                )}
                            </motion.div>
                        </Fab>
                    </Box>
                </Box>
            </div>
        );
    }

    // For TOP and RIGHT modes - also support dividers
    return (
        <motion.div
            animate={animate}
            transition={{
                type: "spring",
                stiffness: 320,
                damping: 28,
            }}
            style={motionStyle}
        >
            <Box
                onMouseEnter={() => setExpanded(true)}
                onMouseLeave={() => {
                    setExpanded(false);
                    pointer.set(Infinity);
                }}
                onFocusCapture={() => setExpanded(true)}
                onBlurCapture={() => setExpanded(false)}
                onMouseMove={(e) =>
                    pointer.set(
                        direction === "TOP"
                            ? e.clientX
                            : e.clientY
                    )
                }
                sx={{
                    position: "relative",
                    display: "flex",
                    flexDirection:
                        direction === "TOP"
                            ? "row"
                            : "column",
                    alignItems: "center",
                    gap: 0.5,
                    px: 1,
                    py: 1.5,
                    maxWidth:
                        direction === "TOP"
                            ? "90vw"
                            : undefined,
                    maxHeight:
                        direction === "RIGHT"
                            ? "80vh"
                            : undefined,
                    overflowX:
                        direction === "TOP"
                            ? "auto"
                            : "visible",
                    overflowY:
                        direction === "RIGHT"
                            ? "auto"
                            : "hidden",
                    borderRadius:
                        direction === "TOP"
                            ? "0 0 20px 20px"
                            : "20px 0 0 20px",
                    bgcolor: "background.surface",
                    backdropFilter: "blur(20px)",
                    WebkitBackdropFilter: "blur(20px)",
                    border: "1px solid",
                    borderColor: "divider",
                    boxShadow: "lg",
                    pr: direction === "RIGHT" ? 3 : 1,
                    "&::-webkit-scrollbar": {
                        width: 4,
                        height: 4,
                    },
                    "&::-webkit-scrollbar-thumb": {
                        borderRadius: 999,
                        backgroundColor: "rgba(0,0,0,.2)",
                    },
                    "&:hover > *": {
                        overflow: "visible",
                    },
                }}
            >
                <Box
                    sx={
                        direction === "TOP"
                            ? {
                                position: "absolute",
                                top: -18,
                                left: "50%",
                                transform: "translateX(-50%)",
                                width: 80,
                                height: 18,
                                borderRadius: "0 0 12px 12px",
                                bgcolor: "primary.500",
                                boxShadow: "sm",
                            }
                            : {
                                position: "absolute",
                                left: -10,
                                top: "50%",
                                transform: "translateY(-50%)",
                                width: 18,
                                height: 80,
                                borderRadius: "12px 0 0 12px",
                                bgcolor: "primary.500",
                                boxShadow: "sm",
                            }
                    }
                />

                {permittedActions.map((action, index) => {
                    if (action.actionId === "divider") {

                        return (
                            <Divider
                                key={`divider-${index}`}
                                orientation={direction === "TOP" ? "vertical" : "horizontal"}
                                sx={{
                                    my: direction === "TOP" ? 0 : 0.5,
                                    mx: direction === "TOP" ? 0.5 : 0,
                                    height: direction === "TOP" ? 30 : 'auto',
                                    width: direction === "TOP" ? 'auto' : '100%',
                                    '&::before, &::after': {
                                        borderColor: 'divider',
                                    },
                                    '& .MuiDivider-wrapper': {
                                        fontSize: '10px',
                                        fontWeight: 600,
                                        color: 'text.secondary',
                                        px: 1,
                                    }
                                }}
                            >
                                {action.name}
                            </Divider>
                        );
                    }

                    const isActive = currentPathname ? (action.targetUrlPath ? currentPathname.startsWith(action.targetUrlPath) : false) : false;
                    return (
                        <DockItem
                            key={action.actionId}
                            action={action}
                            mouseY={pointer}
                            isActive={isActive}
                        />
                    );
                })}
            </Box>
        </motion.div>
    );
};

export default dynamic(() => Promise.resolve(IPDNavigator), {
    ssr: false,
});