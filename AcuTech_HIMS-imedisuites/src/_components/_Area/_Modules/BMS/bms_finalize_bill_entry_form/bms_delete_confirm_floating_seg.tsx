"use client";
import * as React from "react";
import { Button, Card, CardActions, CardContent, Typography } from "@mui/joy";
import { Backdrop } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import DoneIcon from "@mui/icons-material/Done";
import {
    arrow,
    autoUpdate,
    flip,
    FloatingArrow,
    offset,
    shift,
    useFloating,
} from "@floating-ui/react";

export interface IAnchorRect {
    x: number;
    y: number;
    top: number;
    left: number;
    bottom: number;
    right: number;
    width: number;
    height: number;
}

interface IProps {
    open: boolean;
    anchorRect: IAnchorRect | null;
    message?: string;
    onConfirm: () => void;
    onCancel: () => void;
}

const ARROW_WIDTH = 15;
const ARROW_HEIGHT = 10;
const Bms_delete_confirm_floating_seg = ({
    open,
    anchorRect,
    message = "Are you sure to delete this Row?",
    onConfirm,
    onCancel,
}: IProps) => {
    const arrowRef = React.useRef(null);

    const virtualReference = React.useMemo(() => {
        if (!anchorRect) return undefined;
        return {
            getBoundingClientRect: () => ({
                x: anchorRect.x,
                y: anchorRect.y,
                top: anchorRect.top,
                left: anchorRect.left,
                bottom: anchorRect.bottom,
                right: anchorRect.right,
                width: anchorRect.width,
                height: anchorRect.height,
            }),
        } as unknown as Element;
    }, [anchorRect]);

    const { refs, floatingStyles, context } = useFloating({
        open,
        onOpenChange: (isOpen) => {
            if (!isOpen) onCancel();
        },
        elements: {
            reference: virtualReference,
        },
        middleware: [
            offset(2),
            flip({ fallbackAxisSideDirection: "end", crossAxis: true }),
            shift(),
            arrow({ element: arrowRef }),
        ],
        whileElementsMounted: autoUpdate,
    });

    React.useEffect(() => {
        if (!open) return;
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") onCancel();
        };
        document.addEventListener("keydown", handleKeyDown);
        return () => document.removeEventListener("keydown", handleKeyDown);
    }, [open, onCancel]);

    if (!open) return null;

    return (
        <React.Fragment>
            <Backdrop sx={{ zIndex: 999 }} open={open} />
            <div
                ref={refs.setFloating}
                role="alertdialog"
                aria-modal="true"
                style={{ zIndex: 1500, ...floatingStyles, width: "300px" }}
            >
                <Card variant="soft" color="primary">
                    <FloatingArrow
                        fill="#c7dff7"
                        ref={arrowRef}
                        context={context}
                        width={ARROW_WIDTH}
                        height={ARROW_HEIGHT}
                    />
                    <CardContent orientation="vertical">
                        <CardContent>
                            <Typography level="title-md">{message}</Typography>
                        </CardContent>
                    </CardContent>
                    <CardActions sx={{ display: "flex", justifyContent: "flex-end" }}>
                        <Button
                            size="sm"
                            onClick={onCancel}
                            variant="soft"
                            color="danger"
                            startDecorator={<CloseIcon fontSize="small" />}
                        >
                            No
                        </Button>
                        <Button
                            size="sm"
                            onClick={onConfirm}
                            startDecorator={<DoneIcon fontSize="small" />}
                        >
                            Yes
                        </Button>
                    </CardActions>
                </Card>
            </div>
        </React.Fragment>
    );
};
export default React.memo(Bms_delete_confirm_floating_seg);
Bms_delete_confirm_floating_seg.displayName = "Bms_delete_confirm_floating_seg";