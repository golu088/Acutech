import React from "react";
import {
  Avatar,
  Box,
  Button,
  Card,
  Divider,
  IconButton,
  List,
  ListItem,
  ListSubheader,
  Modal,
  ModalClose,
  ModalDialog,
  Sheet,
  Skeleton,
  Stack,
  Tooltip,
  Typography,
} from "@mui/joy";
import { checkIFNotNullANDNotEmpty } from "@acutech_utils/appConstants";
import { SxProps } from "@mui/joy/styles/types";
import { useQuery } from "@tanstack/react-query";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import PhoneIcon from "@mui/icons-material/Phone";
import EventIcon from "@mui/icons-material/Event";
import WcIcon from "@mui/icons-material/Wc";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import PersonIcon from "@mui/icons-material/Person";
import ListAltIcon from "@mui/icons-material/ListAlt";
import { iconSize_13px, iconSize_15px } from "@acutech_appearance/iconSize";
import { GetPatientAdmissionBillDetailsEP } from "@acutech_WEP_GLOBAL/FDS/fds_patient_detailsWEB/fds_patient_detailsWEB";
import {
  CSSListTextStyleTitle1,
  skeleton1CSS,
} from "@acutech_appearance/customStyle";
import { useMediaQuery, useTheme } from "@mui/material";
import EmailIcon from "@mui/icons-material/Email";

import GroupsIcon from "@mui/icons-material/Groups";
import GroupAddIcon from "@mui/icons-material/GroupAdd";
import { GetOTDetailsEP } from "@acutech_WEP_FORMS/HCS/hcs_ot_requestWEB/hcs_ot_requestWEB";
import NumbersIcon from "@mui/icons-material/Numbers";
import { deepOrange } from "@mui/material/colors";
import Hcs_ot_booking_confirmation_form_patient_history_segment from "../hcs_ot_booking_confirmation_form/hcs_ot_booking_confirmation_form_patient_history_segment";
import { GetOtConfirmationDetailsEP } from "@acutech_WEP_FORMS/HCS/hcs_ot_usesWEB/hcs_ot_usesWEB";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";

export interface IPatientTemplateRes1 {
  patient_encounter_id: number;
  patient_id: number;
  doctor_id: number;
}

interface Doctor {
  doctor_id: number;
  full_name: string;
}

interface ProcedureName {
  item_id: number;
  item_name: string;
}

interface PatientRequest {
  full_name_salutation: string;
  age: number | null;
  ot_request_id: number;
  request_number: string;
  bill_category_code: string;
  abha_number: string | null;
  ssn_number: string;
  admission_number: string;
  salutation_id: number;
  first_name: string;
  middle_name: string | null;
  last_name: string;
  full_name: string;
  patient_id: number;
  date_of_birth: string | null;
  gender_code: string;
  cell_number: string | null;
  email_id: string | null;
  address1: string;
  address2: string;
  city: string | null;
  country_id: string | null;
  state_id: string | null;
  state_name: string | null;
  pin_code: string;
  refer_by_type: string;
  refer_department_id: number;
  refer_doctor_id: number;
  refer_type_code: string | null;
  refer_name: string | null;
  refer_location: string | null;
  booking_date: string;
  item_id: number;
  requested_by: string;
  requested_relation_id: number;
  relation: string;
  requested_contact_number: string;
  requested_email_id: string;
  past_surgery_description: string;
  allergy_description: string;
  diabetes_description: string;
  covid_description: string;
  notes: string | null;
  requested_date: string;
  created_by: number;
  creation_date: string;
  last_updation_date: string | null;
  last_updated_by: string | null;
  inactive_date: string | null;
  inactive_by: string | null;
  status: boolean;
  approved_by: string | null;
  approved_date: string | null;
  approval_flag: string;
  session_id: string;
  installation_id: number;
  org_id: number;
  location_id: string | null;
  other_refer_details: string | null;
  booking_time: string;
  doctor_name: string;
  doctor: Doctor;
  procedure_name: ProcedureName;
  avtar: string;
  tentative_hours: number;
  department_name: string;
  cell_phone_type: string | null;
  district_id: string | null;
  longitude: number | null;
  latitude: number | null;
  procedure_department_id: number;
  performing_method_id: number;
  relative_cell_phone_type: string;
  patient_encounter_id: number;
  billing_header_id: number;
  procedure_name1: string;
  ot_name: string | null;
  performing_method: string;
  procedure_department_name: string;
  swt_hiv_serum: boolean;
  txt_viral_markers :string | null;
  
txt_hiv_description: string | null
  txt_hypertension_description: string | null
}

interface Doctor {
  ot_use_team_id: number;
  is_primary: boolean;
  specialization_id: number;
  doctor_id: number;
  doctor_name: string | null;
  Employee_id: number | null;
  provider_type_id: number;
  department_id: number | null;
  avtar: string;
  specialization_display_name: string;
}

interface Nurse {
  ot_use_team_id: number;
  is_primary: boolean;
  specialization_id: number;
  doctor_id: null;
  doctor_name: null;
  Employee_id: null;
  avtar: string;
  specialization_type_id: number;
  specialization_display_name: string;
  department_id: number;
}

interface Anesthetist {
  ot_use_team_id: number;
  is_primary: boolean;
  specialization_id: number;
  doctor_id: number;
  doctor_name: string;
  Employee_id: number;
  avtar: string;
  specialization_type_id: number;
  specialization_display_name: string;
  department_id: number | null;
}

interface ProcedureDetails {
  ot_use_id: number;
  patient_encounter_id: number;
  use_date_from: string;
  use_time_from: string;
  use_time_to: string;
  procedure_department_id: number;
  Procedure_id: number;
  procedure_name: string;
  performing_method_id: number;
  procedure_department_name: string;
  ot_id: number;
  ot_name: string;
  DOC: Doctor[];
  NUR: Nurse[];
  ANESTHE: Anesthetist[];
}
const skeletonCSS: SxProps = {
  ...skeleton1CSS,
  minHeight: "80px",
};

