"use client";

import * as React from "react";
import {
    Box,
    Grid,
    Option,
    Stack,
    ListItemDecorator,
} from "@mui/joy";
import { FormProvider, useForm, FieldErrors } from "react-hook-form";
import { useQuery } from "@tanstack/react-query";
import { subMinutes } from "date-fns";
import { v4 as uuidv4 } from "uuid";
import { toast } from "react-toastify";
import SelectRF from "@acutech_lib/SelectRF";
import InputRF from "@acutech_lib/InputRF";
import SwitchRF from "@acutech_lib/SwitchRF";
import TextAreaRF from "@acutech_lib/TextAreaRF";
import DatePickerRF from "@acutech_lib/DatePickerRF";
import TimePickerRF from "@acutech_lib/TimePickerRF";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import { GetAllBanksEP } from "@acutech_WEP_GLOBAL/SYM/sym_banksWEB/sym_banksWEB";
import { GetCommonValueEP } from "@acutech_WEP_GLOBAL/BMS/bms_commonsWEB/bms_commonsWEB";

import CurrencyRupeeIcon from "@mui/icons-material/CurrencyRupee";
import PaymentIcon from "@mui/icons-material/Payment";
import QrCodeIcon from "@mui/icons-material/QrCode";
import CreditCardIcon from "@mui/icons-material/CreditCard";
import AccountBalanceIcon from "@mui/icons-material/AccountBalance";
import { iconSize_15px } from "@acutech_appearance/iconSize";

import { combineDateTime, FormatDateTIME } from "@acutech_utils/appConstants";
import { IBillAmt } from "../bms_billing_amount_sgm";
import { IGetProfileValuesEP } from "@acutech_WEP_GLOBAL/SYM/sym_profilesWEB/Isym_profilesWEB";
import { GetProfileValuesEP } from "@acutech_WEP_GLOBAL/SYM/sym_profilesWEB/sym_profilesWEB";


const PROFILE_VALUE_KEYS = [
    "MONEY_RETURN_BACK_TIME_RESTRICTION",
    "MONEY_RETURN_BACK_DATE_RESTRICTION",
];

export interface IBuildSaveJsonContext {
    Pay_for: string;
    tgl_payment_return_type: string;
    txt_bill_no?: string;
    txt_adm_no?: string;
    txt_reg_no?: string;
    txt_booking_no?: string;
    txt_casualty_no?: string;
    txt_services?: string;
    txt_memo_no?: string;
    billing_header_id?: number | null;
    patient_id?: number;
    payment_id?: number;
    user_id?: number;
    payment_bill_id?: number;
}

export function buildPaymentReturnSaveJson(
    params: IFormValue,
    ctx: IBuildSaveJsonContext
) {
    const payment_return_ref_id = uuidv4();

    const json_payment_bills = [
        {
            payment_return_ref_id,
            Pay_for: ctx.Pay_for,
            tgl_payment_return_type: ctx.tgl_payment_return_type,
            txt_bill_no: ctx.txt_bill_no ?? "",
            txt_adm_no: ctx.txt_adm_no ?? "",
            txt_reg_no: ctx.txt_reg_no ?? "",
            txt_booking_no: ctx.txt_booking_no ?? "",
            txt_casualty_no: ctx.txt_casualty_no ?? "",
            txt_services: ctx.txt_services ?? "",
            txt_memo_no: ctx.txt_memo_no ?? "",
            // Only present during update
            ...(ctx.payment_bill_id
                ? { payment_bill_id: ctx.payment_bill_id }
                : {}),
        },
    ];

    const json_payment_details = [
        {
            ...params,
            dt_cheque_date: FormatDateTIME(params.dt_cheque_date),
            dt_demand_draft_date: FormatDateTIME(params.dt_demand_draft_date),
            dt_expiry_date: FormatDateTIME(params.dt_expiry_date as Date | null),
            dt_return_date_time: combineDateTime(
                params.dt_received_date,
                params.dt_received_time
            ),
            txt_return_amount: Number(params.txt_amount) ?? null,
            txt_billing_amount: params.txt_billing_amount,
            txt_paid_amount: params.txt_paid_amount,
            txt_dues_amount: params.txt_dues_amount,
            payment_mode: params.ddl_mode_type,
            tgl_reconcile_mode: "Auto",
            ddl_deposite_to: params.ddl_deposite_to_id,
            payment_return_ref_id,
            patient_id: ctx.patient_id ?? params.patient_id,
            payment_details_ref_id: uuidv4(),
            billing_header_id: ctx.billing_header_id ?? params.billing_header_id ?? null,
            payment_id: ctx.payment_id ?? 0,
            receipt_bill_id: 0,
            ...(ctx.payment_bill_id
                ? { payment_bill_id: ctx.payment_bill_id }
                : {}),
        },
    ];

    return {
        json_payment_bills: JSON.stringify(json_payment_bills),
        json_payment_details: JSON.stringify(json_payment_details),
        flag: ctx.Pay_for === "reg" ? "REG" : "",
        status: true,
        user_id: ctx.user_id ?? 0,
        session_id: "",
        language_id: 0,
        location_id: 0,
        installation_id: 1,
        org_id: 5,
        json_filter: "",
    };
}

