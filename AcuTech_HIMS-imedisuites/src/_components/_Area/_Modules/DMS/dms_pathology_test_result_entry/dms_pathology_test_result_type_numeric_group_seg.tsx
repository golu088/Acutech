//@ts-nocheck

//@ts-ignore

"use client";
import * as React from "react";
import {
  IBillingTest,
  IDoctors,
  IHeaderData,
  INumGroupSampleData,
  INumGroupTypeData,
} from "./Idms_pathology_test_result_entry_sec";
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
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Checkbox,
  Alert,
  ListItemDecorator,
  Avatar,
  Button,
  Link,
  ListDivider,
  Tooltip,
  Modal,
  ModalDialog,
  ModalClose,
  Divider,
} from "@mui/joy";
import { useMediaQuery } from "@mui/material";
import CKEditorClientRF from "@acutech_lib/CKEditorClientRF";
import InputRF from "@acutech_lib/InputRF";
import SelectRF from "@acutech_lib/SelectRF";
import CheckboxRF from "@acutech_lib/CheckboxRF";
import { OverridableStringUnion } from "@mui/types";
import { SxProps } from "@mui/joy/styles/types";
import TextAreaRF from "@acutech_lib/TextAreaRF";
import {
  containerSpacing2CSS,
  CSSMinWidthForName,
  inputEndDecorator2CSS,
  lightBorder1CSS,
} from "@acutech_appearance/customStyle";
import LayoutSet2 from "../../../../_Layouts/LayoutSet2";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import { AnimatePresence, motion } from "framer-motion";
import { AV_flipUpMap } from "@acutech_utils/AnimationVariant";
import { FormProvider, useFieldArray, useForm } from "react-hook-form";
import DatePickerRF from "@acutech_lib/DatePickerRF";
import TimePickerRF from "@acutech_lib/TimePickerRF";
import TimeAgo from "javascript-time-ago";
import ReactTimeAgo from "react-time-ago";
import en from "javascript-time-ago/locale/en.json";
import { GetUomEP } from "@acutech_WEP_GLOBAL/SYM/SYM_UomWEB/SYM_UomWEB";
import { useQuery } from "@tanstack/react-query";
import Dms_last_result_seg from "./dms_last_result_seg";
import { GetPatientLastResultListEP } from "@acutech_WEP_FORMS/DMS/dms_patient_test_resultWEB/dms_patient_test_resultWEB";
import { set } from "date-fns";
TimeAgo.addLocale(en);
interface IProps {
  FilterNumGroupSampleData: IBillingTest[];
  doctorsData: IDoctors[];
  patientId: number;
  edit: boolean;
  chkCheckboxValue: boolean;
  showHideApprovalStatus: boolean;
  pathologist1Watch: string;
}
const Dms_pathology_test_result_type_numeric_group_seg = ({
  ref,
  ...props
}: IProps & {
  ref: React.RefObject<unknown>;
}) => {
  console.time("group--");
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
      case "SAMPLE_COLLETED":
        return {
          variant: "soft",
          color: "warning",
        };
      case "Partial Saved":
        return {
          variant: "outlined",
          color: "success",
        };
      case "Saved":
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

  const initValues = {};
  const formMethods = useForm<INumGroupTypeData>({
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

  const { fields: numeric_group } = useFieldArray({
    control,
    name: "numeric_group",
  });
  React.useEffect(() => {
    if (props.FilterNumGroupSampleData) {
      setValue("numeric_group", props.FilterNumGroupSampleData);
    }
  }, [props.FilterNumGroupSampleData]);
  const { data: uomData } = useQuery({
    queryKey: ["GroupUOMKey"],
    queryFn: async () => {
      return await GetUomEP("Diagnostics Test");
    },
  });
  React.useImperativeHandle(ref, () => ({
    getData: async () => {
      let params: IBillingTest[] = [];
      await handleSubmit((param: INumGroupTypeData) => {
        const vDiease = param.numeric_group;

        params.push(...vDiease);

        console.log("params--44", params);
      })();

      return params;
    },
  }));
  const [isModelOpen, setModelOpen] = React.useState<boolean>(false);
  const [compId, seCompId] = React.useState<number>(0);
  const {
    isLoading: isLastResultLoading,
    error: lastResultError,
    data: lastResultLists,
    isFetching: isLastResultFetching,
    isError: isLastResultError,
    refetch: LastResultListref,
  } = useQuery({
    queryKey: ["DMS_PATIENT_TEST_RESULT_STATUS", props?.patientId, compId],

    refetchOnWindowFocus: false,
    queryFn: async () => {
      return await GetPatientLastResultListEP(
        "",
        props?.patientId,
        compId,
        true,
      );
    },
  });
  const [criticalData, setCriticalData] = React.useState<
    { mainIndex: number | null; index: number | null; data: string }[]
  >([]);

  const [disable, setDisable] = React.useState(false);

  React.useEffect(() => {
    if (
      numeric_group &&
      numeric_group[0]?.pending_status?.toUpperCase() === "APPROVED"
    ) {
      setDisable(true);
    } else if (props?.edit) {
      setDisable(props?.edit);
    } else {
      setDisable(false);
    }
  }, [numeric_group, props?.edit]);
  const [cIndex, setCIndex] = React.useState(0);
  const [formulaData, setFormulaData] = React.useState<
    {
      index: number | null;
      mainIndex: number | null;
      data: string;
      use_formula: string;
      formula: string;
      formula_1: string;
      max_sum: string;
      result_type: string;
      test_component_id: number;
    }[]
  >([]);
  React.useEffect(() => {
    const numData = watch(`numeric_group`);
    if (numData) {
      setFormulaData(
        numData?.flatMap(
          (x, mainIndex) =>
            x?.details?.map((y, index) => ({
              mainIndex,
              index,
              data: y?.result,
              use_formula: y?.use_formula,
              formula_1: y?.formula_1,
              formula: y?.formula,
              max_sum: y?.max_sum,
              result_type: y?.result_type,
              test_component_id: y?.test_component_id ?? 0,
            })) || [],
        ),
      );
    }
  }, [numeric_group]);
  const handlechek = async () => {
    let params: IBillingTest[] = [];
    await handleSubmit((param: INumGroupTypeData) => {
      const vDiease = param.numeric_group;

      params.push(...vDiease);

      console.log("params--44", params);
    })();
  };
  console.timeEnd("group--");
  React.useEffect(() => {
    setCriticalData(
      numeric_group?.flatMap(
        (x, mainIndex) =>
          x?.details?.map((y, index) => ({
            mainIndex,
            index,
            data: y.result,
          })) || [],
      ),
    );
  }, [numeric_group]);
  React.useEffect(() => {
    if (props?.chkCheckboxValue === true) {
      numeric_group?.map((x, ind) =>
        setValue(`numeric_group.${ind}.chk_checkbox`, true),
      );
    } else if (props?.chkCheckboxValue === false) {
      numeric_group?.map((x, ind) =>
        setValue(`numeric_group.${ind}.chk_checkbox`, false),
      );
    }
    if (props?.pathologist1Watch) {
      numeric_group?.map((x, ind) =>
        setValue(
          `numeric_group.${ind}.ddl_pathologist`,
          Number(props?.pathologist1Watch),
        ),
      );
    }
  }, [props?.chkCheckboxValue, props?.pathologist1Watch]);
  React.useEffect(() => {
    if (!formulaData?.length) return;

    formulaData.forEach((item) => {
      if (item.use_formula !== "Y" || !item.formula) return;

      const match = item.formula
        .trim()
        .match(/^\$@(\d+)\$([+\-*/])\$@(\d+)\$?$/);

      if (!match) return;

      const num1 = Number(
        formulaData.find((x) => x.test_component_id === Number(match[1]))
          ?.data ?? 0,
      );

      const num2 = Number(
        formulaData.find((x) => x.test_component_id === Number(match[3]))
          ?.data ?? 0,
      );

      let updateValue;

      switch (match[2]) {
        case "+":
          updateValue = num1 + num2;
          break;
        case "-":
          updateValue = num1 - num2;
          break;
        case "*":
          updateValue = num1 * num2;
          break;
        case "/":
          updateValue = num2 !== 0 ? num1 / num2 : 0;
          break;
        default:
          return;
      }

      setValue(
        `numeric_group.${Number(item.mainIndex)}.details.${Number(item.index)}.result`,
        String(updateValue),
      );
    });
  }, [formulaData, setValue]);
  console.log("formula--", formulaData, criticalData);
  return (
    <FormProvider {...formMethods}>
      {showBig &&
        numeric_group?.map((item: IBillingTest, index: number) => {
          const watchReportDate = watch(`numeric_group.${index}.report_date`);
          return (
            <Grid xs={12} sm={12} md={12} key={item?.billing_line_id}>
              <LayoutSet2
                title={
                  <Stack
                    about={"accordionToolbarContainer"}
                    sx={CSSMinWidthForName}
                  >
                    <CheckboxRF
                      name={`numeric_group.${index}.chk_checkbox`}
                      label={item.item_name}
                      tabIndex={30}
                    ></CheckboxRF>
                    <SelectRF
                      name={`numeric_group.${index}.ddl_pathologist`}
                      startDecorator={
                        <Typography level="body-sm">Pathologist</Typography>
                      }
                      tabIndex={31}
                      placeholder={"Pathologist"}
                      disabled={disable && item?.save_status_value === "SAVED"}
                    >
                      {pathoName &&
                        pathoName?.map((data, index) => (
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
                              {item?.sample_collection_date ? (
                                <ReactTimeAgo
                                  date={new Date(item?.sample_collection_date)}
                                  locale="en-US"
                                />
                              ) : (
                                ""
                              )}
                            </Typography>
                            <Typography level="title-sm">
                              Collected by: {item?.sample_collected_by}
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
                              item?.sample_collection_date,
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
                          {item?.sample_type}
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
                          name={`numeric_group.${index}.report_date`}
                          minDate={
                            item?.sample_collection_date
                              ? new Date(item?.sample_collection_date)
                              : undefined
                          }
                          sx={{ width: "130px" }}
                          tabIndex={32}
                          maxDate={new Date()}
                          disabled={
                            disable && item?.save_status_value === "SAVED"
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
                          name={`numeric_group.${index}.report_time`}
                          sx={{ width: "130px" }}
                          minTime={
                            item?.sample_collection_date && watchReportDate
                              ? new Date(
                                  item.sample_collection_date,
                                ).toDateString() ===
                                new Date(watchReportDate).toDateString()
                                ? set(new Date(item.sample_collection_date), {
                                    hours: 0,
                                    minutes: 0,
                                    seconds: 0,
                                    milliseconds: 0,
                                  })
                                : item?.billing_date &&
                                    new Date(
                                      item.billing_date,
                                    ).toDateString() ===
                                      new Date(watchReportDate).toDateString()
                                  ? set(new Date(item.billing_date), {
                                      hours: 0,
                                      minutes: 0,
                                      seconds: 0,
                                      milliseconds: 0,
                                    })
                                  : undefined
                              : undefined
                          }
                          maxTime={
                            watchReportDate &&
                            new Date(watchReportDate).toDateString() ===
                              new Date().toDateString()
                              ? set(new Date(), {
                                  hours: 0,
                                  minutes: 0,
                                  seconds: 0,
                                  milliseconds: 0,
                                })
                              : undefined
                          }
                          disabled={
                            disable && item?.save_status_value === "SAVED"
                          }
                        />
                      </Stack>
                    </Stack>
                    <Stack>
                      <Chip
                        sx={{ minWidth: "73px", textAlign: "center" }}
                        variant="soft"
                      >
                        {item?.save_status_value === "SAVED"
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
                <Grid
                  container
                  sx={containerSpacing2CSS}
                  key={item?.billing_line_id}
                >
                  <React.Fragment>
                    <Grid container>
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
                        sm={3.1}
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
                        sm={2}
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
                        sm={1.6}
                        p={1}
                        border={"1px solid #f0f0f0"}
                        sx={{
                          backgroundColor: "var(--Main-Header-Background)",
                        }}
                      >
                        <Typography level="title-sm" sx={{ color: "white" }}>
                          Ref. Range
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
                        sm={1.5}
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
                        sm={2}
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

                      {item?.details?.map((data, gIndex) => (
                        <React.Fragment key={data?.patient_test_result_line_id}>
                          <Grid
                            sm={0.8}
                            p={0.5}
                            border={"1px solid #f0f0f0"}
                            sx={
                              (criticalData?.find((x) => x?.mainIndex === index)
                                ?.data &&
                                criticalData?.find(
                                  (x) => x?.mainIndex === index,
                                )?.index === gIndex &&
                                Number(
                                  criticalData?.find((x) => x?.index === gIndex)
                                    ?.data,
                                ) < Number(data?.critical_low_value) &&
                                (Number(
                                  criticalData?.find((x) => x?.index === gIndex)
                                    ?.data,
                                ) < Number(data?.low) ||
                                  Number(
                                    criticalData?.find(
                                      (x) => x?.index === gIndex,
                                    )?.data,
                                  ) > Number(data?.high))) ||
                              (criticalData?.find((x) => x?.mainIndex === index)
                                ?.data &&
                                criticalData?.find(
                                  (x) => x?.mainIndex === index,
                                )?.index === gIndex &&
                                Number(
                                  criticalData?.find((x) => x?.index === gIndex)
                                    ?.data,
                                ) > Number(data?.critical_high_value) &&
                                (Number(
                                  criticalData?.find((x) => x?.index === gIndex)
                                    ?.data,
                                ) < Number(data?.low) ||
                                  Number(
                                    criticalData?.find(
                                      (x) => x?.index === gIndex,
                                    )?.data,
                                  ) > Number(data?.high)))
                                ? {
                                    display: "flex",
                                    alignItems: "center",
                                    background: "#f09999",
                                  }
                                : {
                                    display: "flex",
                                    alignItems: "center",
                                  }
                            }
                          >
                            <Typography level="title-sm">
                              {gIndex + 1}
                            </Typography>
                          </Grid>
                          <Grid
                            sm={3.1}
                            p={0.5}
                            border={"1px solid #f0f0f0"}
                            sx={
                              (criticalData?.find((x) => x?.mainIndex === index)
                                ?.data &&
                                criticalData?.find(
                                  (x) => x?.mainIndex === index,
                                )?.index === gIndex &&
                                Number(
                                  criticalData?.find((x) => x?.index === gIndex)
                                    ?.data,
                                ) < Number(data?.critical_low_value) &&
                                (Number(
                                  criticalData?.find((x) => x?.index === gIndex)
                                    ?.data,
                                ) < Number(data?.low) ||
                                  Number(
                                    criticalData?.find(
                                      (x) => x?.index === gIndex,
                                    )?.data,
                                  ) > Number(data?.high))) ||
                              (criticalData?.find((x) => x?.mainIndex === index)
                                ?.data &&
                                criticalData?.find(
                                  (x) => x?.mainIndex === index,
                                )?.index === gIndex &&
                                Number(
                                  criticalData?.find((x) => x?.index === gIndex)
                                    ?.data,
                                ) > Number(data?.critical_high_value) &&
                                (Number(
                                  criticalData?.find((x) => x?.index === gIndex)
                                    ?.data,
                                ) < Number(data?.low) ||
                                  Number(
                                    criticalData?.find(
                                      (x) => x?.index === gIndex,
                                    )?.data,
                                  ) > Number(data?.high)))
                                ? {
                                    display: "flex",
                                    alignItems: "center",
                                    background: "#f09999",
                                  }
                                : {
                                    display: "flex",
                                    alignItems: "center",
                                  }
                            }
                          >
                            <Typography level="title-sm">
                              {data.test_name}
                            </Typography>
                          </Grid>
                          <Grid
                            sm={2}
                            p={0.5}
                            border={"1px solid #f0f0f0"}
                            sx={
                              (criticalData?.find((x) => x?.mainIndex === index)
                                ?.data &&
                                criticalData?.find(
                                  (x) => x?.mainIndex === index,
                                )?.index === gIndex &&
                                Number(
                                  criticalData?.find((x) => x?.index === gIndex)
                                    ?.data,
                                ) < Number(data?.critical_low_value) &&
                                (Number(
                                  criticalData?.find((x) => x?.index === gIndex)
                                    ?.data,
                                ) < Number(data?.low) ||
                                  Number(
                                    criticalData?.find(
                                      (x) => x?.index === gIndex,
                                    )?.data,
                                  ) > Number(data?.high))) ||
                              (criticalData?.find((x) => x?.mainIndex === index)
                                ?.data &&
                                criticalData?.find(
                                  (x) => x?.mainIndex === index,
                                )?.index === gIndex &&
                                Number(
                                  criticalData?.find((x) => x?.index === gIndex)
                                    ?.data,
                                ) > Number(data?.critical_high_value) &&
                                (Number(
                                  criticalData?.find((x) => x?.index === gIndex)
                                    ?.data,
                                ) < Number(data?.low) ||
                                  Number(
                                    criticalData?.find(
                                      (x) => x?.index === gIndex,
                                    )?.data,
                                  ) > Number(data?.high)))
                                ? {
                                    // display: "flex",
                                    // alignItems: "center",
                                    background: "#f09999",
                                  }
                                : {
                                    // display: "flex",
                                    // alignItems: "center",
                                  }
                            }
                          >
                            <InputRF
                              name={`numeric_group.${index}.details.${gIndex}.result`}
                              tabIndex={35 * (index + 1) + cIndex}
                              disabled={
                                disable && item?.save_status_value === "SAVED"
                              }
                              onBlur={(event: React.BaseSyntheticEvent) => {
                                const value = event.target.value;
                                const decimalPlaces =
                                  data?.result_type?.split(".")[1]?.length || 0;

                                const formattedValue = Number(
                                  event.target.value,
                                ).toFixed(decimalPlaces);

                                setValue(
                                  `numeric_group.${index}.details.${cIndex}.result`,
                                  formattedValue,
                                );
                                setCriticalData((prev) => {
                                  const exists = prev.find(
                                    (item) =>
                                      item.mainIndex === index &&
                                      item.index === gIndex,
                                  );

                                  if (exists) {
                                    return prev.map((item) =>
                                      item.mainIndex === index &&
                                      item.index === gIndex
                                        ? {
                                            ...item,
                                            data: value ?? data?.result ?? "",
                                          }
                                        : item,
                                    );
                                  }

                                  return [
                                    ...prev,
                                    {
                                      mainIndex: index,
                                      index: gIndex,
                                      data: value ?? data?.result ?? "",
                                    },
                                  ];
                                });
                                setFormulaData((prev) => {
                                  const exists = prev.find(
                                    (item) =>
                                      item.mainIndex === index &&
                                      item.index === gIndex,
                                  );

                                  if (exists) {
                                    return prev.map((item) =>
                                      item.mainIndex === index &&
                                      item.index === gIndex
                                        ? {
                                            ...item,
                                            data: value ?? data?.result ?? "",
                                          }
                                        : item,
                                    );
                                  }
                                  return [
                                    ...prev,
                                    {
                                      mainIndex: index,
                                      index: cIndex,
                                      data: value ?? data?.result ?? "",
                                      formula: data?.formula,
                                      use_formula: data?.use_formula,
                                      formula_1: data?.formula_1,
                                      max_sum: data?.max_sum,
                                      result_type: data?.result_type,
                                      test_component_id:
                                        data?.test_component_id ?? 0,
                                    },
                                  ];
                                });
                              }}
                              endDecorator={
                                <Stack>
                                  <Tooltip title={data?.uom}>
                                    <Typography
                                      level="title-sm"
                                      sx={{
                                        textOverflow: "ellipsis",
                                        maxWidth: "50px",
                                        overflow: "hidden",
                                      }}
                                    >
                                      {data?.uom}
                                    </Typography>
                                  </Tooltip>
                                </Stack>
                              }
                            ></InputRF>
                          </Grid>
                          <Grid
                            sm={1.6}
                            p={0.5}
                            border={"1px solid #f0f0f0"}
                            sx={
                              (criticalData?.find((x) => x?.mainIndex === index)
                                ?.data &&
                                criticalData?.find(
                                  (x) => x?.mainIndex === index,
                                )?.index === gIndex &&
                                Number(
                                  criticalData?.find((x) => x?.index === gIndex)
                                    ?.data,
                                ) < Number(data?.critical_low_value) &&
                                (Number(
                                  criticalData?.find((x) => x?.index === gIndex)
                                    ?.data,
                                ) < Number(data?.low) ||
                                  Number(
                                    criticalData?.find(
                                      (x) => x?.index === gIndex,
                                    )?.data,
                                  ) > Number(data?.high))) ||
                              (criticalData?.find((x) => x?.mainIndex === index)
                                ?.data &&
                                criticalData?.find(
                                  (x) => x?.mainIndex === index,
                                )?.index === gIndex &&
                                Number(
                                  criticalData?.find((x) => x?.index === gIndex)
                                    ?.data,
                                ) > Number(data?.critical_high_value) &&
                                (Number(
                                  criticalData?.find((x) => x?.index === gIndex)
                                    ?.data,
                                ) < Number(data?.low) ||
                                  Number(
                                    criticalData?.find(
                                      (x) => x?.index === gIndex,
                                    )?.data,
                                  ) > Number(data?.high)))
                                ? {
                                    display: "flex",
                                    alignItems: "center",
                                    background: "#f09999",
                                  }
                                : {
                                    display: "flex",
                                    alignItems: "center",
                                  }
                            }
                          >
                            {data?.critical_low_value &&
                            data?.critical_high_value ? (
                              <Tooltip
                                title={
                                  <Typography level={"body-xs"}>
                                    {data?.critical_low_value} -{" "}
                                    {data?.critical_high_value}
                                  </Typography>
                                }
                                arrow
                                variant="soft"
                              >
                                <Typography level="title-sm">
                                  {data?.low} - {data?.high}
                                </Typography>
                              </Tooltip>
                            ) : (
                              <Typography level="title-sm">
                                {data?.low} - {data?.high}
                              </Typography>
                            )}
                          </Grid>
                          <Grid
                            sm={1}
                            p={0.5}
                            border={"1px solid #f0f0f0"}
                            sx={
                              (criticalData?.find((x) => x?.mainIndex === index)
                                ?.data &&
                                criticalData?.find(
                                  (x) => x?.mainIndex === index,
                                )?.index === gIndex &&
                                Number(
                                  criticalData?.find((x) => x?.index === gIndex)
                                    ?.data,
                                ) < Number(data?.critical_low_value) &&
                                (Number(
                                  criticalData?.find((x) => x?.index === gIndex)
                                    ?.data,
                                ) < Number(data?.low) ||
                                  Number(
                                    criticalData?.find(
                                      (x) => x?.index === gIndex,
                                    )?.data,
                                  ) > Number(data?.high))) ||
                              (criticalData?.find((x) => x?.mainIndex === index)
                                ?.data &&
                                criticalData?.find(
                                  (x) => x?.mainIndex === index,
                                )?.index === gIndex &&
                                Number(
                                  criticalData?.find((x) => x?.index === gIndex)
                                    ?.data,
                                ) > Number(data?.critical_high_value) &&
                                (Number(
                                  criticalData?.find((x) => x?.index === gIndex)
                                    ?.data,
                                ) < Number(data?.low) ||
                                  Number(
                                    criticalData?.find(
                                      (x) => x?.index === gIndex,
                                    )?.data,
                                  ) > Number(data?.high)))
                                ? {
                                    display: "flex",
                                    alignItems: "center",
                                    background: "#f09999",
                                  }
                                : {
                                    display: "flex",
                                    alignItems: "center",
                                  }
                            }
                          >
                            <Typography level="body-sm">
                              <Link
                                onClick={() => {
                                  seCompId(data?.comp_id);
                                  setModelOpen(true);
                                }}
                              >
                                {data?.last_result}
                              </Link>
                            </Typography>
                          </Grid>
                          <Grid
                            sm={1.5}
                            p={0.5}
                            border={"1px solid #f0f0f0"}
                            sx={
                              (criticalData?.find((x) => x?.mainIndex === index)
                                ?.data &&
                                criticalData?.find(
                                  (x) => x?.mainIndex === index,
                                )?.index === gIndex &&
                                Number(
                                  criticalData?.find((x) => x?.index === gIndex)
                                    ?.data,
                                ) < Number(data?.critical_low_value) &&
                                (Number(
                                  criticalData?.find((x) => x?.index === gIndex)
                                    ?.data,
                                ) < Number(data?.low) ||
                                  Number(
                                    criticalData?.find(
                                      (x) => x?.index === gIndex,
                                    )?.data,
                                  ) > Number(data?.high))) ||
                              (criticalData?.find((x) => x?.mainIndex === index)
                                ?.data &&
                                criticalData?.find(
                                  (x) => x?.mainIndex === index,
                                )?.index === gIndex &&
                                Number(
                                  criticalData?.find((x) => x?.index === gIndex)
                                    ?.data,
                                ) > Number(data?.critical_high_value) &&
                                (Number(
                                  criticalData?.find((x) => x?.index === gIndex)
                                    ?.data,
                                ) < Number(data?.low) ||
                                  Number(
                                    criticalData?.find(
                                      (x) => x?.index === gIndex,
                                    )?.data,
                                  ) > Number(data?.high)))
                                ? {
                                    display: "flex",
                                    alignItems: "center",
                                    background: "#f09999",
                                  }
                                : {
                                    display: "flex",
                                    alignItems: "center",
                                  }
                            }
                          >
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
                          <Grid
                            sm={2}
                            p={0.5}
                            border={"1px solid #f0f0f0"}
                            sx={
                              (criticalData?.find((x) => x?.mainIndex === index)
                                ?.data &&
                                criticalData?.find(
                                  (x) => x?.mainIndex === index,
                                )?.index === gIndex &&
                                Number(
                                  criticalData?.find((x) => x?.index === gIndex)
                                    ?.data,
                                ) < Number(data?.critical_low_value) &&
                                (Number(
                                  criticalData?.find((x) => x?.index === gIndex)
                                    ?.data,
                                ) < Number(data?.low) ||
                                  Number(
                                    criticalData?.find(
                                      (x) => x?.index === gIndex,
                                    )?.data,
                                  ) > Number(data?.high))) ||
                              (criticalData?.find((x) => x?.mainIndex === index)
                                ?.data &&
                                criticalData?.find(
                                  (x) => x?.mainIndex === index,
                                )?.index === gIndex &&
                                Number(
                                  criticalData?.find((x) => x?.index === gIndex)
                                    ?.data,
                                ) > Number(data?.critical_high_value) &&
                                (Number(
                                  criticalData?.find((x) => x?.index === gIndex)
                                    ?.data,
                                ) < Number(data?.low) ||
                                  Number(
                                    criticalData?.find(
                                      (x) => x?.index === gIndex,
                                    )?.data,
                                  ) > Number(data?.high)))
                                ? {
                                    display: "flex",
                                    alignItems: "center",
                                    background: "#f09999",
                                  }
                                : {
                                    display: "flex",
                                    alignItems: "center",
                                  }
                            }
                          >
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
                                    {data?.machine_name}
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
                                      {data?.machine_code}
                                    </Typography>
                                  </Box>
                                </Stack>
                              </Box>
                            </Typography>
                          </Grid>
                        </React.Fragment>
                      ))}
                    </Grid>

                    {item?.is_special_instruction &&
                      item.note_type === "textbox" && (
                        <Grid sm={6}>
                          <InputRF
                            name={`numeric_group.${index}.special_instruction_normal`}
                            label={"Discription"}
                            disabled={
                              disable && item?.save_status_value === "SAVED"
                            }
                            tabIndex={50 * (index + 1)}
                          ></InputRF>
                        </Grid>
                      )}
                    {item?.is_special_instruction &&
                      item.note_type === "textarea" && (
                        <Grid sm={6}>
                          <TextAreaRF
                            name={`numeric_group.${index}.special_instruction_normal`}
                            minRows={4}
                            label={"Discription"}
                            disabled={
                              disable && item?.save_status_value === "SAVED"
                            }
                            tabIndex={50 * (index + 1)}
                          ></TextAreaRF>
                        </Grid>
                      )}
                    {item?.is_special_instruction &&
                      item.note_type === "ckeditor" && (
                        <Grid sm={6}>
                          <CKEditorClientRF
                            name={`numeric_group.${index}.special_instruction_normal`}
                            label={"Discription"}
                            title={"Discription"}
                            disabled={
                              disable && item?.save_status_value === "SAVED"
                            }
                            tabIndex={50 * (index + 1)}
                          ></CKEditorClientRF>
                        </Grid>
                      )}
                    {item?.is_show_remarks &&
                      item.note_type_remarks === "textbox" && (
                        <Grid sm={6}>
                          <InputRF
                            name={`numeric_group.${index}.remarks`}
                            label={"Remarks"}
                            disabled={
                              disable && item?.save_status_value === "SAVED"
                            }
                            tabIndex={51 * (index + 1)}
                          ></InputRF>
                        </Grid>
                      )}
                    {item?.is_show_remarks &&
                      item.note_type_remarks === "textarea" && (
                        <Grid sm={6}>
                          <TextAreaRF
                            name={`numeric_group.${index}.remarks`}
                            minRows={4}
                            label={"Remarks"}
                            disabled={
                              disable && item?.save_status_value === "SAVED"
                            }
                            tabIndex={51 * (index + 1)}
                          ></TextAreaRF>
                        </Grid>
                      )}
                    {item?.is_show_remarks &&
                      item.note_type_remarks === "ckeditor" && (
                        <Grid sm={6}>
                          <CKEditorClientRF
                            name={`numeric_group.${index}.remarks`}
                            label={"Remarks"}
                            title={"Remarks"}
                            disabled={
                              disable && item?.save_status_value === "SAVED"
                            }
                            tabIndex={51 * (index + 1)}
                          ></CKEditorClientRF>
                        </Grid>
                      )}
                    <Grid sm={12}>
                      <CKEditorClientRF
                        name={`numeric_group.${index}.conclusion`}
                        label={"Conclusion"}
                        disabled={
                          disable && item?.save_status_value === "SAVED"
                        }
                        tabIndex={51 * (index + 2)}
                        isHeaderLess={true}
                      ></CKEditorClientRF>
                    </Grid>
                  </React.Fragment>
                </Grid>
              </LayoutSet2>
            </Grid>
            // <Accordion>
            //   <AccordionSummary variant="soft">
            //     <Checkbox label={item.component_name} />
            //   </AccordionSummary>
            //   <AccordionDetails>

            //   </AccordionDetails>
            // </Accordion>
          );
        })}
      {showSmall &&
        numeric_group?.map((item: IBillingTest, index: number) => (
          <Grid xs={12} sm={12} md={12} key={item?.billing_line_id}>
            <LayoutSet2
              title={
                <Stack about={"accordionToolbarContainer"}>
                  <CheckboxRF
                    name={`numeric_group.${index}.chk_checkbox`}
                    label={item.item_name}
                    tabIndex={10}
                  ></CheckboxRF>
                  <SelectRF
                    name={`numeric_group.${index}.ddl_pathologist`}
                    startDecorator={
                      <Typography level="body-sm">Pathologist</Typography>
                    }
                    tabIndex={11}
                    placeholder={"Pathologist"}
                    disabled={disable && item?.save_status_value === "SAVED"}
                  >
                    {pathoName &&
                      pathoName?.map((data, index) => (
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
                            {item?.sample_collection_date ? (
                              <ReactTimeAgo
                                date={new Date(item?.sample_collection_date)}
                                locale="en-US"
                              />
                            ) : (
                              ""
                            )}
                          </Typography>
                          <Typography level="title-sm">
                            Collected by: {item?.sample_collected_by}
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
                            item?.sample_collection_date,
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
                        {item?.sample_type}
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
                        name={`numeric_group.${index}.report_date`}
                        maxDate={new Date()}
                        minDate={
                          item?.sample_collection_date
                            ? new Date(item?.sample_collection_date)
                            : item?.billing_date
                              ? new Date(item?.billing_date)
                              : undefined
                        }
                        sx={{ width: "130px" }}
                        tabIndex={12}
                        disabled={
                          disable && item?.save_status_value === "SAVED"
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
                        name={`numeric_group.${index}.report_time`}
                        sx={{ width: "130px" }}
                        // tabIndex={13}
                        disabled={
                          disable && item?.save_status_value === "SAVED"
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
                      <Chip {...chipVarCol(item.pending_status)}>
                        {item.pending_status}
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
              <Grid
                container
                sx={containerSpacing2CSS}
                key={item?.billing_line_id}
              >
                {item?.details?.map((data, gIndex) => (
                  <Grid
                    container
                    key={data?.patient_test_result_line_id}
                    xs={12}
                    sx={containerSpacing2CSS}
                  >
                    <Grid
                      xs={1}
                      sx={
                        (criticalData?.find((x) => x?.mainIndex === index)
                          ?.data &&
                          criticalData?.find((x) => x?.mainIndex === index)
                            ?.index === gIndex &&
                          Number(
                            criticalData?.find((x) => x?.index === gIndex)
                              ?.data,
                          ) < Number(data?.critical_low_value) &&
                          (Number(
                            criticalData?.find((x) => x?.index === gIndex)
                              ?.data,
                          ) < Number(data?.low) ||
                            Number(
                              criticalData?.find((x) => x?.index === gIndex)
                                ?.data,
                            ) > Number(data?.high))) ||
                        (criticalData?.find((x) => x?.mainIndex === index)
                          ?.data &&
                          criticalData?.find((x) => x?.mainIndex === index)
                            ?.index === gIndex &&
                          Number(
                            criticalData?.find((x) => x?.index === gIndex)
                              ?.data,
                          ) > Number(data?.critical_high_value) &&
                          (Number(
                            criticalData?.find((x) => x?.index === gIndex)
                              ?.data,
                          ) < Number(data?.low) ||
                            Number(
                              criticalData?.find((x) => x?.index === gIndex)
                                ?.data,
                            ) > Number(data?.high)))
                          ? {
                              display: "flex",
                              alignItems: "center",
                              background: "#f09999",
                            }
                          : {
                              display: "flex",
                              alignItems: "center",
                            }
                      }
                    >
                      <Typography level="title-sm">{gIndex + 1}</Typography>
                    </Grid>

                    <Grid
                      xs={11}
                      sx={
                        (criticalData?.find((x) => x?.mainIndex === index)
                          ?.data &&
                          criticalData?.find((x) => x?.mainIndex === index)
                            ?.index === gIndex &&
                          Number(
                            criticalData?.find((x) => x?.index === gIndex)
                              ?.data,
                          ) < Number(data?.critical_low_value) &&
                          (Number(
                            criticalData?.find((x) => x?.index === gIndex)
                              ?.data,
                          ) < Number(data?.low) ||
                            Number(
                              criticalData?.find((x) => x?.index === gIndex)
                                ?.data,
                            ) > Number(data?.high))) ||
                        (criticalData?.find((x) => x?.mainIndex === index)
                          ?.data &&
                          criticalData?.find((x) => x?.mainIndex === index)
                            ?.index === gIndex &&
                          Number(
                            criticalData?.find((x) => x?.index === gIndex)
                              ?.data,
                          ) > Number(data?.critical_high_value) &&
                          (Number(
                            criticalData?.find((x) => x?.index === gIndex)
                              ?.data,
                          ) < Number(data?.low) ||
                            Number(
                              criticalData?.find((x) => x?.index === gIndex)
                                ?.data,
                            ) > Number(data?.high)))
                          ? {
                              // display: "flex",
                              // alignItems: "center",
                              background: "#f09999",
                            }
                          : {
                              // display: "flex",
                              // alignItems: "center",
                            }
                      }
                    >
                      <InputRF
                        name={`numeric_group.${index}.details.${gIndex}.result`}
                        label={data?.test_name}
                        tabIndex={Number(14 + gIndex)}
                        disabled={
                          disable && item?.save_status_value === "SAVED"
                        }
                        onBlur={(event: React.BaseSyntheticEvent) => {
                          const value = event.target.value;
                          const decimalPlaces =
                            data?.result_type?.split(".")[1]?.length || 0;

                          const formattedValue = Number(
                            event.target.value,
                          ).toFixed(decimalPlaces);

                          setValue(
                            `numeric_group.${index}.details.${cIndex}.result`,
                            formattedValue,
                          );
                          setCriticalData((prev) => {
                            const exists = prev.find(
                              (item) =>
                                item.mainIndex === index &&
                                item.index === gIndex,
                            );

                            if (exists) {
                              return prev.map((item) =>
                                item.mainIndex === index &&
                                item.index === gIndex
                                  ? {
                                      ...item,
                                      data: value ?? data?.result ?? "",
                                    }
                                  : item,
                              );
                            }

                            return [
                              ...prev,
                              {
                                mainIndex: index,
                                index: gIndex,
                                data: value ?? data?.result ?? "",
                              },
                            ];
                          });
                        }}
                        endDecorator={
                          <Stack>
                            <Tooltip title={data?.uom}>
                              <Typography
                                level="title-sm"
                                sx={{
                                  textOverflow: "ellipsis",
                                  maxWidth: "50px",
                                  whiteSpace: "nowrap",
                                  overflow: "hidden",
                                }}
                              >
                                {data?.uom}
                              </Typography>
                            </Tooltip>
                          </Stack>
                        }
                      ></InputRF>
                    </Grid>
                    <Grid
                      xs={12}
                      sx={
                        (criticalData?.find((x) => x?.mainIndex === index)
                          ?.data &&
                          criticalData?.find((x) => x?.mainIndex === index)
                            ?.index === gIndex &&
                          Number(
                            criticalData?.find((x) => x?.index === gIndex)
                              ?.data,
                          ) < Number(data?.critical_low_value) &&
                          (Number(
                            criticalData?.find((x) => x?.index === gIndex)
                              ?.data,
                          ) < Number(data?.low) ||
                            Number(
                              criticalData?.find((x) => x?.index === gIndex)
                                ?.data,
                            ) > Number(data?.high))) ||
                        (criticalData?.find((x) => x?.mainIndex === index)
                          ?.data &&
                          criticalData?.find((x) => x?.mainIndex === index)
                            ?.index === gIndex &&
                          Number(
                            criticalData?.find((x) => x?.index === gIndex)
                              ?.data,
                          ) > Number(data?.critical_high_value) &&
                          (Number(
                            criticalData?.find((x) => x?.index === gIndex)
                              ?.data,
                          ) < Number(data?.low) ||
                            Number(
                              criticalData?.find((x) => x?.index === gIndex)
                                ?.data,
                            ) > Number(data?.high)))
                          ? {
                              display: "flex",
                              alignItems: "center",
                              background: "#f09999",
                            }
                          : {
                              display: "flex",
                              alignItems: "center",
                            }
                      }
                    >
                      <Typography level="title-sm">
                        {"Ref Range : "}
                        {data?.low} - {data?.high}
                      </Typography>
                    </Grid>
                    <Grid
                      xs={12}
                      sx={
                        (criticalData?.find((x) => x?.mainIndex === index)
                          ?.data &&
                          criticalData?.find((x) => x?.mainIndex === index)
                            ?.index === gIndex &&
                          Number(
                            criticalData?.find((x) => x?.index === gIndex)
                              ?.data,
                          ) < Number(data?.critical_low_value) &&
                          (Number(
                            criticalData?.find((x) => x?.index === gIndex)
                              ?.data,
                          ) < Number(data?.low) ||
                            Number(
                              criticalData?.find((x) => x?.index === gIndex)
                                ?.data,
                            ) > Number(data?.high))) ||
                        (criticalData?.find((x) => x?.mainIndex === index)
                          ?.data &&
                          criticalData?.find((x) => x?.mainIndex === index)
                            ?.index === gIndex &&
                          Number(
                            criticalData?.find((x) => x?.index === gIndex)
                              ?.data,
                          ) > Number(data?.critical_high_value) &&
                          (Number(
                            criticalData?.find((x) => x?.index === gIndex)
                              ?.data,
                          ) < Number(data?.low) ||
                            Number(
                              criticalData?.find((x) => x?.index === gIndex)
                                ?.data,
                            ) > Number(data?.high)))
                          ? {
                              display: "flex",
                              alignItems: "center",
                              background: "#f09999",
                            }
                          : {
                              display: "flex",
                              alignItems: "center",
                            }
                      }
                    >
                      <Typography level="body-sm">
                        {"Last Result : "}
                        <Link
                          onClick={() => {
                            seCompId(data?.comp_id);
                            setModelOpen(true);
                          }}
                        >
                          {data?.last_result}
                        </Link>
                      </Typography>
                    </Grid>
                    <Grid
                      xs={12}
                      sx={
                        (criticalData?.find((x) => x?.mainIndex === index)
                          ?.data &&
                          criticalData?.find((x) => x?.mainIndex === index)
                            ?.index === gIndex &&
                          Number(
                            criticalData?.find((x) => x?.index === gIndex)
                              ?.data,
                          ) < Number(data?.critical_low_value) &&
                          (Number(
                            criticalData?.find((x) => x?.index === gIndex)
                              ?.data,
                          ) < Number(data?.low) ||
                            Number(
                              criticalData?.find((x) => x?.index === gIndex)
                                ?.data,
                            ) > Number(data?.high))) ||
                        (criticalData?.find((x) => x?.mainIndex === index)
                          ?.data &&
                          criticalData?.find((x) => x?.mainIndex === index)
                            ?.index === gIndex &&
                          Number(
                            criticalData?.find((x) => x?.index === gIndex)
                              ?.data,
                          ) > Number(data?.critical_high_value) &&
                          (Number(
                            criticalData?.find((x) => x?.index === gIndex)
                              ?.data,
                          ) < Number(data?.low) ||
                            Number(
                              criticalData?.find((x) => x?.index === gIndex)
                                ?.data,
                            ) > Number(data?.high)))
                          ? {
                              display: "flex",
                              alignItems: "center",
                              background: "#f09999",
                            }
                          : {
                              display: "flex",
                              alignItems: "center",
                            }
                      }
                    >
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
                    <Grid
                      xs={12}
                      sx={
                        (criticalData?.find((x) => x?.mainIndex === index)
                          ?.data &&
                          criticalData?.find((x) => x?.mainIndex === index)
                            ?.index === gIndex &&
                          Number(
                            criticalData?.find((x) => x?.index === gIndex)
                              ?.data,
                          ) < Number(data?.critical_low_value) &&
                          (Number(
                            criticalData?.find((x) => x?.index === gIndex)
                              ?.data,
                          ) < Number(data?.low) ||
                            Number(
                              criticalData?.find((x) => x?.index === gIndex)
                                ?.data,
                            ) > Number(data?.high))) ||
                        (criticalData?.find((x) => x?.mainIndex === index)
                          ?.data &&
                          criticalData?.find((x) => x?.mainIndex === index)
                            ?.index === gIndex &&
                          Number(
                            criticalData?.find((x) => x?.index === gIndex)
                              ?.data,
                          ) > Number(data?.critical_high_value) &&
                          (Number(
                            criticalData?.find((x) => x?.index === gIndex)
                              ?.data,
                          ) < Number(data?.low) ||
                            Number(
                              criticalData?.find((x) => x?.index === gIndex)
                                ?.data,
                            ) > Number(data?.high)))
                          ? {
                              display: "flex",
                              alignItems: "center",
                              background: "#f09999",
                            }
                          : {
                              display: "flex",
                              alignItems: "center",
                            }
                      }
                    >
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
                              {data?.machine_name}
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
                                {data?.machine_code}
                              </Typography>
                            </Box>
                          </Stack>
                        </Box>
                      </Typography>
                    </Grid>
                    <Divider />
                  </Grid>
                ))}

                {item?.is_special_instruction &&
                  item.note_type === "textbox" && (
                    <Grid md={6}>
                      <InputRF
                        name={`numeric_group.${index}.special_instruction_normal`}
                        label={"Discription"}
                        disabled={
                          disable && item?.save_status_value === "SAVED"
                        }
                      ></InputRF>
                    </Grid>
                  )}
                {item?.is_special_instruction &&
                  item.note_type === "textarea" && (
                    <Grid md={6}>
                      <TextAreaRF
                        name={`numeric_group.${index}.special_instruction_normal`}
                        minRows={4}
                        label={"Discription"}
                        disabled={
                          disable && item?.save_status_value === "SAVED"
                        }
                      ></TextAreaRF>
                    </Grid>
                  )}
                {item?.is_special_instruction &&
                  item.note_type === "ckeditor" && (
                    <Grid md={6}>
                      <CKEditorClientRF
                        name={`numeric_group.${index}.special_instruction_normal`}
                        label={"Discription"}
                        title={"Discription"}
                        disabled={
                          disable && item?.save_status_value === "SAVED"
                        }
                      ></CKEditorClientRF>
                    </Grid>
                  )}
                {item?.is_show_remarks &&
                  item.note_type_remarks === "textbox" && (
                    <Grid md={6}>
                      <InputRF
                        name={`numeric_group.${index}.remarks`}
                        label={"Remarks"}
                        disabled={
                          disable && item?.save_status_value === "SAVED"
                        }
                      ></InputRF>
                    </Grid>
                  )}
                {item?.is_show_remarks &&
                  item.note_type_remarks === "textarea" && (
                    <Grid md={6}>
                      <TextAreaRF
                        name={`numeric_group.${index}.remarks`}
                        minRows={4}
                        label={"Remarks"}
                        disabled={
                          disable && item?.save_status_value === "SAVED"
                        }
                      ></TextAreaRF>
                    </Grid>
                  )}
                {item?.is_show_remarks &&
                  item.note_type_remarks === "ckeditor" && (
                    <Grid md={6}>
                      <CKEditorClientRF
                        name={`numeric_group.${index}.remarks`}
                        label={"Remarks"}
                        title={"Remarks"}
                        disabled={
                          disable && item?.save_status_value === "SAVED"
                        }
                      ></CKEditorClientRF>
                    </Grid>
                  )}
                <Grid sm={12}>
                  <CKEditorClientRF
                    name={`numeric_group.${index}.conclusion`}
                    label={"Conclusion"}
                    disabled={disable && item?.save_status_value === "SAVED"}
                    tabIndex={51 * (index + 2)}
                    isHeaderLess={true}
                  ></CKEditorClientRF>
                </Grid>
              </Grid>
            </LayoutSet2>
          </Grid>
          // <Accordion>
          //   <AccordionSummary variant="soft">
          //     <Checkbox label={item.component_name} />
          //   </AccordionSummary>
          //   <AccordionDetails>

          //   </AccordionDetails>
          // </Accordion>
        ))}
      <Modal open={isModelOpen} onClose={() => setModelOpen(false)}>
        <ModalDialog layout="center" sx={{ padding: 0, width: "65vw" }}>
          <ModalClose />

          <Grid sm={12} xs={12} md={12}>
            <Dms_last_result_seg
              lastData={lastResultLists?.data}
              isLoading={isLastResultFetching}
            ></Dms_last_result_seg>
          </Grid>
        </ModalDialog>
      </Modal>
    </FormProvider>
  );
};
export default React.memo(Dms_pathology_test_result_type_numeric_group_seg);
Dms_pathology_test_result_type_numeric_group_seg.displayName =
  "Dms_pathology_test_result_type_numeric_group_seg";