const fontStyle: SxProps = { fontSize: "11px", fontWeight: "bold" };
const formAtStyle: SxProps = { width: "78px", fontSize: "11px" };

const OTRequestDeatils = React.memo(
  ({
    patientDetails,
    isLoading,
  }: {
    patientDetails: PatientRequest | undefined;
    isLoading: boolean;
  }) => {
    return (
      <Skeleton
        variant="overlay"
        animation="wave"
        loading={isLoading}
        sx={skeletonCSS}
      >
        <Stack spacing={0.5}>
          <Tooltip arrow title="OT Request No." placement="top-start">
            <Stack direction="row" spacing={1} sx={{ alignSelf: "flex-start" }}>
              <Typography
                sx={{
                  fontSize: "11px",
                  fontWeight: "bold",
                  minWidth: "92px",
                  color: "#20a6bb",
                }}
                level="body-xs"
                startDecorator={<NumbersIcon sx={{ ...iconSize_13px }} />}
              >
                Request No.
              </Typography>
              <Typography
                sx={{
                  fontSize: "11px",
                  fontWeight: "bold",
                  minWidth: "5px",
                  color: "black",
                }}
                level="body-xs"
              >
                :
              </Typography>
              <Typography
                sx={{ fontSize: "11px", fontWeight: "bold", color: "#20a6bb" }}
                level="body-xs"
              >
                {patientDetails?.request_number ?? ""}
              </Typography>
            </Stack>
          </Tooltip>

          <Tooltip arrow title="Requested Date" placement="top-start">
            <Stack direction="row" spacing={1} sx={{ alignSelf: "flex-start" }}>
              <Typography
                sx={{
                  fontSize: "11px",
                  fontWeight: "bold",
                  minWidth: "92px",
                  color: "black",
                }}
                level="body-xs"
                startDecorator={<EventIcon sx={{ ...iconSize_13px }} />}
              >
                Requested Date
              </Typography>
              <Typography
                sx={{
                  fontSize: "11px",
                  fontWeight: "bold",
                  minWidth: "5px",
                  color: "black",
                }}
                level="body-xs"
              >
                :
              </Typography>
              <Typography
                sx={{ fontSize: "11px", fontWeight: "bold", color: "black" }}
                level="body-xs"
              >
                {patientDetails?.booking_date ?? ""}
              </Typography>
            </Stack>
          </Tooltip>

          <Tooltip arrow title="Request Booking Date" placement="top-start">
            <Stack
              direction="row"
              spacing={1.2}
              sx={{ alignSelf: "flex-start" }}
            >
              <Typography
                sx={{
                  fontSize: "11px",
                  fontWeight: "bold",
                  minWidth: "5px",
                  color: "black",
                }}
                level="body-xs"
                startDecorator={<EventIcon sx={{ ...iconSize_13px }} />}
              >
                Request Date
              </Typography>
              <Typography
                sx={{
                  fontSize: "11px",
                  fontWeight: "bold",
                  minWidth: "5px",
                  color: "black",
                }}
                level="body-xs"
              >
                :
              </Typography>
              <Typography
                sx={{ fontSize: "11px", fontWeight: "bold", color: "black" }}
                level="body-xs"
              >
                {patientDetails?.requested_date ?? ""}
              </Typography>
            </Stack>
          </Tooltip>

          <Tooltip arrow title="Requested Person Name." placement="top-start">
            <Stack direction="row" spacing={1} sx={{ alignSelf: "flex-start" }}>
              <Typography
                sx={{
                  fontSize: "11px",
                  fontWeight: "bold",
                  minWidth: "92px",
                  color: "black",
                }}
                level="body-xs"
                startDecorator={<PersonIcon sx={{ ...iconSize_13px }} />}
                // noWrap
              >
                Req By
              </Typography>
              <Typography
                sx={{
                  fontSize: "11px",
                  fontWeight: "bold",
                  minWidth: "5px",
                  color: "black",
                }}
                level="body-xs"
              >
                :
              </Typography>
              <Typography
                sx={{ fontSize: "11px", fontWeight: "bold", color: "black" }}
                level="body-xs"
              >
                {patientDetails?.requested_by ?? ""}{" "}
                {`(${patientDetails?.relation ?? ""})`}
              </Typography>
            </Stack>
          </Tooltip>

          <Tooltip arrow title="Mobile No." placement="top-start">
            <Stack direction="row" spacing={1} sx={{ alignSelf: "flex-start" }}>
              <Typography
                sx={{
                  fontSize: "11px",
                  fontWeight: "bold",
                  minWidth: "92px",
                  color: "black",
                }}
                level="body-xs"
                startDecorator={<PhoneIcon sx={{ ...iconSize_13px }} />}
              >
                Mobile No.
              </Typography>
              <Typography
                sx={{
                  fontSize: "11px",
                  fontWeight: "bold",
                  minWidth: "5px",
                  color: "black",
                }}
                level="body-xs"
              >
                :
              </Typography>
              <Typography
                sx={{ fontSize: "11px", fontWeight: "bold", color: "black" }}
                level="body-xs"
              >
                {patientDetails?.requested_contact_number ?? ""}
              </Typography>
            </Stack>
          </Tooltip>

          <Tooltip arrow title="Email." placement="top-start">
            <Stack direction="row" spacing={1} sx={{ alignSelf: "flex-start" }}>
              <Typography
                sx={{
                  fontSize: "11px",
                  fontWeight: "bold",
                  minWidth: "92px",
                  color: "black",
                }}
                level="body-xs"
                startDecorator={<EmailIcon sx={{ ...iconSize_13px }} />}
              >
                Email Id
              </Typography>
              <Typography
                sx={{
                  fontSize: "11px",
                  fontWeight: "bold",
                  minWidth: "5px",
                  color: "black",
                }}
                level="body-xs"
              >
                :
              </Typography>
              <Typography
                sx={{
                  fontSize: "11px",
                  fontWeight: "bold",
                  color: "black",
                  alignSelf: "flex-start",
                }}
                level="body-xs"
              >
                {patientDetails?.requested_email_id ?? ""}
              </Typography>
            </Stack>
          </Tooltip>
        </Stack>
      </Skeleton>
    );
  }
);

