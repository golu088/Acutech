/*
 * @Author: Raja Ray
 * @Date: 2024-04-30 19:04:59
 * @Last Modified by:   Raja Ray
 * @Last Modified time: 2024-04-30 19:04:59
 */
"use client";
import * as React from "react";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import {
  Box,
  Button,
  CircularProgress,
  Grid,
  IconButton,
  Stack,
  ToggleButtonGroup,
  Tooltip,
  Typography,
} from "@mui/joy";

import { useQuery } from "@tanstack/react-query";
import { DatePicker } from "@mui/x-date-pickers";
import DatePickerRF from "@acutech_lib/DatePickerRF";
import { FormProvider, useForm } from "react-hook-form";
import LayoutSubHeader1 from "../../../../_Layouts/LayoutSubHeader1";

import { isParseDateFormatter } from "@acutech_utils/appConstants";
import Hcs_ot_booking_at_glance_segment from "./hcs_ot_booking_at_glance_segment";
import { GetOTBookingDetailsDateWiseEP } from "@acutech_WEP_FORMS/HCS/hcs_ot_booking_at_glanceWEB/hcs_ot_booking_at_glanceWEB";

import DashboardIcon from "@mui/icons-material/Dashboard";

import ListAltIcon from "@mui/icons-material/ListAlt";
type viewType = "CARD" | "LIST";

import Hcs_ot_booking_at_glance_box_segment from "./hcs_ot_booking_at_glance_box_segment";
import { useMediaQuery } from "@mui/material";
import { GetUserFormRuleEP } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/SYM_FormsRulesWEB";
import ActionContainer from "@acutech_CONTAINTER/ActionContainer";
import { containerSpacing1CSS } from "@acutech_appearance/customStyle";
import ButtonContainer from "@acutech_CONTAINTER/ButtonContainer";
export type ISegmentTabs = {
  tab_name: string;
  internal_tab_id: number;
  tab_internal_label_id: number;
  tab_internal_control_id: number;
  tab_column_rule_id: number;
  tab_table_name: string;
  tab_column_name: string;
  tab_display_name_1: string;
  tab_display_name_2: null | string;
  tab_display_name_3: null | string;
  tab_default_display_name_1: null | string;
  tab_default_display_name_2: null | string;
  tab_default_display_name_3: null | string;
  tab_column_not_null: boolean;
  tab_column_default_value: null | string;
  tab_column_default_id: number;
  tab_validation_schema_name: null | string;
  tab_place_holder: null | string;
  tab_tool_tip: null | string;
  tab_sequence_no: number;
  tab_is_header: boolean;
  tab_is_tab: boolean;
  columns?: ISegmentColumn;
  tab_visibility?: ISegmentColumn;
};
type ISegmentColumn = {
  tab_ot_glance: ISegmentColumnValue;
  lbl_ot_name: ISegmentColumnValue;
  lbl_ot_runing: ISegmentColumnValue;
  lbl_ot_lineup: ISegmentColumnValue;
  lbl_ot_past: ISegmentColumnValue;
  lbl_ot_request: ISegmentColumnValue;
  lbl_ot_confirmation: ISegmentColumnValue;
  lbl_ot_process: ISegmentColumnValue;
};
interface ISegmentColumnValue {
  column_internal_label_id: number;
  column_internal_control_id: number;
  column_rule_id: number;
  column_table_name: string;
  column_name: string;
  column_display_name_1: string;
  column_display_name_2: null | string;
  column_display_name_3: null | string;
  column_visibility: boolean;
  column_default_display_name_1: null | string;
  column_default_display_name_2: null | string;
  column_default_display_name_3: null | string;
  column_not_null: boolean;
  column_default_value: null | string;
  column_default_id: number;
  column_validation_schema_name: null | string;
  column_place_holder: null | string;
  column_tool_tip: null | string;
  column_sequence_no: number;
  column_is_header: boolean;
  default_mode: null | string;
  column_not_null_alert_message: string;
  column_length_min_size: number;
  column_length_max_size: number;
}

