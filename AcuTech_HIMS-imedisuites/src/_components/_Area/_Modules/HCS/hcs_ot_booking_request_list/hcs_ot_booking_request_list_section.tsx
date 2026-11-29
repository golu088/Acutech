/*
 * @Author: Pradum Kumar
 * @Date: 2023-12-11 15:25:19
 * @Last Modified by: Raja Ray
 * @Last Modified time: 2024-04-17 16:08:02
 */
"use client";
import { Box, Button, Grid, Option, Stack, Tooltip } from "@mui/joy";
import * as React from "react";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import Hcs_ot_booking_list_segment from "./hcs_ot_booking_request_list_segment";
import { GetUserFormRuleEP } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/SYM_FormsRulesWEB";
import { useQuery } from "@tanstack/react-query";
import { FormProvider, useForm } from "react-hook-form";
import { containerSpacing1CSS } from "@acutech_appearance/customStyle";
import ActionContainer from "@acutech_CONTAINTER/ActionContainer";
import DatePickerRF from "@acutech_lib/DatePickerRF";
import InputRF from "@acutech_lib/InputRF";
import ButtonContainer from "@acutech_CONTAINTER/ButtonContainer";
import { ErrorBoundary } from "react-error-boundary";
import { useRouter } from "next/navigation";
import { Search } from "@mui/icons-material";
import { watch } from "fs";
import Loader1 from "../../../../_Layouts/Loader1";
import { GetStatusValueEP } from "@acutech_WEP_GLOBAL/SYM/SYM_StatusWEB/SYM_StatusWEB";
import SelectRF from "@acutech_lib/SelectRF";
import { IStatus } from "../hcs_ot_booking_request_form/IOtBookingRequestForm";
import { IRegistrationFormTab } from "./Ihcs_ot_booking_request_list";
import { IPermissionData } from "@acutech_WEP_GLOBAL/SYM/sym_user_permissionsWEB/Isym_user_permissionsWEB";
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
  lib_note: ISegmentColumnValue;
  tba_ot_request_list: ISegmentColumnValue;
  lbl_req_number: ISegmentColumnValue;

  lbl_patient_name: ISegmentColumnValue;
  lbl_req_date: ISegmentColumnValue;
  lbl_req_booking_date: ISegmentColumnValue;
  lbl_req_status: ISegmentColumnValue;
  lbl_ref_name: ISegmentColumnValue;
  lbl_action: ISegmentColumnValue;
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

interface IinitValues {
  from_date: Date | null;
  to_date: Date | null;

