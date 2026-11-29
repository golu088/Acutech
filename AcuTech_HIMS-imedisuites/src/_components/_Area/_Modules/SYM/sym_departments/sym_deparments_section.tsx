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
import Sym_deparments_segment, {
  ISymDepartmentInit,
} from "./sym_deparments_segment";
import Sym_departments_navigator_segment from "./sym_departments_navigator_segment";
import { useQuery } from "@tanstack/react-query";
import { GetUserFormRuleEP } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/SYM_FormsRulesWEB";
import Loader1 from "../../../../_Layouts/Loader1";
import { ISYmDepartmentsTabs } from "./ISym_departments_seg";
import { checkTransformCode } from "@acutech_utils/appConstants";
import { toast } from "react-toastify";
import {
  GetDepartmentDetailsEP,
  InsertUpdateDepartmentEP,
} from "@acutech_WEP_MASTER/SYM/sym_departmentsWEB/sym_departmentsWEB";
import { IPermissionData } from "@acutech_WEP_GLOBAL/SYM/sym_user_permissionsWEB/Isym_user_permissionsWEB";

interface Idata {
  isValidated?: boolean;
  param?: ISymDepartmentInit;
}
interface INavRef {
  reftech: () => Promise<void>;
}
interface IDepartmentRef {
  getData: () => Idata;
  clearAll: () => boolean;
}
interface Iprops {
  department_id?: number;
  userPermission?: IPermissionData;
}
const Sym_deparments_section = (props: Iprops) => {
  const [DepartmentId, setDepartmentId] = React.useState(props?.department_id);
  const [checkSelected, setCheckSelected] = React.useState<boolean>(false);
  const departmentRef = React?.useRef<IDepartmentRef>(null);
  const navRef = React.useRef<INavRef>(null);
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
    isNavigator: false,
  });
  const getPermission = React.useMemo(() => {
    return {
      add_allowed: props?.userPermission?.add_allowed ?? false,
      update_allowed: props?.userPermission?.update_allowed ?? false,
      delete_allowed: props?.userPermission?.delete_allowed ?? false,
      print_allowed_allowed: props?.userPermission?.print_allowed ?? false,
    };
  }, [props?.userPermission]);
  const {
    isLoading: isDetailsLoading,
    error: DetailsErrors,
    data: DepartmentData,
    refetch: Departmentdataref,
  } = useQuery({
    queryKey: ["DepartmentDetails", DepartmentId],
    enabled: Number(DepartmentId) > 0,
    refetchOnWindowFocus: false,
    queryFn: async () => {
      return await GetDepartmentDetailsEP(DepartmentId, true);
    },
  });
  React.useEffect(() => {
    const myEffectFun2 = async () => {
      if (props?.department_id && props?.department_id > 0) {
        setDepartmentId(props?.department_id);
        Departmentdataref();
      }
    };
    myEffectFun2();
  }, [props?.department_id]);
  React.useEffect(() => {
    if (DepartmentData?.data !== null && DepartmentData?.data) {
      setCheckSelected(false);
    }
  }, [DepartmentData?.data]);
  const refreshSaveApis = async () => {
    Departmentdataref();
    await navRef?.current?.reftech();
  };
  const handleOnSave = async () => {
    const vdata = await departmentRef?.current?.getData();
    const param = vdata?.param;
    let ddl_open_with_bill_category;
    if (
      param?.ddl_open_with_bill_category &&
      param?.ddl_open_with_bill_category.length > 0
    ) {
      ddl_open_with_bill_category =
        param?.ddl_open_with_bill_category?.toString();
    } else {
      ddl_open_with_bill_category = null;
    }
    console.log("data", {
      ...param,
      ddl_open_with_bill_category,
      txt_department_code: checkTransformCode(param?.txt_department_code),
    });
    const jsonobj = {
      json_department: JSON.stringify([
        {
          ...param,
          ddl_open_with_bill_category,
          txt_department_code: checkTransformCode(param?.txt_department_code),
        },
      ]),
      web_page_url: window.location.pathname.substring(1),
      status: true,
      user_id: 0,
      session_id: "string",
      language_id: 0,
      location_id: 0,
      installation_id: 1,
      org_id: 5,
      json_filter: "string",
    };

    try {
      setSectionProperties((prev) => ({ ...prev, isSavingLoading: true }));
      const res = await InsertUpdateDepartmentEP(jsonobj);
      toast[res.action as "success" | "error"](res?.title);
      setSectionProperties((prev) => ({
        ...prev,
        isSavingLoading: false,
        isNavigator: true,
      }));
      refreshSaveApis();
      if (res?.data[0]?.department_id > 0) {
        const newUrl = `/SYM/sym_departments?department_id=${res?.data[0]?.department_id}`;
        window.history.replaceState(null, "", newUrl);
      }
    } catch (error) {
      // toast.error("something went wrong!");s
    } finally {
      setSectionProperties((prev) => ({
        ...prev,
        isSavingLoading: false,
      }));
    }
  };
  const handleOnSubheaderButtonClick = async (
    flag: buttonCodes,
    value: string,
  ) => {
    if (flag === "SAVE") {
      handleOnSave();
    } else if (flag === "NEW") {
      window.history.replaceState(null, "", window.location.pathname);

      setSectionProperties((prev) => ({
        ...prev,
        isNewLoading: true,
        isNavigator: false,
      }));
      setDepartmentId(0);
      window.history.replaceState(null, "", window.location.pathname);
      await departmentRef?.current?.clearAll();
      setSectionProperties((prev) => ({
        ...prev,
        isNewLoading: false,
        isNavigator: false,
      }));
      setCheckSelected(true);
    }
  };

  const {
    isLoading: isFormLoading,
    error: formError,
    data: formData,
    isFetching: isFormFetching,
    isError: isFormError,
    isRefetching: isFormRefetching,
    refetch,
  } = useQuery({
    queryKey: ["sym_departmentsKey"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      let res = await GetUserFormRuleEP("sym_departments");

      if (res) {
        return res.data[0];
      } else {
        return {};
      }
    },
  });
  const segmentColValues: ISYmDepartmentsTabs | undefined =
    React.useMemo(() => {
      const segmentValues: ISYmDepartmentsTabs = {};

      if (!isFormError && formData) {
        for (const [key, value] of Object.entries(formData)) {
          if (Array.isArray(value)) {
            for (const f_tabs of value) {
              segmentValues[
                f_tabs.tab_internal_control_id as unknown as "tab_sym_departments"
              ] = f_tabs;

              for (const c_tabs of Object.entries(f_tabs)) {
                var ccl = new Map();
                if (Array.isArray(c_tabs[1])) {
                  for (const f_ccl of c_tabs[1]) {
                    ccl.set(f_ccl.column_internal_control_id, f_ccl);
                  }
                  if (segmentValues) {
                    segmentValues[
                      f_tabs?.tab_internal_control_id as unknown as "tab_sym_departments"
                    ]!.columns = Object.fromEntries(ccl);
                  }
                }
              }
            }
          }
        }

        return {
          ...(segmentValues as ISYmDepartmentsTabs),
          column_form_rule_id: formData?.column_form_rule_id as Number,
          form_name: formData?.form_name as string,
          display_name: formData?.display_name as string,
        } as ISYmDepartmentsTabs;
      }
    }, [formData]);

  const mDepartmentDetails = React.useMemo(() => {
    if (DepartmentData && DepartmentData.data) {
      const vDepartment = DepartmentData.data[0];
      console.log("mDepartmentDetails12", vDepartment);
      return {
        department_id: vDepartment?.department_id,
        ddl_department_group: vDepartment?.ddl_department_group,
        txt_department_code: vDepartment?.txt_department_code,
        txt_department_name: vDepartment?.txt_department_name,
        txt_department_display_name: vDepartment?.txt_department_display_name,
        ddl_price_drive: vDepartment?.ddl_price_drive,
        ddl_reference_department: vDepartment?.ddl_reference_department,
        ddl_open_with_bill_category:
          vDepartment?.ddl_open_with_bill_category?.split(","),
        swt_revenue_flag: vDepartment?.swt_revenue_flag,
        swt_inventory_flag: vDepartment?.swt_inventory_flag,
        swt_pathology_flag: vDepartment?.swt_pathology_flag,
        swt_radiology_flag: vDepartment?.swt_radiology_flag,
        swt_reporting_required: vDepartment?.swt_reporting_required,
        txt_description: vDepartment?.txt_description,
        swt_status: vDepartment?.swt_status,
      };
    }
  }, [DepartmentData?.data]);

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
                  isSaveVisible:
                    Number(DepartmentId) === 0 && getPermission?.add_allowed,
                  isSaveandNewVisible: true,
                  isNewLoading: sectionProperty.isNewLoading,
                  isSaveLoading: sectionProperty.isSavingLoading,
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
            {segmentColValues?.tab_sym_departments?.tab_visibility &&
              props?.userPermission &&
              props?.userPermission?.segment_list &&
              props?.userPermission?.segment_list?.find(
                (x: { segment_code?: string }) =>
                  x?.segment_code === "tab_departments_master",
              )?.segment_view_allowed && (
                <Grid sm={12} xs={12} md={12}>
                  <Sym_deparments_segment
                    ref={departmentRef}
                    segmentPermission={props?.userPermission}
                    refreshSaveApis={refreshSaveApis}
                    tab_sym_departments={segmentColValues?.tab_sym_departments}
                    mDepartmentDetails={mDepartmentDetails}
                    DepartmentId={Number(DepartmentId)}
                  />
                </Grid>
              )}
          </Grid>
        </Stack>
      </ErrorBoundary>
      <NavigatorContainer>
        <ErrorBoundary fallback={<div>Something went wrong...!</div>}>
          <Sym_departments_navigator_segment
            ref={navRef}
            sectionProperty={sectionProperty.isNavigator}
            checkSelected={checkSelected}
            DepartmentId={DepartmentId}
          />
        </ErrorBoundary>
      </NavigatorContainer>
    </Stack>
  );
};

export default React.memo(Sym_deparments_section);
Sym_deparments_section.displayName = "Sym_deparments_section";
