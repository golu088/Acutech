"use client"
import { FormLabelAT } from '@acutech_lib/FormLabelAT'
import InputRF from '@acutech_lib/InputRF'
import SelectRF from '@acutech_lib/SelectRF'
import SwitchRF from '@acutech_lib/SwitchRF'
import { Box, Grid, Option, Stack } from '@mui/joy'
import * as React from 'react'
import * as allVs from "@acutech_utils/validationSchema"
import { IProps, ISponsorMasterDetailsDefault } from './Ibms_sponsor_master_section'
import { FieldErrors, FormProvider, useForm } from 'react-hook-form'
import { useQuery } from '@tanstack/react-query'
import { GetCountriesEP } from '@acutech_WEP_GLOBAL/SYM/sym_countryWEB/sym_countryWEB'
import { GetStatesEP } from '@acutech_WEP_GLOBAL/SYM/sym_statesWEB/sym_statesWEB'
import { GetDistrictsEP } from '@acutech_WEP_GLOBAL/SYM/sym_districtsWEB/sym_districtsWEB'
import { GetCitiesEP } from '@acutech_WEP_GLOBAL/SYM/sym_citiesWEB/sym_citiesWEB'
import { GetAllBanksEP } from '@acutech_WEP_GLOBAL/SYM/sym_banksWEB/sym_banksWEB'
import { toast } from 'react-toastify'
import { ISponsorlocList, useSponsorSection } from './bms_sponsor_master_section_store'
import { containerSpacing2CSS } from '@acutech_appearance/customStyle'
import Loader2 from '../../../../_Layouts/Loader2'
import ClickAwayListener from 'react-click-away-listener'

type AddtionalFieldType = "COUNTRY" | "STATE" | "DISTRICT" | "CITY" | "BANK_NAME" | "BANK_ACCOUNT_NAME" | "BANK_NUMBER" | "BANK_ACCOUNT_NO"
    | "BRANCH_CODE" | "IFSC_CODE" | "MICR_CODE" | "SWIFT_CODE" | "ROUTING_NO" | "UPI_ID" | "BRANCH_ADD1" | "BRANCH_ADD2" | "PIN_CODE"
