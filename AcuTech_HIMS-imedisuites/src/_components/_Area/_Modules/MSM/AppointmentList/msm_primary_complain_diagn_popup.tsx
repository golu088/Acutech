import * as React from "react";
import {
  Box,
  Divider,
  Modal,
  DialogTitle,
  ModalDialog,
  ModalClose,
  ModalOverflow,
} from "@mui/joy";
import Emr_PatientBookingHeader from "@acutech_modules/EMR/Emr_PatientBookingHeader";
import { mobileModelCSS } from "@acutech_appearance/customStyle";
import Msm_primary_complain_diagnosis_sgm from "./msm_primary_complain_diagnosis_sgm";
import { IAppointmentBookingRes } from "./IAppointmentList";
import { IGetUserOPDHelpDeskEP } from "@acutech_modules/HCS/hcs_user_help_desk/Ihcs_user_help_desk";

interface IProps {
  selectedBooking: IAppointmentBookingRes | IGetUserOPDHelpDeskEP;
  handleClose: (isSuccess:boolean) => void;
}

const Msm_primary_complain_diagn_popup = ({
  selectedBooking,
  handleClose,
}: IProps) => {

  return (
    <Modal
      onClose={() => {
        handleClose && handleClose(false);
      }}
      open
    >
      <ModalOverflow>
        <ModalDialog sx={{ ...mobileModelCSS }}>
          <ModalClose />
          <DialogTitle sx={{ color: "#20a6bb", padding: "0px" }}>
            Complain Diagnosis{" "}
          </DialogTitle>
          <Divider />

          <Box sx={{ width: { xs: "100vw", md: "80vw", lg: "80vw" } }}>
            <Emr_PatientBookingHeader
              selectedBooking={selectedBooking}
            ></Emr_PatientBookingHeader>

            <Msm_primary_complain_diagnosis_sgm 
            selectedBooking={selectedBooking}
            handleClose={handleClose}
            ></Msm_primary_complain_diagnosis_sgm>
          </Box>
        </ModalDialog>
      </ModalOverflow>
    </Modal>
  );
};

export default React.memo(Msm_primary_complain_diagn_popup);
Msm_primary_complain_diagn_popup.displayName =
  "Msm_primary_complain_diagn_popup";
