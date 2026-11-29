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
import { GetCommonValueEP } from "@acutech_WEP_GLOBAL/BMS/bms_commonsWEB/bms_commonsWEB";
import CurrencyRupeeIcon from '@mui/icons-material/CurrencyRupee';
import { toast } from "react-toastify";
import * as allVs from "@acutech_utils/validationSchema";
import DateTimePickerRF from "@acutech_lib/DateTimePickerRF";
import ClickAwayListener from "react-click-away-listener";
import { GetQuickCodesEP } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/sym_quick_codesWEB";
import Loader2 from "../../../../_Layouts/Loader2";
import { IPaymentReturnFormTabDetails } from "./Ibms_payment_return_segment";
import { IPaymentDetails } from "./bms_payment_return_section";
import TimePickerRF from "@acutech_lib/TimePickerRF";
import { subMinutes } from "date-fns";
interface IProps {
    handleOnNewSave?: () => Promise<void>
    tab_payment_return_details_new?: IPaymentReturnFormTabDetails
    watchBillHeaderId?: number;
    paymentId?: number;
    mPaymentreturnDetails?: IPaymentDetails;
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
    txt_demand_draft_number?: string | number,
    dt_demand_draft_date?: Date | null,
    txt_transaction_number?: string | number | null;
    txt_card_number?: string | number | null,
    dt_expiry_date?: Date | string | null,
    txt_upi_id?: string | number | null,
    payment_mode_id?: number | null,
    dt_received_date_time?: Date | null
    txt_received_amount?: number | null
    payment_mode?: string | null;
    payment_bill_id?: number | null;
    txt_balance_amount?: number | string | null;
    dt_received_time?: Date | null;
    dt_received_date?: Date | null

}

