"use client";
import { Box, Checkbox, Grid, List, Stack, Typography } from "@mui/joy";
import React from "react";
import "react-calendar-timeline/lib/Timeline.css";
import { FormProvider, useForm } from "react-hook-form";
import DatePickerRF from "@acutech_lib/DatePickerRF";
import TimePickerRF from "@acutech_lib/TimePickerRF";
import { IconButton } from "@mui/joy";
import SearchIcon from "@mui/icons-material/Search";
import { iconSize_15px } from "@acutech_appearance/iconSize";
import format from "date-fns/format";
import { parseISO } from "date-fns";
import {
  IPathologyNumericResults,
  TestResultDetail,
} from "@acutech_WEP_FORMS/DMS/dms_pathology_resultsWEB/Idms_pathology_resultsWEB";
import { GetRadiologyNumericResultsEP } from "@acutech_WEP_FORMS/DMS/dms_radiology_resultsWEB/dms_radiology_resultsWEB";
import TextAreaRF from "@acutech_lib/TextAreaRF";
import { toast } from "react-toastify";
import { GetPathologyNumericResultsEP } from "@acutech_WEP_FORMS/DMS/dms_pathology_resultsWEB/dms_pathology_resultsWEB";
import { IRadiologyResult } from "@acutech_WEP_FORMS/DMS/dms_radiology_resultsWEB/Idms_radiology_resultsWEB";
import { containerSpacing1CSS, containerSpacing2CSS } from "@acutech_appearance/customStyle";
import LayoutSet2 from "../../../../_Layouts/LayoutSet2";
import CKEditorClientRF from "@acutech_lib/CKEditorClientRF";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import SwitchRF from "@acutech_lib/SwitchRF";
import DeleteForeverRoundedIcon from "@mui/icons-material/DeleteForeverRounded";
import { DndProvider, useDrag, useDrop, DropTargetMonitor } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";
import GroupsIcon from "@mui/icons-material/Groups";
import Hcs_ot_process_day_pre_ot_notes_segment from "./hcs_ot_process_day_pre_ot_notes_segment";
// !commented by sakshi!
// const CKEditorRF = dynamic(() => import("@acutech_lib/CKEditorRF"), {
//   loading: () => <Loader></Loader>,
//   ssr: false,
// });

// export const Loader = () => (
//   <Box
//     sx={{
//       display: "flex",
//       flexGrow: 1,
//       height: "500px",
//       width: "100%",
//       justifyContent: "center",
//       alignItems: "center",
//     }}
//   >
//     <CircularProgress variant="plain" size="md"></CircularProgress>
//   </Box>
// );
interface ChecklistItem {
  text: string;
  completed: boolean;
  checklist_master_id?: number | null;
  ot_use_check_list_id?: number;
  sequence_no?: number;
  checked_list_master_id?: number;
}
interface IChecklistMaster {
  checklist_master_id: number;
  checklist_label: string;
  checklist_code: string;
  category_code: string;
  status: boolean;
  ot_use_check_list_id?: number;
}
interface DraggableItemProps {
  item: ChecklistItem;
  index: number;
  moveItem: (fromIndex: number, toIndex: number) => void;
  toggleItem: (index: number) => void;
  removeItem: (index: number) => void;
}
const ItemType = "CHECKLIST_ITEM";

const DraggableItem: React.FC<DraggableItemProps> = ({
  item,
  index,
  moveItem,
  toggleItem,
  removeItem,
}) => {
  const dragRef = React.useRef<HTMLDivElement>(null);
  const dropRef = React.useRef<HTMLDivElement>(null);

  const [, connectDrag] = useDrag({
    type: ItemType,
    item: { index },
  });

  const [, connectDrop] = useDrop({
    accept: ItemType,
    hover: (draggedItem: { index: number }, monitor: DropTargetMonitor) => {
      if (draggedItem.index !== index) {
        moveItem(draggedItem.index, index);
        draggedItem.index = index;
      }
    },
  });

  React.useEffect(() => {
    if (dragRef.current && dropRef.current) {
      connectDrag(dragRef.current);
      connectDrop(dropRef.current);
    }
  }, [connectDrag, connectDrop]);

  return (
    <Box
      ref={dropRef}
      sx={{
        display: "flex",
        alignItems: "center",
        padding: "4px",

        borderRadius: "4px",
        marginBottom: "4px",
        //backgroundColor: "#fff",

        transition: "background-color 0.3s",
        "&:hover": {
          //boxShadow: "1px 1px 1px rgba(171, 168, 168, 0.51)", // Subtle hover shadow
          color: "rgba(105, 101, 101, 0.98)",
          ".remove-button": {
            display: "inline-block",
          },
        },

        // "&:hover": {
        //   backgroundColor: "#f5f5f5",
        //   ".remove-button": {
        //     display: "inline-block",
        //   },
        // },
      }}
      className="checklist-item"
    >
      <Box
        ref={dragRef}
        style={{ display: "flex", alignItems: "center", flexGrow: 1 }}
      >
        <Checkbox
          checked={item.completed}
          onChange={() => toggleItem(index)}
          size="sm"
          style={{ marginRight: "8px" }}
        />
        <Typography
          sx={{
            flexGrow: 1,
            marginLeft: "8px",
            borderRadius: "7px",
            fontSize: "12px",
          }}
        >
          {item.text}
        </Typography>
      </Box>
      {/* <IconButton
        variant="outlined"
        //className="remove-button"
        // sx={{ display: "none" }}
        onClick={() => removeItem(index)}
      >
        <DeleteForeverRoundedIcon />
      </IconButton> */}
    </Box>
  );
};

