'use client'
import * as React from 'react'
import { Stack, Grid, Option, AutocompleteOption, Skeleton, Box } from '@mui/joy'
import TextAreaRF from '@acutech_lib/TextAreaRF'
import { FieldErrors, FormProvider, useForm } from 'react-hook-form'
import InputRF from '@acutech_lib/InputRF'
import { FormLabelAT } from '@acutech_lib/FormLabelAT'
import SwitchRF from '@acutech_lib/SwitchRF'
import AutoCompleteRF from '@acutech_lib/AutoCompleteRF'
import SelectRF from '@acutech_lib/SelectRF'
import { useQuery } from '@tanstack/react-query'
import { GetCountriesEP } from '@acutech_WEP_GLOBAL/SYM/sym_countryWEB/sym_countryWEB'
import { GetStatesEP } from '@acutech_WEP_GLOBAL/SYM/sym_statesWEB/sym_statesWEB'
import { GetDistrictsEP } from '@acutech_WEP_GLOBAL/SYM/sym_districtsWEB/sym_districtsWEB'
import { toast } from 'react-toastify'
import { GetQuickCodesEP } from '@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/sym_quick_codesWEB'
import { GetCitiesEP } from '@acutech_WEP_GLOBAL/SYM/sym_citiesWEB/sym_cities'
import { ISupplierFormColumnDetails, ISupplierFormTabDetails } from './ISupplier_from_section'
import PhoneInputRF, { IPhoneInput } from '@acutech_lib/PhoneInputRF'
import { GetSalutationsEP } from '@acutech_WEP_GLOBAL/SYM/sym_salutatationsWEB/sym_salutatationsWEB'
import { useSupplierSection } from './pus_supplier_form_section_store'
import Loader2 from '../../../../_Layouts/Loader2'
import { containerSpacing2CSS } from '@acutech_appearance/customStyle'
import ClickAwayListener from 'react-click-away-listener'
import * as allVs from '@acutech_utils/validationSchema'
import { IlocationListTab } from './pus_supplier_location_tabs_segment'

type AdditionalFieldType = 'COUNTRY' | 'STATE' | 'DISTRICT' | 'CITY' | 'LOCATION_NAME' |
    'ISPRIMARY' | 'STATUS' | 'ADDRESSLINE1' | 'ADDRESSLINE2' | 'ADDRESSLINE3' | 'ADDRESSLINE4'
    | 'DESCRIPTION' | 'ZIP' | 'REFERENCENO' | 'URL' | 'GST' | 'AUTHORIZEDNAME'
    | 'CONTACTNO' | 'BUSINESSPURPOSE'
