import { IGetUserOPDHelpDeskEP } from "@acutech_modules/HCS/hcs_user_help_desk/Ihcs_user_help_desk";
import { IAppointmentBookingRes } from "@acutech_modules/MSM/AppointmentList/IAppointmentList";
import {
  Box,
  Avatar,
  Divider,
  Grid,
  Stack,
  Typography,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  AccordionGroup,
  styled,
  Tooltip,
} from "@mui/joy";
import { SxProps } from "@mui/joy/styles/types";
import React from "react";

export interface IPatientBookingHeader {
  booking_id: number;
  doctor_id: number;
  location_id: number;
  booking_number: string;
  billing_number: string;
  billing_header_id: number;
  status_sequence_number: number;
  visit_type: string;
  status_id: number;
  isFinal: boolean;
  appointment_date: string;
  appointment_date_selected: string;
  appointment_status: string;
  slot_time: string;
  payment_status: string;
  patient_type: string;
  patient: IPatientDetails;
  prescription_number: string;
  doctor_details: {
    doctor_id: number;
    doctor_name: string;
    avtar: string;
    department_name: string;
    department_id: number;
    department_code: string;
  };
}

export interface IPatientDetails {
  patient_id: number;
  salutation: string;
  first_name: string;
  middle_name: string;
  last_name: string;
  full_name: string;
  SSN: string;
  gender_id: number;
  gender: string;
  booking_datetime: string;
  dob: string;
  registration_number: string;
}
const AnimatedAccordionDetails = styled(AccordionDetails)(({ theme }) => ({
  overflow: 'hidden',
  transition: 'all 300ms ease-in-out',
  opacity: 1,
  transform: 'translateY(0)',
  '&.collapsed': {
    opacity: 0,
    transform: 'translateY(-10px)',
  },
 // padding:'6px'
}));

  const CustomTypography = React.memo(
    ({
      label,
      value,
      sxLabel,
      sxValue,
      order,
    }: {
      label: string;
      value: string | React.ReactNode;
      sxLabel?: SxProps;
      sxValue?: SxProps;
      order?: number;
    }) => {
      return (
        <Stack
          direction={"column"}
          sx={{
            marginLeft: "10px",
            order: order,
          }}
          spacing={0.5}
        >
          <Typography
            sx={{
              fontSize: "13px",
              fontWeight: "bold",
              alignSelf: "left",
              minWidth: "86px",
              lineHeight: "0.9",
              ...sxLabel,
            }}
          >
            {label}
          </Typography>
          <Typography
            component="div"
            sx={{
              ...sxValue,
              width: "100%",
              fontSize: "13px",
              fontWeight: "500",
              alignSelf: "left",
            }}
          >
            {value}
          </Typography>
        </Stack>
      );
    }
  );

const CustomTypography2 = React.memo(
  ({
    label,
    value,
    sxLabel,
    sxValue,
    order,
    labelTooltip
  }: {
    label: string;
    value: string | React.ReactNode;
    sxLabel?: SxProps;
    sxValue?: SxProps;
    order?: number;
    labelTooltip?:string;
  }) => {
    return (
      <Stack
        direction={"row"}
        sx={{
          marginLeft: "10px",
          order: order,
          gap: "10px",
        }}
      >
        <Typography
          sx={{
            fontSize: "12px",
            fontWeight: "bold",
            alignSelf: "left",
           minWidth: '65px',
            paddingTop: "4px",
            ...sxLabel,
          }}
          title={labelTooltip}
        >
          {label}
        </Typography>
        <Typography
          sx={{ minWidth: "10px", fontWeight: "bold", alignSelf: "left" }}
        >
          :
        </Typography>
        <Typography
          component="div"
          sx={{
            ...sxValue,
            width: "100%",
            fontSize: "12px",
            fontWeight: "500",
            paddingTop: "4px",
            alignSelf: "left",
          }}
        >
          {value}
        </Typography>
      </Stack>
    );
  }
);

CustomTypography.displayName="CustomTypography";
CustomTypography2.displayName="CustomTypography2";
interface Props {
  selectedBooking?: IAppointmentBookingRes | IGetUserOPDHelpDeskEP;
}

