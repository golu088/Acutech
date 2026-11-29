"use client";
import * as React from "react";
import { FormProvider, useForm } from "react-hook-form";
import InputRF from "@acutech_lib/InputRF";
import SelectRF from "@acutech_lib/SelectRF";
import TextAreaRF from "@acutech_lib/TextAreaRF";
import WarningIcon from "@mui/icons-material/Warning";
import {
  Box,
  Chip,
  CircularProgress,
  Grid,
  ListDivider,
  Option,
  Sheet,
  Stack,
  Tooltip,
  Typography,
  useTheme,
} from "@mui/joy";
import { useQuery } from "@tanstack/react-query";
import {
  containerSpacing2CSS,
  CSSLayoutBorder,
  CSSLayoutHover,
  LayoutBGColor,
  lightBorder1CSS,
} from "@acutech_appearance/customStyle";
import CheckboxRF from "@acutech_lib/CheckboxRF";
import { GetEmployeesAgainstEmpTypeEP } from "@acutech_WEP_GLOBAL/EMS/ems_employeesWEB/ems_employees";
import { GetUserFormRuleEP } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/SYM_FormsRulesWEB";
import {
  ICommonPlayground,
  IComponentsDetails,
  INumPlay,
} from "../dms_component_master/Idms_components_master";
import { IGroupTypeFormTabs } from "../dms_component_master/IGroup_type";
import { useComponentMasterSection } from "../dms_component_master/dms_component_master_store";
import CKEditorClientRF from "@acutech_lib/CKEditorClientRF";
import LayoutSet2 from "../../../../_Layouts/LayoutSet2";
import DatePickerRF from "@acutech_lib/DatePickerRF";
import TimePickerRF from "@acutech_lib/TimePickerRF";
import { useMediaQuery } from "@mui/material";
import { ChipTestStatus } from "@acutech_lib/ChipTestStatus";
import { SxProps } from "@mui/joy/styles/types";
import { intervalToDuration } from "date-fns";
interface Iplaydata {
  txt_serial_no: number;
  txt_component_name: string;
  txt_ref_range: string;
  swt_uom_code: string[];
  txt_status: string;
  ch_checkbox_1: boolean;
}

