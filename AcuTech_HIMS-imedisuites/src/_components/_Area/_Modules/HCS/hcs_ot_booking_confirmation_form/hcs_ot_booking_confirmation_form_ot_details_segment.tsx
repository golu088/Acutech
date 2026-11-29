"use client";
import { Grid, Stack, Typography } from "@mui/joy";
import React from "react";
import Tooltip from "@mui/joy/Tooltip";
import "react-calendar-timeline/lib/Timeline.css";
import PersonIcon from '@mui/icons-material/Person';
import WatchLaterIcon from '@mui/icons-material/WatchLater'; import DatePickerRF from "@acutech_lib/DatePickerRF";
import TimePickerRF from "@acutech_lib/TimePickerRF";
import { FormProvider, useForm } from "react-hook-form";
import { iconSize_15px } from "@acutech_appearance/iconSize";
import PersonAddAlt1Icon from '@mui/icons-material/PersonAddAlt1';
import Phone from "@mui/icons-material/Phone";
import { Email, MobileFriendly, MobileFriendlySharp } from "@mui/icons-material";
//import { LiaHospitalAltSolid } from "react-icons/lia";
// import { TbFileInvoice } from "react-icons/tb";
// import {
//   labelBackDropCSS,
//   labelBackDropDangerCSS,
// } from "@acutech_appearance/customStyle";
// import { SxProps } from "@mui/joy/styles/types";
// import InputRF from "@acutech_lib/InputRF";
// import { AxiosCore } from "@acutech_WEP/Base/baseEndPoints";
// import { GET_OT_DETAILS_URL } from "../../../../../_app_config/acutech_system_config";
// import { toast } from "sonner";

interface Props {
  isScheduleDateVisible: boolean;
  isRequestNumberInputVisible: boolean;
  requested_email_id: string;
  requested_contact_number: string;
  department_name: string;
  requested_by: string;

  refer_by_type?: string;
  doctor_name?: string;
  relation?: string;
}


type scheduleOtDeatilsType = {
  dt_schedule_start_date: Date | null;
  dt_schedule_end_date: Date | null;
  dt_schedule_time: Date | null;
  txt_request_number: string;
};

