
/*
 * @Author: Pradum Kumar 
 * @Date: 2024-01-11 15:25:19 
 * @Last Modified by: Pradum Kumar
 * @Last Modified time: 2025-12-05 10:03:03
 */
import * as React from 'react';
import { IEDishchargeTabDetails } from '@acutech_WEP_FORMS/HCS/hcs_Edischarge_summaryWEB/Ihcs_EdischargeFormRulesWEB';
import { Button, Grid, Stack, ToggleButtonGroup, Tooltip, Typography } from '@mui/joy';
import { DraggableWrapper } from '@acutech_lib/DraggableWrapper';
import { iconSize_17px } from '@acutech_appearance/iconSize';
import { IDragSeqList, IDragSeqProperty, IFollowNotes, IDischargeDetail } from '@acutech_WEP_FORMS/HCS/hcs_Edischarge_summaryWEB/Ihcs_Edischarge_summaryWEB';
import { IUserInputMethod } from '../../../../Interface/IAutoCompleteInputBoxt';
import { isAutoCompleteInputBoxNull, lengthCheck } from './hcs_patient_edischarge_summary_section';
import update from 'immutability-helper';
import { FormProvider, useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import InputRF from '@acutech_lib/InputRF';
import { containerSpacing1CSS, removeInputSpinner } from '@acutech_appearance/customStyle';
import { FormLabelAT } from '@acutech_lib/FormLabelAT';
import { useQuery } from '@tanstack/react-query';
import { GetStatusValueEP } from '@acutech_WEP_GLOBAL/SYM/SYM_StatusWEB/SYM_StatusWEB';
import InfoIcon from '@mui/icons-material/Info';
import { format as dateFnsformat, differenceInDays, format, isLeapYear, parseISO } from "date-fns";
import addWeeks from "date-fns/addWeeks";
import addDays from "date-fns/addDays";
import addMonths from "date-fns/addMonths";
import dynamic from 'next/dynamic';
import { GetQuickCodesEP } from '@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/sym_quick_codesWEB';
import { IQuickCode } from '@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/Isym_quick_codesWEB';
import LayoutSet1 from '../../../../_Layouts/LayoutSet1';
const AutoCompleteInputBox = dynamic(() => import("@acutech_lib/AutoCompleteInputBox"), {
    ssr: false
});
interface IProps {
    tba_follow: IEDishchargeTabDetails | undefined;
    metaDataList: [];
    isDisabled: boolean;
    refreshKey:string|undefined
}

export interface IDefaultValue {
    followUpValue: string;
}

const defaultValues: IDefaultValue = {
    followUpValue: '7'
};


const Hcs_patient_edischarge_follow_up_segment = (
    {
        ref,
        isDisabled,
        refreshKey,
        ...props
    }: IProps & {
        ref: React.RefObject<unknown>;
    }
) => {
    const ITEM_TYPE_FOLLOW_UP: string = "EDISHCHARGE_SUMMERY_FOLLOW_UP";

    const [DragSeqList, setDragSeqList] = React.useState<IDragSeqList[]>([]);
    const [dragSeqProperty, setDragSeqProperty] = React.useState<IDragSeqProperty>({});

    const [json_follow_notes, setJson_follow_notes] = React.useState<IFollowNotes>();

    const [followUpUnit, setFollowUpUnit] = React.useState<string>("Days");

    const [json_discharge_details, setJson_discharge_details] = React.useState<IDischargeDetail>({
        Follow_Up_date: "",
        Follow_Up_value: "7"
    });

    const formMethods = useForm({
        mode: "onBlur",
        defaultValues: defaultValues,
    });

    const { getValues, reset, control, handleSubmit, watch, setValue } = formMethods;


    const {
        data: followUpTypeList,
    } = useQuery({
        queryKey: ["follow_up_key_ed"],
        refetchOnWindowFocus: false,
        queryFn: async () => {
            return await GetQuickCodesEP("FOLLOW_UP_VISIT_CODE", true, 5, 1);
        },
    });

    let followUpValue = watch("followUpValue");

    React.useEffect(() => {

        try {
            let calcDate: Date = new Date();

            let expectedDate: Date | string = ''
            console.log('followUpValue-ppp', followUpUnit);


            if (
                json_discharge_details && followUpTypeList?.data?.length > 0 &&
                followUpUnit === "Days"
            ) {

                expectedDate = addDays(calcDate, Number(followUpValue));

            } else if (
                json_discharge_details && followUpTypeList?.data?.length > 0 &&
                followUpUnit === "Weeks"
            ) {

                expectedDate = addWeeks(calcDate, Number(followUpValue));

            } else if (
                json_discharge_details &&
                followUpTypeList?.data?.length > 0 && followUpUnit === "Months"
            ) {
                expectedDate = addMonths(calcDate, Number(followUpValue));
            } else {
                expectedDate = '';
            }
            setJson_discharge_details({
                ...json_discharge_details,
                Follow_Up_date: expectedDate,
                Follow_Up_value: followUpValue,
            });

            /// Validation
            const maxFollowUpDays = 500; // days

            const days = differenceInDays(expectedDate as Date, new Date()) + (isLeapYear(new Date()) ? 1 : 0);

            if (days > 500) {
                setValue("followUpValue", "07");
                setJson_discharge_details({
                    ...json_discharge_details,
                    Follow_Up_value: "7",
                });
                toast.warn(`Max Follow Up Days Is ${maxFollowUpDays}`, {
                    toastId: "1",
                });
            }
        } catch (error) { }

    }, [
        followUpValue, followUpUnit, props?.tba_follow, followUpTypeList?.data,refreshKey
    ]);


    React.useEffect(() => {

        if (props?.tba_follow) {
            React.startTransition(() => {

                const followUpValue = `${props?.tba_follow?.columns?.lib_follow_up?.Follow_Up_value ?? 7}`;

                const followUpUnit = props?.tba_follow?.columns?.lib_follow_up?.Follow_Up_unit;

                setFollowUpUnit(followUpUnit ?? "Days");

                if (followUpValue && followUpValue !== '') {
                    setValue("followUpValue", followUpValue);
                } else {
                    setValue("followUpValue", '07');
                }

                const vDragListDefaultSeq = [];

                const followUpNotes = props?.tba_follow?.columns?.lib_follow_notes?.result;

                setJson_follow_notes({
                    ...json_follow_notes,
                    follow_notes: (followUpNotes && followUpNotes?.length > 0) ? followUpNotes : [{}],
                    tab_name: props?.tba_follow?.tab_name,
                    internal_tab_id: props?.tba_follow?.internal_tab_id,
                    tab_internal_control_id: props?.tba_follow?.tab_internal_control_id,
                    tab_column_rule_id: props?.tba_follow?.tab_column_rule_id,
                    column_rule_id: null,
                    column_internal_label_id: props?.tba_follow?.columns?.lib_follow_notes?.column_internal_label_id,
                    column_internal_control_id: props?.tba_follow?.columns?.lib_follow_notes?.column_internal_control_id,
                    column_sequence_no: props?.tba_follow?.columns?.lib_follow_notes?.column_sequence_no,
                    mode: props?.tba_follow?.columns?.lib_follow_notes?.default_mode,
                    display_name_1: props?.tba_follow?.columns?.lib_follow_notes?.column_display_name_1,
                    display_name_2: props?.tba_follow?.columns?.lib_follow_notes?.column_display_name_2,
                    display_name_3: props?.tba_follow?.columns?.lib_follow_notes?.column_display_name_3,
                    hcs_edischarge_summary_detail_id: props?.tba_follow?.columns?.lib_follow_notes?.hcs_edischarge_summary_detail_id,
                    column_visibility: props?.tba_follow?.columns?.lib_follow_notes?.column_visibility,
                    rule_code: props?.tba_follow?.columns?.lib_follow_notes?.column_rule_code,
                });

                vDragListDefaultSeq.push({ key: 'json_follow_notes', sequence: props?.tba_follow?.columns?.lib_follow_notes?.column_sequence_no });
                vDragListDefaultSeq.push({ key: 'json_follow_up', sequence: props?.tba_follow?.columns?.lib_follow_up?.column_sequence_no });
                setDragSeqList(vDragListDefaultSeq);
            });
        }

    }, [props?.tba_follow,refreshKey]);

    const onEPrescriptionInputBoxChange = React.useCallback(
        (data: any) => {
            if (data.For === "json_follow_notes") {

                setJson_follow_notes({
                    ...json_follow_notes,
                    follow_notes: getBoxData(data),
                    ...columnData(data),
                });

            }

        },
        [
            props?.tba_follow
        ]
    );

    React.useImperativeHandle(ref, () => ({
        getFollowData: async () => {
            let isValid = validateInputBox();
            if (!isValid) {
                return undefined;
            }
            return await getData();
        },
        clearAll: () => { clearAll(); }

    }), [json_follow_notes, dragSeqProperty, followUpTypeList,
        json_discharge_details, followUpValue, followUpUnit, json_follow_notes,
        props?.tba_follow]);

    const getData = () => {

        return {
            json_follow_notes: JSON.stringify([{
                ...json_follow_notes,
                tab_name: props?.tba_follow?.tab_name,
                internal_tab_id: props?.tba_follow?.internal_tab_id,
                tab_internal_control_id: props?.tba_follow?.tab_internal_control_id,
                tab_column_rule_id: props?.tba_follow?.tab_column_rule_id,
                column_rule_id: null,
                column_sequence_no: dragSeqProperty?.json_follow_notes ?? props?.tba_follow?.columns?.lib_follow_notes?.column_sequence_no,
                column_internal_label_id: props?.tba_follow?.columns?.lib_follow_notes?.column_internal_label_id,
                column_internal_control_id: props?.tba_follow?.columns?.lib_follow_notes?.column_internal_control_id,
                mode: props?.tba_follow?.columns?.lib_follow_notes?.default_mode,
                display_name_1: props?.tba_follow?.columns?.lib_follow_notes?.column_display_name_1,
                display_name_2: props?.tba_follow?.columns?.lib_follow_notes?.column_display_name_2,
                display_name_3: props?.tba_follow?.columns?.lib_follow_notes?.column_display_name_3,
                hcs_edischarge_summary_detail_id: props?.tba_follow?.columns?.lib_follow_notes?.hcs_edischarge_summary_detail_id,
                column_visibility: props?.tba_follow?.columns?.lib_follow_notes?.column_visibility,
                rule_code: props?.tba_follow?.columns?.lib_follow_notes?.column_rule_code,
            }]),


            json_follow_up_detail: JSON.stringify([{
                Follow_Up_date: followUpUnit === 'SOS' ? null : json_discharge_details.Follow_Up_date,
                Follow_Up_unit: followUpUnit,
                Follow_Up_value: followUpUnit === 'SOS' ? null : json_discharge_details.Follow_Up_value,
                tab_name: props?.tba_follow?.tab_name,
                internal_tab_id: props?.tba_follow?.internal_tab_id,
                tab_internal_control_id: props?.tba_follow?.tab_internal_control_id,
                tab_column_rule_id: props?.tba_follow?.tab_column_rule_id,
                column_rule_id: null,
                column_internal_label_id: props?.tba_follow?.columns?.lib_follow_up?.column_internal_label_id,
                column_internal_control_id: props?.tba_follow?.columns?.lib_follow_up?.column_internal_control_id,
                column_sequence_no: dragSeqProperty?.json_follow_up ?? props?.tba_follow?.columns?.lib_follow_up?.column_sequence_no,
                mode: props?.tba_follow?.columns?.lib_follow_up?.default_mode,
                display_name_1: props?.tba_follow?.columns?.lib_follow_up?.column_display_name_1,
                display_name_2: props?.tba_follow?.columns?.lib_follow_up?.column_display_name_2,
                display_name_3: props?.tba_follow?.columns?.lib_follow_up?.column_display_name_3,
                hcs_edischarge_summary_detail_id: props?.tba_follow?.columns?.lib_follow_up?.hcs_edischarge_summary_detail_id,
                column_visibility: props?.tba_follow?.columns?.lib_follow_up?.column_visibility,
                rule_code: props?.tba_follow?.columns?.lib_follow_up?.column_rule_code,
            }]),

        };

    };

    const clearAll = () => {
        reset();
        setJson_follow_notes({
            ...json_follow_notes,
            follow_notes: [{}],
        });
        setValue("followUpValue", '07');

        setJson_discharge_details({
            ...json_discharge_details,
            Follow_Up_value: '7',
            Follow_Up_unit: 'Days',
        });
    };

    const validateInputBox = () => {
        let isValid: boolean = true;

        if (props?.tba_follow?.columns?.lib_follow_notes?.column_visibility &&
            props?.tba_follow?.columns?.lib_follow_notes?.column_not_null &&
            isAutoCompleteInputBoxNull(json_follow_notes?.follow_notes)
        ) {
            showInfoToast(props?.tba_follow?.columns?.lib_follow_notes?.column_display_name_1);
            isValid = false;
        } else if (!lengthCheck(json_follow_notes?.display_name_1 ?? "", json_follow_notes?.follow_notes,
            props?.tba_follow?.columns?.lib_follow_notes?.column_length_max_size)) {
            isValid = false;
        }

        return isValid;
    };

    const showInfoToast = (label: string | null | undefined) => {
        toast.warning(`Please fill ${label ?? ""} Box.`);
    };


    const getBoxData = (data: any) => {
        return data?.value?.length > 0 ? data?.value : [{}];
    };

    const columnData = (data: any) => {
        return {
            mode: data?.mode,
            display_name_1: data?.labelName,
            display_name_2: "",
            display_name_3: ""
        };
    };

    const moveCard = React.useCallback((dragIndex: number, hoverIndex: number, handlerName: string) => {

        let aaa = update(DragSeqList, {
            $splice: [
                [dragIndex, 1],
                [hoverIndex, 0, DragSeqList[dragIndex]],
            ],
        });

        aaa = aaa.map((x, ind) => ({ ...x, sequence: ind }));
        setDragSeqList(aaa);
        var result = Object.fromEntries(aaa.map(item => [item.key, item.sequence]));
        setDragSeqProperty(result);
    }, [DragSeqList]);



    const followUpExpectedDate = () => {

        let expDate = '';

        if (json_discharge_details?.Follow_Up_date &&
            json_discharge_details?.Follow_Up_date !== '') {
            try {
                expDate = format(json_discharge_details?.Follow_Up_date as Date, 'do MMM yyyy');
            } catch (error) {
                expDate = '';
            }
        }
        return expDate;
    }

    return (

        <FormProvider {...formMethods}>
            {props?.tba_follow?.tab_visibility && (

                <LayoutSet1
                    emptyMessage={'Loading...'}
                    title={props?.tba_follow?.tab_display_name_1}>

                    <Grid container sx={containerSpacing1CSS}>

                        {props?.tba_follow?.columns?.lib_follow_notes?.column_visibility && (
                            <Grid xs={12} sx={{ order: dragSeqProperty?.json_follow_notes ?? props?.tba_follow?.columns?.lib_follow_notes?.column_sequence_no }}>
                                <DraggableWrapper
                                    itemType={ITEM_TYPE_FOLLOW_UP}
                                    handlerName={'json_follow_notes'}
                                    index={Number(dragSeqProperty?.json_follow_notes ?? props?.tba_follow?.columns?.lib_follow_notes?.column_sequence_no)}
                                    moveCard={moveCard}>

                                    <AutoCompleteInputBox
                                        key={'json_follow_notes'}
                                        label={props?.tba_follow?.columns?.lib_follow_notes?.column_display_name_1}
                                        selectedMode={IUserInputMethod.TRIBUTE}
                                        For={"json_follow_notes"}
                                        selectedValue={json_follow_notes?.follow_notes as []}
                                        toggleDisabled={(json_follow_notes?.hcs_edischarge_summary_detail_id ?? 0) > 0 && !isAutoCompleteInputBoxNull(json_follow_notes?.follow_notes)}
                                        onBlur={onEPrescriptionInputBoxChange}
                                        toolbarHide={isDisabled}
                                        toggleHide={true}
                                        list={props.metaDataList as []}>
                                    </AutoCompleteInputBox>

                                </DraggableWrapper>

                            </Grid>
                        )}

                        {props?.tba_follow?.columns?.lib_follow_up?.column_visibility && (

                            <Grid xs={12}
                                sx={{ order: dragSeqProperty?.json_follow_up ?? props?.tba_follow?.columns?.lib_follow_up?.column_sequence_no }}>

                                <DraggableWrapper
                                    itemType={ITEM_TYPE_FOLLOW_UP}
                                    handlerName={'json_follow_up'}
                                    index={Number(dragSeqProperty?.json_follow_up ?? props?.tba_follow?.columns?.lib_follow_up?.column_sequence_no)}
                                    moveCard={moveCard}>

                                    <Grid container xs={12}>

                                        <Grid xs={12} md={3}>

                                            <Stack direction={'row'} spacing={1}>
                                                <FormLabelAT sx={{ fontSize: '15px' }}>{props?.tba_follow?.columns?.lib_follow_up?.column_display_name_1}</FormLabelAT>

                                                {
                                                    json_discharge_details &&
                                                    followUpUnit !== "SOS" && (
                                                        <InputRF name="followUpValue"
                                                            inputMode="numeric"
                                                            type="number"
                                                            disabled={isDisabled}
                                                            sx={{
                                                                height: '100%',
                                                                width: '50px',
                                                                borderRadius: '4px',
                                                                ...removeInputSpinner
                                                            }}
                                                        ></InputRF>
                                                    )
                                                }

                                            </Stack>

                                        </Grid>

                                        <Grid xs={12} md={4}>
                                            <ToggleButtonGroup
                                                size={'sm'}
                                                value={followUpUnit}
                                                variant="soft"
                                                color='primary'
                                                disabled={isDisabled}
                                                onChange={(event, newValue) => {
                                                    setFollowUpUnit(newValue as string);
                                                }}
                                                sx={{
                                                    borderRadius: '4px'
                                                }}>

                                                {
                                                    followUpTypeList?.data?.map((item: IQuickCode, index: number) => (
                                                        <Button key={item.value} value={item.value}>{item.description}</Button>
                                                    ))
                                                }

                                            </ToggleButtonGroup>
                                        </Grid>

                                        {followUpUnit !== "SOS" && (
                                            <Grid xs={12} md={4} justifyContent={'center'} alignItems={'center'} display={'flex'}>
                                                <Tooltip
                                                    arrow
                                                    title={"Expected visit date is dependent on  dishcharge last save date ( If last save date is blank then current date will be use as last save date )"}>
                                                    <Typography
                                                        sx={{
                                                            color: '#008080'
                                                        }}
                                                        startDecorator={<InfoIcon color={'success'} sx={{
                                                            ...iconSize_17px,
                                                            color: '#008080'
                                                        }} />} fontSize={'13px'}>

                                                        Expected visit date : <strong>{followUpExpectedDate() ?? ''}</strong>

                                                    </Typography>

                                                </Tooltip>

                                            </Grid>
                                        )}

                                    </Grid>
                                </DraggableWrapper>
                            </Grid>
                        )}
                    </Grid>

                </LayoutSet1>
            )}
        </FormProvider>
    );
};

export default React.memo(Hcs_patient_edischarge_follow_up_segment);
Hcs_patient_edischarge_follow_up_segment.displayName = "Hcs_patient_edischarge_follow_up_segment";
