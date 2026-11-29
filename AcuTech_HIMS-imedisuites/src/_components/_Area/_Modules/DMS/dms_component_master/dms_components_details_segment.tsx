"use client";
import * as React from "react";
import {
  AutocompleteOption,
  Avatar,
  Box,
  Button,
  Grid,
  IconButton,
  ListItemDecorator,
  Modal,
  ModalClose,
  ModalDialog,
  Option,
  Stack,
} from "@mui/joy";
import NumbersIcon from "@mui/icons-material/Numbers";
import TextFieldsIcon from "@mui/icons-material/TextFields";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import InputRF from "@acutech_lib/InputRF";
import SelectRF from "@acutech_lib/SelectRF";
import AutoCompleteRF from "@acutech_lib/AutoCompleteRF";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import SwitchRF from "@acutech_lib/SwitchRF";
import { toast } from "react-toastify";
import * as allVs from "@acutech_utils/validationSchema";
import ScienceIcon from "@mui/icons-material/Science";
import ClickAwayListener from "react-click-away-listener";
import Diversity2Icon from "@mui/icons-material/Diversity2";
import GroupsIcon from "@mui/icons-material/Groups";
import {
  IAdditionalDetailsref,
  IBillingDepartment,
  IcomponentsDetails,
  IComponentsDetails,
  IDepartmentGroup,
  ILabDepartment,
  IOption,
  IPLLoadings,
  IProductFamily,
  ITestType,
} from "./Idms_components_master";
import ConfirmationNumberIcon from "@mui/icons-material/ConfirmationNumber";
import LayoutSet2 from "../../../../_Layouts/LayoutSet2";
import AddIcon from "@mui/icons-material/Add";
import {
  containerSpacing2CSS,
  inputEndDecorator2CSS,
} from "@acutech_appearance/customStyle";
import Dms_sample_type_popup_segment from "./dms_sample_type_popup_segment";
import Dms_lab_test_material_popup_segment from "./dms_lab_test_material_popup_segment";
import Dms_lab_test_method_popup_segment from "./dms_lab_test_method_popup_segment";
import SaveIcon from "@mui/icons-material/Save";
import { v4 as uuidv4 } from "uuid";
import { useQuery } from "@tanstack/react-query";
import { GetUserFormRuleEP } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/SYM_FormsRulesWEB";
import { IComponentDetailsFormTabs } from "./IDms_components_details";
import { GetProductFamiliesItemsEP } from "@acutech_WEP_GLOBAL/IMS/ims_product_familiesWEB/ims_product_families";
import { GetQuickCodesEP } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/sym_quick_codesWEB";
import { GetDepartmentGroupsEP } from "@acutech_WEP_GLOBAL/SYM/sym_department_groupsWEB/sym_department_groupsWEB";
import { GetAllBillingItemsWithUomEP } from "@acutech_WEP_GLOBAL/IMS/ims_itemsWEB/ims_itemsWEB";
import { GetDepartmentsEP } from "@acutech_WEP_GLOBAL/SYM/sym_departmentsWEB/sym_departmentsWEB";
import { GetTestCategoriesEP } from "@acutech_WEP_GLOBAL/DMS/dms_test_categoriesWEB/dms_test_categoriesWEB";
import { ApiBaseAddress } from "../../../../../_app_config/acutech_system_config";
import { vGlobalAPIPath } from "@acutech_WEP/Base/baseEndPoints";
import {
  GetTestComponentDetailsEP,
  InsertUpdateTestComponentsEP,
} from "@acutech_WEP_MASTER/DMS/dms_test_componentsWEB/dms_test_componentsWEB";
import Loader1 from "../../../../_Layouts/Loader1";
import { buttonCodes } from "@acutech_CONTAINTER/ButtonContainer";
import { IRefetchListRef } from "./dms_components_master_section";
import TableViewIcon from "@mui/icons-material/TableView";
import {
  SVG_Culture_Icon,
  SVG_Echo_test_Icon,
  SVG_Mammogram_test_Icon,
  SVG_MRI_Icon,
  SVG_Tabular_Icon,
  SVG_USG_Icon,
  SVG_XRay_Icon,
} from "../../../_Svgs/CustomSvg";
type AdditionalFieldType =
  | "COMPONENTCODE"
  | "TESTCOMPONENT"
  | "PROPDUCTFAIMILY"
  | "DEPARTMENT"
  | "BILLDEPARTMENT"
  | "LABDEPARTMENT"
  | "SHORTNAME"
  | "PRINTNAME"
  | "DISPLAYNAME"
  | "BILLINGITEM"
  | "LABTESTMETHOD"
  | "LABTESTMATERIAL"
  | "SAMPLETYPE"
  | "TESTTYPE"
  | "SEQUENCENO"
  | "MAXSUM"
  | "SCALEANDPRECISION";
