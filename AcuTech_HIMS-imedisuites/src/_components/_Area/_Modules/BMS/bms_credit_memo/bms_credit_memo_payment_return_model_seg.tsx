"use client";

import * as React from "react";
import {
    Modal,
    ModalDialog,
    DialogContent,
    DialogActions,
    Button,
    Typography,
    Box,
    Grid,
} from "@mui/joy";
import PaymentsIcon from "@mui/icons-material/Payments";
import LayoutSet1 from "@acutech_LAYOUTS/LayoutSet1";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";
import Bms_credit_memo_payment_return_seg, {
    IBillingPaymentReturnRef,
    IPaymentReturnBindData,
    IFormValue,
    IBuildSaveJsonContext,
    buildPaymentReturnSaveJson,
} from "./bms_credit_memo_payment_return_seg";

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

export interface ICapturedPaymentReturn {
    txt_amount: number;
    payment_mode_id: number | null;
    payment_mode: string | null;
    /** raw form values from the popup — poora data */
    params: IFormValue;
    /** ready-to-send JSON (json_payment_bills / json_payment_details / etc.) */
    saveJson: ReturnType<typeof buildPaymentReturnSaveJson>;
}

export interface IProps {
    open: boolean;
    onClose: () => void;
    /** single-mode capture — backend save yaha nahi hota, sirf poora data + json wapas milta hai */
    onCapture?: (data: ICapturedPaymentReturn) => void;
    bindData?: IPaymentReturnBindData;
    context?: IPaymentReturnModalContext;
    toogleType?: string;
}

const Bms_credit_memo_payment_return_model_seg = ({
    open,
    onClose,
    onCapture,
    bindData,
    context,
    toogleType = "OPD",
}: IProps) => {
    const { SessionUser } = useCheckAuthentication();
    const paymentReturnRef = React.useRef<IBillingPaymentReturnRef>(null);
    const [isSaving, setIsSaving] = React.useState(false);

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

    const handleCapture = async () => {
        const res = await paymentReturnRef.current?.getData();
        if (!res || !res.isValidated) return;

        try {
            setIsSaving(true);

            const ctx: IBuildSaveJsonContext = {
                Pay_for: context?.Pay_for ?? "creditMemo",
                tgl_payment_return_type:
                    context?.tgl_payment_return_type ?? "Return Mode",
                txt_bill_no: context?.txt_bill_no,
                txt_adm_no: context?.txt_adm_no,
                txt_reg_no: context?.txt_reg_no,
                txt_booking_no: context?.txt_booking_no,
                txt_casualty_no: context?.txt_casualty_no,
                txt_services: context?.txt_services,
                txt_memo_no: context?.txt_memo_no,
                billing_header_id: context?.billing_header_id ?? null,
                patient_id: context?.patient_id,
                payment_id: context?.payment_id ?? 0,
                user_id: SessionUser?.user_id ?? 0,
                payment_bill_id: res.params?.payment_bill_id ?? undefined,
            };

            const saveJson = buildPaymentReturnSaveJson(res.params, ctx);

            onCapture?.({
                txt_amount: Number(res.params?.txt_amount ?? 0),
                payment_mode_id: res.params?.payment_mode_id ?? null,
                payment_mode: res.params?.ddl_mode_type ?? null,
                params: res.params,
                saveJson,
            });

            onClose();
        } finally {
            setIsSaving(false);
        }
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
                                <Bms_credit_memo_payment_return_seg
                                    ref={paymentReturnRef}
                                    open={open}
                                    toogleType={toogleType}
                                    billedAmount={bindData}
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
                            onClick={handleCapture}
                            loading={isSaving}
                            startDecorator={<PaymentsIcon sx={{ fontSize: 16 }} />}
                        >
                            Submit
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

export default React.memo(Bms_credit_memo_payment_return_model_seg);