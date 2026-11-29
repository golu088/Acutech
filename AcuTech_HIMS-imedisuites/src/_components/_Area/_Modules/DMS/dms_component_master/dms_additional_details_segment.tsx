"use client";
import * as React from "react";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import { toast } from "react-toastify";
import {
  IBasicDataRef,
  IBasicTab,
  ICPFData,
  IComPageform,
  IComponentsDetailsref,
  IPLLoadings,
} from "./Idms_components_master";
import LayoutSet2 from "../../../../_Layouts/LayoutSet2";
import { Box, Button, Grid, Tab, TabList, Tabs, tabClasses } from "@mui/joy";

import TabPanel from "@mui/joy/TabPanel";
import SaveIcon from "@mui/icons-material/Save";
import Dms_lims_mapping_tab_segment from "./dms_lims_mapping_tab_segment";
import Dms_component_page_setup_tab_segment from "./dms_component_page_setup_tab_segment";
import { IComponentDetailsFormTabs } from "./IDms_components_details";
import { useQuery } from "@tanstack/react-query";
import { GetUserFormRuleEP } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/SYM_FormsRulesWEB";
import Dms_additional_details_basic_segments from "./dms_additional_details_basic_segments";
import InfoIcon from "@mui/icons-material/Info";
import {
  GetTestComponentAdditionalDetailsEP,
  InsertUpdateTestComponentsEP,
} from "@acutech_WEP_MASTER/DMS/dms_test_componentsWEB/dms_test_componentsWEB";

interface IProps {
  test_component_id: number | null | undefined;
  componentDetails?: React.MutableRefObject<IComponentsDetailsref | undefined>;
  flag: string | null;
}

