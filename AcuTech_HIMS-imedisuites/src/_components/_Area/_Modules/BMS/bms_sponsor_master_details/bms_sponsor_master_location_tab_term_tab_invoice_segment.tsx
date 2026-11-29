"use client"
import { FormLabelAT } from '@acutech_lib/FormLabelAT'
import InputRF from '@acutech_lib/InputRF'
import SelectRF from '@acutech_lib/SelectRF'
import SwitchRF from '@acutech_lib/SwitchRF'
import { Box, Grid, Option, Stack } from '@mui/joy'
import * as React from 'react'
import { IProps, ISponsorMasterDetailsDefault } from './Ibms_sponsor_master_section'
import { FieldErrors, FormProvider, useForm } from 'react-hook-form'
import { GetPriceListEP } from '@acutech_WEP_GLOBAL/BMS/bms_price_listsWEB/bms_price_listsWEB'
import { useQuery } from '@tanstack/react-query'
import { GetCommonValueEP } from '@acutech_WEP_GLOBAL/BMS/bms_commonsWEB/bms_commonsWEB'
import { GetSalePersonsEP } from '@acutech_WEP_GLOBAL/BMS/bms_sales_personsWEB/bms_sales_personsWEB'
import { toast } from 'react-toastify'
import { ISponsorlocList, useSponsorSection } from './bms_sponsor_master_section_store'
import { containerSpacing2CSS } from '@acutech_appearance/customStyle'
import Loader2 from '../../../../_Layouts/Loader2'
import ClickAwayListener from 'react-click-away-listener'
import * as allVs from "@acutech_utils/validationSchema"

type AddtionalFieldType = "PAYMENT_TERM" | "PAYMENT_METHOD" | "PRICE_LIST" | "SALES_PERSON" | "CREDIT_LIMIT_PER_INVOICE" | "CREDIT_LIMIT_TOTAL" | "INVOICE_APPROVAL_LIMIT"
const defaultValue: ISponsorMasterDetailsDefault = {
    ddl_payment_term_id: null,
    ddl_payment_method_id: null,
    ddl_price_list_id: null,
    ddl_sales_person_id: null,
    txt_credit_limit_invoice: '',
    txt_credit_limit_total: '',
    txt_invoice_approval_limit: '',
    swt_credit_check: true,
    swt_force_price_list: true,
    sponsor_location_org_assignment_id: 0,

}

