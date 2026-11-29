
"use client"
import { Divider, Grid, Tooltip, Typography } from '@mui/joy';
import React from 'react';
import { FieldErrors, FormProvider, useForm } from 'react-hook-form';
import { IAccountCombinationDetailsDefault, IAccountCombinationTabDetails } from '@acutech_modules/FMS/fms_account_combinations/Ifms_account_combinations_section';
import LayoutSet1 from '../../../../_Layouts/LayoutSet1';
import InputRF from '@acutech_lib/InputRF';
import { containerSpacing2CSS } from '@acutech_appearance/customStyle';
import DatePickerRF from '@acutech_lib/DatePickerRF';
import { IMoneyReceiptAdjustmentFormTabDetails } from './Ibms_money_receipt_adjustment';
import PaymentSharpIcon from '@mui/icons-material/PaymentSharp';
import { SVG_Female_Icon, SVG_Male_Icon } from '../../../_Svgs/CustomSvg';
import Image from 'next/image';
import LayoutSet2 from '../../../../_Layouts/LayoutSet2';
import Fds_patient_admitted_details_segment1, { IPatientTemplateRes1 } from '@acutech_modules/FDS/fds_templates/fds_patient_admitted_details_segment1';
import { useQuery } from '@tanstack/react-query';
import { GetQuickCodesEP } from '@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/sym_quick_codesWEB';
import { toast } from 'react-toastify';
import { FormatDateTIME } from '@acutech_utils/appConstants';
import Fds_patient_registration_details_segment2 from '@acutech_modules/FDS/fds_templates/fds_patient_registration_details_segment2';
import { IPatientRegDetailsTem1 } from '@acutech_modules/FDS/fds_templates/Ifds_patient_registration_details_segment';
export interface IDefault {
    dt_bill_date: string | Date | null,
    ddl_treate_disallow_amt_as: string | null,
    txt_authorized_bill_amount: string
    txt_tds: string,
    txt_tds_amount: string,
    txt_receipt_amount: string,
    txt_disallow_amount: string | null,
    txt_service_tax: string | null,
    txt_service_tax_amount: string | null,
    txt_hospital_discount: string,
    txt_disallowed_discount: string,
    receipt_bill_id: number | null,
    on_account_tds_amount: string | null,
}

const defaultValue: IDefault = {
    dt_bill_date: new Date(),
    ddl_treate_disallow_amt_as: null,
    txt_authorized_bill_amount: '',
    txt_tds: '',
    txt_tds_amount: '',
    txt_receipt_amount: '',
    txt_disallow_amount: null,
    txt_service_tax: null,
    txt_service_tax_amount: null,
    txt_disallowed_discount: "",
    txt_hospital_discount: '',
    receipt_bill_id: null,
    on_account_tds_amount: null
}

interface IProps {
    tab_money_receipt_adjustment_sponser_bill_settlement?: IMoneyReceiptAdjustmentFormTabDetails | undefined
    SelectedBillData?: any
    tab_account_combination_details?: IAccountCombinationTabDetails | undefined;
    accountComSelectedData?: (flag?: string, data?: IAccountCombinationDetailsDefault | undefined) => void;
    CorporateReciptAmountDetail: any
    ReceiptBillDetail: any

}

