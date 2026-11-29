"use client"
import { FormLabelAT } from '@acutech_lib/FormLabelAT';
import InputRF from '@acutech_lib/InputRF';
import SelectRF from '@acutech_lib/SelectRF';
import SwitchRF from '@acutech_lib/SwitchRF';
import { Box, Grid, Option, Stack } from '@mui/joy';
import * as React from 'react';
import { IProps, ISponsorMasterDetailsDefault } from './Ibms_sponsor_master_section';
import { useQuery } from '@tanstack/react-query';
import { GetCountriesEP } from '@acutech_WEP_GLOBAL/SYM/sym_countryWEB/sym_countryWEB';
import { FieldErrors, FormProvider, useForm } from 'react-hook-form';
import { GetStatesEP } from '@acutech_WEP_GLOBAL/SYM/sym_statesWEB/sym_statesWEB';
import { GetDistrictsEP } from '@acutech_WEP_GLOBAL/SYM/sym_districtsWEB/sym_districtsWEB';
import { GetCitiesEP } from '@acutech_WEP_GLOBAL/SYM/sym_citiesWEB/sym_citiesWEB';
import { toast } from 'react-toastify';
import { ISponsorlocList, useSponsorSection } from './bms_sponsor_master_section_store';
import * as allVs from "@acutech_utils/validationSchema";
import { containerSpacing2CSS } from '@acutech_appearance/customStyle';
import Loader2 from '../../../../_Layouts/Loader2';
import ClickAwayListener from 'react-click-away-listener';


type AddtionalFieldType = "LOCATION_NAME" | "ADDRESS1" | "ADDRESS2" | "ADDRESS3" | "COUNTRY" | "STATE" | "DISRICT" | "CITY" | "PIN_CODE"



