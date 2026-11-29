import * as React from "react";
import { format } from "date-fns";

import CloseIcon from "@mui/icons-material/Close";

import EditIcon from "@mui/icons-material/Edit";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import {
  Box,
  DialogContent,
  DialogTitle,
  Divider,
  IconButton,
  Modal,
  ModalClose,
  ModalDialog,
  Sheet,
  Typography,
} from "@mui/joy";
import {
  modalTitle1CSS,
  modalTitleBackground1CSS,
} from "./Iemr_patient_visit_history";
import EprescriptionBox from "../Eprescription/EprescriptionBox";
import { btoaImplementation } from "@acutech_utils/appConstants";
import { mobileModelCSS } from "@acutech_appearance/customStyle";
export interface IAppointmentReferral {
  appointment_date: string;
  reffered_to_dept_id: number;
  reffered_to_dept_name: string | null;
  reffered_to_booking_id: number;
  reffering_by_dept_id: number | null;
  reffering_by_department_name: string | null;
  next_visit_date: string;
  booking_number: string;
  prescription_number: string;
  patient_id: number;
  reffered_to_employee_id: number | null;
  reffered_to_employee_name: string;
  avatar: string;
  prescription_detail_id: number;
}

interface iprops {
  prescriptionDetails: IAppointmentReferral | undefined;
  handleClose: (isRefresh: boolean) => void;
}

const Emr_patient_visit_history_popup_sgm = (props: iprops) => {
  const { handleClose, prescriptionDetails } = props;

  console.log('prescriptionDetails-',prescriptionDetails);
  

  // const serviceProviderUrlBoxRef = React.useRef();
  console.log("prescriptionDetails", prescriptionDetails);

  return (
    <Modal open={true} onClose={handleClose}>
      <ModalDialog  sx={{ ...mobileModelCSS }}>
        <ModalClose />
        <DialogTitle sx={{ color: "#20a6bb", padding: "0px" }}>
          Eprescription{" "}
        </DialogTitle>
        <Divider />

         <Box sx={{ width: { xs: "100vw", md: "90vw", lg: "95vw",height:"calc(100vh - 150px)" } }}>
          <iframe
            src={`/EMR/Eprescription?Glayout=IFRAME&Gflag=HISTORY_ALL&booking_id=${prescriptionDetails?.reffered_to_booking_id ??
              0}&doctor_id=${prescriptionDetails?.reffered_to_employee_id ??
              0}&flag=OPD&department_id=${prescriptionDetails?.reffered_to_dept_id ??
              0}&prescription_detail_id=${prescriptionDetails?.prescription_detail_id ??
              0}&is_final=${btoaImplementation(false)}`}
            title="E-Prescription"
            width="100%"
            height="100%"
            style={{ border: "none", display: "block" }}
          />
       </Box>
      </ModalDialog>
    </Modal>
  );
};
export default React.memo(Emr_patient_visit_history_popup_sgm);
Emr_patient_visit_history_popup_sgm.displayName =
  "Emr_patient_visit_history_popup_sgm";
