'use client';
import * as React from "react";
import { Grid, Stack, Button } from '@mui/joy';
import InputRF from "@acutech_lib/InputRF";
import { iconSize_14px } from '@acutech_appearance/iconSize';
import AddIcon from '@mui/icons-material/Add';
import SaveIcon from '@mui/icons-material/Save';
import * as allVs from '@acutech_utils/validationSchema';
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import { FormLabelAT } from '@acutech_lib/FormLabelAT';
import SwitchRF from '@acutech_lib/SwitchRF';
import TextAreaRF from '@acutech_lib/TextAreaRF';
import LayoutSet1 from '../../../../_Layouts/LayoutSet1';
import { toast } from 'sonner';
import { InsertUpdateDiseaseGroupEP } from '@acutech_WEP_MASTER/HCS/hcs_diseases_groupWEB/hcs_diseases_groupWEB';
import CoronavirusIcon from '@mui/icons-material/Coronavirus';
import { IGroupDiseaseDefault, IProps } from './Ihcs_disease_form_group_section';
import { useQuery } from '@tanstack/react-query';
import { GetDiseaseGroupsEP } from "@acutech_WEP_GLOBAL/HCS/hcs_disease_groupsWEB/hcs_disease_groupsWEB";

type AdditionalFieldType = 'DISEASEGROUPNAME' | 'DISEASEGROUPCODE' | 'STATUS' | 'DISCRTIPTION'

const initValues: IGroupDiseaseDefault = {
    disease_group_id: 0,
    txt_disease_group_name: '',
    txt_group_code: '',
    swt_status: true,
    txt_description: ''
};



