"use client";

import * as React from "react";
import {
    Modal,
    ModalDialog,
    ModalClose,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    Typography,
    Box,
    Grid,
} from "@mui/joy";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import Bms_billing_payment_return, {
    IBillingPaymentReturnRef,
    IPaymentReturnBindData,
    buildPaymentReturnSaveJson,
    IBuildSaveJsonContext,
} from "./bms_billing_payment_return";
import {
    InsertUpdatePaymentReturnEP,
} from "@acutech_WEP_FORMS/BMS/bms_paymentsWEB/bms_paymentsWEB";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";
import { CSSDialogTitle } from "@acutech_appearance/customStyle";
import PaymentsIcon from "@mui/icons-material/Payments";
import { IBillAmt } from "../bms_billing_amount_sgm";
import { GetBillingHeaderDetailsEP } from "@acutech_WEP_GLOBAL/BMS/bms_billingWEB/bms_billingWEB";
import LayoutSet1 from "@acutech_LAYOUTS/LayoutSet1";



export interface IPaymentReturnModalContext {
    /** "OPD" | "IPD" | "reg" | "creditMemo" | "booking" | "casualty" */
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
    patient_name?: string;
    uhid?: string;
}

export interface IProps {
    open: boolean;
    onClose: () => void;
    onSaveSuccess?: (result: {
        payment_id: number;
        Pay_for: string;
    }) => void;
    bindData?: IPaymentReturnBindData;
    context?: IPaymentReturnModalContext;
    toogleType?: string;
    profileMap?: Record<string, string>;
}


