"use client";
import * as React from "react";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import {
  Button,
  DialogActions,
  DialogContent,
  DialogTitle,
  Grid,
  IconButton,
  Modal,
  ModalClose,
  ModalDialog,
  Option,
  Sheet,
  Stack,
  Tooltip,
  useTheme,
} from "@mui/joy";
import SelectRF from "@acutech_lib/SelectRF";
import {
  containerSpacing1CSS,
  containerSpacing2CSS,
  CSSTextStyleU1,
  inputEndDecorator2CSS,
} from "@acutech_appearance/customStyle";
import AddIcon from "@mui/icons-material/Add";
import InputRF from "@acutech_lib/InputRF";
import SwitchRF from "@acutech_lib/SwitchRF";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import { toast } from "react-toastify";
import { v4 as uuidv4 } from "uuid";
import Sym_departments_group_segment from "../sym_departments_group/sym_departments_group_segment";
import Sym_departments_group_list_segment from "../sym_departments_group_list/sym_departments_group_list_segment";
import { SVG_Department } from "../../../_Svgs/CustomSvg";
import TextAreaRF from "@acutech_lib/TextAreaRF";
import { ISymDepartmentsTabDetails } from "./ISym_departments_seg";
import * as allVs from "@acutech_utils/validationSchema";
import { GetDepartmentGroupsEP } from "@acutech_WEP_GLOBAL/SYM/sym_department_groupsWEB/sym_department_groupsWEB";
import { useQuery } from "@tanstack/react-query";
import { GetQuickCodesEP } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/sym_quick_codesWEB";
import { IDepartmentGroup } from "@acutech_WEP_GLOBAL/SYM/sym_department_groupsWEB/Isym_department_groupsWEB";
import { GetDepartmentsEP } from "@acutech_WEP_GLOBAL/SYM/sym_departmentsWEB/sym_departmentsWEB";
import { GetBillingCategoriesEP } from "@acutech_WEP_GLOBAL/BMS/bms_billing_categoriesWEB/bms_billing_categories";
import { IBilling } from "@acutech_WEP_GLOBAL/BMS/bms_billing_categoriesWEB/Ibms_billing_categories";
import { useMediaQuery } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { iconSize_14px } from "@acutech_appearance/iconSize";
import UpdateButtonContainer, {
  buttonCodes,
} from "@acutech_CONTAINTER/UpdateButtonContainer";
import { InsertUpdateDepartmentEP } from "@acutech_WEP_MASTER/SYM/sym_departmentsWEB/sym_departmentsWEB";
import { checkTransformCode } from "@acutech_utils/appConstants";
import { IPermissionData } from "@acutech_WEP_GLOBAL/SYM/sym_user_permissionsWEB/Isym_user_permissionsWEB";
import Loader2 from "@acutech_LAYOUTS/Loader2";
import dynamic from "next/dynamic";
const Sym_department_group_popup_seg = dynamic(
  () => import("./sym_department_group_popup_seg"),
  {
    ssr: false,
    loading: () => (
      <Loader2
        size="small"
        msg="Loading Department Groups Data..."
        sx={{ position: "relative" }}
      />
    ),
  },
);
type AdditionalFieldType =
  | "DEPARTMENTGROUP"
  | "DEPARTMENTCODE"
  | "DEPARTMENTNAME"
  | "DISPLAYNAME"
  | "PRICEDRIVE"
  | "HEADNAME"
  | "OPENWITHFORM"
  | "REFERENCEDEPARTMENT"
  | "OPENWITHBILLCATEGORY"
  | "REVENUEFLAG"
  | "INVENTORYFLAG"
  | "PATHOLOGYFLAG"
  | "RADIOLOGYFLAG"
  | "REPORTINGREQUIRED"
  | "DESCRIPTION"
  | "STATUS";

