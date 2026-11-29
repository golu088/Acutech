"use client";
import {
    containerSpacing1CSS
} from "@acutech_appearance/customStyle";
import CKEditorClientRF from "@acutech_lib/CKEditorClientRF";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import * as React from "react";
import { FormProvider, useFieldArray, useForm } from "react-hook-form";
import {
    Grid, Stack
} from "@mui/joy";
import { ICTScan, ITextBoxData } from "./IDms_radiology_test_result_entry_ct_scan_segment";
import InputRF from "@acutech_lib/InputRF";
interface IProps {
    vTexBoxLastResult?: ICTScan[];
}

const Dms_radiology_test_result_entry_ct_scan_last_result_textbox_segment = (
    {
        ref,
        vTexBoxLastResult
    }: IProps & {
        ref?: React.RefObject<unknown>;
    }
) => {
    const initValues = {};
    const formMethods = useForm<ITextBoxData>({
        mode: "onBlur",
        defaultValues: initValues,
    });

    const {
        getValues,
        reset,
        resetField,
        handleSubmit,
        watch,
        setValue,
        control,
        register,
        formState: { isValid: fromIsValid },
    } = formMethods;
    const {
        fields: additionalFieldList,
        update: updateProgress,
    } = useFieldArray({
        control,
        name: "additionalFieldList",
    });

    React.useEffect(() => {
        if (vTexBoxLastResult) {
            setValue("additionalFieldList", vTexBoxLastResult);
        } else {
            reset();
        }
    }, [vTexBoxLastResult]);


    return (
        <FormProvider {...formMethods}>
            <Grid container sx={{ ...containerSpacing1CSS }}>
                {additionalFieldList?.map((field: ICTScan, index) => {
                    return (
                        <Grid
                            key={field?.code}
                            xs={12}
                            sx={{
                                order: field?.seq_num,
                            }}
                        >
                            <Grid container
                                direction="row"
                                sx={{ display: "flex", justifyContent: "space-between" }}
                            >
                                <Grid xs={8}>
                                    <InputRF
                                        variant="plain"
                                        readOnly
                                        name={`additionalFieldList[${index}].label`}

                                    >
                                    </InputRF>
                                </Grid>

                                <Grid sm={4} xs={12}>
                                    <FormLabelAT >{field?.status === true ? "Active" : "Inactive"}</FormLabelAT>
                                </Grid >
                            </Grid >
                            <Stack>
                                <CKEditorClientRF
                                    disabled
                                    name={`additionalFieldList[${index}].value`}
                                ></CKEditorClientRF>
                            </Stack>
                        </Grid>
                    );
                })}
            </Grid>
        </FormProvider>
    );
};
export default React.memo(Dms_radiology_test_result_entry_ct_scan_last_result_textbox_segment);
Dms_radiology_test_result_entry_ct_scan_last_result_textbox_segment.displayName =
    "Dms_radiology_test_result_entry_ct_scan_last_result_textbox_segment";
