import React from "react";
import { FormProvider, useFieldArray, useForm } from "react-hook-form";
import { toast } from "sonner";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import { Button, Dropdown, Grid, IconButton, List, ListItem, ListSubheader, Menu, MenuButton, MenuItem } from "@mui/joy";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import DatePickerRF from "@acutech_lib/DatePickerRF";
import { vsCheckDate } from "@acutech_utils/validationSchema";
import TimePickerRF from "@acutech_lib/TimePickerRF";
import TextAreaRF from "@acutech_lib/TextAreaRF";
import { iconSize_15px } from "@acutech_appearance/iconSize";
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { useMediaQuery } from "@mui/material";
import { containerSpacing1CSS } from "@acutech_appearance/customStyle";


interface IProps {
  ProgressDetailList: []
  doctor_progress_sheet?: []
  ProgressSheetList?: []
}

const Emr_patient_doctor_progress_sheet_form_details_segment =
  (
    {
      ref,
      ...props
    }: IProps & {
      ref?: React.RefObject<unknown>;
    }
  ) => {

    const formMethods = useForm({
      defaultValues: {
        doctor_progress_sheet: [
          {
            // department: { specialization_type_id: "0", specialization_id: "0" },
            entry_date: new Date(),
            notes: "",
            doctor_progress_sheet_id: null,

            time: new Date(),
            flag: false,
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
      fields: doctor_progress_sheet,
      prepend: preaaddProgress,
      append: addProgress,
      remove: removeProgress,
      update: updateProgress,
    } = useFieldArray({
      control,
      name: "doctor_progress_sheet",
    });

    React.useEffect(() => {
      // reset()

      if (props?.ProgressDetailList?.length > 0) {
        props?.ProgressDetailList?.map((item: any, index: any) => {


          updateProgress(
            index,

            {

              entry_date: new Date(item.entry_date),
              notes: item.notes,

              doctor_progress_sheet_id: item.doctor_progress_sheet_id,

              time: new Date(Date.parse(`1970-01-01 ${item.time}`)),

              flag: true,
            }

          );
        }
        );

      } else {

        reset();
      }
    }, [props?.ProgressDetailList]);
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
              toast.error(param[Object.keys(param)[0]].message);
            }
          )();
          //  }

          return param;
        },
      }),
      [handleSubmit]
    );
    const AddProgress = () => {
      preaaddProgress({
        entry_date: new Date(),
        notes: "",
        doctor_progress_sheet_id: null,

        time: new Date(),
        flag: false,
      },);
    };
    const handleEdit = (current: any) => {

      doctor_progress_sheet.length !== 1
        ? doctor_progress_sheet.map(
          (item, index) => {
            current !== index
              ? updateProgress(
                index,
                {
                  entry_date: new Date(item.entry_date),
                  notes: item.notes,

                  doctor_progress_sheet_id: item.doctor_progress_sheet_id,

                  time: item.time,

                  flag: true,
                }
                // { AddConsult }
              )
              : updateProgress(index, {
                entry_date: new Date(item.entry_date),
                notes: item.notes,

                doctor_progress_sheet_id: item.doctor_progress_sheet_id,

                time: item.time,

                flag: false,
              });
          }

        )
        : props?.doctor_progress_sheet?.map((item: any, index: any) => { });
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
    return (
      (<FormProvider {...formMethods}>
        <Grid xs={2} sm={2} md={0.5} sx={{}} justifyItems={"center"} display={ldisplay} justifyContent={"flex-end"}>
          <Button
            size="sm"
            onClick={AddProgress}
            sx={{
              fontSize: "12px",
              marginLeft: "10px",
              minHeight: "2vh",
              // maxHeight: "25px",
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
              <Grid xs={3} sm={2} md={2} sx={{ visibility: visibility }} justifyItems={"center"} display={"grid"}>Date</Grid>
              <Grid xs={3} sm={2} md={2} sx={{ visibility: visibility }} justifyItems={"center"} display={"grid"}>Time</Grid>
              <Grid xs={3} sm={2} md={6.5} sx={{ visibility: visibility }} justifyItems={"center"} display={"grid"}>Details</Grid>

              <Grid xs={2} sm={2} md={1} sx={{ paddingBottom: "2px" }} justifyItems={"center"} display={"grid"}>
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
            </Grid>


          </ListSubheader>


          <List sx={{
            width: '100%',
            //maxWidth: 560,
            bgcolor: 'background.paper',
            position: 'relative',
            overflow: 'auto',
            maxHeight: 500,
            paddingTop: "10"

            // '& ul': { padding: 0 },
          }}>

            {doctor_progress_sheet?.map((item, index) => (
              <ListItem key={item.id} sx={{
                display: "flow", justifyContent: "space-between",

                ...(props?.ProgressSheetList !== null ? { disabled: true } : "")
              }}


              >


                <Grid container sx={containerSpacing1CSS} >
                  <Grid xs={12} sm={1} md={0.5}  >
                    <FormLabelAT sx={{ visibility: lvisibility, display: ldisplay }} aria-hidden={true}
                    >Sl #</FormLabelAT>
                    <FormLabelAT>{index + 1}</FormLabelAT></Grid>
                  <Grid xs={12} sm={2} md={2} sx={{}} >
                    <FormLabelAT sx={{ visibility: lvisibility, display: ldisplay }} aria-hidden={true}
                    >Date</FormLabelAT>
                    <DatePickerRF
                      sx={{
                        width: '100%'

                      }}
                      rules={{ ...vsCheckDate("entry_date") }}

                      formControlSx={{ width: "100%" }}

                      name={`doctor_progress_sheet.${index}.entry_date`}

                      disabled={item.flag}
                    // onClose={()=>  handeldate()

                    ></DatePickerRF>
                  </Grid>
                  <Grid xs={12} sm={2} md={2}  >
                    <FormLabelAT sx={{ visibility: lvisibility, display: ldisplay }} aria-hidden={true}
                    >Time</FormLabelAT>
                    <TimePickerRF
                      sx={{
                        width: '100%'

                      }}
                      formControlSx={{ width: "100%" }}

                      name={`doctor_progress_sheet.${index}.time`}
                      label=""
                      disabled={item.flag}

                    ></TimePickerRF></Grid>
                  <Grid xs={11} sm={2} md={6.9} sx={{ ":disabled": "true" }}   >
                    <FormLabelAT sx={{ visibility: lvisibility, display: ldisplay }} aria-hidden={true}
                    >Details</FormLabelAT>
                    <TextAreaRF sx={{
                      width: '100%',


                    }} name={`doctor_progress_sheet.${index}.notes`} label="" disabled={item.flag} ></TextAreaRF></Grid>

                  <Grid xs={1} sm={1} md={0.5}>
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
                        {/* {!consultationListAll[index]?.primary && (
                                        <MenuItem
                                          onClick={() => resetprimary(index)}
                                        >
                                          {`Make it Primary`}
                                        </MenuItem>
                                      )} */}
                        <MenuItem
                          onClick={() => handleEdit(index)}
                        >
                          Edit
                        </MenuItem>
                        <MenuItem

                          onClick={() => removeProgress(1)}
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
export default React.memo(Emr_patient_doctor_progress_sheet_form_details_segment);
Emr_patient_doctor_progress_sheet_form_details_segment.displayName =
  "Emr_patient_doctor_progress_sheet_form_details_segment";