const Emr_PatientBookingHeader = ({ selectedBooking }: Props) => {
  const typoStyle: SxProps = {
    fontSize: "12.5px",
  };

  const [isExpend, setIsExpend] = React.useState<boolean>(false);


  return (
    <Box pt={0.5}>
      <Grid container xs={12} sm={12} spacing={1}>
        <Grid xs={12} container >
          <Grid xs={12} sm={2.5}>
            <Tooltip title={"Patient Details"} arrow>
            <Box
              className="align-items-center d-flex"
              display="flex"
              alignItems="center"
              px={1}
              pl={0}
            >
              <Avatar
                aria-label="Username"
                sx={{
                  background: "#556cd6 ",
                  width: 24,
                  height: 24,
                  mt: "2px",
                  fontSize: "0.9rem",
                  ml: "4px",
                  color: "white",
                }}
              >
                {selectedBooking?.patient?.first_name
                  ? selectedBooking?.patient?.first_name.charAt(0)
                  : ""}
              </Avatar>
              <Stack
                display="flex"
                spacing={0.8}
                alignItems="flex-start"
                marginLeft={0.5}
              >
                <Typography
                  color="danger"
                  level="title-sm"
                  sx={{
                    fontSize: {
                      xs: "0.715rem",
                      sm: "0.715rem",
                      fontWeight: "bold",
                    },
                  }}
                  lineHeight={1}
                >
                  {selectedBooking?.patient?.salutation}{" "}
                  {selectedBooking?.patient?.full_name}
                </Typography>

                <Box lineHeight={0.5}>
                  <Typography
                    level="title-sm"
                    color="danger"
                    lineHeight={0.5}
                    sx={{ fontSize: { xs: "0.785rem", sm: "0.785rem" } }}
                  >
                    {selectedBooking?.patient?.gender?.charAt(0) ?? ""}/{" "}
                    {selectedBooking?.patient?.dob ?? ""}{" "}
                    {/* {selectedBooking?.patient?.gender} */}
                  </Typography>
                </Box>
              </Stack>
            </Box>
            </Tooltip>
          </Grid>

          <Grid xs={6} md={2.3}>
            <CustomTypography
              label={"UHID No."}
              value={selectedBooking?.patient?.SSN}
            ></CustomTypography>
          </Grid>

          <Grid xs={6} md={2.3}>
            <CustomTypography
              label={"Booking No."}
              value={selectedBooking?.booking_number}
            ></CustomTypography>
          </Grid>

          <Grid xs={6} md={2.3}>
            <CustomTypography
              label={"Booking date"}
              value={selectedBooking?.patient?.booking_datetime}
            ></CustomTypography>
          </Grid>

          <Grid xs={6} md={2.3}>
            <CustomTypography
              label={"Prescription No."}
              value={selectedBooking?.prescription_number}
            ></CustomTypography>
          </Grid>
        </Grid>

        <Grid xs={12} container>
          <Accordion
            expanded={isExpend}
            onChange={(event, expanded) => {
              setIsExpend(!isExpend);
            }}
            sx={{
              border: "1px solid #80808033",
              borderRadius: "4px",
              width: "100%",
            }}
          >
            <AccordionSummary
              sx={{
                minHeight: "17px",
                "& .MuiAccordionSummary-button": {
                  minHeight: "unset",
                  backgroundColor: "#80808033",
                  fontSize: "13px",
                  height: "19px",
                  padding: "0px 4px",
                  ":hover": undefined,
                },
                ":hover": undefined,
              }}
            >
              Booking Details
            </AccordionSummary>

            <AnimatedAccordionDetails>
              <Grid container spacing={0.5} padding={0.5}>
                {selectedBooking?.doctor_details?.doctor_name &&
                  selectedBooking?.doctor_details?.doctor_name !== "" && (
                    <Grid xs={12} sm={2} md={4}>
                      <CustomTypography2
                        label="Doctor"
                        value={selectedBooking?.doctor_details?.doctor_name}
                           sxLabel={{
                      minWidth: "75px",
                    }}
                      />
                    </Grid>
                  )}

                {selectedBooking?.doctor_details?.department_name &&
                  selectedBooking?.doctor_details?.department_name !== "" && (
                    <Grid xs={12} sm={2} md={4}>
                      <CustomTypography2
                        label="Department"
                        value={selectedBooking?.doctor_details?.department_name}
                        sxLabel={{
                      minWidth: "75px",
                    }}
                      />
                    </Grid>
                  )}

                <Grid xs={12} sm={2} md={4}>
                  <CustomTypography2
                    label="Appt. Date"
                    labelTooltip={"Appointment Date"}
                    value={selectedBooking?.appointment_date}
                    sxLabel={{
                      minWidth: "75px",
                    }}
                  />
                </Grid>

                 <Grid xs={12} sm={2} md={4}>
                  <CustomTypography2
                    label="Appt. Status"
                    labelTooltip={"Appointment Status"}
                    value={selectedBooking?.appointment_status}
                    sxLabel={{
                      minWidth: "75px",
                    }}
                  />
                </Grid>

                <Grid xs={12} sm={2} md={4}>
                  <CustomTypography2
                    label="Visit Type"
                    value={selectedBooking?.visit_type}
                    sxLabel={{
                      minWidth: "75px",
                    }}
                  />
                </Grid>

                <Grid xs={12} sm={2} md={4}>
                  <CustomTypography2
                    label="Slot Time"
                    value={selectedBooking?.slot_time}
                                           sxLabel={{
                      minWidth: "75px",
                    }}
                  />
                </Grid>

               
              </Grid>
            </AnimatedAccordionDetails>
          </Accordion>
        </Grid>
      </Grid>
    </Box>
  );
};
export default Emr_PatientBookingHeader;