type TestResult = {
  result_value: string;
  comp_name: string;
  billing_header_id: number;
  uom: string;
  ssn: string;
  billingDate: string;
  comm_itm_id: number;
};
type Inotes = {
  getData(): JSON;
  crearAll(): boolean;
};

const Hcs_ot_schedule_form_pre_ot_segment = React.forwardRef(
  (props: any, ref) => {
    const initValues = {
      from_booking_date: "",
      to_booking_date: null,
      dt_booking_date: new Date(),
      patient_condition: "",
      date_time_booking_time: new Date(),
      //  todo:added by sakshi
      chk_radiology: "",
      chk_pathology: "",
    };
  const noteRef = React.useRef<Inotes>(null);
    const date = new Date();
    console.log("todaydate", date);

    // !commented by sakshi!
    // const pathlogyEditorRef = React.useRef<ClassicEditor | any>(null);
    // const radiologyEditorRef = React.useRef<ClassicEditor | any>(null);
    /// const [isPathologyLoading, setIsPathologyLoading] = React.useState(false);

    const [isRadiologyLoading, setIsRadiologyLoading] = React.useState(false);

    const formMethods = useForm({
      defaultValues: initValues,
    });
    const [sectionProperties, setSectionProperty] = React.useState({
      isPathlogyEditorLoaded: false,
    });
    const [pathologyDetails, setPathologyDetails] = React.useState<
      TestResult | any
    >();
    const [radiologyDetails, setRadiologyDetails] = React.useState<
      TestResult | any
    >();
    const [segmentProperties, setsegmentPropertiese] = React.useState({
      isloading: false,
      isdisable: false,
    });
    const [ssn, setSsn] = React.useState("");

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

    const [isPathologyLoading, setIsPathologyLoading] = React.useState(false);
      const [items, setItems] = React.useState<ChecklistItem[]>([]);

    React.useEffect(() => {
      let vGetValue = getValues();
      setSsn(props?.otSSN);
      reset({
        ...vGetValue,
        dt_booking_date: props?.checkin_date_time
          ? new Date(props?.checkin_date_time)
          : new Date(),
        patient_condition: props?.pre_ot_patient_condition ?? "",
        //date_time_booking_time: new Date(Date.parse(`1970-01-01 ${props?.checkin_date_time}`)),
        date_time_booking_time: props?.ot_checkin_time
          ? new Date(props?.ot_checkin_time)
          : new Date(),
      });
      if (props?.ot_status === "STARTING" || props?.ot_status === "COMPLETED") {
        setsegmentPropertiese((prev) => ({ ...prev, isdisable: true }));
      }

      console.log("props?.checkin_date_time", props?.checkin_date_time);
    }, [
      props?.pre_ot_patient_condition,
      props?.checkin_date_time,
      props?.Pathology_result,
      props?.setSsn,
      props?.ot_status,
    ]);

    React.useEffect(() => {
      if (ssn && ssn != "") {
        searchPathologyDetails(ssn);
      }
    }, [ssn, sectionProperties.isPathlogyEditorLoaded]);
    React.useEffect(() => {
      if (ssn && ssn != "") {
        getRadiologytResult(ssn);
      }
    }, [ssn, sectionProperties.isPathlogyEditorLoaded]);

    const searchPathologyDetails = async (ssn: string) => {
      //check
      setIsPathologyLoading(true);

      const from_date = getValues("from_booking_date")
        ? getValues("from_booking_date")
        : "1990-01-01 00:00:00";
      const to_date = getValues("to_booking_date")
        ? watch("to_booking_date")
        : new Date();
      let res = await GetPathologyNumericResultsEP(
    props?.otSSN ?? ssn as string,
        0,
        // format(parseISO(from_date), 'yyyy-MM-dd HH:mm:ss'),
        format(new Date(from_date), "yyyy-MM-dd HH:mm:ss"),
        // format(parseISO(to_date as unknown as string), "yyyy-MM-dd HH:mm:ss"), true, 5, 1)
        format(new Date(), "yyyy-MM-dd HH:mm:ss"),
        true,
        5,
        1
      );

      let results: IPathologyNumericResults[] = res?.data;
      let htmlContent = "";
      results?.map((result: IPathologyNumericResults) => {
        htmlContent +=
          "<span style='color: black;'> <b>" + result.billingDate + "-  </b>";
        result?.details.map((testDetails: TestResultDetail) => {
          htmlContent += testDetails.result + "; </span> ";
        });
        htmlContent += "<br/>";
      });
      setValue("chk_pathology", htmlContent);
      // insertHtmlPathology(htmlContent);
      setIsPathologyLoading(false);
    };

    // !commented by sakshi!
    // const insertHtmlPathology = (htmlTag: string) => {
    //   let editor = pathlogyEditorRef?.current;

    //   if (editor) {
    //     editor?.editing.view.focus();
    //     editor?.model.change(() => {
    //       const htmlDP = editor.data.processor;
    //       const viewFragment = htmlDP.toView(htmlTag);
    //       const modelFragment = editor.data.toModel(viewFragment);
    //       editor.model.insertContent(modelFragment);
    //     });
    //   }
    // };

    const getRadiologytResult = async (ssn: string) => {
      setIsRadiologyLoading(true);
      let res = await GetRadiologyNumericResultsEP(
      props?.otSSN ?? ssn as string,
        0,
        format(parseISO("1990-01-01 00:00:00"), "yyyy-MM-dd HH:mm:ss"),
        format(new Date(), "yyyy-MM-dd HH:mm:ss"),
        true,
        5,
        1
      );

      let data: IRadiologyResult[] = res?.data;

      let radiologyHtmlContent = "";

      data?.map((results: IRadiologyResult) => {
        radiologyHtmlContent += results.result_value;
      });

      // insertHtmlRadiology(radiologyHtmlContent); // !commented by sakshi!
      setValue("chk_radiology", radiologyHtmlContent);
      setIsRadiologyLoading(false);
    };

    // !commented by sakshi!
    // const insertHtmlRadiology = (htmlTag: string) => {
    //   let editor = radiologyEditorRef?.current;

    //   if (editor) {
    //     editor?.editing.view.focus();
    //     editor?.model.change(() => {
    //       const htmlDP = editor.data.processor;
    //       const viewFragment = htmlDP.toView(htmlTag);
    //       const modelFragment = editor.data.toModel(viewFragment);
    //       editor.model.insertContent(modelFragment);
    //     });
    //   }
    // };
    console.log("checkin_date_time", props?.checkin_date_time);
    React.useImperativeHandle(
      ref,
      () => ({
        getData: async () => {
          var param = null;
          const ex_date = getValues();
          var notesDetails: any = await noteRef.current?.getData();

          await handleSubmit(
            (param1: any) => {
              // radiologyEditorRef;

              param = {
                ...param1,
          notesDetails:notesDetails?.notes,

                // !commented by sakshi!
                // pathology_result: pathlogyEditorRef.current.getData(),
                // radiology_result: radiologyEditorRef.current.getData(),

                // todo:added by sakshi
                radiology_result: getValues("chk_radiology"),
                pathology_result: getValues("chk_pathology"),

                date_time_booking_time: ex_date?.date_time_booking_time
                  ? ex_date?.date_time_booking_time?.toLocaleTimeString()
                  : ex_date?.date_time_booking_time,
                dt_booking_date: format(
                  getValues("dt_booking_date") as Date,
                  "yyyy/MM/dd 00:00:00.000"
                ),

                ...{
                  // values,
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
       const removeItem = (index: number) => {
      setItems(items.filter((_, i) => i !== index));
    };
    const toggleItem = (index: number) => {
      const updatedItems = items.map((item, i) =>
        i === index ? { ...item, completed: !item.completed } : item
      );
      setItems(updatedItems);
    };

    const moveItem = (fromIndex: number, toIndex: number) => {
      const updatedItems = Array.from(items);
      const [movedItem] = updatedItems.splice(fromIndex, 1);
      updatedItems.splice(toIndex, 0, movedItem);
      setItems(updatedItems);
    };
    const column = props.columnRules?.columns;
    const column1 = props.columnRules1;
    const column2 = props.columnRules2;
    const column3 = props.columnRules3;
    console.log("column1", props.columnRules1)
    console.log("NOTELIST",props?.NOTELIST)
    //const  pre_ot_NOTELIST= props?.NOTELIST

    return (
      <React.Fragment>
        <FormProvider {...formMethods}>
          <Grid
            container
            bgcolor={"inherit"}
            sx={containerSpacing2CSS}
            padding={"5px"}
          >
            {column?.dt_checkin_date_time?.column_visibility && (
              <Grid xs={6} sm={3.1}>
                <DatePickerRF //formControlSx={{ width: '130px' }}
                  name="dt_booking_date"
                  label={column?.dt_checkin_date_time?.column_display_name_1}
                  minDate={new Date()}
                  disabled={segmentProperties?.isdisable}
                ></DatePickerRF>
              </Grid>
            )}
            {column?.dt_checkin_time?.column_visibility && (
              <Grid xs={6} sm={2.7} lg={3.2}>
                <TimePickerRF
                  // sx={{
                  //   borderRadius: "5px",
                  // }}
                  name="date_time_booking_time"
                  label={column?.dt_checkin_time?.column_display_name_1}
                  disabled={segmentProperties?.isdisable}
                ></TimePickerRF>
              </Grid>
            )}
            {column?.txt_pre_ot_patient_condition?.column_visibility && (
              <Grid xs={12} sm={6.2} lg={5.5}>
                <TextAreaRF
                  label={
                    column?.txt_pre_ot_patient_condition?.column_display_name_1
                  }
                  name="patient_condition"
                  disabled={segmentProperties?.isdisable}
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
                                  <Hcs_ot_process_day_pre_ot_notes_segment
                                    ref={noteRef}
                                   // columnRules={segmentColValues?.tab_ot_check_list}
                                    NOTELIST={props?.NOTELIST ?? []}
                                  ></Hcs_ot_process_day_pre_ot_notes_segment>
                                </Grid>
                              </LayoutSet2>
                            </Grid>
                          {/* )} */}

            {/* <Grid container  sx={{ ...containerSpacing1CSS }}>
              <Grid xs={12}>
                   <DndProvider backend={HTML5Backend}>
                        <div>
                          <style>
                            {`
                            .checklist-item:hover {
                              background-color: #f5f5f5;
                            }
                          `}
                          </style>
                          <List>
              {props?.groupedCheckList?.map((item: any, index: number) => (
                
              

                   <DraggableItem
                key={index}
                index={index}
                item={item}
                moveItem={moveItem}
                toggleItem={toggleItem}
                removeItem={removeItem}
              />

              ))}
                              </List>
                      </div>
                    </DndProvider>
                    </Grid>
            </Grid> */}
            {column1?.tab_visibility && (
              <Grid xs={12}>
                <LayoutSet2 title={column1?.tab_display_name_1}>
                  <Grid container rowGap={1}>
                    <Grid xs={4} sm={3.4} md={4}>
                      <Stack direction={"row"} columnGap={0.5}>
                        <DatePickerRF
                          formControlSx={{
                            width: { xs: "120px", sm: "130px" },
                          }}
                          name="from_booking_date"
                          disabled={segmentProperties?.isdisable}
                        ></DatePickerRF>
                        <DatePickerRF
                          formControlSx={{
                            width: { xs: "120px", sm: "130px" },
                          }}
                          disabled={segmentProperties?.isdisable}
                          name="to_booking_date"
                        ></DatePickerRF>

                        <IconButton
                          onClick={() => {
                            searchPathologyDetails(ssn);
                          }}
                          variant="outlined"
                          sx={{
                            minHeight: "1.3rem",
                            width: "20px",
                            marginLeft: "5px",
                          }}
                          disabled={segmentProperties?.isdisable}
                          size="sm"
                        >
                          <SearchIcon sx={{ ...iconSize_15px }} />
                        </IconButton>
                      </Stack>
                    </Grid>

                    <Grid xs={12} sm={12}>
                      <CKEditorClientRF
                        label={"Patholgy"}
                        // title={columns?.term_notes?.column_tool_tip ?? ''}
                        name="chk_pathology"
                        disabled={segmentProperties?.isdisable}
                      ></CKEditorClientRF>
                      {/* TODO: !commented by sakshi! */}
                      {/* <CKEditorRF
                        isHeaderLess={true}
                        onReady={(editor: ClassicEditor) => {
                          pathlogyEditorRef.current = editor;
                          setSectionProperty({
                            ...sectionProperties,
                            isPathlogyEditorLoaded: true,
                          });
                        }}
                      ></CKEditorRF> */}
                    </Grid>
                  </Grid>
                </LayoutSet2>
              </Grid>
            )}
            {column2?.tab_visibility && (
              <Grid xs={12}>
                <LayoutSet2 title={column2?.tab_display_name_1}>
                  <Grid container rowGap={1}>
                    <Grid xs={4} sm={3.4} md={4}>
                      <Stack direction={"row"} columnGap={0.5}>
                        <DatePickerRF
                          formControlSx={{
                            width: { xs: "120px", sm: "130px" },
                          }}
                          name="radiology_from_booking_date"
                          disabled={segmentProperties?.isdisable}
                        ></DatePickerRF>
                        <DatePickerRF
                          formControlSx={{
                            width: { xs: "120px", sm: "130px" },
                          }}
                          name="radiology_to_booking_date"
                          disabled={segmentProperties?.isdisable}
                        ></DatePickerRF>

                        <IconButton
                          onClick={() => {
                            getRadiologytResult(ssn);
                          }}
                          variant="outlined"
                          disabled={segmentProperties?.isdisable}
                          sx={{
                            minHeight: "1.3rem",
                            width: "20px",
                            marginLeft: "5px",
                          }}
                          size="sm"
                        >
                          <SearchIcon sx={{ ...iconSize_15px }} />
                        </IconButton>
                      </Stack>
                    </Grid>

                    <Grid xs={12} sm={12}>
                      <CKEditorClientRF
                        label={"Radiology"}
                        // title={columns?.term_notes?.column_tool_tip ?? ''}
                        name="chk_radiology"
                        disabled={segmentProperties?.isdisable}
                      ></CKEditorClientRF>
                      {/* TODO: !commented by sakshi! */}
                      {/* <CKEditorRF
                        isHeaderLess={true}
                        onReady={(editor: ClassicEditor) => {
                          radiologyEditorRef.current = editor;
                        }}
                      >
                      </CKEditorRF> */}
                    </Grid>
                    {column3?.tab_visibility && (
                      <Grid xs={12} sm={12}>
                        {/* <FormLabelAT>{column3?.tab_display_name_1}</FormLabelAT> */}
                        {/* <RadioGroup sx={{ marginTop: '5px' }} size="sm" defaultValue="medium" name="radio-buttons-group">
                    <Radio value="primary" label="Check-1" />
                    <Radio value="neutral" label="Check-1" />
                    <Radio value="danger" label="Check-1" />
                    <Radio value="success" label="Check-1" />
                    <Radio value="warning" label="Check-1" />
                  </RadioGroup> */}
                        {/* <Box paddingTop={"10px"} >

                    {checkList.map((item, index) => ( */}

                        <Box
                          // key={index}
                          //    direction={"row"}
                          //    borderRadius={2}
                          //    boxShadow={2}
                          //    alignItems="center"

                          //  maxWidth={"50px"}
                          display={"flex"}
                          // alignItems={"center"}
                          //maxWidth={"20px"}
                          justifyItems={"center"}
                          //width={"300px"}
                          //  flexDirection={"row"}

                          //overflow={"break-word"}
                          // sx={{wordBreak:"break-all"}}
                        >
                          {/* <Checkbox size="sm" sx={{ marginRight: 1 }} id={`checkbox-${index}`}></Checkbox>
                        <FormLabelAT htmlFor={`checkbox-${index}`} > {item.Name ?? ""}</FormLabelAT> */}

                          {/* <Checkbox size="sm"></Checkbox> */}
                          {/* <FormLabelAT  > {"Check-1"}</FormLabelAT> */}

                          {/* <label   > {item.Name ?? ""}</label> */}

                          {/* <label   > {item.Name ?? ""}</label> */}
                        </Box>
                        {/* ))}
                  </Box> */}
                      </Grid>
                    )}
                  </Grid>
                </LayoutSet2>
              </Grid>
            )}
          </Grid>
        </FormProvider>
      </React.Fragment>
    );
  }
);

export default React.memo(Hcs_ot_schedule_form_pre_ot_segment);

Hcs_ot_schedule_form_pre_ot_segment.displayName =
  "Hcs_ot_schedule_form_pre_ot_segment";
