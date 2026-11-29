//@ts-nocheck
//@ts-ignore

"use client";
import * as React from "react";
import {
  IBillingLine,
  IBillingTest,
  IDoctors,
  IHeaderData,
  ISampleNumData,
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
  Button,
  Link,
  Avatar,
  ListDivider,
  Tooltip,
  Modal,
  ModalDialog,
  ModalClose,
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
import {
  FieldErrors,
  FormProvider,
  useFieldArray,
  useForm,
  useWatch,
} from "react-hook-form";
import LayoutSet2 from "../../../../_Layouts/LayoutSet2";
import DatePickerRF from "@acutech_lib/DatePickerRF";
import TimePickerRF from "@acutech_lib/TimePickerRF";
import TimeAgo from "javascript-time-ago";
import ReactTimeAgo from "react-time-ago";
import en from "javascript-time-ago/locale/en.json";
import { GetPatientLastResultListEP } from "@acutech_WEP_FORMS/DMS/dms_patient_test_resultWEB/dms_patient_test_resultWEB";
import { useQuery } from "@tanstack/react-query";
import Dms_last_result_seg from "./dms_last_result_seg";

import { toast } from "react-toastify";
import Loader1 from "../../../../_Layouts/Loader1";
import { set } from "date-fns";
TimeAgo.addLocale(en);
interface IProps {
  FilterSampleData: IBillingTest[];
  doctorsData: IDoctors[];
  patientId: number;
  edit: boolean;
  showHideApprovalStatus: boolean;
  chkCheckboxValue: boolean;
  pathologist1Watch: string;
}
export interface IData {
  numeric_data: IBillingTest[];
}
const Dms_pathology_test_result_type_numeric_seg = ({
  ref,
  ...props
}: IProps & {
  ref: React.RefObject<unknown>;
}) => {
  console.time("numericData");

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
      case "Sample Awaited":
        return {
          variant: "soft",
          color: "neutral",
        };
      case "Sample Collected":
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
  const { fields: numeric_data, update: updateProgress } = useFieldArray({
    control,
    name: "numeric_data",
  });

  React.useEffect(() => {
    if (props?.FilterSampleData) {
      setValue("numeric_data", props?.FilterSampleData);
    }
  }, [props?.FilterSampleData]);
  console.log("FilterSampleData===", props?.FilterSampleData);
  const [criticalData, setCriticalData] = React.useState<
    {
      mainIndex: number | null;

      index: number | null;
      data: string;
    }[]
  >([]);

  React.useEffect(() => {
    setCriticalData(
      numeric_data?.flatMap(
        (x, mainIndex) =>
          x?.details?.map((y, index) => ({
            mainIndex,
            index,
            data: y.result,
          })) || [],
      ),
    );
  }, [numeric_data]);
  const [isModelOpen, setModelOpen] = React.useState<boolean>(false);
  React.useImperativeHandle(ref, () => ({
    getData: async () => {
      let params: IBillingTest[] = [];
      let isValid = false;
      await handleSubmit(
        (param: IData) => {
          const vDiease = param.numeric_data;

          params.push(...vDiease);

          console.log("params--44", params);
        },
        (param: FieldErrors<IData>) => {
          // isValid = true;
          const fieldError = Object.keys(param)[0] as unknown as IData;
          const eProperty = fieldError as unknown as keyof FieldErrors<IData>;
          toast.error(param[eProperty]?.message);
        },
      )();

      return params;
    },
  }));
  console.log("criticalData---", criticalData);

  const [disable, setDisable] = React.useState(false);

  React.useEffect(() => {
    if (
      numeric_data &&
      numeric_data[0]?.pending_status?.toUpperCase() === "APPROVED"
    ) {
      setDisable(true);
    } else if (props?.edit) {
      setDisable(props?.edit);
    } else {
      setDisable(false);
    }
  }, [numeric_data, props?.edit]);

  const [compId, seCompId] = React.useState<number>(0);
  const [cIndex, setCIndex] = React.useState(0);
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
  console.timeEnd("numericData");
  // const hhh = useWatch("numeric_data");
  // console.log("hhh---", hhh);
  React.useEffect(() => {
    if (props?.chkCheckboxValue === true) {
      numeric_data?.map((x, ind) =>
        setValue(`numeric_data.${ind}.chk_checkbox`, true),
      );
    } else if (props?.chkCheckboxValue === false) {
      numeric_data?.map((x, ind) =>
        setValue(`numeric_data.${ind}.chk_checkbox`, false),
      );
    }
    if (props?.pathologist1Watch) {
      numeric_data?.map((x, ind) =>
        setValue(
          `numeric_data.${ind}.ddl_pathologist`,
          Number(props?.pathologist1Watch),
        ),
      );
    }
  }, [props?.chkCheckboxValue, props?.pathologist1Watch]);
  return (
    <React.Fragment>
      <FormProvider {...formMethods}>
        {showBig &&
          numeric_data?.map((cData: IBillingTest, index: number) => {
            console.log("cData--1", cData);
            const watchReportDate = watch(`numeric_data.${index}.report_date`);
            return (
              <Grid xs={12} sm={12} md={12} key={cData?.billing_line_id}>
                <LayoutSet2
                  title={
                    <Stack
                      about={"accordionToolbarContainer"}
                      sx={CSSMinWidthForName}
                    >
                      <CheckboxRF
                        name={`numeric_data.${index}.chk_checkbox`}
                        label={cData.item_name}
                        tabIndex={index + 1}
                      ></CheckboxRF>
                      <SelectRF
                        name={`numeric_data.${index}.ddl_pathologist`}
                        startDecorator={
                          <Typography level="body-sm">Pathologist</Typography>
                        }
                        tabIndex={2}
                        placeholder={"Pathologist"}
                        disabled={
                          disable && cData?.save_status_value === "SAVED"
                        }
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
                  sx={{
                    borderRadius: "5px",
                    border: "1px solid #64b5f67a",
                    boxShadow: "rgba(0, 0, 0)",
                  }}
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
                      <Stack
                        direction="column"
                        alignItems="start"
                        spacing={0.2}
                      >
                        <Tooltip
                          variant="outlined"
                          arrow
                          title={
                            <Box
                              sx={{ display: "flex", flexDirection: "column" }}
                            >
                              <Typography level="title-sm">
                                Collected:{" "}
                                {cData?.sample_collection_date ? (
                                  <ReactTimeAgo
                                    date={
                                      new Date(cData?.sample_collection_date)
                                    }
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
                            direction="row"
                            alignItems="start"
                            spacing={0.2}
                            sx={{
                              flexDirection: {
                                sm: "column",
                                md: "row",
                                lg: "row",
                              },
                            }}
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
                      <Stack
                        direction="column"
                        alignItems="start"
                        spacing={0.2}
                      >
                        <Stack
                          direction="row"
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
                            name={`numeric_data.${index}.report_date`}
                            minDate={
                              cData?.sample_collection_date
                                ? new Date(cData?.sample_collection_date)
                                : cData?.billing_date
                                  ? new Date(cData?.billing_date)
                                  : undefined
                            }
                            sx={{ width: "130px" }}
                            maxDate={new Date()}
                            tabIndex={3}
                            disabled={
                              disable && cData?.save_status_value === "SAVED"
                            }
                          />
                        </Stack>
                        <Stack
                          direction="row"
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
                            name={`numeric_data.${index}.report_time`}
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
                                  ? set(
                                      new Date(cData.sample_collection_date),
                                      {
                                        hours: 0,
                                        minutes: 0,
                                        seconds: 0,
                                        milliseconds: 0,
                                      },
                                    )
                                  : cData?.billing_date &&
                                      new Date(
                                        cData.billing_date,
                                      ).toDateString() ===
                                        new Date(watchReportDate).toDateString()
                                    ? set(new Date(cData.billing_date), {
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
                >
                  <Grid container sx={containerSpacing2CSS}>
                    <React.Fragment key={cData?.billing_line_id}>
                      <Grid container sm={12}>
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
                        {cData?.details?.map((x, cindex) => (
                          <React.Fragment key={x?.patient_test_result_line_id}>
                            <Grid
                              sm={0.8}
                              p={0.5}
                              border={"1px solid #f0f0f0"}
                              sx={
                                (criticalData?.find(
                                  (x) => x?.mainIndex === index,
                                )?.data &&
                                  criticalData?.find(
                                    (x) => x?.mainIndex === index,
                                  )?.index === cindex &&
                                  Number(
                                    criticalData?.find(
                                      (x) => x?.index === cindex,
                                    )?.data,
                                  ) < Number(x?.critical_low_value) &&
                                  (Number(
                                    criticalData?.find(
                                      (x) => x?.index === cindex,
                                    )?.data,
                                  ) < Number(x?.low) ||
                                    (criticalData?.find(
                                      (x) => x?.mainIndex === index,
                                    )?.data &&
                                      Number(
                                        criticalData?.find(
                                          (x) => x?.index === cindex,
                                        )?.data,
                                      ) > Number(x?.high)))) ||
                                (criticalData?.find(
                                  (x) => x?.mainIndex === index,
                                )?.data &&
                                  criticalData?.find(
                                    (x) => x?.mainIndex === index,
                                  )?.index === cindex &&
                                  Number(
                                    criticalData?.find(
                                      (x) => x?.index === cindex,
                                    )?.data,
                                  ) > Number(x?.critical_high_value) &&
                                  (Number(
                                    criticalData?.find(
                                      (x) => x?.index === cindex,
                                    )?.data,
                                  ) < Number(x?.low) ||
                                    (criticalData?.find(
                                      (x) => x?.mainIndex === index,
                                    )?.data &&
                                      Number(
                                        criticalData?.find(
                                          (x) => x?.index === cindex,
                                        )?.data,
                                      ) > Number(x?.high))))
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
                                {cindex + 1}
                              </Typography>
                            </Grid>
                            <Grid
                              sm={3.1}
                              p={0.5}
                              border={"1px solid #f0f0f0"}
                              sx={
                                (criticalData?.find(
                                  (x) => x?.mainIndex === index,
                                )?.data &&
                                  criticalData?.find(
                                    (x) => x?.mainIndex === index,
                                  )?.index === cindex &&
                                  Number(
                                    criticalData?.find(
                                      (x) => x?.index === cindex,
                                    )?.data,
                                  ) < Number(x?.critical_low_value) &&
                                  (Number(
                                    criticalData?.find(
                                      (x) => x?.index === cindex,
                                    )?.data,
                                  ) < Number(x?.low) ||
                                    Number(
                                      criticalData?.find(
                                        (x) => x?.index === cindex,
                                      )?.data,
                                    ) > Number(x?.high))) ||
                                (criticalData?.find(
                                  (x) => x?.mainIndex === index,
                                )?.data &&
                                  criticalData?.find(
                                    (x) => x?.mainIndex === index,
                                  )?.index === cindex &&
                                  Number(
                                    criticalData?.find(
                                      (x) => x?.index === cindex,
                                    )?.data,
                                  ) > Number(x?.critical_high_value) &&
                                  (Number(
                                    criticalData?.find(
                                      (x) => x?.index === cindex,
                                    )?.data,
                                  ) < Number(x?.low) ||
                                    Number(
                                      criticalData?.find(
                                        (x) => x?.index === cindex,
                                      )?.data,
                                    ) > Number(x?.high)))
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
                                {x.test_name}
                              </Typography>
                            </Grid>
                            <Grid
                              sm={2}
                              p={0.5}
                              border={"1px solid #f0f0f0"}
                              sx={
                                (criticalData?.find(
                                  (x) => x?.mainIndex === index,
                                )?.data &&
                                  criticalData?.find(
                                    (x) => x?.mainIndex === index,
                                  )?.index === cindex &&
                                  Number(
                                    criticalData?.find(
                                      (x) => x?.index === cindex,
                                    )?.data,
                                  ) < Number(x?.critical_low_value) &&
                                  (Number(
                                    criticalData?.find(
                                      (x) => x?.index === cindex,
                                    )?.data,
                                  ) < Number(x?.low) ||
                                    Number(
                                      criticalData?.find(
                                        (x) => x?.index === cindex,
                                      )?.data,
                                    ) > Number(x?.high))) ||
                                (criticalData?.find(
                                  (x) => x?.mainIndex === index,
                                )?.data &&
                                  criticalData?.find(
                                    (x) => x?.mainIndex === index,
                                  )?.index === cindex &&
                                  Number(
                                    criticalData?.find(
                                      (x) => x?.index === cindex,
                                    )?.data,
                                  ) > Number(x?.critical_high_value) &&
                                  (Number(
                                    criticalData?.find(
                                      (x) => x?.index === cindex,
                                    )?.data,
                                  ) < Number(x?.low) ||
                                    Number(
                                      criticalData?.find(
                                        (x) => x?.index === cindex,
                                      )?.data,
                                    ) > Number(x?.high)))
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
                                name={`numeric_data.${index}.details.${cindex}.result`}
                                tabIndex={5 + cindex}
                                disabled={
                                  disable &&
                                  cData?.save_status_value === "SAVED"
                                }
                                onBlur={(event: React.BaseSyntheticEvent) => {
                                  const value = event.target.value;
                                  const decimalPlaces =
                                    data?.result_type?.split(".")[1]?.length ||
                                    0;

                                  const formattedValue = Number(
                                    event.target.value,
                                  ).toFixed(decimalPlaces);

                                  setValue(
                                    `numeric_data.${index}.details.${cIndex}.result`,
                                    formattedValue,
                                  );
                                  setCriticalData((prev) => {
                                    const exists = prev.find(
                                      (item) =>
                                        item.mainIndex === index &&
                                        item.index === cindex,
                                    );

                                    if (exists) {
                                      return prev.map((item) =>
                                        item.mainIndex === index &&
                                        item.index === cindex
                                          ? {
                                              ...item,
                                              data: value ?? x?.result ?? "",
                                            }
                                          : item,
                                      );
                                    }

                                    return [
                                      ...prev,
                                      {
                                        mainIndex: index,
                                        index: cindex,
                                        data: value ?? x?.result ?? "",
                                      },
                                    ];
                                  });
                                }}
                                type="number"
                                endDecorator={
                                  <Typography
                                    level="title-sm"
                                    sx={{
                                      textOverflow: "ellipsis",
                                      maxWidth: "50px",
                                      whiteSpace: "nowrap",
                                      overflow: "hidden",
                                    }}
                                  >
                                    {x?.uom}
                                  </Typography>
                                }
                              ></InputRF>
                            </Grid>
                            <Grid
                              sm={1.6}
                              p={0.5}
                              border={"1px solid #f0f0f0"}
                              sx={
                                (criticalData?.find(
                                  (x) => x?.mainIndex === index,
                                )?.data &&
                                  criticalData?.find(
                                    (x) => x?.mainIndex === index,
                                  )?.index === cindex &&
                                  Number(
                                    criticalData?.find(
                                      (x) => x?.index === cindex,
                                    )?.data,
                                  ) < Number(x?.critical_low_value) &&
                                  (Number(
                                    criticalData?.find(
                                      (x) => x?.index === cindex,
                                    )?.data,
                                  ) < Number(x?.low) ||
                                    Number(
                                      criticalData?.find(
                                        (x) => x?.index === cindex,
                                      )?.data,
                                    ) > Number(x?.high))) ||
                                (criticalData?.find(
                                  (x) => x?.mainIndex === index,
                                )?.data &&
                                  criticalData?.find(
                                    (x) => x?.mainIndex === index,
                                  )?.index === cindex &&
                                  Number(
                                    criticalData?.find(
                                      (x) => x?.index === cindex,
                                    )?.data,
                                  ) > Number(x?.critical_high_value) &&
                                  (Number(
                                    criticalData?.find(
                                      (x) => x?.index === cindex,
                                    )?.data,
                                  ) < Number(x?.low) ||
                                    Number(
                                      criticalData?.find(
                                        (x) => x?.index === cindex,
                                      )?.data,
                                    ) > Number(x?.high)))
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
                              {x?.critical_low_value &&
                              x?.critical_high_value ? (
                                <Tooltip
                                  title={
                                    <Typography level={"body-xs"}>
                                      {x?.critical_low_value} -{" "}
                                      {x?.critical_high_value}
                                    </Typography>
                                  }
                                  arrow
                                  variant="soft"
                                >
                                  <Typography level="title-sm">
                                    {x?.low} - {x?.high}
                                  </Typography>
                                </Tooltip>
                              ) : (
                                <Typography level="title-sm">
                                  {x?.low} - {x?.high}
                                </Typography>
                              )}
                            </Grid>

                            <Grid
                              sm={1}
                              p={0.5}
                              border={"1px solid #f0f0f0"}
                              sx={
                                (criticalData?.find(
                                  (x) => x?.mainIndex === index,
                                )?.data &&
                                  criticalData?.find(
                                    (x) => x?.mainIndex === index,
                                  )?.index === cindex &&
                                  Number(
                                    criticalData?.find(
                                      (x) => x?.index === cindex,
                                    )?.data,
                                  ) < Number(x?.critical_low_value) &&
                                  (Number(
                                    criticalData?.find(
                                      (x) => x?.index === cindex,
                                    )?.data,
                                  ) < Number(x?.low) ||
                                    Number(
                                      criticalData?.find(
                                        (x) => x?.index === cindex,
                                      )?.data,
                                    ) > Number(x?.high))) ||
                                (criticalData?.find(
                                  (x) => x?.mainIndex === index,
                                )?.data &&
                                  criticalData?.find(
                                    (x) => x?.mainIndex === index,
                                  )?.index === cindex &&
                                  Number(
                                    criticalData?.find(
                                      (x) => x?.index === cindex,
                                    )?.data,
                                  ) > Number(x?.critical_high_value) &&
                                  (Number(
                                    criticalData?.find(
                                      (x) => x?.index === cindex,
                                    )?.data,
                                  ) < Number(x?.low) ||
                                    Number(
                                      criticalData?.find(
                                        (x) => x?.index === cindex,
                                      )?.data,
                                    ) > Number(x?.high)))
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
                                <Link
                                  onClick={() => {
                                    seCompId(x?.comp_id);
                                    setModelOpen(true);
                                  }}
                                >
                                  {x?.last_result}
                                </Link>
                              </Typography>
                            </Grid>
                            <Grid
                              sm={1.5}
                              p={0.5}
                              border={"1px solid #f0f0f0"}
                              sx={
                                (criticalData?.find(
                                  (x) => x?.mainIndex === index,
                                )?.data &&
                                  criticalData?.find(
                                    (x) => x?.mainIndex === index,
                                  )?.index === cindex &&
                                  Number(
                                    criticalData?.find(
                                      (x) => x?.index === cindex,
                                    )?.data,
                                  ) < Number(x?.critical_low_value) &&
                                  (Number(
                                    criticalData?.find(
                                      (x) => x?.index === cindex,
                                    )?.data,
                                  ) < Number(x?.low) ||
                                    Number(
                                      criticalData?.find(
                                        (x) => x?.index === cindex,
                                      )?.data,
                                    ) > Number(x?.high))) ||
                                (criticalData?.find(
                                  (x) => x?.mainIndex === index,
                                )?.data &&
                                  criticalData?.find(
                                    (x) => x?.mainIndex === index,
                                  )?.index === cindex &&
                                  Number(
                                    criticalData?.find(
                                      (x) => x?.index === cindex,
                                    )?.data,
                                  ) > Number(x?.critical_high_value) &&
                                  (Number(
                                    criticalData?.find(
                                      (x) => x?.index === cindex,
                                    )?.data,
                                  ) < Number(x?.low) ||
                                    Number(
                                      criticalData?.find(
                                        (x) => x?.index === cindex,
                                      )?.data,
                                    ) > Number(x?.high)))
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
                              <Tooltip title={x?.created_by}>
                                <Typography
                                  level="title-sm"
                                  sx={{
                                    textOverflow: "ellipsis",
                                    whiteSpace: "nowrap",
                                    maxWidth: "93px",
                                    overflow: "hidden",
                                  }}
                                >
                                  {x?.created_by}
                                </Typography>
                              </Tooltip>
                            </Grid>
                            <Grid
                              sm={2}
                              p={0.5}
                              border={"1px solid #f0f0f0"}
                              sx={
                                (criticalData?.find(
                                  (x) => x?.mainIndex === index,
                                )?.data &&
                                  criticalData?.find(
                                    (x) => x?.mainIndex === index,
                                  )?.index === cindex &&
                                  Number(
                                    criticalData?.find(
                                      (x) => x?.index === cindex,
                                    )?.data,
                                  ) < Number(x?.critical_low_value) &&
                                  (Number(
                                    criticalData?.find(
                                      (x) => x?.index === cindex,
                                    )?.data,
                                  ) < Number(x?.low) ||
                                    Number(
                                      criticalData?.find(
                                        (x) => x?.index === cindex,
                                      )?.data,
                                    ) > Number(x?.high))) ||
                                (criticalData?.find(
                                  (x) => x?.mainIndex === index,
                                )?.data &&
                                  criticalData?.find(
                                    (x) => x?.mainIndex === index,
                                  )?.index === cindex &&
                                  Number(
                                    criticalData?.find(
                                      (x) => x?.index === cindex,
                                    )?.data,
                                  ) > Number(x?.critical_high_value) &&
                                  (Number(
                                    criticalData?.find(
                                      (x) => x?.index === cindex,
                                    )?.data,
                                  ) < Number(x?.low) ||
                                    Number(
                                      criticalData?.find(
                                        (x) => x?.index === cindex,
                                      )?.data,
                                    ) > Number(x?.high)))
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
                                      {x?.machine_name}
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
                                        {x?.machine_code}
                                      </Typography>
                                    </Box>
                                  </Stack>
                                </Box>
                              </Typography>
                            </Grid>
                          </React.Fragment>
                        ))}
                      </Grid>

                      {cData?.is_special_instruction &&
                        cData.note_type === "textbox" && (
                          <Grid sm={6}>
                            <InputRF
                              name={`numeric_data.${index}.special_instruction_normal`}
                              label={cData?.special_instruction_label_normal}
                              disabled={
                                disable && cData?.save_status_value === "SAVED"
                              }
                              tabIndex={8}
                            ></InputRF>
                          </Grid>
                        )}
                      {cData?.is_special_instruction &&
                        cData.note_type === "textarea" && (
                          <Grid sm={6}>
                            <TextAreaRF
                              name={`numeric_data.${index}.special_instruction_normal`}
                              minRows={4}
                              label={cData?.special_instruction_label_normal}
                              disabled={
                                disable && cData?.save_status_value === "SAVED"
                              }
                              tabIndex={8}
                            ></TextAreaRF>
                          </Grid>
                        )}
                      {cData?.is_special_instruction &&
                        cData.note_type === "ckeditor" && (
                          <Grid sm={6}>
                            <CKEditorClientRF
                              name={`numeric_data.${index}.special_instruction_normal`}
                              label={cData?.special_instruction_label_normal}
                              disabled={
                                disable && cData?.save_status_value === "SAVED"
                              }
                              tabIndex={8}
                            ></CKEditorClientRF>
                          </Grid>
                        )}
                      {cData?.is_show_remarks &&
                        cData.note_type_remarks === "textbox" && (
                          <Grid sm={6}>
                            <InputRF
                              name={`numeric_data.${index}.remarks`}
                              label={cData?.remarks_label}
                              disabled={
                                disable && cData?.save_status_value === "SAVED"
                              }
                              tabIndex={9}
                            ></InputRF>
                          </Grid>
                        )}
                      {cData?.is_show_remarks &&
                        cData.note_type_remarks === "textarea" && (
                          <Grid sm={6}>
                            <TextAreaRF
                              name={`numeric_data.${index}.remarks`}
                              minRows={4}
                              label={cData?.remarks_label}
                              disabled={
                                disable && cData?.save_status_value === "SAVED"
                              }
                              tabIndex={9}
                            ></TextAreaRF>
                          </Grid>
                        )}
                      {cData?.is_show_remarks &&
                        cData.note_type_remarks === "ckeditor" && (
                          <Grid sm={6}>
                            <CKEditorClientRF
                              name={`numeric_data.${index}.remarks`}
                              label={cData?.remarks_label}
                              disabled={
                                disable && cData?.save_status_value === "SAVED"
                              }
                              tabIndex={9}
                            ></CKEditorClientRF>
                          </Grid>
                        )}
                      <Grid sm={12}>
                        <CKEditorClientRF
                          name={`numeric_data.${index}.conclusion`}
                          label={"Conclusion"}
                          disabled={
                            disable && cData?.save_status_value === "SAVED"
                          }
                          tabIndex={10}
                          isHeaderLess={true}
                        ></CKEditorClientRF>
                      </Grid>
                    </React.Fragment>
                  </Grid>
                </LayoutSet2>
              </Grid>
            );
          })}

        {showSmall &&
          numeric_data?.map((cData: IBillingTest, index: number) => (
            <Grid xs={12} sm={12} md={12} key={cData?.billing_line_id}>
              <LayoutSet2
                title={
                  <Stack about={"accordionToolbarContainer"}>
                    <CheckboxRF
                      name={`numeric_data.${index}.chk_checkbox`}
                      label={cData.item_name}
                      tabIndex={1}
                    ></CheckboxRF>
                    <SelectRF
                      name={`numeric_data.${index}.ddl_pathologist`}
                      startDecorator={
                        <Typography level="body-sm">Pathologist</Typography>
                      }
                      tabIndex={2}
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
                sx={{
                  borderRadius: "5px",
                  border: "1px solid #64b5f67a",
                  boxShadow: "rgba(0, 0, 0)",
                }}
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
                            sx={{ display: "flex", flexDirection: "column" }}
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
                          direction="row"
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
                          name={`numeric_data.${index}.report_date`}
                          maxDate={new Date()}
                          minDate={
                            cData?.sample_collection_date
                              ? new Date(cData?.sample_collection_date)
                              : cData?.billing_date
                                ? new Date(cData?.billing_date)
                                : undefined
                          }
                          sx={{ width: "130px" }}
                          tabIndex={3}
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
                          name={`numeric_data.${index}.report_time`}
                          sx={{ width: "130px" }}
                          disabled={
                            disable && cData?.save_status_value === "SAVED"
                          }
                          // tabIndex={4}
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
              >
                <Grid container sx={containerSpacing2CSS}>
                  <React.Fragment key={cData?.billing_line_id}>
                    {cData?.details?.map((x, cindex) => (
                      <Grid
                        container
                        key={x?.patient_test_result_line_id}
                        sx={containerSpacing2CSS}
                      >
                        <Grid
                          xs={1}
                          sx={
                            (criticalData?.find((x) => x?.mainIndex === index)
                              ?.data &&
                              criticalData?.find((x) => x?.mainIndex === index)
                                ?.index === cindex &&
                              Number(
                                criticalData?.find((x) => x?.index === cindex)
                                  ?.data,
                              ) < Number(x?.critical_low_value) &&
                              (Number(
                                criticalData?.find((x) => x?.index === cindex)
                                  ?.data,
                              ) < Number(x?.low) ||
                                Number(
                                  criticalData?.find((x) => x?.index === cindex)
                                    ?.data,
                                ) > Number(x?.high))) ||
                            (criticalData?.find((x) => x?.mainIndex === index)
                              ?.data &&
                              criticalData?.find((x) => x?.mainIndex === index)
                                ?.index === cindex &&
                              Number(
                                criticalData?.find((x) => x?.index === cindex)
                                  ?.data,
                              ) > Number(x?.critical_high_value) &&
                              (Number(
                                criticalData?.find((x) => x?.index === cindex)
                                  ?.data,
                              ) < Number(x?.low) ||
                                Number(
                                  criticalData?.find((x) => x?.index === cindex)
                                    ?.data,
                                ) > Number(x?.high)))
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
                          <Typography level="title-sm">{cindex + 1}</Typography>
                        </Grid>
                        <Grid
                          xs={11}
                          sx={
                            (criticalData?.find((x) => x?.mainIndex === index)
                              ?.data &&
                              criticalData?.find((x) => x?.mainIndex === index)
                                ?.index === cindex &&
                              Number(
                                criticalData?.find((x) => x?.index === cindex)
                                  ?.data,
                              ) < Number(x?.critical_low_value) &&
                              (Number(
                                criticalData?.find((x) => x?.index === cindex)
                                  ?.data,
                              ) < Number(x?.low) ||
                                Number(
                                  criticalData?.find((x) => x?.index === cindex)
                                    ?.data,
                                ) > Number(x?.high))) ||
                            (criticalData?.find((x) => x?.mainIndex === index)
                              ?.data &&
                              criticalData?.find((x) => x?.mainIndex === index)
                                ?.index === cindex &&
                              Number(
                                criticalData?.find((x) => x?.index === cindex)
                                  ?.data,
                              ) > Number(x?.critical_high_value) &&
                              (Number(
                                criticalData?.find((x) => x?.index === cindex)
                                  ?.data,
                              ) < Number(x?.low) ||
                                Number(
                                  criticalData?.find((x) => x?.index === cindex)
                                    ?.data,
                                ) > Number(x?.high)))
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
                            name={`numeric_data.${index}.details.${cindex}.result`}
                            tabIndex={5 + cindex}
                            label={x?.test_name}
                            disabled={
                              disable && cData?.save_status_value === "SAVED"
                            }
                            onBlur={(event: React.BaseSyntheticEvent) => {
                              const value = event.target.value;
                              const decimalPlaces =
                                data?.result_type?.split(".")[1]?.length || 0;

                              const formattedValue = Number(
                                event.target.value,
                              ).toFixed(decimalPlaces);

                              setValue(
                                `numeric_data.${index}.details.${cIndex}.result`,
                                formattedValue,
                              );
                              setCriticalData((prev) => {
                                const exists = prev.find(
                                  (item) =>
                                    item.mainIndex === index &&
                                    item.index === cindex,
                                );

                                if (exists) {
                                  return prev.map((item) =>
                                    item.mainIndex === index &&
                                    item.index === cindex
                                      ? {
                                          ...item,
                                          data: value ?? x?.result ?? "",
                                        }
                                      : item,
                                  );
                                }

                                return [
                                  ...prev,
                                  {
                                    mainIndex: index,
                                    index: cindex,
                                    data: value ?? x?.result ?? "",
                                  },
                                ];
                              });
                            }}
                            type="number"
                            endDecorator={
                              <Typography level="title-sm">{x?.uom}</Typography>
                            }
                          ></InputRF>
                        </Grid>
                        <Grid
                          xs={12}
                          sx={
                            (criticalData?.find((x) => x?.mainIndex === index)
                              ?.data &&
                              criticalData?.find((x) => x?.mainIndex === index)
                                ?.index === cindex &&
                              Number(
                                criticalData?.find((x) => x?.index === cindex)
                                  ?.data,
                              ) < Number(x?.critical_low_value) &&
                              (Number(
                                criticalData?.find((x) => x?.index === cindex)
                                  ?.data,
                              ) < Number(x?.low) ||
                                Number(
                                  criticalData?.find((x) => x?.index === cindex)
                                    ?.data,
                                ) > Number(x?.high))) ||
                            (criticalData?.find((x) => x?.mainIndex === index)
                              ?.data &&
                              criticalData?.find((x) => x?.mainIndex === index)
                                ?.index === cindex &&
                              Number(
                                criticalData?.find((x) => x?.index === cindex)
                                  ?.data,
                              ) > Number(x?.critical_high_value) &&
                              (Number(
                                criticalData?.find((x) => x?.index === cindex)
                                  ?.data,
                              ) < Number(x?.low) ||
                                Number(
                                  criticalData?.find((x) => x?.index === cindex)
                                    ?.data,
                                ) > Number(x?.high)))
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
                            {"Ref Range : "} {x?.low} - {x?.high}
                          </Typography>
                        </Grid>

                        <Grid
                          xs={12}
                          sx={
                            (criticalData?.find((x) => x?.mainIndex === index)
                              ?.data &&
                              criticalData?.find((x) => x?.mainIndex === index)
                                ?.index === cindex &&
                              Number(
                                criticalData?.find((x) => x?.index === cindex)
                                  ?.data,
                              ) < Number(x?.critical_low_value) &&
                              (Number(
                                criticalData?.find((x) => x?.index === cindex)
                                  ?.data,
                              ) < Number(x?.low) ||
                                Number(
                                  criticalData?.find((x) => x?.index === cindex)
                                    ?.data,
                                ) > Number(x?.high))) ||
                            (criticalData?.find((x) => x?.mainIndex === index)
                              ?.data &&
                              criticalData?.find((x) => x?.mainIndex === index)
                                ?.index === cindex &&
                              Number(
                                criticalData?.find((x) => x?.index === cindex)
                                  ?.data,
                              ) > Number(x?.critical_high_value) &&
                              (Number(
                                criticalData?.find((x) => x?.index === cindex)
                                  ?.data,
                              ) < Number(x?.low) ||
                                Number(
                                  criticalData?.find((x) => x?.index === cindex)
                                    ?.data,
                                ) > Number(x?.high)))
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
                            {"Last Result : "}
                            <Link
                              onClick={() => {
                                seCompId(x?.comp_id);
                                setModelOpen(true);
                              }}
                            >
                              {x?.last_result}
                            </Link>
                          </Typography>
                        </Grid>
                        <Grid
                          xs={12}
                          sx={
                            (criticalData?.find((x) => x?.mainIndex === index)
                              ?.data &&
                              criticalData?.find((x) => x?.mainIndex === index)
                                ?.index === cindex &&
                              Number(
                                criticalData?.find((x) => x?.index === cindex)
                                  ?.data,
                              ) < Number(x?.critical_low_value) &&
                              (Number(
                                criticalData?.find((x) => x?.index === cindex)
                                  ?.data,
                              ) < Number(x?.low) ||
                                Number(
                                  criticalData?.find((x) => x?.index === cindex)
                                    ?.data,
                                ) > Number(x?.high))) ||
                            (criticalData?.find((x) => x?.mainIndex === index)
                              ?.data &&
                              criticalData?.find((x) => x?.mainIndex === index)
                                ?.index === cindex &&
                              Number(
                                criticalData?.find((x) => x?.index === cindex)
                                  ?.data,
                              ) > Number(x?.critical_high_value) &&
                              (Number(
                                criticalData?.find((x) => x?.index === cindex)
                                  ?.data,
                              ) < Number(x?.low) ||
                                Number(
                                  criticalData?.find((x) => x?.index === cindex)
                                    ?.data,
                                ) > Number(x?.high)))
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
                            {"Created By : "}
                            <Tooltip title={x?.created_by}>
                              <Typography
                                level="title-sm"
                                sx={{
                                  textOverflow: "ellipsis",

                                  overflow: "hidden",
                                }}
                              >
                                {x?.created_by}
                              </Typography>
                            </Tooltip>
                          </Typography>
                        </Grid>
                        <Grid
                          md={12}
                          sx={
                            (criticalData?.find((x) => x?.mainIndex === index)
                              ?.data &&
                              criticalData?.find((x) => x?.mainIndex === index)
                                ?.index === cindex &&
                              Number(
                                criticalData?.find((x) => x?.index === cindex)
                                  ?.data,
                              ) < Number(x?.critical_low_value) &&
                              (Number(
                                criticalData?.find((x) => x?.index === cindex)
                                  ?.data,
                              ) < Number(x?.low) ||
                                Number(
                                  criticalData?.find((x) => x?.index === cindex)
                                    ?.data,
                                ) > Number(x?.high))) ||
                            (criticalData?.find((x) => x?.mainIndex === index)
                              ?.data &&
                              criticalData?.find((x) => x?.mainIndex === index)
                                ?.index === cindex &&
                              Number(
                                criticalData?.find((x) => x?.index === cindex)
                                  ?.data,
                              ) > Number(x?.critical_high_value) &&
                              (Number(
                                criticalData?.find((x) => x?.index === cindex)
                                  ?.data,
                              ) < Number(x?.low) ||
                                Number(
                                  criticalData?.find((x) => x?.index === cindex)
                                    ?.data,
                                ) > Number(x?.high)))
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
                                  {x?.machine_name}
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
                                    {x?.machine_code}
                                  </Typography>
                                </Box>
                              </Stack>
                            </Box>
                          </Typography>
                        </Grid>
                      </Grid>
                    ))}

                    {cData?.is_special_instruction &&
                      cData.note_type === "textbox" && (
                        <Grid md={12}>
                          <InputRF
                            name={`numeric_data.${index}.special_instruction_normal`}
                            label={cData?.special_instruction_label_normal}
                            disabled={
                              disable && cData?.save_status_value === "SAVED"
                            }
                            tabIndex={8}
                          ></InputRF>
                        </Grid>
                      )}
                    {cData?.is_special_instruction &&
                      cData.note_type === "textarea" && (
                        <Grid md={12}>
                          <TextAreaRF
                            name={`numeric_data.${index}.special_instruction_normal`}
                            minRows={4}
                            label={cData?.special_instruction_label_normal}
                            disabled={
                              disable && cData?.save_status_value === "SAVED"
                            }
                            tabIndex={8}
                          ></TextAreaRF>
                        </Grid>
                      )}
                    {cData?.is_special_instruction &&
                      cData.note_type === "ckeditor" && (
                        <Grid xs={12}>
                          <CKEditorClientRF
                            name={`numeric_data.${index}.special_instruction_normal`}
                            label={cData?.special_instruction_label_normal}
                            disabled={
                              disable && cData?.save_status_value === "SAVED"
                            }
                            tabIndex={8}
                          ></CKEditorClientRF>
                        </Grid>
                      )}
                    {cData?.is_show_remarks &&
                      cData.note_type_remarks === "textbox" && (
                        <Grid md={12}>
                          <InputRF
                            name={`numeric_data.${index}.remarks`}
                            label={cData?.remarks_label}
                            disabled={
                              disable && cData?.save_status_value === "SAVED"
                            }
                            tabIndex={9}
                          ></InputRF>
                        </Grid>
                      )}
                    {cData?.is_show_remarks &&
                      cData.note_type_remarks === "textarea" && (
                        <Grid md={12}>
                          <TextAreaRF
                            name={`numeric_data.${index}.remarks`}
                            minRows={4}
                            label={cData?.remarks_label}
                            disabled={
                              disable && cData?.save_status_value === "SAVED"
                            }
                            tabIndex={9}
                          ></TextAreaRF>
                        </Grid>
                      )}
                    {cData?.is_show_remarks &&
                      cData.note_type_remarks === "ckeditor" && (
                        <Grid xs={12}>
                          <CKEditorClientRF
                            name={`numeric_data.${index}.remarks`}
                            label={cData?.remarks_label}
                            disabled={
                              disable && cData?.save_status_value === "SAVED"
                            }
                            tabIndex={9}
                          ></CKEditorClientRF>
                        </Grid>
                      )}
                    <Grid sm={12}>
                      <CKEditorClientRF
                        name={`numeric_data.${index}.conclusion`}
                        label={"Conclusion"}
                        disabled={
                          disable && cData?.save_status_value === "SAVED"
                        }
                        tabIndex={10}
                        isHeaderLess={true}
                      ></CKEditorClientRF>
                    </Grid>
                  </React.Fragment>
                </Grid>
              </LayoutSet2>
            </Grid>
          ))}
      </FormProvider>
      <Modal open={isModelOpen} onClose={() => setModelOpen(false)}>
        <ModalDialog
          size="sm"
          layout="center"
          sx={{ padding: 0, width: "65vw" }}
        >
          <ModalClose />

          <Grid sm={12} xs={12} md={12}>
            <Dms_last_result_seg
              lastData={lastResultLists?.data}
              isLoading={isLastResultFetching}
            ></Dms_last_result_seg>
          </Grid>
        </ModalDialog>
      </Modal>
    </React.Fragment>
  );
};
export default React.memo(Dms_pathology_test_result_type_numeric_seg);
Dms_pathology_test_result_type_numeric_seg.displayName =
  "Dms_pathology_test_result_type_numeric_seg";
