"use client";
import { Typography } from "@mui/material";
import React from "react";
import EmailIcon from '@mui/icons-material/Email';
import BloodtypeIcon from '@mui/icons-material/Bloodtype';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import HotelIcon from '@mui/icons-material/Hotel';
import Hcs_ot_booking_confirmation_form_patient_history_segment from "./hcs_ot_booking_confirmation_form_patient_history_segment";
import { iconSize_13px } from "@acutech_appearance/iconSize";
import { Grid, Stack } from "@mui/joy";

interface OtRequestInfoType {
  email_id: string;
  pin_code: string;
  state_name: string;
  address1: string;
  avtar: string;
  covid_description: string;
  diabetes_description: string;
  allergy_description: string;
  past_surgery_description: string;
}

const Hcs_ot_booking_confirmation_form_patient_details_segment =
  (
    {
      ref,
      ...props
    }: OtRequestInfoType & {
      ref?: React.RefObject<unknown>;
    }
  ) => {
    const valueFontSize = "11px";
    const colunFontSize = "12px";

    // console.log("pa1", props.ot_request_number);
    // let otRequestDetails: Props = JSON.parse(props.ot_request_number);
    //console.log("ss", props?.ot_request_number);
    // const [otpatientDetail, setotpatientDetail] = React.useState<
    //   OtRequestInfoType | any
    // >();
    // React.useEffect(() => {
    //   if (props.ot_request_number != null) {
    //     getpatientDetails();
    //   }
    // }, [props.ot_request_number]);
    // const getpatientDetails = async () => {
    //   console.log("call");
    //   let response = await CoreAxios.get(GET_OT_DETAILS_URL, {
    //     params: {
    //       ot_request_number: props?.ot_request_number, //{props.ot_request_numbe?.request_number},
    //     },
    //   });

    //   if (response.status == 200) {
    //     if (response.data.action == "success") {
    //       if (response.data.data != undefined || response.data.data != null) {
    //         let json: OtRequestInfoType = JSON.parse(response.data.data);
    //         setotpatientDetail(json);
    //       }
    //     } else {
    //       toast[response.data.action as "success"](response.data.message);
    //     }
    //   }
    // };
    // console.log("test1", otpatientDetail?.address1);
    // console.log("test2", otpatientDetail);
    return (
      <React.Fragment>
        {/* <LayoutSet1
        title={null}
        sx={{
          paddingTop: '2px', paddingBottom: '0px',
          paddingLeft: { xs: '5px', sm: '10px' }, paddingRight: { xs: '5px', sm: '10px' }
        }}
        subtitle='Patient Details'>

      </LayoutSet1> */}

        <Grid container rowGap={1} padding={"10px"}>
          {/* <Grid
            xs={12}
            sm={12}
            md={2.5}
            display={"flex"}
            alignItems={"center"}
            justifyContent={"center"}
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
              {props.avtar}
            </Avatar>
          </Grid> */}

          <Grid xs={12} sm={12} md={9.5}>
            {/* <Grid xs={12}>
              <Stack direction="row" alignItems="center" gap={0.5}>
                <Tooltip title={"Consultation Name"}>
                  <Typography fontSize={12} marginRight={"10.5px"}>
                    Consult
                  </Typography>
                </Tooltip>

                <FaUserDoctor size={"12px"} />
                <Typography fontSize={colunFontSize} fontWeight={"bold"}>
                  {":"}
                </Typography>
                <Typography fontSize={valueFontSize}>
                  {"Dr. GYANANDRA MOHAPATRA"}
                </Typography>
              </Stack>
            </Grid> */}

            <Grid xs={12}>
              <Stack direction={"row"} spacing={5}>
                <Stack direction="row" alignItems="center" gap={0.5}>
                  <Typography fontSize={11} marginRight={"18.5px"}>
                    BED #
                  </Typography>
                  <HotelIcon sx={{ ...iconSize_13px }} />
                  <Typography fontSize={colunFontSize} fontWeight={"bold"}>
                    {":"}
                  </Typography>
                  <Typography fontSize={valueFontSize}>{"100"}</Typography>
                </Stack>

                <Stack direction="row" alignItems="center" gap={0.5}>
                  <Typography fontSize={11}>Blood Group</Typography>
                  <BloodtypeIcon sx={{ ...iconSize_13px }} />
                  <Typography fontSize={colunFontSize} fontWeight={"bold"}>
                    {":"}
                  </Typography>
                  <Typography fontSize={valueFontSize}>{"O+"}</Typography>
                </Stack>
              </Stack>
            </Grid>

            {/* <Grid xs={12}>
              <Stack direction="row" alignItems="center" gap={0.5}>
                <Typography fontSize={11.5}>Contact #</Typography>
                <MdPhone size={"13px"} />
                <Typography fontSize={colunFontSize} fontWeight={"bold"}>
                  {":"}
                </Typography>
                <Typography fontSize={valueFontSize}>{"9608461591"}</Typography>
              </Stack>
            </Grid> */}

            <Grid xs={12}>
              <Stack direction="row" alignItems="center" gap={0.5}>
                <Typography fontSize={11.5} marginRight={"7px"}>
                  Address
                </Typography>
                <LocationOnIcon sx={{ ...iconSize_13px }} />
                <Typography fontSize={colunFontSize} fontWeight={"bold"}>
                  {":"}
                </Typography>
                <Typography fontSize={valueFontSize}>
                  {props?.address1 +
                    " " +
                    props?.state_name +
                    " " +
                    props?.pin_code}
                </Typography>
              </Stack>
            </Grid>
            <Grid xs={12}>
              <Stack direction="row" alignItems="center" gap={0.5}>
                <Typography fontSize={11.5} marginRight={"20px"}>
                  Email
                </Typography>
                <EmailIcon sx={{ ...iconSize_13px }} />
                <Typography fontSize={colunFontSize} fontWeight={"bold"}>
                  {":"}
                </Typography>
                <Typography fontSize={valueFontSize}>
                  {props?.email_id}
                </Typography>
              </Stack>
            </Grid>

            <Grid xs={12}>
              <Hcs_ot_booking_confirmation_form_patient_history_segment
                past_surgery_description={props?.past_surgery_description}
                allergy_description={props?.allergy_description}
                diabetes_description={props?.diabetes_description}
                covid_description={props?.covid_description}
              ></Hcs_ot_booking_confirmation_form_patient_history_segment>
            </Grid>
          </Grid>
        </Grid>
      </React.Fragment>
    );
  };

export default React.memo(
  Hcs_ot_booking_confirmation_form_patient_details_segment
);

Hcs_ot_booking_confirmation_form_patient_details_segment.displayName =
  "Hcs_ot_booking_confirmation_form_patient_details_segment";
