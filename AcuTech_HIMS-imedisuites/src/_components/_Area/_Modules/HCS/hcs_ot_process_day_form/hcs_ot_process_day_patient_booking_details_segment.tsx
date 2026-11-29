import {
  labelBackDropCSS,
  labelBackDropDangerCSS,
} from "@acutech_appearance/customStyle";
import { Divider, FormLabel, Grid, Stack, Tooltip, Typography } from "@mui/joy";
import { SxProps } from "@mui/joy/styles/types";
import React from "react";
import Hcs_ot_schedule_form_patient_details_segment from "./hcs_ot_process_day_patient_details_segment";
import Hcs_ot_schedule_form_ot_details_segment from "./hcs_ot_process_day_ot_details_segment";
import LayoutSet2 from "../../../../_Layouts/LayoutSet2";
import Hcs_ot_schedule_form_patient_history_segment from "./hcs_ot_process_day_patient_history_segment";

import PhoneIcon from "@mui/icons-material/Phone";
import EventIcon from "@mui/icons-material/Event";
import WcIcon from "@mui/icons-material/Wc";
import TagIcon from "@mui/icons-material/Tag";
import PersonIcon from "@mui/icons-material/Person";
import { People } from "@mui/icons-material";
import { iconSize_13px } from "@acutech_appearance/iconSize";

