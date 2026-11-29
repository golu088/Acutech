import AutoCompleteRF from "@acutech_lib/AutoCompleteRF";
import SelectRF from "@acutech_lib/SelectRF";
import TextAreaRF from "@acutech_lib/TextAreaRF";
import { AutocompleteOption, Divider, Grid, Option } from "@mui/joy";
import * as React from "react"
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import { ApiBaseAddress } from "../../../../../_app_config/acutech_system_config";
import { vGlobalAPIPath } from "@acutech_WEP/Base/baseEndPoints";
import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import InputRF from "@acutech_lib/InputRF";
import { Interface } from "readline";
import { IRegistrationFormTabDetails } from "./Iims_items_master_form";
import { toast } from "react-toastify";
import { GetMedicineCompaniesEP } from "@acutech_WEP_GLOBAL/HCS/hcs_commonsWEB/hcs_medicine_companyWEB";
import { useQuery } from "@tanstack/react-query";
import { GetUomEP } from "@acutech_WEP_GLOBAL/SYM/SYM_UomWEB/SYM_UomWEB";
import { GetQuickCodesEP } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/sym_quick_codesWEB";
import { IQuickCode } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/Isym_quick_codesWEB";
interface IDefaultValue {

    atc_customer: Icustomer[];
    txt_sms_code: String
    txt_item_description: string
    ddl_company_id: number
    ddl_billing_frequency:number
    ddl_service_in_new_line:string





}
type Icustomer = {
    customer_id: number,
    customer_name: string

    // reference_id: string
    // emp_degree_id: number



}
interface Iprops {
    tab_additional: IRegistrationFormTabDetails | undefined
    additionalData: IDefaultValue
}

