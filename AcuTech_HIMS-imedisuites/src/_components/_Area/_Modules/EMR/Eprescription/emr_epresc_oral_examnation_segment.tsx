/*
 * @Author: Pradum Kumar 
 * @Date: 2024-06-16 17:12:35 
 * @Last Modified by: Pradum Kumar
 * @Last Modified time: 2024-06-16 17:38:56
 */


import React from 'react';
import { IUserInputMethod } from './IEPrescriptionInputBox';
import AutoCompleteInputBox from '@acutech_lib/AutoCompleteInputBox';
import { Box, Button, Grid, Stack } from '@mui/joy';
import { containerSpacing1CSS, formLabeAT2CSS, formLabeAT3CSS, gridItemSpacing1CSS, toggleButton1CSS, toggleLeftLabelSpacing1CSS } from '@acutech_appearance/customStyle';
import { GetQuickCodesEP } from '@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/sym_quick_codesWEB';
import { useQueries } from '@tanstack/react-query';
import { FieldErrors, FormProvider, useForm } from 'react-hook-form';
import ToggleButtonGroupRF from '@acutech_lib/ToggleButtonGroupRF';
import { IQuickCode } from '@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/Isym_quick_codesWEB';
import InputBoxesRF from '@acutech_lib/InputBoxesRF';
import { FormLabelAT } from '@acutech_lib/FormLabelAT';
import Emr_epresc_habit_segment, { IHabitResult } from './emr_epresc_habit_segment';
import LayoutSet2 from '../../../../_Layouts/LayoutSet2';
import { IOralExamnationTabDetails } from './IEPrescriptionFormRule';
import { IDefaultOralExamnation, IOralExamnationDetails, IOralExamnationField, IOralKey } from './IEprescription';
import { toast } from 'react-toastify';
import { IMetaData } from '@acutech_WEP_GLOBAL/EMR/EMR_MetadataWEB/IEMR_MetadataWEB';
import { SxProps } from '@mui/joy/styles/types';


const defaultValue: IDefaultOralExamnation = {
    tgl_btn_stain_calculas_code: '',
    tgl_btn_mobility_code: '',
    tgl_btn_gingival_code: '',
    tgl_btn_attrition_code: '',
    txt_attrition_teeth_upper: '',
    txt_missing_teeth_upper: '',
    txt_missing_teeth_lower: '',
    txt_dental_caries_upper: '',
    txt_dental_caries_lower: '',
    txt_attrition_teeth_lower: ''
};


interface IProps {
    tab_oral_examnation: IOralExamnationTabDetails | undefined;
    dentalHistory: string | undefined;
    selectedValue?: IOralKey | undefined;
    is_final?: boolean;
}

interface IHabitRef {
    getData: () => Promise<IHabitResult[]>;
    clearAll: () => void;
}