interface IProps {
  isPending: boolean;
  filterGender?: ICommonPlayground;
  componentData?: IComponentsDetails | undefined;
}
const initValues: INumPlay = {
  chk_checkbox: false,
  txt_description_normal: "",
  txt_description_abnormal: "",
  txt_remark: "",
  dt_report_on: "",
  txt_result: "",
  txt_reference_range: "",
  ddl_uom: "",
};
const Dms_component_master_numeric_club_preview_segment = ({
  ref,
  ...props
}: IProps & {
  ref: React.RefObject<unknown>;
}) => {
  const filter = props?.filterGender;
  const componentMasterStore = useComponentMasterSection();
  const getNumericClub = React.useMemo(
    () => componentMasterStore.getNumericClub(),
    [componentMasterStore.getNumericClub]
  );
  const getSpecial = React.useMemo(
    () => componentMasterStore?.getSpecialInstructionDta(),
    [componentMasterStore?.getSpecialInstructionDta]
  );
  const numericClubData = getNumericClub.map((x, index) => {
    return { ...x, ...getSpecial[index] };
  });

  // const filteredData = React.useMemo(() => {
  //   let filtToDays = 0;
  //   let defToDays = 0;
  //   let filtFromDays = 0;
  //   let defFromDays = 0;
  //   if (!numericClubData || !filter) return [];
  //   return numericClubData.filter((item) => {
  //     const genderMatch = item.ddl_gender_codes ?? ''.split(",").some((gender: string) => filter.ddl_gender_codes.includes(gender));
  //     const itemAgeFrom = parseInt(String(item?.txt_age_from ?? "0"));
  //     const itemAgeTo = parseInt(String(item?.txt_age_to ?? "0"));
  //     const filterAgeFrom = parseInt(filter.txt_age_from);
  //     const filterAgeTo = parseInt(filter.txt_age_to);

  //     if (filter?.ddl_age_to_stream === "Year(s)") {
  //       filtToDays = 365
  //     } else if (filter?.ddl_age_to_stream === "Month(s)") {
  //       filtToDays = 30.416666666666668
  //     } else if (filter?.ddl_age_to_stream === "Day(s)") {
  //       filtToDays = 1
  //     }
  //     if (filter?.ddl_age_from_stream === "Year(s)") {
  //       filtFromDays = 365
  //     } else if (filter?.ddl_age_from_stream === "Month(s)") {
  //       filtFromDays = 30.416666666666668
  //     } else if (filter?.ddl_age_from_stream === "Day(s)") {
  //       filtFromDays = 1
  //     }
  //     if (item?.ddl_age_from_stream === "Year(s)") {
  //       defFromDays = 365
  //     } else if (item?.ddl_age_from_stream === "Month(s)") {
  //       defFromDays = 30.416666666666668
  //     } else if (item?.ddl_age_from_stream === "Day(s)") {
  //       defFromDays = 1
  //     }
  //     if (item?.ddl_age_to_stream === "Year(s)") {
  //       defToDays = 365
  //     } else if (item?.ddl_age_to_stream === "Month(s)") {
  //       defToDays = 30.416666666666668
  //     } else if (item?.ddl_age_to_stream === "Day(s)") {
  //       defToDays = 1
  //     }

  //     const checkData = (filterAgeFrom * filtFromDays) >= (itemAgeFrom * defFromDays) && (filterAgeFrom * filtFromDays) <= (filterAgeTo * filtToDays) && (itemAgeTo * defToDays) >= (filterAgeTo * filtToDays)
  //     return genderMatch && checkData;
  //   });
  // }, [filter]);

  const filteredData = React.useMemo(() => {
    let filtToDays = 0;
    let defToDays = 0;
    let filtFromDays = 0;
    let defFromDays = 0;

    if (!numericClubData || !filter) return [];

    return numericClubData.filter((item) => {
      const genderMatch =
        item?.ddl_gender_codes &&
        item?.ddl_gender_codes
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
      return genderMatch && checkData;
    });
  }, [filter]);
  const vFilter = filteredData && filteredData[0];
  const numeric_club = vFilter?.numeric_club;
  console.log("filteredData//", filteredData);
  const formMethods = useForm<INumPlay>({
    defaultValues: initValues,
  });
  const {
    handleSubmit,
    watch,
    setValue,
    clearErrors,
    reset,
    getValues,
    formState: { isValid: fromIsValid },
  } = formMethods;
  let showtextbox = false;
  let showtextarea = false;
  let showeditor = false;
  if (
    vFilter?.tgl_btn_note_type === "textbox" &&
    vFilter?.swt_instruction === true
  ) {
    showtextbox = true;
  } else if (
    vFilter?.tgl_btn_note_type === "textarea" &&
    vFilter?.swt_instruction === true
  ) {
    showtextarea = true;
  } else if (
    vFilter?.tgl_btn_note_type === "editor" &&
    vFilter?.swt_instruction === true
  ) {
    showeditor = true;
  }

  React.useEffect(() => {
    if (vFilter) {
      reset({
        txt_description_normal: vFilter?.txt_description_normal,
        txt_description_abnormal: vFilter?.txt_description_abnormal,
      });
    }
  }, [vFilter]);

  const previewData = [
    {
      txt_serial_no: 1,
      txt_component_name: "CBC",
      txt_ref_range: "34",
      swt_uom_code: ["mg"],
      txt_status: "Approved",
      ch_checkbox_1: false,
    },
  ];
  const UomValue = [
    { id: 1, value: "unit" },
    { id: 2, value: "kl" },
    { id: 3, value: "mg" },
  ];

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

  const {
    isLoading: isFormLoading,
    error: formError,
    data: formData,
    isFetching: isFormFetching,
    isError: isFormError,
    isRefetching: isFormRefetching,
    refetch,
  } = useQuery({
    queryKey: ["groupTypeListPrwFormKey"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      let res = await GetUserFormRuleEP("group_type_list_prw");

      if (res) {
        return res.data[0];
      } else {
        return {};
      }
    },
  });

  const segmentColValues: IGroupTypeFormTabs | undefined = React.useMemo(() => {
    const segmentValues: IGroupTypeFormTabs = {};

    if (!isFormError && formData) {
      for (const [key, value] of Object.entries(formData)) {
        if (Array.isArray(value)) {
          for (const f_tabs of value) {
            segmentValues[
              (f_tabs.tab_internal_control_id as unknown) as "tab_group_type_list_prw"
            ] = f_tabs;

            for (const c_tabs of Object.entries(f_tabs)) {
              var ccl = new Map();
              if (Array.isArray(c_tabs[1])) {
                for (const f_ccl of c_tabs[1]) {
                  ccl.set(f_ccl.column_internal_control_id, f_ccl);
                }
                if (segmentValues) {
                  segmentValues[
                    (f_tabs?.tab_internal_control_id as unknown) as "tab_group_type_list_prw"
                  ]!.columns = Object.fromEntries(ccl);
                }
              }
            }
          }
        }
      }
      return {
        ...(segmentValues as IGroupTypeFormTabs),
        column_form_rule_id: formData?.column_form_rule_id as Number,
        form_name: formData?.form_name as string,
        display_name: formData?.display_name as string,
      } as IGroupTypeFormTabs;
    }
  }, [formData]);
  let column = segmentColValues?.tab_group_type_list_prw?.columns;

  console.log("numericClubData", numericClubData);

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
  const hiddenBox = {
    p: 0,
    m: 0,
    position: "static",
    visibility: "visible",
  };

  const [expanded, setExpended] = React.useState<boolean>(false);
  const handleOnExpendChange = React.useCallback(
    (expend: boolean) => {
      setExpended(expend);
    },
    [expanded]
  );

  const aWatch1 = watch("chk_checkbox");
  const aWatch = aWatch1 || expanded;
  function getDate() {
    const today = new Date();
    const month = today.getMonth() + 1;
    const year = today.getFullYear();
    const date = today.getDate();
    return `${month}-${date}-${year}`;
  }
  let date = getDate();
  const sampleType = props?.componentData?.param?.ddl_sample_type;
  const testName = props?.componentData?.param?.txt_test_component_display_name;
  console.log("ddl_sample_type", props?.componentData?.param);
  if (props?.isPending) {
    return (
      <Stack
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          m: "auto",
        }}
      >
        <CircularProgress />
      </Stack>
    );
  }
  return (
    <React.Fragment>
      {segmentColValues?.tab_group_type_list_prw?.tab_visibility && (
        <FormProvider {...formMethods}>
          {showBig && (
            <Grid container sx={containerSpacing2CSS}>
              {filteredData.length === 1 ? (
                <Grid xs={12} sm={12} md={12}>
                  <LayoutSet2
                    sx={
                      {
                        ...CSSLayoutBorder,
                        ...(aWatch ? CSSLayoutHover : {}),
                      } as SxProps
                    }
                    headerSx={aWatch === true ? LayoutBGColor : {}}
                    title={
                      <Stack about={"accordionToolbarContainer"}>
                        <CheckboxRF
                          name={`chk_checkbox`}
                          label={
                            aWatch === true ? (
                              <Typography
                                level="title-sm"
                                sx={{ color: "white" }}
                              >
                                {testName}
                              </Typography>
                            ) : (
                              testName
                            )
                          }
                        ></CheckboxRF>
                        <SelectRF
                          startDecorator={
                            <Typography level="body-sm">Pathologost</Typography>
                          }
                          name={`ddl_pathologist`}
                          placeholder={"Pathologist"}
                          size="sm"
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
                          alignItems="center"
                          spacing={0.2}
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
                                  Collected: 5 hours ago
                                </Typography>
                                <Typography level="title-sm">
                                  Collected by: {"Mr Manoj"}
                                </Typography>
                              </Box>
                            }
                          >
                            <Stack
                              direction="row"
                              alignItems="center"
                              spacing={0.2}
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
                                  Sample Date
                                </Typography>
                              ) : (
                                <Typography
                                  sx={{
                                    fontSize: "11px",
                                    minWidth: "70px",
                                    fontWeight: "bold",
                                  }}
                                >
                                  Sample Date{" "}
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
                                  {date}
                                </Typography>
                              ) : (
                                <Typography
                                  sx={{
                                    fontSize: "11px",
                                    minWidth: "90px",
                                    fontWeight: "bold",
                                  }}
                                >
                                  {date}
                                </Typography>
                              )}
                            </Stack>
                          </Tooltip>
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
                                Sample Type{""}
                              </Typography>
                            ) : (
                              <Typography
                                sx={{
                                  fontSize: "11px",
                                  minWidth: "70px",
                                  fontWeight: "bold",
                                }}
                              >
                                Sample Type{" "}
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
                                {sampleType}
                              </Typography>
                            ) : (
                              <Typography
                                sx={{
                                  fontSize: "11px",
                                  minWidth: "90px",
                                  fontWeight: "bold",
                                }}
                              >
                                {sampleType}
                              </Typography>
                            )}
                          </Stack>
                        </Stack>
                        <Stack
                          direction="column"
                          alignItems="center"
                          spacing={0.2}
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
                                Report Date
                              </Typography>
                            ) : (
                              <Typography
                                sx={{
                                  fontSize: "11px",
                                  minWidth: "70px",
                                  fontWeight: "bold",
                                }}
                              >
                                Report Date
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
                              name={`dt_report_date`}
                              sx={{ width: "130px" }}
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
                                Report Time
                              </Typography>
                            ) : (
                              <Typography
                                sx={{
                                  fontSize: "11px",
                                  minWidth: "70px",
                                  fontWeight: "bold",
                                }}
                              >
                                Report Time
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
                              name={`dt_report_time`}
                              sx={{ width: "130px" }}
                            />
                          </Stack>
                        </Stack>
                        <Stack
                          sx={{
                            justifyContent: "flex-end",
                            alignItems: "center",
                          }}
                        >
                          <Chip {...ChipTestStatus("Pending")}>
                            {"Pending"}
                          </Chip>
                        </Stack>
                      </Stack>
                    }
                  >
                    <Sheet
                      variant="outlined"
                      // color="white"

                      sx={{
                        boxShadow: "sm",
                        backgroundColor: "white",
                        width: "100%",
                      }}
                    >
                      <Grid container>
                        <Grid
                          md={1}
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
                          md={4}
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
                          md={3}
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
                          md={2}
                          p={1}
                          border={"1px solid #f0f0f0"}
                          sx={{
                            backgroundColor: "var(--Main-Header-Background)",
                          }}
                        >
                          <Typography level="title-sm" sx={{ color: "white" }}>
                            UOM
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
                          <Typography level="title-sm" sx={{ color: "white" }}>
                            Status
                          </Typography>
                        </Grid>
                        {numeric_club?.map((previewData, index: number) => {
                          const isGroupComponenet =
                            previewData?.ddl_test_component_group;
                          const cm_Display_Name = isGroupComponenet
                            ? previewData.txt_group_display_name
                            : previewData?.txt_component_display_name;
                          return (
                            <Box key={index}>
                              <Grid md={1} p={0.5} border={"1px solid #f0f0f0"}>
                                <Typography level="body-sm">
                                  {index + 1}
                                </Typography>
                              </Grid>
                              <Grid md={4} p={0.5} border={"1px solid #f0f0f0"}>
                                <Typography level="body-sm">
                                  {cm_Display_Name}
                                </Typography>
                              </Grid>
                              <Grid md={3} p={1} border={"1px solid #f0f0f0"}>
                                <InputRF name="txt_result"></InputRF>
                              </Grid>
                              <Grid md={2} p={1} border={"1px solid #f0f0f0"}>
                                <SelectRF name="ddl_uom">
                                  {UomValue?.map((item, index) => (
                                    <Option key={item.id} value={item.value}>
                                      {item.value}
                                    </Option>
                                  ))}
                                </SelectRF>
                              </Grid>
                              <Grid md={2} p={0.5} border={"1px solid #f0f0f0"}>
                                <Chip {...ChipTestStatus("Pending")}>
                                  {"Pending"}
                                </Chip>
                              </Grid>
                            </Box>
                          );
                        })}
                      </Grid>
                      {showtextbox && (
                        <>
                          <Grid xs={12} sm={12} md={12}>
                            <InputRF
                              name="txt_description_normal"
                              label={
                                vFilter?.txt_special_instruction_label_normal
                              }
                            ></InputRF>
                          </Grid>
                          <Grid xs={12} sm={12} md={12}>
                            <InputRF
                              name="txt_description_abnormal"
                              label={
                                vFilter?.txt_special_instruction_label_abnormal
                              }
                            ></InputRF>
                          </Grid>
                        </>
                      )}

                      {showtextarea && (
                        <>
                          <Grid xs={12} sm={12} md={12}>
                            <TextAreaRF
                              name={"txt_description_normal"}
                              minRows={4}
                              label={`${vFilter?.txt_special_instruction_label_normal}`}
                            ></TextAreaRF>
                          </Grid>
                          <Grid xs={12} sm={12} md={12}>
                            <TextAreaRF
                              name={"txt_description_abnormal"}
                              minRows={4}
                              label={`${vFilter?.txt_special_instruction_label_abnormal}`}
                            ></TextAreaRF>
                          </Grid>
                        </>
                      )}

                      {showeditor && (
                        <>
                          <Grid xs={12} sm={12} md={12}>
                            <CKEditorClientRF
                              name="txt_description_normal"
                              label={
                                vFilter?.txt_special_instruction_label_normal
                              }
                            ></CKEditorClientRF>
                          </Grid>
                          <Grid xs={12} sm={12} md={12}>
                            <CKEditorClientRF
                              name="txt_description_abnormal"
                              label={
                                vFilter?.txt_special_instruction_label_abnormal
                              }
                            ></CKEditorClientRF>
                          </Grid>
                        </>
                      )}
                      {showtextbox && (
                        <Grid xs={12} sm={12} md={12}>
                          <InputRF
                            name="txt_remark"
                            label={"Remarks"}
                          ></InputRF>
                        </Grid>
                      )}
                      {showtextarea && (
                        <Grid xs={12} sm={12} md={12}>
                          <TextAreaRF
                            name={"txt_remark"}
                            minRows={4}
                            label={"Remarks"}
                          ></TextAreaRF>
                        </Grid>
                      )}
                      {showeditor && (
                        <Grid xs={12} sm={12} md={12}>
                          <CKEditorClientRF
                            name="txt_remark"
                            label={"Remarks"}
                          ></CKEditorClientRF>
                        </Grid>
                      )}
                    </Sheet>
                  </LayoutSet2>
                </Grid>
              ) : filteredData?.length > 1 ? (
                <>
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
                        <WarningIcon
                          sx={{ color: "#cc3300", marginRight: 1 }}
                        />
                        Unable to generate multiple preview.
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
                </>
              ) : (
                <>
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
                        <WarningIcon
                          sx={{ color: "#cc3300", marginRight: 1 }}
                        />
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
                </>
              )}
            </Grid>
          )}
          {showSmall && (
            <Grid container sx={containerSpacing2CSS}>
              {filteredData.length === 1 ? (
                <Grid xs={12} sm={12} md={12}>
                  <Sheet
                    variant="outlined"
                    color="neutral"
                    sx={{
                      borderRadius: "4px",
                      padding: 1.5,
                      paddingX: 0,
                      paddingLeft: "2px",
                      position: "relative",
                      marginTop: "15px",
                    }}
                  >
                    <Box
                      height={"26px"}
                      position={"absolute"}
                      top={"-15px"}
                      padding={"5px"}
                      paddingTop={"1px"}
                      marginLeft={"10px"}
                      sx={{
                        border: "1px solid 	#CDD7E1",
                        backgroundColor: "#FBFCFE",
                      }}
                    >
                      {1}
                    </Box>
                    <Chip
                      {...ChipTestStatus("Pending")}
                      sx={{
                        position: "absolute",
                        top: "-14px",
                        right: "15px",
                      }}
                    >
                      {"Pending"}
                    </Chip>
                    {/* <CheckboxRF
                      name={`chk_checkbox`}
                      label={
                        aWatch === true ? (
                          <Typography level="title-sm" sx={{ color: "white" }}>
                            {"HB%"}
                          </Typography>
                        ) : (
                          "HB%"
                        )
                      }
                    ></CheckboxRF> */}
                    <CheckboxRF
                      name={`chk_checkbox`}
                      label={
                        aWatch === true ? (
                          <Typography level="title-sm" sx={{ color: "white" }}>
                            {"HB%"}
                          </Typography>
                        ) : (
                          "HB%"
                        )
                      }
                      sx={{
                        marginLeft: 3,
                        position: "absolute",
                        left: "-28px",
                        top: "12px",
                      }}
                    />
                    <Grid xs={12} sm={12} md={12}>
                      <Stack direction={"row"} display={"flex"} gap={1}>
                        <Grid xs={12} sm={12} md={12}>
                          {segmentColValues?.tab_group_type_list_prw?.columns
                            ?.accordion?.column_visibility && (
                            <LayoutSet2
                              sx={
                                {
                                  ...CSSLayoutBorder,
                                  ...(aWatch ? CSSLayoutHover : {}),
                                } as SxProps
                              }
                              headerSx={aWatch === true ? LayoutBGColor : {}}
                              title={
                                <Stack about={"accordionToolbarContainer"}>
                                  <Typography
                                    level="title-md"
                                    sx={{
                                      color: aWatch ? "white" : "",
                                    }}
                                  >
                                    {testName}
                                  </Typography>
                                  <SelectRF
                                    startDecorator={
                                      <Typography level="body-sm">
                                        Pathologost
                                      </Typography>
                                    }
                                    name={`ddl_pathologist`}
                                    placeholder={"Pathologist"}
                                    size="sm"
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
                                    justifyContent: "space-be tween",
                                    alignItems: "center",
                                    flexGrow: 1,
                                    flexDirection: {
                                      xs: "row",
                                      sm: "row",
                                      md: "row",
                                      lg: "row",
                                    },
                                    // gap: 0.5,
                                  }}
                                  about={"accordionToolbarContainer"}
                                >
                                  <Stack
                                    direction="column"
                                    alignItems="center"
                                    spacing={0.2}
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
                                            Collected: 5 hours ago
                                          </Typography>
                                          <Typography level="title-sm">
                                            Collected by: {"Mr Manoj"}
                                          </Typography>
                                        </Box>
                                      }
                                    >
                                      <Stack
                                        direction="row"
                                        alignItems="center"
                                        spacing={0.2}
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
                                            Sample Date
                                          </Typography>
                                        ) : (
                                          <Typography
                                            sx={{
                                              fontSize: "11px",
                                              minWidth: "70px",
                                              fontWeight: "bold",
                                            }}
                                          >
                                            Sample Date{" "}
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
                                            {date}
                                          </Typography>
                                        ) : (
                                          <Typography
                                            sx={{
                                              fontSize: "11px",
                                              minWidth: "90px",
                                              fontWeight: "bold",
                                            }}
                                          >
                                            {date}
                                          </Typography>
                                        )}
                                      </Stack>
                                    </Tooltip>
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
                                          Sample Type{""}
                                        </Typography>
                                      ) : (
                                        <Typography
                                          sx={{
                                            fontSize: "11px",
                                            minWidth: "70px",
                                            fontWeight: "bold",
                                          }}
                                        >
                                          Sample Type{" "}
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
                                          {sampleType}
                                        </Typography>
                                      ) : (
                                        <Typography
                                          sx={{
                                            fontSize: "11px",
                                            minWidth: "90px",
                                            fontWeight: "bold",
                                          }}
                                        >
                                          {sampleType}
                                        </Typography>
                                      )}
                                    </Stack>
                                  </Stack>
                                  <Stack
                                    direction="column"
                                    alignItems="center"
                                    spacing={0.2}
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
                                          Report Date
                                        </Typography>
                                      ) : (
                                        <Typography
                                          sx={{
                                            fontSize: "11px",
                                            minWidth: "70px",
                                            fontWeight: "bold",
                                          }}
                                        >
                                          Report Date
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
                                        name={`dt_report_date`}
                                        sx={{ width: "80px" }}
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
                                          Report Time
                                        </Typography>
                                      ) : (
                                        <Typography
                                          sx={{
                                            fontSize: "11px",
                                            minWidth: "70px",
                                            fontWeight: "bold",
                                          }}
                                        >
                                          Report Time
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
                                        name={`dt_report_time`}
                                        sx={{ width: "80px" }}
                                      />
                                    </Stack>
                                  </Stack>
                                </Stack>
                              }
                            >
                              {numeric_club !== undefined &&
                                numeric_club.map((item, index: number) => {
                                  const isGroupComponenet =
                                    item?.ddl_test_component_group;
                                  const cm_Display_Name = isGroupComponenet
                                    ? item.txt_group_display_name
                                    : item?.txt_component_display_name;
                                  return (
                                    <Grid container key={index} spacing={1}>
                                      <Grid
                                        xs={2}
                                        sm={1}
                                        sx={{
                                          display: "flex",
                                          justifyContent: "center",
                                          alignItems: "center",
                                          px: 2,
                                        }}
                                      >
                                        {index + 1}
                                      </Grid>
                                      <Grid
                                        xs={10}
                                        sx={{ flexDirection: "column" }}
                                      >
                                        <InputRF
                                          name="txt_result"
                                          label={
                                            item?.txt_component_display_name
                                          }
                                        ></InputRF>
                                        <SelectRF name="ddl_uom" label={"UOM"}>
                                          {UomValue?.map((item, index) => (
                                            <Option
                                              key={item.id}
                                              value={item.value}
                                            >
                                              {item.value}
                                            </Option>
                                          ))}
                                        </SelectRF>
                                      </Grid>

                                      <Grid xs={12} sm={12}>
                                        <ListDivider
                                          inset="gutter"
                                          sx={{ ...lightBorder1CSS }}
                                        ></ListDivider>
                                      </Grid>
                                    </Grid>
                                  );
                                })}
                              {showtextbox && (
                                <>
                                  <Grid xs={12} sm={12} md={12}>
                                    <InputRF
                                      name="txt_description_normal"
                                      label={
                                        vFilter?.txt_special_instruction_label_normal
                                      }
                                    ></InputRF>
                                  </Grid>
                                  <Grid xs={12} sm={12} md={12}>
                                    <InputRF
                                      name="txt_description_abnormal"
                                      label={
                                        vFilter?.txt_special_instruction_label_abnormal
                                      }
                                    ></InputRF>
                                  </Grid>
                                </>
                              )}
                              {showtextarea && (
                                <>
                                  <Grid xs={12} sm={12} md={12}>
                                    <TextAreaRF
                                      name={"txt_description_normal"}
                                      minRows={4}
                                      label={`${vFilter?.txt_special_instruction_label_normal}`}
                                    ></TextAreaRF>
                                  </Grid>
                                  <Grid xs={12} sm={12} md={12}>
                                    <TextAreaRF
                                      name={"txt_description_abnormal"}
                                      minRows={4}
                                      label={`${vFilter?.txt_special_instruction_label_abnormal}`}
                                    ></TextAreaRF>
                                  </Grid>
                                </>
                              )}
                              {showeditor && (
                                <>
                                  <Grid xs={12} sm={12} md={12}>
                                    <CKEditorClientRF
                                      name="txt_description_normal"
                                      label={
                                        vFilter?.txt_special_instruction_label_normal
                                      }
                                    ></CKEditorClientRF>
                                  </Grid>
                                  <Grid xs={12} sm={12} md={12}>
                                    <CKEditorClientRF
                                      name="txt_description_abnormal"
                                      label={
                                        vFilter?.txt_special_instruction_label_abnormal
                                      }
                                    ></CKEditorClientRF>
                                  </Grid>
                                </>
                              )}
                              {showtextbox && (
                                <Grid xs={12} sm={12} md={12}>
                                  <InputRF
                                    name="txt_remark"
                                    label={"Remarks"}
                                  ></InputRF>
                                </Grid>
                              )}
                              {showtextarea && (
                                <Grid xs={12} sm={12} md={12}>
                                  <TextAreaRF
                                    name={"txt_remark"}
                                    minRows={4}
                                    label={"Remarks"}
                                  ></TextAreaRF>
                                </Grid>
                              )}
                              {showeditor && (
                                <Grid xs={12} sm={12} md={12}>
                                  <CKEditorClientRF
                                    name="txt_remark"
                                    label={"Remarks"}
                                  ></CKEditorClientRF>
                                </Grid>
                              )}
                            </LayoutSet2>
                          )}
                        </Grid>
                      </Stack>
                    </Grid>
                    {/* <CheckboxRF
                      name="ch_checkbox"
                      sx={{
                        marginLeft: 3,
                        position: "absolute",
                        left: "-28px",
                        top: "14px",
                      }}
                    /> */}
                  </Sheet>
                </Grid>
              ) : filteredData.length > 1 ? (
                <>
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
                        <WarningIcon
                          sx={{ color: "#cc3300", marginRight: 1 }}
                        />
                        Unable to generate Multiple preview.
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
                </>
              ) : (
                <>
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
                        <WarningIcon
                          sx={{ color: "#cc3300", marginRight: 1 }}
                        />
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
                </>
              )}
            </Grid>
          )}
        </FormProvider>
      )}
    </React.Fragment>
  );
};
export default React.memo(Dms_component_master_numeric_club_preview_segment);
Dms_component_master_numeric_club_preview_segment.displayName =
  "Dms_component_master_numeric_club_preview_segment";
