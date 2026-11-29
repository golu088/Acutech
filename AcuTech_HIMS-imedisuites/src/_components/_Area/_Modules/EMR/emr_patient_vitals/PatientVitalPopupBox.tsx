import {
  Box,
  Divider,
  Modal,
  DialogTitle,
  ModalDialog,
  ModalClose,
  ModalOverflow,
  Grid,
  List,
  ListItemButton,
  Typography,
  Stack,
  Button,
  Card,
  CardContent,
  Alert,
  CardActions,
} from "@mui/joy";

import * as React from "react";

import Emr_PatientBookingHeader from "../Emr_PatientBookingHeader";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import { mobileModelCSS } from "@acutech_appearance/customStyle";
import { ICellRendererParams } from "ag-grid-community";
import Emr_patient_vitals_segment from "../common/vital/emr_patient_vitals_segment";
import { useQuery } from "@tanstack/react-query";
import { GetUserFormRuleEP } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/SYM_FormsRulesWEB";
import { CustomPageLoadError } from "@acutech_utils/uErrors/CustomPageLoadError";
import {
  IAppointmentListTab,
  IVitalAppointmentListTab,
} from "@acutech_modules/MSM/AppointmentList/IAppointmentList";
import { GetVisitDateAgainstPatientEP } from "@acutech_WEP_FORMS/FDS/fds_doctor_appointmentWEB/fds_doctor_appointmentWEB";
import { IVitalList } from "../emr_patient_investigations/InvestigationListBox";
import SaveIcon from "@mui/icons-material/Save";
import { IVitalRef } from "../Eprescription/IEprescription";
import { toast } from "react-toastify";

import { InsertUpdatePatientVitalEP } from "@acutech_WEP_FORMS/EMR/emr_prescriptionWEB/emr_prescriptionWEB";


interface IProps {
  handleClose: (isRefresh: boolean) => void;
  selectedPatientId: number;
  selectedBookingId: number;
  selectedBooking: ICellRendererParams;
  selectedDoctorId: number;
  selectedAppointmentDate: Date;
  selectedPrescriptionDetailId: number;
  vhandleOnSearchClick: () => void;
  selectedDepartmentId: number;
}

// interface IHabitRef {
//   submitData(): Promise<Ivita[]>;
//   reset: () => void;
// }