const OTScheduleDetails = React.memo(
  ({
    ProcedureDetails,
    isLoading,
    isAdmissionSectionVisible,
    isPatientSectionVisible,
  }: {
    ProcedureDetails: ProcedureDetails | undefined;
    isLoading: boolean;
    isPatientSectionVisible: boolean;
    isAdmissionSectionVisible: boolean;
  }) => {
    return (
      <Skeleton
        variant="overlay"
        animation="wave"
        loading={isLoading}
        sx={skeletonCSS}
      >
        <Stack spacing={0.5}>
          <Typography
            sx={{
              fontSize: "11px",
              fontWeight: "bold",
              textAlign: "left",
              color: "#20a6bb",
            }}
            // startDecorator={<IconButton size="sm" color="danger" variant="soft"
            // >
            //     <GroupsIcon></GroupsIcon>
            // </IconButton>}
          >
            {"OT Schedule Details "}
          </Typography>
          {ProcedureDetails && (
            <Box
              sx={{
                minHeight:
                  isPatientSectionVisible === true ||
                  isAdmissionSectionVisible === true
                    ? "100px"
                    : "79px",
              }}
            >
              <Tooltip arrow title="Procedure Name" placement="top-start">
                <Stack
                  direction={"row"}
                  spacing={1}
                  sx={{ alignSelf: "flex-start" }}
                >
                  <Typography
                    sx={{
                      fontSize: "11px",
                      fontWeight: "bold",
                      minWidth: "100px",
                      color: "black",
                    }}
                    level="body-xs"
                    // startDecorator={<EmailIcon sx={{
                    //     ...iconSize_13px
                    // }} />}
                  >
                    {"Procedure Name"}
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: "11px",
                      fontWeight: "bold",
                      minWidth: "5px",
                      color: "black",
                    }}
                    level="body-xs"
                  >
                    :
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: "11px",
                      fontWeight: "bold",
                      color: "black",
                      alignSelf: "flex-start",
                    }}
                    level="body-xs"
                  >{`${ProcedureDetails?.procedure_name ?? ""}`}</Typography>
                </Stack>
              </Tooltip>

              <Tooltip
                arrow
                title="Procedure Department Name"
                placement="top-start"
              >
                <Stack
                  direction={"row"}
                  spacing={1}
                  sx={{ alignSelf: "flex-start" }}
                >
                  <Typography
                    sx={{
                      fontSize: "11px",
                      fontWeight: "bold",
                      minWidth: "92px",
                      color: "black",
                    }}
                    level="body-xs"
                    // startDecorator={<EmailIcon sx={{
                    //     ...iconSize_13px
                    // }} />}
                  >
                    {"Department Name"}
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: "11px",
                      fontWeight: "bold",
                      minWidth: "5px",
                      color: "black",
                    }}
                    level="body-xs"
                  >
                    :
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: "11px",
                      fontWeight: "bold",
                      color: "black",
                      alignSelf: "flex-start",
                    }}
                    level="body-xs"
                  >{`${ProcedureDetails?.procedure_department_name ??
                    ""}`}</Typography>
                </Stack>
              </Tooltip>

              <Tooltip arrow title="OT Name" placement="top-start">
                <Stack
                  direction={"row"}
                  spacing={1}
                  sx={{ alignSelf: "flex-start" }}
                >
                  <Typography
                    sx={{
                      fontSize: "11px",
                      fontWeight: "bold",
                      minWidth: "100px",
                      color: "black",
                    }}
                    level="body-xs"
                    // startDecorator={<EmailIcon sx={{
                    //     ...iconSize_13px
                    // }} />}
                  >
                    {"OT Name"}
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: "11px",
                      fontWeight: "bold",
                      minWidth: "5px",
                      color: "black",
                    }}
                    level="body-xs"
                  >
                    :
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: "11px",
                      fontWeight: "bold",
                      color: "black",
                      alignSelf: "flex-start",
                    }}
                    level="body-xs"
                  >{`${ProcedureDetails?.ot_name ?? ""}`}</Typography>
                </Stack>
              </Tooltip>
            </Box>
          )}
        </Stack>
      </Skeleton>
    );
  }
);

