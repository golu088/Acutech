"use client";
import * as React from "react";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import { Grid, IconButton, Option, Stack, Tooltip, Typography } from "@mui/joy";
import InputRF from "@acutech_lib/InputRF";
import { FormProvider, useForm } from "react-hook-form";
import { SxProps } from "@mui/joy/styles/types";
import { useMediaQuery, useTheme } from "@mui/material";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import { CSSInputStartDecorator, inputEndDecorator2CSS, inputStartDecorator1CSS } from "@acutech_appearance/customStyle";
import SelectRF from "@acutech_lib/SelectRF";
import AddIcon from "@mui/icons-material/Add";
import { useQuery } from "@tanstack/react-query";
import { GetReceiptModesEP } from "@acutech_WEP_GLOBAL/BMS/bms_receipt_modesWEB/bms_receipt_modesWEB";
import { IGetReceiptModesEP } from "@acutech_WEP_GLOBAL/BMS/bms_receipt_modesWEB/Ibms_receipt_modesWEB";
import Loader2 from "@acutech_LAYOUTS/Loader2";
import dynamic from "next/dynamic";
import { ICapturedPaymentReturn } from "./bms_credit_memo_payment_return_model_seg";
import { buildPaymentReturnSaveJson, IBuildSaveJsonContext, IFormValue } from "./bms_credit_memo_payment_return_seg";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";
import { IPatientRegDetailsTem1 } from "@acutech_modules/FDS/fds_templates/Ifds_patient_registration_details_segment";


const Bms_credit_memo_payment_return_model_seg = dynamic(
    () => import("./bms_credit_memo_payment_return_model_seg"),
    {
        ssr: false,
        loading: () => <Loader2 size="small" msg="Loading..." sx={{ position: 'relative' }} />,
    }
);
interface IProps {
    BillAmountData?: any
    ItemData?: any[]
    isNav: boolean;
    patientDetail?: IPatientRegDetailsTem1 | null
}

export interface IBillDetailSegRef {
    getData: () => {
        txt_payment_return_amount: string | number;
        ddl_payment_mode_id: number;
        json_payment_return_details: string | null;
        json_payment_return_bills: string | null;
    };
    reset: () => void;
}
``
const gridSx: SxProps = {
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-end",
};

const stackSx: SxProps = {
    alignItems: "end",
};

interface ICustomTypographyDefVal {
    txt_input: string;
}
export const customLayoutSet3Sx = {
    "& .ToolBarContainer": {
        height: "29px !important",
        paddingTop: "2px",
        minHeight: "unset !important",
    },
};

export const titleContainerSx = {
    padding: "2px 0px 1px 0px !important",
    "& .MuiTypography-root": {},
};
export const decoraterSx = {
    height: { lg: "var(--Input-minHeight)", md: undefined },
    minHeight: { lg: "var(--Input-minHeight)", md: "auto" },
};

const CustomTypography = React.memo(
    ({
        label,
        value,
        sxLabel,
        sxValue,
        order,
        tooltip,
        isMoney = true,
    }: {
        label: string;
        value: string | React.ReactNode;
        sxLabel?: SxProps;
        sxValue?: SxProps;
        order?: number;
        tooltip?: string;
        isMoney?: boolean;
    }) => {
        const formMethods = useForm<ICustomTypographyDefVal>({
            mode: "onBlur",
            defaultValues: { txt_input: "0.00" },
        });

        const {
            setValue,
        } = formMethods;

        React.useEffect(() => {
            setValue("txt_input", Number(value ?? 0)?.toFixed(2) ?? "0.00");
        }, [value]);

        return (
            <FormProvider {...formMethods}>
                <Stack
                    direction={"row"}
                    sx={{
                        order,
                        alignSelf: "end",
                        ...stackSx,
                    }}
                >
                    <Typography
                        sx={{
                            fontSize: { xs: "12px", lg: "11px" },
                            fontWeight: 600,
                            alignSelf: "center",
                            lineHeight: 1.2,
                            textAlign: "end",
                            ...sxLabel,
                            minWidth: { md: "80px", lg: "90px" },
                        }}
                    >
                        {label}
                    </Typography>

                    <Typography
                        sx={{
                            fontSize: { xs: "12px", lg: "11px" },
                            fontWeight: 600,
                            alignSelf: "center",
                            lineHeight: 1.2,
                            minWidth: "10px",
                            textAlign: "center",
                        }}
                    >
                        {":"}
                    </Typography>
                    <Tooltip title={tooltip ?? ""} arrow>
                        <InputRF
                            name={"txt_input"}
                            variant="outlined"
                            disabled={true}
                            value={(value as string) ?? ""}
                            rootSx={{
                                "&.Mui-disabled": {
                                    backgroundColor: "#eee !important",
                                    color: "#000 !important",
                                    border: "1px solid #ccc !important",
                                    cursor: "not-allowed !important",
                                },
                                textAlign: "right",
                                ...sxValue
                            }}
                        />
                    </Tooltip>
                </Stack>
            </FormProvider>
        );
    }
);

