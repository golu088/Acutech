"use client";
import {
  containerSpacing1CSS,
  containerSpacing2CSS,
  headerStackFluid1CSS,
} from "@acutech_appearance/customStyle";
import ActionContainer from "@acutech_CONTAINTER/ActionContainer";
import ButtonContainer, {
  buttonCodes,
} from "@acutech_CONTAINTER/ButtonContainer";
import NavigatorContainer from "@acutech_CONTAINTER/NavigatorContainer";
import { ErrorBoundary } from "react-error-boundary";
import { Button, Grid, IconButton, Option, Stack } from "@mui/joy";
import * as React from "react";
import Bms_patient_details_seg from "./bms_patient_details_seg";
import Bms_item_details_seg from "./bms_item_details_seg";
import { FormProvider, useForm } from "react-hook-form";
import ReplayIcon from "@mui/icons-material/Replay";
import Loader1 from "../../../../_Layouts/Loader1";
import SelectRF from "@acutech_lib/SelectRF";
import InputRF from "@acutech_lib/InputRF";
import SearchIcon from "@mui/icons-material/Search";
import ClearAllIcon from "@mui/icons-material/ClearAll";
import Bms_billing_elect_items_nav_seg from "./bms_billing_elect_items_nav_seg";
import { useQuery } from "@tanstack/react-query";
import { GetUserFormRuleEP } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/SYM_FormsRulesWEB";
import { IElectItemsTabs } from "./IBms_bill_elect_item_sec";
import { CustomPageLoadError } from "@acutech_utils/uErrors/CustomPageLoadError";
import { GetDiagnosticCenterBillDetailEP } from "@acutech_WEP_FORMS/BMS/bms_billing_linesWEB/bms_billing_linesWEB";
import { v4 as uuidv4 } from "uuid";
import { GetDepartmentsEP } from "@acutech_WEP_GLOBAL/SYM/sym_departmentsWEB/sym_departmentsWEB";
import { IDepartment } from "@acutech_WEP_GLOBAL/SYM/sym_departmentsWEB/Isym_departmentsWEB";
import { GetQuickCodesEP } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/sym_quick_codesWEB";
import { GetUserPermissionEP } from "@acutech_WEP_GLOBAL/SYM/sym_user_permissionsWEB/sym_user_permissionsWEB";
import { IPermissionData } from "@acutech_WEP_GLOBAL/SYM/sym_user_permissionsWEB/Isym_user_permissionsWEB";
interface IProps {
  billing_header_id: number;
  bill_type?: string;
  temp_nill_no?: string;
  userPermission: IPermissionData | undefined;
}
interface IActionFields {
  tgl_btn_house_type: string;
  ddl_department: number[];
  txt_search_by_item_name: string;
}
const initValues: IActionFields = {
  tgl_btn_house_type: "",
  ddl_department: [0],
  txt_search_by_item_name: "",
};
const Bms_billing_elect_item_sec = (props: IProps) => {
  const [sectionProperty, setSectionProperties] = React.useState({
    isNewLoading: false,
    isSavingLoading: false,
    isNavigator: false,
    sectionKey: uuidv4(),
  });
  const [checkSelected, setCheckSelected] = React.useState<boolean>(false);
  const [BillingHeaderId, setBillingHeaderId] = React.useState(
    props?.billing_header_id ?? 0,
  );
  const [urlId, setUrlId] = React.useState({
    temp_bill_no: "",
    bill_type: "",
  });
  const [Navtabvalue, setNavtabvalue] = React.useState<string>("");
  const [NavData, setNavData] = React.useState(null);
  const formMethods = useForm({
    mode: "onBlur",
    defaultValues: initValues,
  });
  const {
    getValues,
    reset,
    handleSubmit,
    watch,
    setValue,
    control,
    register,

    formState: { isValid: fromIsValid },
  } = formMethods;

  const { data: departmentList } = useQuery({
    queryKey: ["GetDepartmentsEP"],
    queryFn: async () => {
      return await GetDepartmentsEP(0, 1, true, 5, 1, "");
    },
  });
  const { data: HouseType } = useQuery({
    queryKey: ["SYM_REFFERAL_TO_TYPES"],
    refetchOnWindowFocus: false,
    queryFn: async () =>
      await GetQuickCodesEP("SYM_REFFERAL_TO_TYPES", true, 5, 1),
  });
  const NavtabValue = React.useCallback((tabValue: string) => {
    setNavtabvalue(tabValue);
  }, []);

  const selectednavData = React.useCallback((navData: any) => {
    setNavData(navData);
  }, []);
  // console.log("Navtabvalue", NavData)
  const {
    isLoading: isDiagnosticDataLoading,
    error: error,
    data: DiagnosticDetails,
    isFetching: isDiagnosticFetching,
    isError: isDiagnosticError,
    refetch: Diagnosticdataref,
  } = useQuery({
    queryKey: ["DiagnosticDetailkey", BillingHeaderId],
    enabled: Number(BillingHeaderId) > 0,
    refetchOnWindowFocus: false,
    queryFn: async () => {
      const vValue = getValues();
      return await GetDiagnosticCenterBillDetailEP(
        Number(BillingHeaderId),
        urlId?.temp_bill_no ?? "",
        vValue.ddl_department?.join(","),
        "",
        "",
        "",
        vValue.txt_search_by_item_name,
        "",
        "",
        true,
        5,
        1,
      );
    },
  });
  // const {
  //   isLoading: isUserpremissionLoading,
  //   error: Userpremissionerror,
  //   data: UserPremissionDetails,
  //   isFetching: isUserPremissionFetching,
  //   isError: isUserPremissionError,
  //   refetch: Userpremissionref,
  // } = useQuery({
  //   queryKey: ["UserPremissionDetailkey"],
  //   // enabled: Number(patientId) > 0,
  //   refetchOnWindowFocus: false,
  //   queryFn: async () => {
  //     return await GetUserPermissionEP(
  //       "BMS/bms_billing_elect_type",
  //       true,
  //       5,
  //       1,
  //       "",
  //     );
  //   },
  // });
  // console.log("UserPremissionDetails", UserPremissionDetails?.data);
  const {
    tabDiagnosticViewAllowed,
    tabPatientViewAllowed,
    tabItemViewAllowed,
    tabIdentifiedViewAllowed,
    tabUnidentifiedViewAllowed,
    tabUpadteViewAllowed,
  } = React.useMemo(() => {
    const segmentList = props?.userPermission?.segment_list || [];

    const getViewAllowed = (code: string) =>
      segmentList?.find(
        (segment: { segment_code?: string }) => segment.segment_code === code,
      )?.segment_view_allowed ?? false;

    return {
      tabDiagnosticViewAllowed: getViewAllowed("tab_billing_elect_items"),
      tabPatientViewAllowed: getViewAllowed("tab_patient_details"),
      tabItemViewAllowed: getViewAllowed("tab_bill_details"),
      tabIdentifiedViewAllowed: getViewAllowed("tab_identified_lab"),
      tabUnidentifiedViewAllowed: getViewAllowed("tab_unidentified_lab"),
      tabUpadteViewAllowed: getViewAllowed("tab_update_single_item"),
    };
  }, [props?.userPermission]);
  // const { ItemTabFunctions } = React.useMemo(() => {
  //   const segmentList = UserPremissionDetails?.data?.segment_list || [];
  //   const segment = segmentList?.find(
  //     (segment: { segment_code: string }) =>
  //       segment.segment_code === 'tab_bill_details'
  //   );
  //   const ItemTabFunctions = segment?.function_list || [];

  //   return { ItemTabFunctions };
  // }, [UserPremissionDetails]);

  // const { IdentifiedLabTabFunctions } = React.useMemo(() => {
  //   const segmentList = UserPremissionDetails?.data?.segment_list || [];
  //   const segment = segmentList?.find(
  //     (segment: { segment_code: string }) =>
  //       segment.segment_code === 'tab_identified_lab'
  //   );
  //   const IdentifiedLabTabFunctions = segment?.function_list || [];

  //   return { IdentifiedLabTabFunctions };
  // }, [UserPremissionDetails]);
  // const { UnIdentifiedLabTabFunctions } = React.useMemo(() => {
  //   const segmentList = UserPremissionDetails?.data?.segment_list || [];
  //   const segment = segmentList?.find(
  //     (segment: { segment_code: string }) =>
  //       segment.segment_code === 'tab_unidentified_lab'
  //   );
  //   const UnIdentifiedLabTabFunctions = segment?.function_list || [];

  //   return { UnIdentifiedLabTabFunctions };
  // }, [UserPremissionDetails]);
  // const { UpdateLabTabFunctions } = React.useMemo(() => {
  //   const segmentList = UserPremissionDetails?.data?.segment_list || [];
  //   const segment = segmentList?.find(
  //     (segment: { segment_code: string }) =>
  //       segment.segment_code === 'tab_update_single_item'
  //   );
  //   const UpdateLabTabFunctions = segment?.function_list || [];

  //   return { UpdateLabTabFunctions };
  // }, [UserPremissionDetails]);

  const handleOnSearch = async () => {
    await Diagnosticdataref();
  };
  const handleOnClear = async () => {
    reset({ ...initValues });
    await Diagnosticdataref();
  };
  React.useEffect(() => {
    const myEffectFun2 = async () => {
      if (Number(props?.billing_header_id) > 0 && props?.bill_type) {
        setBillingHeaderId(props?.billing_header_id ?? 0);
        setUrlId({
          temp_bill_no: props?.temp_nill_no ?? "",
          bill_type: props?.bill_type,
        });
        await Diagnosticdataref();
      }
    };
    myEffectFun2();
  }, [props?.billing_header_id]);
  React.useEffect(() => {
    if (DiagnosticDetails?.data !== null && DiagnosticDetails?.data) {
      setCheckSelected(false);

      setSectionProperties((prev) => ({
        ...prev,
        isloading: false,
      }));
    }
  }, [DiagnosticDetails?.data]);

  const {
    isFetching: isFormFetching,
    isRefetching: isFormRefetching,
    isLoading: isFormLoading,
    error: formError,
    data: formData,
    isError: isFormError,
    refetch,
  } = useQuery({
    queryKey: ["provider_fee_setup"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      let formName = "bms_billing_elect_items";

      const res = await GetUserFormRuleEP(formName);

      if (res.data[0]) {
        return res.data[0];
      }
      return {};
    },
  });

  if (isFormError) {
    throw new CustomPageLoadError(
      "SERVER_ERROR",
      "E0001",
      "DiagnosticCenterSelectionDataQuery",
      "bms_billing_elect_items_sec",
      null,
      "System error message",
      "Custom",
      "Oh no! Something went wrong.",
    );
  }
  const segmentColValues: IElectItemsTabs | undefined = React.useMemo(() => {
    const segmentValues: IElectItemsTabs = {
      tab_billing_elect_items: undefined,
    };
    if (!isFormError && formData) {
      for (const [key, value] of Object.entries(formData)) {
        if (Array.isArray(value)) {
          for (const f_tabs of value) {
            segmentValues[
              (f_tabs.tab_internal_control_id as unknown) as "tab_billing_elect_items"
            ] = f_tabs;

            for (const c_tabs of Object.entries(f_tabs)) {
              var ccl = new Map();
              if (Array.isArray(c_tabs[1])) {
                for (const f_ccl of c_tabs[1]) {
                  ccl.set(f_ccl.column_internal_control_id, f_ccl);
                }
                segmentValues[
                  (f_tabs.tab_internal_control_id as unknown) as "tab_billing_elect_items"
                ]!.columns = Object.fromEntries(ccl);
              }
            }
          }
        }
      }

      return {
        ...(segmentValues as IElectItemsTabs),
        ...(segmentValues as IElectItemsTabs),
        column_form_rule_id: formData?.column_form_rule_id,
        form_name: formData?.form_name,
        display_name: formData?.display_name,
      } as IElectItemsTabs;
    }
  }, [formData]);
  // console.log("formData===", segmentColValues);
  if (isFormLoading === true && isFormError === false) {
    return (
      <Loader1
        msg={isFormLoading === true ? "Loading..." : "Checking.."}
      ></Loader1>
    );
  }
  const handleOnSubheaderButtonClick = (flag: buttonCodes, value: string) => {
    if (flag === "NEW") {
      Diagnosticdataref();
      setSectionProperties((prev) => ({
        ...prev,
        sectionKey: uuidv4(),
      }));
    }
  };
  return (
    <FormProvider {...formMethods}>
      <React.Fragment>
        {isFormError ? (
          <Button
            sx={{ alignSelf: "center", my: 1, mx: 1 }}
            startDecorator={<ReplayIcon></ReplayIcon>}
            variant="soft"
            loading={isFormLoading || isFormFetching || isFormRefetching}
            color="warning"
            // onClick={() => {
            //   setSectionProperties((prev) => ({
            //     ...prev,
            //     sectionKey: uuidv4(),
            //   }));
            // }}
          >
            Reload
          </Button>
        ) : (
          <Stack sx={{ flexDirection: "row", gap: "12px" }}>
            <ErrorBoundary fallback={<div>Something went wrong...!</div>}>
              <Stack sx={{ flexDirection: "column", gap: "12px", flex: 1 }}>
                <ActionContainer
                  renderFilters={undefined}
                  renderMain={undefined}
                >
                  <Stack about="actionstack" sx={headerStackFluid1CSS}>
                    <Grid container sx={containerSpacing2CSS}>
                      {segmentColValues?.tab_billing_elect_items?.columns
                        ?.tgl_house_type.column_visibility && (
                        <Grid
                          xs={12}
                          sm={12}
                          md={3}
                          sx={{
                            order:
                              segmentColValues?.tab_billing_elect_items?.columns
                                ?.tgl_house_type.column_sequence_no,
                          }}
                        >
                          <SelectRF
                            name="tgl_house_type"
                            label={
                              segmentColValues?.tab_billing_elect_items?.columns
                                ?.tgl_house_type.column_display_name_1
                            }
                          >
                            {HouseType?.data?.map(
                              (
                                data: { code: string; value: string },
                                index: number,
                              ) => (
                                <Option value={data?.code} key={index}>
                                  {data?.value}
                                </Option>
                              ),
                            )}
                          </SelectRF>
                        </Grid>
                      )}
                      {segmentColValues?.tab_billing_elect_items?.columns
                        ?.ddl_department.column_visibility && (
                        <Grid
                          xs={12}
                          sm={12}
                          md={3}
                          sx={{
                            order:
                              segmentColValues?.tab_billing_elect_items?.columns
                                ?.ddl_department.column_sequence_no,
                          }}
                        >
                          <SelectRF
                            name="ddl_department"
                            label={
                              segmentColValues?.tab_billing_elect_items?.columns
                                ?.ddl_department.column_display_name_1
                            }
                            title={
                              segmentColValues?.tab_billing_elect_items?.columns
                                ?.ddl_department.column_tool_tip
                            }
                            placeholder={
                              segmentColValues?.tab_billing_elect_items?.columns
                                ?.ddl_department.column_place_holder
                            }
                            multiple
                          >
                            <Option value={0}>-All-</Option>
                            {departmentList?.data &&
                              departmentList?.data?.map((dep: IDepartment) => (
                                <Option
                                  key={dep.department_id}
                                  value={dep.department_id}
                                >
                                  {dep.department_name}
                                </Option>
                              ))}
                          </SelectRF>
                          {/* <SelectRF
                              name="ddl_department"
                              label={
                                segmentColValues?.tab_billing_elect_items?.columns
                                  ?.ddl_department.column_display_name_1
                              }
                              title={
                                segmentColValues?.tab_billing_elect_items?.columns
                                  ?.ddl_department.column_tool_tip
                              }
                              placeholder={
                                segmentColValues?.tab_billing_elect_items?.columns
                                  ?.ddl_department.column_place_holder
                              }
                              multiple
                              renderValue={(selected: [{ label: string }]) => (
                                <Box sx={{ display: "flex", gap: "0.25rem" }}>
                                  {selected.map(
                                    (
                                      selectedOption: {
                                        label: string;
                                      },
                                      index: number
                                    ) => (
                                      <Chip
                                        variant="soft"
                                        color="primary"
                                        size="sm"
                                        key={index}
                                      >
                                        {selectedOption.label}
                                      </Chip>
                                    )
                                  )}
                                </Box>
                              )}
                            >
                              {departmentData?.map((dept, index) => (
                                <Box key={index}>
                                  {index !== 0 ? (
                                    <ListDivider
                                      role="none"
                                      inset="startContent"
                                    />
                                  ) : null}
                                  <Option
                                    value={dept.department_name}
                                    label={dept.department_name}
                                  >
                                    <ListItemDecorator>
                                      <Avatar
                                        sx={{
                                          background: "teal",

                                          // mt: "2px",
                                          fontSize: "0.9rem",
                                          color: "white",
                                        }}
                                        size="sm"
                                      >
                                        {dept.department_name
                                          ? dept.department_name?.charAt(0)
                                          : ""}
                                      </Avatar>
                                    </ListItemDecorator>
                                    <Stack
                                      display="flex"
                                      pl={0.5}
                                      alignItems="flex-start"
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
                                        {dept.department_name}
                                      </Typography>

                                      <Box lineHeight={0.5}>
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
                                          {dept.department_id}
                                        </Typography>
                                      </Box>
                                    </Stack>
                                  </Option>
                                </Box>
                              ))}
                            </SelectRF> */}
                        </Grid>
                      )}
                      {segmentColValues?.tab_billing_elect_items?.columns
                        ?.txt_search_key.column_visibility && (
                        <Grid
                          xs={12}
                          sm={12}
                          md={3}
                          sx={{
                            order:
                              segmentColValues?.tab_billing_elect_items?.columns
                                ?.txt_search_key.column_sequence_no,
                          }}
                        >
                          <InputRF
                            name={"txt_search_by_item_name"}
                            label={
                              segmentColValues?.tab_billing_elect_items?.columns
                                ?.txt_search_key.column_display_name_1
                            }
                            placeholder={
                              segmentColValues?.tab_billing_elect_items?.columns
                                ?.txt_search_key.column_place_holder ?? ""
                            }
                            title={
                              segmentColValues?.tab_billing_elect_items?.columns
                                ?.txt_search_key.column_tool_tip ?? ""
                            }
                          ></InputRF>
                        </Grid>
                      )}
                      {segmentColValues?.tab_billing_elect_items?.columns
                        ?.btn_search.column_visibility && (
                        <Grid
                          xs={12}
                          sm={12}
                          md={3}
                          sx={{
                            order:
                              segmentColValues?.tab_billing_elect_items?.columns
                                ?.btn_search.column_sequence_no,
                          }}
                        >
                          <Stack
                            marginTop={2}
                            spacing={0.2}
                            direction="row"
                            height={"28px"}
                            justifyContent={"flex-end"}
                          >
                            {segmentColValues?.tab_billing_elect_items?.columns
                              ?.btn_search.column_visibility && (
                              <Button
                                sx={{ padding: "5px 10px" }}
                                size="sm"
                                title={
                                  segmentColValues?.tab_billing_elect_items
                                    ?.columns?.btn_search.column_tool_tip ?? ""
                                }
                                loading={
                                  isDiagnosticDataLoading ||
                                  isDiagnosticFetching
                                }
                                variant="soft"
                                color="warning"
                                startDecorator={<SearchIcon />}
                                onClick={handleOnSearch}
                              >
                                {
                                  segmentColValues?.tab_billing_elect_items
                                    ?.columns?.btn_search.column_display_name_1
                                }
                              </Button>
                            )}
                            {segmentColValues?.tab_billing_elect_items?.columns
                              ?.btn_clear.column_visibility && (
                              <IconButton
                                sx={{ padding: "5px 10px" }}
                                variant="soft"
                                color="danger"
                                title={
                                  segmentColValues?.tab_billing_elect_items
                                    ?.columns?.btn_clear.column_tool_tip ?? ""
                                }
                                onClick={handleOnClear}
                                size="sm"
                              >
                                <ClearAllIcon></ClearAllIcon>
                              </IconButton>
                            )}
                          </Stack>
                        </Grid>
                      )}
                    </Grid>
                    <ButtonContainer
                      P_ButtonSet={{
                        isNewLoading:
                          isDiagnosticDataLoading || isDiagnosticFetching,
                        isNewVisible: true,
                      }}
                      handleOnSubheaderButtonClick={
                        handleOnSubheaderButtonClick
                      }
                    ></ButtonContainer>
                  </Stack>
                </ActionContainer>
                <Grid container sx={{ ...containerSpacing1CSS }}>
                  {segmentColValues?.tab_patient_details?.tab_visibility &&
                    tabPatientViewAllowed && (
                      <Grid
                        xs={12}
                        sx={{
                          order:
                            segmentColValues?.tab_patient_details
                              ?.tab_sequence_no,
                        }}
                      >
                        <Bms_patient_details_seg
                          tab_patient_details={
                            segmentColValues?.tab_patient_details
                          }
                          // Navtabvalue={Navtabvalue}
                          urlId={urlId}
                          NavData={NavData}
                          BillingHeaderId={Number(BillingHeaderId)}
                        />
                      </Grid>
                    )}
                  {/* {segmentColValues?.tab_bill_details?.tab_visibility && (
                    <Grid
                      xs={12}
                      sx={{
                        order:
                          segmentColValues?.tab_bill_details?.tab_sequence_no,
                      }}
                    >
                      <Bms_bill_details_seg
                        tab_bill_details={segmentColValues?.tab_bill_details}
                      />
                    </Grid>
                  )} */}
                  {segmentColValues?.tab_item_details?.tab_visibility &&
                    tabItemViewAllowed && (
                      <Grid
                        xs={12}
                        sx={{
                          order:
                            segmentColValues?.tab_item_details?.tab_sequence_no,
                        }}
                      >
                        <Bms_item_details_seg
                          key={sectionProperty?.sectionKey}
                          tab_item_details={segmentColValues?.tab_item_details}
                          tab_identified_lab={
                            segmentColValues?.tab_identified_lab
                          }
                          tab_unidentified_lab={
                            segmentColValues?.tab_unidentified_lab
                          }
                          tab_update_single_item={
                            segmentColValues?.tab_update_single_item
                          }
                          DiagnosticDetails={DiagnosticDetails?.data}
                          Navtabvalue={Navtabvalue}
                          BillingHeaderId={Number(BillingHeaderId)}
                          handleOnSearch={handleOnSearch}
                          segment_permission={props?.userPermission}
                          NavData={NavData}
                          urlId={urlId}
                          // ItemTabFunctions={ItemTabFunctions}
                          // IdentifiedLabTabFunctions={IdentifiedLabTabFunctions}
                          // UnIdentifiedLabTabFunctions={UnIdentifiedLabTabFunctions}
                          // UpdateLabTabFunctions={UpdateLabTabFunctions}
                        />
                      </Grid>
                    )}
                </Grid>
              </Stack>
            </ErrorBoundary>
            <NavigatorContainer>
              <ErrorBoundary fallback={<div>Something went wrong...!</div>}>
                <Bms_billing_elect_items_nav_seg
                  NavtabValue={NavtabValue}
                  sectionProperty={sectionProperty.isNavigator}
                  checkSelected={checkSelected}
                  BillingHeaderId={Number(BillingHeaderId)}
                  urlId={urlId}
                  selectednavData={selectednavData}
                />
              </ErrorBoundary>
            </NavigatorContainer>
          </Stack>
        )}
      </React.Fragment>
    </FormProvider>
  );
};
export default React.memo(Bms_billing_elect_item_sec);
Bms_billing_elect_item_sec.displayName = "Bms_billing_elect_item_sec";
