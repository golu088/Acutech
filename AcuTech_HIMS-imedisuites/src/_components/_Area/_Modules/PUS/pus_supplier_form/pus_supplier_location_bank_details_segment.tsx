
'use client'
import * as React from 'react'
import { Stack, Grid, Option, Box } from '@mui/joy'
import { FieldErrors, FormProvider, useForm } from 'react-hook-form'
import InputRF from '@acutech_lib/InputRF'
import { FormLabelAT } from '@acutech_lib/FormLabelAT'
import SwitchRF from '@acutech_lib/SwitchRF'
import SelectRF from '@acutech_lib/SelectRF'
import { useQuery } from '@tanstack/react-query'
import { GetCountriesEP } from '@acutech_WEP_GLOBAL/SYM/sym_countryWEB/sym_countryWEB'
import { GetStatesEP } from '@acutech_WEP_GLOBAL/SYM/sym_statesWEB/sym_statesWEB'
import { GetDistrictsEP } from '@acutech_WEP_GLOBAL/SYM/sym_districtsWEB/sym_districtsWEB'
import { toast } from 'react-toastify'
import { GetCitiesEP } from '@acutech_WEP_GLOBAL/SYM/sym_citiesWEB/sym_cities'
import { GetAllBanksEP } from '@acutech_WEP_GLOBAL/SYM/sym_banksWEB/sym_banks'
import { useSupplierSection } from './pus_supplier_form_section_store'
import Loader2 from '../../../../_Layouts/Loader2'
import { containerSpacing2CSS } from '@acutech_appearance/customStyle'
import * as allVs from '@acutech_utils/validationSchema'
import ClickAwayListener from 'react-click-away-listener'
import { ISupplierFormColumnDetails } from './ISupplier_from_section'
import { IlocationListTab } from './pus_supplier_location_tabs_segment'
type AdditionalFieldType = 'COUNTRY' | 'STATE' | 'DISTRICT' | 'CITY' | 'BANK_ACCOUNT_NAME' |
    'BANK_ACCOUNT_NO' | 'BANK_NAME' | 'BANK_NUMBER' | 'UPI_ID' | 'IFSCCODE' | 'MICRCODE'
    | 'DESCRIPTION' | 'ZIP' | 'REFERENCENO' | 'URL' | 'GST' | 'AUTHORIZEDNAME'
    | 'BANK_ADDRESS_LINE1' | 'BANK_ADDRESS_LINE2' | 'BRANCH_NAME' | 'BRANCH_CODE' | 'ROUTING_NO'
    | 'ZIP' | 'STATUS' | 'SWIFTCODE'
interface IProps {
    cIndex: number
    handleOnChildTabChange: (event: React.SyntheticEvent | null, newValue: number | string | null) => Promise<{
        isValidated: boolean;
    }>
    locationData: IlocationListTab;
    isLoading?: boolean;
    pIndex: number;
    columns?: ISupplierFormColumnDetails;
}
interface ISipplierTerm {
    label: string;
    description: string;
    editable: boolean;
}
export interface ISupplierLocationBankDefault {
    ddl_bank_details_country_id?: number | null | undefined;
    ddl_bank_details_state_id?: number | null | undefined;
    ddl_bank_details_district_id?: number | null | undefined;
    ddl_bank_details_city_id?: number | null | undefined;
    supplier_bank_id?: number | null
    txt_bank_account_name?: string | undefined;
    txt_bank_account_number?: number | null | undefined;
    ddl_bank_id?: number | null | undefined;
    txt_bank_name?: string | undefined;
    txt_bank_number?: number | null | undefined;
    txt_upi_id?: number | null | undefined;
    txt_ifsc_code?: string | undefined;
    txt_bank_address_line1?: string | undefined;
    txt_bank_address_line2?: string | undefined;
    txt_branch_name?: string | undefined;
    txt_branch_code?: string | undefined;
    txt_routing_number?: number | null | undefined;
    txt_bank_details_zip?: string | undefined;
    swt_bank_details_status?: boolean;
    txt_micr_code?: string | undefined;
    txt_swift_code?: string | undefined;
}
const initValues: ISupplierLocationBankDefault = {
    supplier_bank_id: 0,
    ddl_bank_details_country_id: null,
    ddl_bank_details_state_id: null,
    ddl_bank_details_district_id: null,
    ddl_bank_details_city_id: null,
    txt_bank_account_name: '',
    txt_bank_account_number: null,
    ddl_bank_id: null,
    txt_bank_name: '',
    txt_bank_number: null,
    txt_upi_id: null,
    txt_ifsc_code: '',
    txt_bank_address_line1: '',
    txt_bank_address_line2: '',
    txt_branch_name: '',
    txt_branch_code: '',
    txt_routing_number: null,
    txt_bank_details_zip: '',
    swt_bank_details_status: true,
    txt_micr_code: '',
    txt_swift_code: ''
}

