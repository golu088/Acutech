//@ts-nocheck
//@ts-ignore
import DatePickerRF from "@acutech_lib/DatePickerRF";
import InputRF from "@acutech_lib/InputRF";
import SelectRF from "@acutech_lib/SelectRF";
import { Grid, Option } from "@mui/joy";
import { FormProvider, useForm } from "react-hook-form";
import { useQuery } from "@tanstack/react-query";
import LayoutSet2 from "../../../_Layouts/LayoutSet2";
import { SxProps } from "@mui/joy/styles/types";
import { GetUomEP } from "@acutech_WEP_GLOBAL/SYM/SYM_UomWEB/SYM_UomWEB";
import { removeInputSpinner } from "@acutech_appearance/customStyle";
import React from "react";
import { toast } from "sonner";
import * as allVs from "@acutech_utils/validationSchema";
import { checkIFNotNullANDNotEmpty } from "@acutech_utils/appConstants";
import { ISegmentTabs } from "@acutech_modules/HCS/hcs_ot_booking_confirmation_form/hcs_ot_booking_confirmation_form_section";


type UomType = {
    uom_id: number;
    uom_group_code: string;
    uom_group_id: number;
    uom_code: string;
    uom_desc: string;
    value: string;
    conv_allow: number;
};

interface VitalProps {
    sx?: SxProps;
    columnRules?: ISegmentTabs;
}

