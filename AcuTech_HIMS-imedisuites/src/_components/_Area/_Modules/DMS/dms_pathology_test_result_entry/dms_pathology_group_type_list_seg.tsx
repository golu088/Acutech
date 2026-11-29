//@ts-nocheck
//@ts-ignore

"use client";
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
  ListItemDecorator,
  Avatar,
  Button,
  Link,
  Tooltip,
} from "@mui/joy";
import { SxProps } from "@mui/joy/styles/types";
import * as React from "react";
import { OverridableStringUnion } from "@mui/types";
import { FormProvider, useFieldArray, useForm } from "react-hook-form";
import {
  containerSpacing2CSS,
  CSSMinWidthForName,
  lightBorder1CSS,
} from "@acutech_appearance/customStyle";
import InputRF from "@acutech_lib/InputRF";
import SelectRF from "@acutech_lib/SelectRF";
import TextAreaRF from "@acutech_lib/TextAreaRF";
import CKEditorClientRF from "@acutech_lib/CKEditorClientRF";
import LayoutSet2 from "../../../../_Layouts/LayoutSet2";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import { useMediaQuery } from "@mui/material";
import CheckboxRF from "@acutech_lib/CheckboxRF";
import { AnimatePresence, motion } from "framer-motion";
import { AV_flipUpMap } from "@acutech_utils/AnimationVariant";
import {
  IDoctors,
  IGroupBillingLine,
  IGroupTypeDetail,
  IGroupTypeList,
  IHeaderData,
  INumGroupTypeListData,
} from "./Idms_pathology_test_result_entry_sec";
import DatePickerRF from "@acutech_lib/DatePickerRF";
import TimePickerRF from "@acutech_lib/TimePickerRF";
import TimeAgo from "javascript-time-ago";
import ReactTimeAgo from "react-time-ago";
import en from "javascript-time-ago/locale/en.json";
import { useQuery } from "@tanstack/react-query";
import { GetUomEP } from "@acutech_WEP_GLOBAL/SYM/SYM_UomWEB/SYM_UomWEB";
TimeAgo.addLocale(en);
interface IProps {
  FilterSampleData: IGroupBillingLine[];
  doctorsData: IDoctors[];
  edit: boolean;
  chkCheckboxValue: boolean;
  showHideApprovalStatus: boolean;
  pathologist1Watch: string;
}

interface IData {
  id?: string | number;
  sequence_no?: string;
  test_display_name?: string;
  ddl_uom?: string;
  ref_range?: string;
}