const BMS_sponsor_master_location_tab_term_tab_invoice_segment = (
    {
        ref,
        ...props
    }: IProps & {
        ref: React.RefObject<unknown>;
    }
) => {
    const sponsorSectionstore = useSponsorSection();
    const pIndex = props?.pIndex;
    const columns = props?.tab_sponsor_termcondition_invoice?.columns;
    const formMethods = useForm({
        defaultValues: defaultValue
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

    const { data: PriceList } = useQuery({
        queryKey: ['PriceListKey'],
        queryFn: async () => {
            return await GetPriceListEP(true, 5, 1)
        },
    })

    const { data: PaymentTerm } = useQuery({
        queryKey: ['PaymentTermKey'],
        queryFn: async () => {
            return await GetCommonValueEP('PAYMENT_TERM', true, 5, 1)
        },
    })


    const { data: PaymentMethod } = useQuery({
        queryKey: ['PaymentMethodKey'],
        queryFn: async () => {
            return await GetCommonValueEP('PAYMENT_MODE', true, 5, 1)
        },
    })


    const { data: SalesPerson } = useQuery({
        queryKey: ['SalesPersonKey'],
        queryFn: async () => {
            return await GetSalePersonsEP(0, true, 5, 1)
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

    React.useEffect(() => {
        if (props.Vlocationdata && props.Vlocationdata.reference_id) {
            const storeLocationTab = sponsorSectionstore.getTermlocation(Number(props.pIndex));
            if (storeLocationTab) {
                setFocus("ddl_payment_term_id")
                reset({ ...storeLocationTab })
            }
        }
    }, [props.Vlocationdata?.reference_id, props.cIndex, props.sIndex]);


    const storeLocationTab = sponsorSectionstore.getTermlocation(Number(pIndex));
    const onClickAway = async () => {
        React.startTransition(() => {
            console.time("setLocationList");
            const vValues = getValues();
            sponsorSectionstore.setjson_bms_sponsor_location_list(Number(pIndex), vValues as ISponsorlocList);
            console.log("onClickAway_address")
            console.timeEnd("setLocationList");
        })

    }
    const fieldValidations = React.useCallback((flag: AddtionalFieldType) => {
        const defaultReturn = undefined;
        switch (flag) {
            case "PAYMENT_TERM": {
                return columns?.ddl_payment_term_id?.column_visibility &&
                    columns?.ddl_payment_term_id?.column_validation_schema_name ? {
                    ...allVs[columns?.ddl_payment_term_id.column_validation_schema_name as "vsCheckLength"]
                        (columns?.ddl_payment_term_id?.column_display_name_1,
                            columns?.ddl_payment_term_id?.column_not_null)
                } : defaultReturn
            }
            case "PAYMENT_METHOD": {
                return columns?.ddl_payment_method_id?.column_visibility &&
                    columns?.ddl_payment_method_id?.column_validation_schema_name ? {
                    ...allVs[columns?.ddl_payment_method_id.column_validation_schema_name as "vsCheckLength"]
                        (columns?.ddl_payment_method_id?.column_display_name_1,
                            columns?.ddl_payment_method_id?.column_not_null)
                } : defaultReturn
            }
            case "PRICE_LIST": {
                return columns?.ddl_price_list_id?.column_visibility &&
                    columns?.ddl_price_list_id?.column_validation_schema_name ? {
                    ...allVs[columns?.ddl_price_list_id.column_validation_schema_name as "vsCheckLength"]
                        (columns?.ddl_price_list_id?.column_display_name_1,
                            columns?.ddl_price_list_id?.column_not_null)
                } : defaultReturn
            }
            case "SALES_PERSON": {
                return columns?.ddl_sales_person_id?.column_visibility &&
                    columns?.ddl_sales_person_id?.column_validation_schema_name ? {
                    ...allVs[columns?.ddl_sales_person_id.column_validation_schema_name as "vsCheckLength"]
                        (columns?.ddl_sales_person_id?.column_display_name_1,
                            columns?.ddl_sales_person_id?.column_not_null)
                } : defaultReturn
            }
            case "CREDIT_LIMIT_PER_INVOICE": {
                return columns?.txt_credit_limit_invoice?.column_visibility &&
                    columns?.txt_credit_limit_invoice?.column_validation_schema_name ? {
                    ...allVs[columns?.txt_credit_limit_invoice.column_validation_schema_name as "vsCheckLength"]
                        (columns?.txt_credit_limit_invoice?.column_display_name_1,
                            columns?.txt_credit_limit_invoice?.column_not_null)
                } : defaultReturn
            }
            case "CREDIT_LIMIT_TOTAL": {
                return columns?.txt_credit_limit_total?.column_visibility &&
                    columns?.txt_credit_limit_total?.column_validation_schema_name ? {
                    ...allVs[columns?.txt_credit_limit_total.column_validation_schema_name as "vsCheckLength"]
                        (columns?.txt_credit_limit_total?.column_display_name_1,
                            columns?.txt_credit_limit_total?.column_not_null)
                } : defaultReturn
            }
            case "INVOICE_APPROVAL_LIMIT": {
                return columns?.txt_invoice_approval_limit?.column_visibility &&
                    columns?.txt_invoice_approval_limit?.column_validation_schema_name ? {
                    ...allVs[columns?.txt_invoice_approval_limit.column_validation_schema_name as "vsCheckLength"]
                        (columns?.txt_invoice_approval_limit?.column_display_name_1,
                            columns?.txt_invoice_approval_limit?.column_not_null)
                } : defaultReturn
            }
        }

    }, [columns])
    return (
        <FormProvider {...formMethods}>
            <ClickAwayListener onClickAway={onClickAway}>
                <Box>
                    <Loader2
                        sx={{ display: Boolean(props.isLoading) ? 'flex' : 'none' }}
                        msg={`Loading ${props.locationData?.txt_location}'s data ..`}>
                    </Loader2>
                    <Grid container sx={{ ...containerSpacing2CSS, visibility: Boolean(props.isLoading) ? 'hidden' : 'visible' }}>
                        {columns?.ddl_payment_term_id?.column_visibility && (
                            <Grid sm={12} md={4} xs={12}
                                sx={{ order: columns?.ddl_payment_term_id?.column_sequence_no }}>
                                <SelectRF
                                    label={columns?.ddl_payment_term_id?.column_display_name_1}
                                    title={columns?.ddl_payment_term_id?.column_tool_tip ?? ''}
                                    name="ddl_payment_term_id"
                                    variant="outlined">
                                    {
                                        PaymentTerm?.data?.map((data: { id: number, value: string, code: string }) =>
                                            <Option key={data.id} value={data.id}>{data.value}</Option>
                                        )
                                    }
                                </SelectRF>

                            </Grid>
                        )}

                        {columns?.ddl_payment_method_id?.column_visibility && (
                            <Grid sm={12} md={4} xs={12}
                                sx={{ order: columns?.ddl_payment_method_id?.column_sequence_no }}>
                                <SelectRF
                                    label={columns?.ddl_payment_method_id?.column_display_name_1}
                                    title={columns?.ddl_payment_method_id?.column_tool_tip ?? ''}
                                    name="ddl_payment_method_id"
                                    variant="outlined">
                                    {
                                        PaymentMethod?.data?.map((data: { id: number, value: string, code: string }) =>
                                            <Option key={data.id} value={data.id}>{data.value}</Option>
                                        )
                                    }
                                </SelectRF>

                            </Grid>
                        )}

                        {columns?.ddl_price_list_id?.column_visibility && (
                            <Grid sm={12} md={4} xs={12}
                                sx={{ order: columns?.ddl_price_list_id?.column_sequence_no }}>
                                <SelectRF
                                    label={columns?.ddl_price_list_id?.column_display_name_1}
                                    title={columns?.ddl_price_list_id?.column_tool_tip ?? ''}
                                    name="ddl_price_list_id"
                                    isRequired={columns?.ddl_price_list_id?.column_not_null}
                                    rules={fieldValidations("PRICE_LIST")}
                                    variant="outlined">
                                    {
                                        PriceList?.data?.map((data: { price_list_id: number, price_list_name: string }) =>
                                            <Option key={data.price_list_id} value={data.price_list_id}>{data.price_list_name}</Option>
                                        )
                                    }
                                </SelectRF>

                            </Grid>
                        )}

                        {columns?.ddl_sales_person_id?.column_visibility && (
                            <Grid sm={12} md={4} xs={12}
                                sx={{ order: columns?.ddl_sales_person_id?.column_sequence_no }}>
                                <SelectRF
                                    label={columns?.ddl_sales_person_id?.column_display_name_1}
                                    title={columns?.ddl_sales_person_id?.column_tool_tip ?? ''}
                                    name="ddl_sales_person_id"
                                    variant="outlined">
                                    {
                                        SalesPerson?.data?.map((data: { sales_person_id: number, sales_person_name: string }) =>
                                            <Option key={data.sales_person_id} value={data.sales_person_id}>{data.sales_person_name}</Option>
                                        )
                                    }
                                </SelectRF>

                            </Grid>
                        )}

                        {columns?.txt_credit_limit_invoice?.column_visibility && (
                            <Grid sm={12} md={4} xs={12}
                                sx={{ order: columns?.txt_credit_limit_invoice?.column_sequence_no }}>
                                <InputRF
                                    label={columns?.txt_credit_limit_invoice?.column_display_name_1}
                                    title={columns?.txt_credit_limit_invoice?.column_tool_tip ?? ''}
                                    name="txt_credit_limit_invoice"
                                    variant="outlined"
                                    autoComplete='off'
                                    thousand_separator
                                // allow_leading_zeros
                                />
                            </Grid>
                        )}

                        {columns?.txt_credit_limit_total?.column_visibility && (
                            <Grid sm={12} md={4} xs={12}
                                sx={{ order: columns?.txt_credit_limit_total?.column_sequence_no }}>
                                <InputRF
                                    label={columns?.txt_credit_limit_total?.column_display_name_1}
                                    title={columns?.txt_credit_limit_total?.column_tool_tip ?? ''}
                                    name="txt_credit_limit_total"
                                    variant="outlined"
                                    autoComplete='off'
                                    thousand_separator
                                // allow_leading_zeros
                                />
                            </Grid>
                        )}

                        {columns?.txt_invoice_approval_limit?.column_visibility && (
                            <Grid sm={12} md={4} xs={12}
                                sx={{ order: columns?.txt_invoice_approval_limit?.column_sequence_no }}>
                                <InputRF
                                    label={columns?.txt_invoice_approval_limit?.column_display_name_1}
                                    title={columns?.txt_invoice_approval_limit?.column_tool_tip ?? ''}
                                    name="txt_invoice_approval_limit"
                                    variant="outlined"
                                    autoComplete='off'
                                    thousand_separator
                                // allow_leading_zeros
                                />
                            </Grid>
                        )}
                        {columns?.swt_credit_check?.column_visibility && (
                            <Grid sm={12} md={3} xs={12}
                                sx={{ order: columns?.swt_credit_check?.column_sequence_no }}>
                                <Stack direction={'column'} display={'flex'}>
                                    <FormLabelAT >{columns?.swt_credit_check?.column_display_name_1}</FormLabelAT>
                                    <SwitchRF sx={{ display: 'flex', alignSelf: 'start' }} size='sm'
                                        name="swt_credit_check"
                                        endDecorator={columns?.swt_credit_check?.column_display_name_2}
                                        startDecorator={columns?.swt_credit_check?.column_display_name_3}
                                    >
                                    </SwitchRF>
                                </Stack>
                            </Grid>
                        )}


                        {columns?.swt_force_price_list?.column_visibility && (
                            <Grid sm={12} md={3} xs={12}
                                sx={{ order: columns?.swt_force_price_list?.column_sequence_no }}>
                                <Stack direction={'column'} display={'flex'}>
                                    <FormLabelAT >{columns?.swt_force_price_list?.column_display_name_1}</FormLabelAT>
                                    <SwitchRF sx={{ display: 'flex', alignSelf: 'start' }} size='sm'
                                        name="swt_force_price_list"
                                        endDecorator={columns?.swt_force_price_list?.column_display_name_2}
                                        startDecorator={columns?.swt_force_price_list?.column_display_name_3}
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
export default React.memo(BMS_sponsor_master_location_tab_term_tab_invoice_segment);
BMS_sponsor_master_location_tab_term_tab_invoice_segment.displayName = "BMS_sponsor_master_location_tab_term_tab_invoice_segment"