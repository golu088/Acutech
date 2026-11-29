import {
  IconButton,
  Divider,
  Modal,
  ModalOverflow,
  ModalDialog,
  DialogContent,
  DialogTitle,
  ModalClose,
  Box,
  Stack,
} from "@mui/joy";
import * as React from "react";

import InvestigationListBox from "./InvestigationListBox";
import Emr_PatientBookingHeader, {
  IPatientBookingHeader,
} from "../Emr_PatientBookingHeader";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import { mobileModelCSS } from "@acutech_appearance/customStyle";
import { ICellRendererParams } from "ag-grid-community";

export interface SelectedBooking {
  data: IPatientBookingHeader;
}

interface IProps {
  handleClose: () => void;
  selectedPatientId: number;
  selectedBookingId: number;
  selectedBooking: ICellRendererParams;
  selectedDoctorId: number;
  selectedAppointmentDate: Date;
  selectedPrescriptionDetailId: number;
  selectedDepartmentId: number
}

const InvestigationPopup = (props: IProps) => {
  const {
    handleClose,
    selectedPatientId,
    selectedBookingId,
    selectedBooking,
    selectedDoctorId,
    selectedAppointmentDate,
    selectedPrescriptionDetailId,
    selectedDepartmentId
  } = props;
  console.log('selectedDepartmentId-', selectedDepartmentId);

  return (
    <LayoutSet1 title="Investigation List">
      <Modal onClose={handleClose} open sx={{
        '& .ToolBarContainer': {
          borderRadius: '10px 10px 0 0'
        }
      }}>
        <ModalOverflow>
          <ModalDialog sx={{ ...mobileModelCSS, padding: "12px" }}>


            <LayoutSet1
              title={"Investigation List"}
              toolbarSx={{ flex: 1 }}
              sx={{
                margin: 0,
                boxShadow: "none",
                borderColor: "divider",
              }}

              toolbar={
                <Stack direction={'row'} spacing={1} justifyContent={'flex-end'} marginRight={'40px'} width={'100%'}>

                  <ModalClose
                    onClick={() => handleClose()}
                    sx={{
                      position: "static",
                      transform: "none",
                      ml: 1,
                    }}
                  />

                </Stack>
              }
            >
              <Box sx={{ width: { xs: "92vw", md: "80vw" } }}>
                <Emr_PatientBookingHeader
                  selectedBooking={selectedBooking?.data}
                ></Emr_PatientBookingHeader>

                <InvestigationListBox
                  selectedPatientId={selectedPatientId}
                  selectedBookingId={selectedBookingId}
                  selectedDoctorId={selectedDoctorId}
                  selectedAppointmentDate={selectedAppointmentDate}
                  selectedPrescriptionDetailId={selectedPrescriptionDetailId}
                  selectedDepartmentId={selectedDepartmentId}
                ></InvestigationListBox>
              </Box>
            </LayoutSet1>



          </ModalDialog>
        </ModalOverflow>
      </Modal>
    </LayoutSet1>
  );
};
export default React.memo(InvestigationPopup);