const PatientVitalPopup = (props: IProps) => {
  console.log("vprops", props);

  const {
    handleClose,
    selectedPatientId,
    selectedBookingId,
    selectedBooking,
    selectedDoctorId,
    selectedAppointmentDate,
    selectedPrescriptionDetailId,
    selectedDepartmentId,
    vhandleOnSearchClick,
  } = props;

  const [componentProperties, setcomponentProperties] = React.useState({
    selectedPatientId: selectedPatientId,
    selectedBookingId: selectedBookingId,
    selectedDoctorId: selectedDoctorId,
    selectedAppointmentDate: selectedAppointmentDate,
    selectedPrescriptionDetailId: selectedPrescriptionDetailId,
  });

  React.useEffect(() => {
    const init = async () => {
      // SeletedMedicalHistoryRefetch();
      // familyHistoryRefetch();
    };
  });
  const {
    isLoading: isFormLoading,
    error: formError,
    data: formData,
    isFetching: isFormFetching,
    isError: isFormError,
    isRefetching: isFormRefetching,
    refetch,
  } = useQuery({
    queryKey: ["Appointment List Form"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      let res = await GetUserFormRuleEP("emr_appointment_list");
      if (res) {
        console.log("vData", res);
        return res.data[0];
      } else {
        return {};
      }
    },
  });

  const { data: visitDate } = useQuery({
    queryKey: ["vitalHistoryVisitDate"],
    queryFn: async () => {
      return await GetVisitDateAgainstPatientEP(
        1,
        5,
        Number(selectedDoctorId),
        Number(selectedPatientId),
        ""
      );
    },
  });



  // const {
  //     data: SeletedMedicalHistory,
  //     refetch: SeletedMedicalHistoryRefetch,
  //   } = useQuery({
  //     queryKey: [
  //       "MedicalHistorySeletedMedicalHistoryEP",
  //       componentProperties,

  //     ],
  //     queryFn: async () => {
  //       return await  (
  //         1,
  //         5,
  //         Number(componentProperties.selectedBookingId),
  //         Number(componentProperties.selectedPatientId),
  //         Number(componentProperties.selectedPrescriptionDetailId ?? 0)
  //       );
  //     },
  //   });
  const [isLoading, setIsLoading] = React.useState(false);


  const vitalRef = React.useRef<IVitalRef>(null);

  const handleOnClickDate = async (
    evtVisitDateBookingId: number,
    evtAppointmentDate: Date | number,
    evtVisitPrescriptionDetailId: number
  ) => {
    debugger;
    setcomponentProperties({
      selectedDoctorId: 0,
      selectedBookingId: evtVisitDateBookingId,
      selectedPatientId,
      selectedAppointmentDate: evtAppointmentDate as Date,
      selectedPrescriptionDetailId: evtVisitPrescriptionDetailId,
    });

    // alert(evtVisitDateBookingId);

    // SeletedMedicalHistoryRefetch();
    // familyHistoryRefetch();
  };
  const segmentColValues:
    | IAppointmentListTab
    | undefined = React.useMemo(() => {
      const segmentValues: IAppointmentListTab = {};
      if (!isFormError && formData) {
        for (const [key, value] of Object.entries(formData)) {
          if (Array.isArray(value)) {
            for (const f_tabs of value) {
              segmentValues[
                (f_tabs.tab_internal_control_id as unknown) as "tab_vital"
              ] = f_tabs;
              for (const c_tabs of Object.entries(f_tabs)) {
                var ccl = new Map();
                if (Array.isArray(c_tabs[1])) {
                  for (const f_ccl of c_tabs[1]) {
                    ccl.set(f_ccl.column_internal_control_id, f_ccl);
                  }
                  if (segmentValues) {
                    segmentValues[
                      (f_tabs?.tab_internal_control_id as unknown) as "tab_vital"
                    ]!.columns = Object.fromEntries(ccl);
                  }
                }
              }
            }
          }
        }
        return {
          ...(segmentValues as IAppointmentListTab),
          column_form_rule_id: formData?.column_form_rule_id as Number,
          form_name: formData?.form_name as string,
          display_name: formData?.display_name as string,
        } as IAppointmentListTab;
      }
    }, [formData]);
  if (isFormError) {
    throw new CustomPageLoadError(
      "SERVER_ERROR",
      "E0001",
      "AppointmentListDataQuery",
      "emr_appointment_list",
      null,
      "System error message",
      "Custom",
      "Oh no! Something went wrong."
    );
  }

  const handleOnSave = async () => {
    debugger;
    const json_vital = await vitalRef.current?.getData();

    let json_prescription_details = [
      {
        vital_department_doctors_id: json_vital?.vital_department_doctors_id,
        vital_setup_master_id: json_vital?.vital_setup_master_id,
        vital_header_id: json_vital?.vital_header_id ?? 0,
      },
    ];

    try {
      let res = await InsertUpdatePatientVitalEP(
        1,
        5,
        Number(componentProperties.selectedBookingId ?? 0),
        Number(componentProperties.selectedPrescriptionDetailId ?? 0),
        JSON.stringify(json_vital?.results),
        JSON.stringify(json_prescription_details)
      );
      toast[res.action as "success"](res.error);

      if (res.action === "success") {
        await vitalRef.current?.clearAll();

        handleClose && handleClose(true);
        vhandleOnSearchClick();
      }
    } catch (error) {
      toast.error(
        "Something went wrong. Please contact AcuTech Solutions Pvt. Ltd."
      );
    }
    setIsLoading(false);
  };
  return (
    <LayoutSet1 title="Patient Vitals">
      <Modal
        onClose={() => {
          handleClose && handleClose(true);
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
              title={"Vital History"}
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
                <Grid container spacing={1} mt={1}>
                  <Grid xs={12} sm={10} sx={{ width: "-webkit-fill-available" }}>
                    <Stack sx={{ display: "flex", height: "80%" }}>
                      <Stack spacing={1}>
                        <Emr_patient_vitals_segment
                          //   handleClose={handleClose}
                          // vhandleOnSearchClick={vhandleOnSearchClick}
                          tab_vital={
                            segmentColValues?.tab_vital as IVitalAppointmentListTab
                          }
                          form_name="emr_appointment_list"
                          patient_id={
                            Number(componentProperties.selectedPatientId ?? 0) > 0
                              ? Number(componentProperties.selectedPatientId ?? 0)
                              : Number(componentProperties.selectedPatientId ?? 0)
                          }
                          doctor_id={componentProperties.selectedDoctorId ?? 0}
                          booking_id={componentProperties.selectedBookingId}
                          prescription_detail_id={
                            componentProperties.selectedPrescriptionDetailId ?? 0
                          }
                          department_id={selectedDepartmentId ?? 0}
                          ref={vitalRef}
                          isLinkShow={true}
                        ></Emr_patient_vitals_segment>
                        <Grid container spacing={2} marginTop={1.5}>
                          <Grid
                            xs={12}
                            sm={6}
                            sx={{ width: "-webkit-fill-available" }}
                          >
                            <Button
                              fullWidth
                              color="primary"
                              size="sm"
                              sx={{
                                mr: 1,
                                backgroundColor: "#e6e6e6",
                                minHeight: "0.4rem",
                                "&.Mui-focused, &:hover": {
                                  backgroundColor: "Highlight",
                                  color: "white",
                                  cursor: "pointer",
                                },
                              }}
                              variant="soft"
                              onClick={() => {
                                handleClose && handleClose(false);
                              }}
                            >
                              Close
                            </Button>
                          </Grid>
                          <Grid
                            xs={12}
                            sm={6}
                            sx={{ width: "-webkit-fill-available" }}
                          >
                            {isLoading ? (
                              <Button
                                fullWidth
                                variant="outlined"
                                color="primary"
                                size="sm"
                                sx={{
                                  backgroundColor: "#e6e6e6",
                                  minHeight: "0.4rem",
                                  "&.Mui-focused, &:hover": {
                                    backgroundColor: "Highlight",
                                    color: "white",
                                    cursor: "pointer",
                                  },
                                }}
                                startDecorator={
                                  <SaveIcon
                                    sx={{
                                      fontSize: "16px",
                                    }}
                                  ></SaveIcon>
                                }
                              >
                                Saving...
                              </Button>
                            ) : (
                              <Button
                                fullWidth
                                color="primary"
                                variant="soft"
                                onClick={() => {
                                  // setIsLoading(true);
                                  handleOnSave();
                                }}
                                size="sm"
                                sx={{
                                  backgroundColor: "#e6e6e6",
                                  minHeight: "0.4rem",
                                  "&.Mui-focused, &:hover": {
                                    backgroundColor: "Highlight",
                                    color: "white",
                                    cursor: "pointer",
                                  },
                                }}
                                startDecorator={
                                  <SaveIcon
                                    sx={{
                                      fontSize: "16px",
                                    }}
                                  ></SaveIcon>
                                }
                              >
                                Save & Close
                              </Button>
                            )}
                          </Grid>



                        </Grid>
                      </Stack>
                    </Stack>
                  </Grid>
                  <Grid xs={12} sm={2}>
                    <LayoutSet1
                      title="Date"
                      sx={{ maxHeight: 400, overflow: "auto" }}
                    >
                      <List>
                        {visitDate &&
                          visitDate?.map((x: IVitalList) => (
                            <ListItemButton
                              component="a"

                              // key={x.booking_id}
                              key={x.prescription_detail_id}
                              selected={
                                componentProperties.selectedAppointmentDate ===
                                x.appointment_date &&
                                componentProperties.selectedBookingId ===
                                x.booking_id
                              }
                              onClick={(evt) => {
                                handleOnClickDate(
                                  x.booking_id,
                                  x.appointment_date as Date,
                                  x.prescription_detail_id
                                );
                              }}
                              sx={{
                                padding: "4px",
                                borderRadius: "6px",
                                border: "1px solid transparent",
                                mb: "4px",

                                ...(x.flag === "PRESCRIPTION" && {
                                  border: "1px solid #2e7d32",
                                  backgroundColor: "rgba(29, 131, 34, 0.12)",
                                }),

                                "&:hover": {
                                  backgroundColor:
                                    x.flag === "PRESCRIPTION"
                                      ? "rgba(46,125,50,0.22)"
                                      : "action.hover",
                                },

                                "&.Mui-selected": {
                                  border: "1px solid var(--Highlighter-Hover-Active-Background) !important",
                                  backgroundColor: "var(--Highlighter-Hover-Active-Background) !important",
                                  color: "#fff",
                                },

                                "&.Mui-selected:hover": {
                                  backgroundColor: "var(--Highlighter-Hover-Active-Background) !important",
                                },
                              }}
                            >
                              <Box>
                                <Typography
                                  sx={{
                                    fontSize: { xs: "0.815rem", sm: "0.815rem" },
                                  }}
                                >
                                  {x.appointment_date as string}
                                </Typography>
                                <Typography
                                  level="title-md"
                                  color="danger"
                                  sx={{
                                    fontSize: '11px',
                                    fontWeight: 'bold'
                                  }}
                                  lineHeight={1}
                                >
                                  {/* {x.booking_number} */}
                                  {x.prescription_number}
                                </Typography>
                              </Box>
                            </ListItemButton>
                          ))}
                      </List>
                    </LayoutSet1>
                  </Grid>
                </Grid>
              </Box>
            </LayoutSet1>



          </ModalDialog>
        </ModalOverflow>
      </Modal>
    </LayoutSet1>
  );
};
export default React.memo(PatientVitalPopup);
