import React from "react";

import { FormProvider, useFieldArray, useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { AutocompleteOption, Button, Dropdown, Grid, IconButton, List, ListItem, ListSubheader, Menu, MenuButton, MenuItem, Option } from "@mui/joy";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import DatePickerRF from "@acutech_lib/DatePickerRF";
import TextAreaRF from "@acutech_lib/TextAreaRF";
import TimePickerRF from "@acutech_lib/TimePickerRF";
import { iconSize_15px } from "@acutech_appearance/iconSize";
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { vsCheckDate } from "@acutech_utils/validationSchema";
import AutoCompleteRF from "@acutech_lib/AutoCompleteRF";
import { ApiBaseAddress } from "../../../../../_app_config/acutech_system_config";
import { vGlobalAPIPath } from "@acutech_WEP/Base/baseEndPoints";
import InputRF from "@acutech_lib/InputRF";
import SelectRF from "@acutech_lib/SelectRF";
import { useQuery } from "@tanstack/react-query";
import { GetUomEP } from "@acutech_WEP_GLOBAL/SYM/SYM_UomWEB/SYM_UomWEB";
import { useMediaQuery } from "@mui/material";

interface IProps {
  fusionChartList?: []
  infusion_chart_details?: []
  ProgressSheetList?: []
}
const Emr_intravenous_infusion_sheet_form_segment = (
  {
    ref,
    ...props
  }: IProps & {
    ref?: React.RefObject<unknown>;
  }
) => {
  type Itype = {
    item_name: string;
    item_id: number;
  };

  const {
    isLoading: isUomLoading,
    error: OtUomError,
    data: OtUomList,
    isFetching: isUomFetching,

  } = useQuery({
    queryKey: ["Uom"],

    queryFn: async () => {
      return await GetUomEP("TTM");
    },
  });


  const {
    isLoading: israteLoading,
    error: OtrateError,
    data: OtrateList,
    isFetching: israteFetching,
  } = useQuery({
    queryKey: ["rate"],

    queryFn: async () => {
      return await GetUomEP("Item");
    },
  });


  console.log("render");

  const formMethods = useForm({
    defaultValues: {
      infusion_chart_details: [
        {
          given_date: new Date(),
          additives_notes: "",
          patient_intravenous_infusion_chart_id: null,
          fluid: { item_name: "", item_id: 0 },
          start_time: new Date(),
          end_time: new Date(),
          volume: "",
          uom_id: 0,
          rate: 0,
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
    fields: infusion_chart_details,
    prepend: preaaddProgress,
    append: addProgress,
    remove: removeProgress,
    update: updateProgress,
  } = useFieldArray({
    control,
    name: "infusion_chart_details",
  });



  React.useEffect(() => {
    //reset()
    if (props?.fusionChartList && props?.fusionChartList?.length > 0) {
      props?.fusionChartList?.map((item: any, index: any) => {


        updateProgress(
          index,

          {

            given_date: new Date(item.given_date),
            additives_notes: item.additives_notes,

            patient_intravenous_infusion_chart_id: item.patient_intravenous_infusion_chart_id,
            fluid: { item_name: item.item_name, item_id: item.fluid_item_id },
            start_time: new Date(Date.parse(`1970-01-01 ${item.start_time}`)),
            end_time: new Date(Date.parse(`1970-01-01 ${item.end_time}`)),
            volume: item.volume,
            uom_id: item.uom_id,
            rate: item.rate,

            flag: true,
          }

        );
      }
      );
    } else {
      reset();
    }

  }, [props.fusionChartList]);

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
      given_date: new Date(),
      additives_notes: "",
      patient_intravenous_infusion_chart_id: null,
      fluid: { item_name: "", item_id: 0 },
      volume: "",
      uom_id: 0,
      start_time: new Date(),
      end_time: new Date(),
      rate: 0,
      flag: false,
    },);
  };
  //const time111=watch("infusion_chart_details")
  //console.log("given_date",time111)
  ///console.log("props.infusion_chart_details",props?.ProgressSheetList)


  const handleedit = (current: any) => {

    const infusion_chart_detailsAll = watch("infusion_chart_details");
    infusion_chart_details.length !== 1
      ? infusion_chart_details.map(
        (item, index) => {
          current !== index
            ? updateProgress(
              index,
              {
                given_date: infusion_chart_detailsAll[index].given_date,
                additives_notes: infusion_chart_detailsAll[index].additives_notes,

                patient_intravenous_infusion_chart_id: infusion_chart_detailsAll[index].patient_intravenous_infusion_chart_id,
                fluid: infusion_chart_detailsAll[index].fluid,
                volume: infusion_chart_detailsAll[index].volume,
                uom_id: infusion_chart_detailsAll[index].uom_id,
                start_time: infusion_chart_detailsAll[index].start_time,
                end_time: infusion_chart_detailsAll[index].end_time,

                rate: infusion_chart_detailsAll[index].rate,

                flag: true,
              }
              // { AddConsult }
            )
            : updateProgress(index, {
              given_date: infusion_chart_detailsAll[index].given_date,
              additives_notes: infusion_chart_detailsAll[index].additives_notes,

              patient_intravenous_infusion_chart_id: infusion_chart_detailsAll[index].patient_intravenous_infusion_chart_id,
              fluid: infusion_chart_detailsAll[index].fluid,
              volume: infusion_chart_detailsAll[index].volume,
              uom_id: infusion_chart_detailsAll[index].uom_id,
              start_time: infusion_chart_detailsAll[index].start_time,
              end_time: infusion_chart_detailsAll[index].end_time,

              rate: infusion_chart_detailsAll[index].rate,
              flag: false,

            });
        }
        //console.log("output", item.primary)
      )
      : props?.infusion_chart_details?.map((item: any, index: any) => { });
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
            //maxHeight: "25px",
          }}
          color="primary"
        // startDecorator={<NewIcon sx={{ ...iconSize_15px }} />}
        >
          New
        </Button>
      </Grid>
      <List >


        <ListSubheader sx={{ display: display, justifyContent: "space-between" }}   >

          <Grid container spacing={0.5} sx={{ fontSize: "small", fontWeight: "bold" }}   >
            <Grid xs={1} sm={1} md={0.3} sx={{ visibility: visibility }} justifyItems={"center"} display={"grid"} >Sl#</Grid>
            <Grid xs={1} sm={2} md={1.6} sx={{ visibility: visibility }} justifyItems={"center"} display={"grid"}>Date</Grid>
            <Grid xs={1} sm={2} md={1.3} sx={{ visibility: visibility }} justifyItems={"center"} display={"grid"}>Fluid</Grid>
            <Grid xs={1} sm={2} md={2.8} sx={{ visibility: visibility }} justifyItems={"center"} display={"grid"}>Additives</Grid>
            <Grid xs={1} sm={2} md={1.5} sx={{ visibility: visibility }} justifyItems={"center"} display={"grid"}>Volume</Grid>
            <Grid xs={1} sm={2} md={1.3} sx={{ visibility: visibility }} justifyItems={"center"} display={"grid"}>Rate</Grid>
            <Grid xs={2} sm={2} md={1} sx={{ visibility: visibility }} justifyItems={"center"} display={"grid"}>S_Time</Grid>
            <Grid xs={2} sm={2} md={1.5} sx={{ visibility: visibility }} justifyItems={"center"} display={"grid"}>E_Time</Grid>
            <Grid xs={2} sm={2} md={0.5} sx={{ paddingBottom: "2px" }} justifyItems={"center"} display={"grid"}>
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
          maxHeight: 700,
          paddingTop: "10"

          // '& ul': { padding: 0 },
        }}>


          {infusion_chart_details.map((item, index) => (
            <ListItem key={item.id} sx={{
              display: "flow", justifyContent: "space-between",

              ...(props?.ProgressSheetList !== null ? { disabled: true } : "")
            }}


            >


              <Grid container spacing={0.5}  >
                <Grid xs={12} sm={1} md={0.3}  >
                  <FormLabelAT sx={{ visibility: lvisibility, display: ldisplay }} aria-hidden={true}
                  >Sl#</FormLabelAT>

                  <FormLabelAT>{index + 1}</FormLabelAT></Grid>
                <Grid xs={12} sm={2} md={1.6} sx={{}} >
                  <FormLabelAT sx={{ visibility: lvisibility, display: ldisplay }} aria-hidden={true}
                  >Date</FormLabelAT>
                  <DatePickerRF
                    //   sx={{
                    //     width:'100%'
                    //   }}

                    rules={{ ...vsCheckDate("given_date") }}
                    //disabled={false}

                    formControlSx={{ width: "100%" }}
                    // sx={{ width: "100%" ,""? " " : {disabl}}}
                    name={`infusion_chart_details.${index}.given_date`}


                  // onClose={()=>  handeldate()
                  // }
                  ></DatePickerRF>
                </Grid>


                <Grid xs={12} sm={2} md={2} sx={{}} >
                  <FormLabelAT sx={{ visibility: lvisibility, display: ldisplay }} aria-hidden={true}
                  >Fluid</FormLabelAT>

                  <AutoCompleteRF<Itype>
                    name={`infusion_chart_details.${index}.fluid`}
                    label=""
                    optionList={[]}
                    disabled={item.flag}
                    apiFn={() => {

                      return `${ApiBaseAddress}${vGlobalAPIPath}/v1/EMR/emr_investigation/GetItemsAgainstDepartment?department_code=${"pathology"}&status=${"true"}`;
                    }}
                    getOptionLabel={(option: Itype) =>
                      `${option.item_name}`
                    }
                    isOptionEqualToValue={(
                      option: Itype,
                      value: Itype
                    ) => option.item_name === value.item_name}
                    renderOption={(
                      propss: any,
                      option: Itype
                    ) => (
                      <AutocompleteOption
                        {...propss}
                        key={option.item_id}
                      >
                        {option.item_name}
                      </AutocompleteOption>
                    )}
                    defaultValue={null}
                  ></AutoCompleteRF>
                </Grid>




                <Grid xs={12} sm={2} md={2.5}   >
                  <FormLabelAT sx={{ visibility: lvisibility, display: ldisplay }} aria-hidden={true}
                  >Additives</FormLabelAT>

                  <TextAreaRF sx={{
                    // width: '100%',
                    //  height: "25px"

                  }} name={`infusion_chart_details.${index}.additives_notes`} label="" disabled={item.flag} ></TextAreaRF></Grid>
                <Grid xs={12} sm={2} md={1.5}  >
                  <FormLabelAT sx={{ visibility: lvisibility, display: ldisplay }} aria-hidden={true}
                  >Volume</FormLabelAT>
                  <InputRF
                    //control={{}}
                    disabled={item.flag}
                    name={`infusion_chart_details.${index}.volume`}
                    label=""
                    //disabled={true}
                    sx={{ paddingRight: "unset", "...MuiSelect-sizeSm joy-1fqu2yk-JoySelect-root": { Style: "border: unset" } }}


                    //  sx={{ width: "80px" }}
                    endDecorator={

                      <SelectRF
                        name={`infusion_chart_details.${index}.uom_id`}
                        label=""
                      // disabled={true}

                      // borderStyle={"unset"}


                      //sx={{ width: "120px" }}
                      >

                        {!israteLoading &&
                          (OtrateList != undefined ||
                            OtrateList != null)
                          ? OtrateList?.data?.map(
                            (data: any) => (
                              <Option key={data.uom_id} value={data.uom_id} >{data.uom_code} </Option>
                            )
                          )
                          : null}
                      </SelectRF>



                    }
                  ></InputRF></Grid>





                <Grid xs={12} sm={2} md={1}  >
                  <FormLabelAT sx={{ visibility: lvisibility, display: ldisplay }} aria-hidden={true}
                  >Rate</FormLabelAT>
                  <SelectRF
                    //control={{}}

                    name={`infusion_chart_details.${index}.rate`}
                    label=""
                    disabled={item.flag}
                  //sx={{}}


                  //  sx={{ width: "120px" }}
                  >

                    {!isUomLoading &&
                      (OtUomList != undefined ||
                        OtUomList != null)
                      ? OtUomList?.data?.map(
                        (data: any) => (
                          <Option key={data.uom_id} value={data.uom_id} >{data.uom_code} </Option>
                        )
                      )
                      : null}
                  </SelectRF></Grid>
                <Grid xs={12} sm={2} md={1.4}  >
                  <FormLabelAT sx={{ visibility: lvisibility, display: ldisplay }} aria-hidden={true}
                  >S_Time</FormLabelAT><TimePickerRF
                    // label=""
                    name={`infusion_chart_details.${index}.start_time`}
                    sx={{
                      width: '100%'

                    }}
                    formControlSx={{ width: "100%" }}


                  ></TimePickerRF></Grid>

                <Grid xs={11.4} sm={2} md={1.4}  >
                  <FormLabelAT sx={{ visibility: lvisibility, display: ldisplay }} aria-hidden={true}
                  >E_Time</FormLabelAT>
                  <TimePickerRF


                    name={`infusion_chart_details.${index}.end_time`}
                    label=""
                    sx={{
                      width: '100%'

                    }}

                    formControlSx={{ width: "100%" }}
                  // sx={{ border :"unset"}}
                  ></TimePickerRF></Grid>

                <Grid xs={0.5} sm={1} md={0.2}>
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
                        onClick={() => handleedit(index)}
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
export default React.memo(Emr_intravenous_infusion_sheet_form_segment);
Emr_intravenous_infusion_sheet_form_segment.displayName =
  "Emr_intravenous_infusion_sheet_form_segment";
