"use client";
import React from "react";

import Dms_test_components_tabular_grid_segment from "./dms_test_components_tabular_grid_segment";
import Dms_test_components_tabular_preview_segment from "./dms_test_components_tabular_preview_segment";
import { Box, Button, Grid, Stack } from "@mui/joy";
import {
  GetTabularTestHeadersDetailsEP,
  GetTabularTestHeadersListEP,
  InsertUpdateTabularTestHeaderLinesEP,
} from "@acutech_WEP_MASTER/DMS/dms_tabular_test_headersWEB/dms_tabular_test_headersWEB";
import { toast } from "react-toastify";
import { useQuery } from "@tanstack/react-query";
import { GetUserFormRuleEP } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/SYM_FormsRulesWEB";
import {
  IFData,
  IGData,
  IGrid,
  IGridDetails,
  IList,
  IListData,
  ILoadings,
  IProps,
  IRCNames,
  ITabularComponentsFormTabs,
  Iform,
  Iids,
} from "./Idms_test_components_tabular_section";
import CommonSubheaderButton1, {
  buttonCodes,
} from "../../../../_Layouts/CommonSubheaderButton1";
import Dms_test_components_tabular_form_list_segment from "./dms_test_components_tabular_form_list_segment";
import { GetTabularTestLinesListEP } from "@acutech_WEP_MASTER/DMS/dms_tabular_test_headersWEB/dms_tabular_test_listsWEB";
import {
  containerSpacing1CSS,
  headerBoxFluid1CSS,
  headerStackFluid1CSS,
  toggleButton1CSS,
} from "@acutech_appearance/customStyle";
import ButtonContainer from "../../../_Containers/ButtonContainer";
import ToggleButtonGroupRF from "@acutech_lib/ToggleButtonGroupRF";
import ActionContainer from "../../../_Containers/ActionContainer";
import { v4 as uuidv4 } from "uuid";
import ReplayIcon from "@mui/icons-material/Replay";
import Loader1 from "../../../../_Layouts/Loader1";
import { SxProps } from "@mui/joy/styles/types";
import NavigatorContainer, {
  AppNavSample,
} from "../../../_Containers/NavigatorContainer";
import Dms_test_components_tabular_navigator_sgn from "./dms_test_components_tabular_navigator_sgn";
import { CustomPageLoadError } from "@acutech_utils/uErrors/CustomPageLoadError";
import { ErrorBoundary } from "react-error-boundary";
import { AllCommunityModule, ModuleRegistry } from "ag-grid-community";
import Dms_test_components_tabular_form_segment from "./dms_test_components_tabular_form_segment";
ModuleRegistry.registerModules([AllCommunityModule]);
export type INavRef = {
  refresh(): Promise<IListData>;
};
const Dms_test_components_tabular_section = ({
  tabularHeaderId = 0,
  testComponentId = 0,
}: IProps) => {
  const formDataRef = React.useRef<Iform>(null);
  const gridDataRef = React.useRef<IGrid>(null);
  const listDataRef = React.useRef<IList>(null);
  const prevRef = React.useRef<null>(null);
  const [clearCheck, setClearCheck] = React.useState(false);
  const [formListData, setFormListData] = React.useState<Iids>({
    tabularHeaderId: 0,
    testComponentId: 0,
  });

  const [headerId, setHeaderId] = React.useState<number>(0);
  const navRef = React.useRef<INavRef>(null);
  React.useEffect(() => {
    setHeaderId(Number(formListData?.tabularHeaderId));
  }, [formListData?.tabularHeaderId]);

  const formListCallback = React.useCallback(
    (tabularHeaderId: number, testComponentId: number) => {
      setFormListData({
        ...formListData,
        tabularHeaderId: tabularHeaderId,
        testComponentId: testComponentId,
      });
    },
    []
  );

  const [rowColumnCount, setRowColumnCount] = React.useState<IRCNames>({
    noOfRows: 0,
    noOfColumns: 0,
    caption: "",
  });
  const [totalGridRows, setTotalGridRows] = React.useState<number>(0);
  console.log("totalGridRows", totalGridRows);
  const [sectionProperty, setSectionProperties] = React.useState<ILoadings>({
    isNewLoading: false,
    isSavingLoading: false,
    sectionKey: uuidv4(),
  });
  const previewTableCallback = React.useCallback(
    (noOfRows: number, noOfColumn: number, tableCaption: string) => {
      if (noOfColumn >= 0 && noOfRows >= 0) {
        setRowColumnCount({
          ...rowColumnCount,
          noOfColumns: noOfColumn,
          noOfRows: noOfRows,
          caption: tableCaption,
        });
        setTotalGridRows(noOfRows * noOfColumn);
      } else {
        toast.error("invalid value of No Of Rows/No Of Columns");
      }
    },
    []
  );
  const [showRowColumn, setShowRowColumn] = React.useState<IGridDetails[]>();
  const showDataCallback = React.useCallback((data: IGridDetails[]) => {
    setShowRowColumn(data);
  }, []);
  const { data: listGridData, isLoading: isGridLoading } = useQuery({
    enabled: formListData.tabularHeaderId > 0,
    queryKey: ["listGridData", formListData],
    queryFn: async () => {
      return await GetTabularTestLinesListEP(
        formListData.tabularHeaderId,
        1,
        5,
        true
      );
    },
  });
  const {
    data: formHeadersData,
    isLoading: isFormmLoading,
    isFetched: listFetch,
  } = useQuery({
    enabled:
      formListData.tabularHeaderId > 0 && formListData.testComponentId > 0,
    queryKey: ["listFormData", formListData],
    queryFn: async () => {
      return await GetTabularTestHeadersDetailsEP(
        formListData.tabularHeaderId,
        formListData.testComponentId,
        1,
        5,
        true
      );
    },
  });
  console.log("formHeadersData", formHeadersData);
  const {
    data: formData,
    isError: isFormError,
    isFetching: isFormFetching,
    isRefetching: isFormRefetching,
    isLoading: isFormLoading,
  } = useQuery({
    queryKey: ["TabularComponentFormDataKey"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      let res = await GetUserFormRuleEP("dms_test_components_tabular");
      if (res) {
        return res.data[0];
      } else {
        return {};
      }
    },
  });
  if (isFormError) {
    throw new CustomPageLoadError(
      "SERVER_ERROR",
      "E0001",
      "RegistrationFormDataQuery",
      "fds_patient_registration_form_section",
      null,
      "System error message",
      "Custom",
      "Oh no! Something went wrong."
    );
    // throw new Error();
  }

  const clearAll = async () => {
    await formDataRef.current?.crearAll();
    await gridDataRef.current?.crearAll();

    setFormListData({
      tabularHeaderId: 0,
      testComponentId: 0,
    });
    tabularHeaderId = 0;
    testComponentId = 0;
    setTotalGridRows(0);
  };

  const tabularListRefetch = async () => {
    await navRef?.current?.refresh();
  };
  React.useEffect(() => {
    if (testComponentId && tabularHeaderId) {
      setClearCheck(false);
    }
  }, [testComponentId, tabularHeaderId]);
  const segmentColValues:
    | ITabularComponentsFormTabs
    | undefined = React.useMemo(() => {
    const segmentValues: ITabularComponentsFormTabs = {};
    if (!isFormError && formData) {
      for (const [, value] of Object.entries(formData)) {
        if (Array.isArray(value)) {
          for (const f_tabs of value) {
            segmentValues[
              (f_tabs.tab_internal_control_id as unknown) as "tab_tabular_header"
            ] = f_tabs;
            for (const c_tabs of Object.entries(f_tabs)) {
              let ccl = new Map();
              if (Array.isArray(c_tabs[1])) {
                for (const f_ccl of c_tabs[1]) {
                  ccl.set(f_ccl.column_internal_control_id, f_ccl);
                }
                if (segmentValues) {
                  segmentValues[
                    (f_tabs?.tab_internal_control_id as unknown) as "tab_tabular_header"
                  ]!.columns = Object.fromEntries(ccl);
                }
              }
            }
          }
        }
      }
      return {
        ...(segmentValues as ITabularComponentsFormTabs),
        column_form_rule_id: formData?.column_form_rule_id as Number,
        form_name: formData?.form_name as string,
        display_name: formData?.display_name as string,
      } as ITabularComponentsFormTabs;
    }
  }, [formData]);

  const handleOnClick = async () => {
    setSectionProperties((prev) => ({
      ...prev,
      isSavingLoading: true,
    }));

    let formData = (await formDataRef?.current?.getData()) as IFData;
    console.log("formData----", formData);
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
    let gridData = (await gridDataRef?.current?.getData()) as IGData;
    console.log("gridData", gridData);
    if (
      !gridData ||
      gridData === undefined ||
      gridData === null ||
      gridData.validated === false
    ) {
      setSectionProperties((prev) => ({
        ...prev,
        isSavingLoading: false,
      }));
      return;
    }
    const request = {
      json_tabular_test_headers: JSON.stringify([formData.param]),
      json_tabular_test_lines: JSON.stringify(gridData.rowData),
      tabular_test_header_id: headerId || formListData?.tabularHeaderId,
      status: formData?.param?.status,
      location_id: 0,
      session_id: "string",
      installation_id: 1,
      org_id: 5,
      json_filter: "string",
      user_id: 0,
    };
    try {
      let res = await InsertUpdateTabularTestHeaderLinesEP(request);
      toast[res.action as "success"](res?.title);
      if (res.data?.tabular_test_header_id) {
        setHeaderId(res.data?.tabular_test_header_id);
      }
      tabularListRefetch();
    } catch (error) {
      toast.error("something went wrong");
    } finally {
      setSectionProperties((prev) => ({
        ...prev,
        isSavingLoading: false,
      }));
    }
  };
  function handleOnSubheaderButtonClick(
    flag: buttonCodes,
    value: string
  ): void {
    if (flag === "SAVE") {
      handleOnClick();
    } else if (flag === "NEW") {
      window.history.replaceState(null, "", window.location.pathname);
      clearAll();
      setClearCheck(true);
    }
  }

  const tab_tabular_details = segmentColValues?.tab_tabular_header;
  const gridItemCSS: SxProps = {
    display: "flex",
  };
  if (isFormLoading === true && isFormError === false) {
    return (
      <Loader1
        msg={isFormLoading === true ? "Loading..." : "Checking.."}
      ></Loader1>
    );
  }

  // const { data: listData, isLoading } = useQuery({
  //   queryKey: ["listKey"],
  //   queryFn: async () => {
  //     return await GetTabularTestHeadersListEP(true, 5, 1);
  //   },
  // });
  // const onHandleItemClick = React.useCallback(
  //   ({ tabularHeaderId, testComponentId }: Iids) => {
  //     setFormListData({ tabularHeaderId, testComponentId });
  //   },
  //   []
  // );

  return (
    <React.Fragment>
      {/* <Grid xs={12} sm={12} md={12}> */}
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
                  <Box about="fluidbox" sx={headerBoxFluid1CSS}></Box>
                  <ButtonContainer
                    handleOnSubheaderButtonClick={handleOnSubheaderButtonClick}
                  ></ButtonContainer>
                </Stack>
              </ActionContainer>
              {/* </Grid> */}
              {/* <Grid xs={12} sm={12} md={12}>
        <CommonSubheaderButton1
          P_label={tab_tabular_details?.tab_display_name_1}
          handleOnSubheaderButtonClick={handleOnSubheaderButtonClick}
          P_ButtonSet={
            {
              isSaveVisible: true,
              isNewVisible: true,
              isSaveLoading: sectionProperty.isSavingLoading
            }
          }
        >
        </CommonSubheaderButton1>
      </Grid> */}
              <Grid
                key={sectionProperty.sectionKey}
                container
                sx={{ ...containerSpacing1CSS }}
              >
                {segmentColValues?.tab_tabular_header?.tab_visibility && (
                  <Grid xs={12} sm={12} md={4}>
                    <Dms_test_components_tabular_form_segment
                      isFormLoading={isFormmLoading}
                      formData={formHeadersData?.data[0]}
                      previewTableCallback={previewTableCallback}
                      ref={formDataRef}
                      tab_tabular_details={segmentColValues?.tab_tabular_header}
                    ></Dms_test_components_tabular_form_segment>
                  </Grid>
                )}
                {segmentColValues?.tab_tabular_header_list?.tab_visibility && (
                  <Grid xs={12} sm={12} md={3.5}>
                    <Dms_test_components_tabular_form_list_segment
                      formListCallback={formListCallback}
                      tabularHeaderId={tabularHeaderId}
                      testComponentId={testComponentId}
                      ref={listDataRef}
                      tab_tabular_list_details={
                        segmentColValues?.tab_tabular_header_list
                      }
                      isTabularListLoading={isFormmLoading}
                    ></Dms_test_components_tabular_form_list_segment>
                  </Grid>
                )}
                {segmentColValues?.tab_tabular_header_preview
                  ?.tab_visibility && (
                  <Grid xs={12} sm={12} md={4.5}>
                    <Dms_test_components_tabular_preview_segment
                      ref={prevRef}
                      rowColumnCount={rowColumnCount}
                      showRowColumn={showRowColumn as IGridDetails[]}
                      tab_tabular_preview_details={
                        segmentColValues?.tab_tabular_header_preview
                      }
                    ></Dms_test_components_tabular_preview_segment>
                  </Grid>
                )}
                {segmentColValues?.tab_tabular_header_grid?.tab_visibility && (
                  <Grid xs={12} sm={12} md={12}>
                    <Dms_test_components_tabular_grid_segment
                      headerId={headerId}
                      tabularHeaderId={formListData.tabularHeaderId}
                      testComponentId={formListData?.testComponentId}
                      isGridLoading={isGridLoading}
                      gridData={listGridData?.data}
                      totalGridRows={totalGridRows}
                      ref={gridDataRef}
                      noOfRow={rowColumnCount?.noOfRows}
                      noOfCol={rowColumnCount?.noOfColumns}
                      rowposition={0}
                      columnposition={0}
                      gridListCallBack={showDataCallback}
                      tab_tabular_grid_details={
                        segmentColValues?.tab_tabular_header_grid
                      }
                    ></Dms_test_components_tabular_grid_segment>
                  </Grid>
                )}
              </Grid>
            </Stack>
          </ErrorBoundary>
          <NavigatorContainer>
            <ErrorBoundary fallback={<div>Something went wrong...!</div>}>
              <Dms_test_components_tabular_navigator_sgn
                ref={navRef}
                clearCheck={clearCheck}
                tabularHeaderId={tabularHeaderId}
                // onHandleItemClick={onHandleItemClick}
              ></Dms_test_components_tabular_navigator_sgn>
            </ErrorBoundary>
          </NavigatorContainer>
        </Stack>
      )}
    </React.Fragment>
  );
};
export default React.memo(Dms_test_components_tabular_section);
Dms_test_components_tabular_section.displayName =
  "Dms_test_components_tabular_section";
