import {
  labelBackDropCSS,
  labelBackDropDangerCSS,
} from "@acutech_appearance/customStyle";
import { Box, Divider, FormLabel, Grid, Stack, Tooltip, Typography } from "@mui/joy";
import { SxProps } from "@mui/joy/styles/types";
import React from "react";
import LayoutSet2 from "../../../../_Layouts/LayoutSet2";
import Hcs_ot_booking_confirmation_form_ot_details_segment from "./hcs_ot_booking_confirmation_form_ot_details_segment";
import PhoneIcon from '@mui/icons-material/Phone';
import EventIcon from '@mui/icons-material/Event';
import WcIcon from '@mui/icons-material/Wc';
import TagIcon from '@mui/icons-material/Tag';
import PersonIcon from '@mui/icons-material/Person';
import { People } from '@mui/icons-material';


import { iconSize_15px, iconSize_13px } from "@acutech_appearance/iconSize";
import { Avatar } from "@mui/material";
interface Iprops {
  otRequestDetail: OtRequestInfoType
}
interface OtRequestInfoType {
  full_name_salutation: string;
  ot_request_id: number;
  request_number: string;
  bill_category_code: string;
  abha_number: string;
  ssn_number: string;
  admission_number: string;
  salutation_id: number;
  first_name: string;
  middle_name: string;
  last_name: string;
  full_name: string;
  date_of_birth: string;
  gender_code: string;
  cell_number: string;
  email_id: string;
  address1: string;
  address2: string;
  city: string;
  country_id: number;
  state_id: number;
  pin_code: string;
  refer_by_type: string;
  refer_department_id: number;
  refer_doctor_id: number;
  refer_type_code: string;
  refer_name: string;
  refer_location: string;
  booking_date: string;
  item_id: number;
  requested_by: string;
  requested_relation: string;
  requested_contact_number: string;
  requested_email_id: string;
  past_surgery_description: string;
  allergy_description: string;
  diabetes_description: string;
  covid_description: string;
  notes: string;
  requested_date: string;

  inactive_date: string;
  inactive_by: string;
  status: boolean;
  approved_by: string;
  approved_date: string;
  approval_flag: string;
  session_id: string;
  installation_id: number;
  org_id: number;
  location_id: string;
  other_refer_deatils: string;
  booking_time: string;
  doctor: string;
  procedure_name: string;
  avtar: string;
  tentative_hours: number;
  department_name: string;
  doctor_name: string;
  age:number
}


