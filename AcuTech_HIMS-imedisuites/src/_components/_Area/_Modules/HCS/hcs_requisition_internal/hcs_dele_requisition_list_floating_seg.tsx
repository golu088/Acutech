"use client";
import * as React from "react";
import { useForm } from "react-hook-form";
import { Button, Card, CardActions, CardContent, Typography, useTheme } from "@mui/joy";
import { arrow, autoUpdate, flip, FloatingArrow, FloatingFocusManager, FloatingPortal, offset, shift, useClick, useDismiss, useFloating, useInteractions, useRole, } from "@floating-ui/react";
import { useMediaQuery } from "@mui/material";
import { IFloadingRefs } from "./hcs_requition_list_segment";
import DoneIcon from '@mui/icons-material/Done';
import CloseIcon from "@mui/icons-material/Close";
interface IProps {
    removeok: { isPopper: boolean; removeIndex: number };
    handleOnNo: () => void;
    index: number, removeIndex: (index: number) => void,
    handleOkCallback: (refid: IFloadingRefs) => void,
    ItemName?: string | null
}
interface IFinalizeBtnDetails {
    ddl_finalize_by: string;
    dt_finalize_on: Date | null;
    txt_remarks: string;
}
const Hcs_dele_requisition_list_floating_seg = (
    {
        ref,
        ...props
    }: IProps & {
        ref?: React.RefObject<unknown>;
    }
) => {
    const arrowRef = React.useRef(null);
    const { refs: resetRef, floatingStyles, context, middlewareData } = useFloating({
        open: props.removeok.isPopper,
        middleware: [offset(2), flip({ fallbackAxisSideDirection: "start", crossAxis: true }), shift(), arrow({ element: arrowRef, }),],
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
    const ARROW_WIDTH = 15;
    const ARROW_HEIGHT = 10;

    const initValues: IFinalizeBtnDetails = {
        ddl_finalize_by: "",
        txt_remarks: "",
        dt_finalize_on: null,
    };
    const formMethods = useForm<IFinalizeBtnDetails>({
        defaultValues: initValues,
    });
    const {
        handleSubmit,
        watch,
        setValue,
        clearErrors,
        reset,
        getValues,
        formState: { isValid: fromIsValid },
        setFocus,
    } = formMethods;
    const theme = useTheme();
    const md = useMediaQuery(theme.breakpoints.up("md"));
    const sm = useMediaQuery(theme.breakpoints.up("sm"));
    const xs = useMediaQuery(theme.breakpoints.up("xs"));

    React.useEffect(() => {
        props.handleOkCallback(resetRef)
    }, [resetRef, props.handleOkCallback])

    return (
        <FloatingFocusManager context={context} modal={false}>
            <FloatingPortal >
                <div ref={resetRef.setFloating}
                    style={{ zIndex: 999, ...floatingStyles }}
                    {...getFloatingProps()}>
                    <Card variant="soft" color="primary" sx={{ zIndex: 1, display: "flex", justifyContent: "center" }} >
                        <FloatingArrow
                            fill="#c7dff7"
                            ref={arrowRef}
                            context={context}
                            width={ARROW_WIDTH}
                            height={ARROW_HEIGHT} />
                        <CardContent orientation="vertical">
                            <CardContent>
                                <Typography level="title-sm">Are you sure want to Delete ({props?.ItemName})?</Typography>
                            </CardContent>
                        </CardContent>
                        <CardActions sx={{ display: "flex", justifyContent: "space-between" }}>
                            {/* <Stack > */}
                            <Button size="sm" onClick={() => { props.handleOnNo() }} variant="soft" color="danger" startDecorator={<CloseIcon fontSize="small" />}
                                title={"No"}>No </Button>

                            <Button size="sm" startDecorator={<DoneIcon fontSize="small" />}
                                title={"Yes"} onClick={() => { props.removeIndex(props?.index), props?.handleOnNo() }}  > Yes </Button>
                            {/* </Stack> */}
                        </CardActions>
                    </Card>
                </div></FloatingPortal>
        </FloatingFocusManager>
    );
};
export default React.memo(Hcs_dele_requisition_list_floating_seg);
Hcs_dele_requisition_list_floating_seg.displayName = "Hcs_dele_requisition_list_floating_seg";
