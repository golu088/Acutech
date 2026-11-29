"use client";
import * as React from "react";
import {
  Box,
  Button,
  Grid,
  Option,
  Stack,
  Tab,
  tabClasses,
  TabList,
  Tabs,
} from "@mui/joy";
import { v4 as uuidv4 } from "uuid";
import {
  containerSpacing2CSS,
  headerStackFluid1CSS
} from "@acutech_appearance/customStyle";
import { FormProvider, useForm } from "react-hook-form";
import ActionContainer from "@acutech_CONTAINTER/ActionContainer";
import Dms_equipment_sample_collection_dashboard_sgm from "./dms_equipment_sample_collection_dashboard_sgm";
import Dms_pathology_sample_collection_tab_sgm from "./dms_patient_sample_collection_tab_sgm";
import Dms_pathology_sample_collection_dashboard_sgm from "./dms_patient_sample_collection_dashboard_sgm";
import Dms_equipment_sample_collection_tab_sgm from "./dms_equipment_sample_collection_tab_sgm";
import { useQuery } from "@tanstack/react-query";
import { GetUserFormRuleEP } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/SYM_FormsRulesWEB";
import { ISampleCollectionTabs } from "./IDms_sample_collection_sec";
import Loader1 from "../../../../_Layouts/Loader1";
import { AllCommunityModule, ModuleRegistry } from "ag-grid-community";
import SelectRF from "@acutech_lib/SelectRF";
import { GetDepartmentGroupsEP } from "@acutech_WEP_GLOBAL/SYM/sym_department_groupsWEB/sym_department_groupsWEB";
import { GetDepartmentsEP } from "@acutech_WEP_GLOBAL/SYM/sym_departmentsWEB/sym_departmentsWEB";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import DateTimePickerRF from "@acutech_lib/DateTimePickerRF";
import { GetSampleCollectionDashboardCountsEP } from "@acutech_WEP_FORMS/DMS/dms_sample_collection_headersWEB/dms_sample_collection_headersWEB";

import ReplayIcon from "@mui/icons-material/Replay";
import { IPermissionData } from "@acutech_WEP_GLOBAL/SYM/sym_user_permissionsWEB/Isym_user_permissionsWEB";
import { FormatDateTIME } from "@acutech_utils/appConstants";
ModuleRegistry.registerModules([AllCommunityModule]);
interface IProps {
  userPermission: IPermissionData | undefined;
}

const defaultValue: {
  ddl_department_group_id?: number | null;
  ddl_bill_type?: string;
  dt_to_date?: Date | null;
  dt_from_date?: Date | null;
} = {
  ddl_department_group_id: 4,
  ddl_bill_type: "ALL",
  dt_from_date: new Date(
    new Date().getFullYear(),
    new Date().getMonth(),
    new Date().getDate(),
    0,
    1,
    0,
    0,
  ),
  dt_to_date: new Date(),
  // dt_to_date: new Date(),
  // dt_from_date: new Date(),
};