const Data = [
  {
    id: "1",
    sequence_no: "1",
    test_display_name: "RFT",
    ddl_uom: "kg",
    ref_range: "45",
  },
  {
    id: 2,
    sequence_no: "2",
    test_display_name: "HIV",
    ddl_uom: "kl",
    ref_range: "65",
  },
];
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
    case "Pending":
      return { variant: "soft", color: "primary" };
    case "Approved":
      return { variant: "solid", color: "success" };
    case "Disapproved":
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
const Dms_pathology_group_type_list_seg = ({
  ref,
  ...props
}: IProps & {
  ref: React.RefObject<unknown>;
}) => {
  const theme = useTheme();
  const md = useMediaQuery(theme.breakpoints.up("md"));
  const sm = useMediaQuery(theme.breakpoints.up("sm"));
  const xs = useMediaQuery(theme.breakpoints.up("xs"));
  console.log("useMediaQuery", md, sm, xs);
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
  const formMethods = useForm<INumGroupTypeListData>({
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
  const { data: uomData } = useQuery({
    queryKey: ["GroupUOMKey"],
    queryFn: async () => {
      return await GetUomEP("Diagnostics Test");
    },
  });
  const { fields: group_type_list } = useFieldArray({
    control,
    name: "group_type_list",
  });
  React.useEffect(() => {
    if (props.FilterSampleData) {
      setValue("group_type_list", props.FilterSampleData);
    } else {
      reset();
    }
  }, [props.FilterSampleData]);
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

  React.useImperativeHandle(ref, () => ({
    getData: async () => {
      let params: IGroupBillingLine[] = [];
      await handleSubmit((param: INumGroupTypeListData) => {
        const vDiease = param.group_type_list;

        params.push(...vDiease);

        console.log("params--44", params);
      })();

      return params;
    },
  }));
  const handlechek = async () => {
    let params: IGroupBillingLine[] = [];
    await handleSubmit((param: INumGroupTypeListData) => {
      const vDiease = param.group_type_list;

      params.push(...vDiease);

      console.log("params--44", params);
    })();
  };
  const [disable, setDisable] = React.useState(false);

  React.useEffect(() => {
    if (
      group_type_list &&
      group_type_list[0]?.pending_status?.toUpperCase() === "APPROVED"
    ) {
      setDisable(true);
    } else if (props?.edit) {
      setDisable(props?.edit);
    } else {
      setDisable(false);
    }
  }, [group_type_list, props?.edit]);
  React.useEffect(() => {
    if (props?.chkCheckboxValue === true) {
      group_type_list?.map((x, ind) =>
        setValue(`group_type_list.${ind}.chk_checkbox`, true),
      );
    } else if (props?.chkCheckboxValue === false) {
      group_type_list?.map((x, ind) =>
        setValue(`group_type_list.${ind}.chk_checkbox`, false),
      );
    }
    if (props?.pathologist1Watch) {
      group_type_list?.map((x, ind) =>
        setValue(
          `group_type_list.${ind}.ddl_pathologist`,
          props?.pathologist1Watch ?? "",
        ),
      );
    }
  }, [props?.chkCheckboxValue, props?.pathologist1Watch]);

  return (
    <React.Fragment>
      <FormProvider {...formMethods}>
        {group_type_list?.map((cData: IGroupBillingLine, index: number) => {
          const watchReportDate = watch(`group_type_list.${index}.report_date`);
          return (
            <Grid xs={12} sm={12} md={12} key={cData?.billing_line_id}>
              <LayoutSet2
                title={
                  <Stack
                    about={"accordionToolbarContainer"}
                    sx={CSSMinWidthForName}
                  >
                    <CheckboxRF
                      name={`group_type_list.${index}.chk_checkbox`}
                      label={cData.item_name}
                    ></CheckboxRF>
                    <SelectRF
                      name={`group_type_list.${index}.ddl_pathologist`}
                      startDecorator={
                        <Typography level="body-sm">Pathologist</Typography>
                      }
                      placeholder={"Pathologist"}
                      disabled={disable}
                    >
                      {pathoName?.map((data, index) => (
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
                              {cData?.sample_collection_date ? (
                                <ReactTimeAgo
                                  date={new Date(cData?.sample_collection_date)}
                                  locale="en-US"
                                />
                              ) : (
                                ""
                              )}
                            </Typography>
                            <Typography level="title-sm">
                              Collected by: {cData?.sample_collected_by}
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
                              cData?.sample_collection_date,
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
                          {cData?.sample_type}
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
                          name={`group_type_list.${index}.report_date`}
                          maxDate={new Date()}
                          minDate={
                            cData?.sample_collection_date
                              ? new Date(cData?.sample_collection_date)
                              : cData?.billing_date
                                ? new Date(cData?.billing_date)
                                : undefined
                          }
                          sx={{ width: "130px" }}
                          disabled={disable}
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
                          name={`group_type_list.${index}.report_time`}
                          sx={{ width: "130px" }}
                          disabled={disable}
                          minTime={
                            cData?.sample_collection_date && watchReportDate
                              ? new Date(
                                  cData.sample_collection_date,
                                ).toDateString() ===
                                new Date(watchReportDate).toDateString()
                                ? new Date(cData.sample_collection_date)
                                : cData?.billing_date &&
                                    new Date(
                                      cData.billing_date,
                                    ).toDateString() ===
                                      new Date(watchReportDate).toDateString()
                                  ? new Date(cData.billing_date)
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
                <Grid container sx={containerSpacing2CSS}>
                  <Grid
                    md={0.8}
                    p={1}
                    border={"1px solid #f0f0f0"}
                    sx={{
                      backgroundColor: "var(--Main-Header-Background)",
                    }}
                  >
                    <Typography level="title-sm" sx={{ color: "white" }}>
                      Sl No.
                    </Typography>
                  </Grid>
                  <Grid
                    md={2.7}
                    p={1}
                    border={"1px solid #f0f0f0"}
                    sx={{
                      backgroundColor: "var(--Main-Header-Background)",
                    }}
                  >
                    <Typography level="title-sm" sx={{ color: "white" }}>
                      Component Name
                    </Typography>
                  </Grid>
                  <Grid
                    md={1.9}
                    p={1}
                    border={"1px solid #f0f0f0"}
                    sx={{
                      backgroundColor: "var(--Main-Header-Background)",
                    }}
                  >
                    <Typography level="title-sm" sx={{ color: "white" }}>
                      Result
                    </Typography>
                  </Grid>

                  <Grid
                    md={1.5}
                    p={1}
                    border={"1px solid #f0f0f0"}
                    sx={{ backgroundColor: "var(--Main-Header-Background)" }}
                  >
                    <Typography level="title-sm" sx={{ color: "white" }}>
                      UOM
                    </Typography>
                  </Grid>

                  <Grid
                    md={1}
                    p={1}
                    border={"1px solid #f0f0f0"}
                    sx={{
                      backgroundColor: "var(--Main-Header-Background)",
                    }}
                  >
                    {" "}
                    <Typography level="title-sm" sx={{ color: "white" }}>
                      L Result
                    </Typography>
                  </Grid>
                  <Grid
                    md={2}
                    p={1}
                    border={"1px solid #f0f0f0"}
                    sx={{
                      backgroundColor: "var(--Main-Header-Background)",
                    }}
                  >
                    {" "}
                    <Typography level="title-sm" sx={{ color: "white" }}>
                      Created By
                    </Typography>
                  </Grid>
                  <Grid
                    md={2.1}
                    p={1}
                    border={"1px solid #f0f0f0"}
                    sx={{
                      backgroundColor: "var(--Main-Header-Background)",
                    }}
                  >
                    {" "}
                    <Typography level="title-sm" sx={{ color: "white" }}>
                      Machine Details
                    </Typography>
                  </Grid>
                  {cData?.details?.map((data, gIndex: number) => (
                    <React.Fragment key={data?.group_type_line_id}>
                      <Grid md={0.8} p={0.5} border={"1px solid #f0f0f0"}>
                        <Typography level="body-sm">{gIndex + 1}</Typography>
                      </Grid>
                      <Grid md={2.7} p={0.5} border={"1px solid #f0f0f0"}>
                        <Typography level="body-sm">
                          {data?.group_type_name}
                        </Typography>
                      </Grid>
                      <Grid md={1.9} p={0.5} border={"1px solid #f0f0f0"}>
                        <SelectRF
                          name={`group_type_list.${index}.details.${gIndex}.group_type_line_id`}
                          disabled={disable}
                        >
                          {data?.lines?.map((item, index) => (
                            <Option
                              key={item?.group_type_line_id}
                              value={item.group_type_line_id}
                            >
                              {item.line_name}
                            </Option>
                          ))}
                        </SelectRF>
                      </Grid>
                      <Grid md={1.5} p={0.5} border={"1px solid #f0f0f0"}>
                        <Typography level="title-sm">
                          <SelectRF
                            name={`group_type_list.${index}.details.${gIndex}.uom_id`}
                            disabled={disable}
                          >
                            {uomData?.data?.map(
                              (
                                item: { uom_id: number; uom_desc: string },
                                index: number,
                              ) => (
                                <Option key={item?.uom_id} value={item.uom_id}>
                                  {item.uom_desc}
                                </Option>
                              ),
                            )}
                          </SelectRF>
                        </Typography>
                      </Grid>

                      <Grid md={1} p={0.5} border={"1px solid #f0f0f0"}>
                        <Typography level="body-sm">
                          <Link>
                            {/* {data?.last_result} */}
                            {""}
                          </Link>
                        </Typography>
                      </Grid>
                      <Grid md={2} p={0.5} border={"1px solid #f0f0f0"}>
                        <Tooltip title={data?.created_by}>
                          <Typography
                            level="title-sm"
                            sx={{
                              textOverflow: "ellipsis",
                              maxWidth: "93px",
                              whiteSpace: "nowrap",
                              overflow: "hidden",
                            }}
                          >
                            {data?.created_by}
                          </Typography>
                        </Tooltip>
                      </Grid>
                      <Grid md={2.1} p={0.5} border={"1px solid #f0f0f0"}>
                        <Typography level="body-sm">
                          <Box
                            sx={{
                              display: "inline-flex",
                              justifyContent: "start",
                            }}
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
                                {/* {data?.machine_name} */}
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
                                  {/* {data?.machine_code} */}
                                </Typography>
                              </Box>
                            </Stack>
                          </Box>
                        </Typography>
                      </Grid>
                    </React.Fragment>
                  ))}

                  {cData?.is_special_instruction &&
                    cData.note_type === "textBox" && (
                      <Grid md={12}>
                        <InputRF
                          name={`group_type_list.${index}.special_instruction_normal`}
                          label={cData?.special_instruction_label_normal}
                          disabled={disable}
                        ></InputRF>
                      </Grid>
                    )}
                  {cData?.is_special_instruction &&
                    cData.note_type === "textArea" && (
                      <Grid md={12}>
                        <TextAreaRF
                          name={`group_type_list.${index}.special_instruction_normal`}
                          minRows={4}
                          label={cData?.special_instruction_label_normal ?? ""}
                          disabled={disable}
                        ></TextAreaRF>
                      </Grid>
                    )}
                  {cData?.is_special_instruction &&
                    cData.note_type === "ckEditor" && (
                      <Grid md={12}>
                        <CKEditorClientRF
                          name={`group_type_list.${index}.special_instruction_normal`}
                          label={cData?.special_instruction_label_normal}
                          disabled={disable}
                        ></CKEditorClientRF>
                      </Grid>
                    )}
                  {cData.note_type_remarks === "textBox" && (
                    <Grid md={12}>
                      <InputRF
                        name={`group_type_list.${index}.txt_remarks`}
                        label={"Remarks"}
                        disabled={disable}
                      ></InputRF>
                    </Grid>
                  )}
                  {cData.note_type_remarks === "textArea" && (
                    <Grid md={12}>
                      <TextAreaRF
                        name={`group_type_list.${index}.txt_remarks`}
                        minRows={4}
                        label={"Remarks"}
                        disabled={disable}
                      ></TextAreaRF>
                    </Grid>
                  )}
                  {cData.note_type_remarks === "ckEditor" && (
                    <Grid md={12}>
                      <CKEditorClientRF
                        name={`group_type_list.${index}.txt_remarks`}
                        label={"Remarks"}
                        title={"Remarks"}
                        disabled={disable}
                      ></CKEditorClientRF>
                    </Grid>
                  )}
                  <Grid sm={12}>
                    <CKEditorClientRF
                      name={`group_type_list.${index}.conclusion`}
                      label={"Conclusion"}
                      disabled={disable}
                      isHeaderLess={true}
                    ></CKEditorClientRF>
                  </Grid>
                </Grid>
              </LayoutSet2>
            </Grid>
          );
        })}
      </FormProvider>
    </React.Fragment>
  );
};
export default React.memo(Dms_pathology_group_type_list_seg);
Dms_pathology_group_type_list_seg.displayName =
  "Dms_pathology_group_type_list_seg";