const Hcs_ot_booking_confirmation_form_patient_ot_details_segment =
  (
    {
      ref,
      ...props
    }: Iprops & {
      ref: React.RefObject<unknown>;
    }
  ) => {
    const valueFontSize = "11px";
    const colunFontSize = "12px";



    //setotRequestDetail(props.otRequestDetail);

    // // React.useEffect(() => {
    // //   //if (props.otRequestDetails != null) {
    // //   getOtDetails();
    // //   //}
    // // }, [props.otRequestDetail?.request_number]);

    // const getOtDetails = async () => {
    //   console.log("call");
    //   let response = await CoreAxios.get(GET_OT_DETAILS_URL, {
    //     params: {
    //       ot_request_number: props.otRequestDetail?.request_number,
    //     },
    //   });

    //   if (response.status == 200) {
    //     if (response.data.action == "success") {
    //       if (response.data.data != undefined || response.data.data != null) {
    //         let json: OtRequestInfoType = JSON.parse(response.data.data);
    //         setotRequestDetail(json);
    //       }
    //     } else {
    //       toast[response.data.action as "success"](response.data.message);
    //     }
    //   }
    // };
    console.log("otRequestDetail", props.otRequestDetail);
    return (
      <Box    display={"flex"}>
      <Grid container rowSpacing={1}>
        <Grid xs={12} sm={12} md={8}>
          <Grid
            container
            columnGap={1}
            sx={{
              paddingTop: "2px",
              paddingBottom: "0px",

              paddingLeft: { xs: "5px", sm: "10px" },
              paddingRight: { xs: "5px", sm: "10px" },
            }}
          >
            
            <Grid xs={3}>
              <Tooltip title="Patient Details" placement="top-start">
                <FormLabel>{"Patient Details : "}</FormLabel>
              </Tooltip>
            </Grid>

            <Grid xs={3}>
              <Tooltip title="Bill Type" placement="top-start">
                <Typography
                  variant="outlined"
                  sx={
                    {
                      ...labelBackDropDangerCSS,
                      ...labelBackDropCSS,
                      marginLeft: { xs: "0px", sm: "3px" },
                      fontSize: "10px",
                    } as SxProps
                  }
                >
                  {props.otRequestDetail?.bill_category_code}
                </Typography>
              </Tooltip>
            </Grid>

            <Grid xs={3}>
              <Tooltip title="OT Request Number" placement="top-start">
                <Typography
                  variant="outlined"
                  sx={
                    {
                      ...labelBackDropDangerCSS,
                      ...labelBackDropCSS,
                      marginLeft: { xs: "0px", sm: "3px" },
                      fontSize: "10px",
                    } as SxProps
                  }
                >
                  {props.otRequestDetail?.request_number}
                </Typography>
              </Tooltip>
            </Grid>

            <Grid xs={3}>
              <Tooltip title="Booking Date & Time" placement="top-start">
                <Typography
                  variant="outlined"
                  sx={
                    {
                      ...labelBackDropDangerCSS,
                      ...labelBackDropCSS,
                      marginLeft: { xs: "0px", sm: "3px" },
                      fontSize: "10px",
                    } as SxProps
                  }
                >
                  {
                    props.otRequestDetail?.booking_date
                    // + "" +props.otRequestDetail.booking_time
                  }
                </Typography>
              </Tooltip>
            </Grid>

          </Grid>
         
        </Grid>
      
        
        <Grid xs={12} sm={12} md={8} columnGap={1} rowGap={0.5}>
          <Grid
            container
            columnGap={1}
            sx={{
              paddingTop: "2px",
              paddingBottom: "0px",

              paddingLeft: { xs: "5px", sm: "10px" },
              paddingRight: { xs: "5px", sm: "10px" },
            }}
            xs={12} sm={10}
          >
            <Grid xs={3}>
              <Tooltip title="Admission #" placement="top-start">
                <Stack alignItems={"center"} direction={"row"} spacing={0.2}>
                  <TagIcon sx={{ ...iconSize_13px }} />
                  <FormLabel>
                    {props.otRequestDetail?.admission_number}
                  </FormLabel>
                </Stack>
              </Tooltip>
            </Grid>

            <Grid xs={3}>
              <Tooltip title="Patient Name" placement="top-start">
                <Stack alignItems={"center"} direction={"row"} spacing={0.2}>
                  <PersonIcon sx={{ ...iconSize_13px }} />
                  <FormLabel>
                    {props.otRequestDetail?.full_name_salutation}
                  </FormLabel>
                </Stack>
              </Tooltip>
            </Grid>

            <Grid xs={3}>
              <Stack direction="row" gap={0.8}>
                <Tooltip title="Age" placement="top-start">
                  <Stack alignItems={"center"} direction="row" spacing={0.2}>
                    <EventIcon sx={{ ...iconSize_13px }} />
                    <Typography fontSize={12} fontWeight={"bold"}>
                      {props.otRequestDetail?.age}
                    </Typography>
                  </Stack>
                </Tooltip>

                <Tooltip title="Gender" placement="top-start">
                  <Stack alignItems={"center"} direction="row" spacing={0.3}>
                    <WcIcon sx={{ ...iconSize_13px }} />
                    <Typography fontSize={12} fontWeight={"bold"}>
                      {props.otRequestDetail?.gender_code}
                    </Typography>
                  </Stack>
                </Tooltip>
              </Stack>
            </Grid>

            <Grid xs={3}>
              <Tooltip title="Mobile #" placement="top-start">
                <Stack alignItems={"center"} direction={"row"} spacing={0.2}>
                  <PhoneIcon sx={{ ...iconSize_13px }} />
                  <FormLabel> {props.otRequestDetail?.cell_number}</FormLabel>
                </Stack>
              </Tooltip>
            </Grid>
          


          </Grid>
         
       
        </Grid>

        
        

        {/* <Grid xs={12} sm={12} md={12}>
          <LayoutSet2
            expanded={false}
            showDivider={false}
            sx={{ height: "unset", paddingBottom: "5px" }}
            title={
              <Grid container columnGap={1} rowGap={0.5} paddingTop={"3px"}>
                <Stack direction="row" alignItems="center" gap={0.5}>
                  <Tooltip title={"Consultation Name"}>
                    <Typography fontSize={12} marginRight={"10.5px"}>
                      Consult
                    </Typography>
                  </Tooltip>

                  <PersonIcon sx={{ ...iconSize_13px }} />
                  <Typography fontSize={colunFontSize} fontWeight={"bold"}>
                    {":"}
                  </Typography>
                  <Typography fontSize={valueFontSize}>
                    {props.otRequestDetail?.doctor_name}
                  </Typography>
                </Stack>

                <Grid xs={6} sm={2}>
                  <Stack direction={"row"} width={"160px"}>
                    <Tooltip title="Requsted Date" placement="top-start">
                      <Stack
                        alignItems={"center"}
                        direction={"row"}
                        width={"25px"}
                        spacing={0.5}
                      >
                        <EventIcon sx={{ ...iconSize_15px }} />
                        <Typography
                          fontWeight={"bold"}
                          fontSize={colunFontSize}
                        >
                          :
                        </Typography>
                      </Stack>
                    </Tooltip>
                    <Typography marginLeft={"4px"} fontSize={valueFontSize}>
                      {props.otRequestDetail?.requested_date}
                    </Typography>
                  </Stack>
                </Grid>

                <Grid xs={12} marginTop={"3px"}>
                  <Divider></Divider>
                </Grid>
              </Grid>
            }
          >
            <Grid container rowSpacing={1} columnSpacing={1}>
              <Grid xs={12} sm={12} md={5}>
                <Hcs_ot_booking_confirmation_form_patient_details_segment
                  avtar={props.otRequestDetail?.avtar}
                  email_id={props.otRequestDetail?.email_id}
                  pin_code={props.otRequestDetail?.pin_code}
                  address1={props.otRequestDetail?.address1}
                  state_name={props.otRequestDetail?.state_name}
                  past_surgery_description={
                    props.otRequestDetail?.past_surgery_description
                  }
                  allergy_description={
                    props.otRequestDetail?.allergy_description
                  }
                  diabetes_description={
                    props.otRequestDetail?.diabetes_description
                  }
                  covid_description={props.otRequestDetail?.covid_description}
                //props={props}
                ></Hcs_ot_booking_confirmation_form_patient_details_segment>
              </Grid>

              <Grid xs={12} sm={12} md={7}>
                <Hcs_ot_booking_confirmation_form_ot_details_segment
                  isScheduleDateVisible={false}
                  isRequestNumberInputVisible={false}
                  requested_email_id={props.otRequestDetail?.requested_email_id}
                  requested_contact_number={
                    props.otRequestDetail?.requested_contact_number
                  }
                  requested_by={props.otRequestDetail?.requested_by}
                  department_name={props.otRequestDetail?.department_name}
                  refer_by_type={props.otRequestDetail?.refer_by_type}
                  doctor_name={props.otRequestDetail?.doctor_name}
                  relation={props.otRequestDetail?.relation}

                // ot_request_id={props.otRequestDetail.ot_request_id}
                // ot_request_number={props.otRequestDetailrequest_number}
                ></Hcs_ot_booking_confirmation_form_ot_details_segment>
              </Grid>
            </Grid>
          </LayoutSet2>
        </Grid> */}
      </Grid>
      <Grid container>
      <Grid
            xs={12}
            sm={12}
            md={2}
            display={"flex"}
            alignItems={"center"}
            justifyContent={"flex-end"}
            
          
          >
            <Avatar
              sx={{
                bgcolor: "rgb(189, 189, 189)",
                color: "#ffffff",
                width: 65,
                height: 65,
                fontSize: "14px",
                fontWeight: 400,
                alignItems: "center",
              }}
            >
              {props.otRequestDetail?.avtar}
            </Avatar>
          </Grid>

      </Grid>
      </Box>

      
    );
  };

export default React.memo(
  Hcs_ot_booking_confirmation_form_patient_ot_details_segment
);
Hcs_ot_booking_confirmation_form_patient_ot_details_segment.displayName =
  "Hcs_ot_booking_confirmation_form_patient_ot_details_segment";
