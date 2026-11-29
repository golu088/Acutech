"use client";
import * as React from "react";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import { Box, Button, Grid, ListItemDecorator, Option, Stack, Tooltip, Typography } from "@mui/joy";
import InfoIcon from "@mui/icons-material/Info";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import PaymentsIcon from "@mui/icons-material/Payments";
import { containerSpacing2CSS, inputStartDecorator1CSS } from "@acutech_appearance/customStyle";
import ToggleButtonGroupRF from "@acutech_lib/ToggleButtonGroupRF";
import CreditCardIcon from "@mui/icons-material/CreditCard";
import PaymentIcon from "@mui/icons-material/Payment";
import QrCodeIcon from "@mui/icons-material/QrCode";
import AccountBalanceIcon from "@mui/icons-material/AccountBalance";
import SelectRF from "@acutech_lib/SelectRF";
import DatePickerRF from "@acutech_lib/DatePickerRF";
import InputRF from "@acutech_lib/InputRF";
import TextAreaRF from "@acutech_lib/TextAreaRF";
import SwitchRF from "@acutech_lib/SwitchRF";
import { GetAllBanksEP } from "@acutech_WEP_GLOBAL/SYM/sym_banksWEB/sym_banksWEB";
import { useQuery } from "@tanstack/react-query";
import { iconSize_15px } from "@acutech_appearance/iconSize";
import { IMReceiptDetails } from "./bms_money_receipts_section";
import { GetCommonValueEP } from "@acutech_WEP_GLOBAL/BMS/bms_commonsWEB/bms_commonsWEB";
import { IMoneyReceiptFormTabDetails } from "./Ibms_money_receipts_segment";
import CurrencyRupeeIcon from '@mui/icons-material/CurrencyRupee';
import { toast } from "react-toastify";
import * as allVs from "@acutech_utils/validationSchema";
import { GetQuickCodesEP } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/sym_quick_codesWEB";
import Loader2 from "../../../../_Layouts/Loader2";
import TimePickerRF from "@acutech_lib/TimePickerRF";
import { subMinutes } from "date-fns";
interface IProps {
    handleOnNewSave: () => Promise<void>
    tab_payment_details_new?: IMoneyReceiptFormTabDetails
    watchBillHeaderId?: number;
    receiptId?: number;
    mReceiptDetails?: IMReceiptDetails;
    updateProperties?: boolean
    navigatorProperty?: boolean
    toogleType: string;
    isLoading?: boolean;
    profileMap: Record<string, string>
}
interface IinitValue {
    tgl_recipt_mode?: string
    ddl_mode_type?: string | null
    txt_bank_name?: string | number | null
    txt_branch_name?: string | number | null
    txt_cheque_number?: string | number | null;
    dt_cheque_date?: Date | null;
    ddl_deposite_to_id?: string | number | null;
    swt_narration?: boolean;
    txt_narration_description?: string;
    txt_amount?: number | string | null,
    txt_billing_amount?: number | string | null,
    txt_paid_amount?: number | string | null,
    txt_dues_amount?: number | string | null,
    txt_demand_draft_number?: string,
    dt_demand_draft_date?: Date | null,
    txt_transaction_number?: string | number | null;
    txt_card_number?: string | number | null,
    dt_expiry_date?: Date | string | null,
    txt_upi_id?: string | number | null,
    receipt_mode_id?: number | null,
    dt_received_date_time?: Date | null
    txt_received_amount?: number | null
    receipt_mode?: string | null;
    receipt_bill_id?: number | null
    txt_balance_amount?: number | string | null;
    dt_received_time?: Date | null;
    dt_received_date?: Date | null;


    txt_authorized_bill_amt?: number | null | undefined;
    txt_tds?: number | null;
    ddl_tds?: string;
    txt_actual_received?: number | null;
    txt_disallow_amount?: number | null;
    txt_tax_on_tds?: number | null;
    ddl_tax_on_tds?: string;
    txt_adjust_amt?: number | null;
    txt_onAccount_amount?: number | null;
    txt_remarks?: string;
    txt_tds_in_percent?: number | null;
    txt_tds_in_amount?: number | null;
    txt_tds_service_tax_in_percent?: number | null;
    txt_tds_service_tax_in_amount?: number | null;
}

const initValue: IinitValue = {
    tgl_recipt_mode: "Receipt Mode",
    ddl_mode_type: "Cash",
    txt_bank_name: "",
    txt_branch_name: "",
    txt_cheque_number: "",
    dt_cheque_date: null,
    ddl_deposite_to_id: null,
    swt_narration: true,
    txt_narration_description: "",
    txt_amount: '',
    txt_billing_amount: '',
    txt_paid_amount: '',
    txt_dues_amount: '',
    txt_demand_draft_number: "",
    dt_demand_draft_date: null,
    txt_transaction_number: "",
    txt_card_number: null,
    dt_expiry_date: null,
    txt_upi_id: null,
    receipt_mode_id: null,
    dt_received_date_time: new Date,
    txt_received_amount: null,
    receipt_mode: '',
    txt_balance_amount: null,

    txt_authorized_bill_amt: null,
    txt_tds: null,
    ddl_tds: "",
    txt_actual_received: null,
    txt_disallow_amount: null,
    txt_tax_on_tds: null,
    ddl_tax_on_tds: "",
    txt_adjust_amt: null,
    txt_onAccount_amount: null,
    txt_tds_in_percent: null,
    txt_tds_in_amount: null,
    txt_tds_service_tax_in_percent: null,
    txt_tds_service_tax_in_amount: null,
    dt_received_time: new Date(),
    dt_received_date: new Date()
};
// const Terminal: any[] = [{ "value": "Terminal1", "code": "Terminal1" }, { "value": "Terminal2", "code": "Terminal2" }]
// const toogletype: any[] = [{ "value": "Receipt Mode", "code": "Receipt Mode" }, { "value": "Payment Getway", "code": "Payment Getway" }, { "value": "POS Terminal", "code": "POS Terminal" }]
// const paymentMode: any[] = [
//     {
//         id: 1,
//         value: "Cash",
//         icon: " ₹ ",
//         code: "CH",
//     },
//     {
//         id: 2,
//         value: "Cheque",
//         icon: <PaymentIcon sx={{ ...iconSize_15px }} />,
//         code: "CQ",
//     },

//     {
//         id: 3,
//         value: "QR/UPI",
//         icon: <QrCodeIcon sx={{ ...iconSize_15px }} />,
//         code: "QR",
//     },
//     {
//         id: 4,
//         value: "Credit/Debit Card",
//         icon: <CreditCardIcon sx={{ ...iconSize_15px }} />,
//         code: "CC",
//     },
//     {
//         id: 5,
//         value: "Demand Draft",
//         icon: <PaymentIcon sx={{ ...iconSize_15px }} />,
//         code: "DD",
//     },