const Dms_additional_details = ({
  ref,
  ...props
}: IProps & {
  ref: React.RefObject<unknown>;
}) => {
  const [sectionProperty, setSectionProperties] = React.useState<IPLLoadings>({
    isNewLoading: false,
    isSavingLoading: false,
  });

  const [segmentProperties, setSegmentProperties] = React.useState<{
    isCkEditorLoaded: boolean;
  }>({
    isCkEditorLoaded: false,
  });

  const initValues: IBasicTab = {
    txt_snomed_code: "",
    txt_icd_10_code: "",
    txt_description: "",
  };
  const formMethods = useForm<IBasicTab>({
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
  const basicDataRef = React.useRef<IBasicDataRef | undefined>(null);

  const {
    data: getAdditionalDetailsData,
    isLoading: isAdditionalLoading,
  } = useQuery({
    queryKey: ["getTestComponentAdditional", props?.test_component_id],
    queryFn: async () => {
      return await GetTestComponentAdditionalDetailsEP(
        Number(props?.test_component_id),
        true,
        props.flag ?? ""
      );
    },
  });

  const handleOnSave = async () => {
    let isValidated = true;
    let param = null;
    await handleSubmit(
      (param1: IBasicTab) => {
        param = {
          txt_snomed_code: param1.txt_snomed_code,
          txt_icd_10_code: param1.txt_icd_10_code,
        };
      },
      (param2: FieldErrors<IBasicTab>) => {
        isValidated = false;
        param = param2;
        const fieldError = (Object.keys(param2)[0] as unknown) as IBasicTab;
        const eProperty = (fieldError as unknown) as keyof FieldErrors<
          IBasicTab
        >;
        toast.error(param2[eProperty]?.message);
      }
    )();
    return { isValidated, param };
  };

  const comPageformRef = React.useRef<IComPageform>(null);
  const clearAll = async () => {
    await comPageformRef.current?.crearAll();
  };
  console.log("");

  const handleOnClick = async () => {
    let basic = await basicDataRef?.current?.getData();
    let componentPageSetup = await comPageformRef?.current?.getData(true);
    let headerData = await props?.componentDetails?.current?.getData(true);
    console.log("basic>>", headerData);

    let additionalData = {
      ...basic?.params,
      test_component_reference_id:
        headerData?.param?.test_component_reference_id,
      test_component_group_id:
        props?.flag === "NUMERIC_GROUP"
          ? Number(props.test_component_id)
          : null,
      test_group_club_id:
        props?.flag === "NUMERIC_CLUB" ? Number(props.test_component_id) : null,
      test_component_id: Number(props.test_component_id),
      ...componentPageSetup?.param,
    };
    let valid1 = basic?.isValidated;
    let valid2 = componentPageSetup?.isValidated;
    console.log("basic", additionalData);

    setSectionProperties((prev) => ({
      ...prev,
      isSavingLoading: true,
    }));
    let basicFormData = await basicDataRef?.current?.getData();
    let formData = (await comPageformRef?.current?.getData(false)) as ICPFData;
    let basictabData = await handleOnSave();

    if (
      formData === undefined ||
      formData === null ||
      formData.isValidated === false
    ) {
      setSectionProperties((prev) => ({
        ...prev,
        isSavingLoading: false,
      }));
      return;
    }
    const request = {
      json_test_component: JSON.stringify([]),
      json_Data: JSON.stringify([]),
      flag: `${props?.flag ?? ""}`,
      web_page_url: window.location.pathname.substring(1),
      status: true,
      user_id: 0,
      session_id: "string",
      language_id: 0,
      location_id: 0,
      installation_id: 1,
      org_id: 5,
      json_filter: "string",
      json_additional_details: JSON.stringify([additionalData]),
    };
    try {
      let res = await InsertUpdateTestComponentsEP(request);
      toast[res.action as "success"](res?.title);
    } catch (error) {
      toast.error("something went wrong");
    } finally {
      setSectionProperties((prev) => ({
        ...prev,
        isSavingLoading: false,
      }));
    }
  };

  const {
    isLoading: isFormLoading,
    error: formError,
    data: formData,
    isFetching: isFormFetching,
    isError: isFormError,
    isRefetching: isFormRefetching,
  } = useQuery({
    queryKey: ["AditionalDetailsFormKey"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      let res = await GetUserFormRuleEP("addition_details");

      if (res) {
        return res.data[0];
      } else {
        return {};
      }
    },
  });

  const segmentColValues:
    | IComponentDetailsFormTabs
    | undefined = React.useMemo(() => {
    const segmentValues: IComponentDetailsFormTabs = {};

    if (!isFormError && formData) {
      for (const [key, value] of Object.entries(formData)) {
        if (Array.isArray(value)) {
          for (const f_tabs of value) {
            segmentValues[
              (f_tabs.tab_internal_control_id as unknown) as "tab_additonal_details"
            ] = f_tabs;

            for (const c_tabs of Object.entries(f_tabs)) {
              var ccl = new Map();
              if (Array.isArray(c_tabs[1])) {
                for (const f_ccl of c_tabs[1]) {
                  ccl.set(f_ccl.column_internal_control_id, f_ccl);
                }
                if (segmentValues) {
                  segmentValues[
                    (f_tabs?.tab_internal_control_id as unknown) as "tab_additonal_details"
                  ]!.columns = Object.fromEntries(ccl);
                }
              }
            }
          }
        }
      }
      return {
        ...(segmentValues as IComponentDetailsFormTabs),
        column_form_rule_id: formData?.column_form_rule_id as Number,
        form_name: formData?.form_name as string,
        display_name: formData?.display_name as string,
      } as IComponentDetailsFormTabs;
    }
  }, [formData]);

  let columns = segmentColValues?.tab_additonal_details?.columns;
  const [tabIndex, setTabIndex] = React.useState<number | string | null>(0);
  const prevSelectedChildTab = React.useRef({
    selectedInd: 0,
    selectedTabName: "basic",
  });

  const handleOnChange = React.useCallback(
    async (
      event: React.SyntheticEvent | null,
      newValue: number | string | null
    ) => {
      let prevSelectedTab = prevSelectedChildTab.current;

      if (prevSelectedTab.selectedTabName === "basic") {
        let basicFormData = await basicDataRef?.current?.getData();
        if (!basicFormData?.isValidated) {
          return false;
        } else {
          setTabIndex(newValue);
        }
      } else if (prevSelectedTab.selectedTabName === "component_page_setup") {
        let formData = (await comPageformRef?.current?.getData(
          true
        )) as ICPFData;
        if (!formData?.isValidated) {
          return false;
        } else {
          setTabIndex(newValue);
        }
      }

      if (
        event &&
        "name" in (event.target as HTMLInputElement | HTMLSelectElement)
      ) {
        prevSelectedChildTab.current = {
          selectedInd: Number(newValue),
          selectedTabName: (event.target as
            | HTMLInputElement
            | HTMLSelectElement).name,
        };
      } else {
        prevSelectedChildTab.current = prevSelectedTab;
      }

      setTabIndex(newValue);
    },
    [basicDataRef, comPageformRef]
  );
  React.useImperativeHandle(
    ref,
    () => ({
      getData: async () => {
        let basic = await basicDataRef?.current?.getData();
        let componentPageSetup = await comPageformRef?.current?.getData(true);

        let valid1 = basic?.isValidated;
        let valid2 = componentPageSetup?.isValidated;
        let additionalData = {
          test_component_group_id: null,
          test_group_club_id: null,
          ...basic?.params,
          ...componentPageSetup?.param,
        };

        return { additionalData, valid1, valid2 };
      },
      clearAll() {
        basicDataRef?.current?.clearAll();
        comPageformRef?.current?.crearAll();
      },
    }),
    [basicDataRef, comPageformRef]
  );
  // console.log("segmentColValues",segmentColValues?.);
  const limsRef = React.useRef(null);
  return (
    <FormProvider {...formMethods}>
      {segmentColValues?.tab_additonal_details?.tab_visibility && (
        <LayoutSet2
          widgetIcon={<InfoIcon sx={{ color: "#007475" }}></InfoIcon>}
          isLoading={isAdditionalLoading}
          toolbar={
            Number(props.test_component_id) > 0 && (
              <Box about="accordionToolbarContainer">
                <Button
                  startDecorator={<SaveIcon />}
                  size="sm"
                  onClick={() => {
                    handleOnClick();
                  }}
                >
                  Save
                </Button>
              </Box>
            )
          }
          title={segmentColValues?.tab_additonal_details?.tab_display_name_1}
          subtitle=""
        >
          {segmentColValues?.tab_additonal_details?.tab_visibility && (
            <Grid xs={12} sm={12} md={12}>
              <Tabs
                onChange={handleOnChange}
                value={tabIndex}
                variant="outlined"
                aria-label="Pricing plan"
                // defaultValue={0}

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
                  {segmentColValues?.tab_basic_details?.tab_visibility && (
                    <Tab
                      disableIndicator
                      variant="soft"
                      sx={{ flexGrow: 1 }}
                      name="basic"
                    >
                      {segmentColValues?.tab_basic_details?.tab_display_name_1}
                    </Tab>
                  )}

                  {segmentColValues?.tab_component_page_setup
                    ?.tab_visibility && (
                    <Tab
                      disableIndicator
                      variant="soft"
                      sx={{ flexGrow: 1 }}
                      name="component_page_setup"
                    >
                      {
                        segmentColValues?.tab_component_page_setup
                          ?.tab_display_name_1
                      }
                    </Tab>
                  )}
                  {segmentColValues?.tab_lims_mapping?.tab_visibility && (
                    <Tab
                      disableIndicator
                      variant="soft"
                      sx={{ flexGrow: 1 }}
                      name="lims_mapping"
                    >
                      {segmentColValues?.tab_lims_mapping?.tab_display_name_1}
                    </Tab>
                  )}
                </TabList>
                {segmentColValues?.tab_basic_details?.tab_visibility && (
                  <TabPanel keepMounted value={0}>
                    <Dms_additional_details_basic_segments
                      handleOnChange={handleOnChange}
                      segmentColValues={segmentColValues}
                      ref={basicDataRef}
                      getAdditionalDetailsData={getAdditionalDetailsData?.data}
                    />
                  </TabPanel>
                )}

                {segmentColValues?.tab_component_page_setup?.tab_visibility && (
                  <TabPanel keepMounted value={1}>
                    <Grid xs={12} sm={12} md={12}>
                      <Dms_component_page_setup_tab_segment
                        handleOnChange={handleOnChange}
                        segmentColValues={segmentColValues}
                        ref={comPageformRef}
                        getAdditionalDetailsData={
                          getAdditionalDetailsData?.data
                        }
                      ></Dms_component_page_setup_tab_segment>
                    </Grid>
                  </TabPanel>
                )}
                {segmentColValues?.tab_lims_mapping?.tab_visibility && (
                  <TabPanel keepMounted value={2}>
                    <Grid xs={12} sm={12} md={12}>
                      <Dms_lims_mapping_tab_segment
                        ref={limsRef}
                        segmentColValues={segmentColValues}
                      ></Dms_lims_mapping_tab_segment>
                    </Grid>
                  </TabPanel>
                )}
              </Tabs>
            </Grid>
          )}
        </LayoutSet2>
      )}
    </FormProvider>
  );
};
export default React.memo(Dms_additional_details);
Dms_additional_details.displayName = "Dms_additional_details";
