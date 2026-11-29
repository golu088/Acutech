"use client";

import React from "react";
import "react-calendar-timeline/lib/Timeline.css";
import { FormProvider, useForm } from "react-hook-form";
import DatePickerRF from "@acutech_lib/DatePickerRF";
import TimePickerRF from "@acutech_lib/TimePickerRF";
import VitalListEditBox from "@acutech_modules/FDS/vital_list_edit_box";
import InputRF from "@acutech_lib/InputRF";
import TextAreaRF from "@acutech_lib/TextAreaRF";
import { toast } from "react-toastify";
import {
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  Grid,
  Typography,
} from "@mui/joy";
import { format, getDate, set } from "date-fns";
import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import {
  arrow,
  autoUpdate,
  flip,
  FloatingArrow,
  FloatingFocusManager,
  offset,
  OpenChangeReason,
  shift,
  useClick,
  useDismiss,
  useFloating,
  useInteractions,
  useRole,
} from "@floating-ui/react";
import DoneIcon from "@mui/icons-material/Done";
import { iconSize_15px } from "@acutech_appearance/iconSize";
import { UpdateOtStatusEP } from "@acutech_WEP_FORMS/HCS/hcs_ot_process_dayWEB/hcs_ot_process_dayWEB";
import LayoutSet2 from "../../../../_Layouts/LayoutSet2";
import Hcs_ot_process_day_post_ot_notes_segment from "./hcs_ot_process_day_post_ot_notes_segment";
type postOtType = {
  dt_ot_end_date: Date | null;
  dt_ot_end_time: Date | null;
  post_patient_condition: string | null;
};
type Inotes = {
  getData(): JSON;
  crearAll(): boolean;
};

