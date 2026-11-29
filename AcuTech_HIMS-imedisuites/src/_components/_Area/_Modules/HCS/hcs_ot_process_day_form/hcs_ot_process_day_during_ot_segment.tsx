"use client";

import React from "react";
import "react-calendar-timeline/lib/Timeline.css";
import DatePickerRF from "@acutech_lib/DatePickerRF";
import TimePickerRF from "@acutech_lib/TimePickerRF";
import { FormProvider, useForm } from "react-hook-form";
import TextAreaRF from "@acutech_lib/TextAreaRF";
import { toast } from "react-toastify";
import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import { Button, Grid, Stack, Switch, Typography } from "@mui/joy";
import { format, getDate, set } from "date-fns";
import StartIcon from "@mui/icons-material/Start";
import { UpdateOtStatusEP } from "@acutech_WEP_FORMS/HCS/hcs_ot_process_dayWEB/hcs_ot_process_dayWEB";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import SwitchRF from "@acutech_lib/SwitchRF";
import LayoutSet2 from "../../../../_Layouts/LayoutSet2";
import Hcs_ot_process_day_during_ot_notes_segment from "./hcs_ot_process_day_during_ot_notes_segment";

type DuringOtType = {
  dt_ot_start_date: Date | null;
  dt_ot_start_time: Date | null;
  delay_reason: string | null;
  // ot_status:string|null
};
interface NoteItem {
  ot_use_check_list_id: number;
  sequence_no: number;
  checked_list_master_id: number;
  text: string;
  category_code: string;
  checked?: boolean;
}
type Inotes = {
  getData(): JSON;
  crearAll(): boolean;
};