interface IProps {
    last_fetched_on: string
    cIndex: number
    handleOnChildTabChange: (event: React.SyntheticEvent | null, newValue: number | string | null) => Promise<{
        isValidated: boolean;
    }>
    locationData: IlocationListTab
    isLoading: boolean
    pIndex: number
    tab_supplier_location_info?: ISupplierFormTabDetails | undefined;
    columns?: ISupplierFormColumnDetails
}
export interface IBussinessPurpose {
    supplier_location_id: number,
    quick_code_value_id: number | null,
    description: string | undefined
    quick_code_set_id: number | null | undefined,
    value: string | undefined,
    supplier_location_business_purpose_id: number
}
interface ISipplierTerm {
    label: string;
    description: string;
    editable: boolean;
}
export interface ISupplierLocationAddessDefault {
    supplier_location_id: number;
    supplier_location_org_assignment_id: number,
    supplier_location_business_purpose_id: number
    ddl_country_id?: number | null;
    ddl_state_id?: number | null | undefined;
    ddl_location_city_id?: number | null | undefined;
    txt_location_zip?: string | undefined;
    txt_address_line_one?: string | undefined;
    txt_address_line_two?: string | undefined;
    txt_address_line_three?: string | undefined;
    txt_address_line_four?: string | undefined;
    ddl_district_id?: number | null | undefined;
    txt_location_reference?: string | undefined;
    txt_location_name?: string | undefined;
    txt_location_url?: string | undefined;
    swt_is_primary?: boolean;
    swt_location_status?: boolean;
    txt_gst?: string | undefined;
    txt_authorized_name?: string | undefined;
    txt_contact_number: IPhoneInput;
    atc_business_purpose?: IBussinessPurpose[];
    txt_location_description?: string | undefined;
    ddl_authorized_name_salutation_id: number | null | undefined
}
const initValues: ISupplierLocationAddessDefault = {
    // reference_id: uuidv4(),
    supplier_location_id: 0,
    supplier_location_org_assignment_id: 0,
    supplier_location_business_purpose_id: 0,
    ddl_country_id: null,
    ddl_state_id: null,
    ddl_district_id: null,
    ddl_location_city_id: null,
    txt_location_zip: '',
    txt_address_line_one: '',
    txt_address_line_two: '',
    txt_address_line_three: '',
    txt_address_line_four: '',
    txt_location_name: '',
    txt_location_reference: '',
    txt_location_url: '',
    swt_is_primary: true,
    swt_location_status: true,
    txt_gst: '',
    txt_authorized_name: '',
    txt_contact_number: {
        "dialingCode": "+91",
        "value": "",
        "type": "PHONE"
    },
    atc_business_purpose: [],
    txt_location_description: '',
    ddl_authorized_name_salutation_id: null
}

