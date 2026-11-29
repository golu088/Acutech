//@ts-nocheck
//@ts-ignore

"use client";
import * as React from "react";
import {
  IDoctors,
  IGroupBillingLine,
  IGroupTypeSampleData,
  IGrpTypeData,
  IHeaderData,
} from "./Idms_pathology_test_result_entry_sec";
import {
  containerSpacing2CSS,
  CSSMinWidthForName,
  lightBorder1CSS,
} from "@acutech_appearance/customStyle";
import {
  Chip,
  Grid,
  Sheet,
  Typography,
  ChipPropsColorOverrides,
  ChipPropsSizeOverrides,
  ColorPaletteProp,
  ChipPropsVariantOverrides,
  ChipSlotsAndSlotProps,
  VariantProp,
  Box,
  Option,
  useTheme,
  Stack,
  Avatar,
  ListItemDecorator,
  Button,
  Link,
  ListDivider,
  Tooltip,
} from "@mui/joy";
import { useMediaQuery } from "@mui/material";
import CKEditorClientRF from "@acutech_lib/CKEditorClientRF";
import InputRF from "@acutech_lib/InputRF";
import SelectRF from "@acutech_lib/SelectRF";
import CheckboxRF from "@acutech_lib/CheckboxRF";
import { OverridableStringUnion } from "@mui/types";
import { SxProps } from "@mui/joy/styles/types";
import TextAreaRF from "@acutech_lib/TextAreaRF";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import { AnimatePresence, motion } from "framer-motion";
import { AV_flipUpMap } from "@acutech_utils/AnimationVariant";
import { FormProvider, useFieldArray, useForm } from "react-hook-form";
import LayoutSet2 from "../../../../_Layouts/LayoutSet2";
import DatePickerRF from "@acutech_lib/DatePickerRF";
import TimePickerRF from "@acutech_lib/TimePickerRF";
import TimeAgo from "javascript-time-ago";
import ReactTimeAgo from "react-time-ago";
import en from "javascript-time-ago/locale/en.json";
import { GetUomEP } from "@acutech_WEP_GLOBAL/SYM/SYM_UomWEB/SYM_UomWEB";
import { useQuery } from "@tanstack/react-query";