export interface IPaymentReturnBindData {
    billing_header_id?: number;
    patient_id?: number;
    patient_encounter_id?: number;
    bill_amount?: number;
    paid_amount?: number;
    dues_amount?: number;
    return_amount?: number;
    balance_amount?: number;
    payment_id?: number;
    payment_mode?: string;
    payment_mode_id?: number;
    payment_bill_id?: number;
    bank_name?: string;
    txt_branch_name?: string;
    instrument_number?: number | string;
    instrument_date?: Date | null;
    dt_payment_date_time?: Date | null;
    dt_expiry_date?: Date | null | number;
    txt_card_number?: number | string;
    txt_upi_id?: number | string;
    swt_narration?: boolean;
    txt_narration_description?: string;
    ddl_deposite_to_id?: number | string;
    txt_bill_no?: string;
    Pay_for?: string;
}

export interface IBillingPaymentReturnRef {
    getData: () => Promise<{
        isValidated: boolean;
        params: IFormValue;
    }>;
    bindData: (data: IPaymentReturnBindData) => void;
    clearAll: () => void;
    focusAmount: () => void;
}

export interface IFormValue {
    tgl_recipt_mode: string;
    ddl_mode_type: string | null;
    txt_bank_name: string | number | null;
    txt_branch_name: string | number | null;
    txt_cheque_number: string | number | null;
    dt_cheque_date: Date | null;
    txt_demand_draft_number: string | number;
    dt_demand_draft_date: Date | null;
    txt_card_number: string | number | null;
    dt_expiry_date: Date | string | null;
    txt_upi_id: string | number | null;
    txt_transaction_number: string | number | null;
    ddl_deposite_to_id: string | number | null;
    swt_narration: boolean;
    txt_narration_description: string;
    txt_amount: number | string | null;
    txt_billing_amount: number | string | null;
    txt_paid_amount: number | string | null;
    txt_dues_amount: number | string | null;
    txt_balance_amount: number | string | null;
    dt_received_date: Date | null;
    dt_received_time: Date | null;
    payment_mode_id: number | null;
    payment_mode: string | null;
    payment_bill_id: number | null;
    billing_header_id?: number;
    patient_id?: number;
    patient_encounter_id?: number;
}

const defaultValue: IFormValue = {
    tgl_recipt_mode: "Return Mode",
    ddl_mode_type: "Cash",
    txt_bank_name: "",
    txt_branch_name: "",
    txt_cheque_number: "",
    dt_cheque_date: null,
    txt_demand_draft_number: "",
    dt_demand_draft_date: null,
    txt_card_number: null,
    dt_expiry_date: null,
    txt_upi_id: null,
    txt_transaction_number: "",
    ddl_deposite_to_id: null,
    swt_narration: true,
    txt_narration_description: "",
    txt_amount: null,
    txt_billing_amount: null,
    txt_paid_amount: null,
    txt_dues_amount: null,
    txt_balance_amount: null,
    dt_received_date: new Date(),
    dt_received_time: new Date(),
    payment_mode_id: null,
    payment_mode: null,
    payment_bill_id: null,
};