const Dms_sample_collection_sec = (props: IProps) => {
  const [selectedTab, setSelectedTab] = React.useState<number>(0);
  const handleTabChange = (
    event: React.SyntheticEvent<Element, Event> | null,
    value: string | number | null,
  ) => {
    if (typeof value === "number") {
      setSelectedTab(value);
    }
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
    register,
    setFocus,
    formState: { isValid: fromIsValid },
  } = formMethods;
  const deparmentGroupId = watch("ddl_department_group_id");
  const [sectionProperty, setSectionProperties] = React.useState({
    isNewLoading: false,
    isSavingLoading: false,
    sectionKey: uuidv4(),
    isReadyForReload: false,
    isNavigator: false,
  });
  const Vdata = watch("ddl_bill_type");
  const Vfromdata = watch("dt_from_date");
  const VTodata = watch("dt_to_date");

  const {
    isLoading: isFormLoading,
    error: formError,
    data: formData,
    isFetching: isFormFetching,
    isError: isFormError,
    isRefetching: isFormRefetching,
    refetch,
  } = useQuery({
    queryKey: ["sampleCollectionKey"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      let res = await GetUserFormRuleEP("dms_pathology_sample_collection");

      if (res) {
        return res.data[0];
      } else {
        return {};
      }
    },
  });
  const { data: DepartmentGroup } = useQuery({
    queryKey: ["DepartmentGroup"],
    queryFn: async () => {
      return await GetDepartmentGroupsEP(0, true, 5, 1, "SAMPLE_COLLECTION");
    },
  });
  const { data: Department } = useQuery({
    queryKey: ["DepartmentGroup", Number(deparmentGroupId), selectedTab ?? ""],
    enabled: Number(deparmentGroupId) > 0,
    queryFn: async () => {
      return await GetDepartmentsEP(Number(deparmentGroupId), 0, true, 5, 1);
    },
  });
  const {
    data: countdata,
    refetch: refetchcountData,
    isLoading: iscountloading,
    isFetching: iscountFetching,
  } = useQuery({
    // enabled: false,
    queryKey: [
      "countKey",
      Vdata ?? "",
      deparmentGroupId ?? 0,
      Vfromdata ?? "",
      VTodata ?? "",
      selectedTab ?? "",
    ],
    queryFn: async () => {
      const vValue = getValues();
      const tgl_value = Vdata === "ALL" ? "" : Vdata;
      return await GetSampleCollectionDashboardCountsEP(
        tgl_value,
        "",
        "",
        Number(deparmentGroupId),
        "",
        FormatDateTIME(Vfromdata) ?? "",
        FormatDateTIME(VTodata) ?? "",
        true,
        5,
        1,
        "",
        "",
        selectedTab === 0 ? "PATIENT" : "EQUIPMENT",
      );
    },
  });

  //   const {
  //     isLoading: isUserpremissionLoading,
  //     error: Userpremissionerror,
  //     data: UserPremissionDetails,
  //     isFetching: isUserPremissionFetching,
  //     isError: isUserPremissionError,
  //     refetch: Userpremissionref,
  //   } = useQuery({
  //     queryKey: ["UserPremissionDetailkey"],
  //     // enabled: Number(patientId) > 0,
  //     refetchOnWindowFocus: false,
  //     queryFn: async () => {
  //       return await GetUserPermissionEP(
  //         "DMS/dms_sample_collection",
  //         true,
  //         5,
  //         1,
  //         "",
  //       );
  //     },
  //   });

  const {
    tab_action_containerViewAllowed,
    tab_equipment_sample_collection_dashboardViewAllowed,
    tab_equipment_sample_collection_tabViewAllowed,
    tab_patient_sample_collection_dashboardViewAllowed,
    tab_patient_sample_collection_popupViewAllowed,
    tab_patient_sample_collection_tabViewAllowed,
    tabitemAddAllow,
  } = React.useMemo(() => {
    const segmentList = props?.userPermission?.segment_list || [];

    const getViewAllowed = (code: string) =>
      segmentList.find(
        (segment: { segment_code?: string }) => segment.segment_code === code,
      )?.segment_view_allowed ?? false;
    const getAddAllowed = (code: string) =>
      segmentList.find(
        (segment: { segment_code?: string }) => segment.segment_code === code,
      )?.segment_add_allowed ?? false;

    return {
      tab_action_containerViewAllowed: getViewAllowed("tab_action_container"),
      tab_equipment_sample_collection_dashboardViewAllowed: getViewAllowed(
        "tab_equipment_sample_collection_dashboard",
      ),
      tab_equipment_sample_collection_tabViewAllowed: getViewAllowed(
        "tab_equipment_sample_collection_tab",
      ),
      tab_patient_sample_collection_dashboardViewAllowed: getViewAllowed(
        "tab_patient_sample_collection_dashboard",
      ),
      tab_patient_sample_collection_popupViewAllowed: getViewAllowed(
        "tab_patient_sample_collection_popup",
      ),
      tab_patient_sample_collection_tabViewAllowed: getViewAllowed(
        "tab_patient_sample_collection_tab",
      ),
      tabitemAddAllow: getAddAllowed("tab_patient_sample_collection_popup"),
    };
  }, [props?.userPermission]);
  const { patientSampleCollectionTabFunctions } = React.useMemo(() => {
    const segmentList = props?.userPermission?.segment_list || [];
    const segment = segmentList?.find(
      (segment: { segment_code?: string }) =>
        segment.segment_code === "tab_patient_sample_collection_tab",
    );
    const patientSampleCollectionTabFunctions = segment?.function_list || [];

    return { patientSampleCollectionTabFunctions };
  }, [props?.userPermission]);

  const { equipmentSampleCollectionTabFunctions } = React.useMemo(() => {
    const segmentList = props?.userPermission?.segment_list || [];
    const segment = segmentList?.find(
      (segment: { segment_code?: string }) =>
        segment.segment_code === "tab_equipment_sample_collection_tab",
    );
    const equipmentSampleCollectionTabFunctions = segment?.function_list || [];

    return { equipmentSampleCollectionTabFunctions };
  }, [props?.userPermission]);

  // if (isFormError) {
  //     throw new CustomPageLoadError("SERVER_ERROR", "E0001", "SupplierForm", "Pus_supplier_basic_info_section", null, "System error message", "Custom", "Oh no! Something went wrong.")
  // }
  const segmentColValues:
    | ISampleCollectionTabs
    | undefined = React.useMemo(() => {
      const segmentValues: ISampleCollectionTabs = {};

      if (!isFormError && formData) {
        for (const [key, value] of Object.entries(formData)) {
          if (Array.isArray(value)) {
            for (const f_tabs of value) {
              segmentValues[
                (f_tabs.tab_internal_control_id as unknown) as "tab_patient_sample_collection_dashboard"
              ] = f_tabs;

              for (const c_tabs of Object.entries(f_tabs)) {
                var ccl = new Map();
                if (Array.isArray(c_tabs[1])) {
                  for (const f_ccl of c_tabs[1]) {
                    ccl.set(f_ccl.column_internal_control_id, f_ccl);
                  }
                  if (segmentValues) {
                    segmentValues[
                      (f_tabs?.tab_internal_control_id as unknown) as "tab_patient_sample_collection_dashboard"
                    ]!.columns = Object.fromEntries(ccl);
                  }
                }
              }
            }
          }
        }

        return {
          ...(segmentValues as ISampleCollectionTabs),
          column_form_rule_id: formData?.column_form_rule_id as Number,
          form_name: formData?.form_name as string,
          display_name: formData?.display_name as string,
        } as ISampleCollectionTabs;
      }
    }, [formData]);

  const getbilltype = React.useMemo(() => {
    const fValue =
      segmentColValues?.tab_patient_sample_collection_tab?.columns
        ?.tgl_rejected_requisition_list_type?.column_filter_values;
    const filterOption: [{ value: string; code: string }] =
      fValue && fValue !== "" ? JSON.parse(fValue) : undefined;
    return filterOption;
  }, [
    segmentColValues?.tab_patient_sample_collection_tab?.columns
      ?.tgl_rejected_requisition_list_type?.column_filter_values,
  ]);
  console.log("getbilltype", getbilltype);
  if (isFormLoading === true && isFormError === false) {
    return (
      <Loader1
        msg={isFormLoading === true ? "Loading..." : "Checking.."}
      ></Loader1>
    );
  }
  return (
    <FormProvider {...formMethods}>
      {isFormError ? (
        <Button
          sx={{ alignSelf: "center", my: 1, mx: 1 }}
          startDecorator={<ReplayIcon></ReplayIcon>}
          variant="soft"
          loading={isFormLoading || isFormFetching || isFormRefetching}
          color="warning"
          onClick={() => {
            setSectionProperties((prev) => ({ ...prev, sectionKey: uuidv4() }));
          }}
        >
          Reload
        </Button>
      ) : (
        <Box>
          {/* <Grid sx={{ flexDirection: "row", gap: '12px' }}> */}

          <Stack sx={{ flexDirection: "row", gap: "6px", width: "100%" }}>
            <Stack
              sx={{
                flexDirection: "column",
                gap: { xs: "0px", sm: "12px" },
                flex: 1,
              }}
            >
              <ActionContainer
                renderFilters={null}
                renderMain={
                  <Stack about="actionstack" sx={headerStackFluid1CSS}>
                    <Stack sx={{ width: "100%" }}>
                      <Grid container spacing={0.5}>
                        {/* Tabs Section */}
                        {segmentColValues?.tab_action_container
                          ?.tab_visibility && (
                            <Grid xs={12} sm={2} md={1.5}>
                              <Tabs
                                value={selectedTab}
                                onChange={handleTabChange}
                                sx={{ bgcolor: "transparent" }}
                              >
                                <TabList
                                  disableUnderline
                                  sx={{
                                    p: 0.5,
                                    gap: 0.5,
                                    borderRadius: "xl",
                                    fontSize: "12px",
                                    fontWeight: "bold",
                                    bgcolor: "background.level1",
                                    [`& .${tabClasses.root}[aria-selected="true"]`]: {
                                      boxShadow: "lg",
                                      bgcolor: "primary",
                                    },
                                  }}
                                >
                                  <Tab
                                    disableIndicator
                                    variant={selectedTab === 0 ? "soft" : "plain"}
                                    color={
                                      selectedTab === 0 ? "primary" : "neutral"
                                    }
                                    sx={{
                                      minHeight: "24px",
                                      py: "2px",
                                      px: "8px",
                                      lineHeight: 1.2,
                                    }}
                                  >
                                    {
                                      segmentColValues?.tab_action_container
                                        ?.columns?.lbl_receipt_against
                                        ?.column_display_name_1
                                    }
                                  </Tab>
                                  <Tab
                                    disableIndicator
                                    variant={selectedTab === 1 ? "soft" : "plain"}
                                    color={
                                      selectedTab === 1 ? "primary" : "neutral"
                                    }
                                    sx={{
                                      minHeight: "24px",
                                      py: "2px",
                                      px: "8px",
                                      lineHeight: 1.2,
                                    }}
                                  >
                                    {
                                      segmentColValues?.tab_action_container
                                        ?.columns?.lbl_receipt_against
                                        ?.column_display_name_2
                                    }
                                  </Tab>
                                </TabList>
                              </Tabs>
                            </Grid>
                          )}

                        {/* Department Group */}
                        <Grid xs={6} sm={5} md={2.5} sx={{ mt: 0.8 }}>
                          <SelectRF
                            name="ddl_department_group_id"
                            label={null}
                            startDecorator={
                              // <Typography level="body-sm">Dept. Group | </Typography>
                              <FormLabelAT>Dept. Group | </FormLabelAT>
                            }
                          >
                            {DepartmentGroup?.data?.map(
                              (item: {
                                department_group_id: number;
                                department_group_name: string;
                              }) => (
                                <Option
                                  key={item.department_group_id}
                                  value={item.department_group_id}
                                >
                                  {item.department_group_name}
                                </Option>
                              ),
                            )}
                          </SelectRF>
                        </Grid>

                        {/* Bill Type */}
                        <Grid xs={6} sm={5} md={2} sx={{ mt: 0.8 }}>
                          <SelectRF
                            name="ddl_bill_type"
                            label={null}
                            startDecorator={
                              <FormLabelAT>Bill Type | </FormLabelAT>
                              // <Typography level="body-sm">Bill Type | </Typography>
                            }
                          >
                            <Option value={"ALL"}>ALL</Option>
                            {getbilltype?.map(
                              (item: { value: string; code: string }) => (
                                <Option key={item.code} value={item.code}>
                                  {item.value}
                                </Option>
                              ),
                            )}
                          </SelectRF>
                        </Grid>

                        {/* Date Range Section */}
                        {/* <Grid xs={12} sm={12} md={5} container spacing={0.2} sx={{ alignItems: 'center' }}> */}
                        {/* From Date */}
                        <Grid xs={2.3} sm={1.2} md={0.7} sx={{ mt: 1.2 }}>
                          {" "}
                          <FormLabelAT>From Date: </FormLabelAT>
                        </Grid>
                        <Grid xs={4} sm={4.8} md={2} sx={{ mt: 0.8 }}>
                          <DateTimePickerRF

                            name="dt_from_date"
                            label={null}
                            format="dd/MM/yyyy HH:mm"
                            formControlSx={{
                              "& .MuiInput-root": {
                                width: "100%",
                              },
                            }}
                          />
                        </Grid>
                        <Grid xs={1.7} sm={1.2} md={0.6} sx={{ mt: 1.2 }}>
                          {" "}
                          <FormLabelAT>To Date: </FormLabelAT>
                        </Grid>
                        {/* To Date */}
                        <Grid xs={4} sm={4.8} md={2} sx={{ mt: 0.8 }}>
                          <DateTimePickerRF
                            name="dt_to_date"
                            label={null}
                            format="dd/MM/yyyy HH:mm"
                            formControlSx={{
                              "& .MuiInput-root": {
                                width: "100%",
                              },
                            }}
                          />
                        </Grid>
                        {/* </Grid> */}
                      </Grid>
                    </Stack>
                  </Stack>
                }
              ></ActionContainer>
              <Grid
                key={sectionProperty.sectionKey}
                container
                sx={{ ...containerSpacing2CSS }}
              >
                {selectedTab === 0 && (
                  <>
                    {segmentColValues?.tab_patient_sample_collection_dashboard
                      ?.tab_visibility &&
                      tab_patient_sample_collection_dashboardViewAllowed && (
                        <Grid sm={12} md={12} xs={12}>
                          <Dms_pathology_sample_collection_dashboard_sgm
                            countdata={countdata?.data[0]}
                            tab_pathology_sample_collection_dashboard={
                              segmentColValues?.tab_patient_sample_collection_dashboard
                            }
                          ></Dms_pathology_sample_collection_dashboard_sgm>
                        </Grid>
                      )}
                    {segmentColValues?.tab_patient_sample_collection_tab
                      ?.tab_visibility &&
                      tab_patient_sample_collection_tabViewAllowed && (
                        <Grid sm={12} md={12} xs={12}>
                          <Dms_pathology_sample_collection_tab_sgm
                            Vdata={Vdata}
                            Vfromdata={FormatDateTIME(Vfromdata)?.split(' ')[0]}
                            VTodata={FormatDateTIME(VTodata)?.split(' ')[0]}
                            deparmentGroupId={Number(deparmentGroupId)}
                            Departmentdata={Department?.data}
                            tab_pathology_sample_collection_popup={
                              segmentColValues?.tab_patient_sample_collection_popup
                            }
                            tab_pathology_sample_collection_tab={
                              segmentColValues?.tab_patient_sample_collection_tab
                            }
                            tab_patient_sample_collection_popupViewAllowed={
                              tab_patient_sample_collection_popupViewAllowed
                            }
                            tabitemAddAllow={tabitemAddAllow}
                            patientSampleCollectionTabFunctions={
                              patientSampleCollectionTabFunctions
                            }
                            refetchcountData={refetchcountData}
                          ></Dms_pathology_sample_collection_tab_sgm>
                        </Grid>
                      )}
                  </>
                )}
                {selectedTab === 1 && (
                  <>
                    {segmentColValues?.tab_equipment_sample_collection_dashboard
                      ?.tab_visibility &&
                      tab_equipment_sample_collection_dashboardViewAllowed && (
                        <Grid sm={12} md={12} xs={12}>
                          <Dms_equipment_sample_collection_dashboard_sgm
                            countdata={countdata?.data[0]}
                            tab_equipment_sample_collection_dashboard={
                              segmentColValues?.tab_equipment_sample_collection_dashboard
                            }
                          ></Dms_equipment_sample_collection_dashboard_sgm>
                        </Grid>
                      )}
                    {segmentColValues?.tab_equipment_sample_collection_tab
                      ?.tab_visibility &&
                      tab_equipment_sample_collection_tabViewAllowed && (
                        <Grid sm={12} md={12} xs={12}>
                          <Dms_equipment_sample_collection_tab_sgm
                            Vdata={Vdata}
                            Vfromdata={Vfromdata}
                            VTodata={VTodata}
                            Departmentdata={Department?.data}
                            tab_pathology_sample_collection_popup={
                              segmentColValues?.tab_patient_sample_collection_popup
                            }
                            tab_equipment_sample_collection_tab={
                              segmentColValues?.tab_equipment_sample_collection_tab
                            }
                            selectedTab={selectedTab}
                            deparmentGroupId={Number(deparmentGroupId)}
                            tabitemAddAllow={tabitemAddAllow}
                            tab_patient_sample_collection_popupViewAllowed={
                              tab_patient_sample_collection_popupViewAllowed
                            }
                            equipmentSampleCollectionTabFunctions={
                              equipmentSampleCollectionTabFunctions
                            }
                          ></Dms_equipment_sample_collection_tab_sgm>
                        </Grid>
                      )}
                  </>
                )}
              </Grid>
            </Stack>
          </Stack>
        </Box>
      )}
    </FormProvider>
  );
};

export default React.memo(Dms_sample_collection_sec);

Dms_sample_collection_sec.displayName = "Dms_sample_collection_sec";
