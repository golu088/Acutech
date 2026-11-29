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
import { SVG_Assessment } from "../../../_Svgs/CustomSvg";
export interface IData {
    patient_general_assessment_id?: number | null,
    txt_body_fat_mass?: string,
    txt_body_fat_mass_unit?: number | null,
    txt_glucose_in_blood?: string,
    txt_glucose_in_blood_unit?: number | null,
    txt_calorie_intake_total?: string,
    txt_calorie_intake_total_unit?: number | null,
    txt_fluid_intake?: string,
    txt_fluid_intake_unit?: number | null,
    booking_id?: number | null,
    prescription_detail_id?: number | null,
    patient_encounter_id?: number | null,
}
interface IProp {
    mAssessmentDetails?: IData | null
    isEditable?: boolean
}
const Emr_patient_general_assessment_segment = (
    {
        ref,
        mAssessmentDetails,
        isEditable

    }: IProp & {
        ref?: React.RefObject<unknown>;
    }
) => {
    const defaultValue: IData = {
        patient_general_assessment_id: null,
        txt_body_fat_mass: '',
        txt_body_fat_mass_unit: null,
        txt_glucose_in_blood: '',
        txt_glucose_in_blood_unit: null,
        txt_calorie_intake_total: '',
        txt_calorie_intake_total_unit: null,
        txt_fluid_intake: '',
        txt_fluid_intake_unit: null,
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

    const { data: WeightUomList } = useQuery<IUom[]>({
        queryKey: ["WIG"],
        refetchOnWindowFocus: false,
        queryFn: async () => {
            const res = await GetUomEP("WIG");
            return res?.data;
        },
    });
    const { data: DiagonsticUomList } = useQuery<IUom[]>({
        queryKey: ["Diagnostics Test"],
        refetchOnWindowFocus: false,
        queryFn: async () => {
            const res = await GetUomEP("Diagnostics Test");
            return res?.data;
        },
    });
    const { data: EnergyUomList } = useQuery<IUom[]>({
        queryKey: ["ENERGY_Intake"],
        refetchOnWindowFocus: false,
        queryFn: async () => {
            const res = await GetUomEP("ENERGY");
            return res?.data;
        },
    });
    const { data: FluidUomList } = useQuery<IUom[]>({
        queryKey: ["Volume"],
        refetchOnWindowFocus: false,
        queryFn: async () => {
            const res = await GetUomEP("Volume");
            return res?.data;
        },
    });

    React.useEffect(() => {
        if (mAssessmentDetails) {
            reset({ ...mAssessmentDetails });
        } else {
            if (WeightUomList && WeightUomList?.length > 0) {
                setValue("txt_body_fat_mass_unit", WeightUomList[0].uom_id);
            }
            if (DiagonsticUomList && DiagonsticUomList?.length > 0) {
                setValue("txt_glucose_in_blood_unit", DiagonsticUomList[0].uom_id);
            }
            if (EnergyUomList && EnergyUomList?.length > 0) {
                setValue("txt_calorie_intake_total_unit", EnergyUomList[0].uom_id);
            }
            if (FluidUomList && FluidUomList?.length > 0) {
                setValue("txt_fluid_intake_unit", FluidUomList[0].uom_id);
            }
        }
    }, [mAssessmentDetails, WeightUomList, DiagonsticUomList, EnergyUomList, FluidUomList]);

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
            setFocus("txt_body_fat_mass")
            reset({ ...defaultValue });
        }

    }), []);

    return (
        <FormProvider {...formMethods}>
            <LayoutSet1 title={"General Assessment"}
                widgetIcon={
                    <SVG_Assessment
                        fontColor="#077263"
                        fontSize="sm"
                    ></SVG_Assessment>
                }>
                <Grid container sx={containerSpacing2CSS}>


                    <Grid md={3}>
                        <InputRF name="txt_body_fat_mass"
                            label={"Body fat Calculated"}
                            autoComplete="off"
                            disabled={!isEditable}
                            endDecorator={
                                <SelectRF name="txt_body_fat_mass_unit"
                                    disabled={!isEditable}>
                                    {WeightUomList?.map((data: IUom) => (
                                        <Option key={data.uom_id} value={data.uom_id}>
                                            {data.uom_display_name}
                                        </Option>
                                    ))}
                                </SelectRF>
                            }
                        >
                        </InputRF>
                    </Grid>
                    <Grid md={3}>
                        <InputRF name="txt_glucose_in_blood"
                            label={"Glucose in Blood"}
                            autoComplete="off"
                            disabled={!isEditable}
                            endDecorator={
                                <SelectRF name="txt_glucose_in_blood_unit"
                                    disabled={!isEditable}>
                                    {DiagonsticUomList?.map((data: IUom) => (
                                        <Option key={data.uom_id} value={data.uom_id}>
                                            {data.uom_display_name}
                                        </Option>
                                    ))}
                                </SelectRF>
                            }
                        >
                        </InputRF>
                    </Grid>
                    <Grid md={3}>
                        <InputRF name="txt_calorie_intake_total"
                            disabled={!isEditable}
                            label={"Calorie intake total"}
                            autoComplete="off"
                            endDecorator={
                                <SelectRF name="txt_calorie_intake_total_unit"
                                    disabled={!isEditable}>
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
                    <Grid md={3}>
                        <InputRF name="txt_fluid_intake"
                            label={"Fluid intake Est."}
                            disabled={!isEditable}
                            autoComplete="off"
                            endDecorator={
                                <SelectRF name="txt_fluid_intake_unit"
                                    disabled={!isEditable}>
                                    {FluidUomList?.map((data: IUom) => (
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
export default React.memo(Emr_patient_general_assessment_segment);
Emr_patient_general_assessment_segment.displayName = "Emr_patient_general_assessment_segment";