const BMS_sponsor_master_location_tab_address_segment = (
    {
        ref,
        ...props
    }: IProps & {
        ref: React.RefObject<unknown>;
    }
) => {
    const columns = props?.tab_sponsor_location_address?.columns;
    const pIndex = props?.pIndex;
    // console.log('pIndex', pIndex);
    const defaultValue: ISponsorMasterDetailsDefault = {
        sponsor_location_id: 0,
        txt_location: '',
        txt_address1: '',
        txt_address2: '',
        txt_address3: '',
        ddl_country_id: null,
        ddl_state_id: null,
        ddl_district_id: null,
        ddl_city_id: 0,
        txt_pincode: '',
        swt_address_status: true,
        sponsor_reference_id: '',
        sponsor_id: 0,
        sequence_no: 0
    }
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

    const { data: SponsorCountry } = useQuery({
        queryKey: ['SponsorCountryKey'],
        queryFn: async () => {
            return await GetCountriesEP(0, true, 5, 1)
        },
    })


    const countryWatch = watch("ddl_country_id");
    const countryId = countryWatch ? Number(countryWatch) : 0;

    const { data: SponsorState } = useQuery({
        queryKey: ['SponsorStateKey', countryWatch],
        enabled: countryId > 0,
        queryFn: async () => {
            return await GetStatesEP(countryId, true, 5, 1)
        },
    })
    const stateWatch = watch("ddl_state_id");
    const stateId = stateWatch ? Number(stateWatch) : 0;

    const { data: SponsorDistrict } = useQuery({
        queryKey: ['SponsorDistrictKey', stateWatch],
        enabled: stateId > 0,
        queryFn: async () => {
            return await GetDistrictsEP(stateId, true, 5, 1)
        },
    })

    const districtWatch = watch("ddl_district_id");
    const districtId = districtWatch ? Number(districtWatch) : 0;

    const { data: SponsorCity } = useQuery({
        queryKey: ['SponsorCityKey', stateWatch],
        enabled: districtId > 0,
        queryFn: async () => {
            return await GetCitiesEP(districtId, stateId, true, 5, 1)
        },
    })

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
            case "LOCATION_NAME": {
                return columns?.txt_location?.column_visibility &&
                    columns?.txt_location?.column_validation_schema_name ? {
                    ...allVs[columns?.txt_location.column_validation_schema_name as "vsCheckLength"]
                        (columns?.txt_location?.column_display_name_1,
                            columns?.txt_location?.column_not_null)
                } : defaultReturn
            }
            case "ADDRESS1": {
                return columns?.txt_address1?.column_visibility &&
                    columns?.txt_address1?.column_validation_schema_name ? {
                    ...allVs[columns?.txt_address1.column_validation_schema_name as "vsCheckLength"]
                        (columns?.txt_address1?.column_display_name_1,
                            columns?.txt_address1?.column_not_null)
                } : defaultReturn
            }
            case "ADDRESS2": {
                return columns?.txt_address2?.column_visibility &&
                    columns?.txt_address2?.column_validation_schema_name ? {
                    ...allVs[columns?.txt_address2.column_validation_schema_name as "vsCheckLength"]
                        (columns?.txt_address2?.column_display_name_1,
                            columns?.txt_address2?.column_not_null)
                } : defaultReturn
            }
            case "ADDRESS3": {
                return columns?.txt_address3?.column_visibility &&
                    columns?.txt_address3?.column_validation_schema_name ? {
                    ...allVs[columns?.txt_address3.column_validation_schema_name as "vsCheckLength"]
                        (columns?.txt_address3?.column_display_name_1,
                            columns?.txt_address3?.column_not_null)
                } : defaultReturn
            }
            case "COUNTRY": {
                return columns?.ddl_country_id?.column_visibility &&
                    columns?.ddl_country_id?.column_validation_schema_name ? {
                    ...allVs[columns?.ddl_country_id.column_validation_schema_name as "vsCheckLength"]
                        (columns?.ddl_country_id?.column_display_name_1,
                            columns?.ddl_country_id?.column_not_null)
                } : defaultReturn
            }
            case "STATE": {
                return columns?.ddl_state_id?.column_visibility &&
                    columns?.ddl_state_id?.column_validation_schema_name ? {
                    ...allVs[columns?.ddl_state_id.column_validation_schema_name as "vsCheckLength"]
                        (columns?.ddl_state_id?.column_display_name_1,
                            columns?.ddl_state_id?.column_not_null)
                } : defaultReturn
            }
            case "DISRICT": {
                return columns?.ddl_district_id?.column_visibility &&
                    columns?.ddl_district_id?.column_validation_schema_name ? {
                    ...allVs[columns?.ddl_district_id.column_validation_schema_name as "vsCheckLength"]
                        (columns?.ddl_district_id?.column_display_name_1,
                            columns?.ddl_district_id?.column_not_null)
                } : defaultReturn
            }
            case "CITY": {
                return columns?.ddl_city_id?.column_visibility &&
                    columns?.ddl_city_id?.column_validation_schema_name ? {
                    ...allVs[columns?.ddl_city_id.column_validation_schema_name as "vsCheckLength"]
                        (columns?.ddl_city_id?.column_display_name_1,
                            columns?.ddl_city_id?.column_not_null)
                } : defaultReturn
            }
            case "PIN_CODE": {
                return columns?.txt_pincode?.column_visibility &&
                    columns?.txt_pincode?.column_validation_schema_name ? {
                    ...allVs[columns?.txt_pincode.column_validation_schema_name as "vsCheckLength"]
                        (columns?.txt_pincode?.column_display_name_1,
                            columns?.txt_pincode?.column_not_null)
                } : defaultReturn
            }
        }

    }, [columns])

    console.log("props.locationData?.sponsor_location_id", sponsorSectionstore.getlocationListByIndex(Number(props.pIndex)))
    React.useEffect(() => {
        // setFocus("txt_location")
        if (props.locationData && props.locationData.reference_id) {
            const storeLocationTab = sponsorSectionstore.getlocationListByIndex(Number(props.pIndex));
            if (storeLocationTab) {
                setValue("ddl_city_id", storeLocationTab.ddl_city_id)
                reset({ ...storeLocationTab })
            }
        }

    }, [props.locationData?.reference_id, props.cIndex, props.locationData?.source, props.last_fetched_on]);

    // React.useEffect(() => {
    //     setFocus("txt_location")
    // })

    const onClickAway = async () => {
        React.startTransition(() => {
            const vValues = getValues();
            sponsorSectionstore.setjson_bms_sponsor_location_list(Number(pIndex), vValues as ISponsorlocList);
        })
    }
    console.log("isLoading", props.isLoading);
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
                        {columns?.txt_location?.column_visibility && (
                            <Grid sm={12} md={4} xs={12}
                                sx={{ order: columns?.txt_location?.column_sequence_no }}>
                                <InputRF
                                    label={columns?.txt_location?.column_display_name_1}
                                    title={columns?.txt_location?.column_tool_tip ?? ''}
                                    name="txt_location"
                                    variant="outlined"
                                    autoComplete='off'
                                    isRequired={columns?.txt_location?.column_not_null}
                                    rules={fieldValidations("LOCATION_NAME")}
                                />
                            </Grid>
                        )}

                        {columns?.txt_address1?.column_visibility && (
                            <Grid sm={12} md={4} xs={12}
                                sx={{ order: columns?.txt_address1?.column_sequence_no }}>
                                <InputRF
                                    // rules={{ ...allVs.vsCheckCommonCaption1("ADD1", true) }}
                                    label={columns?.txt_address1?.column_display_name_1}
                                    title={columns?.txt_address1?.column_tool_tip ?? ''}
                                    name="txt_address1"
                                    variant="outlined"
                                    autoComplete='off'
                                />
                            </Grid>
                        )}

                        {columns?.txt_address2?.column_visibility && (
                            <Grid sm={12} md={4} xs={12}
                                sx={{ order: columns?.txt_address2?.column_sequence_no }}>
                                <InputRF
                                    label={columns?.txt_address2?.column_display_name_1}
                                    title={columns?.txt_address2?.column_tool_tip ?? ''}
                                    name="txt_address2"
                                    variant="outlined"
                                    autoComplete='off'
                                />
                            </Grid>
                        )}

                        {columns?.txt_address3?.column_visibility && (
                            <Grid sm={12} md={4} xs={12}
                                sx={{ order: columns?.txt_address3?.column_sequence_no }}>
                                <InputRF
                                    label={columns?.txt_address3?.column_display_name_1}
                                    title={columns?.txt_address3?.column_tool_tip ?? ''}
                                    name="txt_address3"
                                    variant="outlined"
                                    autoComplete='off'
                                />
                            </Grid>
                        )}

                        {columns?.ddl_country_id?.column_visibility && (
                            <Grid sm={12} md={4} xs={12}
                                sx={{ order: columns?.ddl_country_id?.column_sequence_no }}>
                                <SelectRF
                                    isRequired={columns?.ddl_country_id?.column_not_null}
                                    rules={fieldValidations("COUNTRY")}
                                    label={columns?.ddl_country_id?.column_display_name_1}
                                    title={columns?.ddl_country_id?.column_tool_tip ?? ''}
                                    name="ddl_country_id"
                                    variant="outlined">
                                    {
                                        SponsorCountry?.data?.map((data: { country_id: number, country_name: string }) =>
                                            <Option key={data.country_id} value={data.country_id}>{data.country_name}</Option>
                                        )
                                    }
                                </SelectRF>
                            </Grid>
                        )}

                        {columns?.ddl_state_id?.column_visibility && (
                            <Grid sm={12} md={4} xs={12}
                                sx={{ order: columns?.ddl_state_id?.column_sequence_no }}>
                                <SelectRF
                                    isRequired={columns?.ddl_state_id?.column_not_null}
                                    rules={fieldValidations("STATE")}
                                    label={columns?.ddl_state_id?.column_display_name_1}
                                    title={columns?.ddl_state_id?.column_tool_tip ?? ''}
                                    name="ddl_state_id"
                                    variant="outlined">
                                    {
                                        SponsorState?.data?.map((data: { state_id: number, state_name: string }) =>
                                            <Option key={data.state_id} value={data.state_id}>{data.state_name}</Option>
                                        )
                                    }
                                </SelectRF>

                            </Grid>
                        )}

                        {columns?.ddl_district_id?.column_visibility && (
                            <Grid sm={12} md={3} xs={12}
                                sx={{ order: columns?.ddl_district_id?.column_sequence_no }}>
                                <SelectRF
                                    isRequired={columns?.ddl_district_id?.column_not_null}
                                    rules={fieldValidations("DISRICT")}
                                    label={columns?.ddl_district_id?.column_display_name_1}
                                    title={columns?.ddl_district_id?.column_tool_tip ?? ''}
                                    name="ddl_district_id"
                                    variant="outlined">
                                    {
                                        SponsorDistrict?.data?.map((data: { district_id: number, district_name: string }) =>
                                            <Option key={data.district_id} value={data.district_id}>{data.district_name}</Option>
                                        )
                                    }
                                </SelectRF>

                            </Grid>
                        )}

                        {columns?.ddl_city_id?.column_visibility && (
                            <Grid sm={12} md={3} xs={12}
                                sx={{ order: columns?.ddl_city_id?.column_sequence_no }}>
                                <SelectRF
                                    isRequired={columns?.ddl_city_id?.column_not_null}
                                    rules={fieldValidations("CITY")}
                                    label={columns?.ddl_city_id?.column_display_name_1}
                                    title={columns?.ddl_city_id?.column_tool_tip ?? ''}
                                    name="ddl_city_id"
                                    variant="outlined">
                                    {
                                        SponsorCity?.data?.map((data: { city_id: number, city_name: string }) =>
                                            <Option key={data.city_id} value={data.city_id}>{data.city_name}</Option>
                                        )
                                    }
                                </SelectRF>

                            </Grid>
                        )}

                        {columns?.txt_pincode?.column_visibility && (
                            <Grid sm={12} md={3} xs={12}
                                sx={{ order: columns?.txt_pincode?.column_sequence_no }}>
                                <InputRF
                                    //   isRequired={columns?.txt_email?.column_not_null}
                                    //   rules={fieldValidations("EMAIL")}
                                    label={columns?.txt_pincode?.column_display_name_1}
                                    title={columns?.txt_pincode?.column_tool_tip ?? ''}
                                    name="txt_pincode"
                                    variant="outlined"
                                    autoComplete='off'
                                />
                            </Grid>
                        )}

                        {columns?.swt_address_status?.column_visibility && (
                            <Grid sm={12} md={3} xs={12}
                                sx={{ order: columns?.swt_address_status?.column_sequence_no }}>
                                <Stack direction={'column'} display={'flex'}>
                                    <FormLabelAT >{columns?.swt_address_status?.column_display_name_1}</FormLabelAT>
                                    <SwitchRF sx={{ display: 'flex', alignSelf: 'start' }} size='sm'
                                        name="swt_address_status"
                                        endDecorator={columns?.swt_address_status?.column_display_name_2}
                                        startDecorator={columns?.swt_address_status?.column_display_name_3}
                                    >
                                    </SwitchRF>
                                </Stack>

                            </Grid>
                        )}
                    </Grid>
                </Box>
            </ClickAwayListener>

        </FormProvider>
    )
}
export default React.memo(BMS_sponsor_master_location_tab_address_segment);
BMS_sponsor_master_location_tab_address_segment.displayName = "BMS_sponsor_master_location_tab_address_segment"