const defaultValue: ISponsorMasterDetailsDefault = {
    sponsor_bank_id: 0,
    txt_bank_account_name: '',
    txt_bank_account_no: '',
    ddl_bank_name_id: '',
    ddl_branch_name: '',
    txt_bank_number: '',
    txt_branch_code: '',
    txt_ifsc_code: '',
    txt_micr_code: '',
    txt_swift_code: '',
    txt_routing_no: '',
    txt_upi_id: '',
    txt_branch_address1: '',
    txt_branch_address2: '',
    ddl_bankdetails_country_id: null,
    ddl_bankdetails_state_id: null,
    ddl_bankdetails_district_id: null,
    ddl_bankdetails_city_id: null,
    txt_bankdetails_pincode: '',
    swt_bankdetails_status: true,
}
const BMS_sponsor_master_location_tab_bankdetails_segment = (
    {
        ref,
        ...props
    }: IProps & {
        ref: React.RefObject<unknown>;
    }
) => {
    const columns = props?.tab_sponsor_location_bankdetails?.columns;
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

    const { data: BankDetailsCountry } = useQuery({
        queryKey: ['BankDetailsCountryKey'],
        queryFn: async () => {
            return await GetCountriesEP(0, true, 5, 1)
        },
    })
    const countryWatch = watch("ddl_bankdetails_country_id");
    const countryId = countryWatch ? Number(countryWatch) : 0;

    const { data: BankName } = useQuery({
        queryKey: ['BankNameKey', countryId],
        queryFn: async () => {
            return await GetAllBanksEP(countryId, true, 5, 1, '')
        },
    })


    const { data: BankDetailsState } = useQuery({
        queryKey: ['BankDetailsStateKey', countryWatch],
        enabled: countryId > 0,
        queryFn: async () => {
            return await GetStatesEP(countryId, true, 5, 1)
        },
    })


    const stateWatch = watch("ddl_bankdetails_state_id");
    const stateId = stateWatch ? Number(stateWatch) : 0;

    const { data: BankDetailsDistrict } = useQuery({
        queryKey: ['BankDetailsDistrictKey', stateWatch],
        enabled: stateId > 0,
        queryFn: async () => {
            return await GetDistrictsEP(stateId, true, 5, 1)
        },
    })

    const districtWatch = watch("ddl_bankdetails_district_id");
    const districtId = districtWatch ? Number(districtWatch) : 0;

    const { data: BankDetailsCity } = useQuery({
        queryKey: ['BankDetailsCityKey', districtWatch],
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
            case "COUNTRY": {
                return columns?.ddl_bankdetails_country_id?.column_visibility &&
                    columns?.ddl_bankdetails_country_id?.column_validation_schema_name ? {
                    ...allVs[columns?.ddl_bankdetails_country_id.column_validation_schema_name as "vsCheckLength"]
                        (columns?.ddl_bankdetails_country_id?.column_display_name_1,
                            columns?.ddl_bankdetails_country_id?.column_not_null)
                } : defaultReturn
            }
            case "STATE": {
                return columns?.ddl_bankdetails_state_id?.column_visibility &&
                    columns?.ddl_bankdetails_state_id?.column_validation_schema_name ? {
                    ...allVs[columns?.ddl_bankdetails_state_id.column_validation_schema_name as "vsCheckLength"]
                        (columns?.ddl_bankdetails_state_id?.column_display_name_1,
                            columns?.ddl_bankdetails_state_id?.column_not_null)
                } : defaultReturn
            }
            case "DISTRICT": {
                return columns?.ddl_bankdetails_district_id?.column_visibility &&
                    columns?.ddl_bankdetails_district_id?.column_validation_schema_name ? {
                    ...allVs[columns?.ddl_bankdetails_district_id.column_validation_schema_name as "vsCheckLength"]
                        (columns?.ddl_bankdetails_district_id?.column_display_name_1,
                            columns?.ddl_bankdetails_district_id?.column_not_null)
                } : defaultReturn
            }
            case "CITY": {
                return columns?.ddl_bankdetails_city_id?.column_visibility &&
                    columns?.ddl_bankdetails_city_id?.column_validation_schema_name ? {
                    ...allVs[columns?.ddl_bankdetails_city_id.column_validation_schema_name as "vsCheckLength"]
                        (columns?.ddl_bankdetails_city_id?.column_display_name_1,
                            columns?.ddl_bankdetails_city_id?.column_not_null)
                } : defaultReturn
            }
            case "BANK_NAME": {
                return columns?.ddl_bank_name_id?.column_visibility &&
                    columns?.ddl_bank_name_id?.column_validation_schema_name ? {
                    ...allVs[columns?.ddl_bank_name_id.column_validation_schema_name as "vsCheckLength"]
                        (columns?.ddl_bank_name_id?.column_display_name_1,
                            columns?.ddl_bank_name_id?.column_not_null)
                } : defaultReturn
            }
            case "BANK_ACCOUNT_NAME": {
                return columns?.txt_bank_account_name?.column_visibility &&
                    columns?.txt_bank_account_name?.column_validation_schema_name ? {
                    ...allVs[columns?.txt_bank_account_name.column_validation_schema_name as "vsCheckLength"]
                        (columns?.txt_bank_account_name?.column_display_name_1,
                            columns?.txt_bank_account_name?.column_not_null)
                } : defaultReturn
            }
            case "BANK_NUMBER": {
                return columns?.txt_bank_number?.column_visibility &&
                    columns?.txt_bank_number?.column_validation_schema_name ? {
                    ...allVs[columns?.txt_bank_number.column_validation_schema_name as "vsCheckLength"]
                        (columns?.txt_bank_number?.column_display_name_1,
                            columns?.txt_bank_number?.column_not_null)
                } : defaultReturn
            }
            case "BANK_ACCOUNT_NO": {
                return columns?.txt_bank_account_no?.column_visibility &&
                    columns?.txt_bank_account_no?.column_validation_schema_name ? {
                    ...allVs[columns?.txt_bank_account_no.column_validation_schema_name as "vsCheckLength"]
                        (columns?.txt_bank_account_no?.column_display_name_1,
                            columns?.txt_bank_account_no?.column_not_null)
                } : defaultReturn
            }
            case "BRANCH_CODE": {
                return columns?.txt_branch_code?.column_visibility &&
                    columns?.txt_branch_code?.column_validation_schema_name ? {
                    ...allVs[columns?.txt_branch_code.column_validation_schema_name as "vsCheckLength"]
                        (columns?.txt_branch_code?.column_display_name_1,
                            columns?.txt_branch_code?.column_not_null)
                } : defaultReturn
            }
            case "IFSC_CODE": {
                return columns?.txt_ifsc_code?.column_visibility &&
                    columns?.txt_ifsc_code?.column_validation_schema_name ? {
                    ...allVs[columns?.txt_ifsc_code.column_validation_schema_name as "vsCheckLength"]
                        (columns?.txt_ifsc_code?.column_display_name_1,
                            columns?.txt_ifsc_code?.column_not_null)
                } : defaultReturn
            }
            case "MICR_CODE": {
                return columns?.txt_micr_code?.column_visibility &&
                    columns?.txt_micr_code?.column_validation_schema_name ? {
                    ...allVs[columns?.txt_micr_code.column_validation_schema_name as "vsCheckLength"]
                        (columns?.txt_micr_code?.column_display_name_1,
                            columns?.txt_micr_code?.column_not_null)
                } : defaultReturn
            }
            case "SWIFT_CODE": {
                return columns?.txt_swift_code?.column_visibility &&
                    columns?.txt_swift_code?.column_validation_schema_name ? {
                    ...allVs[columns?.txt_swift_code.column_validation_schema_name as "vsCheckLength"]
                        (columns?.txt_swift_code?.column_display_name_1,
                            columns?.txt_swift_code?.column_not_null)
                } : defaultReturn
            }
            case "ROUTING_NO": {
                return columns?.txt_routing_no?.column_visibility &&
                    columns?.txt_routing_no?.column_validation_schema_name ? {
                    ...allVs[columns?.txt_routing_no.column_validation_schema_name as "vsCheckLength"]
                        (columns?.txt_routing_no?.column_display_name_1,
                            columns?.txt_routing_no?.column_not_null)
                } : defaultReturn
            }
            case "UPI_ID": {
                return columns?.txt_upi_id?.column_visibility &&
                    columns?.txt_upi_id?.column_validation_schema_name ? {
                    ...allVs[columns?.txt_upi_id.column_validation_schema_name as "vsCheckLength"]
                        (columns?.txt_upi_id?.column_display_name_1,
                            columns?.txt_upi_id?.column_not_null)
                } : defaultReturn
            }
            case "BRANCH_ADD1": {
                return columns?.txt_branch_address1?.column_visibility &&
                    columns?.txt_branch_address1?.column_validation_schema_name ? {
                    ...allVs[columns?.txt_branch_address1.column_validation_schema_name as "vsCheckLength"]
                        (columns?.txt_branch_address1?.column_display_name_1,
                            columns?.txt_branch_address1?.column_not_null)
                } : defaultReturn
            }
            case "BRANCH_ADD2": {
                return columns?.txt_branch_address2?.column_visibility &&
                    columns?.txt_branch_address2?.column_validation_schema_name ? {
                    ...allVs[columns?.txt_branch_address2.column_validation_schema_name as "vsCheckLength"]
                        (columns?.txt_branch_address2?.column_display_name_1,
                            columns?.txt_branch_address2?.column_not_null)
                } : defaultReturn
            }
            case "PIN_CODE": {
                return columns?.txt_bankdetails_pincode?.column_visibility &&
                    columns?.txt_bankdetails_pincode?.column_validation_schema_name ? {
                    ...allVs[columns?.txt_bankdetails_pincode.column_validation_schema_name as "vsCheckLength"]
                        (columns?.txt_bankdetails_pincode?.column_display_name_1,
                            columns?.txt_bankdetails_pincode?.column_not_null)
                } : defaultReturn
            }
        }


    }, [columns])
    React.useEffect(() => {
        if (props.locationData && props.locationData.reference_id) {
            const storeLocationTab = sponsorSectionstore.getBanklocation(Number(pIndex));
            if (storeLocationTab) {
                setFocus("ddl_bankdetails_country_id")
                reset({ ...storeLocationTab })
            }
        }
    }, [props.locationData?.reference_id, props.cIndex]);
    const storeLocationTab = sponsorSectionstore.getBanklocation(Number(pIndex))
    const onClickAway = async () => {
        React.startTransition(() => {
            console.time("setLocationList");
            const vValues = getValues();
            sponsorSectionstore.setjson_bms_sponsor_location_list(Number(pIndex), vValues as ISponsorlocList);
            console.log("onClickAway_address")
            console.timeEnd("setLocationList");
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
                    <Grid container
                        sx={{ ...containerSpacing2CSS, visibility: Boolean(props.isLoading) ? 'hidden' : 'visible' }}
                    >

                        {columns?.ddl_bankdetails_country_id?.column_visibility && (
                            <Grid sm={12} md={4} xs={12}
                                sx={{ order: columns?.ddl_bankdetails_country_id?.column_sequence_no }}>
                                <SelectRF
                                    isRequired={columns?.ddl_bankdetails_country_id?.column_not_null}
                                    rules={fieldValidations("COUNTRY")}
                                    label={columns?.ddl_bankdetails_country_id?.column_display_name_1}
                                    title={columns?.ddl_bankdetails_country_id?.column_tool_tip ?? ''}
                                    name="ddl_bankdetails_country_id"
                                    variant="outlined">
                                    {
                                        BankDetailsCountry?.data?.map((data: { country_id: number, country_name: string }) =>
                                            <Option key={data.country_id} value={data.country_id}>{data.country_name}</Option>
                                        )
                                    }
                                </SelectRF>

                            </Grid >
                        )}

                        {columns?.ddl_bankdetails_state_id?.column_visibility && (
                            <Grid sm={12} md={4} xs={12}
                                sx={{ order: columns?.ddl_bankdetails_state_id?.column_sequence_no }}>
                                <SelectRF
                                    isRequired={columns?.ddl_bankdetails_state_id?.column_not_null}
                                    rules={fieldValidations("STATE")}
                                    label={columns?.ddl_bankdetails_state_id?.column_display_name_1}
                                    title={columns?.ddl_bankdetails_state_id?.column_tool_tip ?? ''}
                                    name="ddl_bankdetails_state_id"
                                    variant="outlined">
                                    {
                                        BankDetailsState?.data?.map((data: { state_id: number, state_name: string }) =>
                                            <Option key={data.state_id} value={data.state_id}>{data.state_name}</Option>
                                        )
                                    }
                                </SelectRF>

                            </Grid >
                        )}

                        {columns?.ddl_bankdetails_district_id?.column_visibility && (
                            <Grid sm={12} md={4} xs={12}
                                sx={{ order: columns?.ddl_bankdetails_district_id?.column_sequence_no }}>
                                <SelectRF
                                    isRequired={columns?.ddl_bankdetails_district_id?.column_not_null}
                                    rules={fieldValidations("DISTRICT")}
                                    label={columns?.ddl_bankdetails_district_id?.column_display_name_1}
                                    title={columns?.ddl_bankdetails_district_id?.column_tool_tip ?? ''}
                                    name="ddl_bankdetails_district_id"
                                    variant="outlined">
                                    {
                                        BankDetailsDistrict?.data?.map((data: { district_id: number, district_name: string }) =>
                                            <Option key={data.district_id} value={data.district_id}>{data.district_name}</Option>
                                        )
                                    }
                                </SelectRF>

                            </Grid >
                        )}

                        {columns?.ddl_bankdetails_city_id?.column_visibility && (
                            <Grid sm={12} md={4} xs={12}
                                sx={{ order: columns?.ddl_bankdetails_city_id?.column_sequence_no }}>
                                <SelectRF
                                    isRequired={columns?.ddl_bankdetails_city_id?.column_not_null}
                                    rules={fieldValidations("CITY")}
                                    label={columns?.ddl_bankdetails_city_id?.column_display_name_1}
                                    title={columns?.ddl_bankdetails_city_id?.column_tool_tip ?? ''}
                                    name="ddl_bankdetails_city_id"
                                    variant="outlined">
                                    {
                                        BankDetailsCity?.data?.map((data: { city_id: number, city_name: string }) =>
                                            <Option key={data.city_id} value={data.city_id}>{data.city_name}</Option>
                                        )
                                    }
                                </SelectRF>

                            </Grid >
                        )}

                        {columns?.ddl_bank_name_id?.column_visibility && (
                            <Grid sm={12} md={4} xs={12}
                                sx={{ order: columns?.ddl_bank_name_id?.column_sequence_no }}>
                                <SelectRF
                                    isRequired={columns?.ddl_bank_name_id?.column_not_null}
                                    rules={fieldValidations("BANK_NAME")}
                                    label={columns?.ddl_bank_name_id?.column_display_name_1}
                                    title={columns?.ddl_bank_name_id?.column_tool_tip ?? ''}
                                    name="ddl_bank_name_id"
                                    variant="outlined">
                                    {
                                        BankName?.data?.map((data: { bank_id: number, bank_name: string }) =>
                                            <Option key={data.bank_id} value={data.bank_id}>{data.bank_name}</Option>
                                        )
                                    }
                                </SelectRF>

                            </Grid >
                        )}

                        {columns?.txt_bank_account_name?.column_visibility && (
                            <Grid sm={12} md={4} xs={12}
                                sx={{ order: columns?.txt_bank_account_name?.column_sequence_no }}>
                                <InputRF
                                    label={columns?.txt_bank_account_name?.column_display_name_1}
                                    title={columns?.txt_bank_account_name?.column_tool_tip ?? ''}
                                    name="txt_bank_account_name"
                                    variant="outlined"
                                    isRequired={columns?.txt_bank_account_name?.column_not_null}
                                    rules={fieldValidations("BANK_ACCOUNT_NAME")}
                                    autoComplete='off'
                                />
                            </Grid >
                        )}

                        {columns?.txt_bank_number?.column_visibility && (
                            <Grid sm={12} md={4} xs={12}
                                sx={{ order: columns?.txt_bank_number?.column_sequence_no }}>
                                <InputRF
                                    label={columns?.txt_bank_number?.column_display_name_1}
                                    title={columns?.txt_bank_number?.column_tool_tip ?? ''}
                                    name="txt_bank_number"
                                    variant="outlined"
                                    autoComplete='off'
                                />
                            </Grid >
                        )}

                        {columns?.txt_bank_account_no?.column_visibility && (
                            <Grid sm={12} md={4} xs={12}
                                sx={{ order: columns?.txt_bank_account_no?.column_sequence_no }}>
                                <InputRF
                                    label={columns?.txt_bank_account_no?.column_display_name_1}
                                    title={columns?.txt_bank_account_no?.column_tool_tip ?? ''}
                                    name="txt_bank_account_no"
                                    variant="outlined"
                                    autoComplete='off'
                                />
                            </Grid >
                        )}

                        {columns?.txt_branch_code?.column_visibility && (
                            <Grid sm={12} md={4} xs={12}
                                sx={{ order: columns?.txt_branch_code?.column_sequence_no }}>
                                <InputRF
                                    label={columns?.txt_branch_code?.column_display_name_1}
                                    title={columns?.txt_branch_code?.column_tool_tip ?? ''}
                                    name="txt_branch_code"
                                    variant="outlined"
                                    autoComplete='off'
                                />
                            </Grid >
                        )}
                        {columns?.txt_ifsc_code?.column_visibility && (
                            <Grid sm={12} md={4} xs={12}
                                sx={{ order: columns?.txt_ifsc_code?.column_sequence_no }}>
                                <InputRF
                                    label={columns?.txt_ifsc_code?.column_display_name_1}
                                    title={columns?.txt_ifsc_code?.column_tool_tip ?? ''}
                                    name="txt_ifsc_code"
                                    variant="outlined"
                                    autoComplete='off'
                                />
                            </Grid >
                        )}
                        {columns?.txt_micr_code?.column_visibility && (
                            <Grid sm={12} md={4} xs={12}
                                sx={{ order: columns?.txt_micr_code?.column_sequence_no }}>
                                <InputRF
                                    label={columns?.txt_micr_code?.column_display_name_1}
                                    title={columns?.txt_micr_code?.column_tool_tip ?? ''}
                                    name="txt_micr_code"
                                    variant="outlined"
                                    autoComplete='off'
                                />
                            </Grid >
                        )}
                        {columns?.txt_swift_code?.column_visibility && (
                            <Grid sm={12} md={4} xs={12}
                                sx={{ order: columns?.txt_swift_code?.column_sequence_no }}>
                                <InputRF
                                    label={columns?.txt_swift_code?.column_display_name_1}
                                    title={columns?.txt_swift_code?.column_tool_tip ?? ''}
                                    name="txt_swift_code"
                                    variant="outlined"
                                    autoComplete='off'
                                />
                            </Grid >
                        )}
                        {columns?.txt_routing_no?.column_visibility && (
                            <Grid sm={12} md={4} xs={12}
                                sx={{ order: columns?.txt_routing_no?.column_sequence_no }}>
                                <InputRF
                                    label={columns?.txt_routing_no?.column_display_name_1}
                                    title={columns?.txt_routing_no?.column_tool_tip ?? ''}
                                    name="txt_routing_no"
                                    variant="outlined"
                                    autoComplete='off'
                                />
                            </Grid >
                        )}

                        {columns?.txt_upi_id?.column_visibility && (
                            <Grid sm={12} md={4} xs={12}
                                sx={{ order: columns?.txt_upi_id?.column_sequence_no }}>
                                <InputRF
                                    label={columns?.txt_upi_id?.column_display_name_1}
                                    title={columns?.txt_upi_id?.column_tool_tip ?? ''}
                                    name="txt_upi_id"
                                    variant="outlined"
                                    autoComplete='off'
                                />
                            </Grid >
                        )}

                        {columns?.txt_branch_address1?.column_visibility && (
                            <Grid sm={12} md={4} xs={12}
                                sx={{ order: columns?.txt_branch_address1?.column_sequence_no }}>
                                <InputRF
                                    label={columns?.txt_branch_address1?.column_display_name_1}
                                    title={columns?.txt_branch_address1?.column_tool_tip ?? ''}
                                    name="txt_branch_address1"
                                    variant="outlined"
                                    autoComplete='off'
                                />
                            </Grid >
                        )}

                        {columns?.txt_branch_address2?.column_visibility && (
                            <Grid sm={12} md={4} xs={12}
                                sx={{ order: columns?.txt_branch_address2?.column_sequence_no }}>
                                <InputRF
                                    label={columns?.txt_branch_address2?.column_display_name_1}
                                    title={columns?.txt_branch_address2?.column_tool_tip ?? ''}
                                    name="txt_branch_address2"
                                    variant="outlined"
                                    autoComplete='off'
                                />
                            </Grid >
                        )}

                        {columns?.txt_bankdetails_pincode?.column_visibility && (
                            <Grid sm={12} md={4} xs={12}
                                sx={{ order: columns?.txt_bankdetails_pincode?.column_sequence_no }}>
                                <InputRF
                                    label={columns?.txt_bankdetails_pincode?.column_display_name_1}
                                    title={columns?.txt_bankdetails_pincode?.column_tool_tip ?? ''}
                                    name="txt_bankdetails_pincode"
                                    variant="outlined"
                                    autoComplete='off'
                                />
                            </Grid >
                        )}

                        {columns?.swt_bankdetails_status?.column_visibility && (
                            <Grid sm={12} md={4} xs={12}
                                sx={{ order: columns?.swt_bankdetails_status?.column_sequence_no }}>
                                <Stack direction={'column'} display={'flex'}>
                                    <FormLabelAT >{columns?.swt_bankdetails_status?.column_display_name_1}</FormLabelAT>
                                    <SwitchRF sx={{ display: 'flex', alignSelf: 'start' }} size='sm'
                                        name="swt_bankdetails_status"
                                        endDecorator={columns?.swt_bankdetails_status?.column_display_name_2}
                                        startDecorator={columns?.swt_bankdetails_status?.column_display_name_3}
                                    >
                                    </SwitchRF>
                                </Stack>

                            </Grid>
                        )}
                    </Grid>
                </Box>
            </ClickAwayListener>

        </FormProvider >
    )
}
export default React.memo(BMS_sponsor_master_location_tab_bankdetails_segment);
BMS_sponsor_master_location_tab_bankdetails_segment.displayName = "BMS_sponsor_master_location_tab_bankdetails_segment"