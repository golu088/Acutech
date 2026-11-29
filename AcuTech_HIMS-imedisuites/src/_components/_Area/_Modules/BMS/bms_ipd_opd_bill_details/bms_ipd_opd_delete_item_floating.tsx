import * as React from "react";
import {
    useFloating,
    offset,
    flip,
    shift,
    autoUpdate,
    useClick,
    useDismiss,
    useRole,
    useInteractions,
    arrow,
    FloatingPortal,
    FloatingFocusManager,
    FloatingArrow,
} from "@floating-ui/react";
import { Button, Sheet, Typography, Stack, Card, Alert } from "@mui/joy";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";

const ARROW_WIDTH = 15;
const ARROW_HEIGHT = 10;

interface IBmsBillingDeleteItemFloatingProps {
    children: React.ReactNode;
    onConfirm: () => void;
    message?: string;
    confirmLabel?: string;
    cancelLabel?: string;
    item_name: string | undefined
}

const Bms_ipd_opd_delete_item_floating: React.FC<
    IBmsBillingDeleteItemFloatingProps
> = ({
    children,
    onConfirm,
    message,
    confirmLabel = "Delete",
    cancelLabel = "Cancel",
    item_name
}) => {
        const [open, setOpen] = React.useState(false);
        const arrowRef = React.useRef(null);

        const { refs, floatingStyles, context, middlewareData } = useFloating({
            open,
            onOpenChange: setOpen,
            middleware: [
                offset(6),
                flip({ fallbackAxisSideDirection: "start", crossAxis: true }),
                shift(),
                arrow({ element: arrowRef }),
            ],
            whileElementsMounted: autoUpdate,
        });

        const click = useClick(context);
        const dismiss = useDismiss(context);
        const role = useRole(context, { role: "dialog" });

        const { getReferenceProps, getFloatingProps } = useInteractions([
            click,
            dismiss,
            role,
        ]);

        return (
            <>
                <span ref={refs.setReference} {...getReferenceProps()}>
                    {children}
                </span>

                {open && (
                    <FloatingPortal>
                        <FloatingFocusManager context={context} modal={false}>
                            <div
                                ref={refs.setFloating}
                                {...getFloatingProps()}
                                style={{
                                    zIndex: 2000,
                                    ...floatingStyles,
                                }}
                            >

                                <FloatingArrow
                                    ref={arrowRef}
                                    context={context}
                                    width={ARROW_WIDTH}
                                    height={ARROW_HEIGHT}
                                    fill="#ffeaea"
                                    style={{
                                        position: "absolute",
                                        left: middlewareData.arrow?.x ?? "",
                                        top: middlewareData.arrow?.y ?? "",
                                    }}
                                />

                                <Card
                                    variant="soft"
                                    color="danger"
                                    sx={{
                                        display: "flex",
                                        flexDirection: "column",
                                        p: 1.2,
                                        minWidth: 220,
                                        boxShadow: "0 4px 10px rgba(0,0,0,0.15)",
                                    }}
                                >
                                    <Alert
                                        size="sm"
                                        startDecorator={<WarningAmberIcon fontSize="small" />}
                                        variant="soft"
                                        color="danger"
                                        sx={{ mb: 1 }}
                                    >
                                        <Typography level="body-sm">{message ?? `Are you sure you want to delete this item[${item_name}] ?`}</Typography>
                                    </Alert>

                                    <Stack direction="row" spacing={1} justifyContent="flex-end">
                                        <Button
                                            size="sm"
                                            variant="plain"
                                            color="neutral"
                                            onClick={() => setOpen(false)}
                                        >
                                            {cancelLabel}
                                        </Button>

                                        <Button
                                            size="sm"
                                            variant="solid"
                                            color="danger"
                                            onClick={() => {
                                                setOpen(false);
                                                onConfirm();
                                            }}
                                        >
                                            {confirmLabel}
                                        </Button>
                                    </Stack>
                                </Card>
                            </div>
                        </FloatingFocusManager>
                    </FloatingPortal>
                )}
            </>
        );
    };

export default Bms_ipd_opd_delete_item_floating;