const HCS_disease_form_group_segment = (
    {
        ref,
        ...props
    }: IProps & {
        ref?: React.RefObject<unknown>;
    }
) => {
    // console.log();
    console.log('groups', props);

    const tab_disease_group = props?.tab_disease_group;
    const columns = props?.tab_disease_group?.columns;
    const fieldValidations = React.useCallback((Flag: AdditionalFieldType) => {
        const defaultReturn = undefined;
        switch (Flag) {
            case "DISEASEGROUPNAME": {
                return columns?.txt_disease_group_name?.column_visibility ? {
                    ...allVs[columns?.txt_disease_group_name?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.txt_disease_group_name?.column_display_name_1,
                            columns?.txt_disease_group_name?.column_not_null)

                } : defaultReturn
            }
            case 'DISEASEGROUPCODE': {
                return columns?.txt_group_code?.column_visibility ? {
                    ...allVs[columns?.txt_group_code?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.txt_group_code?.column_display_name_1,
                            columns?.txt_group_code?.column_not_null)

                } : defaultReturn
            }
            case 'DISCRTIPTION': {
                return columns?.txt_description?.column_visibility ? {
                    ...allVs[columns?.txt_description?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.txt_description?.column_display_name_1,
                            columns?.txt_description?.column_not_null)

                } : defaultReturn
            }
        }
    }, [columns])


    const [segmentProperties, setSegmentProperty] = React.useState({
        isDisable: false,
        isLoading: false,
        isSaving: false,
        isRebind: false
    });

    const formMethods = useForm<IGroupDiseaseDefault>({
        defaultValues: initValues,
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


    React.useEffect(() => {
        console.log('edit', props?.data);
        reset({
            disease_group_id: props?.data?.disease_group_id,
            txt_disease_group_name: props?.data?.disease_group_name,
            txt_group_code: props?.data?.disease_group_code,
            swt_status: props?.data?.status,
            txt_description: props?.data?.disease_group_description
        })
    }, [props?.data])

    const saveUpdateDiseaseGroup = async (disease_group_id: number | undefined, txt_disease_group_name: string | undefined, txt_group_code: string | undefined, swt_status: boolean | undefined, txt_description: string | undefined) => {
        console.log("disease_group_id..", getValues("disease_group_id"));
        let jsonObj = {

            "json_disease_group": JSON.stringify([{ "disease_group_id": disease_group_id, "disease_group_name": txt_disease_group_name, 'disease_group_code': txt_group_code, 'status': swt_status, "disease_group_description": txt_description }]),
            "disease_group_id": disease_group_id,
            "status": swt_status,
            "user_id": 0,
            "session_id": '',
            "language_id": 0,
            "location_id": 0,
            "installation_id": 0,
            "org_id": 0,
            "json_filter": ''

        }

        try {
            const res = await InsertUpdateDiseaseGroupEP(jsonObj);
            toast[res.action as 'success'](res?.title);
            if (res.data[0].disease_group_id) {
                if (disease_group_id === res.data[0]?.disease_group_id) {
                    await refetchDiseaseGroup();
                }
                else {
                    setValue("disease_group_id", res.data[0]?.disease_group_id)
                }

            }
        } catch (error) {
            toast.error('Something went wrong ');
        }
    }
    const handleOnNew = () => {
        window.history.replaceState(null, '', window.location.pathname);
        reset({ ...initValues })
    }

    const handleOnSave = async () => {

        await handleSubmit(
            async (isValidOk: IGroupDiseaseDefault) => {
                console.log("isValidOk1", isValidOk);
                await saveUpdateDiseaseGroup(isValidOk.disease_group_id, isValidOk.txt_disease_group_name, isValidOk.txt_group_code, isValidOk.swt_status, isValidOk.txt_description);


            },


            (isError: FieldErrors<IGroupDiseaseDefault>) => {
                const fieldError = Object.keys(isError)[0] as unknown as IGroupDiseaseDefault;
                const eProperty = fieldError as unknown as keyof FieldErrors<IGroupDiseaseDefault>;
                toast.error(isError[eProperty]?.message);
            }
        )();
        props?.refetchDiseaseGroupListRef?.current?.getData()
    }
    const { data: diseaseGroup, refetch: refetchDiseaseGroup } = useQuery({
        queryKey: ['DiseaseGroupKey'],
        queryFn: async () => {
            return await GetDiseaseGroupsEP('diseaseGroup', true, 5, 1)
        },
    })
    console.log("datasev", diseaseGroup?.data);
    React.useImperativeHandle(
        ref,
        () => ({
            getData: async () => {
                return refetchDiseaseGroup();
            },
            getDiseaseGroupId: async () => {
                const vValue = getValues();
                if (!vValue || !vValue.txt_disease_group_name) {
                    return null; // Handle case where vValue or txt_disease_group_name is not available
                }

                // Assuming diseaseGroup.data is an array of objects with disease_group_name and disease_group_id
                const matchedGroup = diseaseGroup?.data?.find((group: { disease_group_name: string | undefined; }) => group.disease_group_name === vValue.txt_disease_group_name);

                return {
                    disease_group_id: matchedGroup ? matchedGroup.disease_group_id : null
                }

            },
        }),
        [refetchDiseaseGroup, getValues, diseaseGroup]
    )
    // throw new CustomPageLoadError("SAN", "Oh no! Something went wrong.")
    return (

        <FormProvider {...formMethods}>
            <LayoutSet1
                widgetIcon={<CoronavirusIcon sx={{ color: '#007475' }}></CoronavirusIcon>}

                toolbar={
                    <Stack direction={'row'}>
                        <Button
                            onClick={handleOnNew}
                            size='sm' sx={{ fontSize: '12px', marginLeft: '10px', minHeight: '4vh', maxHeight: '30px' }}
                            color="primary" startDecorator={<AddIcon fontSize='small' />}>New</Button>

                        <Button loading={segmentProperties.isSaving} loadingPosition="start"
                            onClick={handleOnSave}
                            sx={{ fontSize: '12px', marginLeft: '10px', minHeight: '4vh', maxHeight: '30px' }}
                            color="primary" startDecorator={<SaveIcon sx={{ ...iconSize_14px }} />}>
                            save</Button>
                    </Stack>
                }

                title={tab_disease_group?.tab_display_name_1}
                subtitle={tab_disease_group?.tab_display_name_2}
            >
                <Grid container spacing={0.3} alignItems={'center'}>
                    {columns?.txt_disease_group_name?.column_visibility && (
                        <Grid sm={4} md={2.73} xs={12}>
                            <InputRF sx={{ width: '100%' }} label={columns?.txt_disease_group_name?.column_display_name_1}
                                name="txt_disease_group_name" rules={fieldValidations('DISEASEGROUPNAME')}
                                title={columns?.txt_disease_group_name?.column_tool_tip ?? ''}
                            ></InputRF>
                        </Grid>
                    )}
                    {columns?.txt_group_code?.column_visibility && (
                        <Grid md={3} sm={6} xs={1}>
                            <InputRF sx={{ width: '100%', height: '20px' }} label={columns?.txt_group_code?.column_display_name_1}
                                rules={fieldValidations('DISEASEGROUPCODE')}
                                name="txt_group_code"
                                title={columns?.txt_group_code?.column_tool_tip ?? ''} ></InputRF>
                        </Grid>
                    )}
                    {columns?.swt_status?.column_visibility && (
                        <Grid sm={6} xs={12} md={5} marginTop={'20px'}>
                            <Stack direction={'row'} spacing={2}>
                                <FormLabelAT sx={{ fontSize: '0.85rem' }} >{columns?.swt_status?.column_display_name_1} </FormLabelAT>
                                <SwitchRF size='sm' sx={{ marginLeft: '5px' }} name="swt_status"
                                    startDecorator={columns?.swt_status?.column_display_name_3} endDecorator={columns?.swt_status?.column_display_name_2}  ></SwitchRF>
                            </Stack>
                        </Grid>
                    )}
                    {columns?.txt_description?.column_visibility && (
                        <Grid md={12} xs={12} sm={12}>
                            <TextAreaRF label={columns?.txt_description?.column_display_name_1}
                                name="txt_description"
                                rules={fieldValidations('DISCRTIPTION')}
                                title={columns?.txt_description?.column_tool_tip ?? ''} ></TextAreaRF>
                        </Grid>
                    )}
                </Grid>
            </LayoutSet1>
        </FormProvider >
    );
};

export default React.memo(HCS_disease_form_group_segment);
HCS_disease_form_group_segment.displayName = 'HCS_disease_form_group_segment';