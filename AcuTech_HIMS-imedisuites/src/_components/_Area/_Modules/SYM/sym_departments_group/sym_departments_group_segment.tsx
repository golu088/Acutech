"use client";
import * as React from "react";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import { Button, Grid, Stack } from "@mui/joy";
import {
  containerSpacing2CSS,
  CSSTextStyleU1,
} from "@acutech_appearance/customStyle";
import InputRF from "@acutech_lib/InputRF";
import SwitchRF from "@acutech_lib/SwitchRF";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import AddIcon from "@mui/icons-material/Add";
import SaveIcon from "@mui/icons-material/Save";
import { iconSize_14px } from "@acutech_appearance/iconSize";
import { toast } from "react-toastify";
import { SVG_Department } from "../../../_Svgs/CustomSvg";
import { GetUserFormRuleEP } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/SYM_FormsRulesWEB";
import { useQuery } from "@tanstack/react-query";
import { ISymDepartmentGroupTabs } from "./ISym_departments_group_segment";
import Loader1 from "../../../../_Layouts/Loader1";
import * as allVs from "@acutech_utils/validationSchema";
import { IDepartmentGroup } from "@acutech_WEP_GLOBAL/SYM/sym_department_groupsWEB/Isym_department_groupsWEB";
import { InsertUpdateGroupDepartmentEP } from "@acutech_WEP_MASTER/SYM/sym_departmentsWEB/sym_departmentsWEB";
type AdditionalFieldType =
  | "DEPARTMENTGROUPCODE"
  | "DEPARTMENTGROUPNAME"
  | "DISPLAYNAME"
  | "DEPARTMENTGROUPHEAD"
  | "STATUS";
