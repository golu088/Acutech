//@ts-nocheck
//@ts-ignore

"use client";
import {
  containerSpacing2CSS,
  CSSMinWidthForName,
} from "@acutech_appearance/customStyle";
import { SxProps } from "@mui/joy/styles/types";
import * as React from "react";
import { FormProvider, useFieldArray, useForm } from "react-hook-form";
import {
  ChipPropsColorOverrides,
  ChipPropsSizeOverrides,
  VariantProp,
  ChipPropsVariantOverrides,
  ChipSlotsAndSlotProps,
  ColorPaletteProp,
  Grid,
  Sheet,
  Chip,
  Stack,
  Checkbox,
  useTheme,
  Box,
  Button,
  Typography,
  Tooltip,
  Option,
  Avatar,
} from "@mui/joy";
import { OverridableStringUnion } from "@mui/types";
import {
  IDoctors,
  IHeaderData,
  IHorizontalNumTextDataRef,
  INumericSizeData,
  INumericTextBillingData,
  INumericTextLineData,
  INumTextData,
  IVerticalNumTextDataRef,
} from "./Idms_pathology_test_result_entry_sec";
import LayoutSet2 from "../../../../_Layouts/LayoutSet2";
import Dms_pathology_numeric_text_horizontal_seg from "./dms_pathology_numeric_text_horizontal_seg";
import Dms_pathology_numeric_text_vertical_seg from "./dms_pathology_numeric_text_vertical_seg";
import InputRF from "@acutech_lib/InputRF";
import TextAreaRF from "@acutech_lib/TextAreaRF";
import CKEditorClientRF from "@acutech_lib/CKEditorClientRF";
import SelectRF from "@acutech_lib/SelectRF";
import { useMediaQuery } from "@mui/material";
import CheckboxRF from "@acutech_lib/CheckboxRF";
import DatePickerRF from "@acutech_lib/DatePickerRF";
import TimePickerRF from "@acutech_lib/TimePickerRF";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import TimeAgo from "javascript-time-ago";
import ReactTimeAgo from "react-time-ago";
import en from "javascript-time-ago/locale/en.json";