const Hcs_ot_process_day_during_ot_segment = React.forwardRef(
  (props: any, ref) => {
    const initValue: DuringOtType = {
      dt_ot_start_date: null,
      dt_ot_start_time: null,
      delay_reason: "",
    };
     const noteRef = React.useRef<Inotes>(null);
    const [segmentProperties, setsegmentPropertiese] = React.useState({
      isloading: false,
      isdisable: false,
    });
    const [itemsCheckList, setItemsCheckList] = React.useState<NoteItem[]>([]);

    React.useEffect(() => {
      if (props?.groupedCheckList?.length > 0) {
        setItemsCheckList(props?.groupedCheckList);
      }
    }, [props?.groupedCheckList]);

    const formMethods = useForm({
      mode: "onBlur",
      defaultValues: initValue,
    });
    const { getValues, reset, handleSubmit, watch, setValue } = formMethods;

    React.useEffect(() => {
      let vGetValue = getValues();
      reset({
        ...vGetValue,
        dt_ot_start_date: props?.ot_start_date
          ? new Date(props?.ot_start_date)
          : new Date(),
        delay_reason: props?.delay_reason ?? "",
        //date_time_booking_time: new Date(Date.parse(`1970-01-01 ${props?.checkin_date_time}`)),
        dt_ot_start_time: props?.ot_start_time
          ? new Date(Date.parse(`1970-01-01 ${props?.ot_start_time}`))
          : new Date(),
      });
      if (props?.ot_status === "STARTING" || props?.ot_status === "COMPLETED") {
        setsegmentPropertiese((prev) => ({ ...prev, isdisable: true }));
      }
    }, [
      props?.ot_start_time,
      props?.ot_start_date,
      props?.delay_reason,
      props?.ot_status,
    ]);
    const column = props.columnRules?.columns;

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
                  notesDetails_during:notesDetails?.notes,

                  dt_ot_start_time: ex_date?.dt_ot_start_time
                    ? ex_date?.dt_ot_start_time?.toLocaleTimeString()
                    : ex_date?.dt_ot_start_time,
                  dt_ot_start_date: format(
                    getValues("dt_ot_start_date") as Date,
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

    const handleUpdateOtStatus = async () => {
      const Vdata = getValues();
      debugger;

      const vjson_ot_update_process_day = {
        ...Vdata,
        dt_ot_start_time: Vdata?.dt_ot_start_time
          ? Vdata?.dt_ot_start_time?.toLocaleTimeString()
          : Vdata?.dt_ot_start_time,
        dt_ot_start_date: format(
          getValues("dt_ot_start_date") as Date,
          "yyyy/MM/dd 00:00:00.000"
        ),
        ot_use_id: props?.ot_use_id,
      };
      const Update = {
        flag_for: "START",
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

    const toggleItem = (
      index: number,
      event: React.ChangeEvent<HTMLInputElement>
    ) => {
      const updatedItems = [...itemsCheckList];
      updatedItems[index].checked = event.target.checked;
      setItemsCheckList(updatedItems);
    };
    console.log("itemsCheckList", itemsCheckList);

    // const toggleItem = (index: number, e: any) => {
    //   debugger;
    //   console.log("event", e);
    //   const updatedItems = itemsCheckList.map((item, i) =>
    //     i === index ? { ...item, completed: !item.checked } : item
    //   );
    //   setItemsCheckList(updatedItems);
    // };
    return (
      <FormProvider {...formMethods}>
        {/* 
            <Grid container sx={containerSpacing2CSS}
                padding={'5px'}
            >
                {column?.dt_start_date?.column_visibility && (
                    <Grid xs={6} sm={3.1}>
                        <DatePickerRF
                            name='dt_ot_start_date' label=
                            {column?.dt_start_date?.column_display_name_1}
                            minDate={new Date()}></DatePickerRF>
                    </Grid>)}

                {column?.dt_start_time?.column_visibility && (
                    <Grid xs={6} sm={2.7} lg={3.2}>
                        <TimePickerRF sx={{
                            borderRadius: '5px',
                        }} name='dt_ot_start_time'
                            label=
                            {column?.dt_start_time?.column_display_name_1}></TimePickerRF>
                    </Grid>)}
                {column?.txt_delay_reason?.column_visibility && (
                    <Grid xs={12} sm={12} md={12} spacing={0.5}>
                        <TextAreaRF minRows={5} label=
                            {column?.txt_delay_reason?.column_display_name_1} name="delay_reason"></TextAreaRF>
                    </Grid>)}
            </Grid> */}
        <Grid
          container
          sx={containerSpacing2CSS}
          padding={"5px"}
          alignItems="center"
        >
          {column?.dt_start_date?.column_visibility && (
            <Grid xs={6} sm={3.1}>
              <DatePickerRF
                name="dt_ot_start_date"
                label={column?.dt_start_date?.column_display_name_1}
                minDate={new Date()}
                disabled={segmentProperties?.isdisable}
              />
            </Grid>
          )}

          {column?.dt_start_time?.column_visibility && (
            <>
              <Grid xs={6} sm={2.7} lg={3.2}>
                <TimePickerRF
                  sx={{ borderRadius: "5px" }}
                  name="dt_ot_start_time"
                  label={column?.dt_start_time?.column_display_name_1}
                  disabled={segmentProperties?.isdisable}
                />
              </Grid>
              <Grid xs={12} sm={5.5} display="flex" justifyContent="flex-end">
                <Button
                  disabled={segmentProperties?.isdisable}
                  color="primary"
                  onClick={() => {
                    handleUpdateOtStatus && handleUpdateOtStatus();
                  }}
                  startDecorator={<StartIcon />}
                >
                  OT Start
                </Button>
              </Grid>
            </>
          )}

          {column?.txt_delay_reason?.column_visibility && (
            <Grid xs={12} sm={12} md={12} spacing={0.5}>
              <TextAreaRF
                minRows={5}
                label={column?.txt_delay_reason?.column_display_name_1}
                name="delay_reason"
                disabled={segmentProperties?.isdisable}
              />
            </Grid>
          )}
{/* 
          <Grid container spacing={1}>
            {itemsCheckList &&
              itemsCheckList?.map((item: any, index: number) => (
                <Grid
                  xs={12}
                  md={2}
                  sx={{
                    order: index,
                  }}
                  key={index}
                >
                  <FormLabelAT sx={{ alignItems: "center" }}>
                    {item?.text}
                  </FormLabelAT>
                  <Stack direction={"row"}>
                    <SwitchRF
                      size="sm"
                      //sx={{ marginLeft: "5px" }}
                      name="diabetes"
                      startDecorator={"NO"}
                      endDecorator={"YES"}
                    />
                  </Stack>
                </Grid>
              ))}
          </Grid> */}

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
                                            <Hcs_ot_process_day_during_ot_notes_segment
                                              ref={noteRef}
                                             // columnRules={segmentColValues?.tab_ot_check_list}
                                              NOTELIST={props?.NOTELIST ?? []}
                                            ></Hcs_ot_process_day_during_ot_notes_segment>
                                          </Grid>
                                        </LayoutSet2>
                                      </Grid>
                                    {/* )} */}
        </Grid>
      </FormProvider>
    );
  }
);

export default React.memo(Hcs_ot_process_day_during_ot_segment);

Hcs_ot_process_day_during_ot_segment.displayName =
  "Hcs_ot_process_day_during_ot_segment";
