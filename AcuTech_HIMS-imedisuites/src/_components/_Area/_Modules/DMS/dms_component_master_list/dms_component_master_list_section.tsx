import { CustomPageLoadError } from "@acutech_utils/uErrors/CustomPageLoadError";
import { GetTestComponentListEP } from "@acutech_WEP_MASTER/DMS/dms_test_componentsWEB/dms_test_componentsWEB";
import { useQuery } from "@tanstack/react-query";
import { truncateSync } from "fs";
import * as React from "react";
import { FormProvider, useForm } from "react-hook-form";
import { v4 as uuidv4 } from "uuid";
import Loader1 from "../../../../_Layouts/Loader1";
import { buttonCodes } from "../../../../_Layouts/CommonSubheaderButton1";
import { useRouter } from "next/navigation";
import { Box, Button, Grid, IconButton, Stack, Typography } from "@mui/joy";
import ReplayIcon from "@mui/icons-material/Replay";
import { ErrorBoundary } from "react-error-boundary";
import ActionContainer from "@acutech_CONTAINTER/ActionContainer";
import {
  containerSpacing1CSS,
  headerStackFluid1CSS,
} from "@acutech_appearance/customStyle";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import SwitchRF from "@acutech_lib/SwitchRF";
import DatePickerRF from "@acutech_lib/DatePickerRF";
import InputRF from "@acutech_lib/InputRF";
import SearchIcon from "@mui/icons-material/Search";
import ClearAllIcon from "@mui/icons-material/ClearAll";
import ButtonContainer from "@acutech_CONTAINTER/ButtonContainer";
import Dms_components_master_list_sgm from "./dms_components_master_list_sgm";
import { GetUserFormRuleEP } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/SYM_FormsRulesWEB";
import { IComponentMasterListTabs } from "./IDms_component_master_list";

