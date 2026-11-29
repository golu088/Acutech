"use client";
import {
  containerSpacing1CSS,
  headerBoxFluid1CSS,
  headerStackFluid1CSS,
} from "@acutech_appearance/customStyle";
import ActionContainer from "@acutech_CONTAINTER/ActionContainer";
import ButtonContainer from "@acutech_CONTAINTER/ButtonContainer";
import AutoCompleteRF from "@acutech_lib/AutoCompleteRF";
import SelectRF from "@acutech_lib/SelectRF";
import { SxProps } from "@mui/joy/styles/types";
import {
  Box,
  Button,
  Grid,
  Stack,
  Option,
  AutocompleteOption,
  ListItemDecorator,
  Avatar,
  ListItemContent,
  Typography,
  Tabs,
  TabList,
  tabClasses,
  Tab,
  TabPanel,
} from "@mui/joy";
import * as React from "react";
import { FormProvider, useForm } from "react-hook-form";
import Ems_provi_or_loc_template_sgm_one from "./ems_provi_or_loc_template_sgm_one";
import Ems_servi_provi_appo_slot_setup_sgm from "./ems_servi_provi_appo_slot_setup_sgm";
import NavigatorContainer from "@acutech_CONTAINTER/NavigatorContainer";
import Ems_provi_online_and_counter_tab_sgm from "./ems_provi_online_and_counter_tab_sgm";
import { useQuery } from "@tanstack/react-query";
import { GetUserFormRuleEP } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/SYM_FormsRulesWEB";
import { IServiceProviderFormTab } from "./Iems_service_provider_appointment_setup_sec";
import Loader1 from "../../../../_Layouts/Loader1";
import { v4 as uuidv4 } from "uuid";
import ReplayIcon from "@mui/icons-material/Replay";
import SearchIcon from "@mui/icons-material/Search";
import Ems_service_provider_navigator_sgm from "./ems_service_provider_navigator_sgm";
import { ErrorBoundary } from "react-error-boundary";
import { CustomPageLoadError } from "@acutech_utils/uErrors/CustomPageLoadError";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";
import { IPermissionData } from "@acutech_WEP_GLOBAL/SYM/sym_user_permissionsWEB/Isym_user_permissionsWEB";

const providertype = [
  { id: "1", value: "Doctor", label: "Doctor" },
  { id: "2", value: "Physicians", label: "Physicians" },
  { id: "3", value: "Psychiatrists", label: "Psychiatrists" },
  { id: "4", value: "Dermatologist", label: "Dermatologist" },
];
const location = [
  { id: "1", value: "Delhi", label: "Delhi" },
  { id: "2", value: "Noida", label: "Noida" },
  { id: "3", value: "Haryana", label: "Haryana" },
  { id: "4", value: "Sonipath", label: "Sonipath" },
];
interface Provider {
  value: string;
  name: string;
  src: string;
  code: string;
}
const provider = [
  {
    value: "1",
    name: "Mr.singh",
    src: "/static/images/avatar/1.jpg",
    code: "0754",
  },
  {
    value: "2",
    name: "Mr.mehta",
    src: "/static/images/avatar/2.jpg",
    code: "0754",
  },
  {
    value: "3",
    name: "Mr.jain",
    src: "/static/images/avatar/3.jpg",
    code: "0754",
  },
  {
    value: "4",
    name: "Mr.goyal",
    src: "/static/images/avatar/3.jpg",
    code: "0754",
  },
  {
    value: "5",
    name: "Mr.pandey",
    src: "/static/images/avatar/3.jpg",
    code: "0754",
  },
];

interface IProps {
  userPermission: IPermissionData | undefined;
}

