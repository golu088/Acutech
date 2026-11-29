"use client";
import * as React from "react";
import {
  containerSpacing1CSS,
  headerBoxFluid1CSS,
  headerStackFluid1CSS,
} from "@acutech_appearance/customStyle";
import ActionContainer from "@acutech_CONTAINTER/ActionContainer";
import ButtonContainer from "@acutech_CONTAINTER/ButtonContainer";
import NavigatorContainer, {
  AppNavSample,
} from "@acutech_CONTAINTER/NavigatorContainer";
import { Box, Button, Grid, IconButton, Stack } from "@mui/joy";
import { ErrorBoundary } from "react-error-boundary";
import ReplayIcon from "@mui/icons-material/Replay";
import Ems_provider_detail_seg from "./ems_provider_detail_seg";
import Ems_provider_services_seg from "./ems_provider_services_seg";
import { IProviderFeeTabs } from "./Iems_provider_fee_setup_sec";
import { CustomPageLoadError } from "@acutech_utils/uErrors/CustomPageLoadError";
import { useQuery } from "@tanstack/react-query";
import { GetUserFormRuleEP } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/SYM_FormsRulesWEB";
import { v4 as uuidv4 } from "uuid";
import Loader1 from "../../../../_Layouts/Loader1";
import { AllCommunityModule, ModuleRegistry } from "ag-grid-community";
import { IPermissionData } from "@acutech_WEP_GLOBAL/SYM/sym_user_permissionsWEB/Isym_user_permissionsWEB";
import Ems_provider_fee_setup_nav_seg from "./ems_provider_fee_setup_nav_seg";
import PatientSearchRF from "@acutech_lib/PatientSearchRF";
import { ApiBaseAddress } from "../../../../../_app_config/acutech_system_config";
import { vGlobalAPIPath } from "@acutech_WEP/Base/baseEndPoints";
import { FormProvider, useForm } from "react-hook-form";
import SearchIcon from "@mui/icons-material/Search";
import ClearAllIcon from "@mui/icons-material/ClearAll";
ModuleRegistry.registerModules([AllCommunityModule]);
interface IProps {
  userPermission: IPermissionData | undefined;
}
type ILoadings = {
  isNewLoading: boolean;
  isSavingLoading: boolean;
  sectionKey: string;
};
interface IDefaultValue {
  atc_search_result: "";
}
const Ems_provider_fee_setup_sec = (props: IProps) => {
  const [sectionProperty, setSectionProperties] = React.useState<ILoadings>({
    isNewLoading: false,
    isSavingLoading: false,
    sectionKey: uuidv4(),
  });
  const defaultValue: IDefaultValue = {
    atc_search_result: "",
  };
  const formMethods = useForm({
    mode: "onBlur",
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
  const NavRef = React.useRef(null);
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
      let formName = "ems_provider_fee_setup";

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
      "ProviderFeeSetupDataQuery",
      "ems_provider_fee_setup_sec",
      null,
      "System error message",
      "Custom",
      "Oh no! Something went wrong.",
    );
  }

  console.log("formData===", formData);

  const segmentColValues: IProviderFeeTabs | undefined = React.useMemo(() => {
    const segmentValues: IProviderFeeTabs = {
      tab_provider_fee_setup: undefined,
    };
    if (!isFormError && formData) {
      for (const [key, value] of Object.entries(formData)) {
        if (Array.isArray(value)) {
          for (const f_tabs of value) {
            segmentValues[
              f_tabs.tab_internal_control_id as unknown as "tab_provider_fee_setup"
            ] = f_tabs;

            for (const c_tabs of Object.entries(f_tabs)) {
              var ccl = new Map();
              if (Array.isArray(c_tabs[1])) {
                for (const f_ccl of c_tabs[1]) {
                  ccl.set(f_ccl.column_internal_control_id, f_ccl);
                }
                segmentValues[
                  f_tabs.tab_internal_control_id as unknown as "tab_provider_fee_setup"
                ]!.columns = Object.fromEntries(ccl);
              }
            }
          }
        }
      }

      return {
        ...(segmentValues as IProviderFeeTabs),
        ...(segmentValues as IProviderFeeTabs),
        column_form_rule_id: formData?.column_form_rule_id,
        form_name: formData?.form_name,
        display_name: formData?.display_name,
      } as IProviderFeeTabs;
    }
  }, [formData]);

  console.log("segmentColValues", segmentColValues);
  const pdRef = React.useRef<null>(null);
  const psRef = React.useRef<null>(null);

  const getPermission = React.useMemo(() => {
    return {
      add_allowed: props?.userPermission?.add_allowed ?? false,
      update_allowed: props?.userPermission?.update_allowed ?? false,
      delete_allowed: props?.userPermission?.delete_allowed ?? false,
      print_allowed_allowed: props?.userPermission?.print_allowed ?? false,
    };
  }, [props?.userPermission]);

  if (isFormLoading === true && isFormError === false) {
    return (
      <Loader1
        msg={isFormLoading === true ? "Loading..." : "Checking.."}
      ></Loader1>
    );
  }

  return (
    <FormProvider {...formMethods}>
      {" "}
      <React.Fragment>
        {isFormError ? (
          <Button
            sx={{ alignSelf: "center", my: 1, mx: 1 }}
            startDecorator={<ReplayIcon></ReplayIcon>}
            variant="soft"
            loading={isFormLoading || isFormFetching || isFormRefetching}
            color="warning"
            onClick={() => {
              setSectionProperties((prev) => ({
                ...prev,
                sectionKey: uuidv4(),
              }));
            }}
          >
            Reload
          </Button>
        ) : (
          <Stack sx={{ flexDirection: "row", gap: "12px" }}>
            <ErrorBoundary fallback={<div>Something went wrong...!</div>}>
              <Stack sx={{ flexDirection: "column", gap: "12px" }}>
                <ActionContainer
                  renderFilters={undefined}
                  renderMain={undefined}
                >
                  <Stack about="actionstack" sx={headerStackFluid1CSS}>
                    <Stack gap={2} direction={"row"}>
                      <Box about="fluidbox" sx={headerBoxFluid1CSS}>
                        <Grid container sx={containerSpacing1CSS}>
                          <Grid xs={12} sm={6} md={9}>
                            <PatientSearchRF
                              name="atc_search_result"
                              apiFn={() => {
                                return `${ApiBaseAddress}${vGlobalAPIPath}/v1/FDS/fds_patients/GetPatientQuickSearch?org_id=5&installation_id=1&reference_number=${"REGISTRATION"}`;
                              }}
                              label={""}
                              Flag={"REGISTRATION"}
                              suggestionData={true}
                              startdisabled={true}
                              show_all_option={false}
                              onChange={() => {
                                // clearAll(true, "SEARCH_RF_ON_CHANGE");
                              }}
                            ></PatientSearchRF>
                          </Grid>
                          <Grid xs={12} sm={6} md={3}>
                            <Stack
                              sx={{
                                flexDirection: "row",
                                justifyContent: "space-between",
                                alignContent: "flex-end",
                                alignItems: "flex-end",
                                columnGap: 1,
                              }}
                            >
                              <Button
                                variant="soft"
                                color="warning"
                                sx={{ flexGrow: 1 }}
                                startDecorator={<SearchIcon />}
                                title={"Search"}
                              >
                                {"search"}
                              </Button>

                              <IconButton
                                variant="soft"
                                color="danger"
                                title={"Clear"}
                              >
                                <ClearAllIcon />
                              </IconButton>
                            </Stack>
                          </Grid>
                        </Grid>
                      </Box>
                    </Stack>
                    <ButtonContainer
                      P_ButtonSet={{
                        isNewVisible: true,
                        isNewLoading: sectionProperty.isNewLoading,
                      }}
                    ></ButtonContainer>
                  </Stack>
                </ActionContainer>
                <Grid container sx={{ ...containerSpacing1CSS }}>
                  {segmentColValues?.tab_provider_detail?.tab_visibility && (
                    <Grid
                      xs={12}
                      sx={{
                        order:
                          segmentColValues?.tab_provider_detail.tab_sequence_no,
                      }}
                    >
                      <Ems_provider_detail_seg
                        ref={pdRef}
                        tab_provider_detail={
                          segmentColValues?.tab_provider_detail
                        }
                      ></Ems_provider_detail_seg>
                    </Grid>
                  )}
                  {segmentColValues?.tab_services?.tab_visibility && (
                    <Grid
                      xs={12}
                      sx={{
                        order: segmentColValues?.tab_services?.tab_sequence_no,
                      }}
                    >
                      <Ems_provider_services_seg
                        ref={psRef}
                        tab_services={segmentColValues?.tab_services}
                        tab_clinical_services={
                          segmentColValues?.tab_clinical_services
                        }
                        tab_ipd_fee_setups={
                          segmentColValues?.tab_ipd_fee_setups
                        }
                        tab_opd_fee_setups={
                          segmentColValues?.tab_opd_fee_setups
                        }
                        tab_healthcare_services={
                          segmentColValues?.tab_healthcare_services
                        }
                        tab_healthcare_service_table={
                          segmentColValues?.tab_healthcare_service_table
                        }
                      />
                    </Grid>
                  )}
                </Grid>
              </Stack>
            </ErrorBoundary>

            <NavigatorContainer>
              <ErrorBoundary fallback={<div>Something went wrong...!</div>}>
                <Ems_provider_fee_setup_nav_seg
                  ref={NavRef}
                ></Ems_provider_fee_setup_nav_seg>
              </ErrorBoundary>
            </NavigatorContainer>
          </Stack>
        )}
      </React.Fragment>
    </FormProvider>
  );
};
export default React.memo(Ems_provider_fee_setup_sec);
Ems_provider_fee_setup_sec.displayName = "Ems_provider_fee_setup_sec";
