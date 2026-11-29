//@ts-nocheck
//@ts-ignore

"use client";
import {
  containerSpacing2CSS,
  CSSListTextStyleTitle1,
  CSSMinWidthForName,
  CSSTableHeader1,
} from "@acutech_appearance/customStyle";
import * as React from "react";
import LayoutSet2 from "../../../../_Layouts/LayoutSet2";
import { OverridableStringUnion } from "@mui/types";
import { SxProps } from "@mui/joy/styles/types";
import {
  ChipPropsColorOverrides,
  ChipPropsSizeOverrides,
  VariantProp,
  ChipPropsVariantOverrides,
  ChipSlotsAndSlotProps,
  ColorPaletteProp,
  Grid,
  Sheet,
  Box,
  Chip,
  Stack,
  Accordion,
  AccordionSummary,
  Typography,
  AccordionDetails,
  Option,
  Checkbox,
  ListDivider,
  useTheme,
  Table,
  Avatar,
  ListItemDecorator,
  Button,
  Input,
  Tooltip,
} from "@mui/joy";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import _ from "lodash";
import InputRF from "@acutech_lib/InputRF";
import TextAreaRF from "@acutech_lib/TextAreaRF";
import CKEditorClientRF from "@acutech_lib/CKEditorClientRF";
import SelectRF from "@acutech_lib/SelectRF";

import {
  IDoctors,
  IHeaderData,
  ITabularData,
  ITabularDataDetails,
  ITabularLine,
} from "./Idms_pathology_test_result_entry_sec";
import { AnimatePresence, motion } from "framer-motion";
import { AV_flipUpMap } from "@acutech_utils/AnimationVariant";
import {
  FieldErrors,
  FormProvider,
  useFieldArray,
  useForm,
  useFormContext,
} from "react-hook-form";
import { toast } from "react-toastify";
import Dms_pathology_tabular_table_content_seg, {
  IField,
} from "./dms_pathology_tabular_table_content_seg";
import CheckboxRF from "@acutech_lib/CheckboxRF";
import TimePickerRF from "@acutech_lib/TimePickerRF";
import DatePickerRF from "@acutech_lib/DatePickerRF";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import TimeAgo from "javascript-time-ago";
import ReactTimeAgo from "react-time-ago";
import en from "javascript-time-ago/locale/en.json";
TimeAgo.addLocale(en);
export interface ITabular {
  id: number;
  row_position: string;
  column_position: string;
  is_editable: boolean;
  font_style: string;
  value: string;
  isRequired: boolean;
}
export interface ITabularTest {
  chk_box: boolean;
  component_name: string;
  test_type: string;
  ddl_pathologist: string;
  status: string;
  category: string;
  dt_report_date: Date | string;
  dt_report_time: string;
  current_result: {
    txt_description: string;
    txt_remark: string;
    instruction_type: string;
    caption: string;
    tabular_lines: ITabular[];
  };
  last_result: {
    txt_description: string;
    txt_remark: string;
    instruction_type: string;
    caption: string;
    tabular_lines: ITabular[];
    entered_by: string;
    machine_item_code: string;
    machine_name: string;
  };
}

interface ITableHeaderAndBodyProps {
  cItem?: ITabularTest;
  rindex?: number;
}

interface IProps {
  FilterTabularData: ITabularDataDetails[];
  doctorsData: IDoctors[];
  chkCheckboxValue: boolean;
  edit: boolean;
  showHideApprovalStatus: boolean;
  pathologist1Watch: string;
}
export interface IData {
  tabular_data: ITabularDataDetails[];
}
export type ITabularDataRef = {
  getData(): IField[];
};