const Pus_supplier_location_address_segment = (
    {
        ref,
        ...props
    }: IProps & {
        ref: React.RefObject<unknown>;
    }
) => {

    const supplierSectionStore = useSupplierSection();
    const pIndex = props?.pIndex;
    const columns = props?.columns;
    const formMethods = useForm({
        defaultValues: initValues
    });
    const {
        getValues,
        reset,
        handleSubmit,
        getFieldState,
        watch,
        register,
        setFocus,
        setValue,
        formState: { isValid: fromIsValid },
        trigger
    } = formMethods;

    const { data: businessPurpose } = useQuery({
        queryKey: ['businessPurpose'],
        queryFn: async () => {
            return await GetQuickCodesEP('SUPPLIER_BUSINESS_PURPOSE', true, 5, 1)
        },
    })
    const { data: SupplierCountry } = useQuery({
        queryKey: ['SupplierCountryKey'],
        queryFn: async () => {
            return await GetCountriesEP(0, true, 5, 1)
        },
    })

    const countryWatch = watch("ddl_country_id");
    const countryId = countryWatch ? Number(countryWatch) : 0;

    const { data: SupplierState } = useQuery({
        queryKey: ['countryWatchRQ', countryWatch],
        enabled: countryId > 0,
        queryFn: async () => {
            return await GetStatesEP(countryId, true, 5, 1)
        },
    })
    const locationIdWatch = watch('supplier_location_id')
    const stateWatch = watch("ddl_state_id");
    const stateId = stateWatch ? Number(stateWatch) : 0;

    const { data: SupplierDistrict } = useQuery({
        queryKey: ['stateWatchRQ', stateWatch],
        enabled: stateId > 0,
        queryFn: async () => {
            return await GetDistrictsEP(stateId, true, 5, 1)
        },
    })

    const districtsWatch = watch('ddl_district_id')
    const districtsId = districtsWatch ? Number(districtsWatch) : 0;
    const { data: SupplierCity } = useQuery({
        queryKey: ['cityWatchRQ', districtsWatch],
        enabled: districtsId > 0,
        queryFn: async () => {
            return await GetCitiesEP(districtsId, stateId, true, 5, 1)
        },
    })

    React.useImperativeHandle(
        ref,
        () => ({
            getData: async () => {
                var param = { data: initValues, isValidated: false };
                await handleSubmit(
                    (param1: ISupplierLocationAddessDefault) => {
                        param = {
                            data: param1,
                            isValidated: true
                        }
                    },
                    (param: FieldErrors<ISupplierLocationAddessDefault>) => {
                        const fieldError = Object.keys(param)[0] as unknown as ISupplierLocationAddessDefault;
                        const eProperty = fieldError as unknown as keyof FieldErrors<ISupplierLocationAddessDefault>;
                        toast.error(param[eProperty]?.message);
                    }

                )();
                return param;
            },
            // clearAll: async () => {
            //     reset({ ...initValues })
            // }
        }),
        [props.handleOnChildTabChange]
    );

    const {
        isLoading: isTermDateBasisLoading,
        error: TermDateBasisError,
        data: bussinessDetails,
        isFetching: isTermDateBasisFetching,
    } = useQuery({
        queryKey: ["bussinessDetails"],
        queryFn: async () => {
            return await GetQuickCodesEP("SUPPLIER_BUSINESS_PURPOSE", true, 5, 1);
        },
    });
    const { isLoading: isSalutationLoading, data: SalutationList, } = useQuery({
        queryKey: ['salutation'],
        refetchOnWindowFocus: false,
        queryFn: async () =>
            await GetSalutationsEP('general', true, 5, 1)
    });

    React.useEffect(() => {
        if (props.locationData && props.locationData?.reference_id) {
            const storeLocationTab = supplierSectionStore.getlocationListByIndex(pIndex)
            console.log('storeLocationTab[[', storeLocationTab);
            if (storeLocationTab) {
                setFocus("ddl_country_id")
                reset({
                    supplier_location_id: storeLocationTab?.supplier_location_id,
                    supplier_location_org_assignment_id: storeLocationTab?.supplier_location_org_assignment_id,
                    supplier_location_business_purpose_id: storeLocationTab?.supplier_location_business_purpose_id,
                    ddl_country_id: storeLocationTab?.ddl_country_id,
                    ddl_state_id: storeLocationTab?.ddl_state_id,
                    ddl_district_id: storeLocationTab?.ddl_district_id,
                    ddl_location_city_id: storeLocationTab?.ddl_location_city_id,
                    txt_location_zip: storeLocationTab?.txt_location_zip,
                    txt_address_line_one: storeLocationTab?.txt_address_line_one,
                    txt_address_line_two: storeLocationTab?.txt_address_line_two,
                    txt_address_line_three: storeLocationTab?.txt_address_line_three,
                    txt_address_line_four: storeLocationTab?.txt_address_line_four,
                    txt_location_name: storeLocationTab?.txt_location_name,
                    txt_location_reference: storeLocationTab?.txt_location_reference,
                    txt_location_url: storeLocationTab?.txt_location_url,
                    swt_is_primary: storeLocationTab?.swt_is_primary,
                    swt_location_status: storeLocationTab?.swt_location_status,
                    txt_gst: storeLocationTab?.txt_gst,
                    txt_authorized_name: storeLocationTab?.txt_authorized_name,
                    txt_contact_number: storeLocationTab?.txt_contact_number,
                    atc_business_purpose: storeLocationTab?.atc_business_purpose ? [...storeLocationTab.atc_business_purpose] : [],
                    txt_location_description: storeLocationTab?.txt_location_description,
                    ddl_authorized_name_salutation_id: storeLocationTab?.ddl_authorized_name_salutation_id
                })
            }

        }
    }, [props?.locationData?.reference_id, props.cIndex, props.locationData?.source, props.last_fetched_on]);



    const onClickAway = async () => {

        React.startTransition(() => {
            console.time("setLocationList");
            const vValues = getValues();
            supplierSectionStore.setLocationList(pIndex, 0, vValues);
            console.timeEnd("setLocationList");
        })
    }


    const fieldValidations = React.useCallback((Flag: AdditionalFieldType) => {
        const defaultReturn = undefined;
        switch (Flag) {
            case "COUNTRY": {
                return columns?.ddl_country_id?.column_visibility ? {
                    ...allVs[columns?.ddl_country_id?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.ddl_country_id?.column_display_name_1,
                            columns?.ddl_country_id?.column_not_null)

                } : defaultReturn;
            }
            case 'STATE': {
                return columns?.ddl_state_id?.column_visibility ? {
                    ...allVs[columns?.ddl_state_id?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.ddl_state_id?.column_display_name_1,
                            columns?.ddl_state_id?.column_not_null)
                } : defaultReturn;
            }
            case 'DISTRICT': {
                return columns?.ddl_district_id?.column_visibility ? {
                    ...allVs[columns?.ddl_district_id?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.ddl_district_id?.column_display_name_1,
                            columns?.ddl_district_id?.column_not_null)
                } : defaultReturn;
            }
            case 'CITY': {
                return columns?.ddl_location_city_id?.column_visibility ? {
                    ...allVs[columns?.ddl_location_city_id?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.ddl_location_city_id?.column_display_name_1,
                            columns?.ddl_location_city_id?.column_not_null)

                } : defaultReturn;
            }
            case 'LOCATION_NAME': {
                return columns?.txt_location_name?.column_visibility ? {
                    ...allVs[columns?.txt_location_name?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.txt_location_name?.column_display_name_1,
                            columns?.txt_location_name?.column_not_null)


                } : defaultReturn
            }
            case 'ISPRIMARY': {
                return columns?.swt_is_primary?.column_visibility ? {
                    ...allVs[columns?.swt_is_primary?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.swt_is_primary?.column_display_name_1,
                            columns?.swt_is_primary?.column_not_null)


                } : defaultReturn
            }
            case 'STATUS': {
                return columns?.swt_status?.column_visibility ? {
                    ...allVs[columns?.swt_status?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.swt_status?.column_display_name_1,
                            columns?.swt_status?.column_not_null)


                } : defaultReturn
            }
            case 'ADDRESSLINE1': {
                return columns?.txt_address_line_one?.column_visibility ? {
                    ...allVs[columns?.txt_address_line_one?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.txt_address_line_one?.column_display_name_1,
                            columns?.txt_address_line_one?.column_not_null)
                } : defaultReturn
            }
            case 'ADDRESSLINE2': {
                return columns?.txt_address_line_two?.column_visibility ? {
                    ...allVs[columns?.txt_address_line_two?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.txt_address_line_two?.column_display_name_1,
                            columns?.txt_address_line_two?.column_not_null)
                } : defaultReturn
            }
            case 'ADDRESSLINE3': {
                return columns?.txt_address_line_three?.column_visibility ? {
                    ...allVs[columns?.txt_address_line_three?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.txt_address_line_three?.column_display_name_1,
                            columns?.txt_address_line_three?.column_not_null)
                } : defaultReturn
            }
            case 'ADDRESSLINE4': {
                return columns?.txt_address_line_four?.column_visibility ? {
                    ...allVs[columns?.txt_address_line_four?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.txt_address_line_four?.column_display_name_1,
                            columns?.txt_address_line_four?.column_not_null)
                } : defaultReturn
            }
            case 'DESCRIPTION': {
                return columns?.txt_description?.column_visibility ? {
                    ...allVs[columns?.txt_description?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.txt_description?.column_display_name_1,
                            columns?.txt_description?.column_not_null)
                } : defaultReturn
            }
            case 'ZIP': {
                return columns?.txt_location_zip?.column_visibility ? {
                    ...allVs[columns?.txt_location_zip?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.txt_location_zip?.column_display_name_1,
                            columns?.txt_location_zip?.column_not_null)
                } : defaultReturn
            }
            case 'REFERENCENO': {
                return columns?.txt_location_reference?.column_visibility ? {
                    ...allVs[columns?.txt_location_reference?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.txt_location_reference?.column_display_name_1,
                            columns?.txt_location_reference?.column_not_null)
                } : defaultReturn
            }
            case 'URL': {
                return columns?.txt_url?.column_visibility ? {
                    ...allVs[columns?.txt_url?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.txt_url?.column_display_name_1,
                            columns?.txt_url?.column_not_null)
                } : defaultReturn
            }
            case 'GST': {
                return columns?.txt_gst?.column_visibility ? {
                    ...allVs[columns?.txt_gst?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.txt_gst?.column_display_name_1,
                            columns?.txt_gst?.column_not_null)
                } : defaultReturn
            }
            case 'AUTHORIZEDNAME': {
                return columns?.txt_authorized_name?.column_visibility ? {
                    ...allVs[columns?.txt_authorized_name?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.txt_authorized_name?.column_display_name_1,
                            columns?.txt_authorized_name?.column_not_null)
                } : defaultReturn
            }
            case 'CONTACTNO': {
                return columns?.txt_contact_number?.column_visibility ? {
                    ...allVs[columns?.txt_contact_number?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.txt_contact_number?.column_display_name_1,
                            columns?.txt_contact_number?.column_not_null)
                } : defaultReturn
            }
            case 'BUSINESSPURPOSE': {
                return columns?.atc_business_purpose?.column_visibility ? {
                    ...allVs[columns?.atc_business_purpose?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.atc_business_purpose?.column_display_name_1,
                            columns?.atc_business_purpose?.column_not_null)
                } : defaultReturn
            }
        }
    }, [columns])

    return (
        <FormProvider {...formMethods}>
            <ClickAwayListener onClickAway={onClickAway}>
                <Box>

                    <Loader2 sx={{ display: Boolean(props.isLoading) ? 'flex' : 'none' }} msg={`Loading ${props.locationData?.txt_location_name}'s data ..`}></Loader2>

                    <Grid container sx={{ ...containerSpacing2CSS, visibility: Boolean(props.isLoading) ? 'hidden' : 'visible' }}>
                        {columns?.ddl_country_id?.column_visibility && (
                            <Grid md={3} xs={12} sm={3}
                                sx={{ order: columns?.ddl_country_id?.column_sequence_no }} >

                                <SelectRF name="ddl_country_id" type='string' label={columns?.ddl_country_id?.column_display_name_1}
                                    rules={fieldValidations('COUNTRY')}
                                    isRequired={columns?.ddl_country_id?.column_not_null}
                                    title={columns?.ddl_country_id?.column_tool_tip ?? ''}
                                >
                                    {
                                        SupplierCountry?.data?.map((data: { country_id: number, country_name: string }) =>
                                            <Option key={data.country_id} value={data.country_id ?? ""}>{data.country_name}</Option>
                                        )
                                    }
                                </SelectRF>

                            </Grid>
                        )
                        }
                        {columns?.ddl_state_id?.column_visibility && (
                            <Grid md={3} xs={12} sm={3}
                                sx={{ order: columns?.ddl_state_id?.column_sequence_no }}
                            >
                                <SelectRF name="ddl_state_id" type='string' label={columns?.ddl_state_id?.column_display_name_1}
                                    // isRequired={columns?.ddl_state_id?.column_not_null}
                                    // rules={fieldValidations('STATE')}
                                    title={columns?.ddl_state_id?.column_tool_tip ?? ''}
                                >
                                    {
                                        SupplierState?.data?.map((data: { state_id: number, state_name: string }) =>
                                            <Option key={data.state_id} value={data.state_id}>{data.state_name}</Option>
                                        )
                                    }
                                </SelectRF>
                            </Grid>
                        )}
                        {
                            columns?.ddl_district_id?.column_visibility && (
                                <Grid md={3} xs={12} sm={3}
                                    sx={{ order: columns?.ddl_district_id?.column_sequence_no }}
                                >
                                    <SelectRF name="ddl_district_id" type='string' label='District'
                                        // rules={fieldValidations('DISTRICT')}
                                        // isRequired={columns?.ddl_district_id?.column_not_null}
                                        title={columns?.ddl_district_id?.column_tool_tip ?? ''}
                                    >
                                        {
                                            SupplierDistrict?.data?.map((data: { district_id: number, district_name: string }) =>
                                                <Option key={data.district_id} value={data.district_id}>{data.district_name}</Option>
                                            )
                                        }
                                    </SelectRF>
                                </Grid>
                            )
                        }
                        {
                            columns?.ddl_location_city_id?.column_visibility && (
                                <Grid md={3} xs={12} sm={3}
                                    sx={{ order: columns?.ddl_location_city_id?.column_sequence_no }}>
                                    <SelectRF label={columns?.ddl_location_city_id?.column_display_name_1}
                                        // rules={fieldValidations('CITY')}
                                        // isRequired={columns?.ddl_location_city_id?.column_not_null}
                                        autoComplete="off"
                                        name='ddl_location_city_id'
                                    >

                                        {
                                            SupplierCity?.data?.map((data: { city_id: number, city_name: string }) =>
                                                <Option key={data.city_id} value={data.city_id}>{data.city_name}</Option>
                                            )
                                        }
                                    </SelectRF>
                                </Grid>
                            )
                        }
                        {
                            columns?.txt_location_name?.column_visibility && (
                                <Skeleton loading={false}>
                                    <Grid md={4} xs={12} sm={4}
                                        sx={{ order: columns?.txt_location_name?.column_sequence_no }}
                                    >
                                        <InputRF label={columns?.txt_location_name?.column_display_name_1} name='txt_location_name'
                                            rules={fieldValidations('LOCATION_NAME')}
                                            isRequired={columns?.txt_location_name?.column_not_null}
                                            autoComplete="off"
                                            title={columns?.txt_location_name?.column_tool_tip ?? ''}></InputRF>
                                    </Grid>
                                </Skeleton>
                            )
                        }
                        {
                            columns?.swt_is_primary?.column_visibility && (
                                <Grid sm={3.2} xs={12} md={3.2}
                                    sx={{ order: columns?.swt_is_primary?.column_sequence_no }}>
                                    <Stack
                                        direction={"column"}
                                        sx={{
                                            display: "flex",
                                        }}
                                    >
                                        <FormLabelAT>{columns?.swt_is_primary?.column_display_name_1}</FormLabelAT>
                                        <SwitchRF
                                            // rules={fieldValidations('ISPRIMARY')}
                                            // isRequired={columns?.swt_is_primary?.column_not_null}
                                            sx={{ display: "flex", alignSelf: "start" }}
                                            size="sm"
                                            name="swt_is_primary"
                                            startDecorator={columns?.swt_is_primary?.column_display_name_3}
                                            endDecorator={columns?.swt_is_primary?.column_display_name_2}
                                        />
                                    </Stack>
                                </Grid>
                            )
                        }
                        {
                            columns?.swt_location_status?.column_visibility && (
                                <Grid sm={3} xs={12} md={3}
                                    sx={{ order: columns?.swt_location_status?.column_sequence_no }} >
                                    <Stack
                                        direction={"column"}
                                        sx={{
                                            display: "flex",
                                        }}
                                    >
                                        <FormLabelAT>{columns?.swt_location_status?.column_display_name_1}</FormLabelAT>
                                        <SwitchRF
                                            sx={{ display: "flex", alignSelf: "start" }}
                                            size="sm"
                                            name="swt_location_status"
                                            startDecorator={columns?.swt_location_status?.column_display_name_3}
                                            endDecorator={columns?.swt_location_status?.column_display_name_2}
                                        />
                                    </Stack>
                                </Grid>
                            )
                        }

                        {
                            columns?.txt_address_line_one?.column_visibility && (
                                <Grid md={6} xs={12} sm={6}
                                    sx={{ order: columns?.txt_address_line_one?.column_sequence_no }}
                                >
                                    <InputRF
                                        // rules={{ ...vsCheckFirstName("ADD1", true) }}
                                        // rules={fieldValidations('ADDRESSLINE1')}
                                        // isRequired={columns?.txt_address_line_one?.column_not_null}
                                        label={columns?.txt_address_line_one?.column_display_name_1} name='txt_address_line_one'
                                        autoComplete="off"
                                        title={columns?.txt_address_line_one?.column_tool_tip ?? ''}></InputRF>
                                </Grid>
                            )
                        }
                        {
                            columns?.txt_address_line_two?.column_visibility && (
                                <Grid md={6} xs={12} sm={6}
                                    sx={{ order: columns?.txt_address_line_two?.column_sequence_no }}
                                >
                                    <InputRF label={columns?.txt_address_line_two?.column_display_name_1} name='txt_address_line_two'
                                        autoComplete="off"
                                        title={columns?.txt_address_line_two?.column_tool_tip ?? ''}></InputRF>
                                </Grid>
                            )
                        }
                        {
                            columns?.txt_address_line_three?.column_visibility && (
                                <Grid md={6} xs={12} sm={6}
                                    sx={{ order: columns?.txt_address_line_three?.column_sequence_no }}
                                >
                                    <InputRF label={columns?.txt_address_line_three?.column_display_name_1} name='txt_address_line_three'
                                        autoComplete="off"
                                        title={columns?.txt_address_line_three?.column_tool_tip ?? ''}></InputRF>
                                </Grid>
                            )
                        }
                        {
                            columns?.txt_address_line_four?.column_visibility && (
                                <Grid md={6} xs={12} sm={6}
                                    sx={{ order: columns?.txt_address_line_four?.column_sequence_no }}
                                >
                                    <InputRF label={columns?.txt_address_line_four?.column_display_name_1} name='txt_address_line_four'
                                        autoComplete="off"
                                        title={columns?.txt_address_line_four?.column_tool_tip ?? ''}></InputRF>
                                </Grid>
                            )
                        }
                        {
                            columns?.txt_location_description?.column_visibility && (
                                <Grid md={12} xs={12} sm={12}
                                    sx={{ order: columns?.txt_location_description?.column_sequence_no }}
                                >
                                    <TextAreaRF label={columns?.txt_location_description?.column_display_name_1} name='txt_location_description'
                                        title={columns?.txt_location_description?.column_tool_tip ?? ''}></TextAreaRF>
                                </Grid>
                            )
                        }
                        {
                            columns?.txt_location_zip?.column_visibility && (
                                <Grid md={2.5} xs={12} sm={2.5}
                                    sx={{ order: columns?.txt_location_zip?.column_sequence_no }}
                                >
                                    <InputRF label={columns?.txt_location_zip?.column_display_name_1}
                                        autoComplete="off"
                                        name='txt_location_zip'></InputRF>
                                </Grid>
                            )
                        }

                        {
                            columns?.txt_location_reference?.column_visibility && (
                                <Grid md={3.5} xs={12} sm={3.5}
                                    sx={{ order: columns?.txt_location_reference?.column_sequence_no }}
                                >
                                    <InputRF label={columns?.txt_location_reference?.column_display_name_1} name='txt_location_reference'
                                        autoComplete="off"
                                        title={columns?.txt_location_reference?.column_tool_tip ?? ''}></InputRF>
                                </Grid>
                            )
                        }
                        {
                            columns?.txt_location_url?.column_visibility && (
                                <Grid md={3} xs={12} sm={3}
                                    sx={{ order: columns?.txt_location_url?.column_sequence_no }}
                                >
                                    <InputRF label={columns?.txt_location_url?.column_display_name_1} name='txt_location_url'
                                        autoComplete="off"
                                        title={columns?.txt_location_url?.column_tool_tip ?? ''}></InputRF>
                                </Grid>
                            )
                        }

                        {
                            columns?.txt_gst?.column_visibility && (
                                <Grid md={3} xs={12} sm={3}
                                    sx={{ order: columns?.txt_gst?.column_sequence_no }}
                                >
                                    <InputRF label={columns?.txt_gst?.column_display_name_1} name='txt_gst'
                                        autoComplete="off"
                                        title={columns?.txt_gst?.column_tool_tip ?? ''}></InputRF>
                                </Grid>
                            )
                        }
                        {
                            columns?.txt_authorized_name?.column_visibility && (
                                <Grid md={3} xs={12} sm={3}
                                    sx={{ order: columns?.txt_authorized_name?.column_sequence_no }}
                                >
                                    <InputRF label={columns?.txt_authorized_name?.column_display_name_1} name='txt_authorized_name'
                                        autoComplete="off"
                                        sx={{ paddingLeft: "unset", "...MuiSelect-sizeSm joy-1fqu2yk-JoySelect-root": { Style: "border: unset" } }}
                                        title={columns?.txt_authorized_name?.column_tool_tip ?? ''}
                                        startDecorator={
                                            <SelectRF label={''} name="ddl_authorized_name_salutation_id"
                                            // rules={{ ...vsCheckSelect("Salutation") }}
                                            >
                                                {!isSalutationLoading ? SalutationList?.data?.map((data: { salutation_id: number, salutation_value: string }) =>
                                                    <Option key={data.salutation_id} value={data.salutation_id}>{data.salutation_value}</Option>
                                                ) : null}

                                            </SelectRF>}></InputRF>
                                </Grid>
                            )
                        }
                        {columns?.txt_contact_number?.column_visibility && (
                            <Grid md={5} xs={12} sm={5}
                                sx={{ order: columns?.txt_contact_number?.column_sequence_no }}
                            >
                                <PhoneInputRF label={columns?.txt_contact_number?.column_display_name_1} name='txt_contact_number'
                                    autoComplete="off"
                                    title={columns?.txt_contact_number?.column_tool_tip ?? ''}
                                // phoneTypeDefaultValue='PHONE'
                                ></PhoneInputRF>
                            </Grid>
                        )}
                        {
                            columns?.atc_business_purpose?.column_visibility && (
                                <Grid md={4} xs={12} sm={4}
                                    sx={{ order: columns?.atc_business_purpose?.column_sequence_no }}
                                >
                                    <AutoCompleteRF<IBussinessPurpose>
                                        filterSelectedOptions={true}
                                        multiple
                                        autoComplete="off"
                                        name="atc_business_purpose"
                                        label={columns?.atc_business_purpose?.column_display_name_1}
                                        apiFn={() => {
                                            // return `${ApiBaseAddress}${vGlobalAPIPath}/v1/SYM/sym_quick_codes/GetQuickCodes?quick_code_set_name=SUPPLIER_BUSINESS_PURPOSE&status=true`;
                                        }}
                                        optionList={businessPurpose?.data ? businessPurpose?.data : []}
                                        getOptionLabel={(option: IBussinessPurpose) =>
                                            `${option?.value}`
                                        }
                                        isOptionEqualToValue={(
                                            option: IBussinessPurpose,
                                            value: IBussinessPurpose
                                        ) => option?.value === value?.value}
                                        renderOption={(propss: Omit<React.HTMLAttributes<HTMLLIElement>, 'color'>, option: IBussinessPurpose) => (
                                            <AutocompleteOption {...propss} key={option?.quick_code_value_id}>
                                                {option.value}
                                            </AutocompleteOption>
                                        )}
                                        defaultValue={null}
                                    ></AutoCompleteRF>
                                </Grid>
                            )
                        }

                    </Grid >
                </Box>

            </ClickAwayListener>
        </FormProvider>
    )
}

export default React.memo(Pus_supplier_location_address_segment);
Pus_supplier_location_address_segment.displayName = 'Pus_supplier_location_address_segment';
