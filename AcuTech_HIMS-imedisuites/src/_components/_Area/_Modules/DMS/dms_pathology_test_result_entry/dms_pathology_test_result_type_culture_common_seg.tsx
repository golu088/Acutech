//@ts-nocheck
//@ts-ignore

"use client";
import {
  containerSpacing2CSS,
  CSSMinWidthForName,
} from "@acutech_appearance/customStyle";
import {
  Checkbox,
  Chip,
  Grid,
  Sheet,
  Stack,
  ChipPropsColorOverrides,
  ChipPropsSizeOverrides,
  ColorPaletteProp,
  ChipPropsVariantOverrides,
  ChipSlotsAndSlotProps,
  VariantProp,
  Divider,
  Button,
  IconButton,
  Tooltip,
  Typography,
  Box,
  Option,
  Avatar,
} from "@mui/joy";
import PrintIcon from "@mui/icons-material/Print";
import * as React from "react";
import LayoutSet2 from "../../../../_Layouts/LayoutSet2";
import { OverridableStringUnion } from "@mui/types";
import { SxProps } from "@mui/joy/styles/types";
import AddIcon from "@mui/icons-material/Add";
import { FormProvider, useFieldArray, useForm } from "react-hook-form";
import {
  CultureTestDetail,
  IAntibiotic,
  ICultureBillingDetail,
  ICultureTest,
  IDoctors,
  IHeaderData,
  IresultEntryTabs,
} from "./Idms_pathology_test_result_entry_sec";
import Dms_pathology_test_result_type_culture_seg from "./dms_pathology_test_result_type_culture_seg";
import Dms_pathology_culture_antibiotic_seg from "./dms_pathology_culture_antibiotic_seg";
import { ICulture } from "../dms_test_components_culture_form/dms_test_components_culture_preview_segment";
import CheckboxRF from "@acutech_lib/CheckboxRF";
import TimePickerRF from "@acutech_lib/TimePickerRF";
import DatePickerRF from "@acutech_lib/DatePickerRF";
import SelectRF from "@acutech_lib/SelectRF";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import ReactTimeAgo from "react-time-ago";
import en from "javascript-time-ago/locale/en.json";
import TimeAgo from "javascript-time-ago";
TimeAgo.addLocale(en);
interface IProps {
  chkCheckboxValue: boolean;
  cultureFilterData: ICultureBillingDetail[];
  resTabValue: string;
  resultEntryTabs: IresultEntryTabs[];
  edit: boolean;
  doctorsData: IDoctors[];
  showHideApprovalStatus: boolean;
  pathologist1Watch: string;
}
interface ICommonResultForm {
  resTabValue: string;
  index: number;
  dIndex: number;
  item: CultureTestDetail;
  disable: boolean;
}
interface ICultureTestDefault {
  commonResultList: ICultureBillingDetail[];
}
interface ICommonResult {
  flag?: string | undefined;
}
interface ICultureLinesDataRef {
  getData(): ICulture;
}
interface IAntiBioticDataRef {
  getData(): IAntibiotic;
}
interface ICultureDataRef {
  getData(): { culture_lines: ICulture; antibiotic_data: IAntibiotic };
}
const CommonResultForm = ({
  ref,
  ...props
}: ICommonResultForm & {
  ref: React.RefObject<unknown>;
}) => {
  console.log("item--", props?.item);
  const item = props?.item;
  const cultureLinesDataRef = React.useRef<ICultureLinesDataRef>(null);
  const antiBioticDataRef = React.useRef<IAntiBioticDataRef>(null);
  React.useImperativeHandle(ref, () => ({
    getData: async () => {
      const culture_lines = await cultureLinesDataRef?.current?.getData();
      const antibiotic_data = await antiBioticDataRef?.current?.getData();
      return { culture_lines, antibiotic_data };
    },
  }));
  return (
    <Grid container sx={containerSpacing2CSS}>
      <Grid xs={12} sm={12}>
        <LayoutSet1 title={"Current Result"}>
          <Grid container sx={containerSpacing2CSS}>
            <Grid xs={12} sm={12} md={6}>
              <Dms_pathology_test_result_type_culture_seg
                culture_result={item}
                index={props?.index}
                dIndex={props?.dIndex}
                ref={cultureLinesDataRef}
                disable={props?.disable}
              />
            </Grid>
            <Grid xs={12} sm={12} md={6}>
              <Dms_pathology_culture_antibiotic_seg
                culture_antibiotic={item?.lines}
                ref={antiBioticDataRef}
                index={props?.index}
                dIndex={props?.dIndex}
                disable={props?.disable}
              />
            </Grid>
          </Grid>
        </LayoutSet1>
      </Grid>
      {/* <Grid xs={12} sm={12}>
        <LayoutSet1 title={"Last Result"}>
          <Grid container sx={containerSpacing2CSS}>
            <Grid xs={12} sm={12} md={6}>
              <Dms_pathology_test_result_type_culture_seg
                culture_result={item?.last_result}
                ref={cultureLinesDataRef}
                disabled={true}
              />
            </Grid>
            <Grid xs={12} sm={12} md={6}>
              <Dms_pathology_culture_antibiotic_seg
                culture_antibiotic={item?.last_result.culture_antibiotic}
                ref={antiBioticDataRef}
                disabled={true}
              />
            </Grid>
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
              <Stack direction="row" alignItems="center" spacing={1}>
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
                <Stack direction={"column"} style={{ textAlign: "start" }}>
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
                      {item?.last_result?.entered_by?.charAt(3)}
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
                        {item?.last_result?.entered_by}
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
              <Stack direction="row" alignItems="center" spacing={1}>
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
                <Stack direction={"column"} style={{ textAlign: "start" }}>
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
                        {item?.last_result?.machine_name}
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
                          {item?.last_result?.machine_item_code}
                        </Typography>
                      </Box>
                    </Stack>
                  </Box>
                </Stack>
              </Stack>
            </Grid>
          </Grid>
        </LayoutSet1>
      </Grid> */}
    </Grid>
  );
};