const initValue: IinitValue = {
    tgl_recipt_mode: "Return Mode",
    ddl_mode_type: "Cash",
    txt_bank_name: "",
    txt_branch_name: "",
    txt_cheque_number: "",
    dt_cheque_date: null,
    ddl_deposite_to_id: null,
    swt_narration: true,
    txt_narration_description: "",
    txt_amount: null,
    txt_billing_amount: '',
    txt_paid_amount: '',
    txt_dues_amount: '',
    txt_demand_draft_number: "",
    dt_demand_draft_date: null,
    txt_transaction_number: "",
    txt_card_number: null,
    dt_expiry_date: null,
    txt_upi_id: null,
    payment_mode_id: null,
    dt_received_date_time: new Date,
    txt_received_amount: null,
    payment_mode: '',
    payment_bill_id: null,
    txt_balance_amount: null,
    dt_received_time: new Date(),
    dt_received_date: new Date()
};
const GetWay: any[] = [
    {
        id: 7,
        value: "Payment Gatway(Razorpay)",
        icon: <AccountBalanceIcon sx={{ ...iconSize_15px }} />,
        code: "PAYGATWAY",
    },
];
type AdditionalFieldType = "AMOUNT" | "AUTHORIZEDAMT" | "ISSUED";
const Bms_money_payment_return_bill_details_segment = ({
    tab_payment_return_details_new,
    handleOnNewSave,
    paymentId,
    watchBillHeaderId,
    mPaymentreturnDetails,
    updateProperties,
    navigatorProperty,
    toogleType,
    isLoading,
    profileMap,
    ref,
}: IProps & {
    ref?: React.RefObject<unknown>;
}) => {
    const columns = tab_payment_return_details_new?.columns
    const formMethods = useForm({
        defaultValues: initValue,
    });
    const [minAllowedTime, setMinAllowedTime] = React.useState<Date | undefined>(undefined);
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
                toggle === "POS Terminal" ? "PAYMENT_RETURN_POS_TERMINAL" : "PAYMENT_RETURN_MODE",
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
            ?.filter((item: any) => item?.payment_mode_code !== null)
            ?.map((item: any) => ({
                ...item,
                icon: iconMappingByCode[item.payment_mode_code] ?? null,
            })),
        [GetAllMode?.data]);

    const paymentMode = modifiedModeList;

    // const getMinAllowedTime = (): Date | undefined => {
    //     // const backRestriction = String(60)
    //     const backRestriction = String(profileMap?.["MONEY_RETURN_BACK_TIME_RESTRICTION"]);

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

        // if (toogleType === "corporate") {
        //     setValue("swt_narration", false);
        //     const timer = setTimeout(() => {
        //         setValue("swt_narration", false);
        //     }, 200);

        //     return () => clearTimeout(timer);
        // }

        // if (columns?.swt_narration?.column_default_value && toogleType !== "corporate") {
        //     setValue("swt_narration", true);
        //     const timer = setTimeout(() => {
        //         setValue("swt_narration", true);
        //     }, 200);

        //     return () => clearTimeout(timer)
        // }
    }, [columns,
        //  toogleType
    ])




    React.useEffect(() => {
        if (!mPaymentreturnDetails) return;

        const baseTime = mPaymentreturnDetails?.dt_payment_date_time
            ? new Date(mPaymentreturnDetails?.dt_payment_date_time)
            : new Date();
        const raw = String(profileMap?.["MONEY_RETURN_BACK_TIME_RESTRICTION"] ?? "");
        const isNumber = !isNaN(Number(raw));

        let minTime: Date | undefined = undefined;
        if (isNumber) {
            minTime = getMinAllowedTime(baseTime, raw);
        }
        setMinAllowedTime(minTime);
        const cashAccount = (GetAllBanks?.data ?? [])
            .flatMap((bank: any) => bank?.account_lists || [])
            .find((acc: any) => acc?.account_number === "CASH");
        const currentMode = getValues("ddl_mode_type");
        if (paymentId && paymentId > 0) {
            const fullDateTime = mPaymentreturnDetails?.dt_payment_date_time
                ? new Date(mPaymentreturnDetails.dt_payment_date_time)
                : new Date();

            // 👉 Separate Date
            const onlyDate = new Date(
                fullDateTime.getFullYear(),
                fullDateTime.getMonth(),
                fullDateTime.getDate()
            );

            // 👉 Separate Time
            const onlyTime = new Date(
                1970, 0, 1,
                fullDateTime.getHours(),
                fullDateTime.getMinutes(),
                fullDateTime.getSeconds()
            );

            reset({
                tgl_recipt_mode: "Return Mode",
                ddl_mode_type: mPaymentreturnDetails?.payment_mode || currentMode || 'Cash',
                txt_bank_name: mPaymentreturnDetails?.bank_name ?? '',
                txt_branch_name: mPaymentreturnDetails?.txt_branch_name ?? '',
                txt_cheque_number: mPaymentreturnDetails?.payment_mode === "Cheque" ? mPaymentreturnDetails?.instrument_number : "",
                dt_cheque_date: mPaymentreturnDetails?.payment_mode === "Cheque" ?
                    mPaymentreturnDetails?.instrument_date &&
                        !isNaN(new Date(mPaymentreturnDetails.instrument_date).getTime())
                        ? new Date(mPaymentreturnDetails.instrument_date)
                        : null : null,
                ddl_deposite_to_id: mPaymentreturnDetails?.ddl_deposite_to_id,
                swt_narration: mPaymentreturnDetails?.swt_narration ?? true,
                txt_narration_description: mPaymentreturnDetails?.txt_narration_description ?? "",
                txt_amount: mPaymentreturnDetails?.return_amount ?? null,
                txt_billing_amount: mPaymentreturnDetails?.invoice_amt ?? null,
                txt_paid_amount: mPaymentreturnDetails?.paid_amt ?? null,
                txt_dues_amount: mPaymentreturnDetails?.Pay_for === "creditMemo" ? mPaymentreturnDetails?.memo_dues ?? null : mPaymentreturnDetails?.dues_amt ?? null,
                // txt_dues_amount: mPaymentreturnDetails?.dues_amt ?? null,
                txt_demand_draft_number: mPaymentreturnDetails?.payment_mode === "Demand Draft" ? mPaymentreturnDetails?.instrument_number : '',
                dt_demand_draft_date: mPaymentreturnDetails?.payment_mode === "Demand Draft" ?
                    mPaymentreturnDetails?.instrument_date &&
                        !isNaN(new Date(mPaymentreturnDetails.instrument_date).getTime())
                        ? new Date(mPaymentreturnDetails.instrument_date)
                        : null : null,
                dt_expiry_date:
                    mPaymentreturnDetails?.dt_expiry_date &&
                        !isNaN(new Date(mPaymentreturnDetails.dt_expiry_date).getTime())
                        ? new Date(mPaymentreturnDetails.dt_expiry_date)
                        : null,
                txt_transaction_number: mPaymentreturnDetails?.instrument_number ?? '',
                txt_card_number: mPaymentreturnDetails?.txt_card_number ?? null,
                dt_received_date_time: mPaymentreturnDetails?.dt_payment_date_time
                    ? new Date(mPaymentreturnDetails?.dt_payment_date_time)
                    : new Date(),
                txt_upi_id: mPaymentreturnDetails?.txt_upi_id ?? '',
                txt_received_amount: mPaymentreturnDetails?.payment_amount,
                payment_mode: mPaymentreturnDetails?.payment_mode,
                payment_mode_id: mPaymentreturnDetails?.payment_mode_id ?? null,
                payment_bill_id: mPaymentreturnDetails?.payment_bill_id,
                txt_balance_amount: mPaymentreturnDetails?.balance_amount ?? null,
                dt_received_date: onlyDate,
                dt_received_time: onlyTime,

            });
        } else if (paymentId === 0 && watchBillHeaderId && watchBillHeaderId > 0) {
            if (isNumber) {
                minTime = getMinAllowedTime(baseTime, raw);
            }
            // const minTime = getMinAllowedTime(new Date(), backRestrictionRaw);
            setMinAllowedTime(minTime);
            reset({
                ...initValue,
                ddl_deposite_to_id: cashAccount?.bank_account_id,
                tgl_recipt_mode: "Return Mode",
                ddl_mode_type: currentMode || "Cash" || mPaymentreturnDetails?.payment_mode,
                txt_billing_amount: mPaymentreturnDetails?.invoice_amt ?? null,
                txt_paid_amount: mPaymentreturnDetails?.paid_amt ?? null,
                // txt_dues_amount: mPaymentreturnDetails?.dues_amt ?? null,
                txt_dues_amount: mPaymentreturnDetails?.Pay_for === "creditMemo" ? mPaymentreturnDetails?.memo_dues ?? null : mPaymentreturnDetails?.dues_amt ?? null,
                txt_balance_amount: mPaymentreturnDetails?.balance_amount ?? null,
                txt_amount: null,
            });
            requestAnimationFrame(() => {
                setFocus("txt_amount");
            });
        } else {
            reset({ ...initValue, ddl_deposite_to_id: cashAccount?.bank_account_id, ddl_mode_type: currentMode || "Cash" });
        }
    }, [mPaymentreturnDetails, paymentId, setFocus,]);

    React.useEffect(() => {
        const invoiceNo = mPaymentreturnDetails?.txt_bill_no;
        const transactionText = mode === "Cash" ? "" : "TRANSACTION NO. ";
        const narration = `BEING ${mode?.toUpperCase()} AMOUNT RETURNED TOWARDS HOSPITALISATION CHARGES ${transactionText}INVOICE NO ${invoiceNo ?? ''}`;
        if (narrationWatch === true) {
            setValue("txt_narration_description", narration);
        }
        else {
            setValue("txt_narration_description", '');
        }

    }, [narrationWatch, mode, setValue, mPaymentreturnDetails]);
    const receiptMode = React.useMemo(() => {
        return paymentMode?.find(
            (x: { payment_mode_id: number; payment_mode_code: string }) => x.payment_mode_code === mode
        );
    }, [paymentMode, mode]);





    React.useEffect(() => {
        if (receiptMode && mode) {
            setValue("payment_mode_id", receiptMode?.payment_mode_id ?? null);
        }
    }, [receiptMode, setValue, mode]);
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
                case "ISSUED": {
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
    React.useEffect(() => {
        if (mode === "Cash" && GetAllBanks?.data?.length) {

            const cashAccount = (GetAllBanks?.data ?? [])
                .flatMap((bank: any) => bank?.account_lists || [])
                .find((acc: any) => acc?.account_number === "CASH");

            if (cashAccount) {
                setValue("ddl_deposite_to_id", cashAccount?.bank_account_id, {
                    shouldDirty: false,
                    shouldTouch: false,
                });
            }

            setValue("payment_mode_id", receiptMode?.payment_mode_id ?? null);
        }
    }, [mode, GetAllBanks, setValue]);

    // React.useEffect(() => {
    //     debugger;
    //     if (mode === "Cash") {
    //         setValue("ddl_deposite_to_id", 8);
    //         setValue("payment_mode_id", receiptMode?.payment_mode_id ?? null);
    //     }

    // }, [mode,]);
    // select by default isued from on the required by bharti mam
    React.useEffect(() => {
        if (mode === "Cash" && GetAllBanks?.data?.length) {

            const flattenedAccounts = (GetAllBanks?.data ?? [])
                .flatMap((bank: any) => bank?.account_lists || []);

            const cashAccount = flattenedAccounts?.[0];

            if (cashAccount) {
                setValue("ddl_deposite_to_id", cashAccount?.bank_account_id, {
                    shouldDirty: false,
                    shouldTouch: false,
                });
            }

            setValue("payment_mode_id", receiptMode?.payment_mode_id ?? null);
        }
    }, [mode, GetAllBanks, setValue]);

    React.useImperativeHandle(ref, () => ({
        getData: async () => {
            let isValidated = true;
            let params: IinitValue = initValue;
            await handleSubmit(
                (param: IinitValue) => {
                    params = {
                        ...param, "payment_mode_id": receiptMode?.payment_mode_id ?? 0,
                        txt_amount: Number(param?.txt_amount) ?? null,
                    };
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
            // requestAnimationFrame(() => {
            //     setFocus("txt_amount");
            // });

        },
        focusAmount: () => {
            setTimeout(() => {
                setFocus("txt_amount");
            }, 50);
        },
    }), [receiptMode?.payment_mode_id, setFocus]);
    return (
        <FormProvider {...formMethods}>
            <React.Fragment>
                <LayoutSet1
                    title={tab_payment_return_details_new?.tab_display_name_1}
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
                                        // zIndex: 1,
                                        // position: "relative",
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
                                            key={x?.code}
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
                                        <Option value={option.code} label={option.value} key={option?.code}>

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
                                //     const option = paymentMode.find((x: { display_name: string, payment_mode_id: number }) => x?.payment_mode_id === id);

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
                                            label={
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
                                // disabled={updateProperties}
                                disabled={
                                    profileMap?.["MONEY_RETURN_BACK_DATE_RESTRICTION"] === "No"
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
                                    String(profileMap?.["MONEY_RETURN_BACK_TIME_RESTRICTION"])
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
                                <SelectRF
                                    name="ddl_mode_type"
                                    disabled={updateProperties}
                                    label={columns?.ddl_mode_type?.column_display_name_1}
                                    renderValue={(option: any) => {
                                        const code = option?.value;
                                        const found = paymentMode?.find((x: any) => x?.payment_mode_code === code);
                                        if (!found) return <span>{code ?? ""}</span>;
                                        return (
                                            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                                                {found.icon}
                                                {found.display_name}
                                            </Box>
                                        );
                                    }}
                                >
                                    {paymentMode?.map((option: { payment_mode_id: number; icon: React.ReactNode, display_name: string, payment_mode_code: string }) => (
                                        <Option
                                            key={option?.payment_mode_id}
                                            value={option?.payment_mode_code}
                                            label={ /* 👈 this line FIXES EVERYTHING */
                                                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                                                    {option?.icon}
                                                    {option?.display_name}
                                                </Box>
                                            }
                                        >
                                            {/* Dropdown content (as before) */}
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


                        {(columns?.txt_amount?.column_visibility) && (
                            <Grid xs={12} md={!navigatorProperty ? 6 : 3}>
                                <InputRF
                                    autoComplete="off"
                                    disabled={Number(paymentId) > 0 ? true : false}
                                    thousand_separator
                                    // type="number"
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
                        {(columns?.txt_billing_amount?.column_visibility && toogleType !== "reg") && (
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
                        {(columns?.txt_paid_amount?.column_visibility && toogleType !== "reg") && (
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
                        {(columns?.txt_dues_amount?.column_visibility && toogleType !== "reg") && (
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
                        {(toggle === "Return Mode" && columns?.ddl_deposite_to_id?.column_visibility) && (
                            <Grid xs={12} md={!navigatorProperty ? 6 : 3} sm={12}>
                                <SelectRF
                                    disabled={updateProperties}
                                    isRequired={columns?.ddl_deposite_to_id?.column_not_null}
                                    rules={fieldValidations("ISSUED")}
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
                        {columns?.txt_narration_des?.column_visibility && narrationWatch && (
                            <Grid xs={12} sm={12} >
                                <TextAreaRF
                                    disabled={updateProperties}
                                    name="txt_narration_description"
                                    label={columns?.txt_narration_des?.column_display_name_1}
                                ></TextAreaRF>
                            </Grid>
                        )}
                        {/* {(columns?.btn_pay?.column_visibility && Number(paymentId) === 0) && (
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

export default React.memo(Bms_money_payment_return_bill_details_segment);
Bms_money_payment_return_bill_details_segment.displayName =
    "Bms_money_payment_return_bill_details_segment";
