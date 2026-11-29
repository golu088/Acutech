"use client";
import * as React from "react";
import { Grid, Stack } from "@mui/joy";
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
import { ErrorBoundary } from "react-error-boundary";
import Sym_uom_conversion_master_navigator_segment from "./sym_uom_conversion_master_navigator_segment";
import Sym_uom_conversion_master_segment, {
  IUomConversionMastrDefault,
} from "./sym_uom_conversion_master_segment";
import Sym_uom_conversion_master_playground_segment from "./sym_uom_conversion_master_playground_segment";
import { useQuery } from "@tanstack/react-query";
import { GetUserFormRuleEP } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/SYM_FormsRulesWEB";
import { IUOMConversionMasterTabs } from "./Isym_uom_conversion_master_sec";
import Loader1 from "../../../../_Layouts/Loader1";
import { IPermissionData } from "@acutech_WEP_GLOBAL/SYM/sym_user_permissionsWEB/Isym_user_permissionsWEB";

interface IUOMConversionRef {
  getData: () => IUomConversionMastrDefault;
  clearAll: () => boolean;
}
interface IProps {
  userPermission?: IPermissionData;
}
const SYM_uom_conversion_master_section = (props: IProps) => {
  const uomConversionRef = React.useRef<IUOMConversionRef>(null);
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

  const [sectionProperty, setSectionProperties] = React.useState({
    isNewLoading: false,
    isSavingLoading: false,
    sectionKey: uuidv4(),
  });
  const handleOnSave = async () => {
    await uomConversionRef?.current?.getData();
    console.log("uomConversionRef", uomConversionRef?.current?.getData());
  };
  const handleOnSubheaderButtonClick = async (
    flag: buttonCodes,
    value: string,
  ) => {
    if (flag === "SAVE") {
      handleOnSave();
    } else if (flag === "NEW") {
      window.history.replaceState(null, "", window.location.pathname);
      await uomConversionRef?.current?.clearAll();
    }
  };

  const onHandleItemClick = React.useCallback(
    (pDiseaseID: number, index: number | null) => {
      // setDiseaseId(pDiseaseID);
      // setSelectNav(index)
    },
    [],
  );
  const {
    isLoading: isFormLoading,
    error: formError,
    data: formData,
    isFetching: isFormFetching,
    isError: isFormError,
    isRefetching: isFormRefetching,
    refetch,
  } = useQuery({
    queryKey: ["uomConversionMasterKey"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      let res = await GetUserFormRuleEP("sym_uom_conversion_master");

      if (res) {
        return res.data[0];
      } else {
        return {};
      }
    },
  });
  const getPermission = React.useMemo(() => {
    return {
      add_allowed: props?.userPermission?.add_allowed ?? false,
      update_allowed: props?.userPermission?.update_allowed ?? false,
      delete_allowed: props?.userPermission?.delete_allowed ?? false,
      print_allowed_allowed: props?.userPermission?.print_allowed ?? false,
    };
  }, [props?.userPermission]);
  const segmentColValues: IUOMConversionMasterTabs | undefined =
    React.useMemo(() => {
      const segmentValues: IUOMConversionMasterTabs = {};

      if (!isFormError && formData) {
        for (const [key, value] of Object.entries(formData)) {
          if (Array.isArray(value)) {
            for (const f_tabs of value) {
              segmentValues[
                f_tabs.tab_internal_control_id as unknown as "tab_uom_conversion_master"
              ] = f_tabs;

              for (const c_tabs of Object.entries(f_tabs)) {
                var ccl = new Map();
                if (Array.isArray(c_tabs[1])) {
                  for (const f_ccl of c_tabs[1]) {
                    ccl.set(f_ccl.column_internal_control_id, f_ccl);
                  }
                  if (segmentValues) {
                    segmentValues[
                      f_tabs?.tab_internal_control_id as unknown as "tab_uom_conversion_master"
                    ]!.columns = Object.fromEntries(ccl);
                  }
                }
              }
            }
          }
        }

        return {
          ...(segmentValues as IUOMConversionMasterTabs),
          column_form_rule_id: formData?.column_form_rule_id as Number,
          form_name: formData?.form_name as string,
          display_name: formData?.display_name as string,
        } as IUOMConversionMasterTabs;
      }
    }, [formData]);

  if (isFormLoading === true && isFormError === false) {
    return (
      <Loader1
        msg={isFormLoading === true ? "Loading..." : "Checking.."}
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
                  //   isSaveandNewVisible: true,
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
            {segmentColValues?.tab_uom_conversion_master?.tab_visibility && (
              <Grid sm={12} xs={12} md={12}>
                <Sym_uom_conversion_master_segment
                  ref={uomConversionRef}
                  tab_uom_conversion_master={
                    segmentColValues?.tab_uom_conversion_master
                  }
                />
              </Grid>
            )}
            {segmentColValues?.tab_uom_conversion_master_playground
              ?.tab_visibility && (
              <Grid sm={12} xs={12} md={12}>
                <Sym_uom_conversion_master_playground_segment
                  tab_uom_conversion_master_playground={
                    segmentColValues?.tab_uom_conversion_master_playground
                  }
                />
              </Grid>
            )}
          </Grid>
        </Stack>
      </ErrorBoundary>
      <NavigatorContainer>
        <ErrorBoundary fallback={<div>Something went wrong...!</div>}>
          <Sym_uom_conversion_master_navigator_segment />
        </ErrorBoundary>
      </NavigatorContainer>
    </Stack>
  );
};

export default React.memo(SYM_uom_conversion_master_section);
SYM_uom_conversion_master_section.displayName =
  "SYM_uom_conversion_master_section";