const IMS_items_master_form_additional_details_segment = (
    {
        ref,
        ...props
    }: Iprops & {
        ref: React.RefObject<unknown>;
    }
) => {
    const columns = props?.tab_additional?.columns
    const defaultValue: IDefaultValue = {

        atc_customer: [],
        txt_sms_code: "",
        txt_item_description: "",
        ddl_company_id: 0,
        ddl_billing_frequency:0,
        ddl_service_in_new_line:"0"



    }
    const formMethods = useForm({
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
    const {
        isLoading: isCompanyLoading,
        error: CompanyError,
        data: CompanyList,
        isFetching: isCompanyFetching,
    } = useQuery({
        queryKey: ["item_Company"],
        queryFn: async () => {
            return await GetMedicineCompaniesEP(true, 5);
        },
    })


    const { data: billFreqUomList, isLoading: isBillFreqUomListLoading, } = useQuery({
        queryKey: ["BILL_FREQ", "Item"],
        refetchOnWindowFocus: false,
        queryFn: async () => {
            const res = await GetUomEP("BILLING_FREQUENCY");
            return res?.data;
        },
    });
     const { data: billingServiceList } = useQuery({
         queryKey: ["BILLING_SERVICE_IN_NEW_LINE"],
         refetchOnWindowFocus: false,
         queryFn: async () => {
           const res = await GetQuickCodesEP("BILLING_SERVICE_IN_NEW_LINE", true, 5, 1);
           return res?.data;
         },
       });

    console.log("billFreqUomList", billFreqUomList)
    React.useImperativeHandle(ref, () => ({


        getData: async (value: boolean) => {

            // const vvdata=value
            let isValidated = true;

            let params: IDefaultValue = defaultValue;


            await handleSubmit(
                (param: IDefaultValue) => {
                    params = param;
                },
                (param: FieldErrors<IDefaultValue>) => {
                    // setshouldFocusErrors(value)
                    if (value) {
                        isValidated = false;
                        const fieldError = Object.keys(param)[0] as unknown as IDefaultValue;
                        const eProperty = fieldError as unknown as keyof FieldErrors<IDefaultValue>;

                        toast.error(param[eProperty]?.message);
                    }




                }
            )();
            return { isValidated, params };
        },
        clearAll: async () => {
            reset({ ...defaultValue });
        }

    }));
    console.log('additionalData',props?.additionalData)

    React.useEffect(() => {
        reset({ ...props?.additionalData })
    }, [props?.additionalData])

    return (<FormProvider {...formMethods}>
        <Grid container sx={containerSpacing2CSS}>
            {columns?.ddl_company?.column_visibility && (

                <Grid xs={12} sm={9} md={9} sx={{ order: columns?.ddl_company?.column_sequence_no }} >
                    <SelectRF placeholder='-Select-' label={columns?.ddl_company?.column_display_name_1} name="ddl_company_id" display={"flex"} justifyContent={"center"}
                    // rules={{ ...vsCheckSelect("Product Familye") }}

                    >
                        {/* <Option value={0} >{"-Select-"}</Option> */}
                        {!isCompanyLoading &&
                            (CompanyList != undefined || CompanyList != null)
                            ? CompanyList?.data?.map((data: any) => (
                                <Option
                                    key={data.company_id}
                                    value={data.company_id}
                                >
                                    {data.company_name}
                                </Option>
                            ))
                            : null}
                    </SelectRF>
                </Grid>
            )}
            {columns?.txt_sms_code?.column_visibility && (

                <Grid xs={12} sm={3} md={3} sx={{ order: columns?.txt_sms_code?.column_sequence_no }}>
                    <InputRF
                        name="txt_sms_code"
                        label={columns?.txt_sms_code?.column_display_name_1}
                    ></InputRF>
                </Grid>
            )}
            {columns?.txt_description?.column_visibility && (

                <Grid xs={12} sm={12} md={12} sx={{ order: columns?.txt_description?.column_sequence_no }} >
                    <TextAreaRF name="txt_item_description" label={columns?.txt_description?.column_display_name_1}></TextAreaRF>
                </Grid>
            )}

            {columns?.atc_customer?.column_visibility && (


                <Grid xs={12 } md={6} sm={6} sx={{ order: columns?.atc_customer?.column_sequence_no }}>
                    <Divider orientation="horizontal" inset="none" />
                    <AutoCompleteRF<Icustomer>
                        name={"atc_customer"}
                        label={columns?.atc_customer?.column_display_name_1}
                        multiple

                        // onBlur={handleOnBlur}
                        //optionList={[]

                        apiFn={() => {

                            return `${ApiBaseAddress}${vGlobalAPIPath}/v1/BMS/bms_customers/GetCustomers?status=true`;
                        }}
                        getOptionLabel={(option: Icustomer) =>
                            `${option.customer_name}`
                        }
                        isOptionEqualToValue={(
                            option: Icustomer,
                            value: Icustomer
                        ) => option.customer_name === value.customer_name}
                        renderOption={(
                            propss: any,
                            option: Icustomer
                        ) => (
                            <AutocompleteOption
                                {...propss}
                                key={option.customer_id}
                            >
                                {option.customer_name}
                            </AutocompleteOption>
                        )}
                        defaultValue={null}
                    ></AutoCompleteRF>



                </Grid>
            )}



            <Grid xs={12 } md={3} sm={3} sx={{ order: columns?.atc_customer?.column_sequence_no }}>
                 <Divider orientation="horizontal" inset="none" />
                <SelectRF
                    placeholder="-Select-"
                    label={"Billing Frequency"}
                    name="ddl_billing_frequency"
                >
                    <Option key={0} value={0}>
                        {"-Select-"}
                    </Option>
                    {!isBillFreqUomListLoading
                        ? billFreqUomList?.map((data: any) => (
                            <Option key={data.uom_id} value={data.uom_id}>
                                {data.uom_code}
                            </Option>
                        ))
                        : null}
                </SelectRF>

            </Grid>


            <Grid xs={12 } md={3} sm={3} sx={{ order: columns?.atc_customer?.column_sequence_no }}>
             <Divider orientation="horizontal" inset="none" />
                <SelectRF
                    placeholder="-Select-"
                    label={"Service In New Line"}
                    name="ddl_service_in_new_line"
                >
                    <Option key={0} value={0}>
                        {"-Select-"}
                    </Option>
                   {billingServiceList?.map((data: IQuickCode) => (
                                  <Option key={data.value} value={data.value}>
                                    {data.description}
                                  </Option>
                                ))}
                </SelectRF>

            </Grid>



        </Grid>


    </FormProvider>)

}
export default React.memo(IMS_items_master_form_additional_details_segment);

IMS_items_master_form_additional_details_segment.displayName = 'IMS_items_master_form_description_details_segment'