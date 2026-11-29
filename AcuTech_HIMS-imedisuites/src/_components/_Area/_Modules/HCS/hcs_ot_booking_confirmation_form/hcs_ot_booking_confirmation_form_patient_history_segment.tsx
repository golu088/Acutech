"use client";

import React from "react";
import { Divider, Grid, Stack, Tooltip, Typography } from "@mui/joy";

type scheduleOtDeatilsType = {
  covid_description: string;
  diabetes_description: string;
  allergy_description: string;
  past_surgery_description: string;
  HIV_serum?: boolean;
  hiv_description?:string;
  hypertension_description?:string;
  swt_hypertension?:boolean
  swt_viral_markers?:boolean
  txt_viral_markers?:string

};
const Hcs_ot_booking_confirmation_form_patient_history_segment = React.forwardRef(
  (props: scheduleOtDeatilsType, ref) => {
    const valueFontSize = "11px";
    const colunFontSize = "12px";
    console.log("list", props);
    // const [otpatientDetail, setotpatientDetail] = React.useState<
    //   OtRequestInfoType | any
    // >();
    //let json: OtRequestInfoType = JSON.parse(props);
    // otRequestDetails: OtRequestInfoType = JSON.parse({props});
    // React.useEffect(() => {
    //   //if (props.otRequestDetails != null) {
    //   getpatientDetails();
    //   //}
    // });
    // const getpatientDetails = async () => {
    //   console.log("call");
    //   let response = await CoreAxios.get(GET_OT_LIST_URL, {
    //     params: {
    //       ot_request_number: "", //props.ot_request_number?.request_number,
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

    return (
      <React.Fragment>
        {/* <LayoutSet1 title={null} sx={{
                paddingTop: '2px', paddingBottom: '0px',
                paddingLeft: { xs: '5px', sm: '10px' }, paddingRight: { xs: '5px', sm: '10px' }
            }} subtitle={null}>
               

            
            </LayoutSet1> */}

        <Grid container rowGap={0.5} sx={{}}>
          {/* <Grid xs={12}>
            <Divider></Divider>
          </Grid> */}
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
            {"Patient History"}
          </Typography>

          <Stack direction={"row"}>
            <Tooltip arrow title="Past Surgery" placement="top-start">
              <Stack
                direction={"row"}
                spacing={1}
                sx={{ alignSelf: "flex-start" }}
              >
                <Typography
                  sx={{
                    fontSize: "11px",
                    fontWeight: "bold",
                    minWidth: "80px",
                    color: "black",
                  }}
                  level="body-xs"
                  // startDecorator={<EmailIcon sx={{
                  //     ...iconSize_13px
                  // }} />}
                >
                  {"Past Surgery"}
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
                >{`${props?.past_surgery_description ?? "NO"}`}</Typography>
              </Stack>
            </Tooltip>
          </Stack>
          <Stack direction={"row"}>
            <Tooltip arrow title="Allergy" placement="top-start">
              <Stack
                direction={"row"}
                spacing={1}
                sx={{ alignSelf: "flex-start" }}
              >
                <Typography
                  sx={{
                    fontSize: "11px",
                    fontWeight: "bold",
                    minWidth: "80px",
                    color: "black",
                  }}
                  level="body-xs"
                  // startDecorator={<EmailIcon sx={{
                  //     ...iconSize_13px
                  // }} />}
                >
                  {"Allergy"}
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
                >{`${props?.allergy_description ?? "NO"}`}</Typography>
              </Stack>
            </Tooltip>
          </Stack>
          <Stack direction={"row"}>
            <Tooltip arrow title="Diabetes" placement="top-start">
              <Stack
                direction={"row"}
                spacing={1}
                sx={{ alignSelf: "flex-start" }}
              >
                <Typography
                  sx={{
                    fontSize: "11px",
                    fontWeight: "bold",
                    minWidth: "80px",
                    color: "black",
                  }}
                  level="body-xs"
                  // startDecorator={<EmailIcon sx={{
                  //     ...iconSize_13px
                  // }} />}
                >
                  {"Diabetes"}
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
                >{`${props?.diabetes_description ?? "NO"}`}</Typography>
              </Stack>
            </Tooltip>
          </Stack>
          <Stack direction={"row"}>
            <Tooltip arrow title={`Covid : ${props?.covid_description}`} placement="top-start">
              <Stack
                direction={"row"}
                spacing={1}
                sx={{ alignSelf: "flex-start" }}
              >
                <Typography
                  sx={{
                    fontSize: "11px",
                    fontWeight: "bold",
                    minWidth: "80px",
                    color: "black",
                  }}
                  level="body-xs"
                  // startDecorator={<EmailIcon sx={{
                  //     ...iconSize_13px
                  // }} />}
                >
                  {"Covid"}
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
                >{`${props?.covid_description ?? "NO"}`}</Typography>
              </Stack>
            </Tooltip>
          </Stack>
          <Stack direction={"row"}>
            <Tooltip arrow title="HIV" placement="top-start">
              <Stack
                direction={"row"}
                spacing={1}
                sx={{ alignSelf: "flex-start" }}
              >
                <Typography
                  sx={{
                    fontSize: "11px",
                    fontWeight: "bold",
                    minWidth: "80px",
                    color: "black",
                  }}
                  level="body-xs"
                >
                  {"HIV"}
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
                <Tooltip title={""}>
                <Typography
                  sx={{
                    fontSize: "11px",
                    fontWeight: "bold",
                    color: props?.HIV_serum === true ? "red" : "black",
                    alignSelf: "flex-start",
                  }}
                  level="body-xs"
                >
                  {props?.hiv_description ?? "NO"}
                </Typography>
                </Tooltip>
              </Stack>
            </Tooltip>
          </Stack>

          <Stack direction={"row"}>
            <Tooltip arrow title={`Hypertension :${props?.hypertension_description}`} placement="top-start">
              <Stack
                direction={"row"}
                spacing={1}
                sx={{ alignSelf: "flex-start" }}
              >
                <Typography
                  sx={{
                    fontSize: "11px",
                    fontWeight: "bold",
                    minWidth: "80px",
                    color: "black",
                  }}
                  level="body-xs"
                >
                  {"Hypertension"}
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
                <Tooltip title={""}>
                <Typography
                  sx={{
                    fontSize: "11px",
                    fontWeight: "bold",
                   // color: props?.HIV_serum === true ? "red" : "black",
                   color: "black",
                    alignSelf: "flex-start",
                  }}
                  level="body-xs"
                >
                  {props?.hypertension_description ??  "NO"}
                </Typography>
                </Tooltip>
              </Stack>
            </Tooltip>
          </Stack>

            <Stack direction={"row"}>
            <Tooltip arrow title={`Viral Markers :${props?.txt_viral_markers ?? 'NO'}`} placement="top-start">
              <Stack
                direction={"row"}
                spacing={1}
                sx={{ alignSelf: "flex-start" }}
              >
                <Typography
                  sx={{
                    fontSize: "11px",
                    fontWeight: "bold",
                    minWidth: "80px",
                    color: "black",
                  }}
                  level="body-xs"
                >
                  {"Viral"}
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
                <Tooltip title={""}>
                <Typography
                  sx={{
                    fontSize: "11px",
                    fontWeight: "bold",
                   // color: props?.HIV_serum === true ? "red" : "black",
                   color: "black",
                    alignSelf: "flex-start",
                  }}
                  level="body-xs"
                >
                  {props?.txt_viral_markers ?? "NO"}
                </Typography>
                </Tooltip>
              </Stack>
            </Tooltip>
          </Stack>
        </Grid>
      </React.Fragment>
    );
  }
);

export default React.memo(
  Hcs_ot_booking_confirmation_form_patient_history_segment
);

Hcs_ot_booking_confirmation_form_patient_history_segment.displayName =
  "Hcs_ot_booking_confirmation_form_patient_history_segment";
