"use client";
import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import { Grid, Option } from "@mui/joy";
import * as React from "react";
import SelectRF from "@acutech_lib/SelectRF";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import InputRF from "@acutech_lib/InputRF";
import { toast } from "react-toastify";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import { useQuery } from "@tanstack/react-query";
import { GetUomEP } from "@acutech_WEP_GLOBAL/SYM/SYM_UomWEB/SYM_UomWEB";
import { IUom } from "@acutech_WEP_GLOBAL/SYM/SYM_UomWEB/ISYM_UomWEB";
import { SVG_PhysicalActivity } from "../../../_Svgs/CustomSvg";
export interface IData {
    patient_physical_activity_id?: number | null,
    txt_steps: string,
    txt_step_unit?: number | null,
    txt_calories: string,
    txt_calories_unit?: number | null,
    txt_sleep_duration: string,
    txt_sleep_duration_unit?: number | null,
    booking_id?: number | null,
    prescription_detail_id?: number | null,
    patient_encounter_id?: number | null,
}
const defaultValue: IData = {
    patient_physical_activity_id: null,
    txt_steps: "",
    txt_step_unit: null,
    txt_calories: "",
    txt_calories_unit: null,
    txt_sleep_duration: "",
    txt_sleep_duration_unit: null,
    booking_id: null,
    prescription_detail_id: null,
    patient_encounter_id: null,
};
interface IProp {
    mPhysicalDetails?: IData | null
    isEditable?: boolean
}
const Emr_patient_physical_activity_segment = (
    {
        ref,
        mPhysicalDetails,
        isEditable
    }: IProp & {
        ref?: React.RefObject<unknown>;
    }
) => {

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

    const { data: MeasureUomList } = useQuery<IUom[]>({
        queryKey: ["Step"],
        refetchOnWindowFocus: false,
        queryFn: async () => {
            const res = await GetUomEP("MEASURE");
            return res?.data;
        },
    });
    const { data: EnergyUomList } = useQuery<IUom[]>({
        queryKey: ["Energy"],
        refetchOnWindowFocus: false,
        queryFn: async () => {
            const res = await GetUomEP("ENERGY");
            return res?.data;
        },
    });
    const { data: TimeUomList } = useQuery<IUom[]>({
        queryKey: ["Time"],
        refetchOnWindowFocus: false,
        queryFn: async () => {
            const res = await GetUomEP("TTM");
            return res?.data;
        },
    });
    React.useEffect(() => {
        if (mPhysicalDetails) {
            reset({ ...mPhysicalDetails });
        } else {
            setDefault();
        }
    }, [mPhysicalDetails, MeasureUomList, EnergyUomList, TimeUomList]);


    const setDefault = () => {
        setValue(
            "txt_step_unit",
            getDefaultUomValue(MeasureUomList)
        );

        setValue(
            "txt_calories_unit",
            getDefaultUomValue(EnergyUomList)
        );

        setValue(
            "txt_sleep_duration_unit",
            getDefaultUomValue(TimeUomList)
        );
    }

    React.useImperativeHandle(ref, () => ({

        getData: async () => {
            debugger;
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

    reset({
        ...defaultValue,

        txt_step_unit:
            getDefaultUomValue(MeasureUomList),

        txt_calories_unit:
            getDefaultUomValue(EnergyUomList),

        txt_sleep_duration_unit:
            getDefaultUomValue(TimeUomList),
    });

    setTimeout(() => {
        setFocus("txt_steps");
    }, 100);
}

    }), [MeasureUomList,EnergyUomList,TimeUomList]);

    const getDefaultUomValue = React.useCallback(
        (list?: IUom[]) => {
            if (list && list.length > 0) {
                return list[0].uom_id;
            }

            return null;
        },
        []
    );

    return (
        <FormProvider {...formMethods}>
            <LayoutSet1 title={"Physical Activity"}
                widgetIcon={
                    <SVG_PhysicalActivity
                        fontColor="#077263"
                        fontSize="sm"
                    ></SVG_PhysicalActivity>
                }>
                <Grid container sx={containerSpacing2CSS}>


                    <Grid md={4}>
                        <InputRF name="txt_steps"
                            disabled={!isEditable}
                            label={"Number of steps in unspecified time Pedometer"}
                            autoComplete="off"
                            endDecorator={
                                <SelectRF name="txt_step_unit"
                                    disabled={!isEditable}>
                                    {MeasureUomList?.map((data: IUom) => (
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
                        <InputRF name="txt_calories"
                            label={"Calories burned"}
                            autoComplete="off"
                            disabled={!isEditable}
                            endDecorator={
                                <SelectRF name="txt_calories_unit" disabled={!isEditable}>
                                    {EnergyUomList?.map((data: IUom) => (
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
                        <InputRF name="txt_sleep_duration"
                            label={"Sleep duration"}
                            autoComplete="off"
                            disabled={!isEditable}
                            endDecorator={
                                <SelectRF name="txt_sleep_duration_unit"
                                    disabled={!isEditable}>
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
                </Grid>
            </LayoutSet1>
        </FormProvider>
    );
};
export default React.memo(Emr_patient_physical_activity_segment);
Emr_patient_physical_activity_segment.displayName = "Emr_patient_physical_activity_segment";
