"use client";
import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import { Grid, Option } from "@mui/joy";
import * as React from "react";
import SelectRF from "@acutech_lib/SelectRF";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import InputRF from "@acutech_lib/InputRF";
import { toast } from "react-toastify";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import DatePickerRF from "@acutech_lib/DatePickerRF";
import { GetUomEP } from "@acutech_WEP_GLOBAL/SYM/SYM_UomWEB/SYM_UomWEB";
import { useQuery } from "@tanstack/react-query";
import { IUom } from "@acutech_WEP_GLOBAL/SYM/SYM_UomWEB/ISYM_UomWEB";
import { SVG_WomenHealth } from "../../../_Svgs/CustomSvg";
import { FormatDateTIME } from "@acutech_utils/appConstants";
export interface IData {
    patient_women_health_id?: number | null,
    txt_menarche: number | string,
    txt_menarche_unit?: number | null,
    dt_last_menstrual: string | Date | null,
    booking_id?: number | null,
    prescription_detail_id?: number | null,
    patient_encounter_id?: number | null,
}
interface IProp {
    mWomenDetails?: IData | null
    isEditable?: boolean
}
const Emr_patient_women_health_segment = (
    {
        ref,
        mWomenDetails,
        isEditable
    }: IProp & {
        ref?: React.RefObject<unknown>;
    }
) => {
    const defaultValue: IData = {
        patient_women_health_id: null,
        txt_menarche: "",
        txt_menarche_unit: null,
        dt_last_menstrual: null,
        booking_id: null,
        prescription_detail_id: null,
        patient_encounter_id: null,
    };
    const formMethods = useForm<IData>({
        defaultValues: defaultValue,
    });
    const {
        getValues,
        handleSubmit,
        watch,
        setValue,
        clearErrors,
        reset,
        setFocus,
        formState: { isValid: fromIsValid },
    } = formMethods;
    const { data: TimeUomList } = useQuery<IUom[]>({
        queryKey: ["Years"],
        refetchOnWindowFocus: false,
        queryFn: async () => {
            const res = await GetUomEP("TTM");
            return res?.data;
        },
    });
    React.useEffect(() => {
        if (mWomenDetails) {
            reset({
                ...mWomenDetails, dt_last_menstrual: mWomenDetails?.dt_last_menstrual
                    ? new Date(mWomenDetails.dt_last_menstrual)
                    : null
            })
        }
    }, [mWomenDetails])
    React.useEffect(() => {
        if (mWomenDetails) {
            reset({
                ...mWomenDetails, dt_last_menstrual: mWomenDetails?.dt_last_menstrual
                    ? new Date(mWomenDetails.dt_last_menstrual)
                    : null
            })
        } else {
            if (TimeUomList && TimeUomList?.length > 0) {
                setValue("txt_menarche_unit", TimeUomList[0].uom_id);
            }

        }
    }, [mWomenDetails, TimeUomList]);
    React.useImperativeHandle(ref, () => ({
        getData: async () => {
            let isValidated = true;
            var param = defaultValue;
            await handleSubmit(
                (param1: IData) => {
                    param = {
                        ...param1,
                        dt_last_menstrual: param1.dt_last_menstrual ? FormatDateTIME(param1.dt_last_menstrual) : null,
                    };
                },
                (param: FieldErrors<IData>) => {
                    isValidated = false;
                    const fieldError = Object.keys(param)[0] as unknown as IData;
                    const eProperty = fieldError as unknown as keyof FieldErrors<IData>;
                    toast.error(param[eProperty]?.message);
                }
            )();
            return { isValidated, param };
        },
        clearAll: async () => {
            setFocus("txt_menarche")
            reset({ ...defaultValue });
        }

    }), []);

    return (
        <FormProvider {...formMethods}>
            <LayoutSet1 title={"Women Health"}
                widgetIcon={
                    <SVG_WomenHealth
                        fontColor="#077263"
                        fontSize="sm"
                    ></SVG_WomenHealth>
                }>
                <Grid container sx={containerSpacing2CSS}>


                    <Grid md={4}>
                        <InputRF name="txt_menarche"
                            label={"Age at menarche"}
                            disabled={!isEditable}
                            autoComplete="off"
                            endDecorator={
                                <SelectRF name="txt_menarche_unit" disabled={!isEditable}>
                                    {TimeUomList?.map((data: IUom) => (
                                        <Option key={data.uom_id} value={data.uom_id}>
                                            {data.uom_display_name}
                                        </Option>
                                    ))}
                                </SelectRF>
                            }
                        >
                        </InputRF>
                    </Grid>
                    <Grid md={4}>
                        <DatePickerRF
                            disabled={!isEditable}
                            name="dt_last_menstrual" label={"Last menstrual period start date"}
                        ></DatePickerRF>

                    </Grid>

                </Grid>
            </LayoutSet1>
        </FormProvider>
    );
};
export default React.memo(Emr_patient_women_health_segment);
Emr_patient_women_health_segment.displayName = "Emr_patient_women_health_segment";
