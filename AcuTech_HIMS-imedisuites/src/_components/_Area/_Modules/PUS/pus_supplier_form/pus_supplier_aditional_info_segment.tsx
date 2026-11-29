
'use client'
import * as React from 'react'
import { Grid, Tab, TabList, Tabs, tabClasses, TabPanel, Option, AutocompleteOption, Typography } from '@mui/joy'
import TextAreaRF from '@acutech_lib/TextAreaRF'
import SelectRF from '@acutech_lib/SelectRF'
import AutoCompleteRF from '@acutech_lib/AutoCompleteRF'
import { FieldErrors, FormProvider, useForm } from 'react-hook-form'
import DatePickerRF from '@acutech_lib/DatePickerRF'
import LayoutSet2 from '../../../../_Layouts/LayoutSet2'
import { useQuery } from '@tanstack/react-query'
import InputRF from '@acutech_lib/InputRF'
import { GetSuppliersEP } from '@acutech_WEP_GLOBAL/PUS/pus_suppliersWEB/pus_suppliers'
import { GetProductFamiliesItemsEP } from '@acutech_WEP_GLOBAL/IMS/ims_product_familiesWEB/ims_product_families'
import { toast } from 'react-toastify'
import format from 'date-fns/format'
import * as allVs from '@acutech_utils/validationSchema'
import { FormLabelAT } from '@acutech_lib/FormLabelAT'
import { containerSpacing2CSS } from '@acutech_appearance/customStyle'
import { useMediaQuery } from '@mui/material'
import { ISupplierFormTabDetails } from './ISupplier_from_section'
import { GetCommonValueEP } from '@acutech_WEP_GLOBAL/BMS/bms_commonsWEB/bms_commonsWEB'
import { GetEmployeesEP } from '@acutech_WEP_GLOBAL/EMS/ems_employeesWEB/ems_employeesWEB'
import InfoIcon from '@mui/icons-material/Info';
type AdditionalFieldType = 'DESCRIPTION' | 'EMPLOYEE' | 'ESTABLISHMENT' | 'REVENUE' | 'BUSINESSDETAILS' |
    'REFERENCENO' | 'URL' | 'CUSTOMERNAME' | 'PARENTSUPPLIERNAME' | 'COMODITY'
interface IProps {
    handleTabChange: ((event: React.SyntheticEvent<Element, Event> | null, value: string | number | null) => void) | undefined
    tabIndex: number
    additionalDetails?: ISupplierAditionalInfoDefault
    tab_supplier_aditional_info?: ISupplierFormTabDetails | undefined;
    supplier_id: number;
}
export interface ISupplierAditionalInfoDefault {
    txt_description?: string | undefined;
    txt_no_of_employee: number | null;
    dt_year_of_establishment: Date | string | null;
    txt_revenue: number | null | undefined;
    txt_original_system_reference?: string | undefined;
    txt_supplier_reference_number?: string | undefined;
    txt_url?: string | undefined;
    ddl_related_customer_name_id?: number | null | undefined;
    ddl_related_employee_name_id?: number | null | undefined;
    ddl_parent_supplier_name_id?: number | null | undefined;
    txt_bussiness_details?: string | undefined;
    atc_commodity?: ICommodity[]
}
interface ICommodity {
    supplier_product_family_id: number,
    product_family_id: number,
    product_family_name: string
}
const initValues: ISupplierAditionalInfoDefault = {
    txt_description: '',
    txt_no_of_employee: null,
    dt_year_of_establishment: null,
    txt_revenue: null,
    txt_original_system_reference: '',
    txt_supplier_reference_number: '',
    txt_url: '',
    ddl_related_customer_name_id: null,
    ddl_related_employee_name_id: null,
    ddl_parent_supplier_name_id: null,
    txt_bussiness_details: '',
    atc_commodity: []
}

