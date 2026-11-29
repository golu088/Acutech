"use client"
import * as React from "react";
import { FormProvider, useForm } from "react-hook-form";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import { Box, Grid, Option } from "@mui/joy";
import InputRF from "@acutech_lib/InputRF";
import SelectRF from "@acutech_lib/SelectRF";
import DatePickerRF from "@acutech_lib/DatePickerRF";
import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import { IPatientDetailsTabDetails } from "./Ihcs_patient_sponsor_details_section";
import { useQuery } from "@tanstack/react-query";
import { GetQuickCodesEP } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/sym_quick_codesWEB";
import ClickAwayListener from 'react-click-away-listener';
import { IsponsorListDetail, useStoreSection } from "./hcs_patient_sponsor_details_section_store";
import { IQuickCode } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/Isym_quick_codesWEB";
import { SVG_Plan_Icon } from "../../../_Svgs/CustomSvg";
import { FormatDateTIME, isParseISODate } from "@acutech_utils/appConstants";
import Loader2 from "../../../../_Layouts/Loader2";
import { IPlan } from "./hcs_patient_details_tab_segment";

export interface IProps {
    tab_patient_plan_details?: IPatientDetailsTabDetails | undefined;
    pIndex?: Number
    isLoading?: boolean
    mPlan?: IPlan
    patient_encounter_id?: number
}
export interface IPlanDetail {
    reference_id?: string
    txt_type?: string | number | undefined;
    txt_plan_no?: string | number | undefined;
    txt_policy_no?: string | number | undefined;
    txt_group_no?: string | number | undefined;
    txt_id_no?: string | number | undefined;
    txt_insrd_person?: string | number | undefined;
    ddl_rel_with_patient_id?: number | null;
    txt_pod_no?: string | number | undefined;
    txt_phs_id?: string | number | undefined;
    txt_ccn_no?: string | number | undefined;
    txt_claim_no?: string | number | undefined;
    txt_icard_no?: string | number | undefined;
    dt_pod_date?: string | number | null;
}
const defaultValue: IPlanDetail = {
    reference_id: '',
    txt_type: '',
    txt_plan_no: '',
    txt_policy_no: '',
    txt_group_no: '',
    txt_id_no: '',
    txt_insrd_person: '',
    ddl_rel_with_patient_id: 0,
    txt_pod_no: '',
    txt_phs_id: '',
    txt_ccn_no: '',
    txt_claim_no: '',
    txt_icard_no: '',
    dt_pod_date: null,
}
const HCS_patient_plan_details_segment = (
    {
        ref,
        ...props
    }: IProps & {
        ref: React.RefObject<unknown>;
    }
) => {
    const tab_patient_plan_details = props?.tab_patient_plan_details;
    const columns = props?.tab_patient_plan_details?.columns;
    const pIndex = props?.pIndex;
    const Sectionstore = useStoreSection();
    const formMethods = useForm({
        defaultValues: defaultValue,
    });
    const {
        getValues,
        reset,
        handleSubmit,
        getFieldState,
        watch,
        register,
        setValue,
        formState: { isValid: fromIsValid },
    } = formMethods;

    const { isLoading: isrelationLoading, error: relationGroupError, data: relationGroupList,
        isFetching: relationFetching } = useQuery({
            queryKey: ['RELATION'],
            refetchOnWindowFocus: false,
            queryFn: async () =>
                await GetQuickCodesEP('RELATIONSHIP', true, 5, 1)
        });
    React.useEffect(() => {
        if (props?.mPlan && props?.mPlan?.tpa_reference_id) {
            const storePlanTab = Sectionstore.getPlanByIndex(props?.mPlan?.plan_reference_id as string);
            console.log("storePlanTab", storePlanTab);
            if (storePlanTab) {
                reset({
                    reference_id: storePlanTab[0]?.reference_id,
                    txt_icard_no: storePlanTab[0]?.txt_icard_no,
                    txt_id_no: storePlanTab[0]?.txt_id_no,
                    txt_insrd_person: storePlanTab[0]?.txt_insrd_person,
                    txt_phs_id: storePlanTab[0]?.txt_phs_id,
                    txt_plan_no: storePlanTab[0]?.txt_plan_no,
                    txt_pod_no: storePlanTab[0]?.txt_pod_no,
                    txt_policy_no: storePlanTab[0]?.txt_policy_no,
                    txt_type: storePlanTab[0]?.txt_type,
                    txt_group_no: storePlanTab[0]?.txt_group_no,
                    ddl_rel_with_patient_id: storePlanTab[0]?.ddl_rel_with_patient_id,
                    txt_ccn_no: storePlanTab[0]?.txt_ccn_no,
                    txt_claim_no: storePlanTab[0]?.txt_claim_no,
                    dt_pod_date: isParseISODate(storePlanTab[0]?.dt_pod_date as Date) as string | number | null | undefined,
                });

            }
        }
    }, [props?.mPlan?.plan_reference_id, props?.patient_encounter_id]);
    const onClickAway = async () => {
        React.startTransition(async () => {

            const vValues: IPlanDetail = getValues();
            Sectionstore.setjson_sponsor_detail_list(Number(pIndex), {
                txt_type: vValues.txt_type as string,
                txt_plan_no: vValues.txt_plan_no as string,
                txt_policy_no: vValues.txt_policy_no as string,
                txt_group_no: vValues.txt_group_no as string,
                txt_id_no: vValues.txt_id_no as string,
                txt_insrd_person: vValues.txt_insrd_person as string,
                ddl_rel_with_patient_id: vValues.ddl_rel_with_patient_id as null,
                txt_pod_no: vValues.txt_pod_no as string,
                txt_phs_id: vValues.txt_phs_id as string,
                txt_ccn_no: vValues.txt_ccn_no as string,
                txt_claim_no: vValues.txt_claim_no as string,
                dt_pod_date: FormatDateTIME(vValues.dt_pod_date as null | Date) as any,
                txt_icard_no: vValues.txt_icard_no as string,
            });
        })
    }

    return (
        <FormProvider {...formMethods}>

            <LayoutSet1
                widgetIcon={<SVG_Plan_Icon fontColor='#077263'></SVG_Plan_Icon>}
                title={tab_patient_plan_details?.tab_display_name_1}
            >
                <ClickAwayListener onClickAway={onClickAway}>

                    <Box>
                        <Loader2

                            sx={{ display: Boolean(props.isLoading) ? 'flex' : 'none' }}
                            msg={`Loading ${props.mPlan?.customer_name}'s data ..`}>
                        </Loader2>
                        <Grid container sx={{ ...containerSpacing2CSS, visibility: Boolean(props.isLoading) ? 'hidden' : 'visible' }}>
                            {columns?.txt_type?.column_visibility && (
                                <Grid sm={12} md={4} xs={12}
                                    sx={{ order: columns?.txt_type?.column_sequence_no }}>
                                    <InputRF
                                        label={columns?.txt_type?.column_display_name_1}
                                        title={columns?.txt_type?.column_tool_tip ?? ''}
                                        name="txt_type"
                                        variant="outlined"
                                        autoComplete='off'>
                                    </InputRF>
                                </Grid>
                            )}
                            {columns?.txt_plan_no?.column_visibility && (
                                <Grid sm={12} md={4} xs={12}
                                    sx={{ order: columns?.txt_plan_no?.column_sequence_no }}>
                                    <InputRF
                                        label={columns?.txt_plan_no?.column_display_name_1}
                                        title={columns?.txt_plan_no?.column_tool_tip ?? ''}
                                        name="txt_plan_no"
                                        variant="outlined"
                                        autoComplete='off'>
                                    </InputRF>
                                </Grid>
                            )}
                            {columns?.txt_policy_no?.column_visibility && (
                                <Grid sm={12} md={4} xs={12}
                                    sx={{ order: columns?.txt_policy_no?.column_sequence_no }}>
                                    <InputRF
                                        label={columns?.txt_policy_no?.column_display_name_1}
                                        title={columns?.txt_policy_no?.column_tool_tip ?? ''}
                                        name="txt_policy_no"
                                        variant="outlined"
                                        autoComplete='off'>
                                    </InputRF>
                                </Grid>
                            )}
                            {columns?.txt_group_no?.column_visibility && (
                                <Grid sm={12} md={4} xs={12}
                                    sx={{ order: columns?.txt_group_no?.column_sequence_no }}>
                                    <InputRF
                                        label={columns?.txt_group_no?.column_display_name_1}
                                        title={columns?.txt_group_no?.column_tool_tip ?? ''}
                                        name="txt_group_no"
                                        variant="outlined"
                                        autoComplete='off'>
                                    </InputRF>
                                </Grid>
                            )}
                            {columns?.txt_id_no?.column_visibility && (
                                <Grid sm={12} md={4} xs={12}
                                    sx={{ order: columns?.txt_id_no?.column_sequence_no }}>
                                    <InputRF
                                        label={columns?.txt_id_no?.column_display_name_1}
                                        title={columns?.txt_id_no?.column_tool_tip ?? ''}
                                        name="txt_id_no"
                                        variant="outlined"
                                        autoComplete='off'>
                                    </InputRF>
                                </Grid>
                            )}
                            {columns?.txt_insrd_person?.column_visibility && (
                                <Grid sm={12} md={4} xs={12}
                                    sx={{ order: columns?.txt_insrd_person?.column_sequence_no }}>
                                    <InputRF
                                        label={columns?.txt_insrd_person?.column_display_name_1}
                                        title={columns?.txt_insrd_person?.column_tool_tip ?? ''}
                                        name="txt_insrd_person"
                                        variant="outlined"
                                        autoComplete='off'>
                                    </InputRF>
                                </Grid>
                            )}
                            {columns?.ddl_rel_with_patient_id?.column_visibility && (
                                <Grid sm={12} md={4} xs={12}
                                    sx={{ order: columns?.ddl_rel_with_patient_id?.column_sequence_no }}>
                                    <SelectRF
                                        label={columns?.ddl_rel_with_patient_id?.column_display_name_1}
                                        title={columns?.ddl_rel_with_patient_id?.column_tool_tip ?? ''}
                                        name="ddl_rel_with_patient_id"
                                        variant="outlined">
                                        {
                                            !isrelationLoading && (relationGroupList.data) ? relationGroupList?.data.map((data: IQuickCode) =>
                                                <Option key={data.value} value={data.value.toString()}>{data.description}</Option>
                                            ) : null
                                        }
                                    </SelectRF>
                                </Grid>
                            )}
                            {columns?.txt_pod_no?.column_visibility && (
                                <Grid sm={12} md={4} xs={12}
                                    sx={{ order: columns?.txt_pod_no?.column_sequence_no }}>
                                    <InputRF
                                        label={columns?.txt_pod_no?.column_display_name_1}
                                        title={columns?.txt_pod_no?.column_tool_tip ?? ''}
                                        name="txt_pod_no"
                                        variant="outlined"
                                        autoComplete='off'>
                                    </InputRF>
                                </Grid>
                            )}
                            {columns?.txt_phs_id?.column_visibility && (
                                <Grid sm={12} md={4} xs={12}
                                    sx={{ order: columns?.txt_phs_id?.column_sequence_no }}>
                                    <InputRF
                                        label={columns?.txt_phs_id?.column_display_name_1}
                                        title={columns?.txt_phs_id?.column_tool_tip ?? ''}
                                        name="txt_phs_id"
                                        variant="outlined"
                                        autoComplete='off'>
                                    </InputRF>
                                </Grid>
                            )}
                            {columns?.txt_ccn_no?.column_visibility && (
                                <Grid sm={12} md={3} xs={12}
                                    sx={{ order: columns?.txt_ccn_no?.column_sequence_no }}>
                                    <InputRF
                                        label={columns?.txt_ccn_no?.column_display_name_1}
                                        title={columns?.txt_ccn_no?.column_tool_tip ?? ''}
                                        name="txt_ccn_no"
                                        variant="outlined"
                                        autoComplete='off'>
                                    </InputRF>
                                </Grid>
                            )}
                            {columns?.txt_claim_no?.column_visibility && (
                                <Grid sm={12} md={3} xs={12}
                                    sx={{ order: columns?.txt_claim_no?.column_sequence_no }}>
                                    <InputRF
                                        label={columns?.txt_claim_no?.column_display_name_1}
                                        title={columns?.txt_claim_no?.column_tool_tip ?? ''}
                                        name="txt_claim_no"
                                        variant="outlined"
                                        autoComplete='off'>
                                    </InputRF>
                                </Grid>
                            )}
                            {columns?.txt_icard_no?.column_visibility && (
                                <Grid sm={12} md={3} xs={12}
                                    sx={{ order: columns?.txt_icard_no?.column_sequence_no }}>
                                    <InputRF
                                        label={columns?.txt_icard_no?.column_display_name_1}
                                        title={columns?.txt_icard_no?.column_tool_tip ?? ''}
                                        name="txt_icard_no"
                                        variant="outlined"
                                        autoComplete='off'>
                                    </InputRF>
                                </Grid>
                            )}
                            {columns?.dt_pod_date?.column_visibility && (
                                <Grid sm={12} md={3} xs={12}
                                    sx={{ order: columns?.dt_pod_date?.column_sequence_no }}>
                                    <DatePickerRF
                                        label={columns?.dt_pod_date?.column_display_name_1}
                                        title={columns?.dt_pod_date?.column_tool_tip ?? ''}
                                        name="dt_pod_date"
                                        variant="outlined"
                                        formControlSx={{
                                            '& .MuiInput-root': {
                                                width: '100%'
                                            }
                                        }}>
                                    </DatePickerRF>
                                </Grid>
                            )}
                        </Grid>
                    </Box>
                </ClickAwayListener>
            </LayoutSet1>

        </FormProvider>
    )
}
export default React.memo(HCS_patient_plan_details_segment);
HCS_patient_plan_details_segment.displayName = "HCS_patient_plan_details_segment";
