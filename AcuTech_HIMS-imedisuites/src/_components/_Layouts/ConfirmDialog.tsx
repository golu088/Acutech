"use client";

import * as React from "react";
import {
    Modal,
    ModalDialog,
    Typography,
    Button,
    Stack,
    Box,
    Divider,
} from "@mui/joy";

// ─── Icons ────────────────────────────────────────────────────────────────────
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import HelpOutlineIcon from "@mui/icons-material/HelpOutline";
import LayoutSet1 from "./LayoutSet1";

// ────────────────────────────────────────────────────────────────────────────────
// Types
// ────────────────────────────────────────────────────────────────────────────────

export type ConfirmDialogVariant =
    | "success"
    | "error"
    | "warning"
    | "info"
    | "confirm";

export interface IConfirmDialogAction {
    /** Button label */
    label: string;
    /** MUI Joy color */
    color?:
    | "primary"
    | "neutral"
    | "danger"
    | "success"
    | "warning";
    /** MUI Joy variant */
    variant?: "solid" | "outlined" | "soft" | "plain";
    /** Called when this button is clicked */
    onClick: () => void;
    /** Show spinner on this button */
    loading?: boolean;
}

export interface IConfirmDialogProps {
    open: boolean;
    onClose?: () => void;
    /** Visual type – drives icon + accent color */
    type?: ConfirmDialogVariant;
    title: string;
    description?: React.ReactNode;
    /** Custom action buttons. Defaults to a single "OK" button if omitted. */
    actions?: IConfirmDialogAction[];
    /** Min width of dialog (default 380) */
    minWidth?: number;
}

// ────────────────────────────────────────────────────────────────────────────────
// Variant config
// ────────────────────────────────────────────────────────────────────────────────

interface IVariantConfig {
    icon: React.ReactNode;
    accentColor: string;
    bgColor: string;
    borderColor: string;
}

const variantConfig: Record<ConfirmDialogVariant, IVariantConfig> = {
    success: {
        icon: <CheckCircleOutlineIcon sx={{ fontSize: 32, color: "#1a7f4b" }} />,
        accentColor: "#1a7f4b",
        bgColor: "#f0fdf6",
        borderColor: "#bbf7d0",
    },
    error: {
        icon: <ErrorOutlineIcon sx={{ fontSize: 32, color: "#c0392b" }} />,
        accentColor: "#c0392b",
        bgColor: "#fff5f5",
        borderColor: "#fecaca",
    },
    warning: {
        icon: <WarningAmberIcon sx={{ fontSize: 32, color: "#b45309" }} />,
        accentColor: "#b45309",
        bgColor: "#fffbeb",
        borderColor: "#fde68a",
    },
    info: {
        icon: <InfoOutlinedIcon sx={{ fontSize: 32, color: "#0369a1" }} />,
        accentColor: "#0369a1",
        bgColor: "#eff6ff",
        borderColor: "#bfdbfe",
    },
    confirm: {
        icon: <HelpOutlineIcon sx={{ fontSize: 32, color: "#007475" }} />,
        accentColor: "#007475",
        bgColor: "#f0fdfa",
        borderColor: "#99f6e4",
    },
};

// ────────────────────────────────────────────────────────────────────────────────
// Component
// ────────────────────────────────────────────────────────────────────────────────

const ConfirmDialog = ({
    open,
    onClose,
    type = "confirm",
    title,
    description,
    actions,
    minWidth = 380,
}: IConfirmDialogProps) => {
    const cfg = variantConfig[type];

    const defaultActions: IConfirmDialogAction[] = [
        {
            label: "OK",
            color: "primary",
            variant: "solid",
            onClick: () => onClose?.(),
        },
    ];

    const resolvedActions = actions ?? defaultActions;

    return (

        <Modal open={open} onClose={onClose} sx={{
            '& .ToolBarContainer': {
                borderRadius: '10px 10px 0 0'
            }
        }}>
            <ModalDialog
                sx={{
                    minWidth,
                    maxWidth: "90vw",
                    p: 0,
                    overflow: "hidden",
                    borderRadius: "12px",
                    boxShadow: "0 8px 32px rgba(0,0,0,0.12)",
                }}
            >

                <LayoutSet1
                    title={title}

                    sx={{
                        borderRadius: "16px",
                        margin: 0,
                        boxShadow: "none",
                        borderColor: "divider",
                    }}
                >

                    {/* ── Body ────────────────────────────────────────────────── */}
                    <Stack
                        sx={{
                            px: 3,
                            pt: 2.5,
                            pb: 2,
                            bgcolor: cfg.bgColor,
                            gap: 1.5,
                        }}
                    >
                        {/* Icon + Title */}
                        <Stack direction="row" alignItems="flex-start" gap={1.5}>
                            <Box sx={{ flexShrink: 0, mt: "2px" }}>{cfg.icon}</Box>

                            <Stack gap={0.5}>


                                {description && (
                                    <Typography
                                        level="body-sm"
                                        sx={{
                                            color: "text.secondary",
                                            lineHeight: 1.6,
                                        }}
                                    >
                                        {description}
                                    </Typography>
                                )}
                            </Stack>
                        </Stack>
                    </Stack>

                    <Divider sx={{ borderColor: cfg.borderColor }} />

                    {/* ── Actions ─────────────────────────────────────────────── */}
                    <Stack
                        direction="row"
                        justifyContent="flex-end"
                        gap={1}
                        sx={{
                            px: 2.5,
                            py: 1.5,
                            bgcolor: "background.surface",
                        }}
                    >
                        {resolvedActions.map((action, idx) => (
                            <Button
                                key={idx}
                                size="sm"
                                color={action.color ?? "neutral"}
                                variant={action.variant ?? "outlined"}
                                onClick={action.onClick}
                                loading={action.loading ?? false}
                            >
                                {action.label}
                            </Button>
                        ))}
                    </Stack>
                </LayoutSet1>


            </ModalDialog>
        </Modal>


    );
};

export default React.memo(ConfirmDialog);
ConfirmDialog.displayName = "ConfirmDialog";