const chipVarCol: (arg0: string) =>
  | (React.JSX.IntrinsicAttributes & {
      component: React.ElementType<keyof React.JSX.IntrinsicElements>;
    } & ChipSlotsAndSlotProps & {
        children?: React.ReactNode;
        color?:
          | OverridableStringUnion<ColorPaletteProp, ChipPropsColorOverrides>
          | undefined;
        disabled?: boolean | undefined;
        endDecorator?: React.ReactNode;
        onClick?: React.MouseEventHandler<HTMLButtonElement> | undefined;
        size?:
          | OverridableStringUnion<"sm" | "md" | "lg", ChipPropsSizeOverrides>
          | undefined;
        startDecorator?: React.ReactNode;
        sx?: SxProps | undefined;
        variant?:
          | OverridableStringUnion<VariantProp, ChipPropsVariantOverrides>
          | undefined;
      } & Omit<
        Record<string, unknown>,
        | "disabled"
        | "children"
        | "color"
        | "sx"
        | "onClick"
        | "size"
        | "variant"
        | keyof ChipSlotsAndSlotProps
        | "endDecorator"
        | "startDecorator"
      >)
  | {} = (txt_status: string) => {
  switch (txt_status) {
    case "PENDING":
      return { variant: "soft", color: "primary" };
    case "APPROVED":
      return { variant: "solid", color: "success" };
    case "DIS-APPROVED":
      return { variant: "soft", color: "danger" };

    case "Sample Awaited":
      return { variant: "soft", color: "neutral" };
    case "Sample Collected":
      return { variant: "soft", color: "warning" };
    case "Partial Saved":
      return { variant: "outlined", color: "success" };
    case "Saved":
      return { variant: "soft", color: "primary" };

    default:
      return { variant: "soft", color: "success" };
  }
};