const Ems_service_provider_appointment_setup_sec = (props: IProps) => {
  const [sectionProperty, setSectionProperties] = React.useState({
    isNewLoading: false,
    isSavingLoading: false,
    sectionKey: uuidv4(),
    isReadyForReload: false,
  });
  const { SessionUser, isAuthLoading } = useCheckAuthentication();

  const methods = useForm({});
  const handleOnSearchClick = () => {};
  const {
    isLoading: isFormLoading,
    error: formError,
    data: formData,
    isFetching: isFormFetching,
    isError: isFormError,
    isRefetching: isFormRefetching,
    refetch,
  } = useQuery({
    queryKey: ["Service Provider"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      let res = await GetUserFormRuleEP(
        "ems_service_provider_appointment_setup",
      );
      if (res) {
        return res.data[0];
      } else {
        return {};
      }
    },
  });
  const segmentColValues:
    | IServiceProviderFormTab
    | undefined = React.useMemo(() => {
    const segmentValues: IServiceProviderFormTab = {};
    if (!isFormError && formData) {
      for (const [key, value] of Object.entries(formData)) {
        if (Array.isArray(value)) {
          for (const f_tabs of value) {
            segmentValues[
              (f_tabs.tab_internal_control_id as unknown) as "tab_service_provider_template"
            ] = f_tabs;
            for (const c_tabs of Object.entries(f_tabs)) {
              var ccl = new Map();
              if (Array.isArray(c_tabs[1])) {
                for (const f_ccl of c_tabs[1]) {
                  ccl.set(f_ccl.column_internal_control_id, f_ccl);
                }
                if (segmentValues) {
                  segmentValues[
                    (f_tabs?.tab_internal_control_id as unknown) as "tab_service_provider_template"
                  ]!.columns = Object.fromEntries(ccl);
                }
              }
            }
          }
        }
      }
      return {
        ...(segmentValues as IServiceProviderFormTab),
        column_form_rule_id: formData?.column_form_rule_id as Number,
        form_name: formData?.form_name as string,
        display_name: formData?.display_name as string,
      } as IServiceProviderFormTab;
    }
  }, [formData]);
  if (isFormError) {
    throw new CustomPageLoadError(
      "SERVER_ERROR",
      "E0001",
      "AppointmentSetupDataQuery",
      "ems_service_provider_appointment_setup_sec",
      null,
      "System error message",
      "Custom",
      "Oh no! Something went wrong.",
    );
  }

  const getPermission = React.useMemo(() => {
    return {
      add_allowed: props?.userPermission?.add_allowed ?? false,
      update_allowed: props?.userPermission?.update_allowed ?? false,
      delete_allowed: props?.userPermission?.delete_allowed ?? false,
      print_allowed_allowed: props?.userPermission?.print_allowed ?? false,
    };
  }, [props?.userPermission]);
  const gridItemCSS: SxProps = {
    display: "flex",
  };
  if (
    isAuthLoading === true ||
    (isFormLoading === true && isFormError === false)
  ) {
    return (
      <Loader1
        msg={isFormLoading === true ? "Loading..." : "Checking Authorization"}
      ></Loader1>
    );
  }

  return (
    <FormProvider {...methods}>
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
        <Stack sx={{ flexDirection: "row", gap: "12px" }}>
          <ErrorBoundary fallback={<div>Something went wrong...!</div>}>
            <Stack sx={{ flexDirection: "column", gap: "12px" }}>
              <ActionContainer renderFilters={undefined} renderMain={undefined}>
                <Stack about="actionstack" sx={headerStackFluid1CSS}>
                  <Box about="fluidbox" sx={headerBoxFluid1CSS}>
                    <Grid container sx={containerSpacing1CSS} xs={12}>
                      {segmentColValues?.tab_ser_prov_action?.columns
                        ?.ddl_service_provider_type?.column_visibility && (
                        <Grid xs={12} sm={4} md={4}>
                          <SelectRF
                            label={
                              segmentColValues?.tab_ser_prov_action?.columns
                                ?.ddl_service_provider_type
                                ?.column_display_name_1
                            }
                            name="ddl_service_provider_type"
                            variant="outlined"
                          >
                            {providertype.map((item) => (
                              <Option key={item.id} value={item.value}>
                                {item.label}
                              </Option>
                            ))}
                          </SelectRF>
                        </Grid>
                      )}
                      {segmentColValues?.tab_ser_prov_action?.columns
                        ?.atc_provider?.column_visibility && (
                        <Grid xs={12} sm={8} md={3}>
                          <AutoCompleteRF
                            name={"atc_provider"}
                            label={
                              segmentColValues?.tab_ser_prov_action?.columns
                                ?.atc_provider?.column_display_name_1
                            }
                            optionList={provider}
                            getOptionLabel={(option: any) => {
                              return option.name;
                            }}
                            defaultValue={""}
                            renderOption={(
                              props: Provider,
                              option: Provider,
                            ) => (
                              <AutocompleteOption {...props}>
                                <ListItemDecorator>
                                  <Avatar size="sm" src={option.src} />
                                </ListItemDecorator>
                                <ListItemContent sx={{ fontSize: "sm" }}>
                                  <Typography marginLeft={1} level="body-xs">
                                    {option.name}
                                  </Typography>
                                  <Typography marginLeft={1} level="body-xs">
                                    ({option.code})
                                  </Typography>
                                </ListItemContent>
                              </AutocompleteOption>
                            )}
                          ></AutoCompleteRF>
                        </Grid>
                      )}
                      {segmentColValues?.tab_ser_prov_action?.columns
                        ?.ddl_location?.column_visibility && (
                        <Grid xs={12} sm={12} md={3}>
                          <SelectRF
                            name="ddl_location"
                            label={
                              segmentColValues?.tab_ser_prov_action?.columns
                                ?.ddl_location?.column_display_name_1
                            }
                            type="text"
                          >
                            {location.map((item) => (
                              <Option key={item.id} value={item.value}>
                                {item.label}
                              </Option>
                            ))}
                          </SelectRF>
                        </Grid>
                      )}
                      {segmentColValues?.tab_ser_prov_action?.columns
                        ?.btn_search?.column_visibility && (
                        <Grid
                          xs={12}
                          sm={12}
                          md={2}
                          sx={{
                            display: "flex",
                            justifyContent: "center",
                          }}
                        >
                          {/* <Box about="fluidbox" sx={headerBoxFluid1CSS}> */}
                          <Grid
                            container
                            direction="column"
                            justifyContent="flex-end"
                            alignItems="flex-end"
                          >
                            <Button
                              sx={{ padding: "5px 10px" }}
                              size="sm"
                              onClick={() => {
                                handleOnSearchClick();
                              }}
                              startDecorator={
                                <SearchIcon style={{ fontSize: 15 }} />
                              }
                            >
                              {
                                segmentColValues?.tab_ser_prov_action?.columns
                                  ?.btn_search?.column_display_name_1
                              }
                            </Button>
                          </Grid>
                          {/* </Box> */}
                        </Grid>
                      )}
                    </Grid>
                  </Box>
                  <ButtonContainer
                    P_ButtonSet={{
                      isNewVisible: true,
                      isSaveVisible: getPermission?.add_allowed,
                      isSaveandNewVisible: true,
                    }}
                    //handleOnSubheaderButtonClick={handleOnNewClick}
                  ></ButtonContainer>
                </Stack>
              </ActionContainer>
              <Grid container sx={containerSpacing1CSS}>
                {segmentColValues?.tab_service_provider_template
                  ?.tab_visibility && (
                  <Grid
                    xs={12}
                    sm={12}
                    md={12}
                    sx={{
                      order:
                        segmentColValues?.tab_service_provider_template
                          ?.tab_sequence_no,
                    }}
                  >
                    <Ems_provi_or_loc_template_sgm_one
                      tab_service_provider_template={
                        segmentColValues?.tab_service_provider_template
                      }
                    ></Ems_provi_or_loc_template_sgm_one>
                  </Grid>
                )}
                {segmentColValues?.tab_service_provider_days
                  ?.tab_visibility && (
                  <Grid xs={12} sm={12} md={12}>
                    <Tabs
                      variant="outlined"
                      aria-label="Pricing plan"
                      sx={{
                        borderRadius: "lg",
                        boxShadow: "sm",
                        overflow: "auto",
                      }}
                    >
                      <TabList
                        disableUnderline
                        tabFlex={1}
                        sx={{
                          [`& .${tabClasses.root}`]: {
                            fontSize: "sm",
                            fontWeight: "lg",
                            [`&[aria-selected="true"]`]: {
                              color: "primary.500",
                              bgcolor: "background.surface",
                            },
                            [`&.${tabClasses.focusVisible}`]: {
                              outlineOffset: "-4px",
                            },
                          },
                        }}
                      >
                        <Tab disableIndicator variant="soft">
                          New
                        </Tab>
                      </TabList>
                      <TabPanel>
                        {segmentColValues?.tab_service_provider_slotsetup
                          ?.tab_visibility && (
                          <Grid xs={12} sm={12} md={12}>
                            <Ems_servi_provi_appo_slot_setup_sgm
                              tab_service_provider_template={
                                segmentColValues?.tab_service_provider_template
                              }
                              tab_service_provider_slotsetup={
                                segmentColValues?.tab_service_provider_slotsetup
                              }
                              tab_service_history_popup={
                                segmentColValues?.tab_service_history_popup
                              }
                              tab_service_copy_popup={
                                segmentColValues?.tab_service_copy_popup
                              }
                            ></Ems_servi_provi_appo_slot_setup_sgm>
                          </Grid>
                        )}
                      </TabPanel>
                      <TabPanel>
                        {segmentColValues?.tab_service_online_and_counter
                          ?.tab_visibility && (
                          <Grid xs={12} sm={12} md={12}>
                            <Ems_provi_online_and_counter_tab_sgm
                              showOnlineTab={true}
                              //  onlineMaxCount={Number(entered_online_max)}
                              showCounterTab={true}
                              //  counterMaxCount={Number(entered_counter_max)}
                              tab_ser_prov_common={
                                segmentColValues?.tab_ser_prov_common
                              }
                              tab_service_online={
                                segmentColValues?.tab_service_online
                              }
                              tab_service_counter={
                                segmentColValues?.tab_service_counter
                              }
                            ></Ems_provi_online_and_counter_tab_sgm>
                          </Grid>
                        )}
                      </TabPanel>
                    </Tabs>
                  </Grid>
                )}
              </Grid>
            </Stack>
          </ErrorBoundary>
          <NavigatorContainer>
            {/* <AppNavSample></AppNavSample> */}
            <Ems_service_provider_navigator_sgm></Ems_service_provider_navigator_sgm>
          </NavigatorContainer>
        </Stack>
      )}
    </FormProvider>
  );
};
export default React.memo(Ems_service_provider_appointment_setup_sec);
Ems_service_provider_appointment_setup_sec.displayName =
  "Ems_service_provider_appointment_setup_sec";
