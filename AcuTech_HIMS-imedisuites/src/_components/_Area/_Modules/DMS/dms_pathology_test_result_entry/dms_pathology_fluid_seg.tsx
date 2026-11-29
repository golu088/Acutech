//@ts-nocheck
//@ts-ignore"use client";
import * as React from "react";
import { IDoctors, IFluidTest } from "./Idms_pathology_test_result_entry_sec";
import { FormProvider, useFieldArray, useForm } from "react-hook-form";
import { SxProps } from "@mui/joy/styles/types";
import {
  Avatar,
  Box,
  Chip,
  ChipPropsColorOverrides,
  ChipPropsSizeOverrides,
  ChipPropsVariantOverrides,
  ChipSlotsAndSlotProps,
  ColorPaletteProp,
  Grid,
  Link,
  Option,
  Stack,
  Tooltip,
  Typography,
  VariantProp,
} from "@mui/joy";
import LayoutSet2 from "../../../../_Layouts/LayoutSet2";
import CheckboxRF from "@acutech_lib/CheckboxRF";
import SelectRF from "@acutech_lib/SelectRF";
import TimeAgo from "javascript-time-ago";
import ReactTimeAgo from "react-time-ago";
import en from "javascript-time-ago/locale/en.json";
import { useQuery } from "@tanstack/react-query";
import { GetUomEP } from "@acutech_WEP_GLOBAL/SYM/SYM_UomWEB/SYM_UomWEB";
import DatePickerRF from "@acutech_lib/DatePickerRF";
import TimePickerRF from "@acutech_lib/TimePickerRF";
import {
  containerSpacing2CSS,
  CSSMinWidthForName,
  inputEndDecorator2CSS,
} from "@acutech_appearance/customStyle";
import InputRF from "@acutech_lib/InputRF";
import TextAreaRF from "@acutech_lib/TextAreaRF";
import CKEditorClientRF from "@acutech_lib/CKEditorClientRF";
import { OverridableStringUnion } from "@mui/types";
TimeAgo.addLocale(en);
interface IProps {
  fluidFilterData: IFluidTest[];
  chkCheckboxValue: boolean;
  edit: boolean;
  doctorsData: IDoctors[];
  showHideApprovalStatus: boolean;
  pathologist1Watch: string;
}
interface IData {
  fluid_data: IFluidTest[];
}

