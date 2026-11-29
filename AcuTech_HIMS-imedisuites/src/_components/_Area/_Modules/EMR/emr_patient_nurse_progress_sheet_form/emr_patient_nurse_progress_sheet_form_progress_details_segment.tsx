import { List, ListItem, useMediaQuery } from "@mui/material";
import React from "react";
import { FormProvider, useFieldArray, useForm } from "react-hook-form";
import { Avatar, Button, Dropdown, Grid, IconButton, ListSubheader, Menu, MenuButton, MenuItem, Stack, Tooltip, Typography } from "@mui/joy";
import DatePickerRF from "@acutech_lib/DatePickerRF";
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';

import TextAreaRF from "@acutech_lib/TextAreaRF";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import { iconSize_13px, iconSize_15px } from "@acutech_appearance/iconSize";
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { vsCheckAddmissionNum, vsCheckDate } from "@acutech_utils/validationSchema";
import TimePickerRF from "@acutech_lib/TimePickerRF";
import { toast } from "react-toastify";
import User_by_detail_segments from "./user_by_detail_segments";


interface IProps {
  isvisible?: boolean;
  ProgressSheetList?: [];
  progressList?: []
}
const Emr_patient_nurse_progress_sheet_form_progress_details_segment =
  (
    {
      ref,
      ...props
    }: IProps & {
      ref?: React.RefObject<unknown>;
    }
  ) => {
    const [segmentProperties, setSegmentProperty] = React.useState({

      isnewvisible: false,
    });

    const formMethods = useForm({
      defaultValues: {
        progressList: [
          {
            // department: { specialization_type_id: "0", specialization_id: "0" },
            progress_date: new Date(),
            note: "",
            nursing_progress_sheet_id: null,

            progress_time: new Date(),
            flag: false,
            created_name: "",
            creation_date: "",
            last_update_date: "",
            updated_name: "",
            Created_user: "",
            update_user: "",
          },
        ],
      },
    });

    const {
      getValues,
      reset,
      handleSubmit,
      watch,
      setValue,
      control,
      register,

      formState: { isValid: fromIsValid },
    } = formMethods;

    const {
      fields: progressList,
      prepend: preaaddProgress,
      append: addProgress,
      remove: removeProgress,
      update: updateProgress,
    } = useFieldArray({
      control,
      name: "progressList",
    });



    React.useEffect(() => {
      // reset()
      console.log("props.ProgressSheetList", props.ProgressSheetList)
      props.isvisible == true ? setSegmentProperty((prev) => ({ ...prev, isnewvisible: true })) : setSegmentProperty((prev) => ({ ...prev, isnewvisible: false }))

      if (props?.ProgressSheetList && props?.ProgressSheetList?.length > 0) {
        setSegmentProperty((prev) => ({ ...prev, isnewvisible: true }))
        props?.ProgressSheetList?.map((item: any, index: any) => {


          updateProgress(
            index,

            {

              progress_date: new Date(item.entry_date),
              note: item.notes,

              nursing_progress_sheet_id: item.nursing_progress_sheet_id,

              progress_time: new Date(Date.parse(`1970-01-01 ${item.entry_time}`)),

              flag: true,
              created_name: item.created_name,
              creation_date: item.creation_date,
              last_update_date: item.last_update_date,
              updated_name: item.updated_name,
              Created_user: item.Created_user,
              update_user: item.update_user,

            }

          );
        }
        );

      } else {

        reset();
      }



    }, [props.ProgressSheetList]);


    React.useImperativeHandle(
      ref,
      () => ({
        getData: async () => {

          var param = null;

          await handleSubmit(


            (param1: any) => {



              param = {
                ...param1,
                ...{
                  // values,
                },
              };
            },
            (param: any) => {
              toast.error(param);
              console.log("param", param)
            }
          )();
          //  }

          return param;
        },
      }),
      [handleSubmit]
    );




    const AddProgress = () => {
      var length = progressList.length
      console.log("progressList", progressList.length)
      console.log("progressList", length - 1)
      preaaddProgress({
        progress_date: new Date(),
        note: "",
        nursing_progress_sheet_id: null,

        progress_time: new Date(),
        flag: false,
        created_name: "",
        creation_date: "",
        last_update_date: "",
        updated_name: "",
        Created_user: "",
        update_user: "",
      },);
      setSegmentProperty((prev) => ({ ...prev, isnewvisible: false }))
    };


    const handleedit = (current: any) => {

      progressList.length !== 0
        ? progressList?.map(
          (item, index) => {
            current !== index
              ? updateProgress(
                index,
                {
                  progress_date: new Date(item.progress_date),
                  note: item.note,


                  nursing_progress_sheet_id: item.nursing_progress_sheet_id,

                  progress_time: item.progress_time,

                  flag: true,
                  created_name: item.created_name,
                  creation_date: item.creation_date,
                  last_update_date: item.last_update_date,
                  updated_name: item.updated_name,
                  Created_user: item.Created_user,
                  update_user: item.update_user,
                }
                // { AddConsult }
              )
              : updateProgress(index, {
                progress_date: new Date(item.progress_date),
                note: item.note,

                nursing_progress_sheet_id: item.nursing_progress_sheet_id,

                progress_time: item.progress_time,
                //if(progressList[index].note == ""){ }
                flag: false,
                created_name: item.created_name,
                creation_date: item.creation_date,
                last_update_date: item.last_update_date,
                updated_name: item.updated_name,
                Created_user: item.Created_user,
                update_user: item.update_user,
              });
          }
          //console.log("output", item.primary)
        )
        : props.progressList?.map((item: any, index: any) => { });
    };

    const isXs = useMediaQuery("(max-width:575.98px)");
    const isSm = useMediaQuery("(min-width:576px) and (max-width:767.98px)");
    const isMd = useMediaQuery("(min-width:768px) and (max-width:1024.98px)");
    const isLg = useMediaQuery("(min-width:1025px) and (max-width:1199.98px)");
    const isXl = useMediaQuery("(min-width:1200px)");

    const width = isXs ? "98%" : isSm ? "100%" : isMd ? "90%" : isLg || isXl ? "75%" : "auto";


    var lvisibility = "hidden"
    var visibility = "visible"
    var display = "flow"
    var ldisplay = "none"
    if (width == "98%") {
      visibility = "hidden",
        lvisibility = "visible"
      display = "none"
      var ldisplay = "flex"

    }
    props?.ProgressSheetList && props?.ProgressSheetList?.length > 0 ? console.log("visibility")
      : console.log("hide")

    return (
      (<FormProvider {...formMethods}>
        <Grid xs={2} sm={2} md={0.5} sx={{ paddingBottom: "2px" }} justifyItems={"center"} display={ldisplay} justifyContent={"flex-end"}>
          <Button
            size="sm"
            onClick={AddProgress}
            sx={{
              fontSize: "12px",
              marginLeft: "10px",
              minHeight: "3vh",
              maxHeight: "25px",
            }}
            color="primary"
          // startDecorator={<NewIcon sx={{ ...iconSize_15px }} />}
          >
            New
          </Button>
        </Grid>
        <List >
          <ListSubheader sx={{ display: display, justifyContent: "space-between" }}  >

            <Grid container spacing={0.5} sx={{ fontSize: "small", fontWeight: "bold" }}   >
              <Grid xs={1} sm={1} md={0.5} sx={{ visibility: visibility }} justifyItems={"center"} display={"grid"} >Sl#</Grid>
              <Grid xs={2.5} sm={2} md={1.6} sx={{ visibility: visibility }} justifyItems={"center"} display={"grid"}>Date</Grid>
              <Grid xs={3} sm={2} md={1.5} sx={{ visibility: visibility }} justifyItems={"center"} display={"grid"}>Time</Grid>
              <Grid xs={3} sm={2} md={5} sx={{ visibility: visibility }} justifyItems={"center"} display={"grid"}>Details</Grid>
              <Grid xs={3} sm={2} md={2.6} sx={{ visibility: visibility }} justifyItems={"center"} display={"grid"}>User By</Grid>

              <Grid xs={1} sm={1} md={0.8} sx={{ paddingBottom: "2px" }} justifyItems={"center"} display={"grid"}>
                <Button
                  size="sm"
                  onClick={AddProgress}
                  sx={{
                    fontSize: "12px",
                    marginLeft: "10px",
                    minHeight: "3vh",
                    maxHeight: "25px",

                    ...(segmentProperties.isnewvisible == true ? { visibility: "visible" } : { visibility: "hidden" })

                  }}


                  // {{ ...props.isvisible  }}
                  // sx={{ ...props.ProgressSheetList.length > 0 ? { visibility: "visible", display: "block" } : { visibility: "hidden", display: "flex" } }}
                  color="primary"
                // startDecorator={<NewIcon sx={{ ...iconSize_15px }} />}
                >
                  New
                </Button>
              </Grid>
            </Grid>


          </ListSubheader>


          <List sx={{
            width: '100%',
            //maxWidth: 560,
            //bgcolor: 'background.paper',
            position: 'relative',
            overflow: 'auto',
            maxHeight: 500,
            paddingTop: "10"

            // '& ul': { padding: 0 },
          }}>

            {progressList.map((item, index) => (
              <ListItem key={item.id} sx={{
                display: "flow", justifyContent: "space-between",

                ...(props?.ProgressSheetList !== null ? { disabled: true } : "")
              }}


              >


                <Grid container spacing={0.5}  >
                  <Grid xs={12} sm={1} md={0.5}  >
                    <FormLabelAT sx={{ visibility: lvisibility, display: ldisplay }} aria-hidden={true}
                    >Sl #</FormLabelAT>
                    <FormLabelAT>{index + 1}</FormLabelAT></Grid>
                  <Grid xs={12} sm={2} md={1.6} sx={{}} >
                    <FormLabelAT sx={{ visibility: lvisibility, display: ldisplay }} aria-hidden={true}
                    >Date</FormLabelAT>
                    <DatePickerRF
                      sx={{
                        width: '100%'
                      }}
                      rules={{ ...vsCheckDate("progress_date") }}

                      formControlSx={{ width: "100%" }}
                      // sx={{ width: "100%" }}
                      name={`progressList.${index}.progress_date`}


                    // onClose={()=>  handeldate()
                    // }
                    ></DatePickerRF>
                  </Grid>
                  <Grid xs={12} sm={2} md={1.5}  >
                    <FormLabelAT sx={{ visibility: lvisibility, display: ldisplay }} aria-hidden={true}
                    >Time</FormLabelAT>
                    <TimePickerRF


                      name={`progressList.${index}.progress_time`}
                      label=""
                      formControlSx={{ width: "100%" }}
                      // disabled={true}
                      sx={{
                        width: '100%'
                      }}

                    ></TimePickerRF></Grid>



                  <Grid xs={12} sm={2} md={5.5} sx={{ ":disabled": "true" }}   >
                    <FormLabelAT sx={{ visibility: lvisibility, display: ldisplay }} aria-hidden={true}
                    >Details</FormLabelAT>
                    <TextAreaRF sx={{
                      width: '100%',
                      // height: "25px"
                      ":required": "true"
                    }}

                      rules={{ ...vsCheckAddmissionNum("Details") }}

                      name={`progressList.${index}.note`} label="" disabled={item.flag} ></TextAreaRF></Grid>

                  <Grid xs={5} sm={2} md={1.3}>
                    <FormLabelAT sx={{ visibility: lvisibility, display: ldisplay }} aria-hidden={true}
                    >User By</FormLabelAT>
                    <Stack
                      direction={"row"}

                      style={{
                        alignItems: "center",
                        justifyContent: "flex-start",



                      }}
                      sx={{
                        bgcolor: 'background.surface',
                        mb: 2,
                        borderRadius: '7px',
                      }}
                      spacing={0.5}
                      boxShadow={"inherit"}
                    //border={"solid"}
                    >
                      <Tooltip title={"Created BY"}>
                        <Avatar
                          sx={{
                            bgcolor: "green",
                            color: "#ffffff",
                            width: 20,
                            height: 20,
                            fontSize: "11px",
                            fontWeight: 400,
                            alignItems: "center",
                          }}
                        >
                          {item.created_name ? item.created_name?.charAt(0).toUpperCase() : ""}
                        </Avatar>
                      </Tooltip>

                      <Stack
                        marginBottom={""}
                        direction={"column"}
                        style={{ textAlign: "start" }}
                      >
                        <Tooltip title={`${item.Created_user}`}>
                          <Typography fontSize={8} fontWeight={"bold"}>

                            {item.created_name}
                          </Typography>
                        </Tooltip>

                        <Stack direction="row" gap={0.2}>

                          <Tooltip title="creation date">
                            <CalendarMonthIcon sx={{ ...iconSize_13px }} />
                          </Tooltip>
                          {/* <Typography >
                              {":"}
                            </Typography> */}
                          <Typography fontSize={7} sx={{ width: "70px" }}>
                            {item.creation_date}
                          </Typography>
                        </Stack>


                      </Stack>
                    </Stack>


                  </Grid>
                  <Grid xs={5} sm={2} md={1.2}>
                    <User_by_detail_segments></User_by_detail_segments>


                  </Grid>


                  <Grid xs={1} sm={1} md={0.3}>
                    <FormLabelAT sx={{ visibility: lvisibility, display: ldisplay }} aria-hidden={true}
                    >{"  ."}</FormLabelAT>
                    <Dropdown>
                      <MenuButton
                        size="sm"
                        slots={{
                          root: IconButton,
                        }}
                        slotProps={{
                          root: {
                            variant: "plain",
                            color: "neutral",
                            sx: { "--IconButton-size": "1.5rem" },
                          },
                        }}
                      >
                        <MoreVertIcon sx={{ ...iconSize_15px }} />
                      </MenuButton>
                      <Menu
                        size="sm"
                        sx={{
                          zIndex: "11111",
                        }}
                      >

                        <MenuItem
                          sx={{ ...(props?.ProgressSheetList && props?.ProgressSheetList?.length > 0 ? { visibility: "visible", display: "block" } : { visibility: "hidden", display: "flex" }) }}
                          // {...props.ProgressSheetList.length > 0 ? { visibility: "visible" } : { visibility:"hidden" }}
                          onClick={() => handleedit(index)}
                        >
                          Edit
                        </MenuItem>
                        <MenuItem

                          onClick={() => removeProgress(0)}
                        >
                          Remove
                        </MenuItem>
                      </Menu>
                    </Dropdown>
                  </Grid>


                </Grid>
              </ListItem>

            ))}
          </List>

        </List>
      </FormProvider>)
    );


  }
export default React.memo(Emr_patient_nurse_progress_sheet_form_progress_details_segment);
Emr_patient_nurse_progress_sheet_form_progress_details_segment.displayName =
  "Emr_nurse_progress_sheet_form_progress_details";
