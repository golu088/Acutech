import { containerSpacing1CSS } from '@acutech_appearance/customStyle';
import DatePickerRF from '@acutech_lib/DatePickerRF';
import { FormLabelAT } from '@acutech_lib/FormLabelAT';
import SelectRF from '@acutech_lib/SelectRF';
import TextAreaRF from '@acutech_lib/TextAreaRF';
import TimePickerRF from '@acutech_lib/TimePickerRF';
import { Button, Grid, Option } from '@mui/joy';
import React from 'react';
import { IPatientDischargeColumnDetails } from './Ihcs_patient_descharge_section';
import ClearIcon from '@mui/icons-material/Clear';
import { iconSize_13px } from "@acutech_appearance/iconSize";
import ExitToAppIcon from '@mui/icons-material/ExitToApp';
import { FieldErrors, FormProvider, useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import { GetQuickCodesEP } from '@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/sym_quick_codesWEB';
import { QueryObserverResult, RefetchOptions, useQuery } from '@tanstack/react-query';
import { FormatDateTIME } from '@acutech_utils/appConstants';
import { IPatientResult } from '@acutech_lib/PatientSearchRF';
import { InsertUpdatePatientDischargeEP } from '@acutech_WEP_FORMS/HCS/hcs_patient_dischargeWEB/hcs_patient_dischargeWEB';
import * as allVs from "@acutech_utils/validationSchema";
interface IProps {
    columns?: IPatientDischargeColumnDetails;
    showDismissButton?: boolean;
    patient_detail?: IPatientResult | null | undefined;
    mDischargeDetails?: IPatientDischargeDefault | null;
    DischargeAddAllow?: boolean;
    refetchDischarge?: (
        options?: RefetchOptions
    ) => Promise<QueryObserverResult<any, Error>>;
}

export interface IPatientDischargeDefault {
    dt_release_date?: Date | string | null;
    dt_release_time?: Date | string | null;
    ddl_discharge_reason?: string | null | undefined;
    txt_internal_remark?: string | undefined;
    txt_remark?: string | undefined;
    patient_encounter_id?: number | null;
    status?: string
}
const initValues = {
    dt_release_date: new Date(),
    dt_release_time: new Date(),
    ddl_discharge_reason: null,
    txt_internal_remark: "",
    txt_remark: ""
}
type fieldType =
    | "DISCHARGE_REASON"
const Hcs_patient_discharge_column_segment = (
    {
        ref,
        ...props
    }: IProps & {
        ref?: React.RefObject<unknown>;
    }
) => {
    const columns = props?.columns;
    const [sectionProperties, setSectionProperties] = React.useState({
        issaving: false,

    });
    const formMethods = useForm<IPatientDischargeDefault>({
        defaultValues: { ...initValues, dt_release_date: new Date(), dt_release_time: new Date() },
    });
    const {
        handleSubmit,
        watch,
        setValue,
        clearErrors,
        reset,
        getValues,
        formState: { isValid: fromIsValid },
        setFocus,
    } = formMethods;
    const { data: ReasonData } = useQuery({
        queryKey: ["HCS_PATIENT_DISCHARGE"],
        refetchOnWindowFocus: false,
        queryFn: async () => {
            const res = await GetQuickCodesEP(
                "HCS_PATIENT_DISCHARGE",
                true,
                5,
                1
            );
            return res?.data;
        },
    });
    const fieldValidations = React.useCallback(
        (flag: fieldType) => {
            const defaultReturn = undefined;

            switch (flag) {
                case "DISCHARGE_REASON": {
                    return columns?.ddl_discharge_reason?.column_visibility &&
                        columns?.ddl_discharge_reason?.column_validation_schema_name
                        ? {
                            ...allVs[
                                columns?.ddl_discharge_reason
                                    ?.column_validation_schema_name as "vsCheckLength"
                            ](
                                columns?.ddl_discharge_reason?.column_display_name_1,
                                columns?.ddl_discharge_reason?.column_not_null,
                            ),
                        }
                        : defaultReturn;
                }




                default: {
                    defaultReturn;
                }
            }
        },
        [columns],
    );
    React.useImperativeHandle(ref, () => ({
        getData: async () => {
            let isValidated = true;
            let params: IPatientDischargeDefault = initValues;
            await handleSubmit(
                (param: IPatientDischargeDefault) => {
                    params = { ...param };
                },
                (param: FieldErrors<IPatientDischargeDefault>) => {
                    isValidated = false;
                    const fieldError = Object.keys(param)[0] as unknown as IPatientDischargeDefault;
                    const eProperty = fieldError as unknown as keyof FieldErrors<IPatientDischargeDefault>;
                    toast.error(param[eProperty]?.message);
                }
            )();
            return { isValidated, params };
        },
        clearAll: async () => {
            reset({
                ...initValues,
                dt_release_date: new Date(),
                dt_release_time: new Date(),

            });

        }
    }), []);
    const handleOndischarge = async () => {
        const dischargeData = await new Promise<IPatientDischargeDefault | null>(
            (resolve) => {
                handleSubmit(
                    (data: IPatientDischargeDefault) => {
                        resolve(data);
                    },
                    (errors) => {
                        const firstErrorKey =
                            Object.keys(errors)[0] as keyof IPatientDischargeDefault;
                        toast.error(errors[firstErrorKey]?.message);
                        resolve(null);
                    }
                )();
            }
        );

        if (!dischargeData) return;
        if (props?.patient_detail?.bill_status !== "Final") {
            toast.error("Bill is not finalized !");
            return;
        }
        const jsonobj = {
            flag: "",
            billing_header_id: props?.patient_detail?.billing_header_id ?? null,
            patient_encounter_id: props?.patient_detail?.patient_encounter_id ?? null,
            admission_number: props?.patient_detail?.admission_number ?? '',
            release_date: FormatDateTIME(dischargeData?.dt_release_date) ?? '',
            release_time: FormatDateTIME(dischargeData?.dt_release_time) ?? '',
            release_reason: dischargeData?.ddl_discharge_reason ?? '',
            internal_remarks: dischargeData?.txt_internal_remark ?? '',
            remarks: dischargeData?.txt_remark ?? '',
            discharge_approved_by: null,
            web_page_url: "",
            status: true,
            user_id: 0,
            session_id: "",
            language_id: 0,
            location_id: 0,
            installation_id: 1,
            org_id: 5,
            json_filter: null
        };
        // console.log("jsonobj", jsonobj)
        try {
            setSectionProperties(prev => ({ ...prev, issaving: true }));
            const res = await InsertUpdatePatientDischargeEP(jsonobj);
            toast[res.action as "success" | "error"](res?.title);
            if (res.action === "success" && props?.refetchDischarge) {
                await props?.refetchDischarge();
            }
        } catch {
            toast.error("Something went wrong !");
        } finally {
            setSectionProperties(prev => ({ ...prev, issaving: false }));
        }
    };


    React.useEffect(() => {
        if (
            props?.mDischargeDetails &&
            props?.mDischargeDetails?.status === "Released"
        ) {
            reset({
                ...props?.mDischargeDetails,
            });
        }
    }, [props?.mDischargeDetails]);
    // console.log("mDischargeDetails", props?.mDischargeDetails)

    return (
        <FormProvider {...formMethods}>
            <Grid container sx={{ ...containerSpacing1CSS }}>
                {columns?.dt_release_date?.column_visibility && (
                    <Grid md={4} xs={12}>
                        <DatePickerRF name='dt_release_date' label={columns?.dt_release_date?.column_display_name_1}
                            formControlSx={{
                                '& .MuiInput-root': {
                                    width: '100%',
                                }
                            }}
                            disabled={props?.mDischargeDetails?.status === "Released" ? true : false}
                            ampm={false}
                        ></DatePickerRF>
                    </Grid>
                )}
                {columns?.dt_release_time?.column_visibility && (
                    <Grid md={4} xs={12}>
                        <FormLabelAT>{columns?.dt_release_time?.column_display_name_1}</FormLabelAT>
                        <TimePickerRF name='dt_release_time'
                            disabled={props?.mDischargeDetails?.status === "Released" ? true : false}
                            ampm={false}
                            formControlSx={{
                                '& .MuiInput-root': {
                                    width: '100%',
                                }
                            }}></TimePickerRF>
                    </Grid>
                )}
                {columns?.ddl_discharge_reason?.column_visibility && (
                    <Grid md={4} xs={12}>
                        <SelectRF name='ddl_discharge_reason'
                            rules={fieldValidations("DISCHARGE_REASON")}
                            isRequired={columns?.ddl_discharge_reason?.column_not_null}
                            disabled={props?.mDischargeDetails?.status === "Released" ? true : false}
                            label={columns?.ddl_discharge_reason?.column_display_name_1}>
                            <Option value={null}>{"--Select--"}</Option>
                            {ReasonData?.map((option: { quick_code_value_id: number, value: string, code?: string }) => (
                                <Option key={option?.quick_code_value_id} value={option?.code}>
                                    {option.value}
                                </Option>
                            ))}
                        </SelectRF>
                    </Grid>
                )}
                {columns?.txt_internal_remark?.column_visibility && (
                    <Grid md={12} xs={12}>
                        <TextAreaRF name='txt_internal_remark'
                            disabled={props?.mDischargeDetails?.status === "Released" ? true : false}
                            label={columns?.txt_internal_remark?.column_display_name_1}></TextAreaRF>
                    </Grid>
                )}
                {columns?.txt_remark?.column_visibility && (
                    <Grid md={12} xs={12}>
                        <TextAreaRF name='txt_remark'
                            disabled={props?.mDischargeDetails?.status === "Released" ? true : false}
                            label={columns?.txt_remark?.column_display_name_1}></TextAreaRF>
                    </Grid>
                )}
                <Grid container md={12} xs={12} justifyContent="flex-end">

                    {(columns?.btn_discharge_dismiss?.column_visibility && props?.showDismissButton) && (
                        <Grid>
                            <Button size='sm' color='danger' variant='soft'
                                startDecorator={<ClearIcon sx={{ ...iconSize_13px }}></ClearIcon>}>{columns?.btn_discharge_dismiss?.column_display_name_1}</Button>
                        </Grid>
                    )}
                    {(columns?.btn_discharge?.column_visibility && props?.mDischargeDetails?.status !== "Released" && props?.DischargeAddAllow) && (
                        <Grid>
                            <Button size='sm' onClick={handleOndischarge} loading={sectionProperties?.issaving}
                                startDecorator={<ExitToAppIcon sx={{ ...iconSize_13px }}></ExitToAppIcon>}>{columns?.btn_discharge?.column_display_name_1}</Button>
                        </Grid>
                    )}
                </Grid>
            </Grid>
        </FormProvider>
    )
}
export default React.memo(Hcs_patient_discharge_column_segment);
Hcs_patient_discharge_column_segment.displayName = "Hcs_patient_discharge_column_segment";