const Hcs_ot_process_day_post_ot_segment = React.forwardRef(
  (props: any, ref) => {
    const initValue: postOtType = {
      dt_ot_end_date: null,
      dt_ot_end_time: null,
      post_patient_condition: "",
    };
      const noteRef = React.useRef<Inotes>(null);

    const formMethods = useForm({
      mode: "onBlur",
      defaultValues: initValue,
    });
    React.useEffect(() => {
      let vGetValue = getValues();
      reset({
        ...vGetValue,
        dt_ot_end_date: props?.ot_end_date
          ? new Date(props?.ot_end_date)
          : new Date(),
        post_patient_condition: props?.post_ot_patient_condition ?? "",
        //date_time_booking_time: new Date(Date.parse(`1970-01-01 ${props?.checkin_date_time}`)),
        dt_ot_end_time: props?.ot_end_time
          ? new Date(Date.parse(`1970-01-01 ${props?.ot_end_time}`))
          : new Date(),
      });
      if (props?.ot_status === "COMPLETED") {
        setsegmentPropertiese((prev) => ({ ...prev, isdisable: true }));
      }
    }, [
      props?.ot_end_time,
      props?.ot_end_date,
      props?.post_patient_condition,
      props?.ot_status,
    ]);
    const { getValues, reset, handleSubmit, watch, setValue } = formMethods;
    React.useImperativeHandle(
      ref,
      () => ({
        getData: async () => {
          var param = null;
          const ex_date = getValues();
           var notesDetails: any = await noteRef.current?.getData();

          await handleSubmit(
            (param1: any) => {
              param = {
                ...param1,
                ...{
                  // values,
                  notesDetails_post:notesDetails?.notes,
                  dt_ot_end_time: ex_date?.dt_ot_end_time
                    ? ex_date?.dt_ot_end_time?.toLocaleTimeString()
                    : ex_date?.dt_ot_end_time,
                  dt_ot_end_date: format(
                    getValues("dt_ot_end_date") as Date,
                    "yyyy/MM/dd 00:00:00.000"
                  ),
                },
              };
            },
            (param: any) => {
              toast.error(param);
              console.log("param", param);
            }
          )();
          //  }

          return param;
        },
      }),
      [handleSubmit]
    );
    const [segmentProperties, setsegmentPropertiese] = React.useState({
      isPopper: false,
      isloading: false,
      isdisable: false,
    });

    const column = props.columnRules?.columns;
    const arrowRef = React.useRef(null);
    const { refs, floatingStyles, context, middlewareData } = useFloating({
      open: segmentProperties.isPopper,
      //onOpenChange: handleOnOpenChage,
      middleware: [
        offset(2),
        flip({ fallbackAxisSideDirection: "start", crossAxis: true }),
        shift(),
        arrow({
          element: arrowRef,
        }),
      ],
      whileElementsMounted: autoUpdate,
    });
    const ARROW_WIDTH = 15;
    const ARROW_HEIGHT = 10;
    const arrowX = middlewareData.arrow?.x ?? 0;
    const arrowY = middlewareData.arrow?.y ?? 0;
    const transformX = arrowX + ARROW_WIDTH / 2;
    const transformY = arrowY + ARROW_HEIGHT;
    const org_popover_click = useClick(context);
    const org_popover_dismiss = useDismiss(context);
    const org_popover_role = useRole(context);
    const arrowEls = document.querySelectorAll("#floating-offset .arrow");
    const PLACEMENTS = ["top", "bottom", "left", "right"] as const;
    const { getReferenceProps, getFloatingProps } = useInteractions([
      org_popover_click,
      org_popover_dismiss,
      org_popover_role,

      //PLACEMENTS
    ]);
    const handleonpoperClose = () => {
      debugger;

      setsegmentPropertiese((prev) => ({ ...prev, isPopper: false }));
    };
    const handleUpdateOtStatus = async () => {
      const Vdata = getValues();
      setsegmentPropertiese((prev) => ({ ...prev, isPopper: false }));
      debugger;

      const vjson_ot_update_process_day = {
        ...Vdata,
        dt_ot_end_time: Vdata?.dt_ot_end_time
          ? Vdata?.dt_ot_end_time?.toLocaleTimeString()
          : Vdata?.dt_ot_end_time,
        ot_use_id: props?.ot_use_id,
      };
      const Update = {
        flag_for: "COMPLETE",
        json_ot_update_process_day: JSON.stringify([
          vjson_ot_update_process_day,
        ]),
        status: true,
        user_id: 1,
        session_id: "1",
        language_id: 0,
        location_id: 0,
        installation_id: 0,
        org_id: 5,
      };

      try {
        setsegmentPropertiese((prev) => ({ ...prev, isloading: true }));

        await UpdateOtStatusEP(Update).then(async (res) => {
          if (res.action == "success") {
            let action = res.action;

            setsegmentPropertiese((prev) => ({
              ...prev,
              isloading: false,
              isdisable: true,
            }));
            toast[action as "success"](res?.title);
            props?.handleOnProcessDayDetailsref &&
              props?.handleOnProcessDayDetailsref();
          } else {
            toast.error(
              //"Somethig went wrong. Please try Again.111",
              res.data.message
            );
          }

          setsegmentPropertiese((prev) => ({ ...prev, isloading: false }));
        });
      } catch (error) {
        setsegmentPropertiese((prev) => ({ ...prev, isloading: false }));
        //setSegmentProperty({ ...segmentProperties, isSaving: false });
        toast.error("Somethig went wrong. Please try Again");
      }
    };

    return (
      <FormProvider {...formMethods}>
        <React.Fragment>
          <Grid
            container
            sx={containerSpacing2CSS}
            padding={"5px"}
            bgcolor={"inherit"}
          >
            {column?.dt_end_date?.column_visibility && (
              <Grid xs={12} sm={12} display="flex" justifyContent="flex-end">
                <Button
                  onClick={() =>
                    setsegmentPropertiese({
                      ...segmentProperties,
                      isPopper: true,
                    })
                  }
                  size="sm"
                  //loading={Boolean(sectionProperty.isconform)}
                  startDecorator={<DoneIcon />}
                  disabled={segmentProperties?.isdisable}
                >
                  {"OT Complete"}
                </Button>
                {segmentProperties.isPopper && (
                  <FloatingFocusManager context={context} modal={false}>
                    <Box
                      ref={refs.setFloating}
                      sx={{
                        display: "flex",
                        justifyContent: "center",
                        position: "absolute",
                        top: "70px",
                        alignItems: "center",
                      }}
                      {...getFloatingProps()}
                    >
                      <Card
                        variant="soft"
                        color="primary"
                        // invertedColors
                        sx={{
                          zIndex: 1,
                          display: "flex",
                          justifyContent: "center",
                        }}
                      >
                        <FloatingArrow
                          fill="#c7dff7"
                          ref={arrowRef}
                          context={context}
                          width={ARROW_WIDTH}
                          height={ARROW_HEIGHT}
                          style={{
                            left: "50%",
                          }}
                        />
                        <CardContent orientation="vertical">
                          <Typography level="body-sm">
                            {"Are you sure to Complete ?"}
                          </Typography>
                        </CardContent>
                        <CardActions
                          sx={{ display: "flex", justifyContent: "flex-end" }}
                        >
                          <Button
                            size="sm"
                            // onClick={() =>
                            //   setRemoveService({ ...removeService, isPopper: false })
                            // }
                            onClick={handleonpoperClose}
                          >
                            No
                          </Button>

                          <Button
                            size="sm"
                            onClick={() => {
                              handleUpdateOtStatus && handleUpdateOtStatus();
                            }}
                          >
                            Yes
                          </Button>
                        </CardActions>
                      </Card>
                    </Box>
                  </FloatingFocusManager>
                )}
              </Grid>
            )}
            {column?.dt_end_date?.column_visibility && (
              <Grid xs={6} sm={3.1}>
                <DatePickerRF
                  name="dt_ot_end_date"
                  label={column?.dt_end_date?.column_display_name_1}
                  disabled={segmentProperties?.isdisable}
                  minDate={new Date()}
                ></DatePickerRF>
              </Grid>
            )}
            {column?.dt_end_Time?.column_visibility && (
              <Grid xs={6} sm={2.7} lg={3.2}>
                <TimePickerRF
                  sx={{
                    borderRadius: "5px",
                  }}
                  disabled={segmentProperties?.isdisable}
                  name="dt_ot_end_time"
                  label={column?.dt_end_Time?.column_display_name_1}
                ></TimePickerRF>
              </Grid>
            )}
            {column?.txt_post_ot_patient_condition?.column_visibility && (
              <Grid xs={12} sm={6.2} lg={5.5}>
                <TextAreaRF
                  disabled={segmentProperties?.isdisable}
                  label={
                    column?.txt_post_ot_patient_condition?.column_display_name_1
                  }
                  name="post_patient_condition"
                ></TextAreaRF>
              </Grid>
            )}

              {/* {segmentColValues?.tab_ot_check_list?.tab_visibility && ( */}
                                        <Grid xs={12}>
                                          <LayoutSet2
                                            title={
                                              <Typography
                                                // startDecorator={
                                                //   <GroupsIcon sx={{ fontSize: "20px" }} />
                                                // }
                                              >
                                                {
                                                  // segmentColValues?.tab_ot_check_list
                                                  //   ?.tab_display_name_1
                                                }{"OT check List"}
                                              </Typography>
                                            }
                                            // expanded={
                                            //   segmentColValues?.tab_ot_check_list
                                            //     ?.tab_display_name_2 === "EXPANDED"
                                            //     ? true
                                            //     : false
                                            // }
                                          >
                                            <Grid xs={12} sm={12} md={12}>
                                              <Hcs_ot_process_day_post_ot_notes_segment
                                                ref={noteRef}
                                               // columnRules={segmentColValues?.tab_ot_check_list}
                                                NOTELIST={props?.NOTELIST ?? []}
                                              ></Hcs_ot_process_day_post_ot_notes_segment>
                                            </Grid>
                                          </LayoutSet2>
                                        </Grid>
                                      {/* )} */}
            
            {/* <Grid xs={12}>

                        <VitalListEditBox></VitalListEditBox>

                    </Grid> */}
          </Grid>
        </React.Fragment>
      </FormProvider>
    );
  }
);

export default React.memo(Hcs_ot_process_day_post_ot_segment);

Hcs_ot_process_day_post_ot_segment.displayName =
  "Hcs_ot_process_day_post_ot_segment";
