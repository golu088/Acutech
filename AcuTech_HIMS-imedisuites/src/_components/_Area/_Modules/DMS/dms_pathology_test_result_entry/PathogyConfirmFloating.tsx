import React, { useState, useRef } from "react";
import {
    useFloating,
    offset,
    flip,
    shift,
    autoUpdate,
    FloatingPortal,
    FloatingArrow,
    useClick,
    useDismiss,
    useRole,
    useInteractions,
    arrow,
    FloatingFocusManager,
} from "@floating-ui/react";
import {
    Modal,
    ModalDialog,
    Typography,
    Button,
    Stack,
    FormControl,
    FormLabel,
    Select,
    Option,
    Textarea,
    Autocomplete,
    Sheet,
    CardContent,
    CardActions,
    Card,
    Alert,
    DialogTitle,
    ModalClose,
    DialogContent,
    Divider,
} from "@mui/joy";
import CloseIcon from "@mui/icons-material/Close";
import DoneIcon from "@mui/icons-material/Done";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import {
    CSSDialogTitle,
    mobileModelCSS,
} from "@acutech_appearance/customStyle";
import { iconSize_15px } from "@acutech_appearance/iconSize";

const ARROW_WIDTH = 15;
const ARROW_HEIGHT = 10;

interface IBillingCancelPopupProps {
    open: boolean;
    anchorEl: HTMLElement | null;
    onClose: () => void;
    onHandleConfirmYes: () => void;
}

export default function PathogyConfirmFloating({
    open,
    anchorEl,
    onClose,
    onHandleConfirmYes
}: IBillingCancelPopupProps) {
    const [openFloating, setOpenFloating] = useState(false);

    const arrowRef = React.useRef(null);

    const { refs, floatingStyles, context } = useFloating({
        open: open,
        middleware: [
            offset(5),
            flip({ fallbackAxisSideDirection: "start", crossAxis: true }),
            shift(),
            arrow({
                element: arrowRef,
            }),
        ],
        whileElementsMounted: autoUpdate,
    });

    const org_popover_click = useClick(context);
    const org_popover_dismiss = useDismiss(context);
    const org_popover_role = useRole(context);

    const { getReferenceProps, getFloatingProps } = useInteractions([
        org_popover_click,
        org_popover_dismiss,
        org_popover_role,
    ]);

    React.useEffect(() => {
        if (anchorEl) refs.setReference(anchorEl);
    }, [anchorEl, refs]);

    const handleClickCancel = () => setOpenFloating(true);
    const handleCloseAll = () => {
        setOpenFloating(false);
        onClose();
    };

    const handleFloatingYes = () => {
        setOpenFloating(false);
        onClose();
        onHandleConfirmYes();
    };

    return (
        <>
            {open && (
                <FloatingFocusManager context={context} modal={true}>
                    <FloatingPortal>
                        {openFloating && (
                            <div
                                ref={refs.setFloating}
                                {...getFloatingProps()}
                                style={{ zIndex: 1500, ...floatingStyles }}
                            >
                                <FloatingArrow
                                    fill="#c7dff7"
                                    ref={arrowRef}
                                    context={context}
                                    width={ARROW_WIDTH}
                                    height={ARROW_HEIGHT}
                                    style={{
                                        left: context.middlewareData.arrow?.x ?? undefined,
                                        top: context.middlewareData.arrow?.y ?? undefined,
                                    }}
                                />

                                <Card
                                    variant="soft"
                                    color="primary"
                                    sx={{
                                        zIndex: 1,
                                        display: "flex",
                                        justifyContent: "center",
                                    }}
                                >
                                   
                                    <CardContent orientation="vertical">
                                        <Alert
                                            size="sm"
                                            startDecorator={
                                                <WarningAmberIcon fontSize="small" />
                                            }
                                        >
                                            Are you sure? Once you link it, you cannot
                                            undo
                                        </Alert>
                                    </CardContent>
                                    <CardActions
                                        sx={{
                                            display: "flex",
                                            justifyContent: "flex-end",
                                        }}
                                    >
                                        <Button
                                            size="sm"
                                            color="danger"
                                            variant="soft"
                                            onClick={handleCloseAll}
                                            startDecorator={
                                                <CloseIcon sx={{ ...iconSize_15px }} />
                                            }
                                        >
                                            No
                                        </Button>

                                        <Button
                                            size="sm"
                                            onClick={handleFloatingYes}
                                            startDecorator={
                                                <DoneIcon sx={{ ...iconSize_15px }} />
                                            }
                                        >
                                            Yes
                                        </Button>
                                    </CardActions>
                                </Card>
                            </div>
                        )}
                    </FloatingPortal>
                </FloatingFocusManager>
            )}

            {open && !openFloating && handleClickCancel()}
        </>
    );
}