const Hcs_ot_booking_confirmation_form_ot_details_segment = (
  {
    ref,
    ...props
  }: Props & {
    ref: React.RefObject<unknown>;
  }
) => {
  // let json: OtRequestInfoType = JSON.parse(props.ot_request_number);
  // setOtRequestInfo(json);
  // console.log("ot", props.ot_request_number?.doctor_name);
  // l;

  const initValues: scheduleOtDeatilsType = {
    dt_schedule_start_date: null,
    dt_schedule_end_date: null,
    dt_schedule_time: null,
    txt_request_number: "",
  };

  const formMethods = useForm({
    defaultValues: initValues,
  });

  const {
    getValues,
    reset,
    handleSubmit,
    getFieldState,
    watch,
    register,
    setValue,
    formState: { isValid: fromIsValid },
  } = formMethods;

  React.useImperativeHandle(ref, () => {
    bindData: async () => { };

    getData: async () => { };

    crearAll: async () => { };
  });

  // React.useEffect(() => {
  //   if (!props.isRequestNumberInputVisible) {
  //     getOtDetails();
  //   }
  // }, []);

  // const bookingDateIconLabelStyle = {
  //   alignItems: "center",
  //   direction: "row",
  //   width: "25px",
  //   spacing: 0.5,
  // };

  const valueFontSize = "11px";
  const colunFontSize = "12px";

  // const [otRequestDetail, setotRequestDetail] = React.useState<
  //   OtRequestInfoType | any
  // >();

  // React.useEffect(() => {
  //   //if (props.otRequestDetails != null) {
  //   getOtDetails();
  //   //}
  // });

  // const getOtDetails = async () => {
  //   console.log("call");
  //   let response = await AxiosCore.get(GET_OT_DETAILS_URL, {
  //     params: {
  //       ot_request_number: props?.ot_request_number,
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

  return (
    <React.Fragment>
      <FormProvider {...formMethods}>
        <Grid container rowGap={0.5} padding={"10px"}>
          {/* {props.isRequestNumberInputVisible ? ( */}
          {/* <Grid xs={12} sm={6}>
            <Stack direction={"row"} marginBottom={"5px"}>
              <InputRF
                name="txt_request_number"
                placeholder="Enter Request Number"
              ></InputRF>
              <IconButton
                variant="outlined"
                onClick={() => {
                  if (getValues().txt_request_number == "") {
                    toast.info("Enter Request Number");
                  } else {
                    getOtDetails();
                  }
                }}
                sx={{
                  minHeight: "1.3rem",
                  width: "20px",
                  marginLeft: "5px",
                }}
                size="sm"
              >
                <MdSearch size={"16px"} />
              </IconButton>
            </Stack>
          </Grid> */}
          {/* ) : (
            <React.Fragment></React.Fragment> */}
          {/* )} */}

      

          <Grid sm={12} md={4} spacing={0.5}>
            <Stack direction={"row"}>
              <Tooltip title="Refer By / Refer Type" placement="top-start">
                <Stack
                  alignItems={"center"}
                  direction={"row"}
                  width={"25px"}
                  spacing={0.5}
                >
                  <PersonIcon sx={{ ...iconSize_15px }} />
                  <Typography fontWeight={"bold"} fontSize={colunFontSize}>
                    :
                  </Typography>
                </Stack>
              </Tooltip>

              {/* <Typography marginLeft={'3px'} fontSize={13}>{otRequestInfo?.refer_by_type ? otRequestInfo?.refer_by_type.toUpperCase() : ''}{otRequestInfo?.refer_type_code ? '/' + otRequestInfo?.refer_type_code.toUpperCase() : ''}</Typography> */}
              <Typography marginLeft={"3px"} fontSize={valueFontSize}>
                {
                  props?.refer_by_type
                  // ? "/" + props?.refer_type_code.toUpperCase()
                  // : ""
                }
              </Typography>
            </Stack>
          </Grid>

          <Grid sm={12} md={8}>
            <Stack direction={"row"}>
              <Tooltip title="Doctor Name / Department" placement="top-start">
                <Stack direction={"row"} width={"25px"} spacing={0.5}>
                  <PersonIcon sx={{ ...iconSize_15px }} />
                  <Typography fontWeight={"bold"} fontSize={colunFontSize}>
                    :
                  </Typography>
                </Stack>
              </Tooltip>

              <Typography marginLeft={"3px"} fontSize={valueFontSize}>
                {props?.doctor_name + "/" + props?.department_name}
              </Typography>
            </Stack>

            {/* {
      otRequestInfo?.refer_by_type == 'inhouse' ?
          <Stack direction={'row'}>

              <Tooltip title="Doctor Name / Department" placement="top-start">
                  <Stack direction={'row'} width={"25px"} spacing={0.5}>
                      <FaUserDoctor size={'14px'} />
                      <Typography fontWeight={'bold'} fontSize={colunFontSize} >:</Typography>
                  </Stack>

              </Tooltip>

              { <Typography marginLeft={'3px'} fontSize={valueFontSize}>{otRequestInfo?.department_name}/{otRequestInfo?.doctor_name}
              </Typography> }


          </Stack>
          : <React.Fragment></React.Fragment>
  } */}

            {/* {
      otRequestInfo?.refer_by_type == 'outside' && otRequestInfo?.refer_type_code != 'referTypeOthers' ?

          <Stack direction={'row'}>
              <Tooltip title="Refer Name / Location" placement="top-start">
                  <Stack direction={'row'} width={"25px"} spacing={0.5}>
                      <RiUserLocationFill />
                      <Typography fontWeight={'bold'} fontSize={colunFontSizecolunFontSize} >:</Typography>
                  </Stack>
              </Tooltip>

              <Typography marginLeft={'3px'} fontSize={valueFontSize}>{'Refer Name / Location '}</Typography>

          </Stack>

          : <React.Fragment></React.Fragment>
  }

  {
      otRequestInfo?.refer_by_type == 'outside' &&
          otRequestInfo?.refer_type_code == 'referTypeOthers' ?
          <Stack direction={'row'}>
              <Tooltip title="Refer Details" placement="top-start">
                  <Stack direction={'row'} width={"25px"} spacing={0.5}>
                      <RiFileUnknowFill />
                      <Typography fontWeight={'bold'} fontSize={colunFontSize} >:</Typography>
                  </Stack>
              </Tooltip>

              <Typography marginLeft={'3px'} fontSize={valueFontSize}>{'Refer Details......'}</Typography>

          </Stack>
          : <React.Fragment></React.Fragment>
  } */}
          </Grid>

          {/* <Grid sm={12} md={4} spacing={0.5}>
            <Stack direction={"row"}>
              <Tooltip title="Requsted Date" placement="top-start">
                <Stack
                  alignItems={"center"}
                  direction={"row"}
                  width={"25px"}
                  spacing={0.5}
                >
                  <MdEvent size={"15px"} />
                  <Typography fontWeight={"bold"} fontSize={colunFontSize}>
                    :
                  </Typography>
                </Stack>
              </Tooltip>
              <Typography marginLeft={"3px"} fontSize={valueFontSize}>
                {"20/12/2023"}
              </Typography>
            </Stack>
          </Grid> */}

          {/* <Grid sm={12} md={4.5}>
            <Stack marginLeft={{ xs: "15px", sm: "0px" }} direction={"row"}>
              <Tooltip title="Booking Date & Time" placement="top-start">
                <Stack
                  alignItems={"center"}
                  direction={"row"}
                  width={"25px"}
                  spacing={0.5}
                >
                  <MdEvent size={"15px"} />
                  <Typography fontWeight={"bold"} fontSize={colunFontSize}>
                    :
                  </Typography>
                </Stack>
              </Tooltip>
              <Typography marginLeft={"3px"} fontSize={valueFontSize}>
                {"22/12/2023 02:20 PM"}
              </Typography>
            </Stack>
          </Grid> */}

          <Grid xs={12} md={3.5} spacing={0.5}>
            <Stack direction={"row"}>
              <Tooltip title="Tentative Hour" placement="top-start">
                <Stack
                  alignItems={"center"}
                  direction={"row"}
                  width={"25px"}
                  spacing={0.5}
                >
                  <WatchLaterIcon sx={{ ...iconSize_15px }} />
                  <Typography fontWeight={"bold"} fontSize={colunFontSize}>
                    :
                  </Typography>
                </Stack>
              </Tooltip>

              <Typography marginLeft={"3px"} fontSize={valueFontSize}>
                {"1.5 Hours"}
              </Typography>
            </Stack>
          </Grid>

          <Grid xs={12} md={8.5} spacing={0.2}>
            <Stack direction={"row"}>
              <Tooltip title="Requsted Person Name" placement="top-start">
                <Stack
                  alignItems={"center"}
                  direction={"row"}
                  width={"25px"}
                  spacing={0.5}
                >
                    <PersonAddAlt1Icon sx={{ ...iconSize_15px }} />

                  <Typography fontWeight={"bold"} fontSize={colunFontSize}>
                    :
                  </Typography>
                </Stack>
              </Tooltip>

              <Typography marginLeft={"3px"} fontSize={valueFontSize}>
                {props?.requested_by}
              </Typography>
            </Stack>
          </Grid>

          <Grid xs={12} md={3.5} spacing={0.5}>
            <Stack direction={"row"}>
              <Tooltip title="Relation With Patient" placement="top-start">
                <Stack
                  alignItems={"center"}
                  direction={"row"}
                  width={"25px"}
                  spacing={0.5}
                >
                  <PersonAddAlt1Icon sx={{ ...iconSize_15px }} />

                  <Typography fontWeight={"bold"} fontSize={colunFontSize}>
                    :
                  </Typography>
                </Stack>
              </Tooltip>

              <Typography marginLeft={"3px"} fontSize={valueFontSize}>
                {props?.relation}
              </Typography>
            </Stack>
          </Grid>

          <Grid xs={12} md={4} spacing={0.2}>
            <Stack direction={"row"}>
              <Tooltip title="Requsted Cell #" placement="top-start">
                <Stack
                  alignItems={"center"}
                  direction={"row"}
                  width={"25px"}
                  spacing={0.5}
                >
                  <MobileFriendlySharp sx={{ ...iconSize_15px }} />
                  <Typography fontWeight={"bold"} fontSize={colunFontSize}>
                    :
                  </Typography>
                </Stack>
              </Tooltip>

              <Typography marginLeft={"3px"} fontSize={valueFontSize}>
                {props?.requested_contact_number}
              </Typography>
            </Stack>
          </Grid>

          <Grid xs={12} md={8} spacing={0.5}>
            <Stack direction={"row"}>
              <Tooltip title="Requsted Email" placement="top-start">
                <Stack
                  alignItems={"center"}
                  direction={"row"}
                  width={"25px"}
                  spacing={0.5}
                >
                  <Email sx={{ ...iconSize_15px }} />
                  <Typography fontWeight={"bold"} fontSize={colunFontSize}>
                    :
                  </Typography>
                </Stack>
              </Tooltip>

              <Typography marginLeft={"3px"} fontSize={valueFontSize}>
                {props?.requested_email_id}
              </Typography>
            </Stack>
          </Grid>

          {/* <Grid xs={12} md={12} spacing={0.5}>
            <Stack direction={"row"}>
              <Tooltip title="Procedure Name" placement="top-start">
                <Stack
                  alignItems={"center"}
                  direction={"row"}
                  width={"25px"}
                  spacing={0.5}
                >
                
                  <Typography fontWeight={"bold"} fontSize={colunFontSize}>
                    :
                  </Typography>
                </Stack>
              </Tooltip>

              <Typography marginLeft={"3px"} fontSize={valueFontSize}>
                {"Procedure Name"}
              </Typography>
            </Stack>
          </Grid> */}

          {/* <Grid xs={12} md={12} spacing={0.5}>
            <Stack direction={"row"}>
              <Tooltip
                title="Operation Performing Method"
                placement="top-start"
              >
                <Stack
                  alignItems={"center"}
                  direction={"row"}
                  width={"25px"}
                  spacing={0.5}
                >
                

                  <Typography fontWeight={"bold"} fontSize={colunFontSize}>
                    :
                  </Typography>
                </Stack>
              </Tooltip>

              <Typography marginLeft={"3px"} fontSize={valueFontSize}>
                {"[Operation Performing Method]"}
              </Typography>
            </Stack>
          </Grid> */}

          {props.isScheduleDateVisible ? (
            <Grid xs={12} md={12} spacing={0.5}>
              <Stack direction={"row"} spacing={0.2}>
                <Tooltip
                  title="Schedule Start/ End Date & Time"
                  placement="top-start"
                >
                  <Stack
                    alignItems={"center"}
                    direction={"row"}
                    width={"25px"}
                    spacing={0.5}
                  >
                    {/* <MdOutlineEventRepeat size={"23px"} /> */}
                    <Typography fontWeight={"bold"} fontSize={colunFontSize}>
                      :
                    </Typography>
                  </Stack>
                </Tooltip>

                <Grid xs={12} md={12} rowGap={0.5}>
                  <Stack direction={"row"} columnGap={0.5}>
                    <DatePickerRF
                      formControlSx={{ width: { xs: "100px", sm: "125px" } }}
                      name="dt_schedule_start_date"
                    ></DatePickerRF>

                    <DatePickerRF
                      formControlSx={{ width: { xs: "100px", sm: "125px" } }}
                      name="dt_schedule_end_date"
                    ></DatePickerRF>

                    <TimePickerRF
                      sx={{ width: { xs: "115px", sm: "100%" } }}
                      name="dt_schedule_time"
                      label=""
                    ></TimePickerRF>
                  </Stack>
                </Grid>
              </Stack>
            </Grid>
          ) : (
            <React.Fragment></React.Fragment>
          )}
        </Grid>
      </FormProvider>
    </React.Fragment>
  );
};

export default React.memo(Hcs_ot_booking_confirmation_form_ot_details_segment);

Hcs_ot_booking_confirmation_form_ot_details_segment.displayName =
  "Hcs_ot_approved_form_ot_details_segment";