TimeAgo.addLocale(en);
interface IProps {
  FilterGroupTypeSampleData: IGroupBillingLine[];
  doctorsData: IDoctors[];
  edit: boolean;
  chkCheckboxValue: boolean;
  showHideApprovalStatus: boolean;
  pathologist1Watch: string;
}
const Dms_pathology_test_result_type_group_type_seg = ({
  ref,
  ...props
}: IProps & {
  ref: React.RefObject<unknown>;
}) => {
  console.log("numericData", props.FilterGroupTypeSampleData);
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
    showBig = true;
  } else if (md === false && sm === false && xs === true) {
    showSmall = true;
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
        return {
          variant: "soft",
          color: "primary",
        };
      case "APPROVED":
        return {
          variant: "solid",
          color: "success",
        };
      case "DIS_APPROVED":
        return {
          variant: "soft",
          color: "danger",
        };
      case "SAMPLE_AWAITED":
        return {
          variant: "soft",
          color: "neutral",
        };
      case "SAMPLE_COLLECTED":
        return {
          variant: "soft",
          color: "warning",
        };
      case "PARTIAL_SAVED":
        return {
          variant: "outlined",
          color: "success",
        };
      case "SAVED":
        return {
          variant: "soft",
          color: "primary",
        };
      default:
        return {
          variant: "soft",
          color: "success",
        };
    }
  };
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
  const { data: uomData } = useQuery({
    queryKey: ["GroupUOMKey"],
    queryFn: async () => {
      return await GetUomEP("Diagnostics Test");
    },
  });
  const initValues = {};
  const formMethods = useForm<IGrpTypeData>({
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

  const { fields: group_type } = useFieldArray({
    control,
    name: "group_type",
  });
  React.useEffect(() => {
    if (props.FilterGroupTypeSampleData) {
      setValue("group_type", props.FilterGroupTypeSampleData);
    } else {
      reset();
    }
  }, [props.FilterGroupTypeSampleData]);
  const [disable, setDisable] = React.useState(false);
  const [cIndex, setCIndex] = React.useState(0);
  React.useEffect(() => {
    if (
      group_type &&
      group_type[0]?.pending_status?.toUpperCase() === "APPROVED"
    ) {
      setDisable(true);
    } else if (props?.edit) {
      setDisable(props?.edit);
    } else {
      setDisable(false);
    }
  }, [group_type, props?.edit]);

  React.useImperativeHandle(ref, () => ({
    getData: async () => {
      let params: IGroupBillingLine[] = [];
      await handleSubmit((param: IGrpTypeData) => {
        const vDiease = param.group_type;

        params.push(...vDiease);

        console.log("params--44", params);
      })();

      return params;
    },
  }));
  React.useEffect(() => {
    if (props?.chkCheckboxValue === true) {
      group_type?.map((x, ind) =>
        setValue(`group_type.${ind}.chk_checkbox`, true),
      );
    } else if (props?.chkCheckboxValue === false) {
      group_type?.map((x, ind) =>
        setValue(`group_type.${ind}.chk_checkbox`, false),
      );
    }
    if (props?.pathologist1Watch) {
      group_type?.map((x, ind) =>
        setValue(
          `group_type.${ind}.ddl_pathologist`,
          props?.pathologist1Watch ?? "",
        ),
      );
    }
  }, [props?.chkCheckboxValue, props?.pathologist1Watch]);
  return (
    <FormProvider {...formMethods}>
      {showBig &&
        group_type?.map((cData: IGroupBillingLine, index: number) => {
          const watchReportDate = watch(`group_type.${index}.report_date`);
          return (
            <Grid xs={12} sm={12} md={12} key={cData?.billing_line_id}>
              <LayoutSet2
                title={
                  <Stack
                    about={"accordionToolbarContainer"}
                    sx={CSSMinWidthForName}
                  >
                    <CheckboxRF
                      name={`group_type.${index}.chk_checkbox`}
                      label={cData.item_name}
                    ></CheckboxRF>
                    <SelectRF
                      name={`group_type.${index}.ddl_pathologist`}
                      startDecorator={
                        <Typography level="body-sm">Pathologist</Typography>
                      }
                      placeholder={"Pathologist"}
                      disabled={disable && cData?.save_status_value === "SAVED"}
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
                          name={`group_type.${index}.report_date`}
                          maxDate={new Date()}
                          minDate={
                            cData?.sample_collection_date
                              ? new Date(cData?.sample_collection_date)
                              : cData?.billing_date
                                ? new Date(cData?.billing_date)
                                : undefined
                          }
                          sx={{ width: "130px" }}
                          disabled={
                            disable && cData?.save_status_value === "SAVED"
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
                          name={`group_type.${index}.report_time`}
                          sx={{ width: "130px" }}
                          disabled={
                            disable && cData?.save_status_value === "SAVED"
                          }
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
                        {cData?.save_status_value === "SAVED"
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
                    sm={0.8}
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
                    sm={2.7}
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
                    sm={1.9}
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
                    sm={1.5}
                    p={1}
                    border={"1px solid #f0f0f0"}
                    sx={{ backgroundColor: "var(--Main-Header-Background)" }}
                  >
                    <Typography level="title-sm" sx={{ color: "white" }}>
                      UOM
                    </Typography>
                  </Grid>

                  <Grid
                    sm={1}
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
                    sm={2}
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
                    sm={2.1}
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
                  {cData?.details?.map((data, gIndex) => (
                    <React.Fragment key={data?.group_type_name}>
                      <Grid sm={0.8} p={0.5} border={"1px solid #f0f0f0"}>
                        <Typography level="body-sm">{gIndex + 1}</Typography>
                      </Grid>
                      <Grid sm={2.7} p={0.5} border={"1px solid #f0f0f0"}>
                        <Typography level="body-sm">
                          {data?.group_type_name}
                        </Typography>
                      </Grid>
                      <Grid sm={1.9} p={0.5} border={"1px solid #f0f0f0"}>
                        <SelectRF
                          name={`group_type.${index}.details.${gIndex}.group_type_line_id`}
                          disabled={
                            disable && cData?.save_status_value === "SAVED"
                          }
                        >
                          {data?.lines?.map((item, indx) => (
                            <Option
                              key={item?.group_type_line_id}
                              value={item?.group_type_line_id}
                            >
                              {item.line_name}
                            </Option>
                          ))}
                        </SelectRF>
                      </Grid>
                      <Grid sm={1.5} p={0.5} border={"1px solid #f0f0f0"}>
                        <Typography level="title-sm">
                          <SelectRF
                            name={`group_type.${index}.details.${gIndex}.uom_id`}
                            disabled={
                              disable && cData?.save_status_value === "SAVED"
                            }
                          >
                            {uomData?.data?.map(
                              (
                                item: { uom_id: number; uom_desc: string },
                                inx: number,
                              ) => (
                                <Option key={item?.uom_id} value={item.uom_id}>
                                  {item.uom_desc}
                                </Option>
                              ),
                            )}
                          </SelectRF>
                        </Typography>
                      </Grid>

                      <Grid sm={1} p={0.5} border={"1px solid #f0f0f0"}>
                        <Typography level="body-sm">
                          <Link>
                            {/* {data?.last_result} */}
                            {""}
                          </Link>
                        </Typography>
                      </Grid>
                      <Grid sm={2} p={0.5} border={"1px solid #f0f0f0"}>
                        <Tooltip title={data?.created_by}>
                          <Typography
                            level="title-sm"
                            sx={{
                              textOverflow: "ellipsis",
                              whiteSpace: "nowrap",
                              maxWidth: "93px",
                              overflow: "hidden",
                            }}
                          >
                            {data?.created_by}
                          </Typography>
                        </Tooltip>
                      </Grid>
                      <Grid sm={2.1} p={0.5} border={"1px solid #f0f0f0"}>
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
                      <Grid sm={12}>
                        <InputRF
                          name={`group_type.${index}.special_instruction_normal`}
                          label={cData?.special_instruction_label_normal}
                          disabled={
                            disable && cData?.save_status_value === "SAVED"
                          }
                        ></InputRF>
                      </Grid>
                    )}
                  {cData?.is_special_instruction &&
                    cData.note_type === "textArea" && (
                      <Grid sm={12}>
                        <TextAreaRF
                          name={`group_type.${index}.special_instruction_normal`}
                          minRows={4}
                          label={cData?.special_instruction_label_normal ?? ""}
                          disabled={
                            disable && cData?.save_status_value === "SAVED"
                          }
                        ></TextAreaRF>
                      </Grid>
                    )}
                  {cData?.is_special_instruction &&
                    cData.note_type === "ckEditor" && (
                      <Grid sm={12}>
                        <CKEditorClientRF
                          name={`group_type.${index}.special_instruction_normal`}
                          label={cData?.special_instruction_label_normal}
                          disabled={
                            disable && cData?.save_status_value === "SAVED"
                          }
                        ></CKEditorClientRF>
                      </Grid>
                    )}
                  {cData.note_type_remarks === "textBox" && (
                    <Grid sm={12}>
                      <InputRF
                        name={`group_type.${index}.txt_remarks`}
                        label={"Remarks"}
                        disabled={
                          disable && cData?.save_status_value === "SAVED"
                        }
                      ></InputRF>
                    </Grid>
                  )}
                  {cData.note_type_remarks === "textArea" && (
                    <Grid sm={12}>
                      <TextAreaRF
                        name={`group_type.${index}.txt_remarks`}
                        minRows={4}
                        label={"Remarks"}
                        disabled={
                          disable && cData?.save_status_value === "SAVED"
                        }
                      ></TextAreaRF>
                    </Grid>
                  )}
                  {cData.note_type_remarks === "ckEditor" && (
                    <Grid sm={12}>
                      <CKEditorClientRF
                        name={`group_type.${index}.txt_remarks`}
                        label={"Remarks"}
                        title={"Remarks"}
                        disabled={
                          disable && cData?.save_status_value === "SAVED"
                        }
                      ></CKEditorClientRF>
                    </Grid>
                  )}
                  <Grid sm={12}>
                    <CKEditorClientRF
                      name={`group_type.${index}.conclusion`}
                      label={"Conclusion"}
                      disabled={disable && cData?.save_status_value === "SAVED"}
                      isHeaderLess={true}
                    ></CKEditorClientRF>
                  </Grid>
                </Grid>
              </LayoutSet2>
            </Grid>
          );
        })}
      {showSmall &&
        group_type?.map((cData: IGroupBillingLine, index: number) => (
          <Grid xs={12} sm={12} md={12} key={cData?.billing_line_id}>
            <LayoutSet2
              title={
                <Stack about={"accordionToolbarContainer"}>
                  <CheckboxRF
                    name={`group_type.${index}.chk_checkbox`}
                    label={cData.item_name}
                  ></CheckboxRF>
                  <SelectRF
                    name={`group_type.${index}.ddl_pathologist`}
                    startDecorator={
                      <Typography level="body-sm">Pathologist</Typography>
                    }
                    placeholder={"Pathologist"}
                    disabled={disable && cData?.save_status_value === "SAVED"}
                  >
                    {pathoName?.map((data, indx) => (
                      <Option key={data?.employee_id} value={data.employee_id}>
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
                      <Stack direction="row" alignItems="start" spacing={0.2}>
                        <Typography
                          sx={{
                            fontSize: "11px",
                            minWidth: "70px",
                            fontWeight: "bold",
                          }}
                        >
                          Sample Date{" "}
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
                    <Stack direction="row" alignItems="start" spacing={0.2}>
                      <Typography
                        sx={{
                          fontSize: "11px",
                          minWidth: "70px",
                          fontWeight: "bold",
                        }}
                      >
                        Sample Type{" "}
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
                        name={`group_type.${index}.report_date`}
                        minDate={
                          cData?.sample_collection_date
                            ? new Date(cData?.sample_collection_date)
                            : cData?.billing_date
                              ? new Date(cData?.billing_date)
                              : undefined
                        }
                        sx={{ width: "130px" }}
                        disabled={
                          disable && cData?.save_status_value === "SAVED"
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
                        name={`group_type.${index}.report_time`}
                        sx={{ width: "130px" }}
                        disabled={
                          disable && cData?.save_status_value === "SAVED"
                        }
                      />
                    </Stack>
                  </Stack>
                  {props?.showHideApprovalStatus && (
                    <Stack
                      sx={{
                        justifyContent: "flex-end",
                        alignItems: "center",
                      }}
                    >
                      <Chip {...chipVarCol(cData.pending_status)}>
                        {cData.pending_status}
                      </Chip>
                    </Stack>
                  )}
                </Stack>
              }
              sx={{
                borderRadius: "5px",
                border: "1px solid #64b5f67a",
                boxShadow: "rgba(0, 0, 0)",
              }}
            >
              <Grid container sx={containerSpacing2CSS}>
                {cData?.details?.map((data, gIndex) => (
                  <Grid
                    container
                    sx={containerSpacing2CSS}
                    key={data?.group_type_line_id}
                  >
                    <Grid xs={1}>
                      <Typography level="body-sm">{gIndex + 1}</Typography>
                    </Grid>

                    <Grid xs={8}>
                      <SelectRF
                        label={data?.group_type_name}
                        name={`group_type.${index}.details.${gIndex}.group_type_line_id`}
                        disabled={
                          disable && cData?.save_status_value === "SAVED"
                        }
                      >
                        {data?.lines?.map((item, inx) => (
                          <Option
                            key={item.group_type_line_id}
                            value={item.group_type_line_id}
                          >
                            {item.line_name}
                          </Option>
                        ))}
                      </SelectRF>
                    </Grid>
                    <Grid xs={3}>
                      <Typography level="title-sm">
                        <SelectRF
                          name={`group_type.${index}.details.${gIndex}.uom_code`}
                          disabled={
                            disable && cData?.save_status_value === "SAVED"
                          }
                        >
                          {uomData?.data?.map(
                            (
                              item: { uom_id: number; uom_desc: string },
                              index: number,
                            ) => (
                              <Option key={item.uom_id} value={item.uom_desc}>
                                {item.uom_desc}
                              </Option>
                            ),
                          )}
                        </SelectRF>
                      </Typography>
                    </Grid>

                    <Grid xs={12}>
                      <Typography level="body-sm">
                        {"Last Results : "}
                        <Link>
                          {/* {data?.last_result} */}
                          {""}
                        </Link>
                      </Typography>
                    </Grid>
                    <Grid xs={12}>
                      <Typography level="body-sm">
                        {"Created By : "}
                        <Tooltip title={data?.created_by}>
                          <Typography
                            level="title-sm"
                            sx={{
                              textOverflow: "ellipsis",

                              overflow: "hidden",
                            }}
                          >
                            {data?.created_by}
                          </Typography>
                        </Tooltip>
                      </Typography>
                    </Grid>
                    <Grid xs={12}>
                      <Typography level="body-sm">
                        {"Machine Details : "}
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
                  </Grid>
                ))}

                {cData?.is_special_instruction &&
                  cData.note_type === "textBox" && (
                    <Grid md={12}>
                      <InputRF
                        name={`group_type.${index}.special_instruction_normal`}
                        label={cData?.special_instruction_label_normal}
                        disabled={
                          disable && cData?.save_status_value === "SAVED"
                        }
                      ></InputRF>
                    </Grid>
                  )}
                {cData?.is_special_instruction &&
                  cData.note_type === "textArea" && (
                    <Grid md={12}>
                      <TextAreaRF
                        name={`group_type.${index}.special_instruction_normal`}
                        minRows={4}
                        label={cData?.special_instruction_label_normal ?? ""}
                        disabled={
                          disable && cData?.save_status_value === "SAVED"
                        }
                      ></TextAreaRF>
                    </Grid>
                  )}
                {cData?.is_special_instruction &&
                  cData.note_type === "ckEditor" && (
                    <Grid md={12}>
                      <CKEditorClientRF
                        name={`group_type.${index}.special_instruction_normal`}
                        label={cData?.special_instruction_label_normal}
                        disabled={
                          disable && cData?.save_status_value === "SAVED"
                        }
                      ></CKEditorClientRF>
                    </Grid>
                  )}
                {cData.note_type_remarks === "textBox" && (
                  <Grid md={12}>
                    <InputRF
                      name={`group_type.${index}.txt_remarks`}
                      label={"Remarks"}
                      disabled={disable && cData?.save_status_value === "SAVED"}
                    ></InputRF>
                  </Grid>
                )}
                {cData.note_type_remarks === "textArea" && (
                  <Grid md={12}>
                    <TextAreaRF
                      name={`group_type.${index}.txt_remarks`}
                      minRows={4}
                      label={"Remarks"}
                      disabled={disable && cData?.save_status_value === "SAVED"}
                    ></TextAreaRF>
                  </Grid>
                )}
                {cData.note_type_remarks === "ckEditor" && (
                  <Grid md={12}>
                    <CKEditorClientRF
                      name={`group_type.${index}.txt_remarks`}
                      label={"Remarks"}
                      title={"Remarks"}
                      disabled={disable && cData?.save_status_value === "SAVED"}
                    ></CKEditorClientRF>
                  </Grid>
                )}
                <Grid sm={12}>
                  <CKEditorClientRF
                    name={`group_type.${index}.conclusion`}
                    label={"Conclusion"}
                    disabled={disable && cData?.save_status_value === "SAVED"}
                    isHeaderLess={true}
                  ></CKEditorClientRF>
                </Grid>
              </Grid>
            </LayoutSet2>
          </Grid>
        ))}
    </FormProvider>
  );
};
export default React.memo(Dms_pathology_test_result_type_group_type_seg);
Dms_pathology_test_result_type_group_type_seg.displayName =
  "Dms_pathology_test_result_type_group_type_seg";