interface IProps {
  tab_sym_departments: ISymDepartmentsTabDetails;
  mDepartmentDetails?: ISymDepartmentInit;
  refreshSaveApis: () => Promise<void>;
  DepartmentId: number;
  segmentPermission?: IPermissionData;
}
export interface ISymDepartmentInit {
  department_reference_id?: string;
  department_id?: number | null;
  ddl_department_group?: number | null;
  txt_department_code?: string | undefined;
  txt_department_name?: string | undefined;
  txt_department_display_name?: string | undefined;
  ddl_price_drive?: string | undefined;
  // txt_department_head_name?: string | undefined;
  // ddl_open_with_form?: string[] | undefined;
  ddl_reference_department?: string | undefined;
  ddl_open_with_bill_category?: string[];
  swt_revenue_flag?: boolean;
  swt_inventory_flag?: boolean;
  swt_pathology_flag?: boolean;
  swt_radiology_flag?: boolean;
  swt_reporting_required?: boolean;
  txt_description?: string;
  swt_status?: boolean;
}
const initValues: ISymDepartmentInit = {
  department_reference_id: uuidv4(),
  department_id: 0,
  ddl_department_group: null,
  txt_department_code: "",
  txt_department_name: "",
  txt_department_display_name: "",
  ddl_price_drive: "",
  // txt_department_head_name: "",
  // ddl_open_with_form: [],
  ddl_reference_department: "",
  ddl_open_with_bill_category: [],
  swt_revenue_flag: false,
  swt_inventory_flag: false,
  swt_pathology_flag: false,
  swt_radiology_flag: false,
  swt_reporting_required: false,
  txt_description: "",
  swt_status: true,
};
const Sym_deparments_segment = ({
  ref,
  ...props
}: IProps & {
  ref: React.RefObject<unknown>;
}) => {
  const tab_sym_departments = props?.tab_sym_departments;
  const columns = tab_sym_departments?.columns;
  const [open, setOpen] = React.useState<boolean>(false);
  const [groupData, setGroupData] = React.useState<IDepartmentGroup>();
  const formMethods = useForm({
    defaultValues: initValues,
  });
  const {
    getValues,
    reset,
    handleSubmit,
    watch,
    setValue,
    setFocus,
    formState: { isValid: fromIsValid },
  } = formMethods;
  const [validProperties, setValidProperties] = React.useState({
    isAction: "",
    isValid: true,
  });
  const [updateProperties, setupdateProperties] = React.useState({
    isDisable: false,
    isCancel: false,
    isEditing: false,
  });
  const [sectionProperties, setSectionProperties] = React.useState({
    isNewLoading: false,
    issaving: false,
    isNewLoading1: false,
    isSavingLoading1: false,
    isSavingLoading2: false,
    isNewLoading2: false,
    sectionKey: uuidv4(),
    isNavigator: false,
    isNavigator1: false,
    iscopy: false,
  });
  const wtchDisplayName = watch("txt_department_display_name");
  const [currentgroupId, setCurrentgroupId] = React.useState<number | null>(
    null,
  );
  const [stripe, setStripe] = React.useState("odd");
  const onEditGroup = React.useCallback((data: IDepartmentGroup) => {
    setGroupData(data);
  }, []);
  const UpdateButtonRef = React.useRef(null);
  React.useEffect(() => {
    if (Number(props?.DepartmentId) > 0) {
      setupdateProperties((prev) => ({
        ...prev,
        isDisable: true,
        isEditing: false,
      }));
    }
  }, [props?.DepartmentId]);
  const handleOnClose = async () => {
    setOpen(false);
    setGroupData(undefined);
    // setCurrentgroupId(null)
  };
  const { data: DepartmentGroup } = useQuery({
    queryKey: ["DepartmentGroupKey"],
    queryFn: async () => {
      return await GetDepartmentGroupsEP(0, true, 5, 1);
    },
  });
  const { data: CONSUMPTION } = useQuery({
    queryKey: ["CONSUMPTION_DEPARTMENTKey"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      const jsonFilter = {
        flag: "CONSUMPTION_DEPARTMENT",
      };
      return await GetDepartmentsEP(
        0,
        0,
        true,
        5,
        1,
        JSON.stringify(jsonFilter),
      );
    },
  });

  const { data: Billing } = useQuery({
    queryKey: ["billingkey"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      return await GetBillingCategoriesEP("bill_category", true, 5, 1, "");
    },
  });
  const DepartmentgroupId = React.useCallback(
    (department_group_id: number | null) => {
      setValue("ddl_department_group", department_group_id);
      handleOnClose();
    },
    [],
  );
  const segmentDisable = (
    disabled?: boolean,
    isCancel?: boolean,
    isEditing?: boolean,
  ) => {
    setupdateProperties((prev) => ({
      ...prev,
      isDisable: disabled ?? false,
      isCancel: isCancel ?? false,
      isEditing: isEditing ?? false,
    }));
  };
  const currentDepartment = React.useCallback((department_group_id: number) => {
    if (department_group_id > 0 && department_group_id !== null) {
      setCurrentgroupId(department_group_id);
      setValue("ddl_department_group", department_group_id);
      // setEditIndex(department_group_id);
      // islistReftch()
    }
  }, []);
  const { data: CODE } = useQuery({
    queryKey: ["Code"],
    queryFn: async () => {
      return await GetQuickCodesEP("PRICE_DRIVE", true, 5, 1);
    },
  });
  const getPermission = React.useMemo(() => {
    const segmentList =
      (props?.segmentPermission && props?.segmentPermission.segment_list) || [];

    const permission = segmentList.find(
      (segment: { segment_code?: string }) =>
        segment?.segment_code === "tab_departments_master",
    );
    return {
      add_allowed: permission?.segment_add_allowed ?? false,
      update_allowed: permission?.segment_update_allowed ?? false,
      delete_allowed: permission?.segment_delete_allowed ?? false,
      print_allowed_allowed: permission?.segment_print_allowed ?? false,
      cancel_allowed: permission?.segment_cancel_allowed ?? false,
    };
  }, [props?.segmentPermission]);
  React.useEffect(() => {
    setFocus("ddl_department_group");
    if (props?.mDepartmentDetails) {
      const vdepartment = props?.mDepartmentDetails;
      reset(vdepartment);
    }
  }, [props?.mDepartmentDetails]);
  React.useImperativeHandle(
    ref,
    () => ({
      getData: async () => {
        let isValidated = true;
        var param = initValues;
        await handleSubmit(
          (param1: ISymDepartmentInit) => {
            param = param1;
          },
          (param: FieldErrors<ISymDepartmentInit>) => {
            isValidated = false;
            const fieldError = Object.keys(
              param,
            )[0] as unknown as ISymDepartmentInit;
            const eProperty =
              fieldError as unknown as keyof FieldErrors<ISymDepartmentInit>;
            toast.error(param[eProperty]?.message);
          },
        )();
        return { isValidated, param };
      },
      clearAll: async () => {
        setupdateProperties((prev) => ({
          ...prev,
          isDisable: false,
          isEditing: false,
        }));
        setFocus("ddl_department_group");
        reset({ ...initValues });
      },
    }),
    [],
  );
  const fieldValidations = React.useCallback(
    (Flag: AdditionalFieldType) => {
      const defaultReturn = undefined;
      switch (Flag) {
        case "DEPARTMENTGROUP": {
          return columns?.ddl_department_group?.column_visibility
            ? {
                ...allVs[
                  columns?.ddl_department_group
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.ddl_department_group?.column_display_name_1,
                  columns?.ddl_department_group?.column_not_null,
                ),
              }
            : defaultReturn;
        }
        case "DEPARTMENTCODE": {
          return columns?.txt_department_code?.column_visibility
            ? {
                ...allVs[
                  columns?.txt_department_code
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_department_code?.column_display_name_1,
                  columns?.txt_department_code?.column_not_null,
                ),
              }
            : defaultReturn;
        }
        case "DEPARTMENTNAME": {
          return columns?.txt_department_name?.column_visibility
            ? {
                ...allVs[
                  columns?.txt_department_name
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_department_name?.column_display_name_1,
                  columns?.txt_department_name?.column_not_null,
                ),
              }
            : defaultReturn;
        }
        case "DISPLAYNAME": {
          return columns?.txt_department_display_name?.column_visibility
            ? {
                ...allVs[
                  columns?.txt_department_display_name
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_department_display_name?.column_display_name_1,
                  columns?.txt_department_display_name?.column_not_null,
                ),
              }
            : defaultReturn;
        }
        case "PRICEDRIVE": {
          return columns?.ddl_price_drive?.column_visibility
            ? {
                ...allVs[
                  columns?.ddl_price_drive
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.ddl_price_drive?.column_display_name_1,
                  columns?.ddl_price_drive?.column_not_null,
                ),
              }
            : defaultReturn;
        }
        case "HEADNAME": {
          return columns?.txt_department_head_name?.column_visibility
            ? {
                ...allVs[
                  columns?.txt_department_head_name
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_department_head_name?.column_display_name_1,
                  columns?.txt_department_head_name?.column_not_null,
                ),
              }
            : defaultReturn;
        }
        case "OPENWITHFORM": {
          return columns?.ddl_open_with_form?.column_visibility
            ? {
                ...allVs[
                  columns?.ddl_open_with_form
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.ddl_open_with_form?.column_display_name_1,
                  columns?.ddl_open_with_form?.column_not_null,
                ),
              }
            : defaultReturn;
        }
        case "REFERENCEDEPARTMENT": {
          return columns?.ddl_reference_department?.column_visibility
            ? {
                ...allVs[
                  columns?.ddl_reference_department
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.ddl_reference_department?.column_display_name_1,
                  columns?.ddl_reference_department?.column_not_null,
                ),
              }
            : defaultReturn;
        }
        case "OPENWITHBILLCATEGORY": {
          return columns?.ddl_open_with_bill_category?.column_visibility
            ? {
                ...allVs[
                  columns?.ddl_open_with_bill_category
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.ddl_open_with_bill_category?.column_display_name_1,
                  columns?.ddl_open_with_bill_category?.column_not_null,
                ),
              }
            : defaultReturn;
        }
        case "REVENUEFLAG": {
          return columns?.swt_revenue_flag?.column_visibility
            ? {
                ...allVs[
                  columns?.swt_revenue_flag
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.swt_revenue_flag?.column_display_name_1,
                  columns?.swt_revenue_flag?.column_not_null,
                ),
              }
            : defaultReturn;
        }
        case "INVENTORYFLAG": {
          return columns?.swt_inventory_flag?.column_visibility
            ? {
                ...allVs[
                  columns?.swt_inventory_flag
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.swt_inventory_flag?.column_display_name_1,
                  columns?.swt_inventory_flag?.column_not_null,
                ),
              }
            : defaultReturn;
        }
        case "PATHOLOGYFLAG": {
          return columns?.swt_pathology_flag?.column_visibility
            ? {
                ...allVs[
                  columns?.swt_pathology_flag
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.swt_pathology_flag?.column_display_name_1,
                  columns?.swt_pathology_flag?.column_not_null,
                ),
              }
            : defaultReturn;
        }
        case "RADIOLOGYFLAG": {
          return columns?.swt_radiology_flag?.column_visibility
            ? {
                ...allVs[
                  columns?.swt_radiology_flag
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.swt_radiology_flag?.column_display_name_1,
                  columns?.swt_radiology_flag?.column_not_null,
                ),
              }
            : defaultReturn;
        }
        case "REPORTINGREQUIRED": {
          return columns?.swt_reporting_required?.column_visibility
            ? {
                ...allVs[
                  columns?.swt_reporting_required
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.swt_reporting_required?.column_display_name_1,
                  columns?.swt_reporting_required?.column_not_null,
                ),
              }
            : defaultReturn;
        }
        case "DESCRIPTION": {
          return columns?.txt_description?.column_visibility
            ? {
                ...allVs[
                  columns?.txt_description
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_description?.column_display_name_1,
                  columns?.txt_description?.column_not_null,
                ),
              }
            : defaultReturn;
        }
        case "STATUS": {
          return columns?.swt_status?.column_visibility
            ? {
                ...allVs[
                  columns?.swt_status
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.swt_status?.column_display_name_1,
                  columns?.swt_status?.column_not_null,
                ),
              }
            : defaultReturn;
        }
      }
    },
    [columns],
  );
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down("md"));
  const handleOnUpdateClick = async () => {
    setSectionProperties((prev) => ({
      ...prev,
      isSavingLoading1: true,
    }));
    let isValidated = true;
    var param = initValues;
    await handleSubmit(
      (param1: ISymDepartmentInit) => {
        param = param1;
      },
      (param: FieldErrors<ISymDepartmentInit>) => {
        isValidated = false;
        const fieldError = Object.keys(
          param,
        )[0] as unknown as ISymDepartmentInit;
        const eProperty =
          fieldError as unknown as keyof FieldErrors<ISymDepartmentInit>;
        toast.error(param[eProperty]?.message);
      },
    )();
    if (param === undefined || param === null || !isValidated) {
      setSectionProperties((prev) => ({
        ...prev,
        isSavingLoading1: false,
      }));
      setupdateProperties((prev) => ({
        ...prev,
        isDisable: false,
        isEditing: true,
      }));

      return;
    }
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
    // console.log("jsonobj", jsonobj);
    try {
      setSectionProperties((prev) => ({ ...prev, isSavingLoading1: true }));
      const res = await InsertUpdateDepartmentEP(jsonobj);
      toast[res.action as "success" | "error"](res?.title || res?.error);
      if (res?.action === "success") {
        setSectionProperties((prev) => ({
          ...prev,
          isSavingLoading1: false,
          isNavigator: true,
          isNavigator1: true,
        }));
        setupdateProperties((prev) => ({
          ...prev,
          isDisable: true,
          isEditing: false,
        }));

        setValidProperties((x) => ({
          ...x,
          isValid: true,
          isAction: "success",
        }));
        //
        props?.refreshSaveApis();
      } else {
        setValidProperties((x) => ({
          ...x,
          isValid: false,
          isAction: "",
        }));
      }
    } catch (error) {
      toast.error("Something went wrong during update!");
    } finally {
      setSectionProperties((prev) => ({
        ...prev,
        isSavingLoading1: false,
      }));
    }
  };
  const handleOnSubheaderButtonClick = (flag: buttonCodes, value: string) => {
    if (flag === "UPDATE") {
      handleOnUpdateClick();
    }
  };

  return (
    <FormProvider {...formMethods}>
      <LayoutSet1
        title={tab_sym_departments?.tab_display_name_1}
        subtitle={tab_sym_departments?.tab_display_name_2}
        widgetIcon={<SVG_Department fontColor="#077263" />}
        toolbar={
          Number(props?.DepartmentId) > 0 && (
            <UpdateButtonContainer
              handleOnSubheaderButtonClick={handleOnSubheaderButtonClick}
              id={Number(props?.DepartmentId)}
              P_ButtonSet={{
                isUpdateVisible: getPermission?.add_allowed,
                isEditVisible: getPermission?.update_allowed ? true : false,
                // isEditVisible: true,
                isCancelVisible: getPermission?.cancel_allowed,
                isUpdateLoading: sectionProperties.isSavingLoading1,
                // isEditLoading: false,
                // isCancelLoading: false,
              }}
              is_Disable={segmentDisable}
              is_Valid={{
                valid: validProperties?.isValid,
                action: validProperties?.isAction,
              }}
              ref={UpdateButtonRef}
            ></UpdateButtonContainer>
          )
        }
      >
        <Grid container sx={{ ...containerSpacing2CSS }}>
          {columns?.ddl_department_group?.column_visibility && (
            <Grid
              sm={3}
              xs={12}
              md={3}
              order={columns?.ddl_department_group?.column_sequence_no}
            >
              <SelectRF
                name="ddl_department_group"
                disabled={updateProperties?.isDisable}
                rules={fieldValidations("DEPARTMENTGROUP")}
                isRequired={columns?.ddl_department_group?.column_not_null}
                label={columns?.ddl_department_group?.column_display_name_1}
                title={columns?.ddl_department_group?.column_tool_tip}
                endDecorator={
                  <IconButton sx={inputEndDecorator2CSS}>
                    <Tooltip title="add" variant="soft">
                      <AddIcon
                        onClick={() => setOpen(true)}
                        sx={iconSize_14px}
                      />
                    </Tooltip>
                  </IconButton>
                }
              >
                {DepartmentGroup?.data?.map(
                  (data: {
                    department_group_id: number;
                    department_group_name: string;
                  }) => (
                    <Option
                      key={data.department_group_id}
                      value={data.department_group_id}
                    >
                      {data.department_group_name}
                    </Option>
                  ),
                )}
              </SelectRF>
            </Grid>
          )}
          {columns?.txt_department_code?.column_visibility && (
            <Grid
              sm={3}
              xs={12}
              md={3}
              order={columns?.txt_department_code?.column_sequence_no}
            >
              <InputRF
                inputSx={CSSTextStyleU1}
                name="txt_department_code"
                rules={fieldValidations("DEPARTMENTCODE")}
                isRequired={columns?.txt_department_code?.column_not_null}
                label={columns?.txt_department_code?.column_display_name_1}
                title={`${columns?.txt_department_code?.column_tool_tip}`}
                disabled={updateProperties?.isDisable}
              ></InputRF>
            </Grid>
          )}
          {columns?.txt_department_name?.column_visibility && (
            <Grid
              sm={3}
              xs={12}
              md={3}
              order={columns?.txt_department_name?.column_sequence_no}
            >
              <InputRF
                name="txt_department_name"
                rules={fieldValidations("DEPARTMENTNAME")}
                onBlur={(event: React.BaseSyntheticEvent) => {
                  if (wtchDisplayName === "") {
                    setValue("txt_department_display_name", event.target.value);
                  }
                }}
                isRequired={columns?.txt_department_name?.column_not_null}
                label={columns?.txt_department_name?.column_display_name_1}
                title={`${columns?.txt_department_name?.column_tool_tip}`}
                disabled={updateProperties?.isDisable}
              ></InputRF>
            </Grid>
          )}
          {columns?.txt_department_display_name?.column_visibility && (
            <Grid
              sm={3}
              xs={12}
              md={3}
              order={columns?.txt_department_display_name?.column_sequence_no}
            >
              <InputRF
                name="txt_department_display_name"
                label={
                  columns?.txt_department_display_name?.column_display_name_1
                }
                title={`${columns?.txt_department_display_name?.column_tool_tip}`}
                disabled={updateProperties?.isDisable}
              ></InputRF>
            </Grid>
          )}
          {columns?.ddl_price_drive?.column_visibility && (
            <Grid
              sm={3}
              xs={12}
              md={4}
              order={columns?.ddl_price_drive?.column_sequence_no}
            >
              <SelectRF
                name="ddl_price_drive"
                label={columns?.ddl_price_drive?.column_display_name_1}
                title={`${columns?.ddl_price_drive?.column_tool_tip}`}
                disabled={updateProperties?.isDisable}
              >
                <Option value="">--Select--</Option>
                {CODE?.data?.map(
                  (data: {
                    quick_code_value_id: number;
                    code: string;
                    value: string;
                  }) => (
                    <Option key={data.quick_code_value_id} value={data.code}>
                      {data.value}
                    </Option>
                  ),
                )}
              </SelectRF>
            </Grid>
          )}
          {/* {columns?.txt_department_head_name?.column_visibility && (
                        <Grid sm={3} xs={12} md={3} order={columns?.txt_department_head_name?.column_sequence_no}>
                            <InputRF name="txt_department_head_name"
                                label={columns?.txt_department_head_name?.column_display_name_1}
                                title={`${columns?.txt_department_head_name?.column_tool_tip}`}
                            ></InputRF>
                        </Grid>
                    )} */}
          {/* {columns?.ddl_open_with_form?.column_visibility && (
                        <Grid sm={3} xs={12} md={3} order={columns?.ddl_open_with_form?.column_sequence_no}>
                            <SelectRF name="ddl_open_with_form"
                                label={columns?.ddl_open_with_form?.column_display_name_1}
                                title={`${columns?.ddl_open_with_form?.column_tool_tip}`}
                                multiple
                            ></SelectRF>
                        </Grid>
                    )} */}
          {columns?.ddl_reference_department?.column_visibility && (
            <Grid
              sm={3}
              xs={12}
              md={4}
              order={columns?.ddl_reference_department?.column_sequence_no}
            >
              <SelectRF
                name="ddl_reference_department"
                label={columns?.ddl_reference_department?.column_display_name_1}
                title={`${columns?.ddl_reference_department?.column_tool_tip}`}
                disabled={updateProperties?.isDisable}
              >
                <Option value="">--Select--</Option>
                {CONSUMPTION?.data?.map(
                  (data: {
                    department_id: number;
                    department_code: string;
                    department_name: string;
                  }) => (
                    <Option key={data.department_id} value={data.department_id}>
                      {data.department_name}
                    </Option>
                  ),
                )}
              </SelectRF>
            </Grid>
          )}
          {columns?.ddl_open_with_bill_category?.column_visibility && (
            <Grid
              sm={3.5}
              xs={12}
              md={4}
              order={columns?.ddl_open_with_bill_category?.column_sequence_no}
            >
              <SelectRF
                name="ddl_open_with_bill_category"
                label={
                  columns?.ddl_open_with_bill_category?.column_display_name_1
                }
                title={`${columns?.ddl_open_with_bill_category?.column_tool_tip}`}
                multiple
                disabled={updateProperties?.isDisable}
              >
                {/* <Option value={[]} >--Select--</Option> */}
                {Billing?.data?.map((data: IBilling) => (
                  <Option key={data.billing_category_id} value={data.code}>
                    {data.description}
                  </Option>
                ))}
              </SelectRF>
            </Grid>
          )}
          {columns?.swt_revenue_flag?.column_visibility && (
            <Grid
              sm={1.6}
              xs={4}
              md={2}
              order={columns?.swt_revenue_flag?.column_sequence_no}
            >
              <Stack direction={"column"} sx={{ display: "flex" }}>
                <FormLabelAT>
                  {columns?.swt_revenue_flag?.column_display_name_1}
                </FormLabelAT>
                <SwitchRF
                  disabled={updateProperties?.isDisable}
                  title={`${columns?.swt_revenue_flag?.column_tool_tip}`}
                  sx={{ display: "flex", alignSelf: "start" }}
                  size="sm"
                  name="swt_revenue_flag"
                />
              </Stack>
            </Grid>
          )}
          {columns?.swt_inventory_flag?.column_visibility && (
            <Grid
              sm={1.6}
              xs={4}
              md={2.5}
              order={columns?.swt_inventory_flag?.column_sequence_no}
            >
              <Stack direction={"column"} sx={{ display: "flex" }}>
                <FormLabelAT>
                  {columns?.swt_inventory_flag?.column_display_name_1}
                </FormLabelAT>
                <SwitchRF
                  disabled={updateProperties?.isDisable}
                  title={`${columns?.swt_inventory_flag?.column_tool_tip}`}
                  sx={{ display: "flex", alignSelf: "start" }}
                  size="sm"
                  name="swt_inventory_flag"
                />
              </Stack>
            </Grid>
          )}
          {columns?.swt_pathology_flag?.column_visibility && (
            <Grid
              sm={1.6}
              xs={4}
              md={2.5}
              order={columns?.swt_pathology_flag?.column_sequence_no}
            >
              <Stack direction={"column"} sx={{ display: "flex" }}>
                <FormLabelAT>
                  {columns?.swt_pathology_flag?.column_display_name_1}
                </FormLabelAT>
                <SwitchRF
                  disabled={updateProperties?.isDisable}
                  title={`${columns?.swt_pathology_flag?.column_tool_tip}`}
                  sx={{ display: "flex", alignSelf: "start" }}
                  size="sm"
                  name="swt_pathology_flag"
                />
              </Stack>
            </Grid>
          )}
          {columns?.swt_radiology_flag?.column_visibility && (
            <Grid
              sm={1.6}
              xs={4}
              md={2.5}
              order={columns?.swt_radiology_flag?.column_sequence_no}
            >
              <Stack direction={"column"} sx={{ display: "flex" }}>
                <FormLabelAT>
                  {columns?.swt_radiology_flag?.column_display_name_1}
                </FormLabelAT>
                <SwitchRF
                  disabled={updateProperties?.isDisable}
                  title={`${columns?.swt_radiology_flag?.column_tool_tip}`}
                  sx={{ display: "flex", alignSelf: "start" }}
                  size="sm"
                  name="swt_radiology_flag"
                />
              </Stack>
            </Grid>
          )}
          {columns?.swt_reporting_required?.column_visibility && (
            <Grid
              sm={2}
              xs={4}
              md={2.5}
              order={columns?.swt_reporting_required?.column_sequence_no}
            >
              <Stack direction={"column"} sx={{ display: "flex" }}>
                <FormLabelAT>
                  {columns?.swt_reporting_required?.column_display_name_1}
                </FormLabelAT>
                <SwitchRF
                  title={`${columns?.swt_reporting_required?.column_tool_tip}`}
                  sx={{ display: "flex", alignSelf: "start" }}
                  size="sm"
                  name="swt_reporting_required"
                  disabled={updateProperties?.isDisable}
                />
              </Stack>
            </Grid>
          )}
          {columns?.txt_description?.column_visibility && (
            <Grid
              sm={10}
              xs={12}
              md={10}
              order={columns?.txt_description?.column_sequence_no}
            >
              <TextAreaRF
                name="txt_description"
                label={`${columns?.txt_description?.column_display_name_1}`}
                title={`${columns?.txt_description?.column_tool_tip}`}
                disabled={updateProperties?.isDisable}
              ></TextAreaRF>
            </Grid>
          )}
          {columns?.swt_status?.column_visibility && (
            <Grid
              sm={2}
              xs={12}
              md={2}
              order={columns?.swt_status?.column_sequence_no}
            >
              <Stack direction={"column"} sx={{ display: "flex" }}>
                <FormLabelAT>
                  {columns?.swt_status?.column_display_name_1}
                </FormLabelAT>
                <SwitchRF
                  disabled={updateProperties?.isDisable}
                  title={`${columns?.swt_status?.column_tool_tip}`}
                  sx={{ display: "flex", alignSelf: "start" }}
                  size="sm"
                  name="swt_status"
                  startDecorator="Inactive"
                  endDecorator="Active"
                />
              </Stack>
            </Grid>
          )}
        </Grid>
      </LayoutSet1>
      <Modal open={open} onClose={handleOnClose}>
        <ModalDialog
          size="sm"
          layout={fullScreen ? "fullscreen" : "center"}
          sx={{
            maxWidth: 800,
            width: "100%",
            ":root": {
              "--Card-padding": "0px",
            },
          }}
        >
          <Sym_department_group_popup_seg
            groupData={groupData}
            handleOnClose={handleOnClose}
            currentDepartment={currentDepartment}
            onEditGroup={onEditGroup}
            DepartmentgroupId={DepartmentgroupId}
            currentgroupId={Number(currentgroupId)}
          />
        </ModalDialog>
      </Modal>
    </FormProvider>
  );
};

export default React.memo(Sym_deparments_segment);
Sym_deparments_segment.displayName = "Sym_deparments_segment";