const Pus_supplier_aditional_info_segment = (
    {
        ref,
        ...props
    }: IProps & {
        ref: React.RefObject<unknown>;
    }
) => {
    const isXs = useMediaQuery("(max-width:600px)");
    const isSmallDevice = React.useMemo(() => {
        return isXs

    }, [isXs])
    const tab_supplier_aditional_info = props?.tab_supplier_aditional_info;
    const columns = props?.tab_supplier_aditional_info?.columns;


    const formMethods = useForm<ISupplierAditionalInfoDefault>({
        defaultValues: initValues,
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

    const { data: productFamiliesItems } = useQuery({
        queryKey: ['comodityKey'],
        queryFn: async () => {
            return await GetProductFamiliesItemsEP('PURCHASABLE_ITEM', '{ "Get": "ALL_PURCHASABLE_ITEM" }', true, 5, 1)
        },
    })
    const { data: supplierCustomer } = useQuery({
        queryKey: ['supplierCustomerKey'],
        queryFn: async () => {
            return await GetCommonValueEP('customer_list', true, 5, 1)
        },
    })
    const { data: supplierEmployees } = useQuery({
        queryKey: ['supplierEmployeesKey'],
        queryFn: async () => {
            return await GetEmployeesEP(true, 'all', 0)
        },
    })
    const { data: GetSuppliers } = useQuery({
        queryKey: ['GetSuppliersKey', props?.supplier_id],
        queryFn: async () => {
                const json_filter = {
        except_supplier_id: props?.supplier_id ?? null,
       
      
      };
            return await GetSuppliersEP('except_supplier', JSON.stringify(json_filter) , true, 5, 1)
        },
    })

    React.useImperativeHandle(
        ref,
        () => ({
            getData: async () => {
                var params = null;
                let isValidated = true;
                await handleSubmit(
                    (params1: ISupplierAditionalInfoDefault) => {

                        params = {
                            ...params1,
                            dt_year_of_establishment: params1.dt_year_of_establishment !== null ? format(Number(params1.dt_year_of_establishment), 'yyyy') : null
                        };
                    },
                    (params1: FieldErrors<ISupplierAditionalInfoDefault>) => {
                        isValidated = false;
                        const fieldError = Object.keys(params1)[0] as unknown as ISupplierAditionalInfoDefault;
                        const eProperty = fieldError as unknown as keyof FieldErrors<ISupplierAditionalInfoDefault>;
                        toast.error(params1[eProperty]?.message);
                    }
                )();
                return { isValidated, params };
            },
            clearAll: async () => {
                reset({ ...initValues })
            }
        }),
        [props.handleTabChange]
    );

    React.useEffect(() => {
        if (props?.additionalDetails) {
            reset(props?.additionalDetails)
        }

    }, [props?.additionalDetails])

    const fieldValidations = React.useCallback((Flag: AdditionalFieldType) => {
        const defaultReturn = undefined;
        switch (Flag) {
            case "DESCRIPTION": {
                return columns?.txt_description?.column_visibility ? {
                    ...allVs[columns?.txt_description?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.txt_description?.column_display_name_1,
                            columns?.txt_description?.column_not_null)

                } : defaultReturn;

            }
            case 'EMPLOYEE': {
                return columns?.txt_no_of_employee?.column_visibility ? {
                    ...allVs[columns?.txt_no_of_employee?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.txt_no_of_employee?.column_display_name_1,
                            columns?.txt_no_of_employee?.column_not_null)


                } : defaultReturn;
            }
            case 'ESTABLISHMENT': {
                return columns?.dt_year_of_establishment?.column_visibility ? {
                    ...allVs[columns?.dt_year_of_establishment?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.dt_year_of_establishment?.column_display_name_1,
                            columns?.dt_year_of_establishment?.column_not_null)


                } : defaultReturn;
            }
            case 'REVENUE': {
                return columns?.txt_revenue?.column_visibility ? {
                    ...allVs[columns?.txt_revenue?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.txt_revenue?.column_display_name_1,
                            columns?.txt_revenue?.column_not_null)

                } : defaultReturn;
            }
            case 'BUSINESSDETAILS': {
                return columns?.txt_bussiness_details?.column_visibility ? {
                    ...allVs[columns?.txt_bussiness_details?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.txt_bussiness_details?.column_display_name_1,
                            columns?.txt_bussiness_details?.column_not_null)


                } : defaultReturn
            }
            case 'REFERENCENO': {
                return columns?.txt_supplier_reference_number?.column_visibility ? {
                    ...allVs[columns?.txt_supplier_reference_number?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.txt_supplier_reference_number?.column_display_name_1,
                            columns?.txt_supplier_reference_number?.column_not_null)


                } : defaultReturn
            }
            case 'URL': {
                return columns?.txt_url?.column_visibility ? {
                    ...allVs[columns?.txt_url?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.txt_url?.column_display_name_1,
                            columns?.txt_url?.column_not_null)


                } : defaultReturn
            }
            case 'CUSTOMERNAME': {
                return columns?.ddl_related_customer_name_id?.column_visibility ? {
                    ...allVs[columns?.ddl_related_customer_name_id?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.ddl_related_customer_name_id?.column_display_name_1,
                            columns?.ddl_related_customer_name_id?.column_not_null)


                } : defaultReturn
            }
            case 'PARENTSUPPLIERNAME': {
                return columns?.ddl_parent_supplier_name_id?.column_visibility ? {
                    ...allVs[columns?.ddl_parent_supplier_name_id?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.ddl_parent_supplier_name_id?.column_display_name_1,
                            columns?.ddl_parent_supplier_name_id?.column_not_null)


                } : defaultReturn
            }
            case 'COMODITY': {
                return columns?.atc_commodity?.column_visibility ? {
                    ...allVs[columns?.atc_commodity?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.atc_commodity?.column_display_name_1,
                            columns?.atc_commodity?.column_not_null)


                } : defaultReturn
            }

        }
    }, [columns])

    return (
        <FormProvider {...formMethods}>
            <LayoutSet2 title={tab_supplier_aditional_info?.tab_display_name_1} expanded={true}
                subtitle='Please Enter Supplier Additional Info'
                widgetIcon={<InfoIcon sx={{ color: '#007475' }}></InfoIcon>}>
                {/* <Box sx={{ flexGrow: 1 }}> */}
                <Tabs
                    value={props?.tabIndex ?? ""}
                    onChange={props.handleTabChange}
                    variant="outlined"
                    aria-label="Pricing plan"
                    // defaultValue={0}
                    orientation={isSmallDevice ? "vertical" : "horizontal"}
                // sx={{ borderRadius: '0px' }}
                // sx={{
                //     borderRadius: '0px',
                //     boxShadow: 'sm',
                //     overflow: 'auto',
                // }}
                >
                    <TabList
                        disableUnderline
                        tabFlex={1}
                        sx={{
                            [`& .${tabClasses.root}`]: {
                                fontSize: 'sm',
                                fontWeight: 'lg',
                                [`&[aria-selected="true"]`]: {
                                    color: 'primary.500',
                                    bgcolor: 'background.surface',
                                },
                                [`&.${tabClasses.focusVisible}`]: {
                                    outlineOffset: '-4px',
                                },
                            },
                        }}
                    >
                        {columns?.lbl_description?.column_visibility && (

                            <Tab disableIndicator variant="soft"
                                name="tab_description"
                                sx={{ borderRadius: '0px', flexGrow: 1, order: columns?.lbl_description?.column_sequence_no }}>
                                {columns?.lbl_description?.column_display_name_1}
                            </Tab>


                        )}
                        {columns?.lbl_statistics?.column_visibility && (

                            <Tab disableIndicator variant="soft"
                                name="tab_statistics"
                                sx={{ borderRadius: '0px', flexGrow: 1, order: columns?.lbl_statistics?.column_sequence_no }}>
                                {columns?.lbl_statistics?.column_display_name_1}
                            </Tab>


                        )}
                        {columns?.lbl_business_details?.column_visibility && (

                            <Tab disableIndicator variant="soft"
                                name="tab_business_details"
                                sx={{ borderRadius: '0px', flexGrow: 1, order: columns?.lbl_business_details?.column_sequence_no }}>
                                {columns?.lbl_business_details?.column_display_name_1}
                            </Tab>


                        )}
                        {columns?.lbl_references?.column_visibility && (

                            <Tab disableIndicator variant="soft"
                                name="tab_references"
                                sx={{ borderRadius: '0px', flexGrow: 1, order: columns?.lbl_references?.column_sequence_no }}>
                                {columns?.lbl_references?.column_display_name_1}
                            </Tab>


                        )}
                        {columns?.lbl_relations?.column_visibility && (

                            <Tab disableIndicator variant="soft"
                                name="tab_relations"
                                sx={{ borderRadius: '0px', flexGrow: 1, order: columns?.lbl_relations?.column_sequence_no }}>
                                {columns?.lbl_relations?.column_display_name_1}
                            </Tab>


                        )}
                        {columns?.lbl_commodity?.column_visibility && (

                            <Tab disableIndicator variant="soft"
                                name="tab_commodity"
                                sx={{ borderRadius: '0px', flexGrow: 1, order: columns?.lbl_commodity?.column_sequence_no }}>
                                {columns?.lbl_commodity?.column_display_name_1}
                            </Tab>


                        )}
                    </TabList>
                    {columns?.txt_description?.column_visibility && (
                        <TabPanel value={0}
                            sx={{ order: columns?.txt_description?.column_sequence_no }}>
                            <TextAreaRF
                                // isRequired={columns?.txt_description?.column_not_null}
                                // rules={fieldValidations('DESCRIPTION')}
                                name='txt_description' label={columns?.txt_description?.column_display_name_1} minRows={2}
                                title={columns?.txt_description?.column_tool_tip ?? ''}
                            >
                            </TextAreaRF>
                        </TabPanel>
                    )}
                    {columns?.txt_no_of_employee?.column_visibility && (
                        <TabPanel value={1}>
                            <Grid container sx={containerSpacing2CSS}>
                                <Grid md={4} xs={12} sm={4}
                                    sx={{ order: columns?.txt_no_of_employee?.column_sequence_no }}>
                                    <InputRF label={columns?.txt_no_of_employee?.column_display_name_1}
                                        // type='number'
                                        // isRequired={columns?.txt_no_of_employee?.column_not_null}
                                        rules={fieldValidations('EMPLOYEE')}
                                        name="txt_no_of_employee"
                                        autoComplete="off"
                                        title={columns?.txt_no_of_employee?.column_tool_tip ?? ''}></InputRF>
                                </Grid>
                                {columns?.dt_year_of_establishment?.column_visibility && (
                                    <Grid md={4} xs={12} sm={4}
                                        sx={{ order: columns?.dt_year_of_establishment?.column_sequence_no }}>
                                        <DatePickerRF
                                            formControlSx={{
                                                '& .MuiInput-root': {
                                                    width: '100%',
                                                }
                                            }}
                                            views={['year']}
                                            maxDate={new Date()}
                                            name='dt_year_of_establishment'
                                            title={columns?.dt_year_of_establishment?.column_tool_tip ?? ''}
                                            label={columns?.dt_year_of_establishment?.column_display_name_1}
                                            variant="outlined"
                                            format='yyyy'>
                                        </DatePickerRF>
                                    </Grid>
                                )}
                                {columns?.txt_revenue?.column_visibility && (
                                    <Grid md={4} xs={12} sm={4}
                                        sx={{ order: columns?.txt_revenue?.column_sequence_no }}>
                                        <InputRF label={columns?.txt_revenue?.column_display_name_1} name='txt_revenue'
                                            autoComplete="off"
                                            thousand_separator
                                            allow_leading_zeros='true'
                                            // isRequired={columns?.txt_revenue?.column_not_null}
                                            // rules={fieldValidations('REVENUE')}
                                            title={columns?.txt_revenue?.column_tool_tip ?? ''}></InputRF>
                                    </Grid>
                                )}
                            </Grid>
                        </TabPanel>
                    )}
                    {columns?.txt_bussiness_details?.column_visibility && (
                        <TabPanel value={2}
                            sx={{ order: columns?.txt_bussiness_details?.column_sequence_no }}>
                            <TextAreaRF name='txt_bussiness_details' label={""} minRows={2}
                                title={columns?.txt_bussiness_details?.column_tool_tip ?? ''}
                                autoComplete="off">
                            </TextAreaRF>
                        </TabPanel>
                    )}
                    <TabPanel value={3}>
                        <Grid container sx={containerSpacing2CSS}>
                            {columns?.txt_original_system_reference?.column_visibility && (
                                <Grid md={4} xs={12} sm={4}
                                    sx={{
                                        order: columns?.txt_original_system_reference?.column_sequence_no,

                                    }}>
                                    <FormLabelAT>{columns?.txt_original_system_reference?.column_display_name_1}</FormLabelAT>
                                    <Typography level="title-sm">ORIGINAL SYSTEM REFERENCE</Typography>
                                </Grid>
                            )}
                            {columns?.txt_supplier_reference_number?.column_visibility && (
                                <Grid md={4} xs={12} sm={4}
                                    sx={{ order: columns?.txt_supplier_reference_number?.column_sequence_no }} >
                                    <InputRF label={columns?.txt_supplier_reference_number?.column_display_name_1}
                                        name='txt_supplier_reference_number'
                                        autoComplete="off"
                                        title={columns?.txt_supplier_reference_number?.column_tool_tip ?? ''}></InputRF>
                                </Grid>
                            )}
                            {columns?.txt_url?.column_visibility && (
                                <Grid md={4} xs={12} sm={4}
                                    sx={{ order: columns?.txt_url?.column_sequence_no }}>
                                    <InputRF label={columns?.txt_url?.column_display_name_1} name='txt_url'
                                        autoComplete="off"
                                        title={columns?.txt_url?.column_tool_tip ?? ''}></InputRF>
                                </Grid>
                            )}
                        </Grid>
                    </TabPanel>
                    <TabPanel value={4}>
                        <Grid container sx={containerSpacing2CSS}>
                            {columns?.ddl_related_customer_name_id?.column_visibility && (
                                <Grid md={4} xs={12} sm={4}
                                    sx={{ order: columns?.ddl_related_customer_name_id?.column_sequence_no }}>
                                    <SelectRF name="ddl_related_customer_name_id"
                                        label={columns?.ddl_related_customer_name_id?.column_display_name_1}
                                        title={columns?.ddl_related_customer_name_id?.column_tool_tip ?? ''}>
                                        {
                                            supplierCustomer?.data?.map((data: { id: number, value: string }) =>
                                                <Option key={data.id} value={data.id ?? ""}>{data.value}</Option>
                                            )
                                        }
                                    </SelectRF>
                                </Grid>
                            )}
                            {columns?.ddl_related_employee_name_id?.column_visibility && (
                                <Grid md={4} xs={12} sm={4}
                                    sx={{ order: columns?.ddl_related_employee_name_id?.column_sequence_no }}>
                                    <SelectRF name="ddl_related_employee_name_id" label={columns?.ddl_related_employee_name_id?.column_display_name_1}
                                        title={columns?.ddl_related_employee_name_id?.column_tool_tip ?? ''}
                                    >
                                        {
                                            supplierEmployees?.data?.map((data: { employee_id: number, employee_Name: string }) =>
                                                <Option key={data.employee_id} value={data.employee_id ?? ""}>{data.employee_Name}</Option>
                                            )
                                        }
                                    </SelectRF>
                                </Grid>
                            )}
                            {columns?.ddl_parent_supplier_name_id?.column_visibility && (
                                <Grid md={4} xs={12} sm={4}
                                    sx={{ order: columns?.ddl_parent_supplier_name_id?.column_sequence_no }}>
                                    <SelectRF name="ddl_parent_supplier_name_id"
                                        label={columns?.ddl_parent_supplier_name_id?.column_display_name_1}
                                        title={columns?.ddl_parent_supplier_name_id?.column_tool_tip ?? ''}>
                                        {
                                            GetSuppliers?.data?.map((data: { supplier_id: number, supplier_name: string }) =>
                                                <Option key={data.supplier_id} value={data.supplier_id ?? ""}>{data.supplier_name}</Option>
                                            )
                                        }
                                    </SelectRF>
                                </Grid>
                            )}
                        </Grid>
                    </TabPanel>
                    <TabPanel value={5}>
                        {columns?.atc_commodity?.column_visibility && (
                            <Grid sx={{ order: columns?.atc_commodity?.column_sequence_no }}>
                                <AutoCompleteRF<ICommodity>
                                    filterSelectedOptions={true}
                                    multiple
                                    name="atc_commodity"
                                    label={columns?.atc_commodity?.column_display_name_1}
                                    apiFn={() => {

                                        // return `${ApiBaseAddress}${vGlobalAPIPath}/v1/IMS/ims_product_families/GetProductFamiliesItems?flag_for=PURCHASABLE_ITEM&json_filter={"Get": "ALL_PURCHASABLE_ITEM"}&status=true`;
                                    }}
                                    optionList={productFamiliesItems?.data ? productFamiliesItems?.data : []}
                                    getOptionLabel={(option: ICommodity) =>
                                        `${option.product_family_name}`
                                    }
                                    isOptionEqualToValue={(
                                        option: ICommodity,
                                        value: ICommodity
                                    ) => option.product_family_name === value.product_family_name}
                                    renderOption={(propss: Omit<React.HTMLAttributes<HTMLLIElement>, 'color'>, option: ICommodity) => (
                                        <AutocompleteOption {...propss} key={option.product_family_id}>
                                            {option.product_family_name}
                                        </AutocompleteOption>
                                    )}
                                    defaultValue={null}
                                ></AutoCompleteRF>
                            </Grid>
                        )}
                    </TabPanel>
                </Tabs>
                {/* </Box> */}

            </LayoutSet2>
        </FormProvider >


    )
}
export default React.memo(Pus_supplier_aditional_info_segment);
Pus_supplier_aditional_info_segment.displayName = "Pus_supplier_aditional_info_segment"