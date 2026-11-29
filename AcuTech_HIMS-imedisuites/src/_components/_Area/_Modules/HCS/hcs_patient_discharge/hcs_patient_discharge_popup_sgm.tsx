"use client";
import { DialogContent, DialogTitle, Divider, Modal, ModalClose, ModalDialog, Typography } from "@mui/joy";
import * as React from "react";

interface IProps {
    onHandlePopupOpenClose: (isOpen: boolean) => void;
    type?: string;
    open: boolean;
    patient_encounter_id?: number,
    billing_header_id?: number,
    billing_category_id?: number,
}

const Hcs_patient_discharge_popup_sgm = ({ onHandlePopupOpenClose, type, patient_encounter_id, billing_header_id, open, billing_category_id }: IProps) => {
    return (
        <Modal open={open} onClose={() => onHandlePopupOpenClose(false)}>
            <ModalDialog layout="fullscreen" sx={{ p: 0, gap: 0.1 }} >
                <ModalClose sx={{ mt: -1 }} onClick={() => onHandlePopupOpenClose(false)} color="danger" variant="soft" />
                <DialogTitle sx={{ color: "#20a6bb", paddingTop: 1, paddingRight: 0, paddingLeft: 0, textAlign: "center" }}>
                    <Typography sx={{
                        textAlign: "center",
                        fontWeight: 600,
                        fontSize: { md: 16, sm: 14, xs: 12 },
                        textShadow: "sm",
                        color: "#20a6bb",
                    }} level="title-md">{type + " Preview"}</Typography>

                </DialogTitle>
                <Divider sx={{ mt: 0.5 }} />

                <DialogContent sx={{ p: 0 }}>

                    <iframe
                        src={`../HCS/hcs_patient_discharge?Glayout=IFRAME&type=${type ?? ''}&patient_encounter_id=${patient_encounter_id ?? 0}&billing_header_id=${billing_header_id ?? 0}&billing_category_id=${billing_category_id ?? 0}`}
                        title="PatientDischarge"
                        width="100%"
                        height="100%"
                        style={{ border: "none", display: "block" }}
                    />

                </DialogContent>
            </ModalDialog>
        </Modal >

    )

};
export default React.memo(Hcs_patient_discharge_popup_sgm);
Hcs_patient_discharge_popup_sgm.displayName = "Hcs_patient_discharge_popup_sgm";