const AdmissionDetails = React.memo(
  ({
    handlOnOtTeam,
    patientDetails,
    handleOnAddTeam,
    isLoading,
    isShow,
  }: {
    patientDetails: ProcedureDetails | undefined;
    isLoading: boolean;
    handlOnOtTeam: () => void;
    handleOnAddTeam: () => void;
    isShow: boolean;
  }) => {
    const primaryDoctor = patientDetails?.DOC?.find(
      (doctor) => doctor?.is_primary === true
    );
    const primaryNurse = patientDetails?.NUR?.find(
      (doctor) => doctor?.is_primary === true
    );
    const primaryANESTHE = patientDetails?.ANESTHE?.find(
      (doctor) => doctor?.is_primary === true
    );

    return (
      <Skeleton
        variant="overlay"
        animation="wave"
        loading={isLoading}
        sx={skeletonCSS}
      >
        <Stack spacing={0.5}>
          <Stack
            direction="row"
            justifyContent="space-between"
            alignItems="center"
          >
            <Typography
              sx={{
                fontSize: "11px",
                fontWeight: "bold",
                textAlign: "left",
                color: "#20a6bb",
              }}
              startDecorator={
                patientDetails && (
                  <IconButton
                    size="sm"
                    color="danger"
                    variant="soft"
                    onClick={handlOnOtTeam}
                  >
                    <GroupsIcon />
                  </IconButton>
                )
              }
            >
              {"OT Team Details "}
            </Typography>
            {!isShow && (
              <Typography
                sx={{
                  fontSize: "11px",
                  fontWeight: "bold",
                  textAlign: "left",
                  color: "#20a6bb",
                  alignSelf: "flex-end",
                }}
                startDecorator={
                  patientDetails && (
                    <IconButton
                      size="sm"
                      color="danger"
                      variant="soft"
                      onClick={handleOnAddTeam}
                    >
                      <GroupAddIcon />
                    </IconButton>
                  )
                }
              >
                {"View Team"}
              </Typography>
            )}
          </Stack>
          <Stack spacing={0.5}>
            {primaryDoctor && (
              <Tooltip arrow title={"Primary Doctor Name ( Specialization )"}>
                <Typography
                  startDecorator={
                    <PersonIcon
                      sx={{
                        ...iconSize_15px,
                      }}
                    />
                  }
                  fontSize={11}
                  fontWeight={"bold"}
                >
                  {checkIFNotNullANDNotEmpty(primaryDoctor?.doctor_name ?? "")
                    ? primaryDoctor?.doctor_name +
                      (primaryDoctor?.specialization_display_name &&
                      primaryDoctor?.specialization_display_name !== ""
                        ? " ( " +
                          (primaryDoctor?.specialization_display_name ?? "") +
                          " )"
                        : "")
                    : ""}
                </Typography>
              </Tooltip>
            )}
            {primaryNurse && (
              <Tooltip
                arrow
                title={"Primary OT Assistant Name ( Specialization )"}
              >
                <Typography
                  startDecorator={
                    <PersonIcon
                      sx={{
                        ...iconSize_15px,
                      }}
                    />
                  }
                  fontSize={11}
                  fontWeight={"bold"}
                >
                  {checkIFNotNullANDNotEmpty(primaryNurse?.doctor_name ?? "")
                    ? primaryNurse?.doctor_name +
                      (primaryNurse?.specialization_display_name &&
                      primaryNurse?.specialization_display_name !== ""
                        ? " ( " +
                          (primaryNurse?.specialization_display_name ?? "") +
                          " )"
                        : "")
                    : ""}
                </Typography>
              </Tooltip>
            )}

            {primaryANESTHE && (
              <Tooltip
                arrow
                title={"Primary OT Anesthesia Name ( Specialization )"}
              >
                <Typography
                  startDecorator={
                    <PersonIcon
                      sx={{
                        ...iconSize_15px,
                      }}
                    />
                  }
                  fontSize={11}
                  fontWeight={"bold"}
                >
                  {checkIFNotNullANDNotEmpty(primaryANESTHE?.doctor_name ?? "")
                    ? primaryANESTHE?.doctor_name +
                      (primaryANESTHE?.specialization_display_name &&
                      primaryANESTHE?.specialization_display_name !== ""
                        ? " ( " +
                          (primaryANESTHE?.specialization_display_name ?? "") +
                          " )"
                        : "")
                    : ""}
                </Typography>
              </Tooltip>
            )}
          </Stack>
        </Stack>

        {/* <Stack
                direction={"row"}
                style={{
                    alignItems: "center",
                    justifyContent: "flex-end",
                }}
                spacing={1}
            >
                <Avatar
                    sx={{
                        bgcolor: deepOrange[500],
                        color: "#ffffff",
                        width: 26,
                        height: 26,
                        fontSize: "11px",
                        fontWeight: 400,
                        alignItems: "center",
                    }}
                >
                    {primaryDoctor?.doctor_name?.charAt(0).toUpperCase()}
                </Avatar>

                <Stack
                    marginBottom={""}
                    direction={"column"}
                    style={{ textAlign: "start" }}
                >
                    <Typography fontSize={9} fontWeight={"bold"}>
                        {primaryDoctor?.doctor_name ?? ""}
                        {primaryDoctor?.specialization_display_name ?? ""}
                    </Typography>

                    <Stack
                        direction={'row'}
                        sx={{
                            display: 'flex',
                            alignItems: 'center'

                        }} >

                     

                    </Stack>
                </Stack>
            </Stack> */}
      </Skeleton>
    );
  }
);

// const OtTeamDetails = React.memo((
//     {
//         //handlOnOtTeam,
//         patientDetails,
//         isLoading
//     }: {
//         patientDetails: ProcedureDetails | undefined,
//         isLoading: boolean

//     }
// ) => {

//     return (
//         <Skeleton
//             variant='overlay'
//             animation='wave'
//             loading={isLoading}
//             sx={skeletonCSS}
//         >

//             <Sheet
//                 variant="outlined"
//                 sx={{

//                     overflow: 'auto',
//                     borderRadius: 'sm',
//                     maxHeight: 300,
//                     padding: 'unset',
//                     // marginTop: props?.marginTop,

//                     width: "-webkit-fill-available",
//                     display: "flow"
//                 }}

//             >
//                 {/* {patientDetails?.DOC?.map((item: Doctor, index: number) => ( */}
//                 <List sx={{
//                     padding: 'unset',
//                     margin: "unset",
//                     overflow: "hidden"

//                 }}>

//                     <ListSubheader sticky sx={{ fontSize: "bold", fontWeight: "bold", display: "flex", justifyContent: "center", backgroundColor: "#f0f4f8" }} >{"Surgeon"}</ListSubheader>
//                     <Divider inset="none" />
//                     {patientDetails?.DOC?.map((items: Doctor, index: number) => (
//                         <ListItem key={items?.ot_use_team_id} sx={{
//                             padding: 'unset',

//                         }}>

//                             <Card
//                                 size="sm"
//                                 variant="outlined"
//                                 sx={{
//                                     padding: "3px",
//                                     overflow: "hidden",

//                                     width: "-webkit-fill-available"
//                                 }}

//                             >
//                                 <Stack
//                                     direction={"row"}
//                                     style={{
//                                         alignItems: "center",
//                                         justifyContent: "flex-start",
//                                     }}
//                                     spacing={0.5}
//                                 >
//                                     <Avatar
//                                         sx={{
//                                             bgcolor: deepOrange[500],
//                                             color: "#ffffff",
//                                             width: 30,
//                                             height: 30,
//                                             fontSize: "12px",
//                                             fontWeight: 400,
//                                             alignItems: "center",
//                                         }}
//                                     >
//                                         {items?.avtar ? items?.avtar?.charAt(0).toUpperCase() : ""}
//                                     </Avatar>