interface IProps {
  printNameCB: (
    vPrintName?: string,
    vDisplayName?: string,
    vShortName?: string,
    vUseFormula?: boolean
  ) => void;
  handleOnSave?: () => Promise<false | undefined>;
  refetchListRef: React.MutableRefObject<IRefetchListRef | undefined>;
  segmentColValues: IComponentDetailsFormTabs | undefined;
  handleOnSubheaderButtonClick(flag: buttonCodes, value: string): void;
  test_component_id: number | null | undefined;
  testTypeCallback: (testType: string) => void;
  additonalRef: React.MutableRefObject<IAdditionalDetailsref | undefined>;
  flag: string | null;
}
const Dms_components_details = ({
  ref,
  ...props
}: IProps & {
  ref: React.RefObject<unknown>;
}) => {
  const initValues: IcomponentsDetails = {
    test_component_reference_id: uuidv4(),
    txt_test_component_code: "",
    txt_test_component: "",
    ddl_product_family_id: "",
    ddl_billing_department_id: 0,
    ddl_lab_department_id: "",
    txt_test_component_print_name: "",
    txt_test_component_display_name: "",
    txt_test_component_short_name: "",
    swt_existing_billing_item: false,
    atc_billing_item_id: { item_id: 0, item_name: "" },
    ddl_lab_test_method: "",
    ddl_lab_test_material: "",
    swt_sample_required: false,
    ddl_sample_type: "",
    txt_sequence_num: "",
    ddl_test_type: "",
    ddl_Scale_and_precision: "",
    swt_no_reference_range: false,
    ddl_department_group_id: "",
    txt_max_sum: "",
    swt_use_formula: false,
    test_component_group_reference_id: uuidv4(),
    test_component_group_club_reference_id: uuidv4(),
    test_component_id: 0,
    status_new: true,
  };
  const [shouldFocusError, setShouldFocusError] = React.useState<boolean>();
  const formMethods = useForm<IcomponentsDetails>({
    defaultValues: initValues,
    shouldFocusError: shouldFocusError,
  });
  const {
    handleSubmit,
    watch,
    setValue,
    clearErrors,
    reset,
    getValues,
    setFocus,
    formState: { isValid: fromIsValid },
  } = formMethods;

  const [isMethodModelOpen, setMethodModelOpen] = React.useState<boolean>(
    false
  );
  const [isMaterialModelOpen, setMaterialModelOpen] = React.useState<boolean>(
    false
  );
  const [isSampleTypeModelOpen, setSampleTypeModelOpen] = React.useState<
    boolean
  >(false);
  const isExistingBillingItem = watch("swt_existing_billing_item");
  const [sectionProperty, setSectionProperties] = React.useState<IPLLoadings>({
    isNewLoading: false,
    isSavingLoading: false,
  });

  const [resId, setResId] = React.useState<number | null | undefined>(0);
  const [test_component_id, setTest_component_id] = React.useState<
    number | null | undefined
  >(0);
  React.useEffect(() => {
    if (props?.test_component_id !== 0) {
      setResId(props?.test_component_id);
    } else if (resId !== 0 || resId !== null) {
      setResId(test_component_id);
    }
  }, [test_component_id, props?.test_component_id]);
  const testType = watch("ddl_test_type");
  const handleOnClick = async () => {
    let param;

    await handleSubmit((param1: IcomponentsDetails) => {
      param = {
        test_component_id: props.test_component_id,
        test_group_club_id:
          testType === "NUMERIC_CLUB" ? props.test_component_id : null,
        test_component_group_id:
          testType === "NUMERIC_GROUP" ? props.test_component_id : null,
        test_component_reference_id: uuidv4(),
        test_component_group_reference_id: uuidv4(),
        test_component_group_club_reference_id: uuidv4(),
        txt_test_component_code: param1.txt_test_component_code,
        txt_test_component: param1.txt_test_component,
        ddl_product_family_id: param1.ddl_product_family_id,
        ddl_billing_department_id: param1.ddl_billing_department_id,
        ddl_lab_department_id: param1.ddl_lab_department_id,
        txt_test_component_print_name: param1.txt_test_component_print_name,
        txt_test_component_display_name: param1.txt_test_component_display_name,
        txt_test_component_short_name: param1.txt_test_component_short_name,
        swt_existing_billing_item: param1.swt_existing_billing_item,
        atc_billing_item_id: Number(param1.atc_billing_item_id.item_id),
        ddl_lab_test_method: param1.ddl_lab_test_method,
        ddl_lab_test_material: param1.ddl_lab_test_material,
        swt_sample_required: param1.swt_sample_required,
        ddl_sample_type: param1.ddl_sample_type,
        txt_sequence_num: param1.txt_sequence_num,
        ddl_test_type: param1.ddl_test_type,
        ddl_Scale_and_precision: param1.ddl_Scale_and_precision,
        swt_no_reference_range: param1.swt_no_reference_range,
        ddl_department_group_id: param1.ddl_department_group_id,
        txt_max_sum: param1.txt_max_sum,
        swt_use_formula: param1.swt_use_formula,
        status_new: true,
      };
    })();
    console.log("paramparam", param);
    const request = {
      json_test_component: JSON.stringify([param]),
      json_Data: JSON.stringify([]),
      flag: `${testType ?? ""}`,
      web_page_url: window.location.pathname.substring(1),
      status: true,
      user_id: 0,
      session_id: "string",
      language_id: 0,
      location_id: 0,
      installation_id: 1,
      org_id: 5,
      json_filter: "string",
      json_additional_details: JSON.stringify([]),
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

  let nTestType;
  if (testType === "NUMERIC") {
    nTestType = true;
  }

  React.useEffect(() => {
    props.testTypeCallback(testType);
  }, [testType]);

  const {
    isLoading: isFormLoading,
    error: formError,
    data: formData,
    isFetching: isFormFetching,
    isError: isFormError,
    isRefetching: isFormRefetching,
  } = useQuery({
    queryKey: ["ComponentDetailsFormKey"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      let res = await GetUserFormRuleEP("component_details");

      if (res) {
        return res.data[0];
      } else {
        return {};
      }
    },
  });
  const { data: product_families } = useQuery({
    queryKey: ["productFamiliesDetailsKey"],
    refetchOnWindowFocus: false,
    queryFn: async () =>
      await GetProductFamiliesItemsEP("LABORATORY_ITEM", "{}", true, 5, 1),
  });
  const { data: test_type } = useQuery({
    queryKey: ["testTypeKey"],
    refetchOnWindowFocus: false,
    queryFn: async () => await GetQuickCodesEP("TEST_TYPE", true, 5, 1),
  });
  const { data: sampleType } = useQuery({
    queryKey: ["sampleTypeKey"],
    refetchOnWindowFocus: false,
    queryFn: async () =>
      await GetQuickCodesEP("PATHOLOGY_SAMPLE_TYPE", true, 5, 1),
  });
  const { data: scalePrecisionData } = useQuery({
    queryKey: ["scalePrecisionKey"],
    refetchOnWindowFocus: false,
    queryFn: async () =>
      await GetQuickCodesEP("PATHOLOGY_RESULT_TYPE", true, 5, 1),
  });

  // const { data: DepartmentGroup } = useQuery({
  //   queryKey: ["DepartmentGroupKey"],
  //   queryFn: async () => {
  //     return await GetDepartmentGroupsEP(0, true, 5, 1);
  //   },
  // });

  const { data: department_group } = useQuery({
    queryKey: ["DepartmentGroupKey"],
    queryFn: async () => {
      return await GetDepartmentGroupsEP(
        0,
        true,
        5,
        1,
        "LABORATORY",
        "Pathology,Radiology"
      );
    },
  });
  const ddl_department_group_idWatch = watch("ddl_department_group_id");
  const billDepartmentIdWatch = watch("ddl_billing_department_id");

  const {
    isLoading: isBillingItemsLoading,
    error: error,
    data: billingItemList,
    isFetching: isBillingItemsFetching,
    isError: isBillingItemsError,
  } = useQuery({
    queryKey: ["GetAllBillingItemsWithUom"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      return await GetAllBillingItemsWithUomEP(8, "", true, 5, 1);
    },
  });
  const {
    isLoading: billDepartmentLoading,
    data: billDepartment,
    isFetching: billDepartmentFetching,
    isError: billDepartmentError,
    refetch: billRefetch,
  } = useQuery({
    queryKey: ["billDepartmentKey", ddl_department_group_idWatch],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      return await GetDepartmentsEP(
        Number(ddl_department_group_idWatch),
        0,
        true,
        5,
        1
      );
    },
  });
  const { data: labDepartment } = useQuery({
    queryKey: ["labDepartmentKey", billDepartmentIdWatch],
    queryFn: async () => {
      return await GetTestCategoriesEP(
        0,
        Number(billDepartmentIdWatch),
        "",
        "",
        "",
        true,
        5,
        1
      );
    },
  });

  const { data: getTestComponentDetails, isLoading: loading } = useQuery({
    queryKey: ["getTestComponent", props?.test_component_id],
    queryFn: async () => {
      return await GetTestComponentDetailsEP(
        Number(props?.test_component_id),
        true,
        props.flag ?? ""
      );
    },
  });

  let columns = props?.segmentColValues?.tab_component_details?.columns;

  const fieldValidations = React.useCallback(
    (Flag: AdditionalFieldType) => {
      const defaultReturn = undefined;
      switch (Flag) {
        case "COMPONENTCODE": {
          return columns?.txt_test_component_code?.column_visibility &&
            columns?.txt_test_component_code?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_test_component_code
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_test_component_code?.column_display_name_1,
                  columns?.txt_test_component_code?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "TESTCOMPONENT": {
          return columns?.txt_test_component?.column_visibility &&
            columns?.txt_test_component?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_test_component
                    ?.column_validation_schema_name as "vsCheckSelect"
                ](
                  columns?.txt_test_component?.column_display_name_1,
                  columns?.txt_test_component?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "PROPDUCTFAIMILY": {
          return columns?.ddl_product_family_id?.column_visibility &&
            columns?.ddl_product_family_id?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.ddl_product_family_id
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.ddl_product_family_id?.column_display_name_1,
                  columns?.ddl_product_family_id?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "DEPARTMENT": {
          return columns?.ddl_department_group_id?.column_visibility &&
            columns?.ddl_department_group_id?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.ddl_department_group_id
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.ddl_department_group_id?.column_display_name_1,
                  columns?.ddl_department_group_id?.column_not_null
                ),
              }
            : defaultReturn;
        }

        case "BILLDEPARTMENT": {
          return columns?.ddl_billing_department_id?.column_visibility &&
            columns?.ddl_billing_department_id?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.ddl_billing_department_id
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.ddl_billing_department_id?.column_display_name_1,
                  columns?.ddl_billing_department_id?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "LABDEPARTMENT": {
          return columns?.ddl_lab_department_id?.column_visibility &&
            columns?.ddl_lab_department_id?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.ddl_lab_department_id
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.ddl_lab_department_id?.column_display_name_1,
                  columns?.ddl_lab_department_id?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "SHORTNAME": {
          return columns?.txt_test_component_short_name?.column_visibility &&
            columns?.txt_test_component_short_name
              ?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_test_component_short_name
                    ?.column_validation_schema_name as "vsCheckSelect"
                ](
                  columns?.txt_test_component_short_name?.column_display_name_1,
                  columns?.txt_test_component_short_name?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "BILLINGITEM": {
          return columns?.atc_billing_item_id?.column_visibility &&
            columns?.atc_billing_item_id?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.atc_billing_item_id
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.atc_billing_item_id?.column_display_name_1,
                  columns?.atc_billing_item_id?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "PRINTNAME": {
          return columns?.txt_test_component_print_name?.column_visibility &&
            columns?.txt_test_component_print_name
              ?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_test_component_print_name
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_test_component_print_name?.column_display_name_1,
                  columns?.txt_test_component_print_name?.column_not_null
                ),
              }
            : defaultReturn;
        }

        case "DISPLAYNAME": {
          return columns?.txt_test_component_display_name?.column_visibility &&
            columns?.txt_test_component_display_name
              ?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_test_component_display_name
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_test_component_display_name
                    ?.column_display_name_1,
                  columns?.txt_test_component_display_name?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "LABTESTMATERIAL": {
          return columns?.ddl_lab_test_material?.column_visibility &&
            columns?.ddl_lab_test_material?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.ddl_lab_test_material
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.ddl_lab_test_material?.column_display_name_1,
                  columns?.ddl_lab_test_material?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "LABTESTMETHOD": {
          return columns?.ddl_lab_test_method?.column_visibility &&
            columns?.ddl_lab_test_method?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.ddl_lab_test_method
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.ddl_lab_test_method?.column_display_name_1,
                  columns?.ddl_lab_test_method?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "SAMPLETYPE": {
          return columns?.ddl_sample_type?.column_visibility &&
            columns?.ddl_sample_type?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.ddl_sample_type
                    ?.column_validation_schema_name as "vsCheckSelect"
                ](
                  columns?.ddl_sample_type?.column_display_name_1,
                  columns?.ddl_sample_type?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "SEQUENCENO": {
          return columns?.txt_sequence_num?.column_visibility &&
            columns?.txt_sequence_num?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_sequence_num
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_sequence_num?.column_display_name_1,
                  columns?.txt_sequence_num?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "TESTTYPE": {
          return columns?.ddl_test_type?.column_visibility &&
            columns?.ddl_test_type?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.ddl_test_type
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.ddl_test_type?.column_display_name_1,
                  columns?.ddl_test_type?.column_not_null
                ),
              }
            : defaultReturn;
        }

        case "SCALEANDPRECISION": {
          return columns?.ddl_Scale_and_precision?.column_visibility &&
            columns?.ddl_Scale_and_precision?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.ddl_Scale_and_precision
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.ddl_Scale_and_precision?.column_display_name_1,
                  columns?.ddl_Scale_and_precision?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "MAXSUM": {
          return columns?.txt_max_sum?.column_visibility &&
            columns?.txt_max_sum?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_max_sum
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_max_sum?.column_display_name_1,
                  columns?.txt_max_sum?.column_not_null
                ),
              }
            : defaultReturn;
        }
      }
    },
    [columns]
  );

  React.useImperativeHandle(ref, () => ({
    getData: async (valid: boolean) => {
      let param;
      let isValidated = false;
      await handleSubmit(
        (param1: IcomponentsDetails) => {
          param = {
            test_component_id: props.test_component_id,
            test_component_group_id: null,
            test_group_club_id: null,
            test_component_reference_id: uuidv4(),
            test_component_group_reference_id: uuidv4(),
            test_component_group_club_reference_id: uuidv4(),
            txt_test_component_code: param1.txt_test_component_code,
            txt_test_component: param1.txt_test_component,
            ddl_product_family_id: param1.ddl_product_family_id,
            ddl_billing_department_id: param1.ddl_billing_department_id,
            ddl_lab_department_id: param1.ddl_lab_department_id,
            txt_test_component_print_name: param1.txt_test_component_print_name,
            txt_test_component_display_name:
              param1.txt_test_component_display_name,
            txt_test_component_short_name: param1.txt_test_component_short_name,
            swt_existing_billing_item: param1.swt_existing_billing_item,
            atc_billing_item_id: Number(param1.atc_billing_item_id.item_id),
            ddl_lab_test_method: param1.ddl_lab_test_method,
            ddl_lab_test_material: param1.ddl_lab_test_material,
            swt_sample_required: param1.swt_sample_required,
            ddl_sample_type: param1.ddl_sample_type,
            txt_sequence_num: param1.txt_sequence_num,
            ddl_test_type: param1.ddl_test_type,
            ddl_Scale_and_precision: param1.ddl_Scale_and_precision,
            swt_no_reference_range: param1.swt_no_reference_range,
            ddl_department_group_id: param1.ddl_department_group_id,
            txt_max_sum: param1.txt_max_sum,
            swt_use_formula: param1.swt_use_formula,
            status_new: true,
          };
        },
        (param: FieldErrors<IComponentsDetails>) => {
          isValidated = true;
          const fieldError = (Object.keys(
            param
          )[0] as unknown) as IComponentsDetails;
          const eProperty = (fieldError as unknown) as keyof FieldErrors<
            IComponentsDetails
          >;
          toast.error(param[eProperty]?.message);
        }
      )();
      return { param, isValidated };
    },
    clearAll: async () => {
      setFocus("ddl_product_family_id");
      setResId(0);
      reset({ ...initValues });
    },
  }));
  console.log("getTestComponentDetails", getTestComponentDetails);
  const samplRef = React.useRef<null>(null);
  let displayName = watch("txt_test_component_display_name");
  let printName = watch("txt_test_component_print_name");

  React.useEffect(() => {
    setFocus("ddl_product_family_id");
    if (getTestComponentDetails?.data) {
      if (billDepartment?.data?.length > 0 && labDepartment?.data?.length > 0) {
        reset({
          test_component_reference_id: uuidv4(),
          txt_test_component_code:
            getTestComponentDetails?.data[0]?.txt_test_component_code ?? "",
          txt_test_component:
            getTestComponentDetails?.data[0]?.txt_test_component ?? "",
          ddl_product_family_id:
            getTestComponentDetails?.data[0]?.ddl_product_family_id ?? "",
          ddl_billing_department_id:
            getTestComponentDetails?.data[0]?.ddl_billing_department_id ?? "",
          ddl_lab_department_id:
            getTestComponentDetails?.data[0]?.ddl_lab_department_id ?? "",
          txt_test_component_print_name:
            getTestComponentDetails?.data[0]?.txt_test_component_print_name ??
            "",
          txt_test_component_display_name:
            getTestComponentDetails?.data[0]?.txt_test_component_display_name ??
            "",
          txt_test_component_short_name:
            getTestComponentDetails?.data[0]?.txt_test_component_short_name ??
            "",
          swt_existing_billing_item:
            getTestComponentDetails?.data[0]?.swt_existing_billing_item ?? "",

          ddl_lab_test_method:
            getTestComponentDetails?.data[0]?.ddl_lab_test_method ?? "",
          ddl_lab_test_material:
            getTestComponentDetails?.data[0]?.ddl_lab_test_material ?? "",
          swt_sample_required: Boolean(
            getTestComponentDetails?.data[0]?.swt_sample_required
          ),
          atc_billing_item_id:
            getTestComponentDetails?.data[0].atc_billing_item_id,
          ddl_sample_type:
            getTestComponentDetails?.data[0]?.ddl_sample_type ?? "",
          txt_sequence_num:
            getTestComponentDetails?.data[0]?.txt_sequence_num ?? "",
          ddl_test_type: getTestComponentDetails?.data[0]?.ddl_test_type ?? "",
          ddl_Scale_and_precision:
            getTestComponentDetails?.data[0]?.ddl_Scale_and_precision ?? "",
          swt_no_reference_range:
            getTestComponentDetails?.data[0]?.swt_no_reference_range ?? "",
          ddl_department_group_id:
            getTestComponentDetails?.data[0]?.ddl_department_group_id ?? "",
          txt_max_sum: getTestComponentDetails?.data[0]?.txt_max_sum ?? "",
          swt_use_formula:
            getTestComponentDetails?.data[0]?.swt_use_formula ?? "",
        });
      }
    }
  }, [
    getTestComponentDetails?.data,
    props?.test_component_id,
    billDepartment?.data,
    labDepartment?.data,
  ]);
  const listDisplayName = watch("txt_test_component_display_name");
  const printlistName = watch("txt_test_component_print_name");
  const shortName = watch("txt_test_component_short_name");
  const onClickAway = async () => {
    React.startTransition(() => {
      const vData = getValues();
      props?.printNameCB(
        vData?.txt_test_component_print_name,
        vData?.txt_test_component_display_name,
        vData?.txt_test_component_short_name,
        vData?.swt_use_formula
      );
    });
  };

  if (isFormLoading === true && isFormError === false) {
    return (
      <Loader1
        msg={isFormLoading === true ? "Loading..." : "Checking..."}
      ></Loader1>
    );
  }
  const testTypeIcon = (test_type: string) => {
    if (test_type === "TABULAR") {
      return <SVG_Tabular_Icon fontColor="#007475" />;
    }
    if (test_type === "ECHO") {
      return <SVG_Echo_test_Icon fontColor="#077263"></SVG_Echo_test_Icon>;
    }
    if (test_type === "NUMERIC") {
      return <NumbersIcon sx={{ color: "#007475" }}></NumbersIcon>;
    }
    if (test_type === "NUMERIC_GROUP") {
      return <TableViewIcon sx={{ color: "#007475" }}></TableViewIcon>;
    }
    if (test_type === "NUMERIC_TEXT") {
      return <NumbersIcon sx={{ color: "#007475" }}></NumbersIcon>;
    }
    if (test_type === "GROUP_TYPE") {
      return <Diversity2Icon sx={{ color: "#007475" }}></Diversity2Icon>;
    }
    if (test_type === "MULTIPLE_GROUP_TYPE") {
      return <GroupsIcon sx={{ color: "#007475" }}></GroupsIcon>;
    }
    if (test_type === "NUMERIC_CLUB") {
      return (
        <ConfirmationNumberIcon
          sx={{ color: "#007475" }}
        ></ConfirmationNumberIcon>
      );
    }
    if (test_type === "MAMMOGRAM") {
      return (
        <SVG_Mammogram_test_Icon fontColor="#077263"></SVG_Mammogram_test_Icon>
      );
    }
    if (test_type === "MRI") {
      return <SVG_MRI_Icon fontColor="#077263"></SVG_MRI_Icon>;
    }
    if (test_type === "X_RAY") {
      return <SVG_XRay_Icon fontColor="#077263"></SVG_XRay_Icon>;
    }
    if (test_type === "CULTURE_TEST") {
      return <SVG_Culture_Icon fontColor="#077263"></SVG_Culture_Icon>;
    }
    if (test_type === "USG") {
      return <SVG_USG_Icon fontColor="#077263"></SVG_USG_Icon>;
    }
    if (test_type === "TEXT") {
      return <TextFieldsIcon sx={{ color: "#007475" }} />;
    }
    if (test_type === "CT_SCAN") {
      return <SVG_MRI_Icon fontColor="#077263"></SVG_MRI_Icon>;
    }
  };

  return (
    <ClickAwayListener onClickAway={onClickAway}>
      <FormProvider {...formMethods}>
        {props?.segmentColValues?.tab_component_details?.tab_visibility && (
          <LayoutSet2
            widgetIcon={<ScienceIcon sx={{ color: "#007475" }} />}
            expanded={true}
            isLoading={loading}
            toolbar={
              Number(props.test_component_id) > 0 && (
                <Box about="accordionToolbarContainer">
                  {
                    <Button
                      startDecorator={<SaveIcon />}
                      size="sm"
                      onClick={() => {
                        handleOnClick();
                      }}
                    >
                      {columns?.btn_save?.column_display_name_1}
                    </Button>
                  }
                </Box>
              )
            }
            title={
              props?.segmentColValues?.tab_component_details?.tab_display_name_1
            }
            subtitle=""
          >
            <Grid container direction={"row"}>
              <Grid container sx={containerSpacing2CSS}>
                {columns?.ddl_product_family_id?.column_visibility && (
                  <Grid
                    xs={12}
                    sm={12}
                    md={3}
                    sx={{
                      order:
                        columns?.ddl_product_family_id?.column_sequence_no + 1,
                    }}
                  >
                    <SelectRF
                      name={"ddl_product_family_id"}
                      title={
                        columns?.ddl_product_family_id?.column_tool_tip ?? ""
                      }
                      rules={fieldValidations("PROPDUCTFAIMILY")}
                      isRequired={
                        columns?.ddl_product_family_id?.column_not_null
                      }
                      tabIndex={
                        columns?.ddl_product_family_id?.column_sequence_no + 1
                      }
                      label={
                        columns?.ddl_product_family_id?.column_display_name_1
                      }
                      placeholder={
                        columns?.ddl_product_family_id?.column_place_holder !==
                        null
                          ? columns?.ddl_product_family_id?.column_place_holder
                          : ""
                      }
                    >
                      {product_families?.data?.map((item: IProductFamily) => (
                        <Option
                          key={item?.product_family_id}
                          value={item?.product_family_id}
                        >
                          {item?.product_family_name}
                        </Option>
                      ))}
                    </SelectRF>
                  </Grid>
                )}
                {columns?.ddl_test_type?.column_visibility && (
                  <Grid
                    xs={12}
                    sm={12}
                    md={3}
                    sx={{
                      order: columns?.ddl_test_type?.column_sequence_no + 1,
                    }}
                  >
                    <SelectRF
                      name={"ddl_test_type"}
                      title={columns?.ddl_test_type?.column_tool_tip ?? ""}
                      rules={fieldValidations("TESTTYPE")}
                      tabIndex={columns?.ddl_test_type?.column_sequence_no + 1}
                      isRequired={columns?.ddl_test_type?.column_not_null}
                      label={columns?.ddl_test_type?.column_display_name_1}
                      placeholder={
                        columns?.ddl_test_type?.column_place_holder !== null
                          ? columns?.ddl_test_type?.column_place_holder
                          : ""
                      }
                    >
                      {test_type?.data?.map((item: ITestType) => (
                        <Option
                          key={item?.quick_code_value_id}
                          value={item?.code}
                        >
                          <ListItemDecorator>
                            <Avatar size="sm">
                              {testTypeIcon(item?.code ?? "")}
                            </Avatar>
                          </ListItemDecorator>
                          {item?.description}
                        </Option>
                      ))}
                    </SelectRF>
                  </Grid>
                )}
                {columns?.txt_test_component_code?.column_visibility && (
                  <Grid
                    xs={12}
                    sm={12}
                    md={6}
                    sx={
                      testType === "NUMERIC_CLUB"
                        ? {
                            order: 4,
                          }
                        : testType === "NUMERIC_GROUP"
                        ? {
                            order: 4,
                          }
                        : testType === "MULTIPLE_GROUP_TYPE"
                        ? {
                            order: 4,
                          }
                        : {
                            order:
                              columns?.txt_test_component_code
                                ?.column_sequence_no + 1,
                          }
                    }
                  >
                    <InputRF
                      name={"txt_test_component_code"}
                      title={
                        testType === "NUMERIC_GROUP"
                          ? "Group Code"
                          : testType === "NUMERIC_CLUB"
                          ? "Club Code"
                          : testType === "MULTIPLE_GROUP_TYPE"
                          ? "Multiple Group Code"
                          : columns?.txt_test_component_code?.column_tool_tip ??
                            ""
                      }
                      tabIndex={
                        testType === "NUMERIC_CLUB"
                          ? 4
                          : testType === "NUMERIC_GROUP"
                          ? 4
                          : testType === "MULTIPLE_GROUP_TYPE"
                          ? 4
                          : columns?.txt_test_component_code
                              ?.column_sequence_no + 1
                      }
                      rules={fieldValidations("COMPONENTCODE")}
                      isRequired={
                        columns?.txt_test_component_code?.column_not_null
                      }
                      label={
                        testType === "NUMERIC_GROUP"
                          ? "Group Code"
                          : testType === "NUMERIC_CLUB"
                          ? "Club Code"
                          : testType === "MULTIPLE_GROUP_TYPE"
                          ? "Multiple Group Code"
                          : columns?.txt_test_component_code
                              ?.column_display_name_1
                      }
                      placeholder={
                        testType === "NUMERIC_GROUP"
                          ? "Group Code"
                          : testType === "NUMERIC_CLUB"
                          ? "Club Code"
                          : testType === "MULTIPLE_GROUP_TYPE"
                          ? "Multiple Group Code"
                          : columns?.txt_test_component_code
                              ?.column_place_holder ?? ""
                      }
                      onBlur={(event: React.BaseSyntheticEvent) => {
                        if (
                          Number(props?.test_component_id) === 0 &&
                          shortName === ""
                        ) {
                          setValue(
                            "txt_test_component_short_name",
                            event.target.value
                          );
                        }
                      }}
                    ></InputRF>
                  </Grid>
                )}
                {columns?.txt_test_component?.column_visibility && (
                  <Grid
                    xs={12}
                    sm={12}
                    md={6}
                    sx={
                      testType === "NUMERIC_CLUB"
                        ? {
                            order: 5,
                          }
                        : testType === "NUMERIC_GROUP"
                        ? {
                            order: 5,
                          }
                        : testType === "MULTIPLE_GROUP_TYPE"
                        ? {
                            order: 5,
                          }
                        : {
                            order:
                              columns?.txt_test_component?.column_sequence_no +
                              1,
                          }
                    }
                  >
                    <InputRF
                      name={"txt_test_component"}
                      title={
                        testType === "NUMERIC_GROUP"
                          ? "Group Name"
                          : testType === "NUMERIC_CLUB"
                          ? "Club Name"
                          : testType === "MULTIPLE_GROUP_TYPE"
                          ? "Multiple Group Name"
                          : columns?.txt_test_component?.column_tool_tip ?? ""
                      }
                      rules={fieldValidations("TESTCOMPONENT")}
                      isRequired={columns?.txt_test_component?.column_not_null}
                      label={
                        testType === "NUMERIC_GROUP"
                          ? "Group Name"
                          : testType === "NUMERIC_CLUB"
                          ? "Club Name"
                          : testType === "MULTIPLE_GROUP_TYPE"
                          ? "Multiple Group Name"
                          : columns?.txt_test_component?.column_display_name_1
                      }
                      tabIndex={
                        testType === "NUMERIC_CLUB"
                          ? 5
                          : testType === "NUMERIC_GROUP"
                          ? 5
                          : testType === "MULTIPLE_GROUP_TYPE"
                          ? 5
                          : columns?.txt_test_component?.column_sequence_no + 1
                      }
                      placeholder={
                        testType === "NUMERIC_GROUP"
                          ? "Group Name"
                          : testType === "NUMERIC_CLUB"
                          ? "Club Name"
                          : testType === "MULTIPLE_GROUP_TYPE"
                          ? "Multiple Group Name"
                          : columns?.txt_test_component?.column_place_holder ??
                            ""
                      }
                      onBlur={(event: React.BaseSyntheticEvent) => {
                        if (
                          Number(props?.test_component_id) === 0 &&
                          displayName === ""
                        ) {
                          setValue(
                            "txt_test_component_display_name",
                            event.target.value
                          );
                        }
                      }}
                    ></InputRF>
                  </Grid>
                )}
                {columns?.txt_test_component_display_name
                  ?.column_visibility && (
                  <Grid
                    xs={12}
                    sm={12}
                    md={6}
                    sx={
                      testType === "NUMERIC_CLUB"
                        ? {
                            order: 6,
                          }
                        : testType === "NUMERIC_GROUP"
                        ? {
                            order: 6,
                          }
                        : testType === "MULTIPLE_GROUP_TYPE"
                        ? {
                            order: 6,
                          }
                        : {
                            order:
                              columns?.txt_test_component_display_name
                                ?.column_sequence_no + 1,
                          }
                    }
                  >
                    <InputRF
                      name={"txt_test_component_display_name"}
                      rules={fieldValidations("DISPLAYNAME")}
                      tabIndex={
                        testType === "NUMERIC_CLUB"
                          ? 6
                          : testType === "NUMERIC_GROUP"
                          ? 6
                          : testType === "MULTIPLE_GROUP_TYPE"
                          ? 6
                          : columns?.txt_test_component_display_name
                              ?.column_sequence_no + 1
                      }
                      isRequired={
                        columns?.txt_test_component_display_name
                          ?.column_not_null
                      }
                      title={
                        columns?.txt_test_component_display_name
                          ?.column_tool_tip ?? ""
                      }
                      label={
                        columns?.txt_test_component_display_name
                          ?.column_display_name_1
                      }
                      placeholder={
                        columns?.txt_test_component_display_name
                          ?.column_place_holder !== null
                          ? columns?.txt_test_component_display_name
                              ?.column_place_holder
                          : ""
                      }
                      onBlur={(event: React.BaseSyntheticEvent) => {
                        if (
                          Number(props?.test_component_id) === 0 &&
                          printName === ""
                        ) {
                          setValue(
                            "txt_test_component_print_name",
                            event.target.value
                          );
                        }
                      }}
                    ></InputRF>
                  </Grid>
                )}
                {columns?.txt_test_component_print_name?.column_visibility && (
                  <Grid
                    xs={12}
                    sm={12}
                    md={6}
                    sx={
                      testType === "NUMERIC_CLUB"
                        ? {
                            order: 7,
                          }
                        : testType === "NUMERIC_GROUP"
                        ? {
                            order: 7,
                          }
                        : testType === "MULTIPLE_GROUP_TYPE"
                        ? {
                            order: 7,
                          }
                        : {
                            order:
                              columns?.txt_test_component_print_name
                                ?.column_sequence_no + 1,
                          }
                    }
                  >
                    <InputRF
                      name={"txt_test_component_print_name"}
                      title={
                        columns?.txt_test_component_print_name
                          ?.column_tool_tip ?? ""
                      }
                      tabIndex={
                        testType === "NUMERIC_CLUB"
                          ? 7
                          : testType === "NUMERIC_GROUP"
                          ? 7
                          : testType === "MULTIPLE_GROUP_TYPE"
                          ? 7
                          : columns?.txt_test_component_print_name
                              ?.column_sequence_no + 1
                      }
                      rules={fieldValidations("PRINTNAME")}
                      isRequired={
                        columns?.txt_test_component_print_name?.column_not_null
                      }
                      label={
                        columns?.txt_test_component_print_name
                          ?.column_display_name_1
                      }
                      placeholder={
                        columns?.txt_test_component_print_name
                          ?.column_place_holder !== null
                          ? columns?.txt_test_component_print_name
                              ?.column_place_holder
                          : ""
                      }
                    ></InputRF>
                  </Grid>
                )}
                {columns?.txt_test_component_short_name?.column_visibility && (
                  <Grid
                    xs={12}
                    sm={12}
                    md={6}
                    sx={
                      testType === "NUMERIC_CLUB"
                        ? {
                            order: 8,
                          }
                        : testType === "NUMERIC_GROUP"
                        ? {
                            order: 8,
                          }
                        : testType === "MULTIPLE_GROUP_TYPE"
                        ? {
                            order: 8,
                          }
                        : {
                            order:
                              columns?.txt_test_component_short_name
                                ?.column_sequence_no + 1,
                          }
                    }
                  >
                    <InputRF
                      name={"txt_test_component_short_name"}
                      title={
                        columns?.txt_test_component_short_name
                          ?.column_tool_tip ?? ""
                      }
                      tabIndex={
                        testType === "NUMERIC_CLUB"
                          ? 8
                          : testType === "NUMERIC_GROUP"
                          ? 8
                          : testType === "MULTIPLE_GROUP_TYPE"
                          ? 8
                          : columns?.txt_test_component_short_name
                              ?.column_sequence_no + 1
                      }
                      rules={fieldValidations("SHORTNAME")}
                      isRequired={
                        columns?.txt_test_component_short_name?.column_not_null
                      }
                      label={
                        columns?.txt_test_component_short_name
                          ?.column_display_name_1
                      }
                      placeholder={
                        columns?.txt_test_component_short_name
                          ?.column_place_holder !== null
                          ? columns?.txt_test_component_short_name
                              ?.column_place_holder
                          : ""
                      }
                    ></InputRF>
                  </Grid>
                )}
                {columns?.ddl_department_group_id?.column_visibility && (
                  <Grid
                    xs={12}
                    sm={12}
                    md={
                      testType === "NUMERIC_CLUB"
                        ? 3
                        : testType === "NUMERIC_GROUP"
                        ? 3
                        : testType === "MULTIPLE_GROUP_TYPE"
                        ? 3
                        : 5
                    }
                    sx={
                      testType === "NUMERIC_CLUB"
                        ? {
                            order: 9,
                          }
                        : testType === "NUMERIC_GROUP"
                        ? {
                            order: 9,
                          }
                        : testType === "MULTIPLE_GROUP_TYPE"
                        ? {
                            order: 9,
                          }
                        : {
                            order:
                              columns?.ddl_department_group_id
                                ?.column_sequence_no + 1,
                          }
                    }
                  >
                    <SelectRF
                      name={"ddl_department_group_id"}
                      title={
                        columns?.ddl_department_group_id?.column_tool_tip ?? ""
                      }
                      tabIndex={
                        testType === "NUMERIC_CLUB"
                          ? 9
                          : testType === "NUMERIC_GROUP"
                          ? 9
                          : testType === "MULTIPLE_GROUP_TYPE"
                          ? 9
                          : columns?.ddl_department_group_id
                              ?.column_sequence_no + 1
                      }
                      rules={fieldValidations("DEPARTMENT")}
                      isRequired={
                        columns?.ddl_department_group_id?.column_not_null
                      }
                      label={
                        columns?.ddl_department_group_id?.column_display_name_1
                      }
                      placeholder={
                        columns?.ddl_department_group_id
                          ?.column_place_holder !== null
                          ? columns?.ddl_department_group_id
                              ?.column_place_holder
                          : ""
                      }
                      onBlur={(event: React.BaseSyntheticEvent) => {
                        if (
                          Number(props?.test_component_id) === 0 &&
                          billDepartment?.data?.length === 1
                        ) {
                          setValue(
                            "ddl_billing_department_id",
                            billDepartment?.data[0]?.department_id
                          );
                        }
                      }}
                    >
                      {department_group?.data?.map((item: IDepartmentGroup) => (
                        <Option
                          key={item?.department_group_id}
                          value={item?.department_group_id}
                        >
                          {item?.department_group_name}
                        </Option>
                      ))}
                    </SelectRF>
                  </Grid>
                )}
                {columns?.ddl_lab_department_id?.column_visibility && (
                  <Grid
                    xs={12}
                    sm={12}
                    md={
                      testType === "NUMERIC_CLUB"
                        ? 3
                        : testType === "NUMERIC_GROUP"
                        ? 3
                        : testType === "MULTIPLE_GROUP_TYPE"
                        ? 3
                        : 4
                    }
                    sx={
                      testType === "NUMERIC_CLUB"
                        ? {
                            order: 10,
                          }
                        : testType === "NUMERIC_GROUP"
                        ? {
                            order: 10,
                          }
                        : testType === "MULTIPLE_GROUP_TYPE"
                        ? {
                            order: 10,
                          }
                        : {
                            order:
                              columns?.ddl_lab_department_id
                                ?.column_sequence_no + 1,
                          }
                    }
                  >
                    <SelectRF
                      name={"ddl_lab_department_id"}
                      title={
                        columns?.ddl_lab_department_id?.column_tool_tip ?? ""
                      }
                      rules={fieldValidations("LABDEPARTMENT")}
                      isRequired={
                        columns?.ddl_lab_department_id?.column_not_null
                      }
                      tabIndex={
                        testType === "NUMERIC_CLUB"
                          ? 10
                          : testType === "NUMERIC_GROUP"
                          ? 10
                          : testType === "MULTIPLE_GROUP_TYPE"
                          ? 10
                          : columns?.ddl_lab_department_id?.column_sequence_no +
                            1
                      }
                      label={
                        columns?.ddl_lab_department_id?.column_display_name_1
                      }
                      placeholder={
                        columns?.ddl_lab_department_id?.column_place_holder !==
                        null
                          ? columns?.ddl_lab_department_id?.column_place_holder
                          : ""
                      }
                    >
                      {labDepartment?.data?.map((item: ILabDepartment) => (
                        <Option
                          key={item?.test_category_id}
                          value={item?.test_category_id}
                        >
                          {item?.test_category_name}
                        </Option>
                      ))}
                    </SelectRF>
                  </Grid>
                )}
                {columns?.ddl_billing_department_id?.column_visibility && (
                  <Grid
                    xs={12}
                    sm={12}
                    md={
                      testType === "NUMERIC_CLUB"
                        ? 3
                        : testType === "NUMERIC_GROUP"
                        ? 3
                        : testType === "MULTIPLE_GROUP_TYPE"
                        ? 3
                        : 3
                    }
                    sx={
                      testType === "NUMERIC_CLUB"
                        ? {
                            order: 10,
                          }
                        : testType === "NUMERIC_GROUP"
                        ? {
                            order: 10,
                          }
                        : testType === "MULTIPLE_GROUP_TYPE"
                        ? {
                            order: 10,
                          }
                        : {
                            order:
                              columns?.ddl_billing_department_id
                                ?.column_sequence_no + 1,
                          }
                    }
                  >
                    <SelectRF
                      name={"ddl_billing_department_id"}
                      title={
                        columns?.ddl_billing_department_id?.column_tool_tip ??
                        ""
                      }
                      tabIndex={
                        testType === "NUMERIC_CLUB"
                          ? 11
                          : testType === "NUMERIC_GROUP"
                          ? 11
                          : testType === "MULTIPLE_GROUP_TYPE"
                          ? 11
                          : columns?.ddl_billing_department_id
                              ?.column_sequence_no + 1
                      }
                      rules={fieldValidations("BILLDEPARTMENT")}
                      isRequired={
                        columns?.ddl_billing_department_id?.column_not_null
                      }
                      label={
                        columns?.ddl_billing_department_id
                          ?.column_display_name_1
                      }
                      placeholder={
                        columns?.ddl_billing_department_id
                          ?.column_place_holder !== null
                          ? columns?.ddl_billing_department_id
                              ?.column_place_holder
                          : ""
                      }
                    >
                      {billDepartment?.data?.map((item: IBillingDepartment) => (
                        <Option
                          key={item?.department_id}
                          value={item?.department_id}
                        >
                          {item?.department_name}
                        </Option>
                      ))}
                    </SelectRF>
                  </Grid>
                )}

                {columns?.swt_existing_billing_item?.column_visibility && (
                  <Grid
                    xs={12}
                    sm={12}
                    md={2}
                    sx={
                      testType === "NUMERIC_CLUB"
                        ? {
                            order: 2,
                          }
                        : testType === "NUMERIC_GROUP"
                        ? {
                            order: 2,
                          }
                        : testType === "MULTIPLE_GROUP_TYPE"
                        ? {
                            order: 2,
                          }
                        : {
                            order:
                              columns?.swt_existing_billing_item
                                ?.column_sequence_no + 1,
                          }
                    }
                  >
                    <Stack direction={"column"} display={"flex"}>
                      <FormLabelAT>
                        {
                          columns?.swt_existing_billing_item
                            ?.column_display_name_1
                        }
                      </FormLabelAT>
                      <SwitchRF
                        sx={{ display: "flex", alignSelf: "start" }}
                        size="sm"
                        name="swt_existing_billing_item"
                        tabIndex={
                          testType === "NUMERIC_CLUB"
                            ? 11
                            : testType === "NUMERIC_GROUP"
                            ? 11
                            : testType === "MULTIPLE_GROUP_TYPE"
                            ? 11
                            : columns?.swt_existing_billing_item
                                ?.column_sequence_no + 1
                        }
                        startDecorator={
                          columns?.swt_existing_billing_item
                            ?.column_display_name_2
                        }
                        endDecorator={
                          columns?.swt_existing_billing_item
                            ?.column_display_name_3
                        }
                      ></SwitchRF>
                    </Stack>
                  </Grid>
                )}
                {columns?.atc_billing_item_id?.column_visibility && (
                  <Grid
                    xs={12}
                    sm={12}
                    md={3}
                    sx={
                      testType === "NUMERIC_CLUB"
                        ? {
                            order: 3,
                          }
                        : testType === "NUMERIC_GROUP"
                        ? {
                            order: 3,
                          }
                        : testType === "MULTIPLE_GROUP_TYPE"
                        ? {
                            order: 3,
                          }
                        : {
                            order:
                              columns?.atc_billing_item_id?.column_sequence_no +
                              1,
                          }
                    }
                  >
                    {isExistingBillingItem && (
                      <AutoCompleteRF
                        rules={fieldValidations("BILLINGITEM")}
                        isRequired={
                          columns?.atc_billing_item_id?.column_not_null
                        }
                        tabIndex={
                          testType === "NUMERIC_CLUB"
                            ? 11
                            : testType === "NUMERIC_GROUP"
                            ? 11
                            : testType === "MULTIPLE_GROUP_TYPE"
                            ? 11
                            : columns?.atc_billing_item_id?.column_sequence_no +
                              1
                        }
                        filterSelectedOptions={true}
                        name={"atc_billing_item_id"}
                        label={
                          columns?.atc_billing_item_id?.column_display_name_1
                        }
                        optionList={[]}
                        apiFn={() => {
                          return `${ApiBaseAddress}${vGlobalAPIPath}/v1/IMS/ims_items/GetAllBillingItemsWithUom?department_id=${Number(
                            billDepartmentIdWatch
                          )}&status=true&org_id=5&installation_id=1`;
                        }}
                        getOptionLabel={(option: IOption) =>
                          `${option.item_name}`
                        }
                        isOptionEqualToValue={(
                          option: IOption,
                          value: IOption
                        ) => option.item_name == String(value.item_id)}
                        renderOption={(
                          propss: Omit<
                            React.HTMLAttributes<HTMLLIElement>,
                            "color"
                          >,
                          option: IOption
                        ) => (
                          <AutocompleteOption {...propss} key={option.item_id}>
                            {option.item_name}
                          </AutocompleteOption>
                        )}
                        defaultValue={null}
                      ></AutoCompleteRF>
                    )}
                  </Grid>
                )}
                {columns?.ddl_lab_test_method?.column_visibility && (
                  <Grid
                    xs={12}
                    sm={12}
                    md={3}
                    sx={
                      testType === "NUMERIC_CLUB"
                        ? {
                            order: 12,
                          }
                        : testType === "NUMERIC_GROUP"
                        ? {
                            order: 12,
                          }
                        : testType === "MULTIPLE_GROUP_TYPE"
                        ? {
                            order: 12,
                          }
                        : {
                            order:
                              columns?.ddl_lab_test_method?.column_sequence_no +
                              1,
                          }
                    }
                  >
                    <SelectRF
                      name={"ddl_lab_test_method"}
                      tabIndex={
                        testType === "NUMERIC_CLUB"
                          ? 12
                          : testType === "NUMERIC_GROUP"
                          ? 12
                          : testType === "MULTIPLE_GROUP_TYPE"
                          ? 12
                          : columns?.ddl_lab_test_method?.column_sequence_no + 1
                      }
                      title={
                        columns?.ddl_lab_test_method?.column_tool_tip ?? ""
                      }
                      rules={fieldValidations("LABTESTMETHOD")}
                      isRequired={columns?.ddl_lab_test_method?.column_not_null}
                      label={
                        columns?.ddl_lab_test_method?.column_display_name_1
                      }
                      placeholder={
                        columns?.ddl_lab_test_method?.column_place_holder
                      }
                      endDecorator={
                        <IconButton
                          sx={inputEndDecorator2CSS}
                          onClick={() => setMethodModelOpen(true)}
                        >
                          <AddIcon fontSize="small"></AddIcon>
                        </IconButton>
                      }
                    >
                      {test_type?.data?.map((item: ITestType) => (
                        <Option
                          key={item?.quick_code_value_id}
                          value={item?.value}
                        >
                          {item?.description}
                        </Option>
                      ))}
                    </SelectRF>
                  </Grid>
                )}

                {columns?.ddl_lab_test_material?.column_visibility && (
                  <Grid
                    xs={12}
                    sm={12}
                    md={3}
                    sx={
                      testType === "NUMERIC_CLUB"
                        ? {
                            order: 13,
                          }
                        : testType === "NUMERIC_GROUP"
                        ? {
                            order: 13,
                          }
                        : testType === "MULTIPLE_GROUP_TYPE"
                        ? {
                            order: 13,
                          }
                        : {
                            order:
                              columns?.ddl_lab_test_material
                                ?.column_sequence_no + 1,
                          }
                    }
                  >
                    <SelectRF
                      name={"ddl_lab_test_material"}
                      rules={fieldValidations("LABTESTMATERIAL")}
                      isRequired={
                        columns?.ddl_lab_test_material?.column_not_null
                      }
                      tabIndex={
                        testType === "NUMERIC_CLUB"
                          ? 13
                          : testType === "NUMERIC_GROUP"
                          ? 13
                          : testType === "MULTIPLE_GROUP_TYPE"
                          ? 13
                          : columns?.ddl_lab_test_material?.column_sequence_no +
                            1
                      }
                      title={
                        columns?.ddl_lab_test_material?.column_tool_tip ?? ""
                      }
                      label={
                        columns?.ddl_lab_test_material?.column_display_name_1
                      }
                      placeholder={
                        columns?.ddl_lab_test_material?.column_place_holder !==
                        null
                          ? columns?.ddl_lab_test_material?.column_place_holder
                          : ""
                      }
                      endDecorator={
                        <IconButton
                          sx={inputEndDecorator2CSS}
                          //  size="sm"
                          onClick={() => setMaterialModelOpen(true)}
                        >
                          <AddIcon fontSize="small"></AddIcon>
                        </IconButton>
                      }
                    >
                      {test_type?.data?.map((item: ITestType) => (
                        <Option
                          key={item?.quick_code_value_id}
                          value={item?.code}
                        >
                          {item?.description}
                        </Option>
                      ))}
                    </SelectRF>
                  </Grid>
                )}
                {columns?.swt_sample_required?.column_visibility && (
                  <Grid
                    xs={12}
                    sm={12}
                    md={2}
                    sx={
                      testType === "NUMERIC_CLUB"
                        ? {
                            order: 14,
                          }
                        : testType === "NUMERIC_GROUP"
                        ? {
                            order: 14,
                          }
                        : testType === "MULTIPLE_GROUP_TYPE"
                        ? {
                            order: 14,
                          }
                        : {
                            order:
                              columns?.swt_sample_required?.column_sequence_no +
                              1,
                          }
                    }
                  >
                    <Stack direction={"column"} display={"flex"}>
                      <FormLabelAT>
                        {columns?.swt_sample_required?.column_display_name_1}
                      </FormLabelAT>
                      <SwitchRF
                        sx={{ display: "flex", alignSelf: "start" }}
                        size="sm"
                        name="swt_sample_required"
                        tabIndex={
                          testType === "NUMERIC_CLUB"
                            ? 14
                            : testType === "NUMERIC_GROUP"
                            ? 14
                            : testType === "MULTIPLE_GROUP_TYPE"
                            ? 14
                            : columns?.swt_sample_required?.column_sequence_no +
                              1
                        }
                        startDecorator={
                          columns?.swt_sample_required?.column_display_name_2
                        }
                        endDecorator={
                          columns?.swt_sample_required?.column_display_name_3
                        }
                      ></SwitchRF>
                    </Stack>
                  </Grid>
                )}
                {columns?.ddl_sample_type?.column_visibility && (
                  <Grid
                    xs={12}
                    sm={12}
                    md={3}
                    sx={
                      testType === "NUMERIC_CLUB"
                        ? {
                            order: 15,
                          }
                        : testType === "NUMERIC_GROUP"
                        ? {
                            order: 15,
                          }
                        : testType === "MULTIPLE_GROUP_TYPE"
                        ? {
                            order: 15,
                          }
                        : {
                            order:
                              columns?.ddl_sample_type?.column_sequence_no + 1,
                          }
                    }
                  >
                    <SelectRF
                      name={"ddl_sample_type"}
                      title={columns?.ddl_sample_type?.column_tool_tip ?? ""}
                      rules={fieldValidations("SAMPLETYPE")}
                      tabIndex={
                        testType === "NUMERIC_CLUB"
                          ? 15
                          : testType === "NUMERIC_GROUP"
                          ? 15
                          : testType === "MULTIPLE_GROUP_TYPE"
                          ? 15
                          : columns?.ddl_sample_type?.column_sequence_no + 1
                      }
                      isRequired={columns?.ddl_sample_type?.column_not_null}
                      label={columns?.ddl_sample_type?.column_display_name_1}
                      placeholder={
                        columns?.ddl_sample_type?.column_place_holder !== null
                          ? columns?.ddl_sample_type?.column_place_holder
                          : ""
                      }
                      endDecorator={
                        <IconButton
                          sx={inputEndDecorator2CSS}
                          size="sm"
                          onClick={() => setSampleTypeModelOpen(true)}
                        >
                          <AddIcon fontSize="small"></AddIcon>
                        </IconButton>
                      }
                    >
                      {sampleType?.data?.map((item: ITestType) => (
                        <Option
                          key={item?.quick_code_value_id}
                          value={item?.value}
                        >
                          {item?.description}
                        </Option>
                      ))}
                    </SelectRF>
                  </Grid>
                )}
                {columns?.txt_sequence_num?.column_visibility && (
                  <Grid
                    xs={12}
                    sm={12}
                    md={2}
                    sx={
                      testType === "NUMERIC_CLUB"
                        ? {
                            order: 16,
                          }
                        : testType === "NUMERIC_GROUP"
                        ? {
                            order: 16,
                          }
                        : testType === "MULTIPLE_GROUP_TYPE"
                        ? {
                            order: 16,
                          }
                        : {
                            order:
                              columns?.txt_sequence_num?.column_sequence_no + 1,
                          }
                    }
                  >
                    <InputRF
                      name={"txt_sequence_num"}
                      title={columns?.txt_sequence_num?.column_tool_tip ?? ""}
                      rules={fieldValidations("SEQUENCENO")}
                      tabIndex={
                        testType === "NUMERIC_CLUB"
                          ? 16
                          : testType === "NUMERIC_GROUP"
                          ? 16
                          : testType === "MULTIPLE_GROUP_TYPE"
                          ? 16
                          : columns?.txt_sequence_num?.column_sequence_no + 1
                      }
                      isRequired={columns?.txt_sequence_num?.column_not_null}
                      label={columns?.txt_sequence_num?.column_display_name_1}
                      placeholder={
                        columns?.txt_sequence_num?.column_place_holder !== null
                          ? columns?.txt_sequence_num?.column_place_holder
                          : ""
                      }
                    ></InputRF>
                  </Grid>
                )}

                {nTestType &&
                  columns?.swt_no_reference_range?.column_visibility && (
                    <Grid
                      xs={12}
                      sm={12}
                      md={3}
                      sx={
                        testType === "NUMERIC_CLUB"
                          ? {
                              order: 17,
                            }
                          : testType === "NUMERIC_GROUP"
                          ? {
                              order: 17,
                            }
                          : testType === "MULTIPLE_GROUP_TYPE"
                          ? {
                              order: 17,
                            }
                          : {
                              order:
                                columns?.swt_no_reference_range
                                  ?.column_sequence_no + 1,
                            }
                      }
                    >
                      <Stack
                        direction={"column"}
                        sx={{
                          display: "flex",
                        }}
                      >
                        <FormLabelAT>
                          {
                            columns?.swt_no_reference_range
                              ?.column_display_name_1
                          }
                        </FormLabelAT>
                        <SwitchRF
                          sx={{ display: "flex", alignSelf: "start" }}
                          size="sm"
                          tabIndex={
                            testType === "NUMERIC_CLUB"
                              ? 17
                              : testType === "NUMERIC_GROUP"
                              ? 17
                              : testType === "MULTIPLE_GROUP_TYPE"
                              ? 17
                              : columns?.swt_no_reference_range
                                  ?.column_sequence_no + 1
                          }
                          name="swt_no_reference_range"
                          startDecorator={
                            columns?.swt_no_reference_range
                              ?.column_display_name_2
                          }
                          endDecorator={
                            columns?.swt_no_reference_range
                              ?.column_display_name_3
                          }
                        ></SwitchRF>
                      </Stack>
                    </Grid>
                  )}
                {nTestType &&
                  columns?.ddl_Scale_and_precision?.column_visibility && (
                    <Grid
                      xs={12}
                      sm={12}
                      md={3}
                      sx={
                        testType === "NUMERIC_CLUB"
                          ? {
                              order: 18,
                            }
                          : testType === "NUMERIC_GROUP"
                          ? {
                              order: 18,
                            }
                          : testType === "MULTIPLE_GROUP_TYPE"
                          ? {
                              order: 18,
                            }
                          : {
                              order:
                                columns?.ddl_Scale_and_precision
                                  ?.column_sequence_no + 1,
                            }
                      }
                    >
                      <SelectRF
                        name={"ddl_Scale_and_precision"}
                        title={
                          columns?.ddl_Scale_and_precision?.column_tool_tip ??
                          ""
                        }
                        tabIndex={
                          testType === "NUMERIC_CLUB"
                            ? 18
                            : testType === "NUMERIC_GROUP"
                            ? 18
                            : testType === "MULTIPLE_GROUP_TYPE"
                            ? 18
                            : columns?.ddl_Scale_and_precision
                                ?.column_sequence_no + 1
                        }
                        rules={fieldValidations("SCALEANDPRECISION")}
                        isRequired={
                          columns?.ddl_Scale_and_precision?.column_not_null
                        }
                        label={
                          columns?.ddl_Scale_and_precision
                            ?.column_display_name_1
                        }
                        placeholder={
                          columns?.ddl_Scale_and_precision
                            ?.column_place_holder !== null
                            ? columns?.ddl_Scale_and_precision
                                ?.column_place_holder
                            : ""
                        }
                      >
                        {scalePrecisionData?.data?.map(
                          (
                            x: { code: string; description: string },
                            index: number
                          ) => (
                            <Option key={index} value={x.code}>
                              {x.description}
                            </Option>
                          )
                        )}
                      </SelectRF>
                    </Grid>
                  )}
                {testType === "NUMERIC_GROUP" &&
                  columns?.swt_use_formula?.column_visibility && (
                    <Grid
                      xs={12}
                      sm={12}
                      md={3}
                      sx={
                        testType === "NUMERIC_GROUP"
                          ? {
                              order: 19,
                            }
                          : {
                              order:
                                columns?.swt_use_formula?.column_sequence_no +
                                1,
                            }
                      }
                    >
                      <Stack
                        direction={"column"}
                        sx={{
                          display: "flex",
                        }}
                      >
                        <FormLabelAT>{"Use Formula"}</FormLabelAT>
                        <SwitchRF
                          sx={{ display: "flex", alignSelf: "start" }}
                          size="sm"
                          tabIndex={
                            testType === "NUMERIC_GROUP"
                              ? 19
                              : columns?.swt_use_formula?.column_sequence_no + 1
                          }
                          name="swt_use_formula"
                          startDecorator={
                            columns?.swt_use_formula?.column_display_name_2
                          }
                          endDecorator={
                            columns?.swt_use_formula?.column_display_name_3
                          }
                        ></SwitchRF>
                      </Stack>
                    </Grid>
                  )}
                {testType === "NUMERIC_GROUP" &&
                  columns?.txt_max_sum?.column_visibility && (
                    <Grid
                      xs={12}
                      sm={12}
                      md={3}
                      sx={
                        testType === "NUMERIC_GROUP"
                          ? {
                              order: 20,
                            }
                          : {
                              order:
                                columns?.txt_max_sum?.column_sequence_no + 1,
                            }
                      }
                    >
                      <InputRF
                        name="txt_max_sum"
                        label={columns?.txt_max_sum?.column_display_name_1}
                        rules={fieldValidations("MAXSUM")}
                        tabIndex={
                          testType === "NUMERIC_GROUP"
                            ? 20
                            : columns?.txt_max_sum?.column_sequence_no + 1
                        }
                        isRequired={columns?.txt_max_sum?.column_not_null}
                        title={columns?.txt_max_sum?.column_tool_tip ?? ""}
                        placeholder={
                          columns?.txt_max_sum?.column_place_holder ?? ""
                        }
                      ></InputRF>
                    </Grid>
                  )}
              </Grid>
              <Modal
                open={isMethodModelOpen}
                onClose={() => setMethodModelOpen(false)}
              >
                <ModalDialog size="sm" layout="center" sx={{ padding: 0 }}>
                  <ModalClose />

                  <Grid sm={12} xs={12} md={12}>
                    <Dms_lab_test_method_popup_segment></Dms_lab_test_method_popup_segment>
                  </Grid>
                </ModalDialog>
              </Modal>
              <Modal
                open={isMaterialModelOpen}
                onClose={() => setMaterialModelOpen(false)}
              >
                <ModalDialog size="md" layout="center" sx={{ padding: 0 }}>
                  <ModalClose />
                  <Grid sm={12} xs={12} md={12}>
                    <Dms_lab_test_material_popup_segment></Dms_lab_test_material_popup_segment>
                  </Grid>
                </ModalDialog>
              </Modal>
              <Modal
                open={isSampleTypeModelOpen}
                onClose={() => setSampleTypeModelOpen(false)}
              >
                <ModalDialog size="md" layout="center" sx={{ padding: 0 }}>
                  <ModalClose />
                  <Grid sm={12} xs={12} md={12}>
                    <Dms_sample_type_popup_segment
                      ref={samplRef}
                      segmentColValues={props?.segmentColValues}
                    ></Dms_sample_type_popup_segment>
                  </Grid>
                </ModalDialog>
              </Modal>
            </Grid>
          </LayoutSet2>
        )}
      </FormProvider>
    </ClickAwayListener>
  );
};
export default React.memo(Dms_components_details);
Dms_components_details.displayName = "Dms_components_details";