type ILoadings = {
  isNewLoading: boolean;
  isSavingLoading: boolean;
  sectionKey: string;
};
interface IinitValues {
  from_date: Date | null;
  to_date: Date | null;
  txt_search_key: string;
  swt_status: boolean;
}
const initValues: IinitValues = {
  from_date: null,
  to_date: null,
  txt_search_key: "",
  swt_status: true,
};
const Dms_components_master_list_section = () => {
  const [sectionProperty, setSectionProperties] = React.useState<ILoadings>({
    isNewLoading: false,
    isSavingLoading: false,
    sectionKey: uuidv4(),
  });

  const formMethods = useForm({
    defaultValues: initValues,
  });
  const listRef = React.useRef(null);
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

  const {
    isLoading: isListLoading,
    error: TestComponentDetailsError,
    data: listData,
    isFetching: isTestComponentDetailsFetching,
    isError: isListError,
    isRefetching: isTestComponentDetailsRefetching,
    refetch: refetchingTestComponentDetailsList,
  } = useQuery({
    queryKey: ["dms_component_master_listKey"],
    queryFn: async () => {
      const vValues = getValues();
      return await GetTestComponentListEP(
        vValues.from_date?.toISOString() ?? "",
        vValues.to_date?.toISOString() ?? "",
        vValues.txt_search_key,
        true
      );
    },
  });
  const {
    isFetching: isFormFetching,
    isRefetching: isFormRefetching,
    isLoading: isFormLoading,
    error: formError,
    data: formData,
    isError: isFormError,
    refetch,
  } = useQuery({
    queryKey: ["component_master_listKey"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      let formName = "component_master_list";

      const res = await GetUserFormRuleEP(formName);

      if (res.data[0]) {
        return res.data[0];
      }
      return {};
    },
  });
  const segmentColValues:
    | IComponentMasterListTabs
    | undefined = React.useMemo(() => {
    const segmentValues: IComponentMasterListTabs = {
      tab_component_master_list: undefined,
    };
    if (!isFormError && formData) {
      for (const [key, value] of Object.entries(formData)) {
        if (Array.isArray(value)) {
          for (const f_tabs of value) {
            segmentValues[
              (f_tabs.tab_internal_control_id as unknown) as "tab_component_master_list"
            ] = f_tabs;

            for (const c_tabs of Object.entries(f_tabs)) {
              var ccl = new Map();
              if (Array.isArray(c_tabs[1])) {
                for (const f_ccl of c_tabs[1]) {
                  ccl.set(f_ccl.column_internal_control_id, f_ccl);
                }

                segmentValues[
                  (f_tabs.tab_internal_control_id as unknown) as "tab_component_master_list"
                ]!.columns = Object.fromEntries(ccl);
              }
            }
          }
        }
      }

      return {
        ...(segmentValues as IComponentMasterListTabs),
        ...(segmentValues as IComponentMasterListTabs),
        column_form_rule_id: formData?.column_form_rule_id,
        form_name: formData?.form_name,
        display_name: formData?.display_name,
      } as IComponentMasterListTabs;
    }
  }, [formData]);

  let columns = segmentColValues?.tab_component_master_list?.columns;
  if (isFormError) {
    throw new CustomPageLoadError(
      "SERVER_ERROR",
      "E0001",
      "listDataQuery",
      "dms_component_master_section",
      null,
      "System error message",
      "Custom",
      "Oh no! Something went wrong."
    );
  }
  const router = useRouter();
  const handleOnClick = () => {
    router.push("./dms_components_master");
  };
  if (isFormLoading === true && isFormError === false) {
    return (
      <Loader1
        msg={isFormLoading === true ? "Loading..." : "Checking.."}
      ></Loader1>
    );
  }
  function handleOnSubheaderButtonClick(
    flag: buttonCodes,
    value: string
  ): void {
    if (flag === "NEW") {
      handleOnClick();
    }
  }
  const handleOnSearchClick = () => {
    refetchingTestComponentDetailsList();
  };
  const handleOnClearClick = () => {
    reset(initValues);
    refetchingTestComponentDetailsList();
  };

  return (
    <FormProvider {...formMethods}>
      {isFormError ? (
        <Button
          sx={{ alignSelf: "center", my: 1, mx: 1 }}
          startDecorator={<ReplayIcon></ReplayIcon>}
          variant="soft"
          // loading={isFormLoading || isFormFetching || isFormRefetching}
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
        <Stack sx={{ flexDirection: "row", gap: "12px", width: "100%" }}>
          <ErrorBoundary fallback={<div>Something went wrong...!</div>}>
            <Stack sx={{ flexDirection: "column", gap: "12px", width: "100%" }}>
              <ActionContainer
                renderFilters={undefined}
                renderMain={
                  <Grid container sx={containerSpacing1CSS} xs={12}>
                    {columns?.swt_status?.column_visibility && (
                      <Grid xs={12} sm={3} md={2} lg={1.5}>
                        <Stack
                          direction={"column"}
                          sx={{
                            display: "flex",
                          }}
                        >
                          <FormLabelAT>
                            {columns?.swt_status?.column_display_name_1}
                          </FormLabelAT>
                          <SwitchRF
                            sx={{ display: "flex", alignSelf: "start" }}
                            size="sm"
                            name="swt_status"
                            startDecorator={
                              columns?.swt_status?.column_display_name_2
                            }
                            endDecorator={
                              columns?.swt_status?.column_display_name_3
                            }
                          />
                        </Stack>
                      </Grid>
                    )}
                    {columns?.dt_from?.column_visibility && (
                      <Grid xs={12} sm={3} md={2} lg={2}>
                        <DatePickerRF
                          label={columns?.dt_from?.column_display_name_1}
                          name="from_date"
                          format="dd/MM/yyyy"
                          inputFormat="dd/MM/yyyy"
                          formControlSx={{ width: "100%" }}
                        />
                      </Grid>
                    )}

                    {columns?.dt_to?.column_visibility && (
                      <Grid xs={12} sm={3} md={2}>
                        <DatePickerRF
                          label={columns?.dt_to?.column_display_name_1}
                          name="to_date"
                          format="dd/MM/yyyy"
                          inputFormat="dd/MM/yyyy"
                          formControlSx={{ width: "100%" }}
                        />
                      </Grid>
                    )}
                    {columns?.txt_search_key?.column_visibility && (
                      <Grid xs={12} sm={9} md={3}>
                        <InputRF
                          name="txt_search_key"
                          label={columns?.txt_search_key?.column_display_name_1}
                        ></InputRF>
                      </Grid>
                    )}
                    {(columns?.btn_search?.column_visibility ||
                      columns?.btn_clear?.column_visibility) && (
                      <Grid xs={12} sm={3} md={2}>
                        <Stack
                          marginTop={2}
                          spacing={2}
                          direction="row"
                          height={"28px"}
                        >
                          {columns?.btn_search?.column_visibility && (
                            <Button
                              sx={{ padding: "5px 10px" }}
                              size="sm"
                              title={columns?.btn_search?.column_display_name_1}
                              // loading={isFormListFetching}
                              variant="soft"
                              color="warning"
                              startDecorator={<SearchIcon />}
                              onClick={handleOnSearchClick}
                            >
                              Search
                            </Button>
                          )}
                          {columns?.btn_clear?.column_visibility && (
                            <IconButton
                              sx={{ padding: "5px 10px" }}
                              variant="soft"
                              color="danger"
                              title={columns?.btn_clear?.column_display_name_1}
                              onClick={handleOnClearClick}
                              size="sm"
                            >
                              <ClearAllIcon></ClearAllIcon>
                            </IconButton>
                          )}
                        </Stack>
                      </Grid>
                    )}
                  </Grid>
                }
              >
                <Stack about="actionstack" sx={headerStackFluid1CSS}>
                  <ButtonContainer
                    P_ButtonSet={{
                      isNewVisible: columns?.btn_new?.column_visibility
                        ? true
                        : false,
                    }}
                    handleOnSubheaderButtonClick={handleOnSubheaderButtonClick}
                  ></ButtonContainer>
                </Stack>
              </ActionContainer>
              {!isListLoading && isListError ? (
                <Box display={"flex"} justifyContent={"center"}>
                  <Typography
                    sx={{
                      fontWeight: "bold",
                      fontSize: "15px",
                    }}
                  >
                    {listData?.action !== "success" && !listData?.data
                      ? "Data Not Found"
                      : "Something wrong happened"}
                  </Typography>
                </Box>
              ) : (
                <Grid container sx={{ ...containerSpacing1CSS }}>
                  {/* {segmentColValues?.tab_item_price_list?.tab_visibility && ( */}
                  <Grid xs={12} sm={12} md={12}>
                    {/* <Bms_item_price_list_segment
                                                    listData={listData?.data}
                                                    isLoading={isListLoading}
                                                    tab_item_price_list={
                                                        segmentColValues?.tab_item_price_list
                                                    }
                                                ></Bms_item_price_list_segment> */}
                    <Dms_components_master_list_sgm
                      ref={listRef}
                      listData={listData?.data}
                      isLoading={false}
                      columns={columns}
                    ></Dms_components_master_list_sgm>
                  </Grid>
                  {/* )} */}
                </Grid>
              )}
            </Stack>
          </ErrorBoundary>
        </Stack>
      )}
    </FormProvider>
  );
};

export default Dms_components_master_list_section;