const Dms_pathology_fluid_seg = ({
  ref,
  ...props
}: IProps & {
  ref: React.RefObject<unknown>;
}) => {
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

  const { fields: fluid_data, update: updateProgress } = useFieldArray({
    control,
    name: "fluid_data",
  });
  const { data: uomData } = useQuery({
    queryKey: ["GroupUOMKey"],
    queryFn: async () => {
      return await GetUomEP("Diagnostics Test");
    },
  });
  React.useEffect(() => {
    if (props.fluidFilterData) {
      setValue("fluid_data", props.fluidFilterData);
    } else {
      reset();
    }
  }, [props.fluidFilterData]);

  React.useImperativeHandle(ref, () => ({
    getData: async () => {
      let params: IFluidTest[] = [];
      await handleSubmit((param: IData) => {
        const vDiease = param?.fluid_data;
        if (vDiease) {
          params?.push(...vDiease);
        }
      })();

      return params;
    },
  }));

  const [disable, setDisable] = React.useState(false);

  React.useEffect(() => {
    if (
      fluid_data &&
      fluid_data[0]?.pending_status?.toUpperCase() === "APPROVED"
    ) {
      setDisable(true);
    } else if (props?.edit) {
      setDisable(props?.edit);
    } else {
      setDisable(false);
    }
  }, [fluid_data, props?.edit]);
  React.useEffect(() => {
    if (props?.chkCheckboxValue === true) {
      fluid_data?.map((x, ind) =>
        setValue(`fluid_data.${ind}.chk_checkbox`, true),
      );
    } else if (props?.chkCheckboxValue === false) {
      fluid_data?.map((x, ind) =>
        setValue(`fluid_data.${ind}.chk_checkbox`, false),
      );
    }
    if (props?.pathologist1Watch) {
      fluid_data?.map((x, ind) =>
        setValue(
          `fluid_data.${ind}.ddl_pathologist`,
          props?.pathologist1Watch ?? "",
        ),
      );
    }
  }, [props?.chkCheckboxValue, props?.pathologist1Watch]);

  return (
    <FormProvider {...formMethods}>
      {fluid_data?.map((item: IFluidTest, index: number) => {
        const watchReportDate = watch(`fluid_data.${index}.report_date`);
        return (
          <Grid xs={12} sm={12} md={12} key={item?.billing_line_id}>
            <LayoutSet2
              title={
                <Stack
                  about={"accordionToolbarContainer"}
                  sx={CSSMinWidthForName}
                >
                  <CheckboxRF
                    name={`fluid_data.${index}.chk_checkbox`}
                    label={item.item_name}
                  ></CheckboxRF>
                  <SelectRF
                    name={`fluid_data.${index}.ddl_pathologist`}
                    startDecorator={
                      <Typography level="body-sm">Pathologist</Typography>
                    }
                    placeholder={"Pathologist"}
                    disabled={
                      disable && item?.save_status_value === "SAVED"
                        ? true
                        : false
                    }
                  >
                    {props?.doctorsData?.map((data, index) => (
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
                            {
                              <ReactTimeAgo
                                date={
                                  item?.sample_collection_date
                                    ? new Date(item?.sample_collection_date)
                                    : 0
                                }
                                locale="en-US"
                              />
                            }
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
                          {item?.sample_collection_date
                            ? new Date(
                                item?.sample_collection_date,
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
                        name={`fluid_data.${index}.report_date`}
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
                            ? true
                            : false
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
                        name={`fluid_data.${index}.report_time`}
                        sx={{ width: "130px" }}
                        disabled={
                          disable && item?.save_status_value === "SAVED"
                            ? true
                            : false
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
              <Grid
                container
                sx={containerSpacing2CSS}
                key={item?.billing_line_id}
              >
                <React.Fragment>
                  <Grid container>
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
                      md={3.6}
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
                      md={2.6}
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
                      md={2}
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
                      <React.Fragment key={data?.fluid_test_result_id}>
                        <Grid
                          md={0.8}
                          p={0.5}
                          border={"1px solid #f0f0f0"}
                          sx={{ display: "flex", alignItems: "center" }}
                        >
                          <Typography level="body-sm">{data?.sl_no}</Typography>
                        </Grid>
                        <Grid
                          md={3.6}
                          p={0.5}
                          border={"1px solid #f0f0f0"}
                          sx={{ display: "flex", alignItems: "center" }}
                        >
                          {data?.Test_name}
                          {/* <InputRF
                          name={`fluid_data.${index}.details.${gIndex}.Test_name`}
                          disabled={disable}
                        ></InputRF> */}
                        </Grid>
                        <Grid
                          md={2.6}
                          p={0.5}
                          border={"1px solid #f0f0f0"}
                          // sx={{ display: "flex", alignItems: "center" }}
                        >
                          <InputRF
                            name={`fluid_data.${index}.details.${gIndex}.result_value`}
                            disabled={
                              disable && item?.save_status_value === "SAVED"
                                ? true
                                : false
                            }
                            endDecorator={
                              <SelectRF
                                name={`fluid_data.${index}.details.${gIndex}.uom`}
                                sx={inputEndDecorator2CSS}
                              >
                                {uomData?.data?.map(
                                  (
                                    x: {
                                      uom_id: number;
                                      uom_desc: string;
                                      uom_code: string;
                                    },
                                    index: number,
                                  ) => (
                                    <Option key={x?.uom_id} value={x?.uom_code}>
                                      {x?.uom_code}
                                    </Option>
                                  ),
                                )}
                              </SelectRF>
                            }
                          ></InputRF>
                        </Grid>

                        <Grid
                          md={1}
                          p={0.5}
                          border={"1px solid #f0f0f0"}
                          sx={{ display: "flex", alignItems: "center" }}
                        >
                          <Typography level="body-sm">
                            {/* <Link>{data?.last_result}</Link> */}
                          </Typography>
                        </Grid>
                        <Grid
                          md={2}
                          p={0.5}
                          border={"1px solid #f0f0f0"}
                          sx={{ display: "flex", alignItems: "center" }}
                        >
                          <Tooltip
                            title={
                              ""
                              // x?.created_by
                            }
                          >
                            <Typography
                              level="title-sm"
                              sx={{
                                textOverflow: "ellipsis",
                                maxWidth: "93px",
                                whiteSpace: "nowrap",
                                overflow: "hidden",
                              }}
                            >
                              {/* {x?.created_by} */}
                            </Typography>
                          </Tooltip>
                        </Grid>
                        <Grid
                          md={2}
                          p={0.5}
                          border={"1px solid #f0f0f0"}
                          sx={{ display: "flex", alignItems: "center" }}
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
                  </Grid>

                  {item?.is_special_instruction &&
                    item.note_type === "textbox" && (
                      <Grid md={6}>
                        <InputRF
                          name={`fluid_data.${index}.special_instruction_normal`}
                          label={"Discription"}
                          disabled={
                            disable && item?.save_status_value === "SAVED"
                              ? true
                              : false
                          }
                        ></InputRF>
                      </Grid>
                    )}
                  {item?.is_special_instruction &&
                    item.note_type === "textarea" && (
                      <Grid md={6}>
                        <TextAreaRF
                          name={`fluid_data.${index}.special_instruction_normal`}
                          minRows={4}
                          label={"Discription"}
                          disabled={
                            disable && item?.save_status_value === "SAVED"
                              ? true
                              : false
                          }
                        ></TextAreaRF>
                      </Grid>
                    )}
                  {item?.is_special_instruction &&
                    item.note_type === "ckeditor" && (
                      <Grid md={6}>
                        <CKEditorClientRF
                          name={`fluid_data.${index}.special_instruction_normal`}
                          label={"Discription"}
                          title={"Discription"}
                          disabled={
                            disable && item?.save_status_value === "SAVED"
                              ? true
                              : false
                          }
                        ></CKEditorClientRF>
                      </Grid>
                    )}
                  {item?.is_show_remarks &&
                    item.note_type_remarks === "textbox" && (
                      <Grid md={6}>
                        <InputRF
                          name={`fluid_data.${index}.remarks`}
                          label={"Remarks"}
                          disabled={
                            disable && item?.save_status_value === "SAVED"
                              ? true
                              : false
                          }
                        ></InputRF>
                      </Grid>
                    )}
                  {item?.is_show_remarks &&
                    item.note_type_remarks === "textarea" && (
                      <Grid md={6}>
                        <TextAreaRF
                          name={`fluid_data.${index}.remarks`}
                          minRows={4}
                          label={"Remarks"}
                          disabled={
                            disable && item?.save_status_value === "SAVED"
                              ? true
                              : false
                          }
                        ></TextAreaRF>
                      </Grid>
                    )}
                  {item?.is_show_remarks &&
                    item.note_type_remarks === "ckeditor" && (
                      <Grid md={6}>
                        <CKEditorClientRF
                          name={`fluid_data.${index}.remarks`}
                          label={"Remarks"}
                          disabled={
                            disable && item?.save_status_value === "SAVED"
                              ? true
                              : false
                          }
                          title={"Remarks"}
                        ></CKEditorClientRF>
                      </Grid>
                    )}
                  <Grid sm={12}>
                    <CKEditorClientRF
                      name={`fluid_data.${index}.conclusion`}
                      label={"Conclusion"}
                      disabled={
                        disable && item?.save_status_value === "SAVED"
                          ? true
                          : false
                      }
                      isHeaderLess={true}
                    ></CKEditorClientRF>
                  </Grid>
                </React.Fragment>
              </Grid>
            </LayoutSet2>
          </Grid>
        );
      })}
    </FormProvider>
  );
};
export default React.memo(Dms_pathology_fluid_seg);
Dms_pathology_fluid_seg.displatName = "Dms_pathology_fluid_seg";