const Dms_pathology_test_result_type_culture_common_seg = ({
  ref,
  ...props
}: IProps & {
  ref: React.RefObject<unknown>;
}) => {
  const defaultValue = {};
  const formMethods = useForm<ICultureTestDefault>({
    mode: "onBlur",
    defaultValues: defaultValue,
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

  const {
    fields: commonResultList,
    append: commonResultAppend,
    update: commonResultUpdate,
  } = useFieldArray({
    control,
    name: "commonResultList",
  });

  React.useEffect(() => {
    if (props?.resTabValue) {
      setValue("commonResultList", props?.cultureFilterData);
    }
  }, [props?.cultureFilterData]);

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
      case "DISAPPROVED":
        return {
          variant: "soft",
          color: "danger",
        };
      case "SAMPLE AWAITED":
        return {
          variant: "soft",
          color: "neutral",
        };
      case "SAMPLE COLLECTED":
        return {
          variant: "soft",
          color: "warning",
        };
      case "PARTIAL SAVED":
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
  const cultureDataRef = React.useRef<ICultureDataRef>(null);

  React.useImperativeHandle(ref, () => ({
    getData: async () => {
      let params: ICultureBillingDetail[] = [];
      await handleSubmit((param: ICultureTestDefault) => {
        const vDiease = param.commonResultList;

        params.push(...vDiease);

        console.log("params--44", params);
      })();

      return params;
    },
  }));
  const pathoName = props?.doctorsData;
  const [showDept, setShowDept] = React.useState(0);
  const [disable, setDisable] = React.useState(false);

  React.useEffect(() => {
    if (
      commonResultList &&
      commonResultList[0]?.pending_status?.toUpperCase() === "APPROVED"
    ) {
      setDisable(true);
    } else if (props?.edit) {
      setDisable(props?.edit);
    } else {
      setDisable(false);
    }
  }, [commonResultList, props?.edit]);

  const DuplicateResult: React.FC<{
    index: number;
    billing_line_id: number;
  }> = ({ index, billing_line_id }) => (
    <Stack direction="row" key={billing_line_id}>
      <Grid xs={11} sm={11.5}>
        <Divider sx={{ "--Divider-childPosition": "0%" }}>
          <Chip
            variant="soft"
            sx={{ paddingLeft: "12px", paddingRight: "12px" }}
            color="primary"
            size="sm"
          >
            Result-{index + 1}
          </Chip>
        </Divider>
      </Grid>

      <Tooltip title="Print Test Result">
        <IconButton>
          <PrintIcon fontSize="small" />
        </IconButton>
      </Tooltip>
    </Stack>
  );

  const DuplicateData = React.useMemo(() => {
    const list = getValues("commonResultList") ?? [];

    return list
      .map((item, idx) => {
        if (item?.details?.length > 1) {
          return (
            <DuplicateResult
              key={item.billing_line_id}
              index={idx}
              billing_line_id={item.billing_line_id}
            />
          );
        }
        return null;
      })
      .filter(Boolean);
  }, [getValues]);
  React.useEffect(() => {
    if (props?.chkCheckboxValue === true) {
      commonResultList?.map((x, ind) =>
        setValue(`commonResultList.${ind}.chk_checkbox`, true),
      );
    } else if (props?.chkCheckboxValue === false) {
      commonResultList?.map((x, ind) =>
        setValue(`commonResultList.${ind}.chk_checkbox`, false),
      );
    }
    if (props?.pathologist1Watch) {
      commonResultList?.map((x, ind) =>
        setValue(
          `commonResultList.${ind}.ddl_pathologist`,
          props?.pathologist1Watch ?? "",
        ),
      );
    }
  }, [props?.chkCheckboxValue, props?.pathologist1Watch]);
  console.log("commonResultList--", commonResultList);
  return (
    <FormProvider {...formMethods}>
      {commonResultList?.map((item: ICultureBillingDetail, index: number) => {
        const watchReportDate = watch(`commonResultList.${index}.report_date`);
        return (
          <Grid xs={12} sm={12} md={12} key={item?.billing_line_id}>
            <LayoutSet2
              title={
                <Stack
                  about={"accordionToolbarContainer"}
                  sx={CSSMinWidthForName}
                >
                  <CheckboxRF
                    name={`commonResultList.${index}.chk_checkbox`}
                    label={item.item_name}
                  ></CheckboxRF>
                  <SelectRF
                    about={"accordionToolbarContainer"}
                    name={`commonResultList.${index}.ddl_pathologist`}
                    startDecorator={
                      <Typography level="body-sm">Pathologist</Typography>
                    }
                    placeholder={"Pathologist"}
                    disabled={disable && item?.save_status_value === "SAVED"}
                  >
                    {pathoName?.map((data: IDoctors, index: number) => (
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
                            {"Collected by : "}
                            {item?.sample_collected_by}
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
                        {item?.sample_type ?? ""}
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
                        name={`commonResultList.${index}.report_date`}
                        maxDate={new Date()}
                        minDate={
                          item?.sample_collection_date
                            ? new Date(item?.sample_collection_date)
                            : item?.billing_date
                              ? new Date(item?.billing_date)
                              : undefined
                        }
                        sx={{ width: "130px" }}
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
                        name={`commonResultList.${index}.report_time`}
                        sx={{ width: "130px" }}
                        disabled={
                          disable && item?.save_status_value === "SAVED"
                        }
                        minTime={
                          item?.sample_collection_date && watchReportDate
                            ? new Date(
                                item.sample_collection_date,
                              ).toDateString() ===
                              new Date(watchReportDate).toDateString()
                              ? new Date(item.sample_collection_date)
                              : item?.billing_date &&
                                  new Date(item.billing_date).toDateString() ===
                                    new Date(watchReportDate).toDateString()
                                ? new Date(item.billing_date)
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
              <React.Fragment>
                {item?.details?.map((data, dindex: number) => {
                  console.log("data", data);
                  return (
                    <Grid key={data?.patient_test_result_line_id}>
                      {commonResultList?.map(
                        (x, isx) =>
                          x?.details?.length > 1 && (
                            <Stack direction={"row"} key={x?.billing_line_id}>
                              <Grid xs={11} sm={11.5}>
                                <Divider
                                  sx={{ "--Divider-childPosition": "0%" }}
                                >
                                  <Chip
                                    variant="soft"
                                    sx={{
                                      paddingLeft: "12px",
                                      paddingRight: "12px",
                                    }}
                                    color="primary"
                                    size="sm"
                                  >
                                    {" "}
                                    Result-{dindex + 1}{" "}
                                  </Chip>
                                </Divider>{" "}
                              </Grid>
                              <Tooltip title={"Print Test Result"}>
                                <IconButton>
                                  {" "}
                                  <PrintIcon fontSize="small" />{" "}
                                </IconButton>
                              </Tooltip>{" "}
                            </Stack>
                          ),
                      )}
                      <CommonResultForm
                        index={index}
                        dIndex={dindex}
                        item={data}
                        resTabValue={item?.status}
                        ref={cultureDataRef}
                        disable={disable && item?.save_status_value === "SAVED"}
                      />
                    </Grid>
                  );
                })}

                <Grid xs={12} display={"flex"} justifyContent={"flex-end"}>
                  {commonResultList?.map(
                    (x, iddx) =>
                      x?.details &&
                      x?.details?.length <
                        Number(x?.details[0]?.max_result_count) && (
                        <Button
                          key={x?.billing_line_id}
                          variant="soft"
                          onClick={() => {
                            const parent = commonResultList[index];

                            const copiedChildren = parent.details[0];

                            commonResultUpdate(index, {
                              ...parent,
                              details: [...parent.details, copiedChildren],
                            });
                          }}
                          startDecorator={<AddIcon fontSize="small" />}
                        >
                          Add
                        </Button>
                      ),
                  )}
                </Grid>
              </React.Fragment>
            </LayoutSet2>
          </Grid>
        );
      })}
    </FormProvider>
  );
};
export default React.memo(Dms_pathology_test_result_type_culture_common_seg);
CommonResultForm.displayName = "CommonResultForm";
Dms_pathology_test_result_type_culture_common_seg.displayName =
  "Dms_pathology_test_result_type_culture_common_seg";