const InputLabel = React.memo(
    ({ label, labelSx }: { label?: string; labelSx?: SxProps }) => {
        return (
            <Stack direction={"row"}>
                <FormLabelAT
                    sx={{ minWidth: "49px", justifyContent: "flex-end", ...labelSx }}
                >
                    {label}
                </FormLabelAT>
                <FormLabelAT sx={{ margin: "0px 5px" }}>:</FormLabelAT>
            </Stack>
        );
    }
);

InputLabel.displayName = "InputLabel";

export interface IDefValue {
    txt_payment_return_amount?: number | string;
    ddl_payment_mode_id?: number;
}
const defaultValue: IDefValue = {
    ddl_payment_mode_id: 0,
    txt_payment_return_amount: "",
};

const Bms_credit_memo_bill_detail_seg = (
    {
        ref,
        ...props
    }: IProps & {
        ref?: React.RefObject<IBillDetailSegRef | null>;
    }
) => {
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

    const vItemData = props?.ItemData;
    const [isPaymentReturnPopupVisible, setIsPaymentReturnPopupVisible] = React.useState(false);
    const [selectedPaymentModeId, setSelectedPaymentModeId] = React.useState<number | undefined>();
    const [paymentReturnCapture, setPaymentReturnCapture] =
        React.useState<ICapturedPaymentReturn | null>(null);
    const [liveCashSaveJson, setLiveCashSaveJson] =
        React.useState<ReturnType<typeof buildPaymentReturnSaveJson> | null>(null);
    const formMethods = useForm<IDefValue>({
        defaultValues: defaultValue,
    });

    const { SessionUser } = useCheckAuthentication();

    const {
        getValues,
        reset,
        setValue,
        watch,
    } = formMethods;

    const watchedAmount = watch("txt_payment_return_amount");
    const watchedModeId = watch("ddl_payment_mode_id");

    const { data: receiptModeList } = useQuery<IGetReceiptModesEP[]>({
        queryKey: ["payment Return"],
        queryFn: async () => {
            const res = await GetReceiptModesEP(0, "", "", true, 5, 1);
            return res?.data;
        },
    });

    // const totals = vItemData?.reduce(
    //     (acc: any, item: any) => {
    //         acc.total_amount += item.price || 0;
    //         acc.total_discount += item.discount_amt || 0;
    //         acc.amt_after_discount += item.total_after_discount || 0;
    //         acc.credit_memmo_amount += item.total || 0;
    //         acc.return_amt += item.return_amt || 0;

    //         return acc;
    //     },
    //     {
    //         total_amount: 0,
    //         total_discount: 0,
    //         amt_after_discount: 0,
    //         credit_memmo_amount: 0,
    //         return_amt: 0,
    //         paid_amt: 0
    //     }
    // );

    const vBillAmountData = Array.isArray(props?.BillAmountData)
        ? props?.BillAmountData?.[0]
        : props?.BillAmountData;

    const totals = React.useMemo(() => {
        return props?.isNav
            ? {
                total_amount: vBillAmountData?.total_bill_actual ?? vBillAmountData?.bill_amount_actual ?? 0,
                total_discount: vBillAmountData?.disc_amt ?? 0,
                amt_after_discount: vBillAmountData?.disc_amt ?? 0,
                credit_memmo_amount: vBillAmountData?.total_bill_amt ?? 0,
                return_amt: vBillAmountData?.return_amt ?? 0,
                paid_amt: vBillAmountData?.paid_memo_amount ?? 0,
                tax_amt: vBillAmountData?.tax_amt ?? 0,
                charge_amt: vBillAmountData?.charge_amt ?? 0,
                memo_dues: vBillAmountData?.memo_dues ?? 0,
                returnable_amt:
                    (vBillAmountData?.total_bill_amt ?? 0) - (vBillAmountData?.return_amt ?? 0),
            }
            : vItemData?.reduce(
                (acc: any, item: any) => {
                    const qty = Number(item.quantity ?? 0);
                    const price = Number(item.price ?? 0);

                    acc.total_amount += Number(item.total_before_discount ?? (qty * price)) || 0;
                    acc.total_discount += Number(item.after_memmo_disc_amt ?? item.discount_amt) || 0;
                    acc.amt_after_discount += Number(item.return_amt) || 0;
                    acc.credit_memmo_amount += Number(item.total ?? (Number(item.memmo_quantity ?? 0) * price)) || 0;
                    acc.return_amt += Number(item.return_amt) || 0;

                    return acc;
                },
                {
                    total_amount: 0,
                    total_discount: 0,
                    amt_after_discount: 0,
                    credit_memmo_amount: 0,
                    return_amt: 0,
                    paid_amt: 0,
                    tax_amt: 0,
                    charge_amt: 0,
                    memo_dues: 0,
                    returnable_amt: 0,
                }
            );
    }, [props?.isNav, vBillAmountData, vItemData]);
    const openPaymentReturnPopup = (modeId?: number) => {
        const vValue = getValues();
        const finalModeId = modeId ?? vValue?.ddl_payment_mode_id ?? 0;

        if (!finalModeId) return;

        setValue("ddl_payment_mode_id", finalModeId);
        setSelectedPaymentModeId(finalModeId);
        setIsPaymentReturnPopupVisible(true);
    };

    const selectedModeCode = React.useMemo(
        () =>
            receiptModeList?.find(
                (x: IGetReceiptModesEP) => x?.receipt_mode_id === selectedPaymentModeId
            )?.receipt_mode_code,
        [receiptModeList, selectedPaymentModeId]
    );

    const handleClosePaymentReturn = () => {
        setIsPaymentReturnPopupVisible(false);
        setSelectedPaymentModeId(undefined);

        if (!paymentReturnCapture) {
            const cashMode = receiptModeList?.find(
                (x) => x?.receipt_mode_code === "Cash"
            );
            if (cashMode) {
                setValue("ddl_payment_mode_id", cashMode.receipt_mode_id);
            }
        }
    };

    React.useEffect(() => {
        if (receiptModeList && receiptModeList.length > 0) {
            const cashMode = receiptModeList.find(
                (x: IGetReceiptModesEP) => x?.receipt_mode_code === "Cash"
            );
            if (cashMode) {
                setValue("ddl_payment_mode_id", cashMode.receipt_mode_id);
            }
        }
    }, [receiptModeList]);
    React.useEffect(() => {
        if (paymentReturnCapture) {
            setLiveCashSaveJson(null);
            return;
        }

        const vAmount = Number(watchedAmount ?? 0);
        if (!vAmount || vAmount <= 0) {
            setLiveCashSaveJson(null);
            return;
        }

        const modeCode =
            receiptModeList?.find((x) => x?.receipt_mode_id === Number(watchedModeId))
                ?.receipt_mode_code ?? "Cash";

        const liveParams: IFormValue = {
            tgl_recipt_mode: "Return Mode",
            ddl_mode_type: modeCode,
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
            swt_narration: false,
            txt_narration_description: "",
            txt_amount: vAmount,
            txt_billing_amount: totals?.credit_memmo_amount ?? 0,
            txt_paid_amount: totals?.paid_amt ?? 0,
            txt_dues_amount: totals?.return_amt ?? 0,
            txt_balance_amount: totals?.return_amt ?? 0,
            dt_received_date: new Date(),
            dt_received_time: new Date(),
            payment_mode_id: Number(watchedModeId) || null,
            payment_mode: modeCode,
            payment_bill_id: null,
            billing_header_id: props?.BillAmountData?.billing_header_id,
            patient_id: props?.BillAmountData?.patient_id,
        };

        const ctx: IBuildSaveJsonContext = {
            Pay_for: "creditMemo",
            tgl_payment_return_type: "Return Mode",
            billing_header_id: props?.BillAmountData?.billing_header_id ?? null,
            patient_id: props?.BillAmountData?.patient_id,
            payment_id: 0,
            user_id: SessionUser?.user_id ?? 0,
        };

        const built = buildPaymentReturnSaveJson(liveParams, ctx);
        setLiveCashSaveJson((prev) => {
            if (prev?.json_payment_details === built.json_payment_details) {
                return prev;
            }
            return built;
        });
    }, [
        watchedAmount,
        watchedModeId,
        paymentReturnCapture,
        receiptModeList,
        totals?.credit_memmo_amount,
        totals?.paid_amt,
        totals?.return_amt,
        props?.BillAmountData?.billing_header_id,
        props?.BillAmountData?.patient_id,
        SessionUser?.user_id,
    ]);
    // React.useImperativeHandle(ref, () => ({
    //     getData: () => {
    //         const data = {
    //             txt_payment_return_amount: getValues("txt_payment_return_amount") ?? "",
    //             ddl_payment_mode_id: Number(getValues("ddl_payment_mode_id") ?? 0),
    //             json_payment_return_details:
    //                 paymentReturnCapture?.saveJson?.json_payment_details ?? null,
    //             json_payment_return_bills:
    //                 paymentReturnCapture?.saveJson?.json_payment_bills ?? null,
    //         };

    //         console.log("=== Bill Detail Seg getData() ===", data);
    //         return data;
    //     },
    //     reset: () => {
    //         setPaymentReturnCapture(null);
    //         setSelectedPaymentModeId(undefined);
    //         reset({ ...defaultValue });
    //         const cashMode = receiptModeList?.find(
    //             (x) => x?.receipt_mode_code === "Cash"
    //         );
    //         if (cashMode) {
    //             setValue("ddl_payment_mode_id", cashMode.receipt_mode_id);
    //         }
    //     },
    // }), [paymentReturnCapture, getValues, reset, receiptModeList]);

    React.useEffect(() => {
        if (props?.isNav === true) {
            setValue("txt_payment_return_amount", Number(vBillAmountData?.return_amt ?? 0).toFixed(2));
        }

    }, [props?.isNav, vBillAmountData,])
    React.useImperativeHandle(ref, () => ({
        getData: () => {
            const data = {
                txt_payment_return_amount: getValues("txt_payment_return_amount") ?? "",
                ddl_payment_mode_id: Number(getValues("ddl_payment_mode_id") ?? 0),
                json_payment_return_details:
                    paymentReturnCapture?.saveJson?.json_payment_details ??
                    liveCashSaveJson?.json_payment_details ??
                    null,
                json_payment_return_bills:
                    paymentReturnCapture?.saveJson?.json_payment_bills ??
                    liveCashSaveJson?.json_payment_bills ??
                    null,
            };

            console.log("=== Bill Detail Seg getData() ===", data);
            return data;
        },
        reset: () => {
            setPaymentReturnCapture(null);
            setLiveCashSaveJson(null);
            setSelectedPaymentModeId(undefined);
            reset({ ...defaultValue });
            const cashMode = receiptModeList?.find(
                (x) => x?.receipt_mode_code === "Cash"
            );
            if (cashMode) {
                setValue("ddl_payment_mode_id", cashMode.receipt_mode_id);
            }
        },
    }), [paymentReturnCapture, liveCashSaveJson, getValues, reset, receiptModeList]);
    return (
        <FormProvider {...formMethods}>
            <LayoutSet1 title={"Bill Details"}
                toolbarSx={{ flexGrow: 1 }}
                sx={isMobile ? undefined : customLayoutSet3Sx}
                titleContainerSx={isMobile ? undefined : titleContainerSx}
                showDivider={false}
                toolbar={
                    <Grid
                        container
                        spacing={1}
                        sx={{
                            justifyContent: { xs: "flex-start", lg: "flex-end" },
                            ".MuiFormControl-root": { display: "grid" },
                            "& .MuiInput-input": { paddingRight: "6px", textAlign: "end" },
                            "& .MuiSelect-root": decoraterSx,
                        }}
                        width={"100%"}
                    >

                        <Grid xs={12} sm={6} md={!props?.isNav ? 6 : 4} sx={CSSInputStartDecorator}>
                            <Stack direction={"row"} spacing={0.5}>
                                <InputLabel
                                    label={"Payment Return"}
                                    labelSx={{ minWidth: "92px" }}
                                ></InputLabel>

                                <InputRF
                                    name="txt_payment_return_amount"
                                    title={"Payment Return"}
                                    label={null}
                                    thousand_separator
                                    placeholder={"Payment Return"}
                                    disabled={props?.isNav}
                                    startDecorator={
                                        (!props?.isNav && (
                                            <SelectRF
                                                name="ddl_payment_mode_id"
                                                title={"Mode"}
                                                sx={inputStartDecorator1CSS}
                                            >
                                                {receiptModeList?.map((x: IGetReceiptModesEP) => (
                                                    <Option
                                                        key={x.receipt_mode_id}
                                                        value={x.receipt_mode_id}
                                                        onClick={() => {
                                                            if (x?.receipt_mode_code !== "Cash") {
                                                                openPaymentReturnPopup(x.receipt_mode_id);
                                                            }
                                                        }}
                                                    >
                                                        {x.display_name}
                                                    </Option>
                                                ))}
                                            </SelectRF>
                                        ))

                                    }
                                    endDecorator={
                                        (!props?.isNav && (
                                            <IconButton
                                                variant="solid"
                                                color="primary"
                                                sx={{ ...inputEndDecorator2CSS, ...decoraterSx }}
                                                onClick={() => openPaymentReturnPopup()}
                                            >
                                                <AddIcon fontSize="small"></AddIcon>
                                            </IconButton>))
                                    }
                                />
                            </Stack>
                        </Grid>
                    </Grid>
                }
            >
                <Grid
                    container
                    xs={12}
                    md={12}
                    lg={12}
                    sx={{ ".MuiFormControl-root": { display: "grid" } }}
                    spacing={{ xs: 0.5, md: 0.5 }}
                >
                    <Grid xs={6} sm={4} md={3} lg={3} sx={gridSx}>
                        <CustomTypography
                            label={"Total Amount"}
                            tooltip={"Total Amount"}
                            value={totals?.total_amount ?? 0.0}
                            sxLabel={{ minWidth: { md: "90px", lg: "95px" } }}
                        ></CustomTypography>
                    </Grid>
                    <Grid xs={6} sm={4} md={4.5} lg={4.5} sx={gridSx}>
                        <CustomTypography
                            label={"Total Discount"}
                            tooltip={"Total Discount"}
                            value={totals?.total_discount ?? 0.0}
                            sxLabel={{ minWidth: { md: "140px", lg: "150px" } }}
                        ></CustomTypography>
                    </Grid>

                    <Grid xs={6} sm={4} md={4.5} lg={4.5} sx={gridSx}>
                        <CustomTypography
                            label={"Returnable Amt"}
                            tooltip={"Returnable Amt"}
                            value={!props?.isNav ? totals?.return_amt ?? 0.0 : totals?.returnable_amt ?? 0.0}
                            sxLabel={{ minWidth: { md: "140px", lg: "150px" } }}
                        ></CustomTypography>
                    </Grid>

                    <Grid xs={6} sm={4} md={3} lg={3} sx={gridSx}>
                        <CustomTypography
                            label={"Tax (+)"}
                            tooltip={"Tax (+)"}
                            value={totals?.tax_amt ?? 0.0}
                            sxLabel={{ minWidth: { md: "90px", lg: "95px" } }}
                        ></CustomTypography>
                    </Grid>

                    <Grid xs={6} sm={4} md={4.5} lg={4.5} sx={gridSx}>
                        <CustomTypography
                            label={"Amt. After Disc."}
                            tooltip={"Amt. After Discount"}
                            value={totals?.amt_after_discount ?? 0.0}
                            sxLabel={{ minWidth: { md: "140px", lg: "150px" } }}
                        ></CustomTypography>
                    </Grid>

                    <Grid xs={6} sm={4} md={4.5} lg={4.5} sx={gridSx}>
                        {props?.isNav ? (
                            <CustomTypography
                                label={"Return Amt."}
                                tooltip={"Return Amount"}
                                value={totals?.return_amt ?? 0.0}
                                sxLabel={{ minWidth: { md: "140px", lg: "150px" } }}
                            ></CustomTypography>
                        ) : ("")}

                    </Grid>

                    <Grid xs={6} sm={4} md={3} lg={3} sx={gridSx}>
                        <CustomTypography
                            label={"Charge (+)"}
                            tooltip={"Charge (+)"}
                            value={totals?.charge_amt ?? 0.0}
                            sxLabel={{ minWidth: { md: "90px", lg: "95px" } }}
                        ></CustomTypography>
                    </Grid>

                    <Grid xs={6} sm={4} md={4.5} lg={4.5} sx={gridSx}>
                        <CustomTypography
                            label={"Memo Amt."}
                            tooltip={"Credit Memo Amount"}
                            value={totals?.credit_memmo_amount ?? 0.0}
                            sxLabel={{ minWidth: { md: "140px", lg: "150px" } }}
                        ></CustomTypography>
                    </Grid>

                    <Grid xs={6} sm={4} md={4.5} lg={4.5} sx={gridSx}>
                        <CustomTypography
                            label={"Dues Amt."}
                            tooltip={"Payment Dues Amount"}
                            value={!props?.isNav ? totals?.return_amt ?? 0.0 : totals?.memo_dues ?? 0.0}
                            sxLabel={{ minWidth: { md: "140px", lg: "150px" } }}
                        ></CustomTypography>
                    </Grid>
                </Grid>
            </LayoutSet1>

            {isPaymentReturnPopupVisible && (
                <Bms_credit_memo_payment_return_model_seg
                    open={isPaymentReturnPopupVisible}
                    toogleType="OPD"
                    bindData={{
                        billing_header_id: props?.BillAmountData?.billing_header_id,
                        patient_id: props?.BillAmountData?.patient_id,
                        bill_amount: totals?.credit_memmo_amount,
                        paid_amount: totals?.paid_amt,
                        dues_amount: totals?.return_amt,
                        balance_amount: totals?.return_amt,
                        payment_mode: selectedModeCode,
                        preset_amount: getValues("txt_payment_return_amount"),
                    }}
                    context={{
                        Pay_for: "creditMemo",
                        tgl_payment_return_type: "Return Mode",
                        billing_header_id: props?.BillAmountData?.billing_header_id,
                        patient_id: props?.BillAmountData?.patient_id,
                        payment_id: 0,
                        uhid: props?.patientDetail?.ssn,
                        patient_name: props?.patientDetail?.patient_name,
                        txt_bill_no: props?.patientDetail?.billing_number,
                    }}
                    onClose={handleClosePaymentReturn}
                    onCapture={(captured) => {
                        console.log("=== Payment Return Captured ===", captured);

                        setPaymentReturnCapture(captured);

                        const matchedMode = receiptModeList?.find(
                            (x: IGetReceiptModesEP) => x?.receipt_mode_code === captured.payment_mode
                        );

                        setValue("txt_payment_return_amount", Number(captured.txt_amount ?? 0).toFixed(2));
                        setValue("ddl_payment_mode_id", matchedMode?.receipt_mode_id ?? 0);
                        setSelectedPaymentModeId(matchedMode?.receipt_mode_id ?? undefined);
                        setIsPaymentReturnPopupVisible(false);
                    }}
                />
            )}
        </FormProvider>
    )
}
export default React.memo(Bms_credit_memo_bill_detail_seg)
Bms_credit_memo_bill_detail_seg.displayName = 'Bms_credit_memo_bill_detail_seg'