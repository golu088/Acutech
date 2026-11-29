"use client";
import React from "react";
import Dms_test_components_tabular_list_segment from "./dms_test_components_tabular_list_segment";
import {
  ILoadings,
  ITabularComponentsListTabs,
} from "./Idms_test_components_tabular_list_section";
import { useQuery } from "@tanstack/react-query";
import { GetUserFormRuleEP } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/SYM_FormsRulesWEB";
import CommonSubheaderButton1, {
  buttonCodes,
} from "../../../../_Layouts/CommonSubheaderButton1";
import { Box, Button, Grid, List, Stack } from "@mui/joy";
import { useRouter } from "next/navigation";
import ReplayIcon from "@mui/icons-material/Replay";
import ActionContainer from "@acutech_CONTAINTER/ActionContainer";
import ButtonContainer from "@acutech_CONTAINTER/ButtonContainer";
import { v4 as uuidv4 } from "uuid";
import {
  containerSpacing1CSS,
  headerBoxFluid1CSS,
  headerStackFluid1CSS,
} from "@acutech_appearance/customStyle";
import Loader1 from "../../../../_Layouts/Loader1";
import { GetTabularTestHeadersListEP } from "@acutech_WEP_MASTER/DMS/dms_tabular_test_headersWEB/dms_tabular_test_headersWEB";
import { CustomPageLoadError } from "@acutech_utils/uErrors/CustomPageLoadError";
import { ErrorBoundary } from "react-error-boundary";

const Dms_test_components_tabular_list_section = () => {
  const [sectionProperty, setSectionProperties] = React.useState<ILoadings>({
    isNewLoading: false,
    isSavingLoading: false,
    sectionKey: uuidv4(),
  });
  const lRef = React.useRef<null>(null);
  const router = useRouter();
  const {
    isLoading: isFormListLoading,
    data: formListData,
    isError: isFormListError,
  } = useQuery({
    queryKey: ["TabularComponentListDataKey"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      let res = await GetUserFormRuleEP("dms_test_components_tabular_list");

      if (res) {
        console.log("llllll", res);
        return res.data[0];
      } else {
        return {};
      }
    },
  });
  if (isFormListError) {
    throw new CustomPageLoadError(
      "SERVER_ERROR",
      "E0001",
      "TabularComponentListDataQuery",
      "dms_test_components_tabular_list_section",
      null,
      "System error message",
      "Custom",
      "Oh no! Something went wrong."
    );
    // throw new Error();
  }
  const segmentColValues:
    | ITabularComponentsListTabs
    | undefined = React.useMemo(() => {
      const segmentValues: ITabularComponentsListTabs = {};
      if (!isFormListError && formListData) {
        for (const [, value] of Object.entries(formListData)) {
          if (Array.isArray(value)) {
            for (const f_tabs of value) {
              segmentValues[
                (f_tabs.tab_internal_control_id as unknown) as "tab_tabular_header_list"
              ] = f_tabs;
              for (const c_tabs of Object.entries(f_tabs)) {
                let ccl = new Map();
                if (Array.isArray(c_tabs[1])) {
                  for (const f_ccl of c_tabs[1]) {
                    ccl.set(f_ccl.column_internal_control_id, f_ccl);
                  }
                  if (segmentValues) {
                    segmentValues[
                      (f_tabs?.tab_internal_control_id as unknown) as "tab_tabular_header_list"
                    ]!.columns = Object.fromEntries(ccl);
                  }
                }
              }
            }
          }
        }
        return {
          ...(segmentValues as ITabularComponentsListTabs),
          column_form_rule_id: formListData?.column_form_rule_id as Number,
          form_name: formListData?.form_name as string,
          display_name: formListData?.display_name as string,
        } as ITabularComponentsListTabs;
      }
    }, [formListData]);
  const handleOnClick = () => {
    router.push("./dms_test_components_tabular");
  };
  function handleOnSubheaderButtonClick(
    flag: buttonCodes,
    value: string
  ): void {
    if (flag === "NEW") {
      handleOnClick();
    }
  }

  const {
    data: listData,
    isError: isListError,
    isLoading: isListLoading,
    isFetched: isFormListFetched,
    isFetching: isFormListFetching,
    isRefetching: isFormListRefetching,
  } = useQuery({
    queryKey: ["listKey"],
    queryFn: async () => {
      return await GetTabularTestHeadersListEP(true, "", 5, 1);
    },
  });

  const tab_tabular_list_details = segmentColValues?.tab_tabular_header_list;
  if (isFormListLoading === true && isFormListError === false) {
    return (
      <Loader1
        msg={isFormListLoading === true ? "Loading..." : "Checking.."}
      ></Loader1>
    );
  }
  return (
    <React.Fragment>
      {isListError ? (
        <Button
          sx={{ alignSelf: "center", my: 1, mx: 1 }}
          startDecorator={<ReplayIcon></ReplayIcon>}
          variant="soft"
          loading={isListLoading || isFormListFetching || isFormListRefetching}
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
                  <ButtonContainer
                    P_ButtonSet={{
                      isNewVisible: true,
                    }}
                    handleOnSubheaderButtonClick={handleOnSubheaderButtonClick}
                  ></ButtonContainer>
                </Stack>
              </ActionContainer>
              <Grid container sx={{ ...containerSpacing1CSS }}>
                <Grid sm={12}>
                  {segmentColValues?.tab_tabular_header_list
                    ?.tab_visibility && (
                      <Dms_test_components_tabular_list_segment
                        ref={lRef}
                        tab_tabular_list_details={
                          segmentColValues?.tab_tabular_header_list
                        }
                        listData={listData?.data}
                        isLoading={isListLoading}
                      ></Dms_test_components_tabular_list_segment>
                    )}
                </Grid>
              </Grid>
            </Stack>
          </ErrorBoundary>
        </Stack>
      )}
    </React.Fragment>
  );
};
export default React.memo(Dms_test_components_tabular_list_section);
Dms_test_components_tabular_list_section.displayName =
  "Dms_test_components_tabular_list_section";
