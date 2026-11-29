"use client";
import {
  ChipPropsColorOverrides,
  ChipPropsSizeOverrides,
  VariantProp,
  ChipPropsVariantOverrides,
  ChipSlotsAndSlotProps,
  ColorPaletteProp,
  Box,
  Chip,
  Grid,
  Option,
  Sheet,
  Stack,
  Table,
  Tooltip,
  Typography,
  CircularProgress,
} from "@mui/joy";
import * as React from "react";
import { useComponentMasterSection } from "./dms_component_master_store";
import {
  containerSpacing2CSS,
  CSSLayoutBorder,
  CSSLayoutHover,
  LayoutBGColor,
} from "@acutech_appearance/customStyle";
import _ from "lodash";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import InputRF from "@acutech_lib/InputRF";
import TextAreaRF from "@acutech_lib/TextAreaRF";
import CKEditorClientRF from "@acutech_lib/CKEditorClientRF";
import { OverridableStringUnion } from "@mui/types";
import { SxProps } from "@mui/joy/styles/types";
import {
  ICommonPlayground,
  IcomponentsDetails,
} from "./Idms_components_master";
import WarningIcon from "@mui/icons-material/Warning";
import LayoutSet2 from "../../../../_Layouts/LayoutSet2";
import CheckboxRF from "@acutech_lib/CheckboxRF";
import SelectRF from "@acutech_lib/SelectRF";
import DatePickerRF from "@acutech_lib/DatePickerRF";
import TimePickerRF from "@acutech_lib/TimePickerRF";
import { AnimatePresence } from "framer-motion";
import { Duration, intervalToDuration, sub } from "date-fns";
import { FormProvider, useFieldArray, useForm } from "react-hook-form";
import {
  GlobalDateTimeFormat,
  isParseDateFormatter,
} from "@acutech_utils/appConstants";
import { useMediaQuery } from "@mui/material";
import { IDetailsPlagroundFormsColumnsDetails } from "./IDms_components_details";
import { GetEmployeesAgainstEmpTypeEP } from "@acutech_WEP_GLOBAL/EMS/ems_employeesWEB/ems_employees";
import { useQuery } from "@tanstack/react-query";
interface IProps {
  tabIndex: number;
  filterGender: ICommonPlayground | undefined;
  headerData: IcomponentsDetails | undefined;
  columns?: IDetailsPlagroundFormsColumnsDetails;
  isPending: boolean;
}
const chipVarCol: (
  arg0: string
) =>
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
interface IData {
  chk_checkbox: boolean;
  txt_description: string;
  txt_remark: string;
}
const Dms_tabular_test_playground_seg = (
  {
    ref,
    ...props
  }: IProps & {
    ref: React.RefObject<unknown>;
  }
) => {
  const initValues: IData = {
    chk_checkbox: false,
    txt_description: "",
    txt_remark: "",
  };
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
  const componentMasterStore = useComponentMasterSection();
  const getTabularFormDataByIndex = React.useMemo(
    () => componentMasterStore?.getTabularTypeDataList(),
    [componentMasterStore?.getTabularTypeDataList]
  );
  const getEchoSpecialDataByIndex = React.useMemo(
    () => componentMasterStore?.getSpecialInstructionDta(),
    [componentMasterStore?.getSpecialInstructionDta]
  );
  const { data: pathologist } = useQuery({
    queryKey: ["pathokey", "PATHO"],
    refetchOnWindowFocus: false,
    queryFn: async () =>
      await GetEmployeesAgainstEmpTypeEP(
        0,
        "",
        0,
        "PATHO",
        0,
        "",
        "",
        true,
        5,
        1
      ),
  });

  const [expanded, setExpended] = React.useState<boolean>(false);
  const handleOnExpendChange = React.useCallback(
    (expend: boolean) => {
      setExpended(expend);
    },
    [expanded]
  );
  const aWatch1 = watch(`chk_checkbox`);
  const aWatch = aWatch1 || expanded;
  const isXs = useMediaQuery("(max-width:740px)");
  const columns = props?.columns;
  const tabularTestResultEntry1 = getTabularFormDataByIndex.map(
    (x, index) => {
      return {
        ...x,
        ...getEchoSpecialDataByIndex[index],
      };
    }
  );
  const filter = props.filterGender;

  const tabularTestResultEntry = React.useMemo(() => {
    let filtToDays = 0;
    let defToDays = 0;
    let filtFromDays = 0;
    let defFromDays = 0;

    if (!tabularTestResultEntry1 || !filter) return [];

    return tabularTestResultEntry1.filter((item) => {
      const genderMatch = item.ddl_gender_codes
        .split(",")
        .some((gender: string) => filter.ddl_gender_codes === gender);

      const itemAgeFrom = parseInt(item?.txt_age_from ?? "");
      const itemAgeTo = parseInt(item?.txt_age_to ?? "");
      const filterAgeFrom = parseInt(filter.txt_age_from);
      const filterAgeTo = parseInt(filter.txt_age_to);
      const itemAgeFromStream = item.ddl_age_from_stream;
      const itemAgeToStream = item.ddl_age_to_stream;
      const filterAgeFromStream = filter.ddl_age_from_stream;
      const filterAgeToStream = filter.ddl_age_to_stream;
      function getAge(dateString: string | number | Date) {
        const age = intervalToDuration({
          start: new Date(),
          end: new Date(dateString),
        });
        console.log("date", age);
        return age;
      }

      // if (filter?.ddl_age_to_stream === "Year(s)") {
      //   filtToDays = 365;
      // } else if (filter?.ddl_age_to_stream === "Month(s)") {
      //   filtToDays = 30.416666666666668;
      // } else if (filter?.ddl_age_to_stream === "Day(s)") {
      //   filtToDays = 1;
      // }
      // if (filter?.ddl_age_from_stream === "Year(s)") {
      //   filtFromDays = 365;
      // } else if (filter?.ddl_age_from_stream === "Month(s)") {
      //   filtFromDays = 30.416666666666668;
      // } else if (filter?.ddl_age_from_stream === "Day(s)") {
      //   filtFromDays = 1;
      // }
      debugger;
      const curAge =
        Number(getAge(filter?.dt_date_of_birth ?? "")?.years) * 365 +
        Number(getAge(filter?.dt_date_of_birth ?? "")?.months) *
          30.416666666666668 +
        Number(getAge(filter?.dt_date_of_birth ?? "")?.days);
      if (item?.ddl_age_from_stream === "Year(s)") {
        defFromDays = 365;
      } else if (item?.ddl_age_from_stream === "Month(s)") {
        defFromDays = 30.416666666666668;
      } else if (item?.ddl_age_from_stream === "Day(s)") {
        defFromDays = 1;
      }
      if (item?.ddl_age_to_stream === "Year(s)") {
        defToDays = 365;
      } else if (item?.ddl_age_to_stream === "Month(s)") {
        defToDays = 30.416666666666668;
      } else if (item?.ddl_age_to_stream === "Day(s)") {
        defToDays = 1;
      }

      const checkData =
        itemAgeFrom * defFromDays <= curAge &&
        curAge <= (itemAgeTo + 1) * defToDays - 1;
      // filterAgeFrom * filtFromDays >= itemAgeFrom * defFromDays &&
      // filterAgeFrom * filtFromDays <= filterAgeTo * filtToDays &&
      // itemAgeTo * defToDays >= filterAgeTo * filtToDays;
      // const check
      return genderMatch && checkData;
    });
  }, [tabularTestResultEntry1, filter]);

  return (
    <React.Fragment>
      {tabularTestResultEntry.length > 0 ? (
        tabularTestResultEntry?.map((data, index) => {
          if (data) {
            const groupesLinesMeasure =
              _?.groupBy(data?.tabular_lines, "row_position") || {};

            const groupedFieldsMeasure = Object.entries(
              groupesLinesMeasure
            ).map(([key, value]) => ({
              row_position: key,
              items: value,
            }));
            // React.useEffect(() => {
            //   if (data?.txt_description_normal !== "") {
            //     reset({ txt_description: data?.txt_description_normal });
            //   }
            // }, [data?.txt_description_normal]);
            if (props?.isPending) {
              return (
                <Stack
                  key={index}
                  sx={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <CircularProgress />
                </Stack>
              );
            }
            return (
              <FormProvider {...formMethods} key={index}>
                <LayoutSet2
                  sx={
                    {
                      ...CSSLayoutBorder,
                      ...(aWatch ? CSSLayoutHover : {}),
                    } as SxProps
                  }
                  title={
                    <Stack about={"accordionToolbarContainer"}>
                      {isXs && (
                        <Stack
                          sx={{
                            flexDirection: "row",
                            justifyContent: "space-around",
                            alignItems: "center",
                          }}
                        >
                          <Tooltip variant="solid" arrow title={"Lab Number"}>
                            {aWatch === true ? (
                              <Typography
                                sx={{
                                  fontSize: "11px",
                                  minWidth: "70px",
                                  fontWeight: "bold",
                                  paddingLeft: "12px",
                                  paddingBottom: "5px",
                                  color: "white",
                                }}
                              >
                                {"21221"}
                              </Typography>
                            ) : (
                              <Typography
                                sx={{
                                  fontSize: "11px",
                                  minWidth: "70px",
                                  fontWeight: "bold",
                                  paddingLeft: "12px",
                                  paddingBottom: "5px",
                                }}
                              >
                                {"21221"}
                              </Typography>
                            )}
                          </Tooltip>

                          <Chip {...chipVarCol("Pending")}>{"Pending"}</Chip>
                        </Stack>
                      )}
                      <CheckboxRF
                        name={`chk_checkbox`}
                        label={
                          aWatch === true ? (
                            <Typography
                              level="title-sm"
                              sx={{ color: "white" }}
                            >
                              {
                                props?.headerData
                                  ?.txt_test_component_display_name
                              }
                            </Typography>
                          ) : (
                            props?.headerData?.txt_test_component_display_name
                          )
                        }
                      ></CheckboxRF>
                      <SelectRF
                        name={`tabular_data.${index}.ddl_pathologist`}
                        startDecorator={
                          <Typography level="body-sm">
                            {columns?.ddl_pathologist?.column_display_name_1}
                          </Typography>
                        }
                        placeholder={
                          columns?.ddl_pathologist?.column_place_holder ?? ""
                        }
                        title={
                          columns?.ddl_pathologist?.column_tool_tip ?? ""
                        }
                      >
                        {pathologist?.data?.map(
                          (data: {
                            employee_id: number;
                            employee_code: string;
                            employee_name: string;
                          }) => (
                            <Option
                              key={data.employee_id}
                              value={data?.employee_name}
                            >
                              {data?.employee_name}
                            </Option>
                          )
                        )}
                      </SelectRF>
                    </Stack>
                  }
                  handleOnExpendChange={handleOnExpendChange}
                  toolbarSx={{ flexGrow: 1 }}
                  toolbar={
                    <Stack
                      direction="row"
                      sx={{
                        width: "100%",
                        justifyContent: "space-around",
                        alignItems: "center",
                        flexGrow: 1,
                        flexWrap: "wrap",
                        // flexDirection: {
                        //   xs: "column",
                        //   sm: "row",
                        //   md: "row",
                        // },
                        gap: 0.5,
                      }}
                      about={"accordionToolbarContainer"}
                    >
                      <Stack
                        direction="row"
                        sx={
                          isXs
                            ? {
                                // width: "100%",
                                justifyContent: "space-between",
                                alignItems: "center",
                                flexGrow: 1,
                                flexWrap: "wrap",
                                // flexDirection: {
                                //   xs: "column",
                                //   sm: "row",
                                //   md: "row",
                                // },
                              }
                            : {
                                // width: "100%",
                                justifyContent: "space-around",
                                alignItems: "center",
                                flexGrow: 1,
                                flexWrap: "wrap",
                                // flexDirection: {
                                //   xs: "column",
                                //   sm: "row",
                                //   md: "row",
                                // },
                              }
                        }
                        about={"accordionToolbarContainer"}
                      >
                        <Stack
                          display={"block"}
                          direction="column"
                          alignItems="center"
                          spacing={0.2}
                          sx={{ width: "50%" }}
                        >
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
                                  {`${columns?.lbl_collected?.column_display_name_1}: 5 hours ago`}
                                </Typography>
                                <Typography level="title-sm">
                                  {`${columns?.lbl_collected_by?.column_display_name_1}: Mr. Aman Kumar`}
                                </Typography>
                              </Box>
                            }
                          >
                            <Stack
                              direction="row"
                              alignItems="center"
                              spacing={0.2}
                              height={"24px"}
                            >
                              {" "}
                              {aWatch === true ? (
                                <Typography
                                  sx={{
                                    fontSize: "11px",
                                    minWidth: "70px",
                                    fontWeight: "bold",
                                    color: "white",
                                  }}
                                >
                                  {
                                    columns?.lbl_sample_date
                                      ?.column_display_name_1
                                  }
                                </Typography>
                              ) : (
                                <Typography
                                  sx={{
                                    fontSize: "11px",
                                    minWidth: "70px",
                                    fontWeight: "bold",
                                  }}
                                >
                                  {
                                    columns?.lbl_sample_date
                                      ?.column_display_name_1
                                  }{" "}
                                </Typography>
                              )}
                              {aWatch === true ? (
                                <Typography
                                  sx={{
                                    fontSize: "11px",
                                    minWidth: "5px",
                                    fontWeight: "bold",
                                    color: "white",
                                  }}
                                >
                                  {" : "}
                                </Typography>
                              ) : (
                                <Typography
                                  sx={{
                                    fontSize: "11px",
                                    minWidth: "5px",
                                    fontWeight: "bold",
                                  }}
                                >
                                  {" : "}
                                </Typography>
                              )}
                              {aWatch === true ? (
                                <Typography
                                  sx={{
                                    fontSize: "11px",
                                    minWidth: "90px",
                                    fontWeight: "bold",
                                    color: "white",
                                  }}
                                >
                                  12 dec 2024
                                  {/* {isParseDateFormatter(
                                      new Date(),
                                      GlobalDateTimeFormat()
                                    )} */}
                                </Typography>
                              ) : (
                                <Typography
                                  sx={{
                                    fontSize: "11px",
                                    minWidth: "90px",
                                    fontWeight: "bold",
                                  }}
                                >
                                  12 dec 2024
                                </Typography>
                              )}
                            </Stack>
                          </Tooltip>
                          <Stack
                            direction="row"
                            alignItems="center"
                            spacing={0.2}
                            height={"24px"}
                          >
                            {aWatch === true ? (
                              <Typography
                                sx={{
                                  fontSize: "11px",
                                  minWidth: "70px",
                                  fontWeight: "bold",
                                  color: "white",
                                }}
                              >
                                {
                                  columns?.lbl_sample_type
                                    ?.column_display_name_1
                                }{" "}
                              </Typography>
                            ) : (
                              <Typography
                                sx={{
                                  fontSize: "11px",
                                  minWidth: "70px",
                                  fontWeight: "bold",
                                }}
                              >
                                {
                                  columns?.lbl_sample_type
                                    ?.column_display_name_1
                                }{" "}
                              </Typography>
                            )}
                            {aWatch === true ? (
                              <Typography
                                sx={{
                                  fontSize: "11px",
                                  minWidth: "5px",
                                  fontWeight: "bold",
                                  color: "white",
                                }}
                              >
                                {" : "}
                              </Typography>
                            ) : (
                              <Typography
                                sx={{
                                  fontSize: "11px",
                                  minWidth: "5px",
                                  fontWeight: "bold",
                                }}
                              >
                                {" : "}
                              </Typography>
                            )}
                            {aWatch === true ? (
                              <Typography
                                sx={{
                                  fontSize: "11px",
                                  minWidth: "90px",
                                  fontWeight: "bold",
                                  color: "white",
                                }}
                              >
                                {props?.headerData?.ddl_sample_type}
                              </Typography>
                            ) : (
                              <Typography
                                sx={{
                                  fontSize: "11px",
                                  minWidth: "90px",
                                  fontWeight: "bold",
                                }}
                              >
                                {props?.headerData?.ddl_sample_type}
                              </Typography>
                            )}
                          </Stack>
                        </Stack>
                        <Stack
                          direction="column"
                          alignItems="center"
                          spacing={0.2}
                          sx={{ width: "49%" }}
                        >
                          <Stack
                            direction="row"
                            alignItems="center"
                            spacing={0.2}
                          >
                            {aWatch === true ? (
                              <Typography
                                sx={{
                                  fontSize: "11px",
                                  minWidth: "70px",
                                  fontWeight: "bold",
                                  color: "white",
                                }}
                              >
                                {
                                  columns?.lbl_report_date
                                    ?.column_display_name_1
                                }
                              </Typography>
                            ) : (
                              <Typography
                                sx={{
                                  fontSize: "11px",
                                  minWidth: "70px",
                                  fontWeight: "bold",
                                }}
                              >
                                {
                                  columns?.lbl_report_date
                                    ?.column_display_name_1
                                }
                              </Typography>
                            )}
                            {aWatch === true ? (
                              <Typography
                                sx={{
                                  fontSize: "11px",
                                  minWidth: "5px",
                                  fontWeight: "bold",
                                  color: "white",
                                }}
                              >
                                {" : "}
                              </Typography>
                            ) : (
                              <Typography
                                sx={{
                                  fontSize: "11px",
                                  minWidth: "5px",
                                  fontWeight: "bold",
                                }}
                              >
                                {" : "}
                              </Typography>
                            )}

                            <DatePickerRF
                              name={`echo_data.${index}.dt_report_date`}
                              sx={{ width: "115px" }}
                            />
                          </Stack>
                          <Stack
                            direction="row"
                            alignItems="center"
                            spacing={0.2}
                          >
                            {aWatch === true ? (
                              <Typography
                                sx={{
                                  fontSize: "11px",
                                  minWidth: "70px",
                                  fontWeight: "bold",
                                  color: "white",
                                }}
                              >
                                {
                                  columns?.lbl_report_time
                                    ?.column_display_name_1
                                }
                              </Typography>
                            ) : (
                              <Typography
                                sx={{
                                  fontSize: "11px",
                                  minWidth: "70px",
                                  fontWeight: "bold",
                                }}
                              >
                                {
                                  columns?.lbl_report_time
                                    ?.column_display_name_1
                                }
                              </Typography>
                            )}
                            {aWatch === true ? (
                              <Typography
                                sx={{
                                  fontSize: "11px",
                                  minWidth: "5px",
                                  fontWeight: "bold",
                                  color: "white",
                                }}
                              >
                                {" : "}
                              </Typography>
                            ) : (
                              <Typography
                                sx={{
                                  fontSize: "11px",
                                  minWidth: "5px",
                                  fontWeight: "bold",
                                }}
                              >
                                {" : "}
                              </Typography>
                            )}
                            <TimePickerRF
                              name={`echo_data.${index}.dt_report_time`}
                              sx={{ width: "115px" }}
                            />
                          </Stack>
                        </Stack>
                      </Stack>
                      {!isXs && (
                        <Stack
                          sx={{
                            justifyContent: "flex-end",
                            alignItems: "center",
                          }}
                        >
                          <Tooltip variant="solid" arrow title={"Lab Number"}>
                            {aWatch === true ? (
                              <Typography
                                sx={{
                                  fontSize: "11px",
                                  minWidth: "70px",
                                  fontWeight: "bold",
                                  paddingLeft: "12px",
                                  paddingBottom: "5px",
                                  color: "white",
                                }}
                              >
                                {"21221"}
                              </Typography>
                            ) : (
                              <Typography
                                sx={{
                                  fontSize: "11px",
                                  minWidth: "70px",
                                  fontWeight: "bold",
                                  paddingLeft: "12px",
                                  paddingBottom: "5px",
                                }}
                              >
                                {"9909"}
                              </Typography>
                            )}
                          </Tooltip>

                          <Chip {...chipVarCol("Pending")}>{"Pending"}</Chip>
                        </Stack>
                      )}
                    </Stack>
                  }
                  headerSx={aWatch === true ? LayoutBGColor : {}}
                >
                  <Grid container sx={containerSpacing2CSS} key={index}>
                    <Grid
                      container
                      sx={{ order: 1, ...containerSpacing2CSS }}
                    >
                      {data?.tabular_lines?.length !== 0 && (
                        <Grid
                          sx={{
                            ...containerSpacing2CSS,
                          }}
                          container
                          xs={12}
                        >
                          <Grid xs={12}>
                            <FormLabelAT
                              style={{
                                display: "flex",
                                justifyContent: "center",
                              }}
                            >
                              {data?.txt_table_caption}
                            </FormLabelAT>
                          </Grid>

                          <Grid xs={12}>
                            <Sheet sx={{ overflow: "auto" }}>
                              <Table
                                className="list_table"
                                size="sm"
                                aria-label="striped table"
                                borderAxis="both"
                              >
                                <thead>
                                  {groupedFieldsMeasure
                                    .filter(
                                      (field) => field.row_position === "0"
                                    )
                                    .map((field, idx) => {
                                      const groupedLine = field.items;
                                      return (
                                        <tr key={idx}>
                                          {groupedLine &&
                                            groupedLine.map(
                                              (item, hindex) => {
                                                // console.log("item1111", item, hindex, `tabular[${hindex}].items[${hindex}].value`);
                                                return (
                                                  <th
                                                    key={hindex}
                                                    scope="col"
                                                    style={{
                                                      backgroundColor:
                                                        "var(--Main-Header-Background)",
                                                      color: "white",
                                                      zIndex: 1,
                                                      fontStyle:
                                                        item?.font_style ||
                                                        "normal",
                                                      width: "200px",
                                                      fontSize: "12px",
                                                    }}
                                                  >
                                                    {item.is_editable ? (
                                                      <InputRF
                                                        name={`tabular_lines[${item.row_position}].items[${item.column_position}].value`}
                                                        inputSx={{
                                                          "::placeholder": {
                                                            color: "red",
                                                          },
                                                        }}
                                                      />
                                                    ) : (
                                                      item.column_value
                                                    )}
                                                  </th>
                                                );
                                              }
                                            )}
                                        </tr>
                                      );
                                    })}
                                </thead>
                                <tbody>
                                  {groupedFieldsMeasure
                                    .filter(
                                      (field) => field.row_position !== "0"
                                    )
                                    .map((field, idx) => {
                                      const groupedLine = field.items;
                                      return (
                                        <tr key={idx} className="table-row">
                                          {groupedLine &&
                                            groupedLine
                                              .filter(
                                                (item) =>
                                                  item.row_position !== 0
                                              )
                                              .map((item, Rindex) => {
                                                console.log(
                                                  "index---",
                                                  item,
                                                  Rindex,
                                                  `tabular_lines[${item.row_position}].items[${item.column_position}].value`
                                                );
                                                return (
                                                  <td
                                                    key={item.row_position}
                                                    style={{
                                                      fontStyle:
                                                        item?.font_style ||
                                                        "normal",
                                                      width: "200px",
                                                      fontSize: "12px",
                                                    }}
                                                  >
                                                    {item.is_editable ? (
                                                      <InputRF
                                                        name={`tabular_lines[${item.row_position}].items[${item.column_position}].value`}
                                                        inputSx={{
                                                          "::placeholder": {
                                                            color: "red",
                                                          },
                                                        }}
                                                      />
                                                    ) : (
                                                      item.column_value
                                                    )}
                                                  </td>
                                                );
                                              })}
                                        </tr>
                                      );
                                    })}
                                </tbody>
                              </Table>
                            </Sheet>
                          </Grid>
                        </Grid>
                      )}
                    </Grid>

                    {data?.swt_instruction === true &&
                      data?.tgl_btn_note_type === "textbox" && (
                        <Grid
                          xs={12}
                          sm={12}
                          md={12}
                          sx={{
                            order: 3,
                          }}
                        >
                          <InputRF
                            name="txt_description"
                            tabIndex={3}
                            label={data?.txt_special_instruction_label_normal}
                          ></InputRF>
                        </Grid>
                      )}
                    {data?.swt_instruction === true &&
                      data.tgl_btn_note_type === "textarea" && (
                        <Grid
                          xs={12}
                          sm={12}
                          md={12}
                          sx={{
                            order: 3,
                          }}
                        >
                          <TextAreaRF
                            name={"txt_description"}
                            tabIndex={3}
                            minRows={4}
                            label={data?.txt_special_instruction_label_normal}
                          ></TextAreaRF>
                        </Grid>
                      )}
                    {data?.swt_instruction === true &&
                      data.tgl_btn_note_type === "editor" && (
                        <Grid
                          xs={12}
                          sm={12}
                          md={12}
                          sx={{
                            order: 3,
                          }}
                        >
                          <CKEditorClientRF
                            label={data?.txt_special_instruction_label_normal}
                            name={"txt_description"}
                            tabIndex={3}
                            items={[
                              "fontFamily",
                              "|",
                              "fontSize",
                              "|",
                              "bold",
                              "|",
                              "italic",
                              "|",
                              "removeFormat",
                            ]}
                          ></CKEditorClientRF>
                        </Grid>
                      )}
                    {data?.swt_show_remarks === true &&
                      data?.tgl_btn_note_type_remarks === "textbox" && (
                        <Grid
                          xs={12}
                          sm={12}
                          md={12}
                          sx={{
                            order: 4,
                          }}
                        >
                          <InputRF
                            name="txt_remark"
                            label={data?.txt_remarks_label}
                            tabIndex={4}
                          ></InputRF>
                        </Grid>
                      )}
                    {data.swt_show_remarks === true &&
                      data?.tgl_btn_note_type_remarks === "textarea" && (
                        <Grid
                          xs={12}
                          sm={12}
                          md={12}
                          sx={{
                            order: 4,
                          }}
                        >
                          <TextAreaRF
                            name={"txt_remark"}
                            minRows={4}
                            label={data?.txt_remarks_label}
                            tabIndex={4}
                          ></TextAreaRF>
                        </Grid>
                      )}
                    {data?.swt_show_remarks === true &&
                      data?.tgl_btn_note_type_remarks === "editor" && (
                        <Grid
                          xs={12}
                          sm={12}
                          md={12}
                          sx={{
                            order: 4,
                          }}
                        >
                          <CKEditorClientRF
                            label={data?.txt_remarks_label}
                            tabIndex={4}
                            name={"txt_remark"}
                            title={"Remarks"}
                            placeholder={"Remarks"}
                            items={[
                              "fontFamily",
                              "|",
                              "fontSize",
                              "|",
                              "bold",
                              "|",
                              "italic",
                              "|",
                              "removeFormat",
                            ]}
                          ></CKEditorClientRF>
                        </Grid>
                      )}
                  </Grid>
                </LayoutSet2>{" "}
              </FormProvider>
            );
          }
        })
      ) : (
        <Grid
          container
          xs={12}
          md={12}
          sm={12}
          sx={{
            justifyContent: "center",
            alignItems: "center",
            textAlign: "center",
          }}
        >
          <Stack
            direction="column"
            spacing={0.5}
            sx={{
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <Typography
              sx={{
                fontWeight: "bold",
                display: "flex",
                alignItems: "center",
                color: "#808080",
              }}
            >
              <WarningIcon sx={{ color: "#cc3300", marginRight: 1 }} />
              Unable to generate preview.
            </Typography>
            <Typography
              sx={{
                fontSize: "14px",
                display: "flex",
                alignItems: "center",
                color: "#8a8383",
              }}
            >
              Please check data for selected criteria.
            </Typography>
          </Stack>
        </Grid>
      )}
    </React.Fragment>
  );
};
export default React.memo(Dms_tabular_test_playground_seg);
Dms_tabular_test_playground_seg.displayName = "Dms_tabular_test_playground_seg";