const Bms_money_receipt_adjustment_sponser_bill_settlement_sgm = (
    {
        ref,
        ...props
    }: IProps & {
        ref?: React.RefObject<unknown>;
    }
) => {
    const tab_money_receipt_adjustment_sponser_bill_settlement = props?.tab_money_receipt_adjustment_sponser_bill_settlement
    const columns = tab_money_receipt_adjustment_sponser_bill_settlement?.columns;
    const [patientDetail, setPatientsDetail] = React.useState<IPatientTemplateRes1 | IPatientRegDetailsTem1>();
    const formMethods = useForm<IDefault>({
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
        setFocus,
        formState: { isValid: fromIsValid },
    } = formMethods;
    const watchAuthorized = watch("txt_authorized_bill_amount");
    const watchTdsPercent = watch("txt_tds");
    const watchTdsAmount = watch("txt_tds_amount");
    const watchServiceTaxPercent = watch("txt_service_tax");
    const watchDisallow = watch("txt_disallow_amount");



    const handleGetpatientDetail = React.useCallback(async (vPatientData: IPatientTemplateRes1 | IPatientRegDetailsTem1) => {
        await setPatientsDetail(vPatientData)
    }, [])

    const { data: TreatDiscount } = useQuery({
        queryKey: ["BMS_TREAT_DISCOUNT_TYPE"],
        refetchOnWindowFocus: false,
        queryFn: async () => {
            const res = await GetQuickCodesEP("BMS_TREAT_DISCOUNT_TYPE", true, 5, 1);
            return res?.data;
        },
    });

    React.useEffect(() => {
        if (props?.SelectedBillData?.patient_id > 0 && props?.CorporateReciptAmountDetail && props?.ReceiptBillDetail === undefined) {
            const vValue = props?.CorporateReciptAmountDetail
            reset({
                dt_bill_date: new Date(),
                ddl_treate_disallow_amt_as: null,
                txt_authorized_bill_amount: props?.SelectedBillData?.dues_amount,
                txt_tds: "0",
                txt_tds_amount: "0",
                txt_receipt_amount: props?.SelectedBillData?.dues_amount ?? "0",
                txt_disallow_amount: '',
                // txt_service_tax: vValue?.tds_service_tax_in_percent_,
                // txt_service_tax_amount: vValue?.tds_service_tax_in_amount
                txt_service_tax: "",
                txt_service_tax_amount: "",
                on_account_tds_amount: vValue?.on_account_tds_amount
            })
        }

    }, [props?.CorporateReciptAmountDetail, props?.SelectedBillData?.patient_id, props?.ReceiptBillDetail]);
    React.useEffect(() => {
        if (props?.SelectedBillData?.patient_id > 0 && props?.ReceiptBillDetail && props?.ReceiptBillDetail?.receipt_bill_id > 0) {
            const vValue = props?.ReceiptBillDetail
            reset({
                receipt_bill_id: vValue?.receipt_bill_id ?? null,
                dt_bill_date: new Date(vValue?.receipt_date) ?? new Date(),
                ddl_treate_disallow_amt_as: null,
                txt_authorized_bill_amount: vValue?.txt_authorized_bill_amount ?? '',
                txt_tds: vValue?.tds_in_percent,
                txt_tds_amount: vValue?.tds_in_amount,
                txt_receipt_amount: vValue?.applied_amount,
                txt_disallow_amount: vValue?.write_of_amount ?? '',
                txt_service_tax: "",
                txt_service_tax_amount: "",
                on_account_tds_amount: vValue?.on_account_tds_amount
            })
        }

    }, [props?.ReceiptBillDetail, props?.SelectedBillData?.patient_id]);

    // console.log("ReceiptBillDetail", props?.ReceiptBillDetail, props?.ReceiptBillDetail?.on_account_tds_amount)
    const handleTdsPercentBlur = () => {


        const authorized =
            parseFloat(getValues("txt_authorized_bill_amount") || "0");

        const tdsPercent =
            parseFloat(getValues("txt_tds") || "0");

        const calcTdsAmount =
            (authorized * tdsPercent) / 100;
        const maxTdsAmount =
            parseFloat(getValues("on_account_tds_amount") || "0");
        if (calcTdsAmount > maxTdsAmount) {
            debugger;

            toast.error(
                `TDS Amount cannot be greater than on account TDS ${maxTdsAmount}`
            );

            setValue("txt_tds", "0.00");
            setValue("txt_tds_amount", "0.00");
            setValue(
                "txt_receipt_amount",
                authorized.toFixed(2)
            );

            return;
        }

        setValue(
            "txt_tds_amount",
            calcTdsAmount.toFixed(2)
        );

        const finalReceipt =
            authorized - calcTdsAmount;

        setValue(
            "txt_receipt_amount",
            finalReceipt.toFixed(2)
        );
    };

    const handleTdsAmountBlur = () => {

        const authorized =
            parseFloat(getValues("txt_authorized_bill_amount") || "0");

        const tdsAmount =
            parseFloat(getValues("txt_tds_amount") || "0");
        const maxTdsAmount =
            parseFloat(getValues("on_account_tds_amount") || "0");


        if (tdsAmount > maxTdsAmount) {

            toast.error(
                `TDS Amount cannot be greater than on account TDS ₹${maxTdsAmount}`
            );

            setValue("txt_tds", "0.00");
            setValue("txt_tds_amount", "0.00");
            setValue(
                "txt_receipt_amount",
                authorized.toFixed(2)
            );

            return;
        }

        const calcPercent =
            (tdsAmount / authorized) * 100;

        setValue(
            "txt_tds",
            calcPercent.toFixed(2)
        );

        const finalReceipt =
            authorized - tdsAmount;

        setValue(
            "txt_receipt_amount",
            finalReceipt.toFixed(2)
        );
    };

    const handleServiceTaxPercentBlur = () => {

        const tdsAmount =
            parseFloat(
                getValues("txt_tds_amount") || "0"
            );

        const serviceTaxPercent =
            parseFloat(
                getValues("txt_service_tax") || "0"
            );

        const calcServiceTaxAmount =
            (tdsAmount * serviceTaxPercent) / 100;

        setValue(
            "txt_service_tax_amount",
            calcServiceTaxAmount.toFixed(2)
        );
    };

    const handleServiceTaxBlur = () => {

        const tdsAmount =
            parseFloat(
                getValues("txt_tds_amount") || "0"
            );

        const serviceTaxAmount =
            parseFloat(
                getValues("txt_service_tax_amount") || "0"
            );

        const calcPercent =
            tdsAmount > 0
                ? (serviceTaxAmount / tdsAmount) * 100
                : 0;

        setValue(
            "txt_service_tax",
            calcPercent.toFixed(2)
        );
    };
    const handleDisAllowAmountBlur = () => {



        const DisAmount =
            parseFloat(getValues("txt_disallow_amount") || "0");
        const maxDisAmount =
            parseFloat(
                props?.ReceiptBillDetail?.on_account_write_of_amount || "0"
            );


        if (DisAmount > maxDisAmount) {

            toast.error(
                `Disallowd Amount cannot be greater than ${maxDisAmount}`
            );


            setValue(
                "txt_disallow_amount",
                DisAmount.toFixed(2)
            );

            return;
        }



        setValue(
            "txt_disallow_amount",
            DisAmount.toFixed(2)
        );
    };

    const handleAuthorizedAmountBlur = () => {
        const authorized =
            parseFloat(getValues("txt_authorized_bill_amount") || "0");

        const tdsPercent =
            parseFloat(getValues("txt_tds") || "0");

        const maxTdsAmount =
            parseFloat(getValues("on_account_tds_amount") || "0");

        const calcTdsAmount =
            (authorized * tdsPercent) / 100;

        if (calcTdsAmount > maxTdsAmount) {
            toast.error(
                `TDS Amount cannot be greater than on account TDS ${maxTdsAmount}`
            );

            setValue("txt_tds", "0.00");
            setValue("txt_tds_amount", "0.00");
            setValue(
                "txt_receipt_amount",
                authorized.toFixed(2)
            );

            return;
        }

        setValue(
            "txt_tds_amount",
            calcTdsAmount.toFixed(2)
        );

        const finalReceipt =
            authorized - calcTdsAmount;

        setValue(
            "txt_receipt_amount",
            finalReceipt.toFixed(2)
        );
    };
    // React.useEffect(() => {
    //     const authorized = parseFloat(watchAuthorized || "0");
    //     const tdsPercent = parseFloat(watchTdsPercent || "0");
    //     let tdsAmount = parseFloat(watchTdsAmount || "0");
    //     const serviceTaxPercent = parseFloat(watchServiceTaxPercent || "0");
    //     if (authorized > 0) {
    //         setValue("txt_receipt_amount", authorized.toFixed(2));
    //     }
    //     if (tdsPercent >= 0 && authorized >= 0) {
    //         const calcTdsAmount = (authorized * tdsPercent) / 100;


    //         // if (
    //         //     calcTdsAmount > 100
    //         //     // parseFloat(props?.ReceiptBillDetail?.on_account_tds_amount || 0)
    //         // ) {
    //         //     toast.error("TDS Amount cannot be greater than On Account TDS Amount");

    //         //     setValue("txt_tds_amount", "0.00");
    //         //     setValue("txt_tds", "0.00");
    //         //     return;
    //         // }
    //         if (calcTdsAmount > 100) {
    //             toast.error("TDS Amount cannot be greater than 100");

    //             // sirf amount reset karo
    //             setValue("txt_tds_amount", "100.00");

    //             return;
    //         }
    //         setValue("txt_tds_amount", calcTdsAmount.toFixed(2));

    //         const finalReceipt = authorized - calcTdsAmount;
    //         setValue("txt_receipt_amount", finalReceipt.toFixed(2));

    //         tdsAmount = calcTdsAmount;
    //     }

    //     if (tdsAmount >= 0 && authorized > 0 && !tdsPercent) {
    //         if (tdsAmount > 100) {
    //             toast.error("TDS Amount cannot be greater than 100");

    //             setValue("txt_tds_amount", "100.00");

    //             return;
    //         }
    //         const calcPercent = (tdsAmount / authorized) * 100;

    //         setValue("txt_tds", calcPercent.toFixed(2));

    //         const finalReceipt = authorized - tdsAmount;
    //         setValue("txt_receipt_amount", finalReceipt.toFixed(2));
    //     }

    //     if (serviceTaxPercent >= 0 && tdsAmount >= 0) {
    //         const calcServiceTaxAmount = (tdsAmount * serviceTaxPercent) / 100;

    //         setValue("txt_service_tax_amount", calcServiceTaxAmount.toFixed(2));
    //     }

    // }, [watchAuthorized, watchTdsPercent, watchTdsAmount, watchServiceTaxPercent, props?.ReceiptBillDetail]);
    React.useImperativeHandle(ref, () => ({
        getData: async () => {
            let isValidated = true;
            var param = defaultValue;
            await handleSubmit(
                (param1: IDefault) => {
                    param = {
                        ...param1,
                        dt_bill_date: param1.dt_bill_date ? FormatDateTIME(param1.dt_bill_date) : null,
                    };
                },
                (param: FieldErrors<IDefault>) => {
                    isValidated = false;
                    const fieldError = Object.keys(param)[0] as unknown as IDefault;
                    const eProperty = fieldError as unknown as keyof FieldErrors<IDefault>;
                    toast.error(param[eProperty]?.message);
                }
            )();
            return { isValidated, param };
        },
        clearAll: async () => {
            setFocus("txt_authorized_bill_amount")
            reset({ ...defaultValue });
            setPatientsDetail(undefined)
        }

    }), []);
    return (
        <FormProvider {...formMethods}>
            <LayoutSet1 title={tab_money_receipt_adjustment_sponser_bill_settlement?.tab_display_name_1}
                widgetIcon={<PaymentSharpIcon sx={{ color: '#007475' }}></PaymentSharpIcon>}>
                <Grid container sx={containerSpacing2CSS}>
                    <Grid sm={12} xs={12}>
                        {/* <LayoutSet1 title='Sponser Details'> */}
                        {props?.SelectedBillData?.patient_encounter_id > 0 ? (
                            <LayoutSet2 sx={{ height: "unset", margin: "unset" }}
                                title={Number(patientDetail?.patient_id) > 0 ? patientDetail?.patient_name : "Patient Details"}
                                subtitle={
                                    <>
                                        {patientDetail?.admission_number && (
                                            <React.Fragment>
                                                <Tooltip arrow title={"Admission Number"}>
                                                    <span style={{ fontWeight: "bold" }}>{patientDetail?.admission_number}</span>
                                                </Tooltip>
                                                {" "}
                                                ( <Tooltip arrow title={"Admission Date"}>
                                                    <span style={{ fontWeight: "bold" }}>{patientDetail?.admission_date}</span>
                                                </Tooltip>)
                                            </React.Fragment>
                                        )}

                                        {patientDetail?.customer_number && (
                                            <>
                                                {" | "}
                                                <Tooltip arrow title={"Company Name"}>
                                                    <Typography>
                                                        <span style={{ fontWeight: "bold" }}>{patientDetail?.customer_name}</span>
                                                        {" "}
                                                        (<span style={{ fontWeight: "bold" }}>{patientDetail?.customer_number}</span>)
                                                    </Typography>
                                                </Tooltip>

                                            </>
                                        )}

                                        {patientDetail?.bed_number && (
                                            <>
                                                {" | "}
                                                <Tooltip arrow title={"Bed Number ( Category )"}>
                                                    <Typography>
                                                        <span style={{ fontWeight: "bold" }}>{patientDetail?.bed_number}</span>
                                                        {" "}
                                                        (<span style={{ fontWeight: "bold" }}>{patientDetail?.facility_name}</span>)
                                                    </Typography>

                                                </Tooltip>

                                            </>
                                        )}
                                    </>
                                }
                                widgetIcon={(patientDetail?.gender?.toUpperCase() == "MALE") ? (<SVG_Male_Icon fontColor="#077263" />) : (patientDetail?.gender?.toUpperCase() == "FEMALE") ? (
                                    <SVG_Female_Icon fontColor="#077263" />) : (!patientDetail?.gender) ? (<Image width={20} height={20} alt="Patient" src="/images/patient_img.svg" />) : (<Image width={20} height={20} alt="Patient" src="/images/patient_img.svg" />)}
                            >
                                <Fds_patient_admitted_details_segment1
                                    patient_id={props?.SelectedBillData?.patient_id}
                                    patient_encounter_id={props?.SelectedBillData?.patient_encounter_id}
                                    handleGetpatientDetail={handleGetpatientDetail}
                                ></Fds_patient_admitted_details_segment1>
                            </LayoutSet2>) : (
                            <LayoutSet2 sx={{ height: "unset", margin: "unset" }}
                                title={Number(patientDetail?.patient_id) > 0 ? patientDetail?.patient_name : "Patient Details"}
                                subtitle={
                                    <>
                                        <Typography>
                                            {patientDetail?.registration_number && (
                                                <Tooltip arrow title={"Registration Number"}>
                                                    <span>{patientDetail?.registration_number}</span>
                                                </Tooltip>
                                            )}
                                            {patientDetail?.registration_date && (
                                                <>
                                                    {" | "}
                                                    <Tooltip arrow title={"Registration Date"}>
                                                        <span>{patientDetail?.registration_date}</span>
                                                    </Tooltip>
                                                </>
                                            )}
                                            {patientDetail?.billing_number && (
                                                <>
                                                    {" | "}
                                                    <Tooltip arrow title={"Billing Number"}>
                                                        <span>{patientDetail?.billing_number}</span>
                                                    </Tooltip>
                                                </>
                                            )}
                                        </Typography>

                                    </>
                                }
                                widgetIcon={(patientDetail?.gender?.toUpperCase() == "MALE") ? (<SVG_Male_Icon fontColor="#077263" />) : (patientDetail?.gender?.toUpperCase() == "FEMALE") ? (
                                    <SVG_Female_Icon fontColor="#077263" />) : (!patientDetail?.gender) ? (<Image width={20} height={20} alt="Patient" src="/images/patient_img.svg" />) : (<Image width={20} height={20} alt="Patient" src="/images/patient_img.svg" />)}
                            >
                                <Fds_patient_registration_details_segment2
                                    handleGetpatientDetail={
                                        handleGetpatientDetail
                                    }
                                    patient_id={props?.SelectedBillData?.patient_id}
                                    isSpouseSectionVisible={true}
                                />
                            </LayoutSet2>
                        )}



                    </Grid>
                    {columns?.dt_bill_date?.column_visibility && (
                        <Grid sm={1.7} xs={12}>
                            <DatePickerRF name="dt_bill_date" label={"Date"} disabled>
                            </DatePickerRF>
                        </Grid>
                    )}
                    {/* {columns?.txt_bill_no?.column_visibility && (
                        <Grid sm={3} xs={12}>
                            <InputRF name="txt_bill_no" label={columns?.txt_bill_no?.column_display_name_1} disabled>
                            </InputRF>
                        </Grid>
                    )}
                    {columns?.txt_adm_no?.column_visibility && (
                        <Grid sm={3} xs={12}>
                            <InputRF name="txt_adm_no" label={columns?.txt_adm_no?.column_display_name_1} disabled>
                            </InputRF>
                        </Grid>
                    )} */}
                    {columns?.txt_authorized_bill_amount?.column_visibility && (
                        <Grid sm={1.9} xs={12}>
                            <InputRF name="txt_authorized_bill_amount"
                                thousand_separator
                                allow_leading_zeros="true"
                                variant="outlined"
                                autoComplete='off'
                                onBlur={handleAuthorizedAmountBlur}
                                label={columns?.txt_authorized_bill_amount?.column_display_name_1}
                                disabled={props?.SelectedBillData?.patient_id > 0 ? false : true}>
                            </InputRF>
                        </Grid>
                    )}
                    {columns?.txt_tds?.column_visibility && (
                        <Grid sm={0.7} xs={12}>
                            <InputRF name="txt_tds" label={columns?.txt_tds?.column_display_name_1}
                                onBlur={handleTdsPercentBlur}
                                disabled={props?.SelectedBillData?.patient_id > 0 ? false : true} >
                            </InputRF>
                        </Grid>
                    )}
                    {columns?.txt_tds_amount?.column_visibility && (
                        <Grid sm={1.7} xs={12}>
                            <InputRF name="txt_tds_amount"
                                thousand_separator
                                allow_leading_zeros="true"
                                variant="outlined"
                                autoComplete='off'
                                onBlur={handleTdsAmountBlur}
                                label={columns?.txt_tds_amount?.column_display_name_1} disabled={props?.SelectedBillData?.patient_id > 0 ? false : true}>
                            </InputRF>
                        </Grid>
                    )}
                    {columns?.txt_receipt_amount?.column_visibility && (
                        <Grid sm={1.7} xs={12}>
                            <InputRF name="txt_receipt_amount"
                                thousand_separator
                                allow_leading_zeros="true"
                                variant="outlined"
                                autoComplete='off'
                                label={columns?.txt_receipt_amount?.column_display_name_1} disabled={props?.SelectedBillData?.patient_id > 0 ? false : true}>
                            </InputRF>
                        </Grid>
                    )}
                    {columns?.txt_disallow_amount?.column_visibility && (
                        <Grid sm={1.7} xs={12}>
                            <InputRF name="txt_disallow_amount"
                                thousand_separator
                                allow_leading_zeros="true"
                                variant="outlined"
                                onBlur={handleDisAllowAmountBlur}
                                autoComplete='off'
                                label={columns?.txt_disallow_amount?.column_display_name_1} disabled={props?.SelectedBillData?.patient_id > 0 ? false : true}>
                            </InputRF>
                        </Grid>
                    )}
                    {/* {columns?.ddl_disallow_amount?.column_visibility && (
                        <Grid sm={3} xs={12}>
                            <InputRF name="txt_disallow_amount" label={columns?.ddl_disallow_amount?.column_display_name_1} >
                            </InputRF>
                        </Grid>
                    )} */}
                    {columns?.txt_service_tax?.column_visibility && (
                        <Grid sm={0.7} xs={12}>
                            <InputRF name="txt_service_tax"
                                // thousand_separator
                                // allow_leading_zeros="true"
                                variant="outlined"
                                autoComplete='off'
                                label={"Tax %"}
                                onBlur={handleServiceTaxPercentBlur}
                                disabled={props?.SelectedBillData?.patient_id > 0 ? false : true}>
                            </InputRF>
                        </Grid>
                    )}
                    {columns?.txt_service_tax_amount?.column_visibility && (
                        <Grid sm={1.7} xs={12}>
                            <InputRF name="txt_service_tax_amount"
                                thousand_separator
                                allow_leading_zeros="true"
                                variant="outlined"
                                autoComplete='off'
                                onBlur={handleServiceTaxBlur}
                                label={"Service Tax Amt."} disabled={props?.SelectedBillData?.patient_id > 0 ? false : true}>
                            </InputRF>
                        </Grid>
                    )}
                    {/* {columns?.ddl_treate_disallow_amt_as?.column_visibility && (
                        <Grid sm={3.5} xs={12}>
                            <SelectRF name="ddl_treate_disallow_amt_as"
                                label={columns?.ddl_treate_disallow_amt_as?.column_display_name_1} disabled={props?.SelectedBillData?.patient_id > 0 ? false : true}>
                                <Option value={null}>--Select--</Option>
                                {TreatDiscount?.map((data: IQuickCode) => (
                                    <Option key={data.value} value={data.value}>
                                        {data.description}
                                    </Option>
                                ))}
                            </SelectRF>
                        </Grid>
                    )} */}
                    {Number(watchDisallow) > 0 && (
                        <>
                            <Grid xs={12}>
                                <Divider >Treat Disallow Amount As</Divider></Grid>
                            <Grid sm={2} xs={12}>
                                <InputRF name="txt_hospital_discount"
                                    thousand_separator
                                    allow_leading_zeros="true"
                                    variant="outlined"
                                    autoComplete='off'
                                    label={"Hospital Discount"} disabled={props?.SelectedBillData?.patient_id > 0 ? false : true}>
                                </InputRF>
                            </Grid>
                            <Grid sm={2} xs={12}>
                                <InputRF name="txt_disallowed_discount"
                                    thousand_separator
                                    allow_leading_zeros="true"
                                    variant="outlined"
                                    autoComplete='off'
                                    label={"Disallowed Discount"} disabled={props?.SelectedBillData?.patient_id > 0 ? false : true}>
                                </InputRF>
                            </Grid>
                        </>
                    )}

                </Grid>
            </LayoutSet1>
        </FormProvider>
    )
}
export default React.memo(Bms_money_receipt_adjustment_sponser_bill_settlement_sgm);
Bms_money_receipt_adjustment_sponser_bill_settlement_sgm.displayName = "Bms_money_receipt_adjustment_sponser_bill_settlement_sgm"