const Pus_supplier_location_bank_details_segment = (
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
        setValue,
        setFocus,
        formState: { isValid: fromIsValid },
    } = formMethods;

    const { data: SupplierCountry } = useQuery({
        queryKey: ['SupplierCountryKey'],
        queryFn: async () => {
            return await GetCountriesEP(0, true, 5, 1)
        },
    })

    const bankCountryWatch = watch("ddl_bank_details_country_id");
    const bankCountryId = bankCountryWatch ? Number(bankCountryWatch) : 0;

    const { data: SupplierBankState } = useQuery({
        queryKey: ['bankCountryWatchRQ', bankCountryWatch],
        enabled: bankCountryId > 0,
        queryFn: async () => {
            return await GetStatesEP(bankCountryId, true, 5, 1)
        },
    })
    const { data: GetAllBanks } = useQuery({
        queryKey: ['Allbank', bankCountryId],
        queryFn: async () => {
            return await GetAllBanksEP(bankCountryId, true)
        },
    })

    const bankStateWatch = watch("ddl_bank_details_state_id");
    const bankStateId = bankStateWatch ? Number(bankStateWatch) : 0;

    const { data: SupplierBankDistrict } = useQuery({
        queryKey: ['bankStateWatchRQ', bankStateWatch],
        enabled: bankStateId > 0,
        queryFn: async () => {
            return await GetDistrictsEP(bankStateId, true, 5, 1)
        },
    })
    const bankDistrictsWatch = watch('ddl_bank_details_district_id')
    const bankDistrictsId = bankDistrictsWatch ? Number(bankDistrictsWatch) : 0;
    const { data: bankSupplierCity } = useQuery({
        queryKey: ['cityWatchRQ', bankDistrictsWatch],
        enabled: bankDistrictsId > 0,
        queryFn: async () => {
            return await GetCitiesEP(bankDistrictsId, bankStateId, true, 5, 1)
        },
    })

    React.useImperativeHandle(
        ref,
        () => ({
            getData: async () => {
                var param = { data: initValues, isValidated: false };
                await handleSubmit(
                    (param1: ISupplierLocationBankDefault) => {
                        param = {
                            data: param1,
                            isValidated: true
                        }
                    },
                    (param: FieldErrors<ISupplierLocationBankDefault>) => {
                        const fieldError = Object.keys(param)[0] as unknown as ISupplierLocationBankDefault;
                        const eProperty = fieldError as unknown as keyof FieldErrors<ISupplierLocationBankDefault>;
                        toast.error(param[eProperty]?.message);
                    }
                )();
                return param;
            },
            clearAll: async () => {
                reset({ ...initValues })
            }
        }),
        [props.handleOnChildTabChange]
    );

    const fieldValidations = React.useCallback((Flag: AdditionalFieldType) => {
        const defaultReturn = undefined;
        switch (Flag) {
            case "COUNTRY": {
                return columns?.ddl_bank_details_country_id?.column_visibility ? {
                    ...allVs[columns?.ddl_bank_details_country_id?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.ddl_bank_details_country_id?.column_display_name_1,
                            columns?.ddl_bank_details_country_id?.column_not_null)
                } : defaultReturn;
            }
            case 'STATE': {
                return columns?.ddl_bank_details_state_id?.column_visibility ? {
                    ...allVs[columns?.ddl_bank_details_state_id?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.ddl_bank_details_state_id?.column_display_name_1,
                            columns?.ddl_bank_details_state_id?.column_not_null)
                } : defaultReturn;
            }
            case 'DISTRICT': {
                return columns?.ddl_bank_details_district_id?.column_visibility ? {
                    ...allVs[columns?.ddl_bank_details_district_id?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.ddl_bank_details_district_id?.column_display_name_1,
                            columns?.ddl_bank_details_district_id?.column_not_null)
                } : defaultReturn;
            }
            case 'CITY': {
                return columns?.ddl_bank_details_city_id?.column_visibility ? {
                    ...allVs[columns?.ddl_bank_details_city_id?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.ddl_bank_details_city_id?.column_display_name_1,
                            columns?.ddl_bank_details_city_id?.column_not_null)
                } : defaultReturn;
            }
            case 'BANK_ACCOUNT_NAME': {
                return columns?.txt_bank_account_name?.column_visibility ? {
                    ...allVs[columns?.txt_bank_account_name?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.txt_bank_account_name?.column_display_name_1,
                            columns?.txt_bank_account_name?.column_not_null)
                } : defaultReturn
            }
            case 'BANK_ACCOUNT_NO': {
                return columns?.txt_bank_account_number?.column_visibility ? {
                    ...allVs[columns?.txt_bank_account_number?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.txt_bank_account_number?.column_display_name_1,
                            columns?.txt_bank_account_number?.column_not_null)
                } : defaultReturn
            }
            case 'BANK_NAME': {
                return columns?.ddl_bank_id?.column_visibility ? {
                    ...allVs[columns?.ddl_bank_id?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.ddl_bank_id?.column_display_name_1,
                            columns?.ddl_bank_id?.column_not_null)
                } : defaultReturn
            }
            case 'BANK_NUMBER': {
                return columns?.txt_bank_number?.column_visibility ? {
                    ...allVs[columns?.txt_bank_number?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.txt_bank_number?.column_display_name_1,
                            columns?.txt_bank_number?.column_not_null)
                } : defaultReturn
            }
            case 'UPI_ID': {
                return columns?.txt_upi_id?.column_visibility ? {
                    ...allVs[columns?.txt_upi_id?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.txt_upi_id?.column_display_name_1,
                            columns?.txt_upi_id?.column_not_null)
                } : defaultReturn
            }
            case 'IFSCCODE': {
                return columns?.txt_ifsc_code?.column_visibility ? {
                    ...allVs[columns?.txt_ifsc_code?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.txt_ifsc_code?.column_display_name_1,
                            columns?.txt_ifsc_code?.column_not_null)
                } : defaultReturn
            }
            case 'MICRCODE': {
                return columns?.txt_micr_code?.column_visibility ? {
                    ...allVs[columns?.txt_micr_code?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.txt_micr_code?.column_display_name_1,
                            columns?.txt_micr_code?.column_not_null)
                } : defaultReturn
            }
            case 'BANK_ADDRESS_LINE1': {
                return columns?.txt_bank_address_line1?.column_visibility ? {
                    ...allVs[columns?.txt_bank_address_line1?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.txt_bank_address_line1?.column_display_name_1,
                            columns?.txt_bank_address_line1?.column_not_null)
                } : defaultReturn
            }
            case 'BANK_ADDRESS_LINE2': {
                return columns?.txt_bank_address_line2?.column_visibility ? {
                    ...allVs[columns?.txt_bank_address_line2?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.txt_bank_address_line2?.column_display_name_1,
                            columns?.txt_bank_address_line2?.column_not_null)
                } : defaultReturn
            }
            case 'BRANCH_NAME': {
                return columns?.txt_branch_name?.column_visibility ? {
                    ...allVs[columns?.txt_branch_name?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.txt_branch_name?.column_display_name_1,
                            columns?.txt_branch_name?.column_not_null)
                } : defaultReturn
            }
            case 'BRANCH_CODE': {
                return columns?.txt_branch_code?.column_visibility ? {
                    ...allVs[columns?.txt_branch_code?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.txt_branch_code?.column_display_name_1,
                            columns?.txt_branch_code?.column_not_null)
                } : defaultReturn
            }
            case 'ROUTING_NO': {
                return columns?.txt_routing_number?.column_visibility ? {
                    ...allVs[columns?.txt_routing_number?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.txt_routing_number?.column_display_name_1,
                            columns?.txt_routing_number?.column_not_null)
                } : defaultReturn
            }
            case 'ZIP': {
                return columns?.txt_bank_details_zip?.column_visibility ? {
                    ...allVs[columns?.txt_bank_details_zip?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.txt_bank_details_zip?.column_display_name_1,
                            columns?.txt_bank_details_zip?.column_not_null)
                } : defaultReturn
            }
            case 'SWIFTCODE': {
                return columns?.txt_swift_code?.column_visibility ? {
                    ...allVs[columns?.txt_swift_code?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.txt_swift_code?.column_display_name_1,
                            columns?.txt_swift_code?.column_not_null)
                } : defaultReturn
            }
        }
    }, [columns])

    React.useEffect(() => {
        if (props.locationData && props.locationData?.reference_id) {
            const storeLocationTab = supplierSectionStore.getBankByIndex(pIndex)
            if (storeLocationTab) {
                setFocus("ddl_bank_details_country_id")
                reset({ ...storeLocationTab })
            }
        }


    }, [props.locationData?.reference_id, props.cIndex]);


    const onClickAway = async () => {
        React.startTransition(() => {
            console.time("setLocationList");
            const vValues = getValues();
            supplierSectionStore.setLocationList(pIndex, 0, vValues);
            console.log("onClickAway_address")
            console.timeEnd("setLocationList");
        })

    }
    console.log("locationData", props.locationData)
    return (
        <FormProvider {...formMethods}>
            <ClickAwayListener onClickAway={onClickAway}>
                <Box>
                    <Loader2 sx={{ display: Boolean(props.isLoading) ? 'flex' : 'none' }} msg={`Loading ${props.locationData?.txt_location_name}'s data ..`}></Loader2>
                    <Grid container sx={{ ...containerSpacing2CSS, visibility: Boolean(props.isLoading) ? 'hidden' : 'visible' }}>
                        {columns?.ddl_bank_details_country_id?.column_visibility && (
                            <Grid md={3} xs={12} sm={3}
                                sx={{ order: columns?.ddl_bank_details_country_id?.column_sequence_no }}>
                                <SelectRF name="ddl_bank_details_country_id"
                                    label={columns?.ddl_bank_details_country_id?.column_display_name_1}>
                                    {
                                        SupplierCountry?.data?.map((data: { country_id: number, country_name: string }) =>
                                            <Option key={data.country_id} value={data.country_id ?? ""}>{data.country_name}</Option>
                                        )
                                    }
                                </SelectRF>
                            </Grid>
                        )}
                        {columns?.ddl_bank_details_state_id?.column_visibility && (
                            <Grid md={3} xs={12} sm={3}
                                sx={{ order: columns?.ddl_bank_details_state_id?.column_sequence_no }}
                            >
                                <SelectRF name="ddl_bank_details_state_id"
                                    label={columns?.ddl_bank_details_state_id?.column_display_name_1}>
                                    {
                                        SupplierBankState?.data?.map((data: { state_id: number, state_name: string }) =>
                                            <Option key={data.state_id} value={data.state_id ?? ""}>{data.state_name}</Option>
                                        )
                                    }
                                </SelectRF>
                            </Grid>
                        )}
                        {columns?.ddl_bank_details_district_id?.column_visibility && (
                            <Grid md={3} xs={12} sm={3}
                                sx={{ order: columns?.ddl_bank_details_district_id?.column_sequence_no }}>
                                <SelectRF name="ddl_bank_details_district_id"
                                    label={columns?.ddl_bank_details_district_id?.column_display_name_1}>
                                    {
                                        SupplierBankDistrict?.data?.map((data: { district_id: number, district_name: string }) =>
                                            <Option key={data.district_id} value={data.district_id ?? ""}>{data.district_name}</Option>
                                        )
                                    }
                                </SelectRF>
                            </Grid>
                        )}
                        {columns?.ddl_bank_details_city_id?.column_visibility && (
                            <Grid md={3} xs={12} sm={3}
                                sx={{ order: columns?.ddl_bank_details_city_id?.column_sequence_no }}>
                                <SelectRF label={columns?.ddl_bank_details_city_id?.column_display_name_1}
                                    autoComplete="off"
                                    name='ddl_bank_details_city_id'>
                                    {
                                        bankSupplierCity?.data?.map((data: { city_id: number, city_name: string }) =>
                                            <Option key={data.city_id} value={data.city_id ?? ""}>{data.city_name}</Option>
                                        )
                                    }
                                </SelectRF>
                            </Grid>
                        )}
                        {columns?.txt_bank_account_name?.column_visibility && (
                            <Grid md={3} xs={12} sm={3}
                                sx={{ order: columns?.txt_bank_account_name?.column_sequence_no }}>
                                <InputRF
                                    label={columns?.txt_bank_account_name?.column_display_name_1}
                                    autoComplete="off"
                                    name='txt_bank_account_name'></InputRF>
                            </Grid>
                        )}
                        {columns?.txt_bank_account_number?.column_visibility && (
                            <Grid md={3} xs={12} sm={3}
                                sx={{ order: columns?.txt_bank_account_number?.column_sequence_no }}>
                                <InputRF
                                    label={columns?.txt_bank_account_number?.column_display_name_1}
                                    autoComplete="off"
                                    name='txt_bank_account_number'></InputRF>
                            </Grid>
                        )}
                        {columns?.ddl_bank_id?.column_visibility && (
                            <Grid md={3} xs={12} sm={3}
                                sx={{ order: columns?.ddl_bank_id?.column_sequence_no }}>
                                <SelectRF
                                    label={columns?.ddl_bank_id?.column_display_name_1}
                                    autoComplete="off"
                                    name='ddl_bank_id'>
                                    {
                                        GetAllBanks?.data?.map((data: { bank_id: number, bank_name: string }) =>
                                            <Option key={data.bank_id} value={data.bank_id ?? ""}>{data.bank_name}</Option>
                                        )
                                    }
                                </SelectRF>
                            </Grid>
                        )}
                        {columns?.txt_bank_number?.column_visibility && (
                            <Grid md={3} xs={12} sm={3}
                                sx={{ order: columns?.txt_bank_number?.column_sequence_no }}>
                                <InputRF
                                    label={columns?.txt_bank_number?.column_display_name_1}
                                    autoComplete="off"
                                    name='txt_bank_number'></InputRF>
                            </Grid>
                        )}
                        {columns?.txt_upi_id?.column_visibility && (
                            <Grid md={4} xs={12} sm={4}
                                sx={{ order: columns?.txt_upi_id?.column_sequence_no }}>
                                <InputRF
                                    label={columns?.txt_upi_id?.column_display_name_1}
                                    autoComplete="off"
                                    name='txt_upi_id'></InputRF>
                            </Grid>
                        )}
                        {columns?.txt_ifsc_code?.column_visibility && (
                            <Grid md={4} xs={12} sm={4}
                                sx={{ order: columns?.txt_ifsc_code?.column_sequence_no }}>
                                <InputRF
                                    label={columns?.txt_ifsc_code?.column_display_name_1}
                                    autoComplete="off"
                                    name='txt_ifsc_code'></InputRF>
                            </Grid>
                        )}
                        {columns?.txt_micr_code?.column_visibility && (
                            <Grid md={4} xs={12} sm={4}
                                sx={{ order: columns?.txt_micr_code?.column_sequence_no }}>
                                <InputRF label={columns?.txt_micr_code?.column_display_name_1}

                                    autoComplete="off"
                                    name='txt_micr_code'></InputRF>
                            </Grid>
                        )}
                        {columns?.txt_bank_address_line1?.column_visibility && (
                            <Grid md={6} xs={12} sm={6}
                                sx={{ order: columns?.txt_bank_address_line1?.column_sequence_no }}>
                                <InputRF
                                    label={columns?.txt_bank_address_line1?.column_display_name_1}
                                    autoComplete="off"
                                    name='txt_bank_address_line1'></InputRF>
                            </Grid>
                        )}
                        {columns?.txt_bank_address_line2?.column_visibility && (
                            <Grid md={6} xs={12} sm={6}
                                sx={{ order: columns?.txt_bank_address_line2?.column_sequence_no }}>
                                <InputRF
                                    label={columns?.txt_bank_address_line2?.column_display_name_1}
                                    autoComplete="off"
                                    name='txt_bank_address_line2'></InputRF>
                            </Grid>
                        )}
                        {columns?.txt_branch_name?.column_visibility && (
                            <Grid md={3} xs={12} sm={3}
                                sx={{ order: columns?.txt_branch_name?.column_sequence_no }}>
                                <InputRF
                                    label={columns?.txt_branch_name?.column_display_name_1}
                                    autoComplete="off"
                                    name='txt_branch_name'></InputRF>
                            </Grid>
                        )}
                        {columns?.txt_branch_code?.column_visibility && (
                            <Grid md={3} xs={12} sm={3}
                                sx={{ order: columns?.txt_branch_code?.column_sequence_no }}>
                                <InputRF
                                    label={columns?.txt_branch_code?.column_display_name_1}
                                    autoComplete="off"
                                    name='txt_branch_code'></InputRF>
                            </Grid>
                        )}
                        {columns?.txt_routing_number?.column_visibility && (
                            <Grid md={3} xs={12} sm={3}
                                sx={{ order: columns?.txt_routing_number?.column_sequence_no }}>
                                <InputRF
                                    label={columns?.txt_routing_number?.column_display_name_1}
                                    autoComplete="off"
                                    name='txt_routing_number'></InputRF>
                            </Grid>
                        )}

                        {columns?.txt_bank_details_zip?.column_visibility && (
                            <Grid md={3} xs={12} sm={3}
                                sx={{ order: columns?.txt_bank_details_zip?.column_sequence_no }}>
                                <InputRF label={columns?.txt_bank_details_zip?.column_display_name_1}
                                    autoComplete="off"
                                    name='txt_bank_details_zip'></InputRF>
                            </Grid>
                        )}
                        {columns?.swt_bank_details_status?.column_visibility && (
                            <Grid sm={3.2} xs={12} md={3.2}
                                sx={{ order: columns?.swt_bank_details_status?.column_sequence_no }}>
                                <Stack
                                    direction={"column"}
                                    sx={{
                                        display: "flex",
                                    }}
                                >
                                    <FormLabelAT>{columns?.swt_bank_details_status?.column_display_name_1}</FormLabelAT>
                                    <SwitchRF
                                        sx={{ display: "flex", alignSelf: "start" }}
                                        size="sm"
                                        name="swt_bank_details_status"
                                        startDecorator={columns?.swt_bank_details_status?.column_display_name_3}
                                        endDecorator={columns?.swt_bank_details_status?.column_display_name_2}
                                    />
                                </Stack>
                            </Grid>
                        )}

                        {columns?.txt_swift_code?.column_visibility && (
                            <Grid md={3} xs={12} sm={3}
                                sx={{ order: columns?.txt_swift_code?.column_sequence_no }}>
                                <InputRF label={columns?.txt_swift_code?.column_display_name_1}
                                    autoComplete="off"
                                    name='txt_swift_code'></InputRF>
                            </Grid>
                        )}
                    </Grid>
                </Box>
            </ClickAwayListener>
        </FormProvider >
    )
}
export default React.memo(Pus_supplier_location_bank_details_segment);
Pus_supplier_location_bank_details_segment.displayName = "Pus_supplier_location_bank_details_segment"