const Emr_epresc_oral_examnation_segment = (
    {
        ref,
        tab_oral_examnation,
        dentalHistory,
        selectedValue,
        is_final
    }: IProps & {
        ref: React.RefObject<unknown>;
    }
) => {

    const columns = tab_oral_examnation?.columns;

    const habitDetailRef = React.useRef<IHabitRef>(null);

    const formMethods = useForm<IDefaultOralExamnation>({
        mode: "onBlur",
        defaultValues: defaultValue,
    });

    const {
        getValues,
        reset,
        handleSubmit,
        watch,
        setValue,
        control,
        register,
        formState: { isValid: fromIsValid },
    } = formMethods;

    const stainCalculasWatch = watch("tgl_btn_stain_calculas_code");
    const mobilityWatch = watch("tgl_btn_mobility_code");
    const gingivalWatch = watch("tgl_btn_gingival_code");
    const atritionCodeWatch = watch('tgl_btn_attrition_code');


    const [json_dental_history_history, setJson_dental_history_history] = React.useState<{ dental_history?: string; }>({ dental_history: "" });


    const [stainCalculasUQ, mobilityUQ, gingivalUQ, attritionUQ] = useQueries({

        queries: [
            {
                refetchOnWindowFocus: false,
                queryKey: ['Emr_epresc_oral_examnation_segment', 'STAIN_CALCULAS'],
                queryFn: async () => await GetQuickCodesEP('STAIN_CALCULAS', true, 5, 1)
            },
            {
                refetchOnWindowFocus: false,
                queryKey: ['Emr_epresc_oral_examnation_segment', 'MOBILITY'],
                queryFn: async () => await GetQuickCodesEP('MOBILITY', true, 5, 1)
            }
            ,
            {
                refetchOnWindowFocus: false,
                queryKey: ['Emr_epresc_oral_examnation_segment', 'GINGIVAL_RECESSION'],
                queryFn: async () => await GetQuickCodesEP('GINGIVAL_RECESSION', true, 5, 1)
            },
            {
                refetchOnWindowFocus: false,
                queryKey: ['Emr_epresc_oral_examnation_segment', 'ATTRITION'],
                queryFn: async () => await GetQuickCodesEP('ATTRITION', true, 5, 1)
            },

        ]
    });


    const { data: stainCalculasList } = stainCalculasUQ;
    const { data: mobilityList } = mobilityUQ;
    const { data: gingivalList, } = gingivalUQ;
    const { data: attritionList, } = attritionUQ;

    React.useEffect(() => {
        if (selectedValue) {
            setValue("txt_missing_teeth_upper", selectedValue.upper_missing_teeths?.oral_examination);
            setValue("txt_missing_teeth_lower", selectedValue?.lower_missing_teeths?.oral_examination);
            setValue("txt_dental_caries_upper", selectedValue?.upper_caries_teeths?.oral_examination);
            setValue("txt_dental_caries_lower", selectedValue?.lower_caries_teeths?.oral_examination);
            setValue("tgl_btn_stain_calculas_code", selectedValue?.stain_calculas?.oral_examination);
            setValue("tgl_btn_mobility_code", selectedValue?.mobility?.oral_examination);
            setValue("tgl_btn_gingival_code", selectedValue?.gingival?.oral_examination);
            setValue("tgl_btn_attrition_code", selectedValue?.attrition?.oral_examination);
            setValue("txt_attrition_teeth_upper", selectedValue?.upper_attrition_teeths?.oral_examination);
            setValue("txt_attrition_teeth_lower", selectedValue?.lower_attrition_teeths?.oral_examination);
        } else {
            reset({ ...defaultValue });
        }

    }, [selectedValue]);


    const tabExpend = tab_oral_examnation?.tab_column_default_value;

    React.useEffect(() => {

        setJson_dental_history_history({
            ...json_dental_history_history,
            dental_history: dentalHistory ?? "",
        });

    }, [dentalHistory]);

    React.useImperativeHandle(ref, () => ({

        getData: async () => {

            let params: IOralExamnationDetails = {
                isValid: false
            };
            const hebitHistory = await habitDetailRef?.current?.getData();

            await handleSubmit(
                (param: IDefaultOralExamnation) => {
                    const data: IOralExamnationField[] = [
                        {
                            patient_prescribed_oral_id: selectedValue?.upper_missing_teeths?.patient_prescribed_oral_id ?? 0,
                            for: "UPPER_MISSING_TEETHS",
                            oral_examination_date: new Date(),
                            oral_examination: param.txt_missing_teeth_upper,
                            entry_mode: 'TRIBUTE',
                            status: 1
                        },
                        {
                            patient_prescribed_oral_id: selectedValue?.lower_missing_teeths?.patient_prescribed_oral_id ?? 0,
                            for: "LOWER_MISSING_TEETHS",
                            oral_examination_date: new Date(),
                            oral_examination: param.txt_missing_teeth_lower,
                            entry_mode: 'TRIBUTE',
                            status: 1
                        },
                        {
                            patient_prescribed_oral_id: selectedValue?.upper_caries_teeths?.patient_prescribed_oral_id ?? 0,

                            for: "UPPER_CARIES_TEETHS",
                            oral_examination_date: new Date(),
                            oral_examination: param.txt_dental_caries_upper,
                            entry_mode: 'TRIBUTE',
                            status: 1
                        },
                        {
                            patient_prescribed_oral_id: selectedValue?.lower_caries_teeths?.patient_prescribed_oral_id ?? 0,
                            for: "LOWER_CARIES_TEETHS",
                            oral_examination_date: new Date(),
                            oral_examination: param.txt_dental_caries_lower,
                            entry_mode: 'TRIBUTE',
                            status: 1
                        },
                        {
                            patient_prescribed_oral_id: selectedValue?.stain_calculas?.patient_prescribed_oral_id ?? 0,
                            for: "STRAIN_CALCULAS",
                            oral_examination_date: new Date(),
                            oral_examination: param.tgl_btn_stain_calculas_code,
                            entry_mode: 'TRIBUTE',
                            status: 1
                        },
                        {
                            patient_prescribed_oral_id: selectedValue?.mobility?.patient_prescribed_oral_id ?? 0,
                            for: "MOBILITY",
                            oral_examination_date: new Date(),
                            oral_examination: param.tgl_btn_mobility_code,
                            entry_mode: 'TRIBUTE',
                            status: 1
                        },

                        {
                            patient_prescribed_oral_id: selectedValue?.gingival?.patient_prescribed_oral_id ?? 0,
                            for: "GINGIVAL",
                            oral_examination_date: new Date(),
                            oral_examination: param.tgl_btn_gingival_code,
                            entry_mode: 'TRIBUTE',
                            status: 1
                        },
                        {
                            patient_prescribed_oral_id: selectedValue?.attrition?.patient_prescribed_oral_id ?? 0,
                            for: "ATTRITION",
                            oral_examination_date: new Date(),
                            oral_examination: param.tgl_btn_attrition_code,
                            entry_mode: 'TRIBUTE',
                            status: 1
                        },
                        {
                            patient_prescribed_oral_id: selectedValue?.upper_attrition_teeths?.patient_prescribed_oral_id ?? 0,
                            for: "UPPER_ATTRITION_THEETHS",
                            oral_examination_date: new Date(),
                            oral_examination: param.tgl_btn_attrition_code === 'LOCAL' ? param.txt_attrition_teeth_upper : null,
                            entry_mode: 'TRIBUTE',
                            status: 1
                        },
                        {
                            patient_prescribed_oral_id: selectedValue?.lower_attrition_teeths?.patient_prescribed_oral_id ?? 0,
                            for: "LOWER_ATTRITION_THEETHS",
                            oral_examination_date: new Date(),
                            oral_examination: param.tgl_btn_attrition_code === 'LOCAL' ? param.txt_attrition_teeth_lower : null,
                            entry_mode: 'TRIBUTE',
                            status: 1
                        }

                    ];

                    params = {
                        isValid: true,
                        data: data,
                        oral_habit: hebitHistory,
                        dental_history: json_dental_history_history?.dental_history
                    };

                },
                (param: FieldErrors<IDefaultOralExamnation>) => {
                    params = {
                        isValid: true,
                        data: undefined
                    };
                    const fieldError = Object.keys(param)[0] as unknown as IDefaultOralExamnation;
                    const eProperty = fieldError as unknown as keyof FieldErrors<IDefaultOralExamnation>;
                    toast.error(param[eProperty]?.message);
                }
            )();
            return params;
        },
        clearAll: async () => {
            reset({ ...defaultValue });
            await habitDetailRef.current?.clearAll();
        }

    }), [json_dental_history_history, selectedValue, watch()]);


    const onEPrescriptionInputBoxChange = React.useCallback(
        (data: { value: IMetaData[]; For: string; }) => {

            if (data.For === "json_dental_history_history") {
                setJson_dental_history_history({
                    ...json_dental_history_history,
                    dental_history: data.value[0].metadata,
                });
            }
        },
        [json_dental_history_history]
    );



    const vStainCalculas: IQuickCode = stainCalculasList?.data?.find((x: IQuickCode) => x.value === stainCalculasWatch);
    const vMobility: IQuickCode = mobilityList?.data?.find((x: IQuickCode) => x.value === mobilityWatch);
    const vGingival: IQuickCode = gingivalList?.data?.find((x: IQuickCode) => x.value === gingivalWatch);
    const vAttrition: IQuickCode = attritionList?.data?.find((x: IQuickCode) => x.value === atritionCodeWatch);


    const buttonStyle: SxProps = {
        borderColor: 'grey',
        color: 'grey'
    };

    return (
        <React.Fragment>
            {tab_oral_examnation?.tab_visibility && (
                <LayoutSet2 title={tab_oral_examnation?.tab_display_name_1}
                    expanded={tabExpend === 'true' ? true : false}
                    unmountOnExit={false}>
                    <FormProvider {...formMethods}>
                        <Grid container sx={containerSpacing1CSS} >

                            {columns?.lib_dental_history?.column_visibility && (

                                <Grid xs={12} order={columns?.lib_dental_history?.column_sequence_no} >
                                    <AutoCompleteInputBox
                                        key={'json_dental_history_history'}
                                        For="json_dental_history_history"
                                        onBlur={onEPrescriptionInputBoxChange}
                                        label={columns?.lib_dental_history?.column_display_name_1}
                                        list={[]}
                                        selectedValue={json_dental_history_history?.dental_history}
                                        toggleHide={true}
                                        toolbarHide={is_final}
                                        selectedMode={IUserInputMethod.TRIBUTE}
                                    ></AutoCompleteInputBox>
                                </Grid>
                            )}

                            <Grid xs={12} order={columns?.atc_oral_habit?.column_sequence_no}>
                                <Emr_epresc_habit_segment
                                    ref={habitDetailRef}
                                    atc_oral_habit={columns?.atc_oral_habit}
                                    selected_habit={selectedValue?.patient_habit}
                                    is_final={is_final}
                                ></Emr_epresc_habit_segment>
                            </Grid>

                            {columns?.txt_missing_teeth_dental_caries?.column_visibility && (
                                <Grid xs={12} sx={{
                                    display: 'flex',
                                    flexWrap: 'wrap',
                                    ...gridItemSpacing1CSS
                                }} order={columns?.txt_missing_teeth_dental_caries?.column_sequence_no}>

                                    {(columns?.txt_missing_teeth_upper?.column_visibility ||
                                        columns?.txt_missing_teeth_lower?.column_visibility) && (

                                            <Box sx={{ flexBasis: "50%" }} order={columns?.txt_missing_teeth_upper?.column_sequence_no}>

                                                {columns?.txt_missing_teeth_upper?.column_visibility && (
                                                    <Stack direction={'row'} sx={toggleLeftLabelSpacing1CSS}>
                                                        <FormLabelAT sx={{ ...formLabeAT3CSS }}>{columns?.txt_missing_teeth_upper?.column_display_name_2}</FormLabelAT>
                                                        <InputBoxesRF
                                                            name='txt_missing_teeth_upper'
                                                            label={columns?.txt_missing_teeth_upper?.column_display_name_1}
                                                            boxCounts={4}
                                                            disabled={is_final}
                                                            maxBoxCounts={16}></InputBoxesRF>
                                                    </Stack>
                                                )}

                                                {columns?.txt_missing_teeth_lower?.column_visibility && (
                                                    <Stack direction={'row'} sx={toggleLeftLabelSpacing1CSS}>
                                                        <FormLabelAT sx={{ ...formLabeAT2CSS }}>{columns?.txt_missing_teeth_lower?.column_display_name_2}</FormLabelAT>
                                                        <InputBoxesRF
                                                            name='txt_missing_teeth_lower'
                                                            boxCounts={4}
                                                            disabled={is_final}
                                                            maxBoxCounts={16}></InputBoxesRF>
                                                    </Stack>
                                                )}

                                            </Box>
                                        )}


                                    {(columns?.txt_dental_caries_upper.column_visibility || columns?.txt_dental_caries_lower?.column_visibility) && (

                                        <Box order={columns?.txt_dental_caries_upper?.column_sequence_no}>

                                            {columns?.txt_dental_caries_upper?.column_visibility && (
                                                <Stack direction={'row'} sx={toggleLeftLabelSpacing1CSS}>
                                                    <FormLabelAT sx={formLabeAT3CSS}>{columns?.txt_dental_caries_upper?.column_display_name_2}</FormLabelAT>
                                                    <InputBoxesRF
                                                        name='txt_dental_caries_upper'
                                                        label={columns?.txt_dental_caries_upper?.column_display_name_1}
                                                        boxCounts={4}
                                                        disabled={is_final}
                                                        maxBoxCounts={16}></InputBoxesRF>
                                                </Stack>
                                            )}

                                            {columns?.txt_dental_caries_lower?.column_visibility && (
                                                <Stack direction={'row'} sx={toggleLeftLabelSpacing1CSS}>
                                                    <FormLabelAT sx={{ ...formLabeAT2CSS, }}>{columns?.txt_dental_caries_lower?.column_display_name_2}</FormLabelAT>
                                                    <InputBoxesRF
                                                        name='txt_dental_caries_lower'
                                                        boxCounts={4}
                                                        disabled={is_final}
                                                        maxBoxCounts={16}></InputBoxesRF>
                                                </Stack>
                                            )}
                                        </Box>

                                    )}

                                </Grid>
                            )}

                            {columns?.tgl_btn_stain_calculas_code?.column_visibility && (
                                <Grid xs={12} md={3.25} order={columns?.tgl_btn_stain_calculas_code?.column_sequence_no}>

                                    {is_final === true ? (
                                        <Box>
                                            <FormLabelAT>{columns?.tgl_btn_stain_calculas_code?.column_display_name_1}</FormLabelAT>
                                            <Button size='sm' variant='outlined' sx={(vStainCalculas?.description && vStainCalculas?.description !== '') ?
                                                buttonStyle : { color: 'red', border: 'none' }}>{vStainCalculas?.description ?? 'Not Available.'}</Button>
                                        </Box>
                                    ) : (
                                        <ToggleButtonGroupRF
                                            name={"tgl_btn_stain_calculas_code"}
                                            label={columns?.tgl_btn_stain_calculas_code?.column_display_name_1}
                                            color='primary'
                                            variant='soft'
                                            sx={{
                                                display: 'flex',
                                                flex: '1 1 auto',
                                                width:'100%'
                                            }}
                                            disabled={is_final}
                                            togglesx={{ ...toggleButton1CSS }}>
                                            {
                                                stainCalculasList?.data?.map((x: IQuickCode, index: number) => {
                                                    return (
                                                        <Button
                                                            key={x.quick_code_value_id}
                                                            sx={{
                                                                flexGrow: 1,
                                                            }}
                                                            size='sm'
                                                            value={x.value}>{x.description}</Button>
                                                    );
                                                })
                                            }
                                        </ToggleButtonGroupRF>)}

                                </Grid>
                            )}

                            {columns?.tgl_btn_mobility_code?.column_visibility && (
                                <Grid xs={12} md={3.25} order={columns?.tgl_btn_mobility_code?.column_sequence_no}>
                                    {is_final === true ? (
                                        <Box>
                                            <FormLabelAT>{columns?.tgl_btn_mobility_code?.column_display_name_1}</FormLabelAT>
                                            <Button size='sm' variant='outlined' sx={(vMobility?.description && vMobility?.description !== '') ?
                                                buttonStyle : { color: 'red', border: 'none' }}>{vMobility?.description ?? 'Not Available.'}</Button>
                                        </Box>
                                    ) : <ToggleButtonGroupRF
                                        name={"tgl_btn_mobility_code"}
                                        label={columns?.tgl_btn_mobility_code?.column_display_name_1}
                                        color='primary'
                                        variant='soft'
                                        disabled={is_final}
                                        sx={{
                                            display: 'flex',
                                            flex: '1 1 auto'
                                        }}
                                        togglesx={{ ...toggleButton1CSS}}>
                                        {
                                            mobilityList?.data?.map((x: IQuickCode, index: number) => {
                                                return (
                                                    <Button
                                                        sx={{
                                                            flexGrow: 1,
                                                            minWidth:{xs:'unset'}
                                                        }}
                                                        key={x.quick_code_value_id} size='sm' value={x.value}>{x.description}</Button>
                                                );
                                            })
                                        }
                                    </ToggleButtonGroupRF>}

                                </Grid>
                            )}

                            {columns?.tgl_btn_gingival_recession_code?.column_visibility && (
                                <Grid xs={12} md={2.5} order={columns?.tgl_btn_gingival_recession_code?.column_sequence_no}>
                                    {is_final === true ? (
                                        <Box>
                                            <FormLabelAT>{columns?.tgl_btn_gingival_recession_code?.column_display_name_1}</FormLabelAT>
                                            <Button size='sm' variant='outlined' sx={(vGingival?.description && vGingival?.description !== '') ?
                                                buttonStyle : { color: 'red', border: 'none' }}>{vGingival?.description ?? 'Not Available.'}</Button>
                                        </Box>
                                    ) : (
                                        <ToggleButtonGroupRF
                                            name={"tgl_btn_gingival_code"}
                                            label={columns?.tgl_btn_gingival_recession_code?.column_display_name_1}
                                            color='primary'
                                            variant='soft'
                                            disabled={is_final}
                                            sx={{
                                                display: 'flex',
                                                flex: '1 1 auto'
                                            }}
                                            togglesx={{ ...toggleButton1CSS }}>
                                            {
                                                gingivalList?.data?.map((x: IQuickCode, index: number) => {
                                                    return (
                                                        <Button
                                                            sx={{
                                                                flexGrow: 1,
                                                                minWidth:{xs:'unset'}
                                                            }}
                                                            key={x.quick_code_value_id} size='sm' value={x.value}>{x.description}</Button>
                                                    );
                                                })
                                            }
                                        </ToggleButtonGroupRF>
                                    )}

                                </Grid>
                            )}


                            {columns?.tgl_btn_attrition_code?.column_visibility && (
                                <Grid xs={12} md={2.5} order={columns?.tgl_btn_attrition_code?.column_sequence_no}>

                                    {is_final ? (
                                        <Box>
                                            <FormLabelAT>{columns?.tgl_btn_attrition_code?.column_display_name_1}</FormLabelAT>
                                            <Button size='sm' variant='outlined' sx={(vAttrition?.description && vAttrition?.description !== '') ?
                                                buttonStyle : { color: 'red', border: 'none' }}>{vAttrition?.description ?? 'Not Available.'}</Button>
                                        </Box>
                                    ) : (
                                        <ToggleButtonGroupRF
                                            name={"tgl_btn_attrition_code"}
                                            label={columns?.tgl_btn_attrition_code?.column_display_name_1}
                                            color='primary'
                                            variant='soft'
                                            disabled={is_final}
                                            sx={{
                                                display: 'flex',
                                                flex: '1 1 auto',
                                                minWidth:{xs:'unset',md:'75px'}
                                            }}
                                            togglesx={{ ...toggleButton1CSS }}>
                                            {
                                                attritionList?.data?.map((x: IQuickCode, index: number) => {
                                                    return (
                                                        <Button
                                                            sx={{
                                                                flexGrow: 1
                                                            }}
                                                            key={x.quick_code_value_id} size='sm' value={x.value}>{x.description}</Button>
                                                    );
                                                })
                                            }
                                        </ToggleButtonGroupRF>
                                    )}
                                </Grid>
                            )}
                            {(atritionCodeWatch === 'LOCAL' && (columns?.txt_attrition_teeth_upper?.column_visibility ||
                                columns?.txt_attrition_teeth_upper?.column_visibility)) && (
                                    <Grid xs={12} md={10} order={columns?.txt_attrition_teeth_upper?.column_sequence_no}>

                                        {columns?.txt_attrition_teeth_upper?.column_visibility && (
                                            <Stack direction={'row'} sx={toggleLeftLabelSpacing1CSS}>
                                                <FormLabelAT sx={{ ...formLabeAT3CSS, minWidth: 'unset' }}>{columns?.txt_attrition_teeth_upper?.column_display_name_2}</FormLabelAT>
                                                <InputBoxesRF
                                                    name='txt_attrition_teeth_upper'
                                                    label={columns?.txt_attrition_teeth_upper?.column_display_name_1}
                                                    boxCounts={4}
                                                    disabled={is_final}
                                                    maxBoxCounts={16}></InputBoxesRF>
                                            </Stack>
                                        )}

                                        {columns?.txt_attrition_teeth_lower?.column_visibility && (
                                            <Stack direction={'row'} sx={toggleLeftLabelSpacing1CSS}>
                                                <FormLabelAT sx={{ ...formLabeAT2CSS, }}>{columns?.txt_attrition_teeth_lower?.column_display_name_2}</FormLabelAT>
                                                <InputBoxesRF
                                                    name='txt_attrition_teeth_lower'
                                                    boxCounts={4}
                                                    disabled={is_final}
                                                    maxBoxCounts={16}></InputBoxesRF>
                                            </Stack>
                                        )}

                                    </Grid>
                                )}

                        </Grid>
                    </FormProvider>
                </LayoutSet2>
            )}
        </React.Fragment>

    );
};

export default React.memo(Emr_epresc_oral_examnation_segment);
Emr_epresc_oral_examnation_segment.displayName = 'Emr_epresc_oral_examnation_segment';