"use client";
import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import { Grid, Option } from "@mui/joy";
import * as React from "react";
import SelectRF from "@acutech_lib/SelectRF";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import { toast } from "react-toastify";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import { useQuery } from "@tanstack/react-query";
import { GetQuickCodesEP } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/sym_quick_codesWEB";
import { SVG_Lifestyle } from "../../../_Svgs/CustomSvg";
export interface IData {
    patient_lifestyle_id?: number | null,
    txt_diet_type?: string,
    ddl_diet_type?: number | null,
    booking_id?: number | null,
    prescription_detail_id?: number | null,
    patient_encounter_id?: number | null,
}
interface IProp {
    mLifestyleDetails?: IData | null
    isEditable?: boolean
}
const Emr_patient_lifestyle_segment = (
    {
        ref,
        mLifestyleDetails,
        isEditable
    }: IProp & {
        ref?: React.RefObject<unknown>;
    }
) => {
    const defaultValue: IData = {
        patient_lifestyle_id: null,
        txt_diet_type: '',
        ddl_diet_type: null,
        prescription_detail_id: null,
        patient_encounter_id: null,
        booking_id: null,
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

    const {
        isLoading: isDietLoading,
        error: DietError,
        data: DietList,
        isFetching: isDietFetching,
    } = useQuery({
        queryKey: ["Diet"],
        queryFn: async () => {
            return await GetQuickCodesEP("EMR_PATIENT_DIET_TYPE", true, 5, 1);
        },
    });

    React.useEffect(() => {
        if (mLifestyleDetails) {
            reset({ ...mLifestyleDetails })
        }
    }, [mLifestyleDetails])
    React.useImperativeHandle(ref, () => ({
        getData: async () => {
            let isValidated = true;
            var param = defaultValue;
            await handleSubmit(
                (param1: IData) => {
                    param = param1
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
            setFocus("ddl_diet_type")
            reset({ ...defaultValue });
        }

    }), []);

    return (
        <FormProvider {...formMethods}>
            <LayoutSet1 title={"Lifestyle"}
                widgetIcon={
                    <SVG_Lifestyle
                        fontColor="#077263"
                        fontSize="sm"
                    ></SVG_Lifestyle>
                }>
                <Grid container sx={containerSpacing2CSS}>


                    <Grid md={3}>
                        <SelectRF name="txt_diet_type"
                            label={"Diet [Type]"}
                            autoComplete="off"
                            disabled={!isEditable}

                        >
                            {!isDietLoading &&
                                (DietList != undefined || DietList != null)
                                ? DietList?.data?.map((data: { quick_code_value_id: number, value: string, code: string }) => (
                                    <Option
                                        key={data.quick_code_value_id}
                                        value={data.code}
                                    >
                                        {data.value}
                                    </Option>
                                ))
                                : null}
                        </SelectRF>
                    </Grid>

                </Grid>
            </LayoutSet1>
        </FormProvider>
    );
};
export default React.memo(Emr_patient_lifestyle_segment);
Emr_patient_lifestyle_segment.displayName = "Emr_patient_lifestyle_segment";
