"use client";
import * as React from "react";
import { Grid, Stack, Tooltip } from "@mui/joy";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import SwitchRF from "@acutech_lib/SwitchRF";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import { containerSpacing2CSS } from "@acutech_appearance/customStyle";

export interface ISymMyProfilePreferenceData {
    swt_show_master_in_menu: boolean;

}

export interface ISymMyProfilePreferenceTabSegRef {
    getData: () => Promise<{
        isValidated: boolean;
        params: ISymMyProfilePreferenceData;
    }>;
    clearAll: () => void;
}

interface ISymMyProfilePreferenceTabSegProps {
    swt_show_master_in_menu?: boolean;

}

const defaultValues: ISymMyProfilePreferenceData = {
    swt_show_master_in_menu: false,

};

const Sym_my_profile_preference_tab_seg = React.forwardRef<
    ISymMyProfilePreferenceTabSegRef,
    ISymMyProfilePreferenceTabSegProps
>(({ swt_show_master_in_menu }, ref) => {
    const formMethods = useForm<ISymMyProfilePreferenceData>({
        defaultValues: {
            ...defaultValues,
            swt_show_master_in_menu: swt_show_master_in_menu ?? false,

        },
        mode: "onChange",
    });

    const {
        getValues,
        handleSubmit,
        reset,
    } = formMethods;

    React.useImperativeHandle(ref, () => ({
        getData: async () => {
            let isValidated = true;
            let params = getValues();

            await handleSubmit(
                (param1) => {
                    params = { ...param1 };
                },
                (_param: FieldErrors<ISymMyProfilePreferenceData>) => {
                    isValidated = false;
                }
            )();

            return { isValidated, params };
        },
        clearAll: () => {
            reset({ ...defaultValues });
        },
    }));

    return (
        <FormProvider {...formMethods}>
            <Grid container sx={{ ...containerSpacing2CSS, p: 2 }} spacing={2}>
                <Grid xs={12} sm={6} md={4}>
                    <Tooltip title={"Show/hide master pages in menu."}>
                        <Stack spacing={0.5} direction={"row"} >
                            <FormLabelAT  >{"Master in menu :"}</FormLabelAT>
                            <SwitchRF size='sm' name="swt_show_master_in_menu"
                                startDecorator={"No"} endDecorator={"Yes"}
                            ></SwitchRF>
                        </Stack>
                    </Tooltip>
                </Grid>

            </Grid>


        </FormProvider >
    );
});

Sym_my_profile_preference_tab_seg.displayName = "Sym_my_profile_preference_tab_seg";

export default React.memo(Sym_my_profile_preference_tab_seg);