const Hcs_ot_booking_at_glance_section = (props: any) => {
  const {
    isLoading: isFormLoading,
    error: formError,
    data: formData,
    //isFetching: isformFetching,
    refetch: formref,
    isError: isFormError,
  } = useQuery({
    queryKey: ["At_glance"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      let formName = "hcs_ot_booking_at_glance";

      const res = await GetUserFormRuleEP(formName);

      if (res.data) {
        // var filteredData = {
        //   column_form_rule_id: data?.column_form_rule_id, form_name: data?.form_name, display_name: data?.display_name,
        //   tabs: data?.tabs?.map((element) => {
        //     return { ...element, columns: element?.columns?.filter((subElement) => dishchargeSetup.includes(subElement?.column_rule_id)) }
        //   })
        // };

        // let additionalFields: IEDishchargeAdditionalField = data?.additionals?.filter((element) => dishchargeSetup.includes(element?.add_column_rule_id));
        // setValue("additionalFieldList", additionalFields);
        //return filteredData;
        return res.data[0];
      }
      return {};
    },
  });

  const segmentColValues: any = React.useMemo(() => {
    const segmentValues: any = {};
    if (!isFormError && formData) {
      for (const [key, value] of Object.entries(formData)) {
        if (Array.isArray(value)) {
          for (const f_tabs of value) {
            segmentValues[f_tabs.tab_internal_control_id] = f_tabs;

            for (const c_tabs of Object.entries(f_tabs)) {
              var ccl = new Map();
              if (Array.isArray(c_tabs[1])) {
                for (const f_ccl of c_tabs[1]) {
                  ccl.set(f_ccl.column_internal_control_id, f_ccl);
                }

                segmentValues[
                  f_tabs.tab_internal_control_id
                ].columns = Object.fromEntries(ccl);
              }
            }
          }
        }
      }

      return {
        ...segmentValues,
        // ...segmentValues, column_form_rule_id: formData?.column_form_rule_id, form_name: formData?.form_name
        // , display_name: formData?.display_name
      };
    }
  }, [formData]);

  console.log("formData", segmentColValues);
  const [search, setsearch] = React.useState({
    isLoading: false,
    issegment: true,
  });

  const defaultValue = {
    dt_OTuse_date: new Date(),
  };
  const formMethods = useForm({
    defaultValues: defaultValue,
  });
  const {
    getValues,
    reset,
    handleSubmit,
    watch,
    setValue,
    control,
    formState: { isValid: fromIsValid },
  } = formMethods;
  const date = watch("dt_OTuse_date");
  const dateObj = new Date(date);
const isoDate = dateObj.toISOString().split("T")[0]; 
  const todate = isParseDateFormatter(date);

  const {
    isLoading: isglanceLoading,
    error: glanceError,
    data: glanceList,
    refetch: glanceListref,
    isFetching: glanceFetching,
    isError: isglanceError,
  } = useQuery({
    queryKey: ["Glance"],
    queryFn: async () => {
      return await GetOTBookingDetailsDateWiseEP(isoDate);
    },
  });
  const handleOnSearchClick = () => {
    setsearch({ ...search, isLoading: true });
    glanceListref();

    setsearch({ ...search, isLoading: false });
  };
  const showlistSegment = () => {
    setsearch({ ...search, issegment: false });
  };
  const showboxSegment = () => {
    setsearch({ ...search, issegment: true });
  };

  const isXs = useMediaQuery("(max-width:575.98px)");
  const isSm = useMediaQuery("(min-width:576px) and (max-width:767.98px)");
  const isMd = useMediaQuery("(min-width:768px) and (max-width:1024.98px)");
  const isLg = useMediaQuery("(min-width:1025px) and (max-width:1199.98px)");
  const isXl = useMediaQuery("(min-width:1200px)");

  const width = isXs
    ? "98%"
    : isSm
    ? "100%"
    : isMd
    ? "90%"
    : isLg || isXl
    ? "75%"
    : "auto";

  const [viewType, setViewType] = React.useState<viewType>("CARD");

  var visibility = "visible";
  var display = "flex";
  var ldisplay = "none";
  var isviewType = "CARD";
  var marginTop = "unset";
  if (width == "98%") {
    (visibility = "hidden"), (display = "unset");
    marginTop = "20px";
    isviewType = "LIST";
    if (viewType === "CARD") {
      setViewType(isviewType as viewType);
    }
  }
  console.log("glanceList", glanceList);

  return (
    <FormProvider {...formMethods}>
      <Box>
        <Grid container sx={containerSpacing1CSS}>
          <Grid xs={12}>
            <ActionContainer>
              <Stack
                sx={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  alignItems: "flex-end",
                }}
              >
                <ButtonContainer
                  ///P_label={segmentColValues?.tab_employee_master_form_sub_header?.tab_display_name_1}
                  P_ButtonSet={{ isNewVisible: false, isSaveVisible: false }}
                  // handleOnSubheaderButtonClick={handleOnSubheaderButtonClick}
                ></ButtonContainer>

                <Grid container sx={containerSpacing1CSS}>
                  <Grid md={8} xs={8} sm={2}>
                    <DatePickerRF
                      // rules={{ ...vsCheckDate("Expected Sch. Date") }}

                      name="dt_OTuse_date"
                    ></DatePickerRF>
                  </Grid>

                  <Grid xs={4} md={1.5} sm={1}>
                    <Button
                      loading={search.isLoading}
                      loadingPosition="start"
                      size="sm"
                      sx={{
                        fontSize: "12px",
                        marginLeft: "5px",
                        minHeight: "3vh",
                        maxHeight: "25px",
                      }}
                      color="primary"
                      // startDecorator={<SaveIcon sx={{ ...iconSize_15px }} />}
                      onClick={() => handleOnSearchClick()}
                    >
                      Search
                    </Button>
                  </Grid>
                </Grid>
              </Stack>
            </ActionContainer>
          </Grid>
          <Grid xs={12}>
            {isglanceLoading ? (
              <LayoutSet1 title={""} subtitle={null}>
                <center>
                  <CircularProgress
                    sx={{
                      "--CircularProgress-size": "20px",
                    }}
                    size="sm"
                    variant="plain"
                  />
                </center>
              </LayoutSet1>
            ) : (
              <LayoutSet1
                title={""}
                subtitle={null}
                sx={{ overflow: "auto" }}
                toolbar={
                  <ToggleButtonGroup
                    variant={"outlined"}
                    size="sm"
                    value={viewType}
                    onChange={(event, newValue) => {
                      setViewType(newValue as viewType);
                    }}
                  >
                    <Tooltip arrow title="Table VIEW">
                      <IconButton
                        sx={{ color: viewType === "CARD" ? "teal" : undefined }}
                        value={"CARD"}
                      >
                        <DashboardIcon />
                      </IconButton>
                    </Tooltip>

                    <Tooltip arrow title="LIST VIEW">
                      <IconButton
                        sx={{ color: viewType === "LIST" ? "teal" : undefined }}
                        value={"LIST"}
                      >
                        <ListAltIcon />
                      </IconButton>
                    </Tooltip>
                  </ToggleButtonGroup>
                }
              >
                {glanceList?.data ? (
                  <Grid container>
                    {viewType === "CARD" ? (
                      <Grid xs={12} sm={12} md={12}>
                        <Hcs_ot_booking_at_glance_segment
                          otglanceLis={glanceList?.data}
                          tab_ot_glances={segmentColValues?.tab_ot_glance}
                        ></Hcs_ot_booking_at_glance_segment>
                      </Grid>
                    ) : (
                      <Grid xs={12} sm={12} md={12}>
                        <Hcs_ot_booking_at_glance_box_segment
                          otglanceLis={glanceList?.data}
                          isdisplay={display}
                          marginTop={marginTop}
                          tab_ot_glance_list={
                            segmentColValues?.tab_ot_glance_list
                          }
                        ></Hcs_ot_booking_at_glance_box_segment>
                      </Grid>
                    )}
                  </Grid>
                ) : (
                  <Typography>
                    {" "}
                    <center>{"Data Not Found"}</center>{" "}
                  </Typography>
                )}
              </LayoutSet1>
            )}
          </Grid>
        </Grid>
      </Box>
    </FormProvider>
  );
};
export default React.memo(Hcs_ot_booking_at_glance_section);