  searchText: string;
  ddl_ot_status: string;
}
interface Iprops {
  userPermission?: IPermissionData;
}
const HCS_ot_booking_list_section = (props: Iprops) => {
  const {
    isLoading: isFormLoading,
    error: formError,
    data: formData,
    //isFetching: isformFetching,
    refetch: formref,
    isError: isFormError,
  } = useQuery({
    queryKey: ["request_list"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      let formName = "hcs_ot_booking_request_list";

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
  console.log("formData", formData);
  const router = useRouter();

  const segmentColValues:
    | IRegistrationFormTab
    | undefined = React.useMemo(() => {
    const segmentValues: IRegistrationFormTab = {};
    if (!isFormError && formData) {
      for (const [key, value] of Object.entries(formData)) {
        if (Array.isArray(value)) {
          for (const f_tabs of value) {
            segmentValues[
              (f_tabs.tab_internal_control_id as unknown) as "tba_ot_request_list"
            ] = f_tabs;

            for (const c_tabs of Object.entries(f_tabs)) {
              var ccl = new Map();
              if (Array.isArray(c_tabs[1])) {
                for (const f_ccl of c_tabs[1]) {
                  ccl.set(f_ccl.column_internal_control_id, f_ccl);
                }

                segmentValues[
                  (f_tabs?.tab_internal_control_id as unknown) as "tba_ot_request_list"
                ]!.columns = Object.fromEntries(ccl);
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
  const [isLoading, setIsLoading] = React.useState(false);
  const {
    isLoading: isRequestStatusLoading,
    error: requestStatusError,
    data: requestStatusList,
    isFetching: isrequestStatusFetching,
  } = useQuery({
    queryKey: ["OT_REQUEST_STATUS_LIST"],
    refetchOnWindowFocus: false,
    queryFn: async () => await GetStatusValueEP("OT_REQUEST_STATUS"),
  });
  console.log("formData", segmentColValues);

  const filterRef = React.useRef(null);
  const listRef = React.useRef(null);
  const initValues: IinitValues = {
    from_date: new Date(),
    to_date: new Date(),
    searchText: "",
    ddl_ot_status: "",
  };

  const methods = useForm({
    defaultValues: initValues,
  });
  const { getValues, reset, watch, setValue: frmSetValue } = methods;

  const handleOnSubheaderButtonClick = async (flag: string, value: string) => {
    if (flag == "SAVE") {
      // handleOnSave()
    }

    if (flag === "NEW") {
      router.push("/HCS/hcs_ot_booking_request_form");
    }
  };

  const vfrom_date = watch("from_date");
  const vto_date = watch("to_date");
  const vsearch = watch("searchText");
  const vddl_ot_status = watch("ddl_ot_status");

  const handleOnSearchClick = React.useCallback(async (vdataa: boolean) => {
    debugger;
    console.log("searchText");
    setIsLoading(false);
  }, []);
  if (isFormLoading === true && isFormError === false) {
    return (
      <Loader1
        msg={isFormLoading === true ? "Loading..." : "Checking.."}
      ></Loader1>
    );
  }

  return (
    <Box>
      <FormProvider {...methods}>
        <Grid container sx={containerSpacing1CSS}>
          <Grid xs={12}>
            <ActionContainer
              // renderMain={

              //     <Grid container spacing={0.5} xs={12}>

              //         <Grid xs={12} sm={3}>
              //             <DatePickerRF

              //                 label={segmentColValues?.tab_employee_list?.columns?.dt_from_date?.column_display_name_1}
              //                 name="from_date"
              //                 format="dd/MM/yyyy"
              //                 inputFormat="dd/MM/yyyy"
              //                 formControlSx={{ width: '100%' }}
              //             />
              //         </Grid>

              //         <Grid xs={12} sm={3}>
              //             <DatePickerRF

              //                 label={segmentColValues?.tab_employee_list?.columns?.dt_to_date?.column_display_name_1}
              //                 name="to_date"
              //                 format="dd/MM/yyyy"
              //                 inputFormat="dd/MM/yyyy"
              //                 formControlSx={{ width: '100%' }}
              //             />
              //         </Grid>

              //         <Grid xs={12} sm={4} >
              //             <Tooltip title={segmentColValues?.tab_employee_list?.tab_tool_tip}>
              //                 <InputRF

              //                     fullWidth
              //                     name="searchText"
              //                     label={segmentColValues?.tab_employee_list?.columns?.txt_searchtext?.column_display_name_1}
              //                     type="text"

              //                 //value={value}
              //                 //onChange={(e: React.ChangeEvent<HTMLInputElement>) => setValue(e.target.value)}
              //                 ></InputRF>
              //             </Tooltip>
              //         </Grid>

              //         <Box sx={{
              //             alignSelf: 'self-end',
              //         }}>
              //             <Button
              //                 // loading={isEmployeeListFetching}

              //                 sx={{
              //                     color: 'white',
              //                     minHeight: '0rem',
              //                     height: '28px'
              //                 }}
              //                 onClick={() => {
              //                     handleOnSearchClick();
              //                 }}
              //             // onClick={getTstData}
              //             >
              //                 Search
              //             </Button></Box>

              //     </Grid>
              // }

              renderFilters={undefined}
            >
              <Stack
                sx={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  alignItems: "flex-end",
                }}
              >
                <Grid container sx={containerSpacing1CSS}>
                  <Grid xs={12} sm={2.5}>
                    <DatePickerRF
                      //  maxDate={vto_date}
                      label={"From Date"}
                      name="from_date"
                      format="dd/MM/yyyy"
                      inputFormat="dd/MM/yyyy"
                      //formControlSx={{ width: "100%" }}
                    />
                  </Grid>

                  <Grid xs={12} sm={2.5}>
                    <DatePickerRF
                      minDate={vfrom_date}
                      label={"To Date"}
                      name="to_date"
                      format="dd/MM/yyyy"
                      inputFormat="dd/MM/yyyy"
                      // formControlSx={{ width: "100%" }}
                    />
                  </Grid>
                  <Grid xs={12} sm={2}>
                    <SelectRF
                      placeholder="-Select-"
                      label={" Status"}
                      name="ddl_ot_status"
                    >
                      <Option key={0} value={""}>
                        {"-Select-"}
                      </Option>
                      {!isRequestStatusLoading && requestStatusList?.data
                        ? requestStatusList?.data.map((data: IStatus) => (
                            <Option key={data.value} value={data.value}>
                              {data.value}
                            </Option>
                          ))
                        : null}
                    </SelectRF>
                  </Grid>

                  <Grid xs={12} sm={3.5}>
                    <Tooltip title={"Search"}>
                      <InputRF
                        fullWidth
                        name="searchText"
                        label={"Search"}
                        type="text"

                        //value={value}
                        //onChange={(e: React.ChangeEvent<HTMLInputElement>) => setValue(e.target.value)}
                      ></InputRF>
                    </Tooltip>
                  </Grid>

                  <Box
                    sx={{
                      alignSelf: "center",
                      pt: "15px",
                    }}
                  >
                    <Button
                      loading={isLoading}
                      sx={{
                        color: "white",
                        minHeight: "0rem",
                        // height: "28px",
                      }}
                      onClick={() => {
                        handleOnSearchClick;
                        setIsLoading(true);
                      }}
                      // onClick={getTstData}
                    >
                      Search
                    </Button>
                  </Box>
                </Grid>

                <ButtonContainer
                  ///P_label={segmentColValues?.tab_employee_master_form_sub_header?.tab_display_name_1}
                  P_ButtonSet={{ isNewVisible: true, isSaveVisible: false }}
                  handleOnSubheaderButtonClick={handleOnSubheaderButtonClick}
                ></ButtonContainer>
              </Stack>
            </ActionContainer>
          </Grid>

          <LayoutSet1
            title={segmentColValues?.tba_ot_request_list?.tab_display_name_1}
            sx={{ width: "100%" }}
          >
            {segmentColValues?.tba_ot_request_list?.tab_visibility && (
              <ErrorBoundary fallback={<div>Something went wrong...!</div>}>
                <Grid xs={12} sm={12} md={12}>
                  <Hcs_ot_booking_list_segment
                    searchData={{
                      searchText: vsearch,
                      to_date: vto_date,
                      from_date: vfrom_date,
                      ddl_ot_status: vddl_ot_status,
                    }}
                    handleOnSearchClick={handleOnSearchClick}
                    isLoading={isLoading}
                    ref={listRef}
                    columnRules={segmentColValues?.tba_ot_request_list}
                  ></Hcs_ot_booking_list_segment>
                </Grid>
              </ErrorBoundary>
            )}
          </LayoutSet1>
        </Grid>
      </FormProvider>
    </Box>
  );
};
export default React.memo(HCS_ot_booking_list_section);
