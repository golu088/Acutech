"use client";
import * as React from "react";
import { Grid, Stack } from "@mui/joy";
import Hcs_disease_form_segment from "./hcs_disease_form_segment";
import Hcs_disease_list_segment from "../hcs_disease_list/hcs_disease_list_segment";
import { QueryObserverResult, useQuery } from "@tanstack/react-query";
import { GetUserFormRuleEP } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/SYM_FormsRulesWEB";
import {
  IDiseaseFormTabs,
  IDiseaseSectionProps,
} from "./Ihcs_disease_form_section";
import { IDiseaseGroupListTabs } from "../hcs_disease_group_list/Ihcs_disease_group_list_section";
import { IGroupDiseaseFormTabs } from "../hcs_disease_group_form/Ihcs_disease_form_group_section";
import {
  IDiseaseListData,
  IDiseaseListTabs,
} from "../hcs_disease_list/Ihcs_disease_list_section";
import { useForm } from "react-hook-form";
import ActionContainer from "../../../_Containers/ActionContainer";
import ButtonContainer, {
  buttonCodes,
} from "../../../_Containers/ButtonContainer";
import {
  containerSpacing1CSS,
  headerStackFluid1CSS,
} from "@acutech_appearance/customStyle";
import { v4 as uuidv4 } from "uuid";
import NavigatorContainer from "../../../_Containers/NavigatorContainer";
import Hcs_disease_form_navigator_sgm from "./hcs_disease_form_navigator_sgm";
import Loader1 from "../../../../_Layouts/Loader1";
import { CustomPageLoadError } from "@acutech_utils/uErrors/CustomPageLoadError";
import { ErrorBoundary } from "react-error-boundary";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";
type IDiseaseRef = {
  submitData(): JSON;
  clearAll(): boolean;
};
interface IRefetchDiseaseListRef {
  getData: () => Promise<QueryObserverResult<IDiseaseListData, Error>>;
}
const HCS_disease_form_section = ({
  disease_id,
  userPermission,
}: IDiseaseSectionProps) => {
  const { SessionUser, isAuthLoading } = useCheckAuthentication();
  const diseaseRef = React.useRef<IDiseaseRef>(null);
  const [selectNav, setSelectNav] = React.useState<number | null>(null);
  const refetchDiseaseListRef = React.useRef<IRefetchDiseaseListRef>(null);
  const [diseaseId, setDiseaseId] = React.useState(0);
  const formMethods = useForm({});
  const {
    getValues,
    reset,
    handleSubmit,
    watch,
    setValue,
    formState: { isValid: fromIsValid },
  } = formMethods;

  const [segmentProperties, setSegmentProperty] = React.useState({
    isDisable: false,
    isLoading: false,
    isSaving: false,
    isUpdate: false,
  });
  const {
    isLoading: isFormLoading,
    error: formError,
    data: formData,
    isFetching: isdetailsFetching,
    isError: isFormError,
    refetch,
  } = useQuery({
    queryKey: ["DiseaseFormKey"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      let res = await GetUserFormRuleEP("hcs_disease");

      if (res) {
        return res.data[0];
      } else {
        return {};
      }
    },
  });

  const segmentColValues: IDiseaseFormTabs | undefined = React.useMemo(() => {
    const segmentValues: IDiseaseFormTabs = {};

    if (!isFormError && formData) {
      for (const [key, value] of Object.entries(formData)) {
        if (Array.isArray(value)) {
          for (const f_tabs of value) {
            segmentValues[
              (f_tabs.tab_internal_control_id as unknown) as "tab_disease"
            ] = f_tabs;

            for (const c_tabs of Object.entries(f_tabs)) {
              var ccl = new Map();
              if (Array.isArray(c_tabs[1])) {
                for (const f_ccl of c_tabs[1]) {
                  ccl.set(f_ccl.column_internal_control_id, f_ccl);
                }
                if (segmentValues) {
                  segmentValues[
                    (f_tabs?.tab_internal_control_id as unknown) as "tab_disease"
                  ]!.columns = Object.fromEntries(ccl);
                }
              }
            }
          }
        }
      }

      return {
        ...(segmentValues as IDiseaseFormTabs),
        column_form_rule_id: formData?.column_form_rule_id as Number,
        form_name: formData?.form_name as string,
        display_name: formData?.display_name as string,
      } as IDiseaseFormTabs;
    }
  }, [formData]);

  const {
    isLoading: isListLoading,
    error: ListError,
    data: listData,
    isFetching: isformFetching,
    refetch: listref,
    isError: isListError,
  } = useQuery({
    queryKey: ["disease_list"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      const res = await GetUserFormRuleEP("hcs_disease_list");

      if (res.data[0]) {
        return res.data[0];
      }
      return {};
    },
  });
  console.log("listData", listData);

  const segmentColValuesList:
    | IDiseaseListTabs
    | undefined = React.useMemo(() => {
    const segmentValues: IDiseaseListTabs = {
      tab_disease_list: undefined,
    };
    if (!isListError && listData) {
      for (const [key, value] of Object.entries(listData)) {
        if (Array.isArray(value)) {
          for (const f_tabs of value) {
            segmentValues[
              (f_tabs.tab_internal_control_id as unknown) as "tab_disease_list"
            ] = f_tabs;

            for (const c_tabs of Object.entries(f_tabs)) {
              var ccl = new Map();
              if (Array.isArray(c_tabs[1])) {
                for (const f_ccl of c_tabs[1]) {
                  ccl.set(f_ccl.column_internal_control_id, f_ccl);
                }

                segmentValues[
                  (f_tabs.tab_internal_control_id as unknown) as "tab_disease_list"
                ]!.columns = Object.fromEntries(ccl);
              }
            }
          }
        }
      }

      return {
        ...(segmentValues as IDiseaseListTabs),
        ...(segmentValues as IDiseaseListTabs),
        column_form_rule_id: listData?.column_form_rule_id,
        form_name: listData?.form_name,
        display_name: listData?.display_name,
      } as IDiseaseListTabs;
    }
  }, [listData]);

  const {
    isLoading: isGroupFormLoading,
    error: groupFormError,
    data: groupFormData,
    isFetching: isgroupFormFetching,
    isError: isgroupFormError,
    refetch: groupFormRefetch,
  } = useQuery({
    queryKey: ["DiseaseGroupFormKey"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      let res = await GetUserFormRuleEP("hcs_disease_group");

      if (res) {
        return res.data[0];
      } else {
        return {};
      }
    },
  });

  console.log("groupFormData", groupFormData);
  const segmentColValuesGroupForm:
    | IGroupDiseaseFormTabs
    | undefined = React.useMemo(() => {
    const segmentValues: IGroupDiseaseFormTabs = {};

    if (!isgroupFormError && groupFormData) {
      for (const [key, value] of Object.entries(groupFormData)) {
        if (Array.isArray(value)) {
          for (const f_tabs of value) {
            segmentValues[
              (f_tabs.tab_internal_control_id as unknown) as "tab_disease_group"
            ] = f_tabs;

            for (const c_tabs of Object.entries(f_tabs)) {
              var ccl = new Map();
              if (Array.isArray(c_tabs[1])) {
                for (const f_ccl of c_tabs[1]) {
                  ccl.set(f_ccl.column_internal_control_id, f_ccl);
                }
                if (segmentValues) {
                  segmentValues[
                    (f_tabs?.tab_internal_control_id as unknown) as "tab_disease_group"
                  ]!.columns = Object.fromEntries(ccl);
                }
              }
            }
          }
        }
      }

      return {
        ...(segmentValues as IGroupDiseaseFormTabs),
        column_form_rule_id: groupFormData?.column_form_rule_id as Number,
        form_name: groupFormData?.form_name as string,
        display_name: groupFormData?.display_name as string,
      } as IGroupDiseaseFormTabs;
    }
  }, [groupFormData]);

  const {
    isLoading: isGroupListLoading,
    error: groupListError,
    data: groupListData,
    isFetching: isgroupListFetching,
    isError: isgroupListError,
    refetch: groupListRefetch,
  } = useQuery({
    queryKey: ["disease_list_group"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      let formName = "hcs_disease_group_list";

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
      "DiseaseForm",
      "HCS_disease_form_section",
      null,
      "System error message",
      "Custom",
      "Oh no! Something went wrong.",
    );
  }

  const segmentColValuesGroupList:
    | IDiseaseGroupListTabs
    | undefined = React.useMemo(() => {
    const segmentValues: IDiseaseGroupListTabs = {};
    if (!isgroupListError && groupListData) {
      for (const [key, value] of Object.entries(groupListData)) {
        if (Array.isArray(value)) {
          for (const f_tabs of value) {
            segmentValues[
              (f_tabs.tab_internal_control_id as unknown) as "tab_disease_group_list"
            ] = f_tabs;

            for (const c_tabs of Object.entries(f_tabs)) {
              var ccl = new Map();
              if (Array.isArray(c_tabs[1])) {
                for (const f_ccl of c_tabs[1]) {
                  ccl.set(f_ccl.column_internal_control_id, f_ccl);
                }

                segmentValues[
                  (f_tabs.tab_internal_control_id as unknown) as "tab_disease_group_list"
                ]!.columns = Object.fromEntries(ccl);
              }
            }
          }
        }
      }

      return {
        ...(segmentValues as IDiseaseGroupListTabs),
        ...(segmentValues as IDiseaseGroupListTabs),
        column_form_rule_id: groupListData?.column_form_rule_id,
        form_name: groupListData?.form_name,
        display_name: groupListData?.display_name,
      } as IDiseaseGroupListTabs;
    }
  }, [groupListData]);
  const [sectionProperty, setSectionProperties] = React.useState({
    isNewLoading: false,
    isSavingLoading: false,
    sectionKey: uuidv4(),
  });
  const handleOnSave = async () => {
    await diseaseRef.current?.submitData();
  };

  const handleOnSubheaderButtonClick = async (
    flag: buttonCodes,
    value: string,
  ) => {
    if (flag === "SAVE") {
      const vSave = await handleOnSave();
      // await refetchDiseaseListRef?.current?.getData()
    } else if (flag === "NEW") {
      window.history.replaceState(null, "", window.location.pathname);
      diseaseRef.current?.clearAll();
      setSelectNav(null);
    }
  };
  const getPermission = React.useMemo(() => {
    return {
      add_allowed: userPermission?.add_allowed ?? false,
      update_allowed: userPermission?.update_allowed ?? false,
      delete_allowed: userPermission?.delete_allowed ?? false,
      print_allowed_allowed: userPermission?.print_allowed ?? false,
    };
  }, [userPermission]);
  const onHandleItemClick = React.useCallback(
    (pDiseaseID: number, index: number | null) => {
      setDiseaseId(pDiseaseID);
      setSelectNav(index);
    },
    [],
  );

  // if (isFormLoading === true && isFormError === false) {
  //     return <Loader1 msg={isFormLoading === true ? "Loading..." : "Checking.."}></Loader1>
  // }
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
    <Stack sx={{ flexDirection: "row", gap: "12px" }}>
      <ErrorBoundary fallback={<div>Something went wrong...!</div>}>
        <Stack sx={{ flexDirection: "column", gap: "12px" }}>
          <ActionContainer renderFilters={undefined} renderMain={undefined}>
            <Stack about="actionstack" sx={headerStackFluid1CSS}>
              <ButtonContainer
                P_ButtonSet={{
                  isNewVisible: true,
                  isSaveVisible: getPermission?.add_allowed,
                }}
                handleOnSubheaderButtonClick={handleOnSubheaderButtonClick}
              ></ButtonContainer>
            </Stack>
          </ActionContainer>
          <Grid
            key={sectionProperty.sectionKey}
            container
            sx={{ ...containerSpacing1CSS }}
          >
            {segmentColValues?.tab_disease?.tab_visibility && (
              <Grid sm={12} xs={12} md={12}>
                <Hcs_disease_form_segment
                  tab_disease={segmentColValues?.tab_disease}
                  tab_disease_group_form={
                    segmentColValuesGroupForm?.tab_disease_group
                  }
                  ref={diseaseRef}
                  tab_disease_group_list={
                    segmentColValuesGroupList?.tab_disease_group_list
                  }
                  disease_id={disease_id}
                ></Hcs_disease_form_segment>
              </Grid>
            )}
            <Grid sm={12} md={12} xs={12}>
              <Hcs_disease_list_segment
                ref={refetchDiseaseListRef}
                tab_disease_list={segmentColValuesList?.tab_disease_list}
              ></Hcs_disease_list_segment>
            </Grid>
          </Grid>
        </Stack>
      </ErrorBoundary>
      <NavigatorContainer>
        <ErrorBoundary fallback={<div>Something went wrong...!</div>}>
          <Hcs_disease_form_navigator_sgm
            ref={refetchDiseaseListRef}
            onHandleItemClick={onHandleItemClick}
            selectNav={selectNav}
          ></Hcs_disease_form_navigator_sgm>
        </ErrorBoundary>
      </NavigatorContainer>
    </Stack>
  );
};

export default React.memo(HCS_disease_form_section);
