import {
  Box,
  Divider,
  Modal,
  DialogTitle,
  ModalDialog,
  ModalClose,
  ModalOverflow,
  DialogContent,
  Typography,
  Stack,
} from "@mui/joy";

import * as React from "react";

import Emr_PatientBookingHeader from "../Emr_PatientBookingHeader";
import MedicalHistorySegmentBox from "./MedicalHistorySegmentBox";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import { mobileModelCSS } from "@acutech_appearance/customStyle";
import { SelectedBooking } from "../emr_patient_investigations/InvestigationPopup";
import { ICellRendererParams } from "ag-grid-community";

interface IProps {
  handleClose: (isRefresh: boolean) => void;
  selectedPatientId: number;
  selectedBookingId: number;
  selectedBooking: ICellRendererParams;
  selectedDoctorId: number;
  selectedAppointmentDate: Date;
  selectedPrescriptionDetailId: number;
  vhandleOnSearchClick: () => void;
}

const MedicalHistoryPopup = (props: IProps) => {
  const {
    handleClose,
    selectedPatientId,
    selectedBookingId,
    selectedBooking,
    selectedDoctorId,
    selectedAppointmentDate,
    selectedPrescriptionDetailId,
    vhandleOnSearchClick,
  } = props;

  return (
    <LayoutSet1 title="Medical History List">
      <Modal
        onClose={() => {
          handleClose && handleClose(false);
        }}
        open

        sx={{
          '& .ToolBarContainer': {
            borderRadius: '10px 10px 0 0'
          }
        }}
      >
        <ModalOverflow>
          <ModalDialog sx={{ ...mobileModelCSS, padding: "12px" }}>

            <LayoutSet1
              title={"Medical History"}
              toolbarSx={{ flex: 1 }}
              sx={{
                margin: 0,
                boxShadow: "none",
                borderColor: "divider",
              }}

              toolbar={
                <Stack direction={'row'} spacing={1} justifyContent={'flex-end'} marginRight={'40px'} width={'100%'}>

                  <ModalClose
                    onClick={() => handleClose(false)}
                    sx={{
                      position: "static",
                      transform: "none",
                      ml: 1,
                    }}
                  />

                </Stack>
              }
            >
              <Box sx={{ width: { xs: "92vw", md: "80vw", lg: "80vw" } }}>
                <Emr_PatientBookingHeader
                  selectedBooking={selectedBooking?.data}
                ></Emr_PatientBookingHeader>

                <MedicalHistorySegmentBox
                  selectedAppointmentDate={selectedAppointmentDate}
                  selectedPatientId={selectedPatientId}
                  selectedDoctorId={selectedDoctorId}
                  selectedBookingId={selectedBookingId}
                  selectedBooking={selectedBooking}
                  selectedPrescriptionDetailId={selectedPrescriptionDetailId}
                  handleClose={handleClose}
                  vhandleOnSearchClick={vhandleOnSearchClick}
                ></MedicalHistorySegmentBox>
              </Box>
            </LayoutSet1>




          </ModalDialog>
        </ModalOverflow>
      </Modal>
    </LayoutSet1>
  );
};
export default React.memo(MedicalHistoryPopup);
