'use client';
import * as React from "react";
import { Grid } from '@mui/joy';
import { FormProvider, useForm } from "react-hook-form";
import { containerSpacing1CSS } from "@acutech_appearance/customStyle";
import Sym_referred_by_master_list_segment from "./sym_referred_by_master_list_segment";


const SYM_referred_by_master_list_section = () => {
    const formMethods = useForm({
    });
    const {
        getValues,
        reset,
        handleSubmit,
        watch,
        setValue,
        formState: { isValid: fromIsValid },
    } = formMethods;

    return (
        <FormProvider {...formMethods}>
            <Grid container sx={containerSpacing1CSS} sm={12}>
                <Grid sm={12}>
                    <Sym_referred_by_master_list_segment />
                </Grid>
            </Grid>
        </FormProvider>

    );
};

export default React.memo(SYM_referred_by_master_list_section);
SYM_referred_by_master_list_section.displayName = "SYM_referred_by_master_list_section"