//                                     <Stack
//                                         marginBottom={""}
//                                         direction={"column"}
//                                         style={{ textAlign: "start" }}
//                                     >
//                                         <Tooltip title={"Doctor Name"}>
//                                             <Typography fontSize={11} fontWeight={"bold"} noWrap>

//                                                 {items?.doctor_name}
//                                             </Typography>
//                                         </Tooltip>
//                                         <Tooltip title={"Specialization"}>
//                                             <Typography fontSize={11} fontWeight={"bold"} noWrap>

//                                                 {items?.specialization_display_name}
//                                             </Typography>
//                                         </Tooltip>

//                                     </Stack>

//                                 </Stack>

//                             </Card>

//                             {/* </ListItemButton> */}
//                         </ListItem>
//                     ))}

//                 </List>
//                 {/* ))} */}
//             </Sheet>
//         </Skeleton>
//     );
// })

// const OtTeamNurseDetails = React.memo((
//     {
//         //handlOnOtTeam,
//         patientDetails,
//         isLoading
//     }: {
//         patientDetails: ProcedureDetails | undefined,
//         isLoading: boolean

//     }
// ) => {

//     return (
//         <Skeleton
//             variant='overlay'
//             animation='wave'
//             loading={isLoading}
//             sx={skeletonCSS}
//         >

//             <Sheet
//                 variant="outlined"
//                 sx={{

//                     overflow: 'auto',
//                     borderRadius: 'sm',
//                     maxHeight: 300,
//                     padding: 'unset',
//                     // marginTop: props?.marginTop,

//                     width: "-webkit-fill-available",
//                     display: "flow"
//                 }}

//             >
//                 {/* {patientDetails?.DOC?.map((item: Doctor, index: number) => ( */}
//                 <List sx={{
//                     padding: 'unset',
//                     margin: "unset",
//                     overflow: "hidden"

//                 }}>

//                     <ListSubheader sticky sx={{ fontSize: "bold", fontWeight: "bold", display: "flex", justifyContent: "center", backgroundColor: "#f0f4f8" }} >{"Nurse"}</ListSubheader>
//                     <Divider inset="none" />
//                     {patientDetails?.NUR?.map((items: Nurse, index: number) => (
//                         <ListItem key={items?.ot_use_team_id} sx={{
//                             padding: 'unset',

//                         }}>

//                             <Card
//                                 size="sm"
//                                 variant="outlined"
//                                 sx={{
//                                     padding: "3px",
//                                     overflow: "hidden",

//                                     width: "-webkit-fill-available"
//                                 }}

//                             >
//                                 <Stack
//                                     direction={"row"}
//                                     style={{
//                                         alignItems: "center",
//                                         justifyContent: "flex-start",
//                                     }}
//                                     spacing={0.5}
//                                 >
//                                     <Avatar
//                                         sx={{
//                                             bgcolor: deepOrange[500],
//                                             color: "#ffffff",
//                                             width: 30,
//                                             height: 30,
//                                             fontSize: "12px",
//                                             fontWeight: 400,
//                                             alignItems: "center",
//                                         }}
//                                     >
//                                         {items?.avtar ? items?.avtar?.charAt(0).toUpperCase() : ""}
//                                     </Avatar>

//                                     <Stack
//                                         marginBottom={""}
//                                         direction={"column"}
//                                         style={{ textAlign: "start" }}
//                                     >
//                                         <Tooltip title={"Nurse Name"}>
//                                             <Typography fontSize={11} fontWeight={"bold"} noWrap>

//                                                 {items?.doctor_name}
//                                             </Typography>
//                                         </Tooltip>
//                                         <Tooltip title={"Specialization"}>
//                                             <Typography fontSize={11} fontWeight={"bold"} noWrap>

//                                                 {items?.specialization_display_name}
//                                             </Typography>
//                                         </Tooltip>

//                                     </Stack>

//                                 </Stack>

//                             </Card>

//                             {/* </ListItemButton> */}
//                         </ListItem>
//                     ))}

//                 </List>
//                 {/* ))} */}
//             </Sheet>
//         </Skeleton>
//     );
// })
// const OtTeamANESTHEDetails = React.memo((
//     {
//         //handlOnOtTeam,
//         patientDetails,
//         isLoading
//     }: {
//         patientDetails: ProcedureDetails | undefined,
//         isLoading: boolean

//     }
// ) => {

//     return (
//         <Skeleton
//             variant='overlay'
//             animation='wave'
//             loading={isLoading}
//             sx={skeletonCSS}
//         >

//             <Sheet
//                 variant="outlined"
//                 sx={{

//                     overflow: 'auto',
//                     borderRadius: 'sm',
//                     maxHeight: 300,
//                     padding: 'unset',
//                     // marginTop: props?.marginTop,

//                     width: "-webkit-fill-available",
//                     display: "flow"
//                 }}

//             >
//                 {/* {patientDetails?.DOC?.map((item: Doctor, index: number) => ( */}
//                 <List sx={{
//                     padding: 'unset',
//                     margin: "unset",
//                     overflow: "hidden"

//                 }}>

//                     <ListSubheader sticky sx={{ fontSize: "bold", fontWeight: "bold", display: "flex", justifyContent: "center", backgroundColor: "#f0f4f8" }} >{"Anesthesia"}</ListSubheader>
//                     <Divider inset="none" />
//                     {patientDetails?.ANESTHE?.map((items: Anesthetist, index: number) => (
//                         <ListItem key={items?.ot_use_team_id} sx={{
//                             padding: 'unset',

//                         }}>

//                             <Card
//                                 size="sm"
//                                 variant="outlined"
//                                 sx={{
//                                     padding: "3px",
//                                     overflow: "hidden",

//                                     width: "-webkit-fill-available"
//                                 }}