const Bms_billing_payment_return_modal = ({
    open,
    onClose,
    onSaveSuccess,
    bindData,
    context,
    toogleType = "OPD",
    profileMap: externalProfileMap,
}: IProps) => {
    const queryClient = useQueryClient();
    const { SessionUser } = useCheckAuthentication();

    const paymentReturnRef = React.useRef<IBillingPaymentReturnRef>(null);
    const [isSaving, setIsSaving] = React.useState(false);

    const billingHeaderId = context?.billing_header_id ?? bindData?.billing_header_id;
    const patientId = context?.patient_id ?? bindData?.patient_id;


    const { data: billedAmount } = useQuery<IBillAmt>({
        queryKey: ["Billed Details Payment Return", billingHeaderId, open],
        enabled: !!billingHeaderId,
        queryFn: async () => {
            const res = await GetBillingHeaderDetailsEP(
                billingHeaderId ?? 0,
                "AMOUNT_DETAILS",
                true,
                5,
                1
            );
            return res?.data;
        },
    });

    React.useEffect(() => {
        if (open && bindData) {
            setTimeout(() => {
                paymentReturnRef.current?.bindData(bindData);
                paymentReturnRef.current?.focusAmount();
            }, 150);
        }
        if (!open) {
            paymentReturnRef.current?.clearAll();
        }
    }, [open, bindData]);

    const handleSubmit = async () => {
        const res = await paymentReturnRef.current?.getData();
        if (!res || !res.isValidated) return;

        if (!context) {
            toast.error(
                "Payment context is missing. Please provide Pay_for, billing_header_id etc."
            );
            return;
        }

        const ctx: IBuildSaveJsonContext = {
            Pay_for: context.Pay_for,
            tgl_payment_return_type: context.tgl_payment_return_type,
            txt_bill_no: context.txt_bill_no,
            txt_adm_no: context.txt_adm_no,
            txt_reg_no: context.txt_reg_no,
            txt_booking_no: context.txt_booking_no,
            txt_casualty_no: context.txt_casualty_no,
            txt_services: context.txt_services,
            txt_memo_no: context.txt_memo_no,
            billing_header_id: context.billing_header_id ?? null,
            patient_id: context.patient_id,
            payment_id: context.payment_id ?? 0,
            user_id: SessionUser?.user_id ?? 0,
            payment_bill_id: res.params.payment_bill_id ?? undefined,
        };

        const saveJson = buildPaymentReturnSaveJson(res.params, ctx);

        try {
            setIsSaving(true);
            const apiRes = await InsertUpdatePaymentReturnEP(saveJson);
            toast[apiRes.action as "success"](apiRes?.title);

            if (apiRes.action === "success") {

                queryClient.invalidateQueries({
                    queryKey: ["getPaymentDetailsKey"],
                });

                if (
                    apiRes?.data?.payment_id > 0 &&
                    apiRes?.data?.Pay_for !== ""
                ) {
                    onSaveSuccess?.({
                        payment_id: apiRes.data.payment_id,
                        Pay_for: apiRes.data.Pay_for,
                    });
                }

                paymentReturnRef.current?.clearAll();
                if (bindData) {
                    setTimeout(() => {
                        paymentReturnRef.current?.bindData(bindData);
                    }, 100);
                }
            }
        } catch {
            toast.error("Something went wrong");
        } finally {
            setIsSaving(false);
        }
    };

    const statusColor = (status?: string) => {
        if (!status) return "neutral";
        if (status.toLowerCase().includes("cancel")) return "danger";
        if (status.toLowerCase().includes("success")) return "success";
        return "primary";
    };

    return (
        <Modal
            open={open}
            onClose={() => {
                if (!isSaving) onClose();
            }}
        >
            <ModalDialog
                size="lg"
                sx={{
                    width: { xs: "75vw", sm: 430 },
                    display: "flex",
                    flexDirection: "column",
                    p: 1,
                }}
            >

                <DialogContent
                    sx={{
                        overflow: "auto",
                        flex: 1,
                    }}
                >


                    <LayoutSet1
                        title={"Payment Return"}
                        toolbarSx={{ flex: 1 }}
                        sx={{
                            borderRadius: "16px",
                            margin: 0,
                            boxShadow: "none",
                            borderColor: "divider",
                        }}
                    >


                        <Grid container spacing={1}>
                            <Grid xs={12} mt={1}>
                                <Box
                                    sx={{
                                        px: 1,
                                        pb: 1,
                                        borderBottom: "1px solid",
                                        borderColor: "divider",
                                    }}
                                >
                                    <Grid container spacing={1}>
                                        <Grid xs={8}>
                                            <Typography level="body-sm">
                                                <b>Patient Name :</b> {context?.patient_name ?? "-"}
                                            </Typography>
                                        </Grid>

                                        <Grid xs={4}>
                                            <Typography level="body-sm">
                                                <b>UHID :</b> {context?.uhid ?? "-"}
                                            </Typography>
                                        </Grid>

                                        <Grid xs={12}>
                                            <Typography level="body-sm">
                                                <b>Billing No. :</b> {context?.txt_bill_no ?? "-"}
                                            </Typography>
                                        </Grid>
                                    </Grid>
                                </Box>
                            </Grid>

                            <Grid xs={12}>
                                <Bms_billing_payment_return
                                    ref={paymentReturnRef}
                                    toogleType={toogleType}
                                    open={open}
                                    billedAmount={billedAmount}
                                />
                            </Grid>
                        </Grid>





                    </LayoutSet1>
                    <DialogActions
                        sx={{
                            px: 2.5,
                            py: 1.25,
                            flexShrink: 0,
                            gap: 1,
                            display: "flex",
                            justifyContent: "center",
                        }}
                    >
                        <Button
                            size="sm"
                            color="primary"
                            onClick={handleSubmit}
                            loading={isSaving}
                            startDecorator={<PaymentsIcon sx={{ fontSize: 16 }} />}
                        >
                            {context?.payment_id && context.payment_id > 0
                                ? "Update"
                                : "Submit"}
                        </Button>

                        <Button
                            variant="outlined"
                            color="neutral"
                            size="sm"
                            onClick={onClose}
                            disabled={isSaving}
                        >
                            Cancel
                        </Button>


                    </DialogActions>
                </DialogContent>


            </ModalDialog>
        </Modal>
    );
};

export default React.memo(Bms_billing_payment_return_modal);