const Hcs_ot_schedule_form_patient_booking_details_segment = React.forwardRef(
  (props: any, ref) => {
    const column1 = props.columnRules?.columns?.lbl_booking_details;
    const column = props.columnRules?.columns?.lbl_patient_details;
    console.log("dddddd", column1?.column_visibility);

    console.log("cccolumn", props.columnRules?.columns);
    console.log("otRequestDetail", props?.otRequestDetail);
    return (
      <Grid container rowSpacing={1}>
        <Grid xs={12} sm={12} md={12}>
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
            {column1?.column_visibility && (
              <Grid xs={3}>
                <Tooltip
                  title={column1?.column_display_name_1}
                  placement="top-start"
                >
                  <FormLabel>{column1?.column_display_name_1}</FormLabel>
                </Tooltip>
              </Grid>
            )}
            {column1?.column_visibility && (
              <Grid xs={3}>
                <Tooltip
                  title={column1?.column_display_name_2}
                  placement="top-start"
                >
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
                    {props?.otRequestDetail?.data?.bill_category_code}
                  </Typography>
                </Tooltip>
              </Grid>
            )}
            {column1?.column_visibility && (
              <Grid xs={3}>
                <Tooltip
                  title={column1?.column_display_name_3}
                  placement="top-start"
                >
                  <Stack
                    sx={
                      {
                        ...labelBackDropDangerCSS,
                        ...labelBackDropCSS,
                        marginLeft: { xs: "0px", sm: "3px" },
                        fontSize: "10px",
                      } as SxProps
                    }
                    alignItems={"center"}
                    direction={"row"}
                    spacing={0.2}
                  >
                    <TagIcon sx={{ ...iconSize_13px }} />
                    <Typography fontSize={11}>
                      {props?.otRequestDetail?.data?.request_number}
                    </Typography>
                  </Stack>
                </Tooltip>
              </Grid>
            )}
            {column1?.column_visibility && (
              <Grid xs={3}>
                <Tooltip title={column1?.column_tool_tip} placement="top-start">
                  <Stack
                    sx={
                      {
                        ...labelBackDropDangerCSS,
                        ...labelBackDropCSS,
                        marginLeft: { xs: "0px", sm: "3px" },
                        fontSize: "10px",
                      } as SxProps
                    }
                    alignItems={"center"}
                    direction={"row"}
                    spacing={0.2}
                  >
                    <EventIcon sx={{ ...iconSize_13px }} />
                    <Typography fontSize={11}>
                      {props?.otRequestDetail?.data?.booking_date}
                    </Typography>
                  </Stack>
                </Tooltip>
              </Grid>
            )}
          </Grid>
        </Grid>

        <Grid xs={12} sm={12} md={12} lg={12}>
          {column?.column_visibility && (
            <Grid
              container
              columnGap={2}
              rowGap={0.2}
              paddingTop={"3px"}
              sx={{
                paddingTop: "2px",
                paddingBottom: "0px",
                paddingLeft: { xs: "5px", sm: "10px" },
                paddingRight: { xs: "5px", sm: "10px" },
              }}
            >
              <Grid xs={3}>
                <Tooltip
                  title={column?.column_display_name_1}
                  placement="top-start"
                >
                  <FormLabel>{column?.column_display_name_1}</FormLabel>
                </Tooltip>
              </Grid>

              <Grid
                xs={12}
                sm={12}
                md={2}
                marginLeft={{ lg: "10px" }}
                display={"contents"}
              >
                <Tooltip title={column?.column_tool_tip} placement="top-start">
                  <Stack
                    marginLeft={"2px"}
                    alignItems={"center"}
                    direction={"row"}
                    spacing={0.2}
                  >
                    <TagIcon sx={{ ...iconSize_13px }} />
                    <FormLabel>
                      {props?.otRequestDetail?.data?.admission_number}
                    </FormLabel>
                  </Stack>
                </Tooltip>
              </Grid>

              <Grid xs={12} sm={4} md={4}>
                <Tooltip
                  title={column?.column_display_name_2}
                  placement="top-start"
                >
                  <Stack alignItems={"center"} direction={"row"} spacing={0.2}>
                    <PersonIcon sx={{ ...iconSize_13px }} />
                    <FormLabel>
                      {props?.otRequestDetail?.data?.full_name_salutation}
                    </FormLabel>
                  </Stack>
                </Tooltip>
              </Grid>

              <Grid xs={5} sm={2} md={4}>
                <Stack direction="row" gap={0.8}>
                  <Tooltip
                    title={column?.column_display_name_3}
                    placement="top-start"
                  >
                    <Stack alignItems={"center"} direction="row" spacing={0.2}>
                      <EventIcon sx={{ ...iconSize_13px }} />
                      <Typography fontSize={12} fontWeight={"bold"}>
                        {props?.otRequestDetail?.data?.age}
                      </Typography>
                    </Stack>
                  </Tooltip>

                  <Tooltip title="Gender" placement="top-start">
                    <Stack alignItems={"center"} direction="row" spacing={0.3}>
                      <WcIcon sx={{ ...iconSize_13px }} />
                      <Typography fontSize={12} fontWeight={"bold"}>
                        {props?.otRequestDetail?.data?.gender_code}
                      </Typography>
                    </Stack>
                  </Tooltip>
                </Stack>
              </Grid>

              <Grid xs={5} sm={6} md={2}>
                <Tooltip title="Mobile #" placement="top-start">
                  <Stack alignItems={"center"} direction={"row"} spacing={0.2}>
                    <PhoneIcon sx={{ ...iconSize_13px }} />
                    <FormLabel>
                      {props?.otRequestDetail?.data?.cell_number}
                    </FormLabel>
                  </Stack>
                </Tooltip>
              </Grid>

              <Grid xs={12} marginTop={"3px"}>
                <Divider></Divider>
              </Grid>
            </Grid>
          )}
        </Grid>

        {/* <Grid xs={12} sm={12} md={12} >
                <LayoutSet2 expanded={false} showDivider={false}
                    sx={{ height: 'unset', paddingBottom: '5px' }}

                    title={

                        <Grid container>

                            <Grid xs={12} sm={6} md={8}>

                                <Stack direction="row" alignItems="center" gap={0.5}>

                                    <Tooltip title={"Deparment / Doctor Name"}>
                                        <Typography fontSize={12} marginRight={'10.5px'} >Consultation</Typography>
                                    </Tooltip>

                                    <People sx={{ ...iconSize_13px }} />
                                    <Typography fontSize={12} fontWeight={'bold'}>{':'}</Typography>
                                    <Typography fontSize={12}>{props?.otRequestDetail?.data?.procedure_department_name + ' / '+ props?.otRequestDetail?.data?.doctor_name}</Typography>

                                </Stack>

                            </Grid>


                            <Grid xs={12} sm={6} md={4} display={'flex'}>
                                < Stack direction={'row'} >

                                    <Tooltip title='Requested Date :' placement="top-start" >
                                        <Stack direction={'row'} alignItems={'center'} spacing={0.5}>
                                            <EventIcon sx={{ ...iconSize_13px }} />
                                            <Typography fontSize={12} marginRight={'10.5px'} >Requested Date</Typography>
                                            <Typography fontWeight={'bold'} fontSize={12} >:</Typography>
                                            <Typography marginLeft={'3px'} fontSize={12}>{props?.otRequestDetail?.data?.requested_date}</Typography>
                                        </Stack>
                                    </Tooltip>
                                </Stack>

                            </Grid>

                        </Grid>

                    }

                >

                    <Grid container rowSpacing={1} columnSpacing={1}>
                        <Grid xs={12} sm={12} md={12} >
                            <Hcs_ot_schedule_form_patient_details_segment
                            otRequestDetails={props?.otRequestDetail}
                            // ot_request_id={props.otRequestDetail.ot_request_id}
                            // ot_request_number={props.otRequestDetail.request_number}
                            ></Hcs_ot_schedule_form_patient_details_segment>
                        </Grid>

                        <Grid xs={12} sm={12} md={12}>
                            <Hcs_ot_schedule_form_ot_details_segment
                             otRequestDetails={props?.otRequestDetail}
                                isScheduleDateVisible={false}
                                isRequestNumberInputVisible={false}
                            // ot_request_id={props.otRequestDetail.ot_request_id}
                            // ot_request_number={props.otRequestDetailrequest_number}
                            ></Hcs_ot_schedule_form_ot_details_segment>
                        </Grid>

                        <Grid xs={12}>
                            <Hcs_ot_schedule_form_patient_history_segment   otRequestDetails={props?.otRequestDetail}></Hcs_ot_schedule_form_patient_history_segment>
                        </Grid>

                    </Grid>

                </LayoutSet2>
            </Grid> */}
      </Grid>
    );
  }
);

export default React.memo(Hcs_ot_schedule_form_patient_booking_details_segment);
Hcs_ot_schedule_form_patient_booking_details_segment.displayName =
  "Hcs_ot_schedule_form_patient_booking_details_segment";
