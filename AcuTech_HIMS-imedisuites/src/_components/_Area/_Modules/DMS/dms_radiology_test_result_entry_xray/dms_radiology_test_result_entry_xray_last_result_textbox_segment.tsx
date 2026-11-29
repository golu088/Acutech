"use client";
import {
    containerSpacing1CSS
} from "@acutech_appearance/customStyle";
import CKEditorClientRF from "@acutech_lib/CKEditorClientRF";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import * as React from "react";
import { FormProvider, useFieldArray, useForm } from "react-hook-form";
import {
    Grid, Stack,
    Typography
} from "@mui/joy";
import SwitchRF from "@acutech_lib/SwitchRF";
import { ITextBoxData, IXray } from "./IDms_radiology_test_result_entry_xray_segment";
import InputRF from "@acutech_lib/InputRF";

interface IProps {
    vTexBoxLastResult?: IXray[];
}

const Dms_radiology_test_result_entry_usg_last_result_textbox_segment = (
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
            <Grid container sx={{ ...containerSpacing1CSS}} >
                {additionalFieldList?.map((field: IXray, index) => {
                    return (
                        <Grid
                           
                            container
                            key={field?.code}
                            xs={12}
                            sx={{
                                width:"100%",
                                order: field?.seq_num,
                            }}
                        >
                            <Grid container
                                direction="row"
                                sx={{ display: "flex", justifyContent: "space-between" ,width:"100%"}}

                            >
                                <Grid xs={3}
                                    sx={{ display: "flex", justifyContent: "flex-start" }}
                                >
                                    <InputRF
                                    variant="plain"
                                        readOnly
                                        name={`additionalFieldList[${index}].label`}

                                    >
                                    </InputRF>
                                </Grid>

                                <Grid xs={4}
                                    sx={{ display: "flex", justifyContent: "flex-end" ,gap:0.5 }}
                                >
                                        {/* <FormLabelAT >Status</FormLabelAT> */}
                                        {/* <SwitchRF
                                            disabled
                                            size="sm"
                                            name={`additionalFieldList[${index}].switch`}
                                        ></SwitchRF> */}
                                        <Typography level="title-sm">{field?.status ?"Active" :"Inactive"}</Typography>
                                    
                                </Grid >
                            </Grid >
                            <Grid xs={12}>
                                <CKEditorClientRF
                                    disabled
                                    name={`additionalFieldList[${index}].value`}
                                ></CKEditorClientRF>
                            </Grid>
                        </Grid>
                    );
                })}
            </Grid>
        </FormProvider>
    );
};
export default React.memo(Dms_radiology_test_result_entry_usg_last_result_textbox_segment);
Dms_radiology_test_result_entry_usg_last_result_textbox_segment.displayName =
    "Dms_radiology_test_result_entry_usg_last_result_textbox_segment";