TimeAgo.addLocale(en);
interface IProps {
  doctorsData: IDoctors[];
  chkCheckboxValue: boolean;
  NumericSampleData: INumericTextBillingData[];
  edit: boolean;
  showHideApprovalStatus: boolean;
  pathologist1Watch: string;
}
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
    case "DISAPPROVED":
      return { variant: "soft", color: "danger" };
    case "SAMPLE_AWAITED":
      return { variant: "soft", color: "neutral" };
    case "SAMPLE_COLLECTED":
      return { variant: "soft", color: "warning" };
    case "PARTIAL_SAVED":
      return { variant: "outlined", color: "success" };
    case "SAVED":
      return { variant: "soft", color: "primary" };
    default:
      return { variant: "soft", color: "success" };
  }
};
const Dms_pathology_numreic_text_seg = ({
  ref,
  ...props
}: IProps & {
  ref: React.RefObject<unknown>;
}) => {
  const theme = useTheme();
  const md = useMediaQuery(theme.breakpoints.up("md"));
  const sm = useMediaQuery(theme.breakpoints.up("sm"));
  const xs = useMediaQuery(theme.breakpoints.up("xs"));
  let showBig = false;
  let showSmall = false;
  if (md === true) {
    showBig = true;
  } else if (md === false && sm === true) {
    showSmall = true;
  } else if (md === false && sm === false && xs === true) {
    showSmall = true;
  }

  const initValues = {};
  const formMethods = useForm<INumTextData>({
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

  const { fields: numeric_text } = useFieldArray({
    control,
    name: "numeric_text",
  });
  React.useEffect(() => {
    if (props.NumericSampleData && props.NumericSampleData?.length > 0) {
      setValue("numeric_text", props.NumericSampleData);
    } else {
      reset();
    }
  }, [props?.NumericSampleData]);
  console.log("NumericSampleData--", props?.NumericSampleData);

  const horizontalNumTextDataRef =
    React.useRef<IHorizontalNumTextDataRef>(null);
  React.useImperativeHandle(ref, () => ({
    getData: async () => {
      let params: INumericTextBillingData[] = [];

      await handleSubmit((param: INumTextData) => {
        const vDiease = param.numeric_text;

        params.push(...vDiease);
      })();

      return { params };
    },
  }));
  const pathoName = props?.doctorsData;
  const [showDept, setShowDept] = React.useState(0);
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
  const [disable, setDisable] = React.useState(false);

  React.useEffect(() => {
    if (
      numeric_text &&
      numeric_text[0]?.pending_status?.toUpperCase() === "APPROVED"
    ) {
      setDisable(true);
    } else if (props?.edit) {
      setDisable(props?.edit);
    } else {
      setDisable(false);
    }
  }, [numeric_text, props?.edit]);
  React.useEffect(() => {
    if (props?.chkCheckboxValue === true) {
      numeric_text?.map((x, ind) =>
        setValue(`numeric_text.${ind}.chk_checkbox`, true),
      );
    } else if (props?.chkCheckboxValue === false) {
      numeric_text?.map((x, ind) =>
        setValue(`numeric_text.${ind}.chk_checkbox`, false),
      );
    }
    if (props?.pathologist1Watch) {
      numeric_text?.map((x, ind) =>
        setValue(
          `numeric_text.${ind}.ddl_pathologist`,
          props?.pathologist1Watch ?? "",
        ),
      );
    }
  }, [props?.chkCheckboxValue, props?.pathologist1Watch]);

  return (
    <FormProvider {...formMethods}>
      {numeric_text?.map((cItem: INumericTextBillingData, index: number) => {
        const watchReportDate = watch(`numeric_text.${index}.report_date`);
        return (
          <Grid xs={12} sm={12} md={12} key={cItem?.id}>
            <LayoutSet2
              title={
                <Stack
                  about={"accordionToolbarContainer"}
                  sx={CSSMinWidthForName}
                >
                  <CheckboxRF
                    size="sm"
                    name={`numeric_text.${index}.chk_checkbox`}
                    label={cItem?.item_name}
                  ></CheckboxRF>
                  <SelectRF
                    name={`numeric_text.${index}.ddl_pathologist`}
                    startDecorator={
                      <Typography level="body-sm">Pathologist</Typography>
                    }
                    placeholder={"Pathologist"}
                    disabled={disable && cItem?.save_status_value === "SAVED"}
                  >
                    {pathoName?.map((data, index) => (
                      <Option key={data?.employee_id} value={data?.employee_id}>
                        {data?.Name}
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
                        <Box sx={{ display: "flex", flexDirection: "column" }}>
                          <Typography level="title-sm">
                            Collected:{" "}
                            {cItem?.sample_collection_date ? (
                              <ReactTimeAgo
                                date={new Date(cItem?.sample_collection_date)}
                                locale="en-US"
                              />
                            ) : (
                              ""
                            )}
                          </Typography>
                          <Typography level="title-sm">
                            Collected by: {cItem?.sample_collected_by}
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
                          Sample Date :{" "}
                        </Typography>

                        <Typography
                          sx={{
                            fontSize: "11px",
                            minWidth: "90px",
                            fontWeight: "bold",
                          }}
                        >
                          {new Date(
                            cItem?.sample_collection_date,
                          ).toLocaleDateString("en-GB", {
                            day: "2-digit",
                            month: "2-digit",
                            year: "numeric",
                            hour: "2-digit",
                            minute: "2-digit",
                            hour12: false,
                          })}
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
                        {cItem?.sample_type}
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
                        name={`numeric_text.${index}.report_date`}
                        maxDate={new Date()}
                        minDate={
                          cItem?.sample_collection_date
                            ? new Date(cItem?.sample_collection_date)
                            : cItem?.billing_date
                              ? new Date(cItem?.billing_date)
                              : undefined
                        }
                        sx={{ width: "130px" }}
                        disabled={
                          disable && cItem?.save_status_value === "SAVED"
                        }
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
                        name={`numeric_text.${index}.report_time`}
                        sx={{ width: "130px" }}
                        disabled={
                          disable && cItem?.save_status_value === "SAVED"
                            ? true
                            : false
                        }
                        minTime={
                          cItem?.sample_collection_date && watchReportDate
                            ? new Date(
                                cItem.sample_collection_date,
                              ).toDateString() ===
                              new Date(watchReportDate).toDateString()
                              ? new Date(cItem.sample_collection_date)
                              : cItem?.billing_date &&
                                  new Date(
                                    cItem.billing_date,
                                  ).toDateString() ===
                                    new Date(watchReportDate).toDateString()
                                ? new Date(cItem.billing_date)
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
                      {cItem?.save_status_value === "SAVED"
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
              {cItem?.details?.map((data, fIndex) => (
                <Grid
                  container
                  sx={containerSpacing2CSS}
                  key={data?.numerictext_header_id}
                >
                  <Grid sm={12}>
                    <LayoutSet1 title={"Current Result"}>
                      <Grid container sx={containerSpacing2CSS}>
                        {data?.numeric_text_orientation === "horizontal" && (
                          <Grid md={12} xs={12} sm={12}>
                            <Dms_pathology_numeric_text_horizontal_seg
                              linesData={data}
                              ref={horizontalNumTextDataRef}
                              hindex={index}
                              fIndex={fIndex}
                              disable={
                                disable && cItem?.save_status_value === "SAVED"
                                  ? true
                                  : false
                              }
                            />
                          </Grid>
                        )}
                        {data?.numeric_text_orientation === "vertical" && (
                          <Grid md={12} xs={12} sm={12}>
                            <Dms_pathology_numeric_text_vertical_seg
                              headerData={data}
                              hindex={index}
                              fIndex={fIndex}
                            />
                          </Grid>
                        )}

                        {cItem?.is_special_instruction &&
                          cItem.note_type === "textbox" && (
                            <Grid md={6}>
                              <InputRF
                                name={`numeric_text.${index}.special_instruction_normal`}
                                label={cItem?.special_instruction_label_normal}
                                disabled={
                                  disable &&
                                  cItem?.save_status_value === "SAVED"
                                }
                              ></InputRF>
                            </Grid>
                          )}
                        {cItem?.is_special_instruction &&
                          cItem.note_type === "textarea" && (
                            <Grid md={6}>
                              <TextAreaRF
                                name={`numeric_text.${index}.special_instruction_normal`}
                                minRows={4}
                                disabled={
                                  disable &&
                                  cItem?.save_status_value === "SAVED"
                                }
                                label={
                                  cItem?.special_instruction_label_normal &&
                                  cItem?.special_instruction_label_normal !==
                                    null
                                    ? cItem?.special_instruction_label_normal
                                    : ""
                                }
                              ></TextAreaRF>
                            </Grid>
                          )}
                        {cItem?.is_special_instruction &&
                          cItem.note_type === "ckeditor" && (
                            <Grid xs={6}>
                              <CKEditorClientRF
                                name={`numeric_text.${index}.special_instruction_normal`}
                                label={cItem?.special_instruction_label_normal}
                                disabled={
                                  disable &&
                                  cItem?.save_status_value === "SAVED"
                                }
                              ></CKEditorClientRF>
                            </Grid>
                          )}
                        {cItem?.is_show_remarks &&
                          cItem.note_type_remarks === "textbox" && (
                            <Grid md={6}>
                              <InputRF
                                name={`numeric_text.${index}.remarks`}
                                label={cItem?.remarks_label}
                                disabled={
                                  disable &&
                                  cItem?.save_status_value === "SAVED"
                                }
                              ></InputRF>
                            </Grid>
                          )}
                        {cItem?.is_show_remarks &&
                          cItem.note_type_remarks === "textarea" && (
                            <Grid md={6}>
                              <TextAreaRF
                                name={`numeric_text.${index}.remarks`}
                                minRows={4}
                                label={cItem?.remarks_label}
                                disabled={
                                  disable &&
                                  cItem?.save_status_value === "SAVED"
                                }
                              ></TextAreaRF>
                            </Grid>
                          )}
                        {cItem?.is_show_remarks &&
                          cItem.note_type_remarks === "ckeditor" && (
                            <Grid xs={6}>
                              <CKEditorClientRF
                                name={`numeric_text.${index}.remarks`}
                                label={cItem?.remarks_label}
                                disabled={
                                  disable &&
                                  cItem?.save_status_value === "SAVED"
                                }
                              ></CKEditorClientRF>
                            </Grid>
                          )}
                        <Grid sm={12}>
                          <CKEditorClientRF
                            name={`numeric_text.${index}.conclusion`}
                            label={"Conclusion"}
                            disabled={
                              disable && cItem?.save_status_value === "SAVED"
                            }
                            isHeaderLess={true}
                          ></CKEditorClientRF>
                        </Grid>
                      </Grid>
                    </LayoutSet1>
                  </Grid>
                  {/* <Grid sm={6}>
                      <LayoutSet1 title={"Last Result"}>
                        {cItem?.last_result?.report_type === "horizontal" && (
                          <Grid md={12} xs={12} sm={12}>
                            <Dms_pathology_numeric_text_horizontal_seg
                              linesData={cItem?.last_result?.num_text_lines}
                              ref={horizontalNumTextDataRef}
                              hindex={index}
                              disabled={true}
                            />
                          </Grid>
                        )}
                        {cItem.last_result?.report_type === "vertical" && (
                          <Grid md={12} xs={12} sm={12}>
                            <Dms_pathology_numeric_text_vertical_seg
                              hindex={index}
                              headerData={cItem?.last_result?.num_text_lines}
                              disabled={true}
                            />
                          </Grid>
                        )}
                        {cItem?.last_result?.instruction_type === "textBox" && (
                          <Grid md={12} xs={12} sm={12}>
                            <InputRF
                              name={`numeric_text.${index}.last_result.txt_discription`}
                              label={"Discription"}
                              disabled
                            ></InputRF>
                          </Grid>
                        )}
                        {cItem?.last_result?.instruction_type ===
                          "textArea" && (
                          <Grid md={12} xs={12} sm={12}>
                            <TextAreaRF
                              name={`numeric_text.${index}.last_result.txt_discription`}
                              minRows={4}
                              label={"Discription"}
                              disabled
                            ></TextAreaRF>
                          </Grid>
                        )}
                        {cItem?.last_result?.instruction_type ===
                          "ckEditor" && (
                          <Grid md={12} xs={12} sm={12}>
                            <CKEditorClientRF
                              name={`numeric_text.${index}.last_result.txt_discription`}
                              label={"Discription"}
                              title={"Discription"}
                              disabled
                            ></CKEditorClientRF>
                          </Grid>
                        )}
                        {cItem?.last_result?.instruction_type === "textBox" && (
                          <Grid md={12} xs={12} sm={12}>
                            <InputRF
                              name={`numeric_text.${index}.last_result.txt_remarks`}
                              label={"Remarks"}
                              disabled
                            ></InputRF>
                          </Grid>
                        )}
                        {cItem?.last_result?.instruction_type ===
                          "textArea" && (
                          <Grid md={12} xs={12} sm={12}>
                            <TextAreaRF
                              name={`numeric_text.${index}.last_result.txt_remarks`}
                              minRows={4}
                              label={"Remarks"}
                              disabled
                            ></TextAreaRF>
                          </Grid>
                        )}
                        {cItem?.last_result?.instruction_type ===
                          "ckEditor" && (
                          <Grid md={12} xs={12} sm={12}>
                            <CKEditorClientRF
                              name={`numeric_text.${index}.last_result.txt_remarks`}
                              label={"Remarks"}
                              title={"Remarks"}
                              disabled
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
                                  {cItem?.last_result?.entered_by?.charAt(3)}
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
                                    {cItem?.last_result?.entered_by}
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
                                    {cItem?.last_result?.machine_name}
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
                                      {cItem?.last_result?.machine_item_code}
                                    </Typography>
                                  </Box>
                                </Stack>
                              </Box>
                            </Stack>
                          </Stack>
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
  );
};
export default React.memo(Dms_pathology_numreic_text_seg);
Dms_pathology_numreic_text_seg.displayName = "Dms_pathology_numreic_text_seg";