const Dms_pathology_tabluar_seg = ({
  ref,
  ...props
}: IProps & {
  ref: React.RefObject<unknown>;
}) => {
  const [showDept, setShowDept] = React.useState(0);
  const [stripe, setStripe] = React.useState("odd");
  // React.useEffect(() => {
  //   if (showDept === 0) {
  //     setTimeout(() => {
  //       setShowDept(1);
  //     }, 4000);
  //   }
  //   if (showDept === 1) {
  //     setTimeout(() => {
  //       setShowDept(0);
  //     }, 4000);
  //   }
  // }, [showDept]);
  const initValues = {};
  const formMethods = useForm<IData>({
    mode: "onBlur",
    defaultValues: initValues,
  });

  const {
    getValues,
    reset,
    resetField,
    handleSubmit,
    watch,
    setValue,
    control,
    register,
    formState: { isValid: fromIsValid },
  } = formMethods;
  const { fields: tabular_data, update: updateProgress } = useFieldArray({
    control,
    name: "tabular_data",
  });
  console.log("tabular_data", tabular_data);
  React.useEffect(() => {
    if (props.FilterTabularData) {
      setValue("tabular_data", props.FilterTabularData);
    } else {
      reset();
    }
  }, [props.FilterTabularData]);
  const TabularDataRef = React.useRef<ITabularDataRef>(null);
  const pathoName = props?.doctorsData;
  React.useImperativeHandle(ref, () => ({
    getData: async () => {
      let params: {
        tabular_data: ITabularDataDetails[];
      } = { tabular_data: [] };

      await handleSubmit((param: IData) => {
        const vDiease = param.tabular_data;

        params = { tabular_data: vDiease };

        console.log("params--44", params);
      })();

      return params;
    },
  }));

  const [disable, setDisable] = React.useState(false);

  React.useEffect(() => {
    if (
      tabular_data &&
      tabular_data[0]?.pending_status?.toUpperCase() === "APPROVED"
    ) {
      setDisable(true);
    } else if (props?.edit) {
      setDisable(props?.edit);
    } else {
      setDisable(false);
    }
  }, [tabular_data, props?.edit]);
  React.useEffect(() => {
    if (props?.chkCheckboxValue === true) {
      tabular_data?.map((x, ind) =>
        setValue(`tabular_data.${ind}.chk_checkbox`, true),
      );
    } else if (props?.chkCheckboxValue === false) {
      tabular_data?.map((x, ind) =>
        setValue(`tabular_data.${ind}.chk_checkbox`, false),
      );
    }
    if (props?.pathologist1Watch) {
      tabular_data?.map((x, ind) =>
        setValue(
          `tabular_data.${ind}.ddl_pathologist`,
          props?.pathologist1Watch ?? "",
        ),
      );
    }
  }, [props?.chkCheckboxValue, props?.pathologist1Watch]);
  return (
    <React.Fragment>
      <FormProvider {...formMethods}>
        {tabular_data.map((data: ITabularDataDetails, index: number) => {
          const watchReportDate = watch(`tabular_data.${index}.report_date`);
          return (
            <Grid xs={12} sm={12} md={12} key={data?.billing_line_id}>
              <LayoutSet2
                title={
                  <Stack
                    about={"accordionToolbarContainer"}
                    sx={CSSMinWidthForName}
                  >
                    <CheckboxRF
                      name={`tabular_data.${index}.chk_checkbox`}
                      label={data.item_name}
                    ></CheckboxRF>
                    <SelectRF
                      name={`tabular_data.${index}.ddl_pathologist`}
                      startDecorator={
                        <Typography level="body-sm">Pathologist</Typography>
                      }
                      placeholder={"Pathologist"}
                      disabled={disable && data?.save_status_value === "SAVED"}
                    >
                      {pathoName.map((data, index) => (
                        <Option
                          key={data?.employee_id}
                          value={data.employee_id}
                        >
                          {data.Name}
                        </Option>
                      ))}
                    </SelectRF>
                  </Stack>
                }
                toolbarSx={{ flexGrow: 1 }}
                toolbar={
                  <Stack
                    direction="row"
                    sx={{
                      width: "100%",
                      justifyContent: "space-between",
                      alignItems: "center",
                      flexGrow: 1,
                      flexDirection: {
                        xs: "column",
                        sm: "row",
                        md: "row",
                        lg: "row",
                      },
                      gap: 0.5,
                    }}
                    about={"accordionToolbarContainer"}
                  >
                    <Stack direction="column" alignItems="start" spacing={0.2}>
                      <Tooltip
                        variant="outlined"
                        arrow
                        title={
                          <Box
                            sx={{
                              display: "flex",
                              flexDirection: "column",
                            }}
                          >
                            <Typography level="title-sm">
                              Collected:{" "}
                              {data?.sample_collection_date ? (
                                <ReactTimeAgo
                                  date={new Date(data?.sample_collection_date)}
                                  locale="en-US"
                                />
                              ) : (
                                ""
                              )}
                            </Typography>
                            <Typography level="title-sm">
                              Collected by: {data?.sample_collected_by}
                            </Typography>
                          </Box>
                        }
                      >
                        <Stack
                          sx={{
                            flexDirection: {
                              sm: "column",
                              md: "row",
                              lg: "row",
                            },
                          }}
                          alignItems="center"
                          spacing={0.2}
                        >
                          <Typography
                            sx={{
                              fontSize: "11px",
                              minWidth: "70px",
                              fontWeight: "bold",
                            }}
                          >
                            Sample Date :{" "}
                          </Typography>

                          <Typography
                            sx={{
                              fontSize: "11px",
                              minWidth: "90px",
                              fontWeight: "bold",
                            }}
                          >
                            {data?.sample_collection_date
                              ? new Date(
                                  data?.sample_collection_date,
                                ).toLocaleDateString("en-GB", {
                                  day: "2-digit",
                                  month: "2-digit",
                                  year: "numeric",
                                  hour: "2-digit",
                                  minute: "2-digit",
                                  hour12: false,
                                })
                              : ""}
                          </Typography>
                        </Stack>
                      </Tooltip>
                      <Stack
                        sx={{
                          flexDirection: {
                            sm: "column",
                            md: "row",
                            lg: "row",
                          },
                        }}
                        alignItems="start"
                        spacing={0.2}
                      >
                        <Typography
                          sx={{
                            fontSize: "11px",
                            minWidth: "70px",
                            fontWeight: "bold",
                          }}
                        >
                          Sample Type :{" "}
                        </Typography>

                        <Typography
                          sx={{
                            fontSize: "11px",
                            minWidth: "90px",
                            fontWeight: "bold",
                          }}
                        >
                          {data?.sample_type}
                        </Typography>
                      </Stack>
                    </Stack>
                    <Stack direction="column" alignItems="start" spacing={0.2}>
                      <Stack direction="row" alignItems="center" spacing={0.2}>
                        <Typography
                          sx={{
                            fontSize: "11px",
                            minWidth: "70px",
                            fontWeight: "bold",
                          }}
                        >
                          Report Date
                        </Typography>
                        <Typography
                          sx={{
                            fontSize: "11px",
                            minWidth: "5px",
                            fontWeight: "bold",
                          }}
                        >
                          :{" "}
                        </Typography>
                        <DatePickerRF
                          name={`tabular_data.${index}.report_date`}
                          maxDate={new Date()}
                          minDate={
                            data?.sample_collection_date
                              ? new Date(data?.sample_collection_date)
                              : data?.billing_date
                                ? new Date(data?.billing_date)
                                : undefined
                          }
                          disabled={
                            disable && data?.save_status_value === "SAVED"
                          }
                          sx={{ width: "130px" }}
                        />
                      </Stack>
                      <Stack direction="row" alignItems="center" spacing={0.2}>
                        <Typography
                          sx={{
                            fontSize: "11px",
                            minWidth: "70px",
                            fontWeight: "bold",
                          }}
                        >
                          Report Time
                        </Typography>
                        <Typography
                          sx={{
                            fontSize: "11px",
                            minWidth: "5px",
                            fontWeight: "bold",
                          }}
                        >
                          :{" "}
                        </Typography>
                        <TimePickerRF
                          name={`tabular_data.${index}.report_time`}
                          disabled={
                            disable && data?.save_status_value === "SAVED"
                          }
                          sx={{ width: "130px" }}
                          minTime={
                            data?.sample_collection_date && watchReportDate
                              ? new Date(
                                  data.sample_collection_date,
                                ).toDateString() ===
                                new Date(watchReportDate).toDateString()
                                ? new Date(data.sample_collection_date)
                                : data?.billing_date &&
                                    new Date(
                                      data.billing_date,
                                    ).toDateString() ===
                                      new Date(watchReportDate).toDateString()
                                  ? new Date(data.billing_date)
                                  : undefined
                              : undefined
                          }
                          maxTime={
                            watchReportDate &&
                            new Date(watchReportDate).toDateString() ===
                              new Date().toDateString()
                              ? new Date()
                              : undefined
                          }
                        />
                      </Stack>
                    </Stack>
                    <Stack>
                      <Chip
                        sx={{ minWidth: "73px", textAlign: "center" }}
                        variant="soft"
                      >
                        {data?.save_status_value === "SAVED"
                          ? "Saved"
                          : "Not Saved"}
                      </Chip>
                    </Stack>
                  </Stack>
                }
                sx={{
                  borderRadius: "5px",
                  border: "1px solid #64b5f67a",
                  boxShadow: "rgba(0, 0, 0)",
                }}
              >
                {data?.details?.map((x, dIndex) => (
                  <Grid
                    container
                    sx={containerSpacing2CSS}
                    key={x?.patient_test_tabular_id}
                  >
                    <Grid xs={12} sm={12}>
                      <LayoutSet1 title={"Current Status"}>
                        <Grid container spacing={2}>
                          <Grid xs={12}>
                            <Grid
                              container
                              sx={{
                                justifyContent: "center",
                                textAlign: "center",
                              }}
                            >
                              <FormLabelAT
                                sx={{
                                  fontWeight: "bold",
                                  color: "black",
                                  fontSize: "14px",
                                }}
                              >
                                {x?.table_caption}{" "}
                              </FormLabelAT>
                            </Grid>
                          </Grid>

                          <Grid container>
                            <Sheet sx={{ overflowX: "auto", p: 1 }}>
                              <Table
                                className="list_table"
                                stickyHeader
                                stripe={stripe}
                                sx={CSSTableHeader1}
                                borderAxis="both"
                              >
                                <Sheet sx={{ overflowX: "auto", p: 1 }}>
                                  <Dms_pathology_tabular_table_content_seg
                                    cItem={x.lines}
                                    ref={TabularDataRef}
                                    index={index}
                                    dIndex={dIndex}
                                    disable={
                                      disable &&
                                      data?.save_status_value === "SAVED"
                                    }
                                  />
                                </Sheet>
                              </Table>
                            </Sheet>
                            {data.is_special_instruction &&
                              data?.note_type === "textBox" && (
                                <Grid md={12} xs={12} sm={12}>
                                  <InputRF
                                    name={`tabular_data.${index}.current_result.txt_description`}
                                    label={"Discription"}
                                    disabled={
                                      disable &&
                                      data?.save_status_value === "SAVED"
                                    }
                                  ></InputRF>
                                </Grid>
                              )}
                            {data.is_special_instruction &&
                              data?.note_type === "textArea" && (
                                <Grid md={12} xs={12} sm={12}>
                                  <TextAreaRF
                                    name={`tabular_data.${index}.current_result.txt_description`}
                                    minRows={4}
                                    label={"Discription"}
                                    disabled={
                                      disable &&
                                      data?.save_status_value === "SAVED"
                                    }
                                  ></TextAreaRF>
                                </Grid>
                              )}
                            {data.is_special_instruction &&
                              data?.note_type === "ckEditor" && (
                                <Grid md={12} xs={12} sm={12}>
                                  <CKEditorClientRF
                                    name={`tabular_data.${index}.current_result.txt_description`}
                                    label={"Discription"}
                                    title={"Discription"}
                                    disabled={
                                      disable &&
                                      data?.save_status_value === "SAVED"
                                    }
                                  ></CKEditorClientRF>
                                </Grid>
                              )}
                            {data.is_special_instruction &&
                              data?.note_type_remarks === "textBox" && (
                                <Grid md={12} xs={12} sm={12}>
                                  <InputRF
                                    name={`tabular_data.${index}.current_result.txt_remark`}
                                    label={"Remarks"}
                                    disabled={
                                      disable &&
                                      data?.save_status_value === "SAVED"
                                    }
                                  ></InputRF>
                                </Grid>
                              )}
                            {data.is_special_instruction &&
                              data?.note_type_remarks === "textArea" && (
                                <Grid md={12} xs={12} sm={12}>
                                  <TextAreaRF
                                    name={`tabular_data.${index}.current_result.txt_remark`}
                                    minRows={4}
                                    label={"Remarks"}
                                    disabled={
                                      disable &&
                                      data?.save_status_value === "SAVED"
                                    }
                                  ></TextAreaRF>
                                </Grid>
                              )}
                            {data.is_special_instruction &&
                              data?.note_type_remarks === "ckEditor" && (
                                <Grid md={12} xs={12} sm={12}>
                                  <CKEditorClientRF
                                    name={`tabular_data.${index}.current_result.txt_remark`}
                                    label={"Remarks"}
                                    title={"Remarks"}
                                    disabled={
                                      disable &&
                                      data?.save_status_value === "SAVED"
                                    }
                                  ></CKEditorClientRF>
                                </Grid>
                              )}
                            <Grid sm={12}>
                              <CKEditorClientRF
                                name={`tabular_data.${index}.conclusion`}
                                label={"Conclusion"}
                                disabled={
                                  disable && data?.save_status_value === "SAVED"
                                }
                                isHeaderLess={true}
                              ></CKEditorClientRF>
                            </Grid>
                          </Grid>
                        </Grid>
                      </LayoutSet1>
                    </Grid>
                    {/* <Grid xs={12} sm={6}>
                      <LayoutSet1 title={"Last Result"}>
                        <Grid container spacing={2}>
                          <Grid xs={12}>
                            <Grid
                              container
                              sx={{
                                justifyContent: "center",
                                textAlign: "center",
                              }}
                            >
                              <FormLabelAT
                                sx={{
                                  fontWeight: "bold",
                                  color: "black",
                                  fontSize: "14px",
                                }}
                              >
                                {data?.last_result?.caption}{" "}
                              </FormLabelAT>
                            </Grid>
                          </Grid>

                          <Grid container>
                            <Sheet sx={{ overflowX: "auto", p: 1 }}>
                              <Table
                                className="list_table"
                                stickyHeader
                                stripe={stripe}
                                sx={CSSTableHeader1}
                                borderAxis="both"
                              >
                                <Sheet sx={{ overflowX: "auto", p: 1 }}>
                                  <Dms_pathology_tabular_table_content_seg
                                    cItem={data?.last_result?.tabular_lines}
                                    ref={TabularDataRef}
                                    rindex={index}
                                    disabled={true}
                                  />
                                </Sheet>
                              </Table>
                            </Sheet>
                            {data?.last_result?.instruction_type ===
                              "textBox" && (
                              <Grid md={12} xs={12} sm={12}>
                                <InputRF
                                  name={`tabular_data.${index}.last_result.txt_description`}
                                  label={"Discription"}
                                  disabled
                                ></InputRF>
                              </Grid>
                            )}
                            {data?.last_result?.instruction_type ===
                              "textArea" && (
                              <Grid md={12} xs={12} sm={12}>
                                <TextAreaRF
                                  name={`tabular_data.${index}.last_result.txt_description`}
                                  minRows={4}
                                  label={"Discription"}
                                  disabled
                                ></TextAreaRF>
                              </Grid>
                            )}
                            {data?.last_result?.instruction_type ===
                              "ckEditor" && (
                              <Grid md={12} xs={12} sm={12}>
                                <CKEditorClientRF
                                  name={`tabular_data.${index}.last_result.txt_description`}
                                  label={"Discription"}
                                  disabled
                                  title={"Discription"}
                                ></CKEditorClientRF>
                              </Grid>
                            )}
                            {data?.last_result?.instruction_type ===
                              "textBox" && (
                              <Grid md={12} xs={12} sm={12}>
                                <InputRF
                                  name={`tabular_data.${index}.last_result.txt_remark`}
                                  label={"Remarks"}
                                  disabled
                                ></InputRF>
                              </Grid>
                            )}
                            {data?.last_result?.instruction_type ===
                              "textArea" && (
                              <Grid md={12} xs={12} sm={12}>
                                <TextAreaRF
                                  name={`tabular_data.${index}.last_result.txt_remark`}
                                  minRows={4}
                                  disabled
                                  label={"Remarks"}
                                ></TextAreaRF>
                              </Grid>
                            )}
                            {data?.last_result?.instruction_type ===
                              "ckEditor" && (
                              <Grid md={12} xs={12} sm={12}>
                                <CKEditorClientRF
                                  name={`tabular_data.${index}.last_result.txt_remark`}
                                  label={"Remarks"}
                                  disabled
                                  title={"Remarks"}
                                ></CKEditorClientRF>
                              </Grid>
                            )}
                            <Grid
                              md={12}
                              xs={12}
                              sm={12}
                              sx={{
                                display: "flex",
                                alignSelf: "flex-end",
                                whiteSpace: "nowrap",
                              }}
                            >
                              <Stack
                                direction="row"
                                alignItems="center"
                                spacing={1}
                              >
                                <Typography
                                  sx={{
                                    fontSize: "11px",
                                    minWidth: "90px",
                                    fontWeight: "bold",
                                  }}
                                >
                                  Entered By{" "}
                                </Typography>
                                <Typography
                                  sx={{
                                    fontSize: "11px",
                                    minWidth: "5px",
                                    fontWeight: "bold",
                                  }}
                                >
                                  :{" "}
                                </Typography>
                                <Stack
                                  direction={"column"}
                                  style={{ textAlign: "start" }}
                                >
                                  <Box
                                    sx={{
                                      display: "inline-flex",
                                      justifyContent: "start",
                                      marginTop: "-4px",
                                      marginBottom: "2px",
                                    }}
                                    px={1}
                                  >
                                    <Avatar
                                      size="sm"
                                      aria-label="Username"
                                      sx={{
                                        background: "#556cd6",
                                        width: 16,
                                        height: 16,
                                        fontSize: "0.7rem",
                                        color: "white",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                      }}
                                    >
                                      {data?.last_result?.entered_by?.charAt(3)}
                                    </Avatar>
                                    <Stack
                                      display="flex"
                                      pl={0.5}
                                      alignItems="flex-start"
                                      justifyContent="center"
                                      spacing={0.2}
                                    >
                                      <Typography
                                        color="danger"
                                        sx={{
                                          fontSize: {
                                            xs: "0.715rem",
                                            sm: "0.715rem",
                                          },
                                          fontWeight: "bold",
                                        }}
                                        lineHeight={1.3}
                                      >
                                        {data?.last_result?.entered_by}
                                      </Typography>
                                    </Stack>
                                  </Box>
                                </Stack>
                              </Stack>
                            </Grid>
                            <Grid
                              sm={12}
                              md={12}
                              xs={12}
                              sx={{
                                display: "flex",
                                alignSelf: "flex-end",
                                whiteSpace: "nowrap",
                              }}
                            >
                              <Stack
                                direction="row"
                                alignItems="center"
                                spacing={1}
                              >
                                <Typography
                                  sx={{
                                    fontSize: "11px",
                                    minWidth: "90px",
                                    fontWeight: "bold",
                                  }}
                                >
                                  Machine Details{" "}
                                </Typography>
                                <Typography
                                  sx={{
                                    fontSize: "11px",
                                    minWidth: "5px",
                                    fontWeight: "bold",
                                  }}
                                >
                                  :{" "}
                                </Typography>
                                <Stack
                                  direction={"column"}
                                  style={{ textAlign: "start" }}
                                >
                                  <Box
                                    sx={{
                                      display: "inline-flex",
                                      justifyContent: "start",
                                      marginTop: "-4px",
                                      marginBottom: "2px",
                                    }}
                                    px={1}
                                  >
                                    <Stack
                                      display="flex"
                                      pl={0.5}
                                      alignItems="flex-start"
                                      justifyContent="center"
                                      spacing={0.2}
                                    >
                                      <Typography
                                        color="danger"
                                        sx={{
                                          fontSize: {
                                            xs: "0.715rem",
                                            sm: "0.715rem",
                                          },
                                          fontWeight: "bold",
                                        }}
                                        lineHeight={1.3}
                                      >
                                        {data?.last_result?.machine_name}
                                      </Typography>

                                      <Box
                                        lineHeight={0.5}
                                        sx={{
                                          display: "flex",
                                          flexDirection: "row",
                                          justifyContent: "center",
                                        }}
                                      >
                                        <Typography
                                          color="neutral"
                                          lineHeight={0.5}
                                          level="title-md"
                                          sx={{
                                            fontSize: {
                                              xs: "0.685rem",
                                              sm: "0.685rem",
                                            },
                                          }}
                                        >
                                          {data?.last_result?.machine_item_code}
                                        </Typography>
                                      </Box>
                                    </Stack>
                                  </Box>
                                </Stack>
                              </Stack>
                            </Grid>
                          </Grid>
                        </Grid>
                      </LayoutSet1>
                    </Grid> */}
                  </Grid>
                ))}
              </LayoutSet2>
            </Grid>
          );
        })}
      </FormProvider>
    </React.Fragment>
  );
};
export default React.memo(Dms_pathology_tabluar_seg);
Dms_pathology_tabluar_seg.displayName = "Dms_pathology_tabluar_seg";
