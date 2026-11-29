import React from "react";
import {
    useFloating,
    offset,
    flip,
    shift,
    arrow,
    autoUpdate,
} from "@floating-ui/react";

interface IProps {
    open: boolean;
    anchorEl: HTMLElement | null;
    message: string;
    onConfirm: () => void;
    onCancel: () => void;
    variant?: "error" | "success" | "warning" | "info";
}

const CommonFloatingConfirm: React.FC<IProps> = ({
    open,
    anchorEl,
    message,
    onConfirm,
    onCancel,
    variant = "info",
}) => {

    const arrowRef = React.useRef<HTMLDivElement | null>(null);

    const { x, y, strategy, refs, middlewareData, placement } = useFloating({
        placement: "bottom-end",
        middleware: [
            offset(10),
            flip(),
            shift({ padding: 8 }),
            arrow({ element: arrowRef }),
        ],
        whileElementsMounted: autoUpdate,
    });

    React.useEffect(() => {
        if (anchorEl) {
            refs.setReference(anchorEl);
        }
    }, [anchorEl]);

    if (!open) return null;

    const themeMap = {
        error: {
            bg: "#fdecea",
            border: "#f5c2c0",
            text: "#b71c1c",
            button: "#c62828",
        },
        success: {
            bg: "#e8f5e9",
            border: "#c8e6c9",
            text: "#1b5e20",
            button: "#2e7d32",
        },
        warning: {
            bg: "#fff8e1",
            border: "#ffe082",
            text: "#e65100",
            button: "#ef6c00",
        },
        info: {
            bg: "#e3f2fd",
            border: "#90caf9",
            text: "#0d47a1",
            button: "#1565c0",
        },
    };

    const theme = themeMap[variant];

    const { x: arrowX, y: arrowY } = middlewareData.arrow || {};

    const staticSide = {
        top: "bottom",
        right: "left",
        bottom: "top",
        left: "right",
    }[placement.split("-")[0]] as string;

    return (
        <div
            ref={refs.setFloating}
            style={{
                position: strategy,
                top: y ?? 0,
                left: x ?? 0,
                background: theme.bg,
                border: `1px solid ${theme.border}`,
                padding: 12,
                borderRadius: 8,
                width: 230,
                boxShadow: "0 8px 24px rgba(0,0,0,0.15)",
                zIndex: 9999,
            }}
        >
            {/* Arrow */}
            <div
                ref={arrowRef}
                style={{
                    position: "absolute",
                    width: 10,
                    height: 10,
                    background: theme.bg,
                    borderLeft: `1px solid ${theme.border}`,
                    borderTop: `1px solid ${theme.border}`,
                    transform: "rotate(45deg)",
                    left: arrowX != null ? `${arrowX}px` : "",
                    top: arrowY != null ? `${arrowY}px` : "",
                    [staticSide]: "-5px",
                }}
            />

            <div
                style={{
                    fontSize: 13,
                    marginBottom: 10,
                    color: theme.text,
                    fontWeight: 500,
                }}
            >
                {message}
            </div>

            <div style={{ display: "flex", justifyContent: "flex-end", gap: 8 }}>
                <button
                    onClick={onCancel}
                    style={{
                        background: "#f5f5f5",
                        border: "none",
                        padding: "4px 8px",
                        borderRadius: 4,
                        cursor: "pointer",
                    }}
                >
                    Cancel
                </button>

                <button
                    onClick={onConfirm}
                    style={{
                        background: theme.button,
                        color: "#fff",
                        border: "none",
                        padding: "4px 8px",
                        borderRadius: 4,
                        cursor: "pointer",
                    }}
                >
                    Confirm
                </button>
            </div>
        </div>
    );
};

export default React.memo(CommonFloatingConfirm);
