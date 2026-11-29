'use client';
import * as React from "react";
import { Grid, Option } from '@mui/joy';
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import SelectRF from "@acutech_lib/SelectRF";
import InputRF from "@acutech_lib/InputRF";
import { toast } from "react-toastify";
import { useQuery } from "@tanstack/react-query";
import { GetCountriesEP } from "@acutech_WEP_GLOBAL/SYM/sym_countryWEB/sym_countryWEB";
import { GetStatesEP } from "@acutech_WEP_GLOBAL/SYM/sym_statesWEB/sym_statesWEB";
import { GetDistrictsEP } from "@acutech_WEP_GLOBAL/SYM/sym_districtsWEB/sym_districtsWEB";
import { GetCitiesEP } from "@acutech_WEP_GLOBAL/SYM/sym_citiesWEB/sym_citiesWEB";
import { IReferredByMasterTabDetails } from "./Isym_referred_by_master_sec";
import * as allVs from '@acutech_utils/validationSchema';
type AdditionalFieldType = 'COUNTRY' | 'STATE' | 'DISTRICT' | 'CITY' | 'ADDRESSLINE1' | 'ADDRESSLINE2' | 'ADDRESSLINE3' | 'ZIPCODE'

export interface IReferredByMasterAddress {
    ddl_country_id?: string | number | null | undefined;
    ddl_state_id?: number | null | undefined;
    ddl_district_id?: number | null | undefined;
    ddl_city_id?: number | null | undefined;
    txt_address_line_1?: string | undefined;
    txt_address_line_2?: string | undefined;
    txt_address_line_3?: string | undefined;
    txt_zip_code?: string | undefined;
}
const initValues: IReferredByMasterAddress = {
    ddl_country_id: "",
    ddl_state_id: null,
    ddl_district_id: null,
    ddl_city_id: null,
    txt_address_line_1: "",
    txt_address_line_2: "",
    txt_address_line_3: "",
    txt_zip_code: ""
}
interface IProps {
    tab_referred_by_address?: IReferredByMasterTabDetails | undefined
}
const SYM_referred_by_master_address_details_segment = (
    {
        ref,
        ...props
    }: IProps & {
        ref: React.RefObject<unknown>;
    }
) => {
    const tab_referred_by_address = props?.tab_referred_by_address;
    const columns = tab_referred_by_address?.columns;
    const formMethods = useForm({
        defaultValues: initValues
    });
    const {
        getValues,
        reset,
        handleSubmit,
        watch,
        setValue,
        formState: { isValid: fromIsValid },
    } = formMethods;

    React.useImperativeHandle(ref, () => ({
        getData: async () => {
            let isValidated = true;
            var param = initValues;
            await handleSubmit(
                (param1: IReferredByMasterAddress) => {
                    param = param1
                },
                (param: FieldErrors<IReferredByMasterAddress>) => {
                    isValidated = false;
                    const fieldError = Object.keys(param)[0] as unknown as IReferredByMasterAddress;
                    const eProperty = fieldError as unknown as keyof FieldErrors<IReferredByMasterAddress>;
                    toast.error(param[eProperty]?.message);
                }
            )();
            return { isValidated, param };
        },
        clearAll: async () => {
            reset({ ...initValues });
        }

    }), []);

    const { data: referredByCountry } = useQuery({
        queryKey: ['referredByCountryKey'],
        queryFn: async () => {
            return await GetCountriesEP(0, true, 5, 1)
        },
    })
    const countryWatch = watch("ddl_country_id");
    const countryId = countryWatch ? Number(countryWatch) : 0;
    const { data: referredByState } = useQuery({
        queryKey: ['referredByStateKey', countryWatch],
        enabled: countryId > 0,
        queryFn: async () => {
            return await GetStatesEP(countryId, true, 5, 1)
        },
    })
    const stateWatch = watch("ddl_state_id");
    const stateId = stateWatch ? Number(stateWatch) : 0;
    const { data: referredByDistrict } = useQuery({
        queryKey: ['referredByDistricrKey', stateWatch],
        enabled: stateId > 0,
        queryFn: async () => {
            return await GetDistrictsEP(stateId, true, 5, 1)
        },
    })

    const districtsWatch = watch('ddl_district_id')
    const districtsId = districtsWatch ? Number(districtsWatch) : 0;
    const { data: referredByCity } = useQuery({
        queryKey: ['referredByCityWatch', districtsWatch],
        enabled: districtsId > 0,
        queryFn: async () => {
            return await GetCitiesEP(districtsId, stateId, true, 5, 1)
        },
    })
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
                return columns?.ddl_city_id?.column_visibility ? {
                    ...allVs[columns?.ddl_city_id?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.ddl_city_id?.column_display_name_1,
                            columns?.ddl_city_id?.column_not_null)

                } : defaultReturn;
            }
            case 'ADDRESSLINE1': {
                return columns?.txt_address_line_1?.column_visibility ? {
                    ...allVs[columns?.txt_address_line_1?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.txt_address_line_1?.column_display_name_1,
                            columns?.txt_address_line_1?.column_not_null)


                } : defaultReturn
            }
            case 'ADDRESSLINE2': {
                return columns?.txt_address_line_2?.column_visibility ? {
                    ...allVs[columns?.txt_address_line_2?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.txt_address_line_2?.column_display_name_1,
                            columns?.txt_address_line_2?.column_not_null)


                } : defaultReturn
            }
            case 'ADDRESSLINE3': {
                return columns?.txt_address_line_3?.column_visibility ? {
                    ...allVs[columns?.txt_address_line_3?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.txt_address_line_3?.column_display_name_1,
                            columns?.txt_address_line_3?.column_not_null)


                } : defaultReturn
            }
            case 'ZIPCODE': {
                return columns?.txt_zip_code?.column_visibility ? {
                    ...allVs[columns?.txt_zip_code?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.txt_zip_code?.column_display_name_1,
                            columns?.txt_zip_code?.column_not_null)


                } : defaultReturn
            }
        }
    }, [columns])
    return (
        <FormProvider {...formMethods}>
            <LayoutSet1 title={tab_referred_by_address?.tab_display_name_1}
                subtitle={tab_referred_by_address?.tab_display_name_2}
            >
                <Grid container sx={containerSpacing2CSS} sm={12}>

                    {columns?.ddl_country_id?.column_visibility && (
                        <Grid sm={3} xs={12}>
                            <SelectRF name="ddl_country_id" label={columns?.ddl_country_id?.column_display_name_1}
                                rules={fieldValidations('COUNTRY')}
                                isRequired={columns?.ddl_country_id?.column_not_null}
                                title={`${columns?.ddl_country_id?.column_tool_tip}`}>
                                {
                                    referredByCountry?.data?.map((data: { country_id: number, country_name: string }) =>
                                        <Option key={data.country_id} value={data.country_id}>{data.country_name}</Option>
                                    )
                                }
                            </SelectRF>
                        </Grid>
                    )}
                    {columns?.ddl_state_id?.column_visibility && (
                        <Grid sm={3} xs={12}>
                            <SelectRF name="ddl_state_id" label={columns?.ddl_state_id?.column_display_name_1}
                                rules={fieldValidations('STATE')}
                                isRequired={columns?.ddl_state_id?.column_not_null}
                                title={`${columns?.ddl_state_id?.column_tool_tip}`}>
                                {
                                    referredByState?.data?.map((data: { state_id: number, state_name: string }) =>
                                        <Option key={data.state_id} value={data.state_id}>{data.state_name}</Option>
                                    )
                                }
                            </SelectRF>
                        </Grid>
                    )}
                    {columns?.ddl_district_id?.column_visibility && (
                        <Grid sm={3} xs={12}>
                            <SelectRF name="ddl_district_id" label={columns?.ddl_district_id?.column_display_name_1}
                                rules={fieldValidations('DISTRICT')}
                                isRequired={columns?.ddl_district_id?.column_not_null}
                                title={`${columns?.ddl_district_id?.column_tool_tip}`}>
                                {
                                    referredByDistrict?.data?.map((data: { district_id: number, district_name: string }) =>
                                        <Option key={data.district_id} value={data.district_id}>{data.district_name}</Option>
                                    )
                                }
                            </SelectRF>
                        </Grid>
                    )}
                    {columns?.ddl_city_id?.column_visibility && (
                        <Grid sm={3} xs={12}>
                            <SelectRF name="ddl_city_id" label={columns?.ddl_city_id?.column_display_name_1}
                                rules={fieldValidations('CITY')}
                                isRequired={columns?.ddl_city_id?.column_not_null}
                                title={`${columns?.ddl_city_id?.column_tool_tip}`}>
                                {
                                    referredByCity?.data?.map((data: { city_id: number, city_name: string }) =>
                                        <Option key={data.city_id} value={data.city_id}>{data.city_name}</Option>
                                    )
                                }
                            </SelectRF>
                        </Grid>
                    )}
                    {columns?.txt_address_line_1?.column_visibility && (
                        <Grid sm={3} xs={12}>
                            <InputRF name="txt_address_line_1" label={columns?.txt_address_line_1?.column_display_name_1}
                                title={`${columns?.txt_address_line_1?.column_tool_tip}`}>
                            </InputRF>
                        </Grid>
                    )}
                    {columns?.txt_address_line_1?.column_visibility && (
                        <Grid sm={3} xs={12}>
                            <InputRF name="txt_address_line_2" label={columns?.txt_address_line_2?.column_display_name_1}
                                title={`${columns?.txt_address_line_2?.column_tool_tip}`}>
                            </InputRF>
                        </Grid>
                    )}
                    {columns?.txt_address_line_3?.column_visibility && (
                        <Grid sm={3} xs={12}>
                            <InputRF name="txt_address_line_3" label={columns?.txt_address_line_3?.column_display_name_1}
                                title={`${columns?.txt_address_line_3?.column_tool_tip}`}>
                            </InputRF>
                        </Grid>
                    )}
                    {columns?.txt_zip_code?.column_visibility && (
                        <Grid sm={3} xs={12}>
                            <InputRF name="txt_zip_code" label={columns?.txt_zip_code?.column_display_name_1}
                                title={`${columns?.txt_zip_code?.column_tool_tip}`}>
                            </InputRF>
                        </Grid>
                    )}
                </Grid>
            </LayoutSet1>
        </FormProvider>

    );
};

export default React.memo(SYM_referred_by_master_address_details_segment);
SYM_referred_by_master_address_details_segment.displayName = "SYM_referred_by_master_address_details_segment"