//                             >
//                                 <Stack
//                                     direction={"row"}
//                                     style={{
//                                         alignItems: "center",
//                                         justifyContent: "flex-start",
//                                     }}
//                                     spacing={0.5}
//                                 >
//                                     <Avatar
//                                         sx={{
//                                             bgcolor: deepOrange[500],
//                                             color: "#ffffff",
//                                             width: 30,
//                                             height: 30,
//                                             fontSize: "12px",
//                                             fontWeight: 400,
//                                             alignItems: "center",
//                                         }}
//                                     >
//                                         {items?.avtar ? items?.avtar?.charAt(0).toUpperCase() : ""}
//                                     </Avatar>

//                                     <Stack
//                                         marginBottom={""}
//                                         direction={"column"}
//                                         style={{ textAlign: "start" }}
//                                     >
//                                         <Tooltip title={"Anesthesia Name"}>
//                                             <Typography fontSize={11} fontWeight={"bold"} noWrap>

//                                                 {items?.doctor_name}
//                                             </Typography>
//                                         </Tooltip>
//                                         <Tooltip title={"Specialization"}>
//                                             <Typography fontSize={11} fontWeight={"bold"} noWrap>

//                                                 {items?.specialization_display_name}
//                                             </Typography>
//                                         </Tooltip>

//                                     </Stack>

//                                 </Stack>

//                             </Card>

//                             {/* </ListItemButton> */}
//                         </ListItem>
//                     ))}

//                 </List>
//                 {/* ))} */}
//             </Sheet>
//         </Skeleton>
//     );
// })
const groupBy = <T,>(array: T[], key: keyof T): Record<string, T[]> => {
  return array.reduce((result: Record<string, T[]>, item) => {
    const groupKey = item[key] as string;
    if (!result[groupKey]) {
      result[groupKey] = [];
    }
    result[groupKey].push(item);
    return result;
  }, {});
};

const OtTeamDetailsGroupBy = React.memo(
  ({
    patientDetails,
    isLoading,
  }: {
    patientDetails: any;
    isLoading: boolean;
  }) => {
    const mergedData = [
      ...(patientDetails?.ANESTHE || []),
      ...(patientDetails?.DOC || []),
      ...(patientDetails?.NUR || []),
    ];
    const groupedData = groupBy(mergedData, "provider_type_display_name");

    return (
      <Skeleton
        variant="overlay"
        animation="wave"
        loading={isLoading}
        sx={{ padding: "1rem" }}
      >
        <Stack
          direction="row"
          spacing={2}
          sx={{
            overflow: "auto",
            borderRadius: "sm",
            padding: "unset",
            width: "100%",
            display: "flex",
          }}
        >
          {Object.entries(groupedData).map(([groupName, items]) => (
            <Sheet
              key={groupName}
              variant="outlined"
              sx={{
                maxHeight: 300,
                padding: "unset",
                width: "100%",
                overflow: "hidden",
              }}
            >
              <List sx={{ padding: "unset", margin: "unset" }}>
                <ListSubheader
                  sticky
                  sx={{
                    fontSize: "bold",
                    fontWeight: "bold",
                    display: "flex",
                    justifyContent: "center",
                    backgroundColor: "#f0f4f8",
                  }}
                >
                  {groupName}
                </ListSubheader>
                <Divider inset="none" />
                {items.map((item, index) => (
                  <ListItem key={item.ot_use_team_id} sx={{ padding: "unset" }}>
                    <Card
                      size="sm"
                      variant="outlined"
                      sx={{
                        padding: "3px",
                        overflow: "hidden",
                        width: "-webkit-fill-available",
                      }}
                    >
                      <Stack
                        direction="row"
                        style={{
                          alignItems: "center",
                          justifyContent: "flex-start",
                        }}
                        spacing={0.5}
                      >
                        <Avatar
                          sx={{
                            bgcolor: deepOrange[500],
                            color: "#ffffff",
                            width: 30,
                            height: 30,
                            fontSize: "12px",
                            fontWeight: 400,
                            alignItems: "center",
                          }}
                        >
                          {item.avtar ? item.avtar.charAt(0).toUpperCase() : ""}
                        </Avatar>
                        <Stack
                          marginBottom=""
                          direction="column"
                          style={{ textAlign: "start" }}
                        >
                          <Tooltip title="Name">
                            <Typography fontSize={11} fontWeight="bold" noWrap>
                              {item.doctor_name}
                            </Typography>
                          </Tooltip>
                          <Tooltip title="Specialization">
                            <Typography fontSize={11} fontWeight="bold" noWrap>
                              {item.specialization_display_name}
                            </Typography>
                          </Tooltip>
                        </Stack>
                      </Stack>
                    </Card>
                  </ListItem>
                ))}
              </List>
              <Divider orientation="vertical"></Divider>
            </Sheet>
          ))}
        </Stack>
      </Skeleton>
    );
  }
);

const CustomTypograpgy = React.memo(
  ({
    label,
    value,
    sxLabel,
    sxStack,
    sxValue,
  }: {
    label: string;
    value: string;
    sxLabel?: SxProps;
    sxStack?: SxProps;
    sxValue?: SxProps;
  }) => {
    const commonStyle: SxProps = {
      fontSize: "11px",
      fontWeight: "bold",
    };

    return (
      <Stack
        direction={"row"}
        spacing={0.4}
        sx={{
          alignSelf: "flex-start",
          ...sxStack,
        }}
      >
        <Typography
          sx={{ ...commonStyle, minWidth: "57px", color: "black", ...sxLabel }}
          level="body-xs"
        >
          {label}
        </Typography>
        <Typography
          sx={{ ...commonStyle, minWidth: "5px", color: "black" }}
          level="body-xs"
        >
          :
        </Typography>
        <Typography
          sx={{ ...commonStyle, color: "#000000d4", ...sxValue }}
          level="body-xs"
        >
          {value}
        </Typography>
      </Stack>
    );
  }
);

OTRequestDeatils.displayName = "OTRequestDeatils";
OTScheduleDetails.displayName = "OTScheduleDetails";
AdmissionDetails.displayName = "AdmissionDetails";
CustomTypograpgy.displayName = "CustomTypograpgy";
OtTeamDetailsGroupBy.displayName = "OtTeamDetailsGroupBy";