const VitalListEditBox = (
    {
        ref,
        ...props
    }: VitalProps & {
        ref: React.RefObject<unknown>;
    }
) => {

    interface IinitValue {
        patient_vital_id?: number | null;
        date_of_vital: Date;
        weight?: number | null;
        weight_uom_id: number;
        height?: number | null;
        height_uom_id: number;
        temperature?: number | null;
        temperature_uom_id: number;
        bp_systolic?: number | null;
        bp_dystolic?: number | null;
        pulse?: number | null;
        rsp_rate?: number | null;
        oxygen_percent?: number | null;
        bmi?: number | null;
    }
    const initValue: IinitValue = {
        patient_vital_id: null,
        date_of_vital: new Date(),
        weight: null,
        weight_uom_id: 0,
        height: null,
        height_uom_id: 0,
        temperature: null,
        temperature_uom_id: 0,
        bp_systolic: null,
        bp_dystolic: null,
        pulse: null,
        rsp_rate: null,
        oxygen_percent: null,
        bmi: null,
    };

    const formMethods = useForm({
        mode: "onBlur",
        defaultValues: initValue,
    });
    const { getValues, reset, handleSubmit, watch, setValue } = formMethods;

    const alertToast = (msg: string, toastType: string = 'info') => {

        toast[toastType as 'success'](msg);
    };

    let colRules = props.columnRules?.columns;
    React.useImperativeHandle(ref, () => ({
        getData: async () => {
            var param = null;

            if (validation()) {

                await handleSubmit(
                    (param1) => {
                        param = param1;
                    },
                    (param: any) => {
                        //  toast.info(param[Object.keys(param)[0]].message);
                    }
                )();

            }
            return param;
        },

    }), [props.columnRules]);


    const validation = () => {

        let isValid = true;


        if (colRules?.lib_vital_date?.column_visibility &&
            !colRules?.lib_vital_date?.column_validation_schema_name &&
            colRules?.lib_vital_date?.column_not_null && !getValues("date_of_vital")) {
            alertToast("Select Vital Date");
            isValid = false;
        } else if (colRules?.lib_weight?.column_visibility &&
            !colRules?.lib_weight?.column_validation_schema_name &&
            colRules?.lib_weight?.column_not_null && !getValues("weight")) {
            alertToast("Enter weight");
            isValid = false;
        } else if (colRules?.lib_weight_uom?.column_visibility &&
            !colRules?.lib_weight_uom?.column_validation_schema_name &&
            colRules?.lib_weight_uom?.column_not_null && !getValues("weight_uom_id")) {
            alertToast("Select weight UMO");
            isValid = false;
        } else if (colRules?.lib_height?.column_visibility &&
            !colRules?.lib_height?.column_validation_schema_name &&
            colRules?.lib_height?.column_not_null && !getValues("height")) {
            alertToast("Enter height");
            isValid = false;
        }

        else if (colRules?.lib_height_uom?.column_visibility &&
            !colRules?.lib_height_uom?.column_validation_schema_name &&
            colRules?.lib_height_uom?.column_not_null && !getValues("height_uom_id")) {
            alertToast("Select height UMO");
            isValid = false;
        }

        else if (colRules?.lib_temperature?.column_visibility &&
            !colRules?.lib_temperature?.column_validation_schema_name &&
            colRules?.lib_temperature?.column_not_null && !getValues("temperature")) {
            alertToast("Enter Temperature");
            isValid = false;
        } else if (colRules?.lib_temperature_uom?.column_visibility &&
            !colRules?.lib_temperature_uom?.column_validation_schema_name &&
            colRules?.lib_temperature_uom?.column_not_null && !getValues("temperature_uom_id")) {
            alertToast("Select Temperature UMO");
            isValid = false;
        } else if (colRules?.lib_bp_systolic?.column_visibility &&
            !colRules?.lib_bp_systolic?.column_validation_schema_name &&
            colRules?.lib_bp_systolic?.column_not_null && !getValues("bp_systolic")) {
            alertToast("Enter BP systolic");
            isValid = false;
        } else if (colRules?.lib_bp_diastolic?.column_visibility &&
            !colRules?.lib_bp_diastolic?.column_validation_schema_name &&
            colRules?.lib_bp_diastolic?.column_not_null && !getValues("bp_dystolic")) {
            alertToast("Enter BP diastolic");
            isValid = false;
        } else if (colRules?.lib_pulse?.column_visibility &&
            !colRules?.lib_pulse?.column_validation_schema_name &&
            colRules?.lib_pulse?.column_not_null && !getValues("pulse")) {
            alertToast("Enter Pulse");
            isValid = false;
        } else if (colRules?.lib_respiration?.column_visibility &&
            !colRules?.lib_respiration?.column_validation_schema_name &&
            colRules?.lib_respiration?.column_not_null && !getValues("rsp_rate")) {
            alertToast("Enter respiration rate per minute");
            isValid = false;
        } else if (colRules?.lib_oxygen_level?.column_visibility &&
            !colRules?.lib_oxygen_level?.column_validation_schema_name &&
            colRules?.lib_oxygen_level?.column_not_null && !getValues("oxygen_percent")) {
            alertToast("Enter oxygen level");
            isValid = false;
        }

        return isValid;
    };

    const { isLoading: uomIsLoading, error: uomError, data: uomGroups,
        isFetching: uomIsFetching } = useQuery({
            queryKey: ['vital_uom'],

            queryFn: async () => {

                let res = await GetUomEP("WIG,HIG,TEM");

                if (res.data && res.data) {
                    let vJsonRes: UomType[] = res.data;
                    let WEIGHT_UOM_LIST = vJsonRes.filter(x => x.uom_group_code === "WIG");
                    let HEIGHT_UOM_LIST = vJsonRes.filter(x => x.uom_group_code === "HIG");
                    let TEMP_UOM_LIST = vJsonRes.filter(x => x.uom_group_code === "TEM");

                    return {
                        WEIGHT_UOM_LIST, HEIGHT_UOM_LIST, TEMP_UOM_LIST
                    };
                }
            }
        });
    return (

        <LayoutSet2 expanded={false}
            title={props.columnRules?.tab_display_name_1} sx={props.sx}>
            <FormProvider {...formMethods}>
                <Grid container spacing={1}>

                    {colRules?.lib_vital_date?.column_visibility && (
                        <Grid xs={12} sm={6} md={4}
                            sx={{ order: colRules?.lib_vital_date?.column_sequence_no }}>
                            <DatePickerRF
                                formControlSx={{ width: '100%', display: 'flex' }}
                                name='date_of_vital' label={colRules?.lib_vital_date?.column_display_name_1} ></DatePickerRF>
                        </Grid>

                    )}


                    {colRules?.lib_weight?.column_visibility && (

                        <Grid xs={12} sm={6} md={4}
                            sx={{ order: colRules?.lib_weight?.column_sequence_no }}>
                            <InputRF
                                sx={{
                                    ...removeInputSpinner,
                                    paddingRight: '0px'
                                }}
                                rules={colRules?.lib_weight?.column_validation_schema_name ? {
                                    ...allVs[colRules?.lib_weight?.column_validation_schema_name as 'vsCheckLength']
                                        (colRules?.lib_weight?.column_display_name_1,
                                            checkIFNotNullANDNotEmpty(colRules?.lib_weight?.column_validation_schema_name)
                                            , colRules?.lib_weight?.column_length_min_size,
                                            colRules?.lib_weight?.column_length_max_size, false)
                                } : undefined}
                                fullWidth
                                name="weight"
                                label={colRules?.lib_weight?.column_display_name_1}
                                inputMode="numeric"
                                type="number"
                                endDecorator={colRules?.lib_weight_uom?.column_visibility && (
                                    <SelectRF
                                        labelId="weight_label"
                                        variant="standard"
                                        name="weight_uom_id"
                                        disableUnderline
                                        defaultValue={0}
                                    >
                                        {
                                            !uomIsLoading && (uomGroups?.WEIGHT_UOM_LIST) ?
                                                uomGroups?.WEIGHT_UOM_LIST.map((data) =>
                                                    <Option key={data.uom_id} value={data.uom_id.toString()}>{data.uom_desc}</Option>
                                                ) : null
                                        }

                                    </SelectRF>
                                )}


                            ></InputRF>
                        </Grid>
                    )}

                    {colRules?.lib_height?.column_visibility && (

                        <Grid xs={12} sm={6} md={4}
                            sx={{ order: colRules?.lib_height?.column_sequence_no }}>
                            <InputRF
                                fullWidth
                                name="height"
                                label={colRules?.lib_height?.column_display_name_1}
                                inputMode="numeric"
                                sx={{
                                    ...removeInputSpinner,
                                    paddingRight: '0px'
                                }}
                                type="number"

                                rules={colRules?.lib_height?.column_validation_schema_name ? {
                                    ...allVs[colRules?.lib_height?.column_validation_schema_name as 'vsCheckLength'](colRules?.lib_height?.column_display_name_1,
                                        checkIFNotNullANDNotEmpty(colRules?.lib_height?.column_validation_schema_name)
                                        , colRules?.lib_height?.column_length_min_size,
                                        colRules?.lib_height?.column_length_max_size, false)
                                } : {}}

                                endDecorator={
                                    colRules?.lib_height_uom?.column_visibility &&
                                    <SelectRF
                                        labelId="height_label"
                                        variant="standard"
                                        name="height_uom_id"
                                        disableUnderline
                                        defaultValue={0}
                                    >

                                        {
                                            !uomIsLoading && (uomGroups?.HEIGHT_UOM_LIST) ?
                                                uomGroups?.HEIGHT_UOM_LIST.map((data) =>
                                                    <Option key={data.uom_id} value={data.uom_id.toString()}>{data.uom_desc}</Option>
                                                ) : null
                                        }

                                    </SelectRF>
                                }
                            ></InputRF>
                        </Grid>

                    )}



                    {colRules?.lib_temperature?.column_visibility && (

                        <Grid xs={12} sm={6} md={4}
                            sx={{ order: colRules?.lib_temperature?.column_sequence_no }}>
                            <InputRF
                                fullWidth
                                name="temperature"
                                sx={{ paddingRight: '0px' }}
                                label={colRules?.lib_temperature?.column_display_name_1}
                                rules={colRules?.lib_temperature?.column_validation_schema_name ? {
                                    ...allVs[colRules?.lib_temperature?.column_validation_schema_name as 'vsCheckLength'](colRules?.lib_temperature?.column_display_name_1,
                                        checkIFNotNullANDNotEmpty(colRules?.lib_temperature?.column_validation_schema_name)
                                        , colRules?.lib_temperature?.column_length_min_size,
                                        colRules?.lib_temperature?.column_length_max_size, false)
                                } : {}}
                                endDecorator={
                                    colRules?.lib_temperature_uom?.column_visibility &&
                                    <SelectRF labelId="temperature_label" name="temperature_uom_id"
                                        variant="standard" disableUnderline>
                                        {
                                            !uomIsLoading && (uomGroups?.TEMP_UOM_LIST) ?
                                                uomGroups?.TEMP_UOM_LIST.map((data) =>
                                                    <Option key={data.uom_id} value={data.uom_id.toString()}>{data.uom_desc}</Option>
                                                ) : null
                                        }

                                    </SelectRF>
                                }
                            ></InputRF>
                        </Grid>

                    )}



                    {colRules?.lib_bp_systolic?.column_visibility && (

                        <Grid xs={12} sm={6} className="d-flex" md={4}
                            sx={{ order: colRules?.lib_bp_systolic?.column_sequence_no }}>

                            <InputRF
                                name="bp_systolic"
                                label={colRules?.lib_bp_systolic?.column_display_name_1}
                                inputMode="numeric"
                                type="number"
                                sx={{
                                    ...removeInputSpinner
                                }}
                                rules={colRules?.lib_bp_systolic?.column_validation_schema_name ? {
                                    ...allVs[colRules?.lib_bp_systolic?.column_validation_schema_name as 'vsCheckLength'](colRules?.lib_bp_systolic?.column_display_name_1,
                                        checkIFNotNullANDNotEmpty(colRules?.lib_bp_systolic?.column_validation_schema_name)
                                        , colRules?.lib_bp_systolic?.column_length_min_size,
                                        colRules?.lib_bp_systolic?.column_length_max_size, false)
                                } : {}}
                            ></InputRF>
                        </Grid>
                    )}



                    {colRules?.lib_bp_diastolic?.column_visibility && (
                        <Grid xs={12} sm={6} className="d-flex" md={4}
                            sx={{ order: colRules?.lib_bp_diastolic?.column_sequence_no }}>

                            <InputRF
                                name="bp_dystolic"
                                label={colRules?.lib_bp_diastolic?.column_display_name_1}
                                inputMode="numeric"
                                type="number"
                                sx={{
                                    ...removeInputSpinner
                                }}
                                rules={colRules?.lib_bp_diastolic?.column_validation_schema_name ? {
                                    ...allVs[colRules?.lib_bp_diastolic?.column_validation_schema_name as 'vsCheckLength'](colRules?.lib_bp_diastolic?.column_display_name_1,
                                        checkIFNotNullANDNotEmpty(colRules?.lib_bp_diastolic?.column_validation_schema_name)
                                        , colRules?.lib_bp_diastolic?.column_length_min_size,
                                        colRules?.lib_bp_diastolic?.column_length_max_size, false)
                                } : {}}
                            ></InputRF>

                        </Grid>

                    )}

                    {colRules?.lib_pulse?.column_visibility && (
                        <Grid xs={12} sm={6} md={4}
                            sx={{ order: colRules?.lib_pulse?.column_sequence_no }}>
                            <InputRF
                                fullWidth
                                name="pulse"
                                label={colRules?.lib_pulse?.column_display_name_1}
                                endDecorator={'bpm'}
                                rules={colRules?.lib_pulse?.column_validation_schema_name ? {
                                    ...allVs[colRules?.lib_pulse?.column_validation_schema_name as 'vsCheckLength'](colRules?.lib_pulse?.column_display_name_1,
                                        checkIFNotNullANDNotEmpty(colRules?.lib_pulse?.column_validation_schema_name)
                                        , colRules?.lib_pulse?.column_length_min_size,
                                        colRules?.lib_pulse?.column_length_max_size, false)
                                } : {}}
                            ></InputRF>
                        </Grid>

                    )}

                    {colRules?.lib_respiration?.column_visibility && (

                        <Grid xs={12} sm={6} md={4}
                            sx={{ order: colRules?.lib_respiration?.column_sequence_no }}>
                            {/* Respiration rate per minute */}
                            <InputRF
                                fullWidth
                                name="rsp_rate"
                                label={colRules?.lib_respiration?.column_display_name_1}
                                endDecorator={'bpm'}
                                rules={colRules?.lib_respiration?.column_validation_schema_name ? {
                                    ...allVs[colRules?.lib_respiration?.column_validation_schema_name as 'vsCheckLength'](colRules?.lib_respiration?.column_display_name_1,
                                        checkIFNotNullANDNotEmpty(colRules?.lib_respiration?.column_validation_schema_name)
                                        , colRules?.lib_respiration?.column_length_min_size,
                                        colRules?.lib_respiration?.column_length_max_size, false)
                                } : {}}
                            ></InputRF>
                        </Grid>
                    )}



                    {colRules?.lib_oxygen_level?.column_visibility && (

                        <Grid xs={12} sm={6} md={4}
                            sx={{ order: colRules?.lib_oxygen_level?.column_sequence_no }}>
                            <InputRF
                                fullWidth
                                name="oxygen_percent"
                                label={colRules?.lib_oxygen_level?.column_display_name_1}
                                inputMode="numeric"
                                type="number"
                                sx={{
                                    ...removeInputSpinner
                                }}
                                rules={colRules?.lib_oxygen_level?.column_validation_schema_name ? {
                                    ...allVs[colRules?.lib_oxygen_level?.column_validation_schema_name as 'vsCheckLength'](colRules?.lib_oxygen_level?.column_display_name_1,
                                        checkIFNotNullANDNotEmpty(colRules?.lib_oxygen_level?.column_validation_schema_name)
                                        , colRules?.lib_oxygen_level?.column_length_min_size,
                                        colRules?.lib_oxygen_level?.column_length_max_size, false)
                                } : {}}
                            ></InputRF>
                        </Grid>
                    )}

                    {colRules?.lib_bmi?.column_visibility && (
                        <Grid xs={12} sm={6} md={12}
                            sx={{ order: colRules?.lib_bmi?.column_sequence_no }}>
                            <InputRF
                                disabled
                                fullWidth
                                name="bmi"
                                label={colRules?.lib_bmi?.column_display_name_1}
                                inputMode="numeric"
                                type="number"
                                sx={{
                                    ...removeInputSpinner
                                }}
                                rules={colRules?.lib_bmi?.column_validation_schema_name ? {
                                    ...allVs[colRules?.lib_bmi?.column_validation_schema_name as 'vsCheckLength'](colRules?.lib_bmi?.column_display_name_1,
                                        checkIFNotNullANDNotEmpty(colRules?.lib_bmi?.column_validation_schema_name)
                                        , colRules?.lib_bmi?.column_length_min_size,
                                        colRules?.lib_bmi?.column_length_max_size, false)
                                } : {}}
                            ></InputRF>
                        </Grid>

                    )}




                </Grid>
            </FormProvider>
        </LayoutSet2>

    );

};

export default React.memo(VitalListEditBox);

VitalListEditBox.displayName = 'VitalListEditBox';