const iconMappingByCode: Record<string, React.ReactNode> = {
    Cash: <CurrencyRupeeIcon sx={{ ...iconSize_15px }} />,
    Cheque: <PaymentIcon sx={{ ...iconSize_15px }} />,
    UPI: <QrCodeIcon sx={{ ...iconSize_15px }} />,
    "Credit Card": <CreditCardIcon sx={{ ...iconSize_15px }} />,
    "Debit Card": <CreditCardIcon sx={{ ...iconSize_15px }} />,
    "Demand Draft": <PaymentIcon sx={{ ...iconSize_15px }} />,
    "Net Banking": <AccountBalanceIcon sx={{ ...iconSize_15px }} />,
    Swipe: <CreditCardIcon sx={{ ...iconSize_15px }} />,
    Contactless: <CreditCardIcon sx={{ ...iconSize_15px }} />,
    QR: <QrCodeIcon sx={{ ...iconSize_15px }} />,
};


function getMinAllowedTime(
    baseTime: Date,
    backRestrictionRaw: string | undefined
): Date | undefined {
    if (!backRestrictionRaw) return undefined;
    if (backRestrictionRaw === "No" || backRestrictionRaw === "Yes")
        return undefined;
    const minutes = Number(backRestrictionRaw);
    if (!isNaN(minutes)) return subMinutes(baseTime, minutes);
    return undefined;
}


interface IProps {
    disabled?: boolean;
    toogleType?: string;
    open: boolean;
    billedAmount?: IBillAmt;
}

const Bms_billing_payment_return = React.forwardRef<
    IBillingPaymentReturnRef,
    IProps