interface IPatientProps {
  ot_request_id?: Number;
  request_number?: string;
  patient_id?: number;
  patient_encounter_id?: number;
  billing_header_id?: string;
  doctor_id?: number;
  flag?: string;
  handleGetpatientDetail?: (vPatientData: IPatientTemplateRes1) => void;
  admission_number?: string;
  onHandleLoading?: ({ isLoading }: { isLoading: boolean }) => void;
  handleOnAddTeams?: (isShow: boolean) => void;
  reafresToken?: string;
  ssn?: string;
  isPatientSectionVisible?: boolean;
  isAddressSectionVisible?: boolean;
  isAdmissionSectionVisible?: boolean;
  isteamShow?: boolean;
  isAvtarSectionVisible?: boolean;
  isConfirmationFetchingt?: boolean;
}
interface IOTDetail {
  ot_use_team_id: number;
  is_primary: boolean;
  specialization_id: number;
  doctor_id: number;
  doctor_name: string;
  Employee_id: number;
  specialization_type_id: number;
  department_id: number | null;
  specialization_display_name: string;
  avtar: string;
  provider_type_display_name: string;
}
const Hcs_ot_details_template_segment = React.forwardRef(
  (
    {
      ot_request_id,
      request_number,
      admission_number,
      onHandleLoading,
      handleGetpatientDetail,
      handleOnAddTeams,
      reafresToken,
      patient_encounter_id,
      doctor_id,
      patient_id,
      ssn,
      isConfirmationFetchingt = false,
      isPatientSectionVisible = true,
      isAddressSectionVisible = true,
      isAdmissionSectionVisible = true,
      isAvtarSectionVisible = true,
      isteamShow = true,
    }: IPatientProps,
    ref
  ) => {
    const [isLoading, setLoading] = React.useState(true);
    const [isModelOpen, setisModelOpen] = React.useState(false);

    const [patientDetails, setPatientDetails] = React.useState<
      PatientRequest
    >();

    const {
      isLoading: isDataLoading,
      error: error,
      data: patientDetailsData,
      isFetching: isFetching,
      refetch: Confirmationret,
      isError: isError,
    } = useQuery({
      queryKey: ["ConfirmationDetails_temp", ot_request_id, request_number],
      refetchOnWindowFocus: false,
      queryFn: async () => {
        return await GetOtConfirmationDetailsEP(ot_request_id ?? 0);
      },
    });
    const {
      isLoading: isConfirmationLoading,
      error: OtConfirmationError,
      data: ConfirmationList,
      isFetching: isConfirmationFetching,
      refetch: Confirmationre,
      isError: isConfirmationError,
    } = useQuery({
      queryKey: ["Confirmation_temp", request_number],

      queryFn: async () => {
        return await GetOTDetailsEP(request_number ?? "");
      },
    });


    console.log("ConfirmationList",ConfirmationList)
    React.useEffect(() => {
      const vPatientDetails = ConfirmationList?.data;
      setPatientDetails(vPatientDetails);
      setLoading(
        (isConfirmationError || isConfirmationLoading) && !vPatientDetails
      );

      handleGetpatientDetail &&
        handleGetpatientDetail({
          ...vPatientDetails,
          patient_encounter_id: vPatientDetails?.patient_encounter_id ?? 0,
          patient_id: vPatientDetails?.patient_id ?? 0,
          doctor_id: vPatientDetails?.doctor_id ?? 0,
        });
    }, [isConfirmationLoading, ConfirmationList]);

    React.useEffect(() => {
      onHandleLoading && onHandleLoading({ isLoading: isLoading });
    }, [isLoading]);
    React.useEffect(() => {
      Confirmationret();
    }, [isConfirmationFetchingt]);

    React.useImperativeHandle(
      ref,
      () => ({
        getData: async () => {
          return {
            ...patientDetails,
          };
        },
      }),
      [patientDetails]
    );

    const handlOnOtTeam = React.useCallback(() => {
      setisModelOpen(true);
    }, []);

    const handleOnAddTeam = React.useCallback(() => {
      debugger;
      const isShow = true;
      handleOnAddTeams && handleOnAddTeams(isShow);
    }, []);
    const handlePopdata = () => {
      setisModelOpen(false);
    };

    const theme = useTheme();
    const isLargeScreen = useMediaQuery(theme.breakpoints.up("md"));

    const dividerColor = "var(--Main-Header-Background)";
    const sectionPadding = "5px";

    return (
      <React.Fragment>
        {!isConfirmationLoading &&
        (isConfirmationError || !ConfirmationList?.data) ? (
          <Box display={"flex"} justifyContent={"center"}>
            <Typography
              sx={{
                fontWeight: "bold",
                fontSize: "15px",
              }}
            >
              {ConfirmationList?.action !== "success" &&
              !ConfirmationList?.data?.patient_id
                ? "Data Not Found"
                : "Something wrong happened"}
            </Typography>
          </Box>
        ) : (
          <Stack
            alignItems={"center"}
            flexDirection={{ xs: "column-reverse", md: "row", lg: "row" }}
            sx={{
              "& .MuiDivider-root": {
                "--Divider-lineColor": dividerColor,
              },
            }}
          >
            <Stack
              sx={{
                flexWrap: { xs: "wrap", md: "nowrap" },
                flexDirection: "row",
                columnGap: 1,
                flexGrow: 1,
              }}
            >
              {isPatientSectionVisible === true && (
                <React.Fragment>
                  <Box
                    sx={{
                      padding: sectionPadding,
                      flexGrow: 3,
                      flexShrink: 2,
                      flexBasis: { xs: "30%", sm: "25%", md: "40%", lg: "30%" },
                      display: "flex",
                    }}
                  >
                    <OTRequestDeatils
                      isLoading={isLoading}
                      patientDetails={patientDetails}
                    ></OTRequestDeatils>
                  </Box>
                </React.Fragment>
              )}

              {isAddressSectionVisible === true && (
                <React.Fragment>
                  {isPatientSectionVisible === true && (
                    <Divider orientation="vertical"></Divider>
                  )}

                  <Box
                    sx={{
                      padding: sectionPadding,
                      flexGrow: 3,
                      flexShrink: 1,
                      flexBasis: "35%",
                      display: "flex",
                    }}
                  >
                    <OTScheduleDetails
                      isLoading={isLoading}
                      ProcedureDetails={patientDetailsData?.data}
                      isPatientSectionVisible={isPatientSectionVisible}
                      isAdmissionSectionVisible={isAdmissionSectionVisible}
                    ></OTScheduleDetails>
                  </Box>
                </React.Fragment>
              )}

              {isAdmissionSectionVisible === true && (
                <React.Fragment>
                  {isLargeScreen &&
                    (isPatientSectionVisible === true ||
                      isAddressSectionVisible === true) && (
                      <Divider orientation="vertical"></Divider>
                    )}

                  <Box
                    sx={{
                      marginTop: { xs: "5px", md: "0px" },
                      padding: sectionPadding,
                      flexGrow: 3,
                      flexShrink: 3,
                      flexBasis: { xs: "auto", lg: "40%" },
                      display: "flex",
                    }}
                  >
                    <AdmissionDetails
                      isLoading={isLoading}
                      patientDetails={patientDetailsData?.data}
                      isShow={isteamShow}
                      handlOnOtTeam={handlOnOtTeam}
                      handleOnAddTeam={handleOnAddTeam}
                    ></AdmissionDetails>
                  </Box>
                </React.Fragment>
              )}

              {isLargeScreen &&
                (isAvtarSectionVisible === true ||
                  isAdmissionSectionVisible === true) && (
                  <Divider orientation="vertical"></Divider>
                )}
              {isAvtarSectionVisible === true && (
                <React.Fragment>
                  {/* {(isLargeScreen && (isPatientSectionVisible === true || isAddressSectionVisible === true)) && (
                                    <Divider orientation='vertical'></Divider>
                                )} */}

                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      height: "100%",
                      flexBasis: "20%",
                      padding: "10px",
                    }}
                  >
                    <Hcs_ot_booking_confirmation_form_patient_history_segment
                      past_surgery_description={
                        patientDetails?.past_surgery_description ?? ""
                      }
                      allergy_description={
                        patientDetails?.allergy_description ?? ""
                      }
                      diabetes_description={
                        patientDetails?.diabetes_description ?? ""
                      }
                      covid_description={
                        patientDetails?.covid_description ?? ""
                      }
                      HIV_serum={patientDetails?.swt_hiv_serum ?? false}
                      hiv_description={patientDetails?.txt_hiv_description??""}
                      hypertension_description={patientDetails?.txt_hypertension_description??""}
                      txt_viral_markers={patientDetails?.txt_viral_markers ?? ""}


                    ></Hcs_ot_booking_confirmation_form_patient_history_segment>
                  </Box>
                </React.Fragment>
              )}
            </Stack>
          </Stack>
        )}

        <Modal open={isModelOpen} onClose={() => handlePopdata()}>
          <ModalDialog
            size="md"
            layout="center"
            sx={{ padding: "unset", margin: "unset" }}
          >
            <ModalClose />
            <LayoutSet1 title={"OT Team"} sx={{ overflow: "auto" }}>
              <React.Fragment>
                <Stack
                  alignItems={"center"}
                  flexDirection={{ xs: "column-reverse", md: "row", lg: "row" }}
                  sx={{
                    "& .MuiDivider-root": {
                      "--Divider-lineColor": dividerColor,
                    },
                  }}
                >
                  <Stack
                    sx={{
                      flexWrap: { xs: "wrap", md: "nowrap" },
                      flexDirection: "row",
                      columnGap: 1,
                      flexGrow: 1,
                    }}
                  >
                    {/* <React.Fragment>

                                        <Box
                                            sx={{
                                                padding: sectionPadding,
                                                flexGrow: 3,
                                                flexShrink: 3,
                                                flexBasis: { xs: '30%', sm: '35%', md: '40%', lg: '30%' },
                                                display: "contents"
                                            }}>

                                            <OtTeamDetails
                                                isLoading={isLoading}
                                                patientDetails={patientDetailsData?.data}
                                            ></OtTeamDetails>


                                        </Box>
                                    </React.Fragment>
                                    <Divider orientation='vertical'></Divider> */}
                    <React.Fragment>
                      <Box
                        sx={{
                          padding: sectionPadding,
                          flexGrow: 3,
                          flexShrink: 2,
                          flexBasis: {
                            xs: "30%",
                            sm: "25%",
                            md: "40%",
                            lg: "30%",
                          },
                          display: "contents",
                        }}
                      >
                        {/* <OtTeamNurseDetails
                                                isLoading={isLoading}
                                                patientDetails={patientDetailsData?.data}
                                            ></OtTeamNurseDetails> */}
                        <OtTeamDetailsGroupBy
                          isLoading={isLoading}
                          patientDetails={patientDetailsData?.data}
                        ></OtTeamDetailsGroupBy>
                      </Box>
                    </React.Fragment>
                    {/* <Divider orientation='vertical'></Divider>

                                    <React.Fragment>

                                        <Box
                                            sx={{
                                                padding: sectionPadding,
                                                flexGrow: 3,
                                                flexShrink: 2,
                                                flexBasis: '40%',
                                                display: "contents"
                                            }}>

                                            <OtTeamANESTHEDetails
                                                isLoading={isLoading}
                                                patientDetails={patientDetailsData?.data}
                                            ></OtTeamANESTHEDetails>


                                        </Box>
                                    </React.Fragment> */}
                  </Stack>
                </Stack>
              </React.Fragment>
            </LayoutSet1>
          </ModalDialog>
        </Modal>
      </React.Fragment>
    );
  }
);

export default React.memo(Hcs_ot_details_template_segment);
Hcs_ot_details_template_segment.displayName = "Hcs_ot_details_template_segment";
