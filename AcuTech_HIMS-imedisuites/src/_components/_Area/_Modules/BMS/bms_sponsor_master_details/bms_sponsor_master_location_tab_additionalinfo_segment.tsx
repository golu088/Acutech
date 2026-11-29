"use client"
import AutoCompleteRF from '@acutech_lib/AutoCompleteRF';
import InputRF from '@acutech_lib/InputRF';
import TextAreaRF from '@acutech_lib/TextAreaRF';
import { AutocompleteOption, Box, Grid } from '@mui/joy';
import * as React from 'react';
import { IBusinessPurpose, IProps, ISponsorMasterDetailsDefault } from './Ibms_sponsor_master_section';
import * as allVs from "@acutech_utils/validationSchema";
import { ISponsorlocList, useSponsorSection } from './bms_sponsor_master_section_store';
import { FieldErrors, FormProvider, useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import { containerSpacing2CSS } from '@acutech_appearance/customStyle';
import Loader2 from '../../../../_Layouts/Loader2';
import { GetQuickCodesEP } from '@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/sym_quick_codesWEB';
import { useQuery } from '@tanstack/react-query';
import ClickAwayListener from 'react-click-away-listener';

type AddtionalFieldType = "LOCATION_REFRENCE" | "SYSTEM_REFERENCE" | "URL" | "LONGITUDE" | "LATITUDE" | "BUSINESS_PURPOSE" | "DESCRIPTION"
const defaultValue: ISponsorMasterDetailsDefault = {
    txt_location_reference: '',
    txt_location_system_reference: '',
    txt_location_url: '',
    txt_longitude: '',
    txt_latitude: '',
    atc_business_purpose: [],
    txt_location_description: '',
}

const BMS_sponsor_master_location_tab_additionalinfo_segment = (
    {
        ref,
        ...props
    }: IProps & {
        ref: React.RefObject<unknown>;
    }
) => {
    const columns = props?.tab_sponsor_location_addinfo?.columns;
    const pIndex = props?.pIndex;
    const sponsorSectionstore = useSponsorSection();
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
        setFocus,
        formState: { isValid: fromIsValid },
    } = formMethods;
    const { data: bussinessdata } = useQuery({
        queryKey: ['Commodity'],
        refetchOnWindowFocus: false,
        queryFn: async () => await GetQuickCodesEP('EMPLOYEE_BUSINESS_PURPOSE', true, 5, 1)
    });



    React.useImperativeHandle(ref, () => ({
        getData: async () => {
            var param = { data: defaultValue, isValidated: false };
            await handleSubmit(
                (param1: ISponsorMasterDetailsDefault) => {
                    param = {
                        data: param1,
                        isValidated: true
                    }
                },
                (param: FieldErrors<ISponsorMasterDetailsDefault>) => {
                    const fieldError = Object.keys(param)[0] as unknown as ISponsorMasterDetailsDefault;
                    const eProperty = fieldError as unknown as keyof FieldErrors<ISponsorMasterDetailsDefault>;
                    toast.error(param[eProperty]?.message);
                }
            )();
            return param;
        },
        clearAll: async () => {
            reset({ ...defaultValue });
        }

    }), [props.handleOnTabChange]);

    const fieldValidations = React.useCallback((flag: AddtionalFieldType) => {
        const defaultReturn = undefined;
        switch (flag) {
            case "LOCATION_REFRENCE": {
                return columns?.txt_location_reference?.column_visibility &&
                    columns?.txt_location_reference?.column_validation_schema_name ? {
                    ...allVs[columns?.txt_location_reference.column_validation_schema_name as "vsCheckLength"]
                        (columns?.txt_location_reference?.column_display_name_1,
                            columns?.txt_location_reference?.column_not_null)
                } : defaultReturn
            }
            case "SYSTEM_REFERENCE": {
                return columns?.txt_location_system_reference?.column_visibility &&
                    columns?.txt_location_system_reference?.column_validation_schema_name ? {
                    ...allVs[columns?.txt_location_system_reference.column_validation_schema_name as "vsCheckLength"]
                        (columns?.txt_location_system_reference?.column_display_name_1,
                            columns?.txt_location_system_reference?.column_not_null)
                } : defaultReturn
            }
            case "URL": {
                return columns?.txt_location_url?.column_visibility &&
                    columns?.txt_location_url?.column_validation_schema_name ? {
                    ...allVs[columns?.txt_location_url.column_validation_schema_name as "vsCheckLength"]
                        (columns?.txt_location_url?.column_display_name_1,
                            columns?.txt_location_url?.column_not_null)
                } : defaultReturn
            }
            case "LONGITUDE": {
                return columns?.txt_longitude?.column_visibility &&
                    columns?.txt_longitude?.column_validation_schema_name ? {
                    ...allVs[columns?.txt_longitude.column_validation_schema_name as "vsCheckLength"]
                        (columns?.txt_longitude?.column_display_name_1,
                            columns?.txt_longitude?.column_not_null)
                } : defaultReturn
            }
            case "LATITUDE": {
                return columns?.txt_latitude?.column_visibility &&
                    columns?.txt_latitude?.column_validation_schema_name ? {
                    ...allVs[columns?.txt_latitude.column_validation_schema_name as "vsCheckLength"]
                        (columns?.txt_latitude?.column_display_name_1,
                            columns?.txt_latitude?.column_not_null)
                } : defaultReturn
            }
            case "BUSINESS_PURPOSE": {
                return columns?.atc_business_purpose?.column_visibility &&
                    columns?.atc_business_purpose?.column_validation_schema_name ? {
                    ...allVs[columns?.atc_business_purpose.column_validation_schema_name as "vsCheckLength"]
                        (columns?.atc_business_purpose?.column_display_name_1,
                            columns?.atc_business_purpose?.column_not_null)
                } : defaultReturn
            }
            case "DESCRIPTION": {
                return columns?.txt_location_description?.column_visibility &&
                    columns?.txt_location_description?.column_validation_schema_name ? {
                    ...allVs[columns?.txt_location_description.column_validation_schema_name as "vsCheckLength"]
                        (columns?.txt_location_description?.column_display_name_1,
                            columns?.txt_location_description?.column_not_null)
                } : defaultReturn
            }
        }

    }, [columns])
    React.useEffect(() => {
        if (props.locationData && props.locationData.reference_id) {
            const storeLocationTab = sponsorSectionstore.getAdditionallocation(Number(props.pIndex));
            if (storeLocationTab) {
                setFocus("txt_location_reference")
                reset({ ...storeLocationTab as ISponsorlocList })
            }
        }
    }, [props.locationData?.reference_id, props.cIndex]);

    const onClickAway = async () => {
        React.startTransition(() => {
            const vValues = getValues();
            sponsorSectionstore.setjson_bms_sponsor_location_list(Number(pIndex), vValues as ISponsorlocList);

        })

    }
    return (
        <FormProvider {...formMethods}>
            <ClickAwayListener onClickAway={onClickAway}>
                <Box>
                    <Loader2
                        sx={{ display: Boolean(props.isLoading) ? 'flex' : 'none' }}
                        msg={`Loading ${props.locationData?.txt_location}'s data ..`}>
                    </Loader2>
                    <Grid container sx={{ ...containerSpacing2CSS, visibility: Boolean(props.isLoading) ? 'hidden' : 'visible' }}
                    >
                        {columns?.txt_location_reference?.column_visibility && (
                            <Grid sm={12} md={6} xs={12}
                                sx={{ order: columns?.txt_location_reference?.column_sequence_no }}>
                                <InputRF
                                    label={columns?.txt_location_reference?.column_display_name_1}
                                    title={columns?.txt_location_reference?.column_tool_tip ?? ''}
                                    name="txt_location_reference"
                                    variant="outlined"
                                    autoComplete='off'
                                />
                            </Grid>
                        )}

                        {columns?.txt_location_system_reference?.column_visibility && (
                            <Grid sm={12} md={6} xs={12}
                                sx={{ order: columns?.txt_location_system_reference?.column_sequence_no }}>
                                <InputRF
                                    label={columns?.txt_location_system_reference?.column_display_name_1}
                                    title={columns?.txt_location_system_reference?.column_tool_tip ?? ''}
                                    name="txt_location_system_reference"
                                    variant="outlined"
                                    autoComplete='off'
                                />
                            </Grid>
                        )}

                        {columns?.txt_location_url?.column_visibility && (
                            <Grid sm={12} md={4} xs={12}
                                sx={{ order: columns?.txt_location_url?.column_sequence_no }}>
                                <InputRF
                                    label={columns?.txt_location_url?.column_display_name_1}
                                    title={columns?.txt_location_url?.column_tool_tip ?? ''}
                                    name="txt_location_url"
                                    variant="outlined"
                                    autoComplete='off'
                                />
                            </Grid>
                        )}

                        {columns?.txt_longitude?.column_visibility && (
                            <Grid sm={12} md={4} xs={12}
                                sx={{ order: columns?.txt_longitude?.column_sequence_no }}>
                                <InputRF
                                    label={columns?.txt_longitude?.column_display_name_1}
                                    title={columns?.txt_longitude?.column_tool_tip ?? ''}
                                    name="txt_longitude"
                                    variant="outlined"
                                    autoComplete='off'
                                />
                            </Grid>
                        )}

                        {columns?.txt_latitude?.column_visibility && (
                            <Grid sm={12} md={4} xs={12}
                                sx={{ order: columns?.txt_latitude?.column_sequence_no }}>
                                <InputRF
                                    label={columns?.txt_latitude?.column_display_name_1}
                                    title={columns?.txt_latitude?.column_tool_tip ?? ''}
                                    name="txt_latitude"
                                    variant="outlined"
                                    autoComplete='off'
                                />
                            </Grid>
                        )}

                        {columns?.atc_business_purpose?.column_visibility && (
                            <Grid sm={12} md={12} xs={12}
                                sx={{ order: columns?.atc_business_purpose?.column_sequence_no }}>
                                <AutoCompleteRF<IBusinessPurpose>
                                    filterSelectedOptions={true}
                                    multiple
                                    name="atc_business_purpose"
                                    label={columns?.atc_business_purpose?.column_display_name_1}
                                    apiFn={() => { }}
                                    optionList={bussinessdata?.data ? bussinessdata?.data : []}
                                    getOptionLabel={(option: IBusinessPurpose) =>
                                        `${option.value}`
                                    }
                                    isOptionEqualToValue={(
                                        option: IBusinessPurpose,
                                        value: IBusinessPurpose
                                    ) => option.value === value.value}
                                    renderOption={(propss: Omit<React.HTMLAttributes<HTMLLIElement>, 'color'>, option: IBusinessPurpose) => (
                                        <AutocompleteOption {...propss} key={option.quick_code_value_id}>
                                            {option.value}
                                        </AutocompleteOption>
                                    )}
                                    defaultValue={null}
                                ></AutoCompleteRF>
                            </Grid>
                        )}

                        {columns?.txt_location_description?.column_visibility && (
                            <Grid sm={12} md={12} xs={12}
                                sx={{ order: columns?.txt_location_description?.column_sequence_no }}>
                                <TextAreaRF
                                    label={columns?.txt_location_description?.column_display_name_1}
                                    title={columns?.txt_location_description?.column_tool_tip ?? ''}
                                    name="txt_location_description"
                                    variant="outlined"
                                    autoComplete='off'

                                />
                            </Grid>
                        )}
                    </Grid>
                </Box>
            </ClickAwayListener>

        </FormProvider >
    )
}
export default React.memo(BMS_sponsor_master_location_tab_additionalinfo_segment);
BMS_sponsor_master_location_tab_additionalinfo_segment.displayName = "BMS_sponsor_master_location_tab_additionalinfo_segment"