interface IProps {
  data?: IDepartmentGroup;
  handleOnClose: () => Promise<void>;
  currentDepartment?: (department_group_id: number) => void;
}
export interface IDepartmentGroupInit {
  department_group_id?: number;
  txt_department_group_code?: string | undefined;
  txt_department_group_name?: string | undefined;
  txt_department_group_display_name?: string | undefined;
  // txt_department_group_head_name?: string | undefined
  swt_department_group_status?: boolean;
}
const initValues: IDepartmentGroupInit = {
  department_group_id: 0,
  txt_department_group_code: "",
  txt_department_group_name: "",
  txt_department_group_display_name: "",
  // txt_department_group_head_name: "",
  swt_department_group_status: true,
};
const Sym_departments_group_segment = ({
  ref,
  ...props
}: IProps & {
  ref?: React.RefObject<unknown>;
}) => {
  const formMethods = useForm({
    defaultValues: initValues,
  });
  const [deaprtmentgroupId, setDepartmentgroupId] = React.useState<number>(0);
  const [segmentProperties, setSegmentProperty] = React.useState({
    isDisable: false,
    isLoading: false,
    isSaving: false,
    isRebind: false,
  });
  const {
    getValues,
    reset,
    handleSubmit,
    watch,
    setValue,
    formState: { isValid: fromIsValid },
  } = formMethods;
  const wtchgroupname = watch("txt_department_group_display_name");

  const {
    isLoading: isFormLoading,
    error: formError,
    data: formData,
    isFetching: isFormFetching,
    isError: isFormError,
    isRefetching: isFormRefetching,
    refetch,
  } = useQuery({
    queryKey: ["sym_departments_groupKey"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      let res = await GetUserFormRuleEP("sym_departments_group");

      if (res) {
        return res.data[0];
      } else {
        return {};
      }
    },
  });
  const segmentColValues: ISymDepartmentGroupTabs | undefined =
    React.useMemo(() => {
      const segmentValues: ISymDepartmentGroupTabs = {};

      if (!isFormError && formData) {
        for (const [key, value] of Object.entries(formData)) {
          if (Array.isArray(value)) {
            for (const f_tabs of value) {
              segmentValues[
                f_tabs.tab_internal_control_id as unknown as "tab_sym_department_group"
              ] = f_tabs;

              for (const c_tabs of Object.entries(f_tabs)) {
                var ccl = new Map();
                if (Array.isArray(c_tabs[1])) {
                  for (const f_ccl of c_tabs[1]) {
                    ccl.set(f_ccl.column_internal_control_id, f_ccl);
                  }
                  if (segmentValues) {
                    segmentValues[
                      f_tabs?.tab_internal_control_id as unknown as "tab_sym_department_group"
                    ]!.columns = Object.fromEntries(ccl);
                  }
                }
              }
            }
          }
        }

        return {
          ...(segmentValues as ISymDepartmentGroupTabs),
          column_form_rule_id: formData?.column_form_rule_id as Number,
          form_name: formData?.form_name as string,
          display_name: formData?.display_name as string,
        } as ISymDepartmentGroupTabs;
      }
    }, [formData]);
  const handleOnNew = () => {
    window.history.replaceState(null, "", window.location.pathname);
    setSegmentProperty({
      isDisable: false,
      isLoading: false,
      isSaving: false,
      isRebind: false,
    });
    setDepartmentgroupId(0);
    reset({ ...initValues });
  };
  React.useEffect(() => {
    if (deaprtmentgroupId > 0 && props?.currentDepartment) {
      props?.currentDepartment(Number(deaprtmentgroupId));
    }
  }, [deaprtmentgroupId]);

  React.useEffect(() => {
    if (Number(props?.data?.department_group_id) > 0) {
      setDepartmentgroupId(Number(props?.data?.department_group_id));
    }
  }, [props?.data?.department_group_id]);

  const saveUpdateDiseaseGroup = async (
    department_group_id: number | null,
    txt_department_group_code: string | undefined,
    txt_department_group_name: string | undefined,
    swt_department_group_status: boolean | undefined,
    txt_department_group_display_name: string | undefined,
  ) => {
    let jsonObj = {
      json_department_group: JSON.stringify([
        {
          department_group_id: department_group_id ?? 0,
          txt_department_group_code: txt_department_group_code,
          txt_department_group_name: txt_department_group_name,
          swt_department_group_status: swt_department_group_status,
          txt_department_group_display_name: txt_department_group_display_name,
        },
      ]),
      web_page_url: "string",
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
      setSegmentProperty((prev) => ({ ...prev, isSaving: true }));
      const res = await InsertUpdateGroupDepartmentEP(jsonObj);
      toast[res.action as "success" | "error" | "info" | "warning"](
        res?.title || "Operation completed",
      );
      const newDeptGroupId = res.data[0]?.department_group_id;
      if (newDeptGroupId > 0) {
        setValue("department_group_id", newDeptGroupId);
        setDepartmentgroupId(newDeptGroupId);
        setSegmentProperty((prev) => ({ ...prev, isRebind: true }));
      }
    } catch (error) {
      // console.error(error);
      // toast.error('Something went wrong!');
    } finally {
      setSegmentProperty((prev) => ({ ...prev, isSaving: false }));
    }
  };
  const handleOnSave = async () => {
    var param = initValues;
    await handleSubmit(
      async (param1: IDepartmentGroupInit) => {
        await saveUpdateDiseaseGroup(
          Number(param1.department_group_id ?? 0),
          param1.txt_department_group_code,
          param1.txt_department_group_name,
          param1.swt_department_group_status,
          param1.txt_department_group_display_name,
        );
      },
      (param: FieldErrors<IDepartmentGroupInit>) => {
        const fieldError = Object.keys(
          param,
        )[0] as unknown as IDepartmentGroupInit;
        const eProperty =
          fieldError as unknown as keyof FieldErrors<IDepartmentGroupInit>;
        toast.error(param[eProperty]?.message);
      },
    )();
    return param;
  };

  React.useEffect(() => {
    reset({
      department_group_id: props?.data?.department_group_id ?? 0,
      txt_department_group_name: props?.data?.department_group_name,
      txt_department_group_code: props?.data?.department_group_code,
      swt_department_group_status: props?.data?.status,
      txt_department_group_display_name:
        props?.data?.department_group_display_name,
    });
  }, [props?.data]);
  const tab_sym_department_group = segmentColValues?.tab_sym_department_group;
  const columns = segmentColValues?.tab_sym_department_group?.columns;
  const fieldValidations = React.useCallback(
    (Flag: AdditionalFieldType) => {
      const defaultReturn = undefined;
      switch (Flag) {
        case "DEPARTMENTGROUPCODE": {
          return columns?.txt_department_group_code?.column_visibility
            ? {
                ...allVs[
                  columns?.txt_department_group_code
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_department_group_code?.column_display_name_1,
                  columns?.txt_department_group_code?.column_not_null,
                ),
              }
            : defaultReturn;
        }
        case "DEPARTMENTGROUPNAME": {
          return columns?.txt_department_group_name?.column_visibility
            ? {
                ...allVs[
                  columns?.txt_department_group_name
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_department_group_name?.column_display_name_1,
                  columns?.txt_department_group_name?.column_not_null,
                ),
              }
            : defaultReturn;
        }
        case "DISPLAYNAME": {
          return columns?.txt_department_group_display_name?.column_visibility
            ? {
                ...allVs[
                  columns?.txt_department_group_display_name
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_department_group_display_name
                    ?.column_display_name_1,
                  columns?.txt_department_group_display_name?.column_not_null,
                ),
              }
            : defaultReturn;
        }
        case "DEPARTMENTGROUPHEAD": {
          return columns?.txt_department_group_head_name?.column_visibility
            ? {
                ...allVs[
                  columns?.txt_department_group_head_name
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_department_group_head_name
                    ?.column_display_name_1,
                  columns?.txt_department_group_head_name?.column_not_null,
                ),
              }
            : defaultReturn;
        }
        case "STATUS": {
          return columns?.swt_department_group_status?.column_visibility
            ? {
                ...allVs[
                  columns?.swt_department_group_status
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.swt_department_group_status?.column_display_name_1,
                  columns?.swt_department_group_status?.column_not_null,
                ),
              }
            : defaultReturn;
        }
      }
    },
    [columns],
  );
  if (isFormLoading === true && isFormError === false) {
    return (
      <Loader1
        msg={isFormLoading === true ? "Loading..." : "Checking.."}
      ></Loader1>
    );
  }
  return (
    <FormProvider {...formMethods}>
      <LayoutSet1
        title={tab_sym_department_group?.tab_display_name_1}
        subtitle={tab_sym_department_group?.tab_display_name_2}
        widgetIcon={<SVG_Department fontColor="#077263" />}
        toolbar={
          <Stack
            direction={"row"}
            spacing={2}
            justifyContent="center"
            alignItems="center"
            sx={{ display: "flex" }}
          >
            <Button
              onClick={handleOnNew}
              size="sm"
              variant="soft"
              color="primary"
              startDecorator={<AddIcon fontSize="small" />}
            >
              New
            </Button>

            <Button
              loading={segmentProperties.isSaving}
              onClick={handleOnSave}
              color="primary"
              startDecorator={<SaveIcon sx={{ ...iconSize_14px }} />}
            >
              {Number(deaprtmentgroupId) > 0 ? "Update" : "Save"}
            </Button>
          </Stack>
        }
      >
        <Grid container sx={{ ...containerSpacing2CSS }}>
          {columns?.txt_department_group_code?.column_visibility && (
            <Grid
              sm={4}
              xs={12}
              md={3}
              order={columns?.txt_department_group_code?.column_sequence_no}
            >
              <InputRF
                inputSx={CSSTextStyleU1}
                name="txt_department_group_code"
                rules={fieldValidations("DEPARTMENTGROUPCODE")}
                isRequired={columns?.txt_department_group_code?.column_not_null}
                label={
                  columns?.txt_department_group_code?.column_display_name_1
                }
                autoComplete="off"
                title={`${columns?.txt_department_group_code?.column_tool_tip}`}
              ></InputRF>
            </Grid>
          )}
          {columns?.txt_department_group_name?.column_visibility && (
            <Grid
              sm={4}
              xs={12}
              md={3}
              order={columns?.txt_department_group_name?.column_sequence_no}
            >
              <InputRF
                name="txt_department_group_name"
                onBlur={(event: React.BaseSyntheticEvent) => {
                  if (wtchgroupname === "") {
                    setValue(
                      "txt_department_group_display_name",
                      event.target.value,
                    );
                  }
                }}
                rules={fieldValidations("DEPARTMENTGROUPNAME")}
                isRequired={columns?.txt_department_group_name?.column_not_null}
                label={
                  columns?.txt_department_group_name?.column_display_name_1
                }
                autoComplete="off"
                title={`${columns?.txt_department_group_name?.column_tool_tip}`}
              ></InputRF>
            </Grid>
          )}
          {columns?.txt_department_group_display_name?.column_visibility && (
            <Grid
              sm={4}
              xs={12}
              md={3.5}
              order={
                columns?.txt_department_group_display_name?.column_sequence_no
              }
            >
              <InputRF
                name="txt_department_group_display_name"
                label={
                  columns?.txt_department_group_display_name
                    ?.column_display_name_1
                }
                autoComplete="off"
                title={`${columns?.txt_department_group_display_name?.column_tool_tip}`}
              ></InputRF>
            </Grid>
          )}
          {/* {columns?.txt_department_group_head_name?.column_visibility && (
                        <Grid sm={4} xs={12} md={4} order={columns?.txt_department_group_head_name?.column_sequence_no}>
                            <InputRF name="txt_department_group_head_name"
                                label={columns?.txt_department_group_head_name?.column_display_name_1}
                                title={`${columns?.txt_department_group_head_name?.column_tool_tip}`}>
                            </InputRF>
                        </Grid>
                    )} */}
          {columns?.swt_department_group_status?.column_visibility && (
            <Grid
              sm={2.5}
              xs={12}
              md={2.5}
              order={columns?.swt_department_group_status?.column_sequence_no}
            >
              <Stack direction={"column"} sx={{ display: "flex" }}>
                <FormLabelAT>
                  {columns?.swt_department_group_status?.column_display_name_1}
                </FormLabelAT>
                <SwitchRF
                  title={`${columns?.swt_department_group_status?.column_tool_tip}`}
                  sx={{ display: "flex", alignSelf: "start" }}
                  size="sm"
                  name="swt_department_group_status"
                  startDecorator="Inactive"
                  endDecorator="Active"
                />
              </Stack>
            </Grid>
          )}
        </Grid>
      </LayoutSet1>
    </FormProvider>
  );
};

export default React.memo(Sym_departments_group_segment);
Sym_departments_group_segment.displayName = "Sym_departments_group_segment";