//     {
//         id: 6,
//         value: "Net Banking",
//         icon: <AccountBalanceIcon sx={{ ...iconSize_15px }} />,
//         code: "NB",
//     },
//     // {
//     //     id: 7,
//     //     value: "Payment Gatway(Razorpay)",
//     //     icon: <AccountBalanceIcon sx={{ ...iconSize_15px }} />,
//     //     code: "PAYGATWAY",
//     // },
// ];
const GetWay: any[] = [
    {
        id: 7,
        value: "Payment Gatway(Razorpay)",
        icon: <AccountBalanceIcon sx={{ ...iconSize_15px }} />,
        code: "PAYGATWAY",
    },
];
type AdditionalFieldType = "AMOUNT" | "AUTHORIZEDAMT" | "DEPOSITE_TO";
const Bms_money_receipt_bill_details = ({
    tab_payment_details_new,
    handleOnNewSave,
    receiptId,
    watchBillHeaderId,
    mReceiptDetails,
    updateProperties,
    navigatorProperty,
    toogleType,
    isLoading,
    profileMap,
    ref,
}: IProps & {
    ref?: React.RefObject<unknown>;
}) => {
    const columns = tab_payment_details_new?.columns;
    const [minAllowedTime, setMinAllowedTime] = React.useState<Date | undefined>(undefined);
    const formMethods = useForm({
        defaultValues: initValue,
    });
    // console.log("mReceiptDetails11111", mReceiptDetails)
    const {
        handleSubmit,
        watch,
        setValue,
        clearErrors,
        reset,
        getValues,
        formState: { isValid: fromIsValid },
        setFocus,
    } = formMethods;
    const toggle = watch("tgl_recipt_mode");
    const mode = watch("ddl_mode_type");
    const watchedValues = watch([
        "txt_authorized_bill_amt",
        "txt_tds",
        "ddl_tds",
        "txt_tax_on_tds",
        "ddl_tax_on_tds",
        "ddl_mode_type"
    ]);
    const [tdsDisplayValue, setTdsDisplayValue] = React.useState("");
    const [TaxtdsDisplayValue, setTaxtdsDisplayValue] = React.useState("");

    const narrationWatch = watch("swt_narration");
    const { data: GetAllBanks } = useQuery({
        queryKey: ["Allbank", mode],
        queryFn: async () => {

            const type = mode === "Cash" ? "cash" : "cashless"
            return await GetAllBanksEP(
                0,
                true,
                5,
                1,
                JSON.stringify({ used_for: "BILL", account_type: type, })
            );
        },
    });
    const { data: GetAllMode } = useQuery({
        queryKey: ["AllMode", toggle],
        queryFn: async () => {
            return await GetCommonValueEP(
                toggle === "POS Terminal" ? "RECEIPT_POS_TERMINAL" : "RECEIPT_MODE",
                true,
                5,
                1,
            );
        },
    });
    const { data: getTdsType } = useQuery({
        queryKey: ["getTDSTypeKey"],
        queryFn: async () => {
            return await GetQuickCodesEP("FMS_TDS_APPLIED_TYPE", true, 5, 1);
        },
    });
    const iconMappingByCode: any = {
        Cash: <CurrencyRupeeIcon sx={{ ...iconSize_15px }} />,
        Cheque: <PaymentIcon sx={{ ...iconSize_15px }} />,
        UPI: <QrCodeIcon sx={{ ...iconSize_15px }} />,
        "Credit Card": <CreditCardIcon sx={{ ...iconSize_15px }} />,
        "Debit Card": <CreditCardIcon sx={{ ...iconSize_15px }} />,
        "Demand Draft": <PaymentIcon sx={{ ...iconSize_15px }} />,
        "Net Banking": <AccountBalanceIcon sx={{ ...iconSize_15px }} />,
        "Swipe": <CreditCardIcon sx={{ ...iconSize_15px }} />,
        "Contactless": <CreditCardIcon sx={{ ...iconSize_15px }} />,
        "QR": <QrCodeIcon sx={{ ...iconSize_15px }} />,
    };


    const modifiedModeList = React.useMemo(() =>
        GetAllMode?.data
            ?.filter((item: any) => item?.receipt_mode_code !== null)
            ?.map((item: any) => ({
                ...item,
                icon: iconMappingByCode[item.receipt_mode_code] ?? null,
            })),
        [GetAllMode?.data]);

    const paymentMode = modifiedModeList;
    const getMinAllowedTime = (baseTime: Date, backRestrictionRaw: string | undefined): Date | undefined => {
        if (!backRestrictionRaw) return undefined;

        if (backRestrictionRaw === "No") return undefined;
        if (backRestrictionRaw === "Yes") return undefined;

        const minutes = Number(backRestrictionRaw);
        if (!isNaN(minutes)) {
            return subMinutes(baseTime, minutes);
        }
        return undefined;
    };

    // const getMinAllowedTime = (): Date | undefined => {
    //     // const backRestriction = String(60)
    //     const backRestriction = String(profileMap?.["MONEY_RECEIPT_BACK_TIME_RESTRICTION"]);

    //     if (!backRestriction) return undefined;
    //     if (backRestriction === "No") return new Date();
    //     if (backRestriction === "Yes") return undefined;

    //     const minutes = Number(backRestriction);
    //     if (!isNaN(minutes)) {
    //         return subMinutes(new Date(), minutes);
    //     }
    //     return undefined;
    // };

    // const minAllowedTime = getMinAllowedTime();


    const toogletype = React.useMemo(() => {
        const fValue = columns?.tgl_recipt_mode?.column_filter_values;
        const filterOption: [{ value: string, code: string }] = fValue && fValue !== "" ? JSON.parse(fValue) : undefined;
        return filterOption;
    }, [columns?.tgl_recipt_mode?.column_filter_values]);
    const Terminal = React.useMemo(() => {
        const fValue = columns?.ddl_pos_terminal?.column_filter_values;
        const filterOption: [{ value: string, code: string }] = fValue && fValue !== "" ? JSON.parse(fValue) : undefined;
        return filterOption;
    }, [columns?.ddl_pos_terminal?.column_filter_values]);
    React.useEffect(() => {
        if (columns?.tgl_recipt_mode?.column_default_value) {
            setValue("tgl_recipt_mode", columns.tgl_recipt_mode.column_default_value);
        }
        let timer: NodeJS.Timeout;

        if (toogleType === "corporate") {
            setValue("swt_narration", false);
            timer = setTimeout(() => {
                setValue("swt_narration", false);
            }, 200);
        } else {
            if (columns?.swt_narration?.column_default_value) {
                timer = setTimeout(() => setValue("swt_narration", true), 200);
            } else {
                setValue("swt_narration", false);
            }
        }
        return () => clearTimeout(timer)
    }, [columns, toogleType])


    React.useEffect(() => {
        debugger;
        if (!mReceiptDetails) return;



        const baseTime = mReceiptDetails?.dt_received_date_time
            ? new Date(mReceiptDetails.dt_received_date_time)
            : new Date();

        const raw = String(profileMap?.["MONEY_RECEIPT_BACK_TIME_RESTRICTION"] ?? "");
        const isNumber = !isNaN(Number(raw));

        let minTime: Date | undefined = undefined;
        if (isNumber) {
            minTime = getMinAllowedTime(baseTime, raw);
        }
        setMinAllowedTime(minTime);


        const tdsAmount = Number(mReceiptDetails?.txt_tds_in_amount) || 0;
        const tdsPercent = Number(mReceiptDetails?.txt_tds_in_percent) || 0;

        const taxAmount = Number(mReceiptDetails?.txt_tds_service_tax_in_amount) || 0;
        const taxPercent = Number(mReceiptDetails?.txt_tds_service_tax_in_percent) || 0;

        let ddlTds = "PERCENT";
        let txtTds = tdsPercent;
        if (tdsAmount > 0 && tdsPercent === 0) {
            ddlTds = "AMOUNT";
            txtTds = tdsAmount;
        }

        let ddlTaxOnTds = "PERCENT";
        let txtTaxOnTds = taxPercent;
        if (taxAmount > 0 && taxPercent === 0) {
            ddlTaxOnTds = "AMOUNT";
            txtTaxOnTds = taxAmount;
        }
        const cashAccount = (GetAllBanks?.data ?? [])
            .flatMap((bank: any) => bank?.account_lists || [])
            .find((acc: any) => acc?.account_number === "CASH");
        const currentMode = getValues("ddl_mode_type");
        if (receiptId && receiptId > 0) {
            const fullDateTime = mReceiptDetails?.dt_received_date_time
                ? new Date(mReceiptDetails.dt_received_date_time)
                : new Date();

            const onlyDate = new Date(
                fullDateTime.getFullYear(),
                fullDateTime.getMonth(),
                fullDateTime.getDate()
            );

            const onlyTime = new Date(
                1970, 0, 1,
                fullDateTime.getHours(),
                fullDateTime.getMinutes(),
                fullDateTime.getSeconds()
            );

            reset({
                tgl_recipt_mode: "Receipt Mode",
                ddl_mode_type: mReceiptDetails?.receipt_mode,
                txt_bank_name: mReceiptDetails?.bank_name || mReceiptDetails?.txt_bank_name || '',
                txt_branch_name: mReceiptDetails?.txt_branch_name ?? '',
                txt_cheque_number: mReceiptDetails?.instrument_number ?? '',
                dt_cheque_date:
                    mReceiptDetails?.instrument_date &&
                        !isNaN(new Date(mReceiptDetails.instrument_date).getTime())
                        ? new Date(mReceiptDetails.instrument_date)
                        : null,
                ddl_deposite_to_id: mReceiptDetails?.ddl_deposite_to_id,
                swt_narration: mReceiptDetails?.swt_narration ?? true,
                txt_narration_description: mReceiptDetails?.txt_narration_description ?? "",
                txt_amount: mReceiptDetails?.txt_received_amount ?? null,
                txt_billing_amount: mReceiptDetails?.invoice_amt ?? null,
                txt_paid_amount: mReceiptDetails?.paid_amt ?? null,
                txt_dues_amount: mReceiptDetails?.dues_amt ?? null,
                txt_demand_draft_number: mReceiptDetails?.instrument_number ?? '',
                dt_demand_draft_date:
                    mReceiptDetails?.instrument_date &&
                        !isNaN(new Date(mReceiptDetails.instrument_date).getTime())
                        ? new Date(mReceiptDetails.instrument_date)
                        : null,
                dt_expiry_date:
                    mReceiptDetails?.dt_expiry_date &&
                        !isNaN(new Date(mReceiptDetails.dt_expiry_date).getTime())
                        ? new Date(mReceiptDetails.dt_expiry_date)
                        : null,
                txt_transaction_number: mReceiptDetails?.instrument_number ?? '',
                txt_card_number: mReceiptDetails?.txt_card_number ?? null,
                dt_received_date_time: mReceiptDetails?.dt_received_date_time
                    ? new Date(mReceiptDetails?.dt_received_date_time)
                    : new Date(),
                txt_upi_id: mReceiptDetails?.txt_upi_id ?? '',
                txt_received_amount: mReceiptDetails?.txt_received_amount,
                receipt_mode: mReceiptDetails?.receipt_mode,
                receipt_mode_id: mReceiptDetails?.receipt_mode_id ?? null,
                receipt_bill_id: mReceiptDetails?.receipt_bill_id,
                txt_authorized_bill_amt: mReceiptDetails?.txt_authorized_bill_amt,
                txt_actual_received: mReceiptDetails?.txt_actual_received || mReceiptDetails?.txt_received_amount,
                ddl_tds: ddlTds,
                txt_tds: txtTds,
                txt_tds_in_amount: mReceiptDetails?.txt_tds_in_amount,
                txt_tds_in_percent: mReceiptDetails?.txt_tds_in_percent,
                txt_onAccount_amount: mReceiptDetails?.on_account_amount,
                ddl_tax_on_tds: ddlTaxOnTds,
                txt_tax_on_tds: txtTaxOnTds,
                txt_tds_service_tax_in_percent: mReceiptDetails?.txt_tds_service_tax_in_percent,
                txt_tds_service_tax_in_amount: mReceiptDetails?.txt_tds_service_tax_in_amount,
                txt_disallow_amount: mReceiptDetails?.txt_disallow_amount ?? 0,
                txt_adjust_amt: (Number(mReceiptDetails?.txt_received_amount || 0) - Number(mReceiptDetails?.on_account_amount || 0)),
                txt_balance_amount: mReceiptDetails?.balance_amount ?? null,
                dt_received_date: onlyDate,
                dt_received_time: onlyTime,
            });
            // setFocus("txt_amount");
        } else if (receiptId === 0 && watchBillHeaderId && watchBillHeaderId > 0) {
            if (isNumber) {
                minTime = getMinAllowedTime(baseTime, raw);
            }
            // const minTime = getMinAllowedTime(new Date(), backRestrictionRaw);
            setMinAllowedTime(minTime);



            reset({
                ...initValue,
                ddl_deposite_to_id: cashAccount?.bank_account_id,
                dt_received_date: new Date(),
                dt_received_time: new Date(),
                tgl_recipt_mode: "Receipt Mode",
                ddl_mode_type: currentMode || mReceiptDetails?.receipt_mode || 'Cash',
                txt_billing_amount: mReceiptDetails?.invoice_amt ?? null,
                txt_paid_amount: mReceiptDetails?.paid_amt ?? null,
                txt_dues_amount: mReceiptDetails?.dues_amt ?? null,
                txt_balance_amount: mReceiptDetails?.balance_amount ?? null,
                swt_narration: true,
                txt_amount: null,

            });
            requestAnimationFrame(() => {
                setFocus("txt_amount");
            });

        } else {
            reset({ ...initValue, ddl_deposite_to_id: cashAccount?.bank_account_id, ddl_mode_type: currentMode || 'Cash', });
        }

    }, [mReceiptDetails, receiptId, setFocus, profileMap,]);

    React.useEffect(() => {
        const invoiceNo = mReceiptDetails?.txt_bill_no;
        const transactionText = mode === "Cash" ? "" : "TRANSACTION NO. ";
        const narration = `BEING ${mode?.toUpperCase()} AMOUNT RECEIVED AS ADVANCE TOWARDS HOSPITALISATION CHARGES ${transactionText}INVOICE NO ${invoiceNo ?? ''}`;
        if (narrationWatch === true && toogleType !== "") {
            setValue("txt_narration_description", narration);
        }
        else {
            setValue("txt_narration_description", '');
        }

    }, [narrationWatch, mode, mReceiptDetails?.txt_bill_no, setValue, toogleType]);
    // console.log("WatchNarration", narrationWatch);
    const receiptMode = React.useMemo(() => {
        return paymentMode?.find(
            (x: { receipt_mode_id: number; receipt_mode_code: string }) => x.receipt_mode_code === mode
        );
    }, [paymentMode, mode, toogleType]);






    React.useEffect(() => {
        if (receiptMode && mode) {
            setValue("receipt_mode_id", receiptMode?.receipt_mode_id ?? null);
        }
    }, [receiptMode, mode]);
    const fieldValidations = React.useCallback(
        (Flag: AdditionalFieldType) => {
            const defaultReturn = undefined;
            switch (Flag) {
                case "AMOUNT": {
                    return columns?.txt_amount?.column_visibility
                        ? {
                            ...allVs[
                                columns?.txt_amount
                                    ?.column_validation_schema_name as "vsCheckLength"
                            ](
                                columns?.txt_amount?.column_display_name_1,
                                columns?.txt_amount?.column_not_null
                            ),
                        }
                        : defaultReturn;
                }
                case "AUTHORIZEDAMT": {
                    return columns?.txt_authorized_bill_amt?.column_visibility
                        ? {
                            ...allVs[
                                columns?.txt_authorized_bill_amt
                                    ?.column_validation_schema_name as "vsCheckLength"
                            ](
                                columns?.txt_authorized_bill_amt?.column_display_name_1,
                                columns?.txt_authorized_bill_amt?.column_not_null
                            ),
                        }
                        : defaultReturn;
                }
                case "DEPOSITE_TO": {
                    return columns?.ddl_deposite_to_id?.column_visibility
                        ? {
                            ...allVs[
                                columns?.ddl_deposite_to_id
                                    ?.column_validation_schema_name as "vsCheckLength"
                            ](
                                columns?.ddl_deposite_to_id?.column_display_name_1,
                                columns?.ddl_deposite_to_id?.column_not_null
                            ),
                        }
                        : defaultReturn;
                }
            }
        },
        [columns]
    );
    // React.useEffect(() => {
    //     debugger;
    //     if (mode === "Cash") {
    //         setValue("ddl_deposite_to_id", 8);
    //         setValue("receipt_mode_id", receiptMode?.receipt_mode_id ?? null);
    //     }

    // }, [mode,]);
    React.useEffect(() => {
        if (mode === "Cash" && GetAllBanks?.data?.length) {

            const flattenedAccounts = GetAllBanks?.data
                .flatMap((bank: any) => bank?.account_lists || []);

            const cashAccount = flattenedAccounts?.[0];

            if (cashAccount) {
                setValue("ddl_deposite_to_id", cashAccount?.bank_account_id, {
                    shouldDirty: false,
                    shouldTouch: false,
                });
            }

            setValue("receipt_mode_id", receiptMode?.receipt_mode_id ?? null);
        }
    }, [mode, GetAllBanks, setValue]);
    React.useEffect(() => {
        const vValues = getValues();

        const billAmt = Number(vValues?.txt_authorized_bill_amt);
        const tdsInput = Number(vValues?.txt_tds);

        if (!billAmt) return;

        let tdsAmount = 0;
        let tdsPercent = 0;


        if (vValues?.ddl_tds === "PERCENT") {
            tdsPercent = tdsInput;
            tdsAmount = (billAmt * tdsPercent) / 100;
            setTdsDisplayValue(`₹ ${tdsAmount?.toFixed(2)}`);
        }

        if (vValues?.ddl_tds === "AMOUNT") {
            tdsAmount = tdsInput;
            tdsPercent = (tdsAmount / billAmt) * 100;
            setTdsDisplayValue(`${tdsPercent.toFixed(2)}%`);
        }

        const actualReceived = billAmt - tdsAmount;

        setValue("txt_actual_received", actualReceived);
        setValue("txt_tds_in_amount", tdsAmount);
        setValue("txt_tds_in_percent", tdsPercent);
        let taxPercent = 0;
        let taxAmount = 0;

        if (vValues?.ddl_tax_on_tds === "PERCENT") {
            taxPercent = Number(vValues?.txt_tax_on_tds);
            taxAmount = (tdsAmount * taxPercent) / 100;
            setTaxtdsDisplayValue(`₹ ${taxAmount.toFixed(2)}`)
        }

        if (vValues?.ddl_tax_on_tds === "AMOUNT") {
            taxAmount = Number(vValues?.txt_tax_on_tds);
            taxPercent = (taxAmount / tdsAmount) * 100;
            setTaxtdsDisplayValue(`${taxPercent.toFixed(2)}%`);
        }

        setValue("txt_tds_service_tax_in_percent", taxPercent);
        setValue("txt_tds_service_tax_in_amount", taxAmount);

    }, [watchedValues, tdsDisplayValue]);


    // React.useEffect(() => {
    //     if (!toggle) return;
    //     const currentMode = getValues("ddl_mode_type");

    //     if (!currentMode) {
    //         setValue("ddl_mode_type", "Cash");
    //     }
    // }, [toggle]);
    React.useImperativeHandle(ref, () => ({
        getData: async () => {
            let isValidated = true;
            let params: IinitValue = initValue;
            await handleSubmit(
                (param: IinitValue) => {
                    params = { ...param, "receipt_mode_id": receiptMode?.receipt_mode_id ?? 0 };
                },
                (param: FieldErrors<IinitValue>) => {
                    isValidated = false;
                    const fieldError = Object.keys(param)[0] as unknown as IinitValue;
                    const eProperty = fieldError as unknown as keyof FieldErrors<IinitValue>;
                    toast.error(param[eProperty]?.message);
                }
            )();
            return { isValidated, params };
        },
        clearAll: async () => {
            reset({
                ...initValue,
                dt_received_time: new Date(),
                dt_received_date: new Date(),
                txt_amount: null,

            });

            // reset({ ...initValue });
            setTdsDisplayValue('')
            setTaxtdsDisplayValue("")
            // requestAnimationFrame(() => {
            //     setFocus("txt_amount");
            // });

        },
        focusAmount: () => {
            // ⭐ Delay ensure field rendered
            setTimeout(() => {
                setFocus("txt_amount");
            }, 50); // 50ms delay usually enough
        },
        // focusAmount: () => {
        //     setFocus("txt_amount");
        // }
    }), [receiptMode?.receipt_mode_id, setFocus]);

    return (
        <FormProvider {...formMethods}>
            <React.Fragment>
                <LayoutSet1
                    title={tab_payment_details_new?.tab_display_name_1}
                    sx={{ flex: "1 1 auto" }}
                    widgetIcon={<PaymentsIcon sx={{ color: "#007475" }}></PaymentsIcon>}
                    emptyMessage={
                        <Stack>
                            <Typography
                                startDecorator={<InfoIcon fontSize="small"></InfoIcon>}
                                color="primary"
                            >
                                {" "}
                                Please Select Receipt Type
                            </Typography>
                        </Stack>
                    } >
                    <Loader2
                        sx={{ display: Boolean(isLoading) ? "flex" : "none" }}
                        msg={`Loading Payment Details ..`}
                    ></Loader2>
                    <Grid container sx={{ ...containerSpacing2CSS, visibility: Boolean(isLoading) ? "hidden" : "visible", }}>
                        {columns?.tgl_recipt_mode?.column_visibility && (
                            <Grid
                                xs={12} md={!navigatorProperty ? 12 : 3}
                                sx={{
                                    display: "flex",
                                    justifyContent: "center",
                                    // marginTop: -0.5,
                                    // zIndex: 0
                                }}
                            >
                                <ToggleButtonGroupRF
                                    color="primary"
                                    name={"tgl_recipt_mode"}
                                    disabled={updateProperties}
                                    label={""}
                                    togglesx={{
                                        marginTop: -2,
                                        display: "inline-flex",
                                        justifyContent: "center",
                                        alignItems: "center",
                                        p: 0,
                                        m: 0,
                                        gap: 0,
                                        border: "none",
                                        "& .MuiButton-root": {
                                            flexGrow: 0,
                                            paddingInline: "0.1rem",
                                            whiteSpace: "nowrap",
                                        },
                                    }}
                                >
                                    {toogletype?.map((x: { value: string; code: string; }, index: number) => (
                                        <Button
                                            title={x?.value}
                                            size="sm"
                                            key={x.code}
                                            value={x?.code}
                                            sx={{
                                                whiteSpace: "nowrap",
                                                m: 0,
                                                p: "2px 6px",
                                                color: "#1A1A1A",
                                                // zIndex: 1,
                                                "&.Mui-selected": {
                                                    color: "#FFFFFF",
                                                    bgcolor: "#008B8B",
                                                    "&:hover": {
                                                        bgcolor: "#006B6B",
                                                    },
                                                },
                                            }}
                                        >
                                            {x?.value}
                                        </Button>
                                    ))}

                                </ToggleButtonGroupRF>

                            </Grid>)}
                        {(toggle === "POS Terminal" && columns?.ddl_pos_terminal?.column_visibility) && (
                            <Grid xs={12} md={!navigatorProperty ? 12 : 3} >
                                <SelectRF name={"ddl_pos_terminal"} label={columns?.ddl_pos_terminal?.column_display_name_1} disabled={updateProperties}>
                                    {Terminal?.map((option, index) => (
                                        <Option value={option.code} label={option.value} key={option.code}>

                                            {option.value}
                                        </Option>
                                    ))}
                                </SelectRF>
                            </Grid>)}
                        {(toggle === "Payment Gatway" && columns?.ddl_payment_getway?.column_visibility) && (
                            <Grid xs={12} md={!navigatorProperty ? 12 : 3}>
                                <SelectRF
                                    name="ddl_payment_getway"
                                    disabled={updateProperties}
                                    label={columns?.ddl_payment_getway?.column_display_name_1}
                                // renderValue={(selected: any) => {
                                //     const id = selected[0];
                                //     const option = paymentMode.find((x: { display_name: string, receipt_mode_id: number }) => x?.receipt_mode_id === id);

                                //     if (!option) return "";
                                //     return (
                                //         <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                                //             {option.icon}
                                //             {option.display_name}
                                //         </Box>
                                //     );
                                // }}
                                >
                                    {GetWay?.map((option) => (
                                        <Option
                                            key={option.id}
                                            value={option.id}
                                            label={ /* 👈 this line FIXES EVERYTHING */
                                                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                                                    {option.icon}
                                                    {option.value}
                                                </Box>
                                            }
                                        >
                                            {/* Dropdown content (as before) */}
                                            <ListItemDecorator>{option.icon}</ListItemDecorator>
                                            {option.value}
                                        </Option>
                                    ))}
                                </SelectRF>



                            </Grid>
                        )}
                        {/* <Grid xs={12} md={!navigatorProperty ? 12 : 3} sm={12}>
                            <DateTimePickerRF
                                formControlSx={{
                                    "& .MuiInput-root": {
                                        width: "100%",
                                    },
                                }}
                                format={"dd/MM/yyyy HH:mm"}
                                ampm={false}
                                disabled={updateProperties}
                                name="dt_received_date_time"
                                label={"Transaction Date"}>

                            </DateTimePickerRF></Grid> */}
                        <Grid xs={12} md={!navigatorProperty ? 6 : 3} sm={12}>
                            <DatePickerRF
                                formControlSx={{
                                    "& .MuiInput-root": {
                                        width: "100%",
                                    },
                                }}
                                // format={"dd/MM/yyyy"}
                                ampm={false}
                                disabled={
                                    profileMap?.["MONEY_RECEIPT_BACK_DATE_RESTRICTION"] === "No"
                                        ? true
                                        : updateProperties
                                }
                                name="dt_received_date"
                                label={"Transaction Date"}>

                            </DatePickerRF></Grid>
                        <Grid xs={12} md={!navigatorProperty ? 6 : 3} sm={12}>
                            <TimePickerRF
                                formControlSx={{
                                    "& .MuiInput-root": {
                                        width: "100%",
                                    },
                                }}
                                // format={"dd/MM/yyyy HH:mm"}
                                ampm={false}
                                disabled={
                                    String(profileMap?.["MONEY_RECEIPT_BACK_TIME_RESTRICTION"]) === "No"
                                        // String(60) === "No"
                                        ? true
                                        : updateProperties
                                }
                                minTime={minAllowedTime as any}
                                // disabled={updateProperties}
                                name="dt_received_time"
                                label={"Transaction Time"}>

                            </TimePickerRF></Grid>


                        {columns?.ddl_mode_type?.column_visibility && (
                            <Grid xs={12} md={!navigatorProperty ? 6 : 3}>
                                {/* <SelectRF name={"ddl_mode_type"} label={"Mode"}>
                                {paymentMode.map((option, index) => (
                                    <React.Fragment key={option.value}>
                                        {index !== 0 ? <ListDivider role="none" inset="startContent" /> : null}
                                        <Option value={option.id} label={option.value}>
                                            <ListItemDecorator>
                                                <Avatar size="sm" src={option.icon} />
                                            </ListItemDecorator>
                                            {option.value}
                                        </Option>
                                    </React.Fragment>
                                ))}
                            </SelectRF> */}

                                <SelectRF
                                    name="ddl_mode_type"
                                    disabled={updateProperties}
                                    label={columns?.ddl_mode_type?.column_display_name_1}
                                    renderValue={(option: any) => {
                                        const code = option?.value;
                                        const found = paymentMode?.find(
                                            (x: any) => x?.receipt_mode_code === code
                                        );
                                        if (!found) return <span>{code ?? ""}</span>;
                                        return (
                                            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                                                {found.icon}
                                                {found.display_name}
                                            </Box>
                                        );
                                    }}
                                >
                                    {paymentMode?.map((option: any) => (
                                        <Option
                                            key={option?.receipt_mode_id}
                                            value={option?.receipt_mode_code}
                                        >
                                            <ListItemDecorator>{option?.icon}</ListItemDecorator>
                                            {option?.display_name}
                                        </Option>
                                    ))}
                                </SelectRF>


                            </Grid>)}
                        {((mode === "Cheque" || mode === "Debit Card" || mode === "Credit Card" || mode === "Demand Draft") && columns?.txt_bank_name?.column_visibility) && (
                            <Grid xs={12} md={!navigatorProperty ? 6 : 3}>
                                <InputRF
                                    disabled={updateProperties}
                                    name="txt_bank_name"
                                    label={columns?.txt_bank_name?.column_display_name_1}
                                    rootSx={{
                                        "&.Mui-disabled": {
                                            backgroundColor: "#eee !important",
                                            color: "#000 !important",
                                            border: "1px solid #ccc !important",
                                            cursor: "not-allowed !important",
                                        },

                                    }}
                                ></InputRF>
                            </Grid>
                        )}
                        {((mode === "Cheque" || mode === "Demand Draft") && columns?.txt_branch_name?.column_visibility) && (
                            <Grid xs={12} md={!navigatorProperty ? 6 : 3}>
                                <InputRF
                                    disabled={updateProperties}
                                    name="txt_branch_name"
                                    label={columns?.txt_branch_name?.column_display_name_1}
                                    rootSx={{
                                        "&.Mui-disabled": {
                                            backgroundColor: "#eee !important",
                                            color: "#000 !important",
                                            border: "1px solid #ccc !important",
                                            cursor: "not-allowed !important",
                                        },

                                    }}
                                ></InputRF>
                            </Grid>
                        )}
                        {(mode === "Cheque" && columns?.txt_cheque_number?.column_visibility) && (
                            <Grid xs={12} md={!navigatorProperty ? 6 : 3}>
                                <InputRF
                                    disabled={updateProperties}
                                    name="txt_cheque_number"
                                    label={columns?.txt_cheque_number?.column_display_name_1}
                                    rootSx={{
                                        "&.Mui-disabled": {
                                            backgroundColor: "#eee !important",
                                            color: "#000 !important",
                                            border: "1px solid #ccc !important",
                                            cursor: "not-allowed !important",
                                        },

                                    }}
                                ></InputRF>
                            </Grid>
                        )}
                        {(mode === "Cheque" && columns?.dt_cheque_date?.column_visibility) && (
                            <Grid xs={12} md={!navigatorProperty ? 6 : 3}>
                                <DatePickerRF
                                    disabled={updateProperties}
                                    label={columns?.dt_cheque_date?.column_display_name_1}
                                    name="dt_cheque_date"
                                    formControlSx={{
                                        "& .MuiInput-root": {
                                            width: "100%",
                                        },
                                    }}
                                ></DatePickerRF>
                            </Grid>)}
                        {(mode === "UPI" && columns?.txt_upi_id?.column_visibility) && (
                            <Grid xs={12} md={!navigatorProperty ? 6 : 3}>
                                <InputRF
                                    disabled={updateProperties}
                                    name="txt_upi_id"
                                    label={columns?.txt_upi_id?.column_display_name_1}
                                    rootSx={{
                                        "&.Mui-disabled": {
                                            backgroundColor: "#eee !important",
                                            color: "#000 !important",
                                            border: "1px solid #ccc !important",
                                            cursor: "not-allowed !important",
                                        },

                                    }}
                                ></InputRF>
                            </Grid>)}
                        {((mode === "UPI" || mode === "Debit Card" || mode === "Credit Card" || mode === "Net Banking") && columns?.txt_transaction_number?.column_visibility) && (
                            <Grid xs={12} md={!navigatorProperty ? 6 : 3}>
                                <InputRF
                                    disabled={updateProperties}
                                    name="txt_transaction_number"
                                    label={columns?.txt_transaction_number?.column_display_name_1}
                                    rootSx={{
                                        "&.Mui-disabled": {
                                            backgroundColor: "#eee !important",
                                            color: "#000 !important",
                                            border: "1px solid #ccc !important",
                                            cursor: "not-allowed !important",
                                        },

                                    }}
                                ></InputRF>
                            </Grid>)}
                        {((mode === "Debit Card" || mode === "Credit Card") && columns?.txt_card_number?.column_visibility) && (
                            <Grid xs={12} sm={12} md={!navigatorProperty ? 6 : 3}>
                                <InputRF
                                    disabled={updateProperties}
                                    name="txt_card_number"
                                    label={columns?.txt_card_number?.column_display_name_1}
                                    rootSx={{
                                        "&.Mui-disabled": {
                                            backgroundColor: "#eee !important",
                                            color: "#000 !important",
                                            border: "1px solid #ccc !important",
                                            cursor: "not-allowed !important",
                                        },

                                    }}
                                ></InputRF>
                            </Grid>)}
                        {((mode === "Debit Card" || mode === "Credit Card") && columns?.dt_expiry_date?.column_visibility) && (
                            <Grid xs={12} md={!navigatorProperty ? 6 : 3} sm={12}>
                                <DatePickerRF
                                    disabled={updateProperties}
                                    label={columns?.dt_expiry_date?.column_display_name_1}
                                    formControlSx={{
                                        "& .MuiInput-root": {
                                            width: "100%",
                                        },
                                    }}
                                    format={"MM/yyyy"}
                                    name="dt_expiry_date"
                                ></DatePickerRF>
                            </Grid>)}
                        {(mode === "Demand Draft" && columns?.txt_demand_draft_number?.column_visibility) && (
                            <Grid xs={12} md={!navigatorProperty ? 6 : 3}>
                                <InputRF
                                    disabled={updateProperties}
                                    name="txt_demand_draft_number"
                                    label={columns?.txt_demand_draft_number?.column_display_name_1}
                                    rootSx={{
                                        "&.Mui-disabled": {
                                            backgroundColor: "#eee !important",
                                            color: "#000 !important",
                                            border: "1px solid #ccc !important",
                                            cursor: "not-allowed !important",
                                        },

                                    }}
                                ></InputRF>
                            </Grid>)}
                        {(mode === "Demand Draft" && columns?.dt_demand_draft_date?.column_visibility) && (
                            <Grid xs={12} md={!navigatorProperty ? 6 : 3}>
                                <DatePickerRF
                                    disabled={updateProperties}
                                    label={columns?.dt_demand_draft_date?.column_display_name_1}
                                    name="dt_demand_draft_date"
                                    formControlSx={{
                                        "& .MuiInput-root": {
                                            width: "100%",
                                        },
                                    }}
                                ></DatePickerRF>
                            </Grid>)}
                        {toogleType === "corporate" && (
                            <>
                                <Tooltip
                                    title="Authorized Bill Amount : The amount on which TDS will be calculated. Enter value including TDS if any."
                                    placement="bottom"
                                    arrow
                                    size="sm"
                                    variant="soft"
                                    sx={{
                                        '& .MuiTooltip-tooltip': {
                                            maxWidth: 200,
                                            whiteSpace: "normal",
                                            fontSize: "sm",
                                        }
                                    }}
                                >
                                    <Grid xs={12} md={!navigatorProperty ? 6 : 3}>
                                        <InputRF
                                            name="txt_authorized_bill_amt"
                                            autoComplete="off"
                                            thousand_separator
                                            disabled={Number(receiptId) > 0 ? true : false}
                                            isRequired={
                                                columns?.txt_authorized_bill_amt?.column_not_null
                                            }
                                            rules={fieldValidations("AUTHORIZEDAMT")}
                                            label={columns?.txt_authorized_bill_amt?.column_display_name_1}
                                        ></InputRF>
                                    </Grid>
                                </Tooltip>


                                <Grid xs={12} md={!navigatorProperty ? 12 : 3}>
                                    <InputRF
                                        name="txt_tds"
                                        label="TDS"
                                        disabled={Number(receiptId) > 0 ? true : false}
                                        startDecorator={
                                            <SelectRF
                                                label=""
                                                name="ddl_tds"
                                                disabled={Number(receiptId) > 0 ? true : false}
                                                sx={inputStartDecorator1CSS}
                                            >
                                                {getTdsType?.data?.map(
                                                    (
                                                        x: { code: string; description: string },
                                                        index: number
                                                    ) => (
                                                        <Option key={x?.code} value={x?.code}>
                                                            {x?.description}
                                                        </Option>
                                                    )
                                                )}
                                            </SelectRF>
                                        }
                                        endDecorator={
                                            <Box
                                                sx={{
                                                    display: "flex",
                                                    alignItems: "right",
                                                    justifyContent: "right",
                                                    width: "auto"
                                                }}
                                            >
                                                <FormLabelAT>{tdsDisplayValue || ''}</FormLabelAT>
                                            </Box>
                                        }

                                    ></InputRF>
                                </Grid>
                                <Tooltip
                                    title="Actual Recived Amount : Enter amount without TDS and without disallowed"
                                    placement="bottom"
                                    arrow
                                    size="sm"
                                    variant="soft"
                                    sx={{
                                        '& .MuiTooltip-tooltip': {
                                            maxWidth: 200,
                                            whiteSpace: "normal",
                                            fontSize: "sm",
                                        }
                                    }}
                                >
                                    <Grid xs={12} md={!navigatorProperty ? 6 : 3}>
                                        <InputRF
                                            disabled={Number(receiptId) > 0 ? true : false}
                                            name="txt_actual_received"
                                            label="Actual Received"
                                            autoComplete="off"
                                            thousand_separator
                                        ></InputRF>
                                    </Grid>
                                </Tooltip>
                                <Grid xs={12} md={!navigatorProperty ? 6 : 3}>
                                    <InputRF
                                        disabled={Number(receiptId) > 0 ? true : false}
                                        name="txt_disallow_amount"
                                        label="Disallow Amount"
                                        thousand_separator
                                    ></InputRF>
                                </Grid>
                                <Grid xs={12} md={!navigatorProperty ? 12 : 3}>
                                    <InputRF
                                        disabled={Number(receiptId) > 0 ? true : false}
                                        name="txt_tax_on_tds"
                                        label="Tax On TDS % / Amount"
                                        // thousand_separator
                                        startDecorator={
                                            <SelectRF
                                                label=""
                                                name="ddl_tax_on_tds"
                                                sx={inputStartDecorator1CSS}
                                            >
                                                {getTdsType?.data?.map(
                                                    (
                                                        x: { code: string; description: string },
                                                        index: number
                                                    ) => (
                                                        <Option key={x?.code} value={x?.code}>
                                                            {x?.description}
                                                        </Option>
                                                    )
                                                )}
                                            </SelectRF>
                                        }
                                        endDecorator={
                                            <Box
                                                sx={{
                                                    display: "flex",
                                                    alignItems: "right",
                                                    justifyContent: "right",
                                                    width: "auto"
                                                }}
                                            >
                                                <FormLabelAT>{TaxtdsDisplayValue || ''}</FormLabelAT>
                                            </Box>
                                        }
                                    ></InputRF>
                                </Grid>
                                <Grid xs={12} md={!navigatorProperty ? 6 : 3}>
                                    <InputRF
                                        name="txt_adjust_amt"
                                        label="Adjust Amt"
                                        disabled={true}
                                        thousand_separator
                                    ></InputRF>
                                </Grid>
                                <Grid xs={12} md={!navigatorProperty ? 6 : 3}>
                                    <InputRF
                                        name="txt_onAccount_amount"
                                        label="OnAccount Amt"
                                        disabled={true}
                                        thousand_separator
                                    ></InputRF>
                                </Grid>
                                {/* {columns?.dt_received_date?.column_visibility && (
                                        <Grid xs={12} md={6} sm={6}>
                                            <FormLabelAT>
                                                {columns?.dt_received_date?.column_display_name_1}
                                            </FormLabelAT>
                                            <DateTimePickerRF
                                                name="dt_received_date_time"
                                                formControlSx={{
                                                    "& .MuiInput-root": {
                                                        width: "100%",
                                                    },
                                                }}
                                            ></DateTimePickerRF>
                                        </Grid>
                                    )} */}

                            </>
                        )}

                        {(columns?.txt_amount?.column_visibility && toogleType !== "corporate") && (
                            <Grid xs={12} md={!navigatorProperty ? 6 : 3}>
                                <InputRF
                                    autoComplete="off"
                                    disabled={Number(receiptId) > 0 ? true : false}
                                    thousand_separator
                                    name="txt_amount"
                                    isRequired={columns?.txt_amount?.column_not_null}
                                    rules={fieldValidations("AMOUNT")}
                                    label={columns?.txt_amount?.column_display_name_1}
                                    rootSx={{
                                        "&.Mui-disabled": {
                                            backgroundColor: "#eee !important",
                                            color: "#000 !important",
                                            border: "1px solid #ccc !important",
                                            cursor: "not-allowed !important",
                                        },
                                        textAlign: "right",
                                    }}
                                ></InputRF>
                            </Grid>
                        )}
                        {(toogleType === "reg") && (
                            <Grid xs={12} md={!navigatorProperty ? 6 : 3}>
                                <InputRF
                                    rootSx={{
                                        "&.Mui-disabled": {
                                            backgroundColor: "#eee !important",
                                            color: "#000 !important",
                                            border: "1px solid #ccc !important",
                                            cursor: "not-allowed !important",
                                        },
                                        textAlign: "right",
                                    }}
                                    thousand_separator
                                    name="txt_balance_amount"
                                    label={"Balance Amount "}
                                    disabled={true}
                                ></InputRF>
                            </Grid>)}
                        {(columns?.txt_billing_amount?.column_visibility && !["corporate", "reg"].includes(toogleType)) && (
                            <Grid xs={12} md={!navigatorProperty ? 6 : 3}>
                                <InputRF
                                    rootSx={{
                                        "&.Mui-disabled": {
                                            backgroundColor: "#eee !important",
                                            color: "#000 !important",
                                            border: "1px solid #ccc !important",
                                            cursor: "not-allowed !important",
                                        },
                                        textAlign: "right",
                                    }}
                                    thousand_separator
                                    name="txt_billing_amount"
                                    label={columns?.txt_billing_amount?.column_display_name_1}
                                    disabled={true}
                                ></InputRF>
                            </Grid>)}
                        {(columns?.txt_paid_amount?.column_visibility && !["corporate", "reg"].includes(toogleType)) && (
                            <Grid xs={12} md={!navigatorProperty ? 6 : 3}>
                                <InputRF
                                    thousand_separator
                                    name="txt_paid_amount"
                                    label={columns?.txt_paid_amount?.column_display_name_1}
                                    disabled={true}
                                    rootSx={{
                                        "&.Mui-disabled": {
                                            backgroundColor: "#eee !important",
                                            color: "#000 !important",
                                            border: "1px solid #ccc !important",
                                            cursor: "not-allowed !important",
                                        },
                                        textAlign: "right",
                                    }}
                                ></InputRF>
                            </Grid>)}
                        {(columns?.txt_dues_amount?.column_visibility && !["corporate", "reg"].includes(toogleType)) && (
                            <Grid xs={12} md={!navigatorProperty ? 6 : 3}>
                                <InputRF
                                    thousand_separator
                                    name="txt_dues_amount"
                                    label={columns?.txt_dues_amount?.column_display_name_1}
                                    disabled={true}
                                    rootSx={{
                                        "&.Mui-disabled": {
                                            backgroundColor: "#eee !important",
                                            color: "#000 !important",
                                            border: "1px solid #ccc !important",
                                            cursor: "not-allowed !important",
                                        },
                                        textAlign: "right",
                                    }}
                                ></InputRF>
                            </Grid>
                        )}
                        {(toggle === "Receipt Mode" && columns?.ddl_deposite_to_id?.column_visibility) && (
                            <Grid xs={12} md={!navigatorProperty ? 6 : 3} sm={12}>
                                <SelectRF
                                    disabled={updateProperties}
                                    isRequired={columns?.ddl_deposite_to_id?.column_not_null}
                                    rules={fieldValidations("DEPOSITE_TO")}
                                    name="ddl_deposite_to_id"
                                    label={columns?.ddl_deposite_to_id?.column_display_name_1}
                                >
                                    {GetAllBanks?.data?.map(
                                        (
                                            bank: {
                                                account_lists: {
                                                    bank_account_id: number;
                                                    account_number: string | number;
                                                }[];
                                                bank_name: string;
                                            },
                                            index: number
                                        ) =>
                                            bank?.account_lists?.map(
                                                (
                                                    account: {
                                                        bank_account_id: number | null;
                                                        account_number: string | number;
                                                    },
                                                    subIndex: number
                                                ) => (
                                                    <Option
                                                        key={account?.bank_account_id}
                                                        value={account?.bank_account_id}
                                                    >
                                                        {bank.bank_name} - {account.account_number}
                                                    </Option>
                                                )
                                            )
                                    )}
                                </SelectRF>
                            </Grid>)}
                        {columns?.swt_narration?.column_visibility && (
                            <Grid xs={12} md={!navigatorProperty ? 12 : 3} sm={12}>
                                <Stack direction={"row"} gap={1}>
                                    <FormLabelAT
                                        sx={{ display: "flex", justifyContent: "center" }}
                                    >
                                        {columns?.swt_narration?.column_display_name_1}
                                    </FormLabelAT>
                                    <SwitchRF disabled={updateProperties} name="swt_narration" size="sm"></SwitchRF>
                                </Stack>
                            </Grid>
                        )}
                        {(columns?.txt_narration_des?.column_visibility && narrationWatch === true) && (
                            <Grid xs={12} sm={12} >
                                <TextAreaRF
                                    disabled={updateProperties}
                                    name="txt_narration_description"
                                    label={columns?.txt_narration_des?.column_display_name_1}
                                ></TextAreaRF>
                            </Grid>
                        )}
                        {/* {(columns?.btn_pay?.column_visibility && Number(receiptId) === 0) && (
                            <Grid xs={12}>
                                <Button
                                    fullWidth
                                    variant="solid"
                                    color="primary"
                                    size="sm"
                                    onClick={handleOnNewSave}
                                    sx={{ marginBottom: "15px" }}
                                >
                                    {`${columns?.btn_pay?.column_display_name_1} ${watchAmount ?? ''}`}
                                </Button>
                            </Grid>)} */}
                    </Grid>
                </LayoutSet1>
            </React.Fragment>
        </FormProvider>
    );
};

export default React.memo(Bms_money_receipt_bill_details);
Bms_money_receipt_bill_details.displayName =
    "Bms_money_receipt_bill_details";
