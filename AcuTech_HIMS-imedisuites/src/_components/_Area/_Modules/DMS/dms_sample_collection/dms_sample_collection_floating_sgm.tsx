
"use client";
import * as React from "react";
import { FormProvider, UseFieldArrayUpdate, useForm } from "react-hook-form";
import { Button, Card, CardActions, CardContent, Typography, useTheme } from "@mui/joy";
import { arrow, autoUpdate, flip, FloatingArrow, FloatingFocusManager, FloatingPortal, offset, shift, useClick, useDismiss, useFloating, useInteractions, useRole, } from "@floating-ui/react";
import { useMediaQuery } from "@mui/material";
import DoneIcon from '@mui/icons-material/Done';
import CloseIcon from "@mui/icons-material/Close";
import DateTimePickerRF from "@acutech_lib/DateTimePickerRF";
import { IFloadingRefs } from "./dms_patient_sample_collection_item_details_popup_sgm";
interface IProps {
    removeok: { isPopper: boolean; removeIndex: number };
    handleOnNo: () => void;
    yesRefData: any
    handleOkCallback: (refid: any) => void,
    updateProgress?: UseFieldArrayUpdate<any, "adjustment_List">
    getValue?: any[] | undefined;
    collectionIndex?: number
}

const Dms_sample_collection_floating_sgm = (
    {
        ref,
        removeok,
        handleOnNo,
        handleOkCallback,
        yesRefData,
        updateProgress,
        getValue,
        collectionIndex
    }: IProps & {
        ref?: React.RefObject<unknown>;
    }
) => {
    const arrowRef = React.useRef(null);
    const { refs: resetRef, floatingStyles, context, middlewareData } = useFloating({
        open: removeok.isPopper,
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



    const formMethods = useForm({
        defaultValues: {
            dt_change_collection: yesRefData?.selectedDate || null,
        },
    });

    const { handleSubmit, setValue } = formMethods;

    React.useEffect(() => {
        handleOkCallback(resetRef);
    }, [resetRef, handleOkCallback]);

    React.useEffect(() => {
        if (yesRefData?.selectedDate) {
            setValue("dt_change_collection", yesRefData.selectedDate);
        }
    }, [yesRefData?.selectedDate, setValue]);

    const onSubmit = (formValues: any) => {
        const updatedDate = formValues.dt_change_collection;
        const index = collectionIndex;

        if (
            typeof index === "number" &&
            typeof updateProgress === "function" &&
            Array.isArray(getValue)
        ) {
            const oldItem = getValue[index];
            const newItem = {
                ...oldItem,
                collection_on_date: updatedDate,
            };
            updateProgress(index, newItem);
        }

        handleOnNo();
    };



    return (
        <FormProvider {...formMethods}>
            <FloatingFocusManager context={context} modal={false}>
                <FloatingPortal >
                    <div ref={resetRef.setFloating}
                        style={{ zIndex: 999999, ...floatingStyles }}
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
                                    <DateTimePickerRF
                                        formatMode={"ISO"}
                                        name="dt_change_collection"
                                        label="Collection ON">

                                    </DateTimePickerRF>
                                    {/* <Typography level="title-sm">Are you sure want to Delete ({props?.ItemName})?</Typography> */}
                                </CardContent>
                            </CardContent>
                            <CardActions sx={{ display: "flex", justifyContent: "space-between" }}>
                                {/* <Stack > */}
                                <Button size="sm" onClick={() => { handleOnNo() }} variant="soft" color="danger" startDecorator={<CloseIcon fontSize="small" />}
                                    title={"No"}>Dismiss </Button>

                                <Button size="sm" startDecorator={<DoneIcon fontSize="small" />}
                                    title={"Yes"}
                                    onClick={handleSubmit(onSubmit)}
                                > Change </Button>
                                {/* </Stack> */}
                            </CardActions>
                        </Card>
                    </div></FloatingPortal>
            </FloatingFocusManager>
        </FormProvider>
    );
};
export default React.memo(Dms_sample_collection_floating_sgm);
Dms_sample_collection_floating_sgm.displayName = "Dms_sample_collection_floating_sgm";