>(({ disabled = false, toogleType = "OPD", open, billedAmount }, ref) => {
    const methods = useForm<IFormValue>({ defaultValues: defaultValue });


    const { data: profileValueData } = useQuery<IGetProfileValuesEP[]>({
        queryKey: ["ModalPaymentReturnProfileValues"],
        refetchOnWindowFocus: false,
        queryFn: async () => {
            const res = await GetProfileValuesEP(
                PROFILE_VALUE_KEYS.join(","),
                true
            );
            return res?.data;
        },
    });

    const {
        handleSubmit,
        reset,
        getValues,
        setValue,
        setFocus,
        watch,
    } = methods;

    const mode = watch("ddl_mode_type");
    const narrationWatch = watch("swt_narration");

    const [minAllowedTime, setMinAllowedTime] = React.useState<
        Date | undefined
    >(undefined);

    const { data: GetAllMode } = useQuery({
        queryKey: ["BillingPayReturnAllMode"],
        queryFn: async () => {
            return await GetCommonValueEP(
                "PAYMENT_RETURN_MODE",
                true,
                5,
                1
            );
        },
    });

    const profileMap = React.useMemo<Record<string, string>>(() => {
        return (
            profileValueData?.reduce<Record<string, string>>((acc, cur) => {
                acc[cur.profile_code] = cur.profile_defind_value ?? "";
                return acc;
            }, {}) ?? {}
        );
    }, [profileValueData]);

    const paymentMode = React.useMemo(() => {
        return (GetAllMode?.data ?? []).map((item: any) => ({
            ...item,
            icon: iconMappingByCode[item.payment_mode_code] ?? null,
        }));
    }, [GetAllMode?.data]);

    console.log('paymentMode-', paymentMode);


    const { data: GetAllBanks } = useQuery({
        queryKey: ["BillingPayReturnAllBanks", mode],
        queryFn: async () => {
            const type = mode === "Cash" ? "cash" : "cashless";
            return await GetAllBanksEP(
                0,
                true,
                5,
                1,
                JSON.stringify({ used_for: "BILL", account_type: type })
            );
        },
    });

    React.useEffect(() => {
        setTimeout(() => {
            setValue("dt_received_date", new Date());
            setValue("dt_received_time", new Date());
        }, 500);

    }, [open]);


    React.useEffect(() => {
        if (!billedAmount) return;


        setTimeout(() => {
            setValue("txt_billing_amount", billedAmount.bill_amount ?? 0);
            setValue("txt_paid_amount", billedAmount.paid_amt ?? 0);
            setValue("txt_dues_amount", billedAmount.dues_amt ?? 0);

            setValue(
                "txt_amount",
                Number(billedAmount.dues_amt) < 0
                    ? Math.abs(Number(billedAmount.dues_amt))
                    : 0
            );

            setValue(
                "txt_balance_amount",
                billedAmount.return_amt ?? 0
            );
        },400);


    }, [billedAmount, setValue]);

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
        }
    }, [mode, GetAllBanks, setValue]);

    const receiptMode = React.useMemo(
        () =>
            paymentMode.find(
                (x: { payment_mode_code: string }) =>
                    x.payment_mode_code === mode
            ),
        [paymentMode, mode]
    );

    React.useEffect(() => {
        if (receiptMode && mode) {
            setValue("payment_mode_id", receiptMode?.payment_mode_id ?? null);
        }
    }, [receiptMode, mode, setValue]);

    React.useEffect(() => {
        const invoiceNo = getValues("billing_header_id") ?? "";
        const transactionText = mode === "Cash" ? "" : "TRANSACTION NO. ";
        const narration = `BEING ${(mode ?? "").toUpperCase()} AMOUNT RECEIVED AS ADVANCE TOWARDS HOSPITALISATION CHARGES ${transactionText}INVOICE NO ${invoiceNo}`;
        if (narrationWatch === true) {
            setValue("txt_narration_description", narration);
        } else {
            setValue("txt_narration_description", "");
        }
    }, [narrationWatch, mode, setValue]);

    React.useImperativeHandle(ref, () => ({
        getData: async () => {
            let isValidated = true;
            let params: IFormValue = defaultValue;

            await handleSubmit(
                (data: IFormValue) => {

                    debugger;

                    const amount = data?.txt_amount === "" ? 0 : Number(data?.txt_amount ?? 0);
                    const maxReturn = Math.abs(
                        Number(billedAmount?.dues_amt ?? 0)
                    );

                    if (amount <= 0) {
                        isValidated = false;
                        toast.error("Amount must be greater than 0");
                        return;
                    }

                    if (amount > maxReturn) {
                        isValidated = false;
                        toast.error(
                            `Return amount cannot exceed ${maxReturn}`
                        );
                        return;
                    }

                    params = {
                        ...data,
                        payment_mode_id:
                            receiptMode?.payment_mode_id ?? null,
                        txt_amount: Number(data?.txt_amount) ?? null,
                    };
                },
                (errors: FieldErrors<IFormValue>) => {
                    isValidated = false;
                    const firstKey = Object.keys(
                        errors
                    )[0] as keyof FieldErrors<IFormValue>;
                    toast.error(errors[firstKey]?.message as string);
                }
            )();

            return { isValidated, params };
        },
        bindData: (data: IPaymentReturnBindData) => {
            const baseTime = data?.dt_payment_date_time
                ? new Date(data.dt_payment_date_time)
                : new Date();
            const raw = String(
                profileMap?.["MONEY_RETURN_BACK_TIME_RESTRICTION"] ?? ""
            );
            setMinAllowedTime(getMinAllowedTime(baseTime, raw));

            const cashAccount = (GetAllBanks?.data ?? [])
                .flatMap((bank: any) => bank?.account_lists || [])
                .find((acc: any) => acc?.account_number === "CASH");

            if (data?.payment_id && data.payment_id > 0) {
                const fullDT = data?.dt_payment_date_time
                    ? new Date(data.dt_payment_date_time)
                    : new Date();

                const onlyDate = new Date(
                    fullDT.getFullYear(),
                    fullDT.getMonth(),
                    fullDT.getDate()
                );
                const onlyTime = new Date(
                    1970, 0, 1,
                    fullDT.getHours(),
                    fullDT.getMinutes(),
                    fullDT.getSeconds()
                );

                reset({
                    ...defaultValue,
                    tgl_recipt_mode: "Return Mode",
                    ddl_mode_type: data?.payment_mode || "Cash",
                    txt_bank_name: data?.bank_name ?? "",
                    txt_branch_name: data?.txt_branch_name ?? "",
                    txt_cheque_number:
                        data?.payment_mode === "Cheque"
                            ? data?.instrument_number ?? ""
                            : "",
                    dt_cheque_date:
                        data?.payment_mode === "Cheque" &&
                            data?.instrument_date &&
                            !isNaN(
                                new Date(data.instrument_date).getTime()
                            )
                            ? new Date(data.instrument_date)
                            : null,
                    txt_demand_draft_number:
                        data?.payment_mode === "Demand Draft"
                            ? data?.instrument_number ?? ""
                            : "",
                    dt_demand_draft_date:
                        data?.payment_mode === "Demand Draft" &&
                            data?.instrument_date &&
                            !isNaN(
                                new Date(data.instrument_date).getTime()
                            )
                            ? new Date(data.instrument_date)
                            : null,
                    dt_expiry_date:
                        data?.dt_expiry_date &&
                            !isNaN(
                                new Date(
                                    data.dt_expiry_date as Date
                                ).getTime()
                            )
                            ? new Date(data.dt_expiry_date as Date)
                            : null,
                    txt_transaction_number:
                        data?.instrument_number ?? "",
                    txt_card_number: data?.txt_card_number ?? null,
                    txt_upi_id: data?.txt_upi_id ?? "",
                    ddl_deposite_to_id: data?.ddl_deposite_to_id ?? null,
                    swt_narration: data?.swt_narration ?? true,
                    txt_narration_description:
                        data?.txt_narration_description ?? "",
                    payment_mode_id: data?.payment_mode_id ?? null,
                    payment_mode: data?.payment_mode ?? null,
                    payment_bill_id: data?.payment_bill_id ?? null,
                    billing_header_id: data?.billing_header_id,
                    patient_id: data?.patient_id,
                    patient_encounter_id: data?.patient_encounter_id,
                    dt_received_date: new Date(),
                    dt_received_time: new Date(),

                });
            } else {
                // reset({
                //     ...defaultValue,
                //     ddl_deposite_to_id:
                //         cashAccount?.bank_account_id ?? null,
                //     tgl_recipt_mode: "Return Mode",
                //     ddl_mode_type: "Cash",
                //     txt_billing_amount: data?.bill_amount ?? null,
                //     txt_paid_amount: data?.paid_amount ?? null,
                //     txt_dues_amount: data?.dues_amount ?? null,
                //     txt_balance_amount: data?.balance_amount ?? null,
                //     txt_amount: ("") as unknown as number,
                //     billing_header_id: data?.billing_header_id,
                //     patient_id: data?.patient_id,
                //     patient_encounter_id: data?.patient_encounter_id,
                //     dt_received_date: new Date(),
                //     dt_received_time: new Date(),
                // });
            }
        },

        clearAll: () => {
            reset({
                ...defaultValue,
                dt_received_date: new Date(),
                dt_received_time: new Date(),
                txt_amount: ("") as unknown as number ,
            });
        },

        focusAmount: () => {
            setTimeout(() => {
                setFocus("txt_amount");
            }, 100);
        },
    }), [
        receiptMode,
        profileMap,
        GetAllBanks,
        reset,
        setFocus,billedAmount]);
    const disabledInputSx = {
        "&.Mui-disabled": {
            backgroundColor: "#eee !important",
            color: "#000 !important",
            border: "1px solid #ccc !important",
            cursor: "not-allowed !important",
        },
        textAlign: "right" as const,
    };

    return (
        <FormProvider {...methods}>
            <Grid container spacing={1}>

                <Grid xs={6}>
                    <DatePickerRF
                        name="dt_received_date"
                        label="Transaction Date"
                        ampm={false}
                        disabled={
                            profileMap?.["MONEY_RETURN_BACK_DATE_RESTRICTION"] === "No"
                                ? true
                                : disabled
                        }
                        formControlSx={{ "& .MuiInput-root": { width: "100%" } }}
                    />
                </Grid>

                <Grid xs={6}>
                    <TimePickerRF
                        name="dt_received_time"
                        label="Transaction Time"
                        ampm={false}
                        disabled={
                            String(
                                profileMap?.["MONEY_RETURN_BACK_TIME_RESTRICTION"]
                            )
                                ? true
                                : disabled
                        }
                        minTime={minAllowedTime as any}
                        formControlSx={{ "& .MuiInput-root": { width: "100%" } }}
                    />
                </Grid>

                <Grid xs={12} md={6}>
                    <SelectRF
                        name="ddl_mode_type"
                        label="Mode"
                        disabled={disabled}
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
                        {paymentMode?.map(
                            (option: {
                                payment_mode_id: number;
                                icon: React.ReactNode;
                                display_name: string;
                                payment_mode_code: string;
                            }) => (
                                <Option
                                    key={option.payment_mode_id}
                                    value={option.payment_mode_code}
                                    label={
                                        <Box
                                            sx={{
                                                display: "flex",
                                                alignItems: "center",
                                                gap: 1,
                                            }}
                                        >
                                            {option.icon}
                                            {option.display_name}
                                        </Box>
                                    }
                                >
                                    <ListItemDecorator>
                                        {option.icon}
                                    </ListItemDecorator>
                                    {option.display_name}
                                </Option>
                            )
                        )}
                    </SelectRF>
                </Grid>

                <Grid xs={12} md={6}>
                    <InputRF
                        autoComplete="off"
                        name="txt_amount"
                        label="Return Amount"
                        thousand_separator
                        isRequired

                        // rules={{
                        //     required: "Return amount is required"
                        // }}

                        disabled={disabled}
                        rootSx={{ ...disabledInputSx }}
                    />
                </Grid>

                {(mode === "Cheque" ||
                    mode === "Debit Card" ||
                    mode === "Credit Card" ||
                    mode === "Demand Draft") && (
                        <Grid xs={6}>
                            <InputRF
                                name="txt_bank_name"
                                label="Bank Name"
                                disabled={disabled}
                                rootSx={disabledInputSx}
                            />
                        </Grid>
                    )}

                {(mode === "Cheque" || mode === "Demand Draft") && (
                    <Grid xs={6}>
                        <InputRF
                            name="txt_branch_name"
                            label="Branch Name"
                            disabled={disabled}
                            rootSx={disabledInputSx}
                        />
                    </Grid>
                )}

                {mode === "Cheque" && (
                    <Grid xs={6}>
                        <InputRF
                            name="txt_cheque_number"
                            label="Cheque Number"
                            disabled={disabled}
                            rootSx={disabledInputSx}
                        />
                    </Grid>
                )}

                {mode === "Cheque" && (
                    <Grid xs={6}>
                        <DatePickerRF
                            name="dt_cheque_date"
                            label="Cheque Date"
                            disabled={disabled}
                            formControlSx={{
                                "& .MuiInput-root": { width: "100%" },
                            }}
                        />
                    </Grid>
                )}

                {mode === "UPI" && (
                    <Grid xs={6}>
                        <InputRF
                            name="txt_upi_id"
                            label="UPI ID"
                            disabled={disabled}
                            rootSx={disabledInputSx}
                        />
                    </Grid>
                )}

                {(mode === "UPI" ||
                    mode === "Debit Card" ||
                    mode === "Credit Card" ||
                    mode === "Net Banking") && (
                        <Grid xs={6}>
                            <InputRF
                                name="txt_transaction_number"
                                label="Transaction Number"
                                disabled={disabled}
                                rootSx={disabledInputSx}
                            />
                        </Grid>
                    )}

                {(mode === "Debit Card" || mode === "Credit Card") && (
                    <Grid xs={6}>
                        <InputRF
                            name="txt_card_number"
                            label="Card Number"
                            disabled={disabled}
                            rootSx={disabledInputSx}
                        />
                    </Grid>
                )}

                {(mode === "Debit Card" || mode === "Credit Card") && (
                    <Grid xs={6}>
                        <DatePickerRF
                            name="dt_expiry_date"
                            label="Expiry Date"
                            disabled={disabled}
                            format="MM/yyyy"
                            formControlSx={{
                                "& .MuiInput-root": { width: "100%" },
                            }}
                        />
                    </Grid>
                )}

                {mode === "Demand Draft" && (
                    <Grid xs={6}>
                        <InputRF
                            name="txt_demand_draft_number"
                            label="Demand Draft Number"
                            disabled={disabled}
                            rootSx={disabledInputSx}
                        />
                    </Grid>
                )}

                {mode === "Demand Draft" && (
                    <Grid xs={6}>
                        <DatePickerRF
                            name="dt_demand_draft_date"
                            label="Demand Draft Date"
                            disabled={disabled}
                            formControlSx={{
                                "& .MuiInput-root": { width: "100%" },
                            }}
                        />
                    </Grid>
                )}



                {toogleType === "reg" && (
                    <Grid xs={6}>
                        <InputRF
                            name="txt_balance_amount"
                            label="Balance Amount"
                            thousand_separator
                            disabled
                            rootSx={disabledInputSx}
                        />
                    </Grid>
                )}

                {toogleType !== "reg" && (
                    <>
                        <Grid xs={6}>
                            <InputRF
                                name="txt_billing_amount"
                                label="Billing Amount"
                                thousand_separator
                                disabled
                                rootSx={disabledInputSx}
                            />
                        </Grid>

                        <Grid xs={6}>
                            <InputRF
                                name="txt_paid_amount"
                                label="Paid Amount"
                                thousand_separator
                                disabled
                                rootSx={disabledInputSx}
                            />
                        </Grid>

                        <Grid xs={6}>
                            <InputRF
                                name="txt_dues_amount"
                                label="Dues Amount"
                                thousand_separator
                                disabled
                                rootSx={disabledInputSx}
                            />
                        </Grid>
                    </>
                )}

                <Grid xs={12} md={6}>
                    <SelectRF
                        name="ddl_deposite_to_id"
                        label="Issued To"
                        disabled={disabled}
                    >
                        {GetAllBanks?.data?.map(
                            (
                                bank: {
                                    account_lists: {
                                        bank_account_id: number;
                                        account_number: string | number;
                                    }[];
                                    bank_name: string;
                                }
                            ) =>
                                bank?.account_lists?.map(
                                    (account: {
                                        bank_account_id: number | null;
                                        account_number: string | number;
                                    }) => (
                                        <Option
                                            key={account?.bank_account_id}
                                            value={account?.bank_account_id}
                                        >
                                            {bank.bank_name} -{" "}
                                            {account.account_number}
                                        </Option>
                                    )
                                )
                        )}
                    </SelectRF>
                </Grid>

                <Grid xs={12} md={6} sx={{
                    display: 'flex',
                    justifyContent: "left",
                    alignItems: "end"
                }}>
                    <Stack direction="row" gap={1}>
                        <FormLabelAT
                            sx={{ display: "flex", justifyContent: "center" }}
                        >
                            Narration
                        </FormLabelAT>
                        <SwitchRF
                            name="swt_narration"
                            size="sm"
                            disabled={disabled}
                        />
                    </Stack>
                </Grid>

                {narrationWatch && (
                    <Grid xs={12}>
                        <TextAreaRF
                            name="txt_narration_description"
                            label="Narration Description"
                            minRows={3}
                            disabled={disabled}
                        />
                    </Grid>
                )}
            </Grid>
        </FormProvider>
    );
});

Bms_billing_payment_return.displayName = "Bms_billing_payment_return";

export default React.memo(Bms_billing_payment_return);
