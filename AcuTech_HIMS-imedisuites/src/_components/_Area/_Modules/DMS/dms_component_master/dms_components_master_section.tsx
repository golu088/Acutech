"use client";
import { Grid, Stack, useTheme } from "@mui/joy";
import * as React from "react";
import { buttonCodes } from "../../../../_Layouts/CommonSubheaderButton1";
import {
  containerSpacing1CSS,
  headerStackFluid1CSS,
} from "@acutech_appearance/customStyle";
import Dms_components_details_segment from "./dms_components_details_segment";
import Dms_component_test_type_details_segment from "./dms_component_test_type_details_segment";
import Dms_additional_details_segment from "./dms_additional_details_segment";
import {
  group_type_ref,
  IAdditionalDetailsref,
  IcomponentsDetails,
  IComponentsDetailsref,
  IGroupTypeData,
  IInstructionform,
  IlistRef,
  IMultipleGroup,
  INavData,
  INumericClubList,
  INumericGroupDefault,
  INumericRefData,
  ISpecialIns,
  ISpecialInstruction,
  TestAgeGenderSegment,
} from "./Idms_components_master";
import { IComponentDetailsFormTabs } from "./IDms_components_details";
import {
  QueryObserverResult,
  RefetchOptions,
  useQuery,
} from "@tanstack/react-query";
import { GetUserFormRuleEP } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/SYM_FormsRulesWEB";
import Loader1 from "../../../../_Layouts/Loader1";
import Dms_components_details_navigator_sgm from "./dms_components_details_navigator_sgm";
import NavigatorContainer from "@acutech_CONTAINTER/NavigatorContainer";
import ActionContainer from "@acutech_CONTAINTER/ActionContainer";
import ButtonContainer from "@acutech_CONTAINTER/ButtonContainer";
import { CustomPageLoadError } from "@acutech_utils/uErrors/CustomPageLoadError";
import { ErrorBoundary } from "react-error-boundary";
import {
  GetAgeGenderSegementTemplatesEP,
  GetGroupTypeDetails,
  GetMultipleGroupDetails,
  GetNumericClubDetailsEP,
  GetNumericDetailsEP,
  GetNumericGroupDetailsEP,
  GetNumericTextDetailsEP,
  GetTabularDetailsEP,
  InsertUpdateTestComponentsEP,
} from "@acutech_WEP_MASTER/DMS/dms_test_componentsWEB/dms_test_componentsWEB";
import { toast } from "react-toastify";
import {
  IGroupType,
  INumericGroupStore,
  useComponentMasterSection,
} from "./dms_component_master_store";
import { v4 as uuidv4 } from "uuid";
import { omit } from "lodash";
import Dms_component_master_echo_test_type_seg from "./dms_component_master_echo_test_type_seg";
import { useForm } from "react-hook-form";
import { IGridField, ITabularDataS } from "./IDms_tabular_test_type_seg";
import { GetQuickCodesEP } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/sym_quick_codesWEB";
import {
  IAdditionalFieldCom1,
  IHorizontalColumns,
  IHorizontalData,
} from "./INumeric_text";
import { AllCommunityModule, ModuleRegistry } from "ag-grid-community";
import { IPermissionData } from "@acutech_WEP_GLOBAL/SYM/sym_user_permissionsWEB/Isym_user_permissionsWEB";
ModuleRegistry.registerModules([AllCommunityModule]);
interface showTestType {
  testTypeSeg: string;
}
interface IProps {
  test_component_id: number | null | undefined;
  flag: string | null;
  userPermission: IPermissionData | undefined;
}
export interface IRefetchListRef {
  refresh(): Promise<INavData>;
}
export interface ITestTypeDetailsRef {
  tabularData(): ITabularDataS[];
  tabularValid(): boolean;
  numericData(): INumericRefData[];
  numericClubData(): {
    numericClub: INumericClubList[];
    vSpecialData: ISpecialIns;
    clubRefech: () => void;
  };
  numericGroupData(): {
    numericGroupData: INumericGroupDefault[];
  };
  usgData: () => {
    txt_caption: string;
    ddl_gender_codes: string[];
    ddl_age_from_stream: string;
    ddl_age_to_stream: string;
    txt_age_from: string;
    txt_age_to: string;
    isValidated: boolean;
  };
  ctScanData: () => {
    txt_caption: string;
    ddl_gender_codes: string[];
    ddl_age_from_stream: string;
    ddl_age_to_stream: string;
    txt_age_from: string;
    txt_age_to: string;
    isValidated: boolean;
  };
  textData: () => {
    txt_caption: string;
    ddl_gender_codes: string[];
    ddl_age_from_stream: string;
    ddl_age_to_stream: string;
    txt_age_from: string;
    txt_age_to: string;
    isValidated: boolean;
  };
}
export type ILoadings = {
  isNewLoading: boolean;
  isSavingLoading: boolean;
  sectionKey: string;
};

interface IGetGroupType {
  group_type_header_id: number;
  group_type_line_id: number;
  test_component_id: number;
  txt_caption: string;
  txt_sequence_no: number;
  ddl_gender_codes: string;
  ddl_age_from_stream: string;
  ddl_age_to_stream: string;
  txt_age_from: number;
  txt_age_to: number;
  swt_status: boolean;
  swt_special_instruction: boolean;
  txt_special_instruction: string;
  swt_show_special_instruction: boolean;
  txt_show_special_instruction_on_result: string;
  txt_line_code: string;
  txt_display_name: string;
  txt_print_name: string;
  txt_short_name: string;
  txt_item_icon_path: string;
  ddl_uom: string;
  swt_print_on_report_normal: boolean;
  swt_view_on_test_result_entry_normal: boolean;
  tgl_btn_note_type: string;
}
const Dms_components_master_section = (props: IProps) => {
  const [sectionProperty, setSectionProperties] = React.useState<ILoadings>({
    isNewLoading: false,
    isSavingLoading: false,
    sectionKey: uuidv4(),
  });
  const [test_component_id, setTest_coomponent_id] = React.useState<
    number | null | undefined
  >(props?.test_component_id);

  React.useEffect(() => {
    setTest_coomponent_id(props?.test_component_id);
  }, [props?.test_component_id]);

  const [testComponentId, setTestComponentId] = React.useState(
    Number(props?.test_component_id),
  );
  React.useEffect(() => {
    if (Number(props?.test_component_id) !== 0) {
      setTestComponentId(Number(props?.test_component_id));
    }
  }, [props?.test_component_id]);
  const componentMasterStore = useComponentMasterSection();
  const numerictext = React.useMemo(
    () => componentMasterStore?.getNumericTextDataList(),
    [componentMasterStore?.getNumericTextDataList()],
  );
  console.log("numerictext", numerictext);
  const group_type = React.useRef<group_type_ref>(null);
  const getGroupTypeDataList = React.useMemo(
    () => componentMasterStore.getGroupTypeData(),
    [componentMasterStore.getGroupTypeData],
  );
  const getSpecialInstruction = React.useMemo(
    () => componentMasterStore.getSpecialInstructionDta(),
    [componentMasterStore.getSpecialInstructionDta],
  );
  const getNumericData = React.useMemo(
    () => componentMasterStore?.getNumericDetailsDataList(),
    [componentMasterStore.getNumericDetailsDataList],
  );
  const getNumericClub = React.useMemo(
    () => componentMasterStore.getNumericClub(),
    [componentMasterStore.getNumericClub],
  );
  const getNumericGroup = React.useMemo(
    () => componentMasterStore.getNumericGroup(),
    [componentMasterStore.getNumericGroup],
  );
  const getMammography = React.useMemo(
    () => componentMasterStore.getMammographyDetailList(),
    [componentMasterStore.getMammographyDetailList],
  );
  console.log("getGroupTypeDataList333", getNumericData);

  const testTypeDetailsRef = React.useRef<ITestTypeDetailsRef>(null);
  const refetchListRef = React.useRef<IRefetchListRef>(null);
  const componentDetails = React.useRef<IComponentsDetailsref | undefined>(
    null,
  );
  const additionalDetailTRef = React.useRef<IAdditionalDetailsref | undefined>(
    null,
  );

  const [showTestType, setShowTestType] = React.useState<showTestType>({
    testTypeSeg: "",
  });
  const testTypeCallback = React.useCallback((testType: string) => {
    setShowTestType({
      ...showTestType,
      testTypeSeg: testType,
    });
  }, []);

  let showTestSegment = false;
  if (showTestType.testTypeSeg !== null) {
    showTestSegment = true;
  }
  console.log("test_component_id", test_component_id);

  const [test_component_group_id, setTest_component_group_id] = React.useState(
    0,
  );

  const formMethods = useForm({
    // defaultValues: initValues
  });
  const {
    getValues,
    reset,
    setFocus,
    handleSubmit,
    getFieldState,
    watch,
    register,
    setValue,
    formState: { isValid: fromIsValid },
  } = formMethods;

  //--------

  //------
  const groupTypeListData = React.useRef<IlistRef | undefined>(null);
  const instructionRef = React.useRef<IInstructionform>(null);
  const [reference_type, setReference_type] = React.useState<string>();

  const {
    data: GenderData,
    refetch: genderRefechData,
    isLoading: isGenderLoading,
    isRefetching: isGenderRefeching,
  } = useQuery({
    queryKey: ["GenderList"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      return await GetAgeGenderSegementTemplatesEP(
        "",
        "",
        "",
        "",
        true,
        "",
        "",
        "",
        "",
        5,
        1,
        "",
      );
    },
  });

  React.useEffect(() => {
    if (GenderData?.data) {
      const updatedData = GenderData.data.map((item: TestAgeGenderSegment) => ({
        ...item,
        isValid: false,
      }));
      if (componentMasterStore?.add_jsonnumericTextDataList) {
        componentMasterStore?.add_jsonnumericTextDataList(updatedData);
      }
      if (componentMasterStore?.add_jsonnumericDataList) {
        componentMasterStore?.add_jsonnumericDataList(updatedData);
      }
      if (componentMasterStore?.add_jsonNumericClub) {
        const vupdatedData = GenderData.data.map(
          (item: TestAgeGenderSegment) => ({
            ...item,
            isValid: false,
            numeric_club: [],
          }),
        );
        componentMasterStore?.add_jsonNumericClub(vupdatedData);
      }

      if (componentMasterStore?.addGroupTypeList) {
        const vupdatedData = GenderData.data.map(
          (item: TestAgeGenderSegment) => ({
            ...item,
            isValid: false,
          }),
        );
        componentMasterStore?.addGroupTypeList(vupdatedData);
      }
      if (componentMasterStore?.addMultipleGroupTypeList) {
        const vupdatedData = GenderData.data.map(
          (item: TestAgeGenderSegment) => ({
            ...item,
            isValid: false,
          }),
        );
        componentMasterStore?.addMultipleGroupTypeList(vupdatedData);
      }
      if (componentMasterStore?.add_jsonXRAY) {
        const vupdatedData = GenderData.data.map(
          (item: TestAgeGenderSegment) => ({
            ...item,
            ddl_result_type: "Free Text",
            isValid: false,
          }),
        );
        componentMasterStore?.add_jsonXRAY(vupdatedData);
      }
      if (componentMasterStore?.add_jsonMRI) {
        const vupdatedData = GenderData.data.map(
          (item: TestAgeGenderSegment) => ({
            ...item,
            ddl_result_type: "Free Text",
            isValid: false,
          }),
        );
        componentMasterStore?.add_jsonMRI(vupdatedData);
      }
      if (componentMasterStore?.add_jsonCTSCAN) {
        const vupdatedData = GenderData.data.map(
          (item: TestAgeGenderSegment) => ({
            ...item,
            ddl_result_type: "Free Text",
            isValid: false,
          }),
        );
        componentMasterStore?.add_jsonCTSCAN(vupdatedData);
      }
      if (componentMasterStore?.add_jsonUSG) {
        const vupdatedData = GenderData.data.map(
          (item: TestAgeGenderSegment) => ({
            ...item,
            ddl_result_type: "Free Text",
            isValid: false,
          }),
        );
        componentMasterStore?.add_jsonUSG(vupdatedData);
      }
      if (componentMasterStore?.add_jsonTEXT) {
        const vupdatedData = GenderData.data.map(
          (item: TestAgeGenderSegment) => ({
            ...item,
            ddl_result_type: "Free Text",
            isValid: false,
          }),
        );
        componentMasterStore?.add_jsonTEXT(vupdatedData);
      }
      if (componentMasterStore?.add_jsonNumericGroup) {
        const vupdatedData = GenderData.data.map(
          (item: TestAgeGenderSegment) => ({
            ...item,
            isValid: false,
          }),
        );
        componentMasterStore?.add_jsonNumericGroup(vupdatedData);
      }
      if (componentMasterStore?.add_jsonCultureTest) {
        const vupdatedData = GenderData.data.map(
          (item: TestAgeGenderSegment) => ({
            ...item,
            isValid: false,
          }),
        );
        componentMasterStore?.add_jsonCultureTest(vupdatedData);
      }
    }
  }, [GenderData?.data]);

  console.log("numerictext.....", GenderData?.data);
  const { data: getGroupType } = useQuery({
    queryKey: ["getGroupTypeDetailsKey", Number(test_component_id)],
    queryFn: async () => {
      return await GetGroupTypeDetails(
        Number(test_component_id),
        true,
        "GROUP_TYPE",
      );
    },
    // enabled:reference_type==="GROUP_TYPE"?true:false
  });
  const { data: getMultipleGroupType } = useQuery({
    queryKey: ["getMultipleGroupTypeDetailsKey", Number(test_component_id)],
    queryFn: async () => {
      return await GetMultipleGroupDetails(
        Number(test_component_id),
        true,
        "MULTIPLE_GROUP",
      );
    },
    // enabled:reference_type==="GROUP_TYPE"?true:false
  });
  console.log("grpdata", showTestType);
  React.useEffect(() => {
    return () => {
      setSectionProperties({
        isNewLoading: false,
        isSavingLoading: false,
        sectionKey: uuidv4(),
      });
      setTest_coomponent_id(undefined);
      setTestComponentId(0);
      localStorage.removeItem("settings");
      componentMasterStore?.clearStoreAll();
      testTypeDetailsRef.current = null;
      refetchListRef.current = null;
      componentDetails.current = undefined;
      additionalDetailTRef.current = undefined;
    };
  }, []);

  React.useEffect(() => {
    const myEffectFun = async () => {
      if (
        getGroupType &&
        getGroupType?.data &&
        getGroupType?.data?.length > 0
      ) {
        const clubData =
          getGroupType &&
          getGroupType?.data?.map((x: IGetGroupType) => {
            return {
              reference_id: uuidv4(),
              ddl_uom: x?.ddl_uom,
              txt_caption: x?.txt_caption,
              txt_sequence_no: x?.txt_sequence_no,
              txt_line_code: x?.txt_line_code,
              txt_display_name: x?.txt_display_name,
              txt_print_name: x?.txt_print_name,
              txt_short_name: x?.txt_short_name,
              txt_item_icon_path: x?.txt_item_icon_path,
              swt_status: x?.swt_status,
              swt_special_instruction: x?.swt_special_instruction,
              txt_special_instruction: x?.txt_special_instruction,
              swt_show_special_instruction: x?.swt_show_special_instruction,
              txt_show_special_instruction_on_result:
                x?.txt_show_special_instruction_on_result,
              ddl_gender_codes: x?.ddl_gender_codes?.split(","),
              txt_age_from: x?.txt_age_from,
              ddl_age_from_stream: x?.ddl_age_from_stream,
              txt_age_to: x?.txt_age_to,
              ddl_age_to_stream: x?.ddl_age_to_stream,
              swt_instruction: x?.swt_special_instruction,
              tgl_btn_note_type: x?.tgl_btn_note_type,
              swt_print_special_instruction_normal:
                x?.swt_show_special_instruction,
              swt_print_on_report_normal: x?.swt_print_on_report_normal,
              swt_view_on_test_result_entry_normal:
                x?.swt_view_on_test_result_entry_normal,
              txt_special_instruction_label_normal: x?.txt_special_instruction,
              txt_description_normal: x?.txt_show_special_instruction_on_result,
            };
          });
        console.log("clubData...", clubData, getGroupType);

        const specialIns1 =
          getGroupType &&
          getGroupType?.data?.map(
            (x: {
              swt_special_instruction: boolean;
              tgl_btn_note_type: string;
              swt_show_special_instruction: boolean;
              swt_print_on_report_normal: boolean;
              swt_view_on_test_result_entry_normal: boolean;
              txt_special_instruction: string;
              swt_print_special_instruction_abnormal: boolean;
              swt_print_on_report_abnormal: boolean;
              swt_view_on_test_result_entry_abnormal: boolean;
              txt_special_instruction_label_abnormal: string;
              txt_show_special_instruction_on_result: string;
              txt_description_abnormal: string;
              swt_show_remarks: boolean;
              tgl_btn_note_type_remarks: string | undefined;
              txt_remarks_label: string | undefined;
            }) => {
              return {
                swt_instruction: x?.swt_special_instruction,
                tgl_btn_note_type: x?.tgl_btn_note_type,
                swt_print_special_instruction_normal:
                  x?.swt_show_special_instruction,
                swt_print_on_report_normal: x?.swt_print_on_report_normal,
                swt_view_on_test_result_entry_normal:
                  x?.swt_view_on_test_result_entry_normal,
                txt_special_instruction_label_normal:
                  x?.txt_special_instruction,
                txt_description_normal:
                  x?.txt_show_special_instruction_on_result,
                swt_show_remarks: x?.swt_show_remarks,
                tgl_btn_note_type_remarks: x?.tgl_btn_note_type_remarks,
                txt_remarks_label: x?.txt_remarks_label,
              };
            },
          );

        componentMasterStore?.bulkSetJsonUpdateGroupType(clubData);
        componentMasterStore?.bulkSetJson_SpecialInstructionDataList(
          specialIns1,
        );
      }
    };
    myEffectFun();
  }, [getGroupType?.data]);

  React.useEffect(() => {
    if (testComponentId > 0) {
      if (getMultipleGroupType && getMultipleGroupType?.data?.length > 0) {
        let data =
          getMultipleGroupType &&
          getMultipleGroupType?.data?.map((x: IMultipleGroup) => {
            return {
              reference_id: uuidv4(),
              ddl_uom: "unit",
              txt_caption: "Male",
              txt_sequence_no: x?.txt_sequence_no,
              ddl_gender_codes: ["Male"],
              txt_age_from: "1",
              ddl_age_from_stream: "Year(s)",
              txt_age_to: "13",
              ddl_age_to_stream: "Year(s)",
              multiple_group_type: x?.multiple_group_type?.map((item) => {
                return {
                  header_reference_id: uuidv4(),
                  test_component_reference_id: "",
                  line_reference_id: uuidv4(),
                  txt_sequence_no_list: item?.txt_sequence_no_list,
                  txt_test_display_name: item?.txt_test_display_name,
                  txt_test_methodology_name: item?.txt_test_methodology_name,
                  atc_test_component_id: item?.atc_test_component_id,
                  // group_type_line_id: number,
                  swt_status: item?.swt_status,
                  group_type_header_id: item?.group_type_header_id,
                  group_type_line_id: item?.group_type_line_id,
                };
              }),
            };
          });
        if (data?.length > 0) {
          componentMasterStore?.bulkSetJsonUpdateMultipleGroupType(data);
        }
        let specialInst = data?.map((x: ISpecialInstruction) => {
          return {
            swt_instruction: x?.swt_instruction,
            tgl_btn_note_type: x?.tgl_btn_note_type,
            swt_print_special_instruction_normal:
              x?.swt_print_special_instruction_normal,
            swt_print_on_report_normal: x?.swt_print_on_report_normal,
            swt_view_on_test_result_entry_normal:
              x?.swt_view_on_test_result_entry_normal,
            txt_special_instruction_label_normal:
              x?.txt_special_instruction_label_normal,
            txt_description_normal: x?.txt_description_normal,
            swt_print_special_instruction_abnormal: false,
            swt_print_on_report_abnormal: false,
            swt_view_on_test_result_entry_abnormal: false,
            txt_special_instruction_label_abnormal: "",
            txt_description_abnormal: "",
          };
        });
        componentMasterStore?.bulkSetJson_SpecialInstructionDataList(
          specialInst,
        );
        let special = componentMasterStore?.getSpecialInstructionDta();
      }
    }
  }, [getMultipleGroupType]);
  const { data: numericGetData } = useQuery({
    queryKey: ["numericGetData", test_component_id],
    queryFn: async () => {
      return await GetNumericDetailsEP(
        Number(test_component_id),
        true,
        "NUMERIC",
      );
    },
  });
  console.log("numericGetData", numericGetData);
  const {
    data: tabularGetData,
    refetch: tabularRefechData,
    isLoading: isTabuLoading,
    isRefetching: isTabuRefeching,
  } = useQuery({
    queryKey: ["tabularGetData", testComponentId],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      return await GetTabularDetailsEP(
        Number(testComponentId),
        true,
        "TABULAR",
      );
    },
  });

  // React.useEffect(() => {
  //   if (getAgeGenderTemplates?.data) {
  //     componentMasterStore?.bulkSetJson_NumericDetailsDataList(getAgeGenderTemplates?.data);
  //   }
  // }, [getAgeGenderTemplates?.data])
  // React.useEffect(() => {
  //   if (getAgeGenderTemplates?.data) {
  //     componentMasterStore?.bulkSetNumericClub(getAgeGenderTemplates?.data);
  //   }
  // }, [getAgeGenderTemplates?.data])
  // React.useEffect(() => {
  //   if (getAgeGenderTemplates?.data) {
  //     componentMasterStore?.bulkSetNumericGroup(getAgeGenderTemplates?.data);
  //   }
  // }, [getAgeGenderTemplates?.data])
  React.useEffect(() => {
    const myEffectFun = async () => {
      if (numericGetData && numericGetData?.data) {
        const numData =
          numericGetData &&
          numericGetData?.data?.map(
            (x: {
              test_component_id: number | null;
              test_component_nr_id: number | null;
              ddl_age_from_stream: string;
              ddl_age_to_stream: string;
              txt_caption: string;
              txt_age_to: string;
              txt_age_from: string;
              ddl_gender_codes: string;
              txt_low_value: string;
              txt_high_value: string;
              ddl_reporting_uom: string;
              txt_range_label: string;
              ddl_range_label_alignment: string;
              swt_status: boolean;
              dt_active_from: string;
              dt_active_to: string;
              ddl_high_value_start_option: string;
              ddl_high_value_end_option: string;
              ddl_low_value_start_option: string;
              ddl_low_value_end_option: string;
            }) => {
              return {
                reference_id: uuidv4(),
                test_component_id: x?.test_component_id,
                test_component_nr_id: x?.test_component_nr_id,
                ddl_age_from_stream: x?.ddl_age_from_stream,
                ddl_age_to_stream: x?.ddl_age_to_stream,
                txt_caption: x?.txt_caption,
                txt_age_to: x?.txt_age_to,
                txt_age_from: x?.txt_age_from,
                ddl_gender_codes: x?.ddl_gender_codes,
                txt_low_value: x?.txt_low_value,
                txt_high_value: x?.txt_high_value,
                ddl_reporting_uom: Number(x?.ddl_reporting_uom),
                txt_range_label: x?.txt_range_label,
                ddl_range_label_alignment: x?.ddl_range_label_alignment,
                swt_status: x?.swt_status,
                dt_active_from: x?.dt_active_from,
                dt_active_to: x?.dt_active_to,
                ddl_high_value_start_option: x?.ddl_high_value_start_option,
                ddl_high_value_end_option: x?.ddl_high_value_end_option,
                ddl_low_value_start_option: x?.ddl_low_value_start_option,
                ddl_low_value_end_option: x?.ddl_low_value_end_option,
              };
            },
          );
        const specialIns1 =
          numericGetData &&
          numericGetData?.data?.map(
            (x: {
              swt_instruction: boolean;
              tgl_btn_note_type: string;
              swt_print_special_instruction_normal: boolean;
              swt_print_on_report_normal: boolean;
              swt_view_on_test_result_entry_normal: boolean;
              txt_special_instruction_label_normal: string;
              swt_print_special_instruction_abnormal: boolean;
              swt_print_on_report_abnormal: boolean;
              swt_view_on_test_result_entry_abnormal: boolean;
              txt_special_instruction_label_abnormal: string;
              txt_description_normal: string;
              txt_description_abnormal: string;
              swt_show_remarks: boolean;
              tgl_btn_note_type_remarks: string | undefined;
              txt_remarks_label: string | undefined;
            }) => {
              return {
                swt_instruction: x?.swt_instruction,
                tgl_btn_note_type: x?.tgl_btn_note_type,
                swt_print_special_instruction_normal:
                  x?.swt_print_special_instruction_normal,
                swt_print_on_report_normal: x?.swt_print_on_report_normal,
                swt_view_on_test_result_entry_normal:
                  x?.swt_view_on_test_result_entry_normal,
                txt_special_instruction_label_normal:
                  x?.txt_special_instruction_label_normal,
                swt_print_special_instruction_abnormal:
                  x?.swt_print_special_instruction_abnormal,
                swt_print_on_report_abnormal: x?.swt_print_on_report_abnormal,
                swt_view_on_test_result_entry_abnormal:
                  x?.swt_view_on_test_result_entry_abnormal,
                txt_special_instruction_label_abnormal:
                  x?.txt_special_instruction_label_abnormal,
                txt_description_normal: x?.txt_description_normal,
                txt_description_abnormal: x?.txt_description_abnormal,
                swt_show_remarks: x?.swt_show_remarks,
                tgl_btn_note_type_remarks: x?.tgl_btn_note_type_remarks,
                txt_remarks_label: x?.txt_remarks_label,
              };
            },
          );
        componentMasterStore?.bulkSetJson_NumericDetailsDataList(numData);
        componentMasterStore?.bulkSetJson_SpecialInstructionDataList(
          specialIns1,
        );
      }
    };
    myEffectFun();
  }, [numericGetData]);
  const { data: getClubData, refetch: clubDetailsRefech } = useQuery({
    queryKey: ["clubData", test_component_id],
    queryFn: async () => {
      return await GetNumericClubDetailsEP(Number(test_component_id), true);
    },
  });
  React.useEffect(() => {
    const myEffectFun = async () => {
      if (getClubData && getClubData?.data && getClubData?.data?.length > 0) {
        const clubData =
          getClubData &&
          getClubData?.data?.map(
            (x: {
              test_group_club_id: number;
              test_group_club_segment_id: number | null;
              test_component_group_club_reference_id: string | undefined;
              ddl_age_from_stream: string | undefined;
              ddl_age_to_stream: string | undefined;
              txt_caption: string | undefined;
              txt_age_to: number | null | undefined;
              txt_age_from: number | null | undefined;
              ddl_gender_codes: string | undefined;
              numeric_club: [];
            }) => {
              return {
                test_group_club_id: x?.test_group_club_id,
                test_group_club_segment_id: x?.test_group_club_segment_id,
                test_component_group_club_reference_id: uuidv4(),
                ddl_age_from_stream: x?.ddl_age_from_stream,
                ddl_age_to_stream: x?.ddl_age_to_stream,
                txt_caption: x?.txt_caption,
                txt_age_to: x?.txt_age_to,
                txt_age_from: x?.txt_age_from,
                ddl_gender_codes: x?.ddl_gender_codes,
                numeric_club: x?.numeric_club?.map((Item: []) => ({
                  ...Item,
                  line_reference_id: uuidv4(),
                })),
              };
            },
          );
        console.log("clubData>>", clubData, getClubData);

        const specialIns1 =
          getClubData &&
          getClubData?.data?.map(
            (x: {
              swt_instruction: boolean;
              tgl_btn_note_type: string;
              swt_print_special_instruction_normal: boolean;
              swt_print_on_report_normal: boolean;
              swt_view_on_test_result_entry_normal: boolean;
              txt_special_instruction_label_normal: string;
              swt_print_special_instruction_abnormal: boolean;
              swt_print_on_report_abnormal: boolean;
              swt_view_on_test_result_entry_abnormal: boolean;
              txt_special_instruction_label_abnormal: string;
              txt_description_normal: string;
              txt_description_abnormal: string;
              swt_show_remarks: boolean;
              tgl_btn_note_type_remarks: string | undefined;
              txt_remarks_label: string | undefined;
            }) => {
              return {
                swt_instruction: x?.swt_instruction,
                tgl_btn_note_type: x?.tgl_btn_note_type,
                swt_print_special_instruction_normal:
                  x?.swt_print_special_instruction_normal,
                swt_print_on_report_normal: x?.swt_print_on_report_normal,
                swt_view_on_test_result_entry_normal:
                  x?.swt_view_on_test_result_entry_normal,
                txt_special_instruction_label_normal:
                  x?.txt_special_instruction_label_normal,
                swt_print_special_instruction_abnormal:
                  x?.swt_print_special_instruction_abnormal,
                swt_print_on_report_abnormal: x?.swt_print_on_report_abnormal,
                swt_view_on_test_result_entry_abnormal:
                  x?.swt_view_on_test_result_entry_abnormal,
                txt_special_instruction_label_abnormal:
                  x?.txt_special_instruction_label_abnormal,
                txt_description_normal: x?.txt_description_normal,
                txt_description_abnormal: x?.txt_description_abnormal,
                swt_show_remarks: x?.swt_show_remarks,
                tgl_btn_note_type_remarks: x?.tgl_btn_note_type_remarks,
                txt_remarks_label: x?.txt_remarks_label,
              };
            },
          );

        componentMasterStore?.bulkSetNumericClub(clubData);
        componentMasterStore?.bulkSetJson_SpecialInstructionDataList(
          specialIns1,
        );
      }
    };
    myEffectFun();
  }, [getClubData?.data]);

  React.useEffect(() => {
    const myEffectFun = async () => {
      if (tabularGetData && tabularGetData?.data) {
        const tabularData = tabularGetData?.data?.map(
          (x: {
            txt_caption: string;
            txt_tabular_code: string;
            txt_set_of: string;
            txt_table_caption: string;
            txt_no_of_rows: string;
            txt_no_of_columns: string;
            ddl_gender_codes: string;
            txt_age_from: string;
            ddl_age_from_stream: string;
            txt_age_to: string;
            ddl_age_to_stream: string;
            test_component_id: number | string;
            swt_status: boolean;
            tabular_lines: IGridField[];
            tabular_header_id: number;
          }) => {
            return {
              tabular_reference_id: uuidv4(),
              tabular_header_id: x.tabular_header_id,
              test_component_id: x.test_component_id,
              txt_caption: x.txt_caption,
              txt_tabular_code: x.txt_tabular_code,
              txt_set_of: x.txt_set_of,
              txt_table_caption: x.txt_table_caption,
              txt_no_of_rows: x.txt_no_of_rows,
              txt_no_of_columns: x.txt_no_of_columns,
              ddl_gender_codes: x.ddl_gender_codes,
              txt_age_from: x.txt_age_from,
              ddl_age_from_stream: x.ddl_age_from_stream,
              txt_age_to: x.txt_age_to,
              ddl_age_to_stream: x.ddl_age_to_stream,

              swt_status: x.swt_status,
              tabular_lines: x.tabular_lines,
            };
          },
        );
        const specialInsTabu =
          tabularGetData &&
          tabularGetData?.data?.map(
            (x: {
              swt_instruction: boolean;
              tgl_btn_note_type: string;
              swt_print_special_instruction_normal: boolean;
              swt_print_on_report_normal: boolean;
              swt_view_on_test_result_entry_normal: boolean;
              txt_special_instruction_label_normal: string;
              swt_print_special_instruction_abnormal: boolean;
              swt_print_on_report_abnormal: boolean;
              swt_view_on_test_result_entry_abnormal: boolean;
              txt_special_instruction_label_abnormal: string;
              txt_description_normal: string;
              txt_description_abnormal: string;
              swt_show_remarks: Boolean;
              tgl_btn_note_type_remarks: string | string[] | null;
              txt_remarks_label: string;
            }) => {
              return {
                swt_instruction: x?.swt_instruction,
                tgl_btn_note_type: x?.tgl_btn_note_type,
                swt_print_special_instruction_normal:
                  x?.swt_print_special_instruction_normal,
                swt_print_on_report_normal: x?.swt_print_on_report_normal,
                swt_view_on_test_result_entry_normal:
                  x?.swt_view_on_test_result_entry_normal,
                txt_special_instruction_label_normal:
                  x?.txt_special_instruction_label_normal,
                swt_print_special_instruction_abnormal: false,
                swt_print_on_report_abnormal: false,
                swt_view_on_test_result_entry_abnormal: false,
                txt_special_instruction_label_abnormal: "",
                txt_description_normal: x?.txt_description_normal,
                txt_description_abnormal: "",
                swt_show_remarks: x?.swt_show_remarks,
                tgl_btn_note_type_remarks: x?.tgl_btn_note_type_remarks,
                txt_remarks_label: x?.txt_remarks_label,
              };
            },
          );

        componentMasterStore?.bulkSetJsoN_TabularTypeDataList(tabularData);
        componentMasterStore?.bulkSetJson_SpecialInstructionDataList(
          specialInsTabu,
        );
      }
    };
    myEffectFun();
  }, [tabularGetData, tabularGetData?.data, testComponentId]);

  const {
    data: getGroupData,
    refetch: numericGroupRefech,
    isLoading: numericGroupLoading,
  } = useQuery({
    queryKey: ["groupData", test_component_id],
    queryFn: async () => {
      return await GetNumericGroupDetailsEP(Number(test_component_id), true);
    },
  });
  console.log("getClubData..", getGroupData);
  const { data: fontList } = useQuery({
    queryKey: ["fontKey"],
    queryFn: async () => {
      let font = await GetQuickCodesEP("REPORT_FONT_STYLE", true, 5, 1);
      return font;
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
  React.useEffect(() => {
    if (getGroupData && getGroupData?.data) {
      const vNumericGroup = getGroupData?.data.map((x: INumericGroupStore) => ({
        ...x,
        test_component_group_id: x?.test_component_group_id,
        // test_component_group_reference_id: uuidv4(),
        ddl_age_from_stream: x?.ddl_age_from_stream,
        ddl_age_to_stream: x?.ddl_age_to_stream,
        txt_caption: x?.txt_caption,
        txt_age_to: x?.txt_age_to,
        txt_age_from: x?.txt_age_from,
        ddl_gender_codes: x?.ddl_gender_codes,
        numeric_group: x?.numeric_group?.map((Item) => ({
          ...Item,
          line_reference_id: uuidv4(),
        })),
      }));
      if (vNumericGroup && vNumericGroup.length > 0) {
        componentMasterStore?.bulkSetNumericGroup(vNumericGroup);
      }
      const specialData = getGroupData?.data.map(
        (x: {
          swt_instruction: boolean;
          tgl_btn_note_type: string;
          swt_print_special_instruction_normal: boolean;
          swt_print_on_report_normal: boolean;
          swt_view_on_test_result_entry_normal: boolean;
          txt_special_instruction_label_normal: string;
          swt_print_special_instruction_abnormal: boolean;
          swt_print_on_report_abnormal: boolean;
          swt_view_on_test_result_entry_abnormal: boolean;
          txt_special_instruction_label_abnormal: string;
          txt_description_normal: string;
          txt_description_abnormal: string;
          swt_show_remarks: boolean;
          tgl_btn_note_type_remarks: string | undefined;
          txt_remarks_label: string | undefined;
        }) => ({
          swt_instruction: x?.swt_instruction,
          tgl_btn_note_type: x?.tgl_btn_note_type,
          swt_print_special_instruction_normal:
            x?.swt_print_special_instruction_normal,
          swt_print_on_report_normal: x?.swt_print_on_report_normal,
          swt_view_on_test_result_entry_normal:
            x?.swt_view_on_test_result_entry_normal,
          txt_special_instruction_label_normal:
            x?.txt_special_instruction_label_normal,
          swt_print_special_instruction_abnormal:
            x?.swt_print_special_instruction_abnormal,
          swt_print_on_report_abnormal: x?.swt_print_on_report_abnormal,
          swt_view_on_test_result_entry_abnormal:
            x?.swt_view_on_test_result_entry_abnormal,
          txt_special_instruction_label_abnormal:
            x?.txt_special_instruction_label_abnormal,
          txt_description_normal: x?.txt_description_normal,
          txt_description_abnormal: x?.txt_description_abnormal,
          swt_show_remarks: x?.swt_show_remarks,
          tgl_btn_note_type_remarks: x?.tgl_btn_note_type_remarks,
          txt_remarks_label: x?.txt_remarks_label,
        }),
      );
      console.log("specialData", specialData);
      if (specialData.length > 0) {
        componentMasterStore?.bulkSetJson_SpecialInstructionDataList(
          specialData,
        );
      }
    }
  }, [getGroupData?.data]);
  const {
    data: NumerictextData,
    refetch: NumerictextRefechData,
    isLoading: isnumtextLoading,
    isRefetching: isnumtextRefeching,
  } = useQuery({
    queryKey: [
      "NumerictextData",
      testComponentId,
      // props?.test_component_id,
      // props?.flag,
    ],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      return await GetNumericTextDetailsEP(
        "NUMERIC_TEXT",
        Number(testComponentId),
        "",
        true,
      );
    },
  });
  React.useEffect(() => {
    const myEffectFun = async () => {
      if (componentMasterStore?.clearStoreAll && testComponentId > 0) {
        await componentMasterStore?.clearStoreAll();
      }
      if (Number(testComponentId) > 0 || Number(props?.test_component_id) > 0) {
        await NumerictextRefechData();
      }
    };
    myEffectFun();
  }, [testComponentId, props?.test_component_id]);

  React.useEffect(() => {
    const myEffectFun2 = async () => {
      if (NumerictextData && NumerictextData?.data) {
        const vNumerictextData = NumerictextData?.data?.map(
          (x: {
            reference_id: string;
            numerictext_header_id: number;
            test_component_id: number;
            txt_caption: string;
            tgl_button_numeric_text: string;
            additionalFieldList: IAdditionalFieldCom1[];
            columnsData: IHorizontalColumns[];
            horizontal_data: IHorizontalData[];
            // txt_no_of_columns: x.txt_no_of_columns,
            ddl_gender_codes: string;
            txt_age_from: string;
            ddl_age_from_stream: string;
            txt_age_to: string;
            ddl_age_to_stream: string;
          }) => {
            return {
              reference_id: uuidv4(),
              numerictext_header_id: x.numerictext_header_id,
              test_component_id: x.test_component_id,
              txt_caption: x.txt_caption,
              tgl_button_numeric_text: x.tgl_button_numeric_text,
              additionalFieldList: x.additionalFieldList,
              columnsData: x.columnsData,
              horizontal_data: x.horizontal_data,
              // txt_no_of_columns: x.txt_no_of_columns,
              ddl_gender_codes: x.ddl_gender_codes,
              txt_age_from: x.txt_age_from,
              ddl_age_from_stream: x.ddl_age_from_stream,
              txt_age_to: x.txt_age_to,
              ddl_age_to_stream: x.ddl_age_to_stream,
            };
          },
        );
        const specialInsNum =
          NumerictextData &&
          NumerictextData?.data?.map(
            (x: {
              swt_instruction: boolean;
              tgl_btn_note_type: string;
              swt_print_special_instruction_normal: boolean;
              swt_print_on_report_normal: boolean;
              swt_view_on_test_result_entry_normal: boolean;
              txt_special_instruction_label_normal: string;
              swt_print_special_instruction_abnormal: boolean;
              swt_print_on_report_abnormal: boolean;
              swt_view_on_test_result_entry_abnormal: boolean;
              txt_special_instruction_label_abnormal: string;
              txt_description_normal: string;
              txt_description_abnormal: string;
              swt_show_remarks: Boolean;
              tgl_btn_note_type_remarks: string | string[] | null;
              txt_remarks_label: string;
            }) => {
              return {
                swt_instruction: x?.swt_instruction,
                tgl_btn_note_type: x?.tgl_btn_note_type,
                swt_print_special_instruction_normal:
                  x?.swt_print_special_instruction_normal,
                swt_print_on_report_normal: x?.swt_print_on_report_normal,
                swt_view_on_test_result_entry_normal:
                  x?.swt_view_on_test_result_entry_normal,
                txt_special_instruction_label_normal:
                  x?.txt_special_instruction_label_normal,
                swt_print_special_instruction_abnormal: false,
                swt_print_on_report_abnormal: false,
                swt_view_on_test_result_entry_abnormal: false,
                txt_special_instruction_label_abnormal: "",
                txt_description_normal: x?.txt_description_normal,
                txt_description_abnormal: "",
                swt_show_remarks: x?.swt_show_remarks,
                tgl_btn_note_type_remarks: x?.tgl_btn_note_type_remarks,
                txt_remarks_label: x?.txt_remarks_label,
              };
            },
          );

        if (componentMasterStore?.bulkSetNumerictextTypeDataList) {
          componentMasterStore?.bulkSetNumerictextTypeDataList(
            vNumerictextData,
          );
        }
        if (componentMasterStore?.bulkSetJson_SpecialInstructionDataList) {
          componentMasterStore?.bulkSetJson_SpecialInstructionDataList(
            specialInsNum,
          );
        }
      }
    };
    myEffectFun2();
  }, [NumerictextData, NumerictextData?.data, testComponentId]);
  const handleOnSave = async () => {
    // !puspanjali---
    const vSpecialData = getSpecialInstruction?.map((x) => ({
      swt_instruction: x?.swt_instruction,
      swt_print_on_report_normal: x?.swt_print_on_report_normal,
      swt_print_special_instruction_normal:
        x?.swt_print_special_instruction_normal,
      swt_view_on_test_result_entry_normal:
        x?.swt_view_on_test_result_entry_normal,
      tgl_btn_note_type: x?.tgl_btn_note_type,
      txt_description_normal: x?.txt_description_normal,
      txt_special_instruction_label_normal:
        x?.txt_special_instruction_label_normal,
      swt_show_remarks: x?.swt_show_remarks,
      tgl_btn_note_type_remarks: x?.tgl_btn_note_type_remarks,
      txt_remarks_label: x?.txt_remarks_label,
    }));
    const vUSG = componentMasterStore?.getUSG() || [];
    const vCTScan = componentMasterStore?.getCtScan() || [];
    const vText = componentMasterStore?.getText() || [];
    const mergedUSGData = vUSG.map(
      (
        x: { usg_reference_id: string; ddl_result_type: string },
        index: number,
      ) => {
        const vAdditional = vUSG[index]?.additionalFieldList?.map((field) => ({
          ...field,
          usg_reference_id: x?.usg_reference_id || null, // Add reference_id if it exists or set it to null
        }));
        return {
          ...x,
          ...vSpecialData[index],
          ...(x.ddl_result_type !== "FREETEXT"
            ? { additionalFieldList: vAdditional }
            : { additionalFieldList: [] }),
        };
      },
    );
    const mergedCTScanData = vCTScan.map((x, index) => {
      const vAdditional = vCTScan[index]?.additionalFieldList?.map((field) => ({
        ...field,
        ctscan_reference_id: x?.ctscan_reference_id || null, // Add reference_id if it exists or set it to null
      }));
      return {
        ...x,
        ...vSpecialData[index],
        ...(x.ddl_result_type !== "FREETEXT"
          ? { additionalFieldList: vAdditional }
          : { additionalFieldList: [] }),
      };
    });
    const mergedTextData = vText.map((x, index) => {
      const vAdditional = vText[index]?.additionalFieldList.map((field) => ({
        ...field,
        text_reference_id: x?.text_reference_id || null, // Add reference_id if it exists or set it to null
      }));
      return {
        ...x,
        ...vSpecialData[index],
        ...(x.ddl_result_type !== "FREETEXT"
          ? { additionalFieldList: vAdditional }
          : { additionalFieldList: [] }),
      };
    });

    let formData = await componentDetails?.current?.getData(true);
    // const {
    //   test_component_group_reference_id,
    //   test_component_group_club_reference_id,
    //   ...headerData
    // } = formData?.param as IcomponentsDetails;
    let tabularDataTypeDetails = await testTypeDetailsRef?.current?.tabularData();
    let checkTabular = await testTypeDetailsRef?.current?.tabularValid();

    // console.log("mergedUSGData", vMultipleGroupType);
    let usgDetails = await testTypeDetailsRef?.current?.usgData();
    if (usgDetails?.isValidated === false) {
      return;
    }
    let ctScanDetails = await testTypeDetailsRef?.current?.ctScanData();
    if (ctScanDetails?.isValidated === false) {
      return;
    }
    let textDetails = await testTypeDetailsRef?.current?.textData();
    if (textDetails?.isValidated === false) {
      return;
    }
    let addition_details = await additionalDetailTRef?.current?.getData();
    console.log("addition_details", addition_details);

    let componentData;
    let testTypeData;
    let additionalData;
    let validCheck;
    // let vnumerictext = numerictext?.map((x, index) => {
    //   return {
    //     ...x,
    //     columnsData: x?.columnsData ?? [
    //       {
    //         id: null,
    //         label: null,
    //         swt_name: null,
    //         width: null,
    //         name: null,
    //         swt_value: false,
    //       },
    //     ],
    //     ...vSpecialData[index],
    //     test_component_reference_id:
    //       formData?.param?.test_component_reference_id,
    //     test_component_id: test_component_id,
    //   };
    // });
    let vmammogram = getMammography?.map((x, index) => {
      return {
        ...x,
        ...vSpecialData[index],
        test_component_reference_id:
          formData?.param?.test_component_reference_id,
        test_component_id: test_component_id,
      };
    });
    let tabularData = tabularDataTypeDetails?.map((xData, index) => {
      return {
        ...xData,
        test_component_reference_id:
          formData?.param?.test_component_reference_id,
      };
    });
    if (formData?.param?.ddl_test_type === "TABULAR") {
      (componentData = formData.param), (testTypeData = tabularData);
      validCheck = checkTabular;
      additionalData = {
        ...addition_details?.additionalData,
        test_component_reference_id:
          formData?.param?.test_component_reference_id,
        test_component_id: test_component_id,
      };
    }
    if (formData?.param?.ddl_test_type === "CTSCAN") {
      (componentData = formData.param), (testTypeData = mergedCTScanData);
      additionalData = {
        ...addition_details?.additionalData,
        test_component_reference_id:
          formData?.param?.test_component_reference_id,
        test_component_id: test_component_id,
      };
    }
    //  else if (formData?.param?.ddl_test_type === "NUMERIC") {
    //   const numericJSON = getNumericData.map((x, index) => {
    //     // let dt_active_from = new Date(x?.dt_active_from).toISOString();
    //     // let dt_active_to = new Date(x?.dt_active_to).toISOString();
    //     return {
    //       ...x,
    //       dt_active_from: x?.dt_active_from ?? null,
    //       dt_active_to: x?.dt_active_to ?? null,
    //       test_component_reference_id:
    //         formData?.param?.test_component_reference_id,
    //       test_component_id: test_component_id,
    //       ...getSpecialInstruction[index],
    //     };
    //   });
    //   (componentData = formData.param), (testTypeData = numericJSON);
    //   additionalData = {
    //     ...addition_details?.additionalData,
    //     test_component_reference_id:
    //       formData?.param?.test_component_reference_id,
    //     test_component_id: test_component_id,
    //   };
    // }
    else if (formData?.param?.ddl_test_type === "NUMERIC") {
      const numericJSON = getNumericData
        .filter((x) => x?.isValid)
        .map((x, index) => {
          return {
            ...x,
            dt_active_from: x?.dt_active_from ?? null,
            dt_active_to: x?.dt_active_to ?? null,
            test_component_reference_id:
              formData?.param?.test_component_reference_id,
            test_component_id: test_component_id,
            ...getSpecialInstruction[index],
          };
        });
      (componentData = formData.param), (testTypeData = numericJSON);
      additionalData = {
        ...addition_details?.additionalData,
        test_component_reference_id:
          formData?.param?.test_component_reference_id,
        test_component_id: test_component_id,
      };
    } else if (formData?.param?.ddl_test_type === "CULTURE_TEST") {
      const vCulture = componentMasterStore?.getCultureTest() || [];
      const mergedCulture = vCulture?.map((x, index) => {
        return {
          ...x,
          ...vSpecialData[index],
        };
      });
      const cultureLineRefId = uuidv4();
      const cultureData = mergedCulture?.map((x, index) => {
        return {
          cluture_header_id: 0,
          test_component_id: Number(test_component_id),
          test_component_reference_id:
            formData?.param?.test_component_reference_id,
          txt_caption: x?.txt_caption,
          ddl_gender_codes: x?.ddl_gender_codes,
          ddl_age_from_stream: x?.ddl_age_from_stream,
          ddl_age_to_stream: x?.ddl_age_to_stream,
          txt_age_from: x?.txt_age_from,
          txt_age_to: x?.txt_age_to,
          swt_print_special_instruction_normal:
            x?.swt_print_special_instruction_normal,
          swt_print_on_report_normal: x?.swt_print_on_report_normal,
          swt_view_on_test_result_entry_normal:
            x?.swt_view_on_test_result_entry_normal,
          txt_special_instruction_label_normal:
            x?.txt_special_instruction_label_normal,
          txt_description_normal: x?.txt_description_normal,
          swt_is_colony_count: x?.swt_is_colony_count,
          txt_colony_count_default_value: x?.txt_colony_count_default_value,
          txt_colony_count_label: x?.txt_colony_count_label,
          swt_is_gram_strain: x?.swt_is_gram_strain,
          ddl_gram_stain_default_value: x?.ddl_gram_stain_default_value,
          txt_gram_strain_label: x?.txt_gram_strain_label,
          swt_is_organism: x?.swt_is_organism,
          ddl_organism_default_value: x?.ddl_organism_default_value,
          txt_organism_isolated_label: x?.txt_organism_isolated_label,
          swt_is_solid_media: x?.swt_is_solid_media,
          ddl_solid_media_default_value: x?.ddl_solid_media_default_value,
          txt_solid_media_label: x?.txt_solid_media_label,
          swt_is_liquid_media: x?.swt_is_liquid_media,
          ddl_liquid_media_default_value: x?.ddl_liquid_media_default_value,
          txt_liquid_media_label: x?.txt_liquid_media_label,
          swt_is_report_type: x?.swt_is_report_type,
          report_type_default_value: x?.report_type_default_value,
          txt_report_type_label: x?.txt_report_type_label,
          swt_culture_type: x?.swt_culture_type,
          txt_code: x?.txt_code,
          ddl_max_count: x?.ddl_max_count,
          swt_status: x?.swt_status,
          txt_description: x?.txt_description_normal,
          atc_test_component_id: x?.atc_test_component?.test_component_id,
          json_culture_test_lines: x?.json_culture_test_lines?.map(
            (item, index) => {
              return {
                culture_test_line_id: item?.culture_test_line_id,
                sequence_no: item?.sequence_no,
                gram_strain_id: item?.gram_strain_id,
                anti_medicine_list_id: item?.anti_medicine_list_id,
                status: item?.status,
                anti_medicine_list_name: item?.anti_medicine_list_name,
                line_reference_id: cultureLineRefId,
                antibiotic_line_id: 0,
                cluture_header_id: 0,
              };
            },
          ),
          swt_instruction: x?.swt_instruction,
          tgl_btn_note_type: x?.tgl_btn_note_type,
        };
      });
    } else if (formData?.param?.ddl_test_type === "NUMERIC_CLUB") {
      const jsonClubData = getNumericClub?.map((item, index) => ({
        ...item,
        ...getSpecialInstruction[index],
        test_component_reference_id:
          formData?.param?.test_component_reference_id,
        test_component_id: test_component_id,
        test_group_club_id: 0,
        test_group_club_segment_id: null,
        numeric_club: item?.numeric_club?.map((x) => ({
          ...x,
          test_group_club_detail_id: 0,
          test_component_group_club_reference_id:
            item?.test_component_group_club_reference_id,
        })),
      }));
      testTypeData = jsonClubData;
      console.log("jsonClubData", jsonClubData);

      additionalData = {
        ...addition_details?.additionalData,
        test_component_reference_id:
          formData?.param?.test_component_reference_id,
        test_component_id: test_component_id,
      };
    } else if (formData?.param?.ddl_test_type === "NUMERIC_GROUP") {
      const test_component_id = formData?.param?.test_component_id;
      const jsonNumericGroupData = getNumericGroup?.map((item, index) => ({
        ...item,
        ...getSpecialInstruction[index],
        test_component_id: test_component_id,
        test_component_group_id: 0,
        test_component_group_segment_id: null,
        test_component_reference_id:
          formData?.param?.test_component_reference_id,
        numeric_group: item?.numeric_group?.map((x) => ({
          ...x,
          test_component_group_id: 0,
          test_component_group_reference_id:
            item?.test_component_group_reference_id,
        })),
      }));

      testTypeData = jsonNumericGroupData;
      console.log("jsonNumericGroupData", jsonNumericGroupData);
      additionalData = {
        ...addition_details?.additionalData,
        test_component_reference_id:
          formData?.param?.test_component_reference_id,
        test_component_id: test_component_id,
      };
    } else if (formData?.param?.ddl_test_type === "GROUP_TYPE") {
      let valid = await group_type?.current?.getData();
      if (valid?.isValidated) {
        return false;
      }
      componentData = formData.param;
      const GroupType = componentMasterStore?.getGroupTypeData() || [];
      let header_reference_id = uuidv4();
      let vGroupType = GroupType?.filter((x) => x?.isValid === true);
      const mergedGroupTypeData = vGroupType.map((x, index: number) => {
        return {
          is_valid: x?.isValid,
          reference_id: uuidv4(),
          reference_type: "GROUP_TYPE",
          test_component_reference_id:
            formData?.param?.test_component_reference_id,
          test_component_id: Number(test_component_id),
          group_type_header_id: getGroupType
            ? getGroupType?.data?.[index]?.group_type_header_id
            : 0,
          group_type_line_id: getGroupType
            ? getGroupType?.data?.[index]?.group_type_line_id
            : 0,

          txt_caption: x?.txt_caption,
          ddl_gender_codes: x?.ddl_gender_codes,
          ddl_age_from_stream: x?.ddl_age_from_stream,
          ddl_age_to_stream: x?.ddl_age_to_stream,
          txt_age_from: x?.txt_age_from,
          txt_age_to: x?.txt_age_to,
          swt_special_instruction: Boolean(vSpecialData[index]?.swt_instruction)
            ? 1
            : 0,
          txt_special_instruction:
            vSpecialData[index]?.txt_special_instruction_label_normal,
          swt_show_special_instruction: Boolean(
            vSpecialData[index]?.swt_print_special_instruction_normal,
          )
            ? 1
            : 0,
          txt_show_special_instruction_on_result:
            vSpecialData[index]?.txt_description_normal,
          swt_show_remarks: vSpecialData[index]?.swt_show_remarks,
          tgl_btn_note_type: vSpecialData[index]?.tgl_btn_note_type,
          tgl_btn_note_type_remarks:
            vSpecialData[index]?.tgl_btn_note_type_remarks,
          txt_remarks_label: vSpecialData[index]?.txt_remarks_label,
          group_type_list: x?.group_type_list?.map((item) => {
            return {
              line_reference_id: item?.line_reference_id,
              test_component_reference_id:
                formData?.param?.test_component_reference_id,
              header_reference_id: header_reference_id,
              group_type_line_id: null,
              group_type_header_id: null,
              txt_sequence_no: item?.txt_sequence_no,
              txt_line_code: item?.txt_line_code,
              txt_display_name: item?.txt_display_name,
              txt_print_name: item?.txt_print_name,
              txt_short_name: item?.txt_short_name,
              txt_item_icon_path: item?.txt_item_icon_path,
              swt_status: item?.swt_status,
              ddl_uom: item?.ddl_uom,
            };
          }),
        };
      });
      console.log("getDatagg111", vGroupType, mergedGroupTypeData);
      testTypeData = mergedGroupTypeData;
      additionalData = {
        ...addition_details?.additionalData,
        test_component_reference_id:
          formData?.param?.test_component_reference_id,
        test_component_id: test_component_id,
      };
    } else if (formData?.param?.ddl_test_type === "MULTIPLE_GROUP_TYPE") {
      const vMultipleGroup =
        componentMasterStore?.getMultipleGroupTypeData() || [];
      let data = vMultipleGroup?.map((x, index) => {
        let header_reference_id = uuidv4();
        return {
          txt_caption: x?.txt_caption,
          ddl_gender_codes: x?.ddl_gender_codes,
          ddl_age_from_stream: x?.ddl_age_from_stream,
          ddl_age_to_stream: x?.ddl_age_to_stream,
          txt_age_from: x?.txt_age_from,
          txt_age_to: x?.txt_age_to,
          test_component_id:
            Number(test_component_id) === 0 ? null : Number(test_component_id),
          header_reference_id: header_reference_id,
          test_component_reference_id:
            formData?.param?.test_component_reference_id,
          group_type_header_id: null,
          swt_status: 1,
          tgl_btn_note_type: vSpecialData[index]?.tgl_btn_note_type,
          swt_print_on_report_normal: vSpecialData[index]
            ?.swt_print_on_report_normal
            ? 1
            : 0,
          swt_view_on_test_result_entry_normal: vSpecialData[index]
            ?.swt_view_on_test_result_entry_normal
            ? 1
            : 0,
          swt_special_instruction: Boolean(vSpecialData[index]?.swt_instruction)
            ? 1
            : 0,
          txt_special_instruction:
            vSpecialData[index]?.txt_special_instruction_label_normal,
          swt_show_special_instruction: Boolean(
            vSpecialData[index]?.swt_print_special_instruction_normal,
          )
            ? 1
            : 0,
          txt_show_special_instruction_on_result:
            vSpecialData[index]?.txt_description_normal,
          swt_show_remarks: vSpecialData[index]?.swt_show_remarks,
          tgl_btn_note_type_remarks:
            vSpecialData[index]?.tgl_btn_note_type_remarks,
          txt_remarks_label: vSpecialData[index]?.txt_remarks_label,
          multiple_group_type: x?.multiple_group_type?.map((item, index) => {
            return {
              line_reference_id: item?.line_reference_id,
              test_component_reference_id:
                formData?.param?.test_component_reference_id,
              txt_sequence_no_list: item?.txt_sequence_no_list,
              atc_test_component_id:
                Number(item?.atc_test_component_id) === 0
                  ? null
                  : Number(item?.atc_test_component_id),
              header_reference_id: header_reference_id,
              group_type_line_id: null,
              group_type_header_id: null,
              swt_status: item?.swt_status,
              txt_test_display_name: item?.txt_test_display_name,
              txt_test_methodology_name: item?.txt_test_methodology_name,
            };
          }),
        };
      });
      let addition_details = await additionalDetailTRef?.current?.getData();
      componentData = { ...formData?.param, test_component_id: null };
      additionalData = {
        ...addition_details?.additionalData,
        test_component_reference_id:
          formData?.param?.test_component_reference_id,
        test_component_id: test_component_id,
      };
      testTypeData = data;
    } else if (formData?.param?.ddl_test_type === "NUMERIC_TEXT") {
      const vnumerictext = numerictext
        ?.filter((x) => x?.isValid)
        ?.map((x, index) => {
          return {
            ...x,
            columnsData: x?.columnsData ?? [
              {
                id: null,
                label: null,
                swt_name: null,
                width: null,
                name: null,
                swt_value: false,
              },
            ],
            ...vSpecialData[index],
            test_component_reference_id:
              formData?.param?.test_component_reference_id,
            test_component_id: test_component_id,
          };
        });

      (componentData = formData.param), (testTypeData = vnumerictext);
      additionalData = {
        ...addition_details?.additionalData,
        test_component_reference_id:
          formData?.param?.test_component_reference_id,
        test_component_id: test_component_id,
      };
    } else if (formData?.param?.ddl_test_type === "MAMMOGRAM") {
      (componentData = formData.param), (testTypeData = vmammogram);
      additionalData = {
        ...addition_details?.additionalData,
        test_component_reference_id:
          formData?.param?.test_component_reference_id,
        test_component_id: test_component_id,
      };
    }

    let valid1 = await additionalDetailTRef?.current?.getData();
    let valid2 = await additionalDetailTRef?.current?.getData()?.valid2;
    console.log("valid1", valid1, valid2);

    if (
      formData === undefined ||
      formData === null ||
      formData.isValidated === true ||
      validCheck === false ||
      valid1?.valid1 === false ||
      valid1?.valid2 === false
    ) {
      setSectionProperties((prev) => ({
        ...prev,
        isSavingLoading: false,
      }));
      return;
    }

    const request = {
      json_test_component: JSON.stringify([formData?.param]),
      json_Data: JSON.stringify(testTypeData),
      flag: `${
        formData?.param?.ddl_test_type === "MULTIPLE_GROUP_TYPE"
          ? "MULTIPLE_GROUP"
          : formData?.param?.ddl_test_type ?? ""
      }`,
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
    console.log("Jsondata---", request);

    try {
      let res = await InsertUpdateTestComponentsEP(request);
      toast[res.action as "success"](res?.title);
      if (res.data?.reference_id) {
        console.log("resData", res);
        setReference_type(res?.data?.reference_type);
        setTest_coomponent_id(res.data?.reference_id);
        setTestComponentId(Number(res.data?.reference_id));
        tabularRefechData();
        NumerictextRefechData();
        await refetchListRef?.current?.refresh();
      }
    } catch (error) {
      toast.error("something went wrong");
    } finally {
      setSectionProperties((prev) => ({
        ...prev,
        isSavingLoading: false,
      }));
    }
  };

  const handleOnUpdate = async () => {
    const vSpecial = componentMasterStore?.getSpecialInstructionDta() || [];
    const vSpecialData = vSpecial?.map((x) => ({
      swt_instruction: x?.swt_instruction,
      swt_print_on_report_normal: x?.swt_print_on_report_normal,
      swt_print_special_instruction_normal:
        x?.swt_print_special_instruction_normal,
      swt_view_on_test_result_entry_normal:
        x?.swt_view_on_test_result_entry_normal,
      tgl_btn_note_type: x?.tgl_btn_note_type,
      txt_description_normal: x?.txt_description_normal,
      txt_special_instruction_label_normal:
        x?.txt_special_instruction_label_normal,
      swt_show_remarks: x?.swt_show_remarks,
      tgl_btn_note_type_remarks: x?.tgl_btn_note_type_remarks,
      txt_remarks_label: x?.txt_remarks_label,
    }));
    let componentData;
    let testTypeData;
    let additionalData;
    let formData = await componentDetails?.current?.getData(true);
    const {
      test_component_group_reference_id,
      test_component_group_club_reference_id,
      ...headerData
    } = formData?.param as IcomponentsDetails;
    if (formData?.param?.ddl_test_type === "GROUP_TYPE") {
      let valid = await group_type?.current?.getData();
      if (valid?.isValidated) {
        return false;
      }
      const vGroupType = componentMasterStore?.getGroupTypeData() || [];
      console.log("getDatagg1", valid);
      let header_reference_id = uuidv4();
      const mergedGroupTypeData = vGroupType.map((x, index: number) => {
        return {
          is_valid: x?.isValid,
          reference_id: uuidv4(),
          reference_type: "GROUP_TYPE",
          test_component_reference_id:
            formData?.param?.test_component_reference_id,
          test_component_id: Number(test_component_id),
          group_type_header_id: getGroupType
            ? getGroupType?.data?.[index]?.group_type_header_id
            : 0,
          group_type_line_id: getGroupType
            ? getGroupType?.data?.[index]?.group_type_line_id
            : 0,

          txt_caption: x?.txt_caption,
          ddl_gender_codes: x?.ddl_gender_codes,
          ddl_age_from_stream: x?.ddl_age_from_stream,
          ddl_age_to_stream: x?.ddl_age_to_stream,
          txt_age_from: x?.txt_age_from,
          txt_age_to: x?.txt_age_to,
          swt_special_instruction: Boolean(vSpecialData[index]?.swt_instruction)
            ? 1
            : 0,
          txt_special_instruction:
            vSpecialData[index]?.txt_special_instruction_label_normal,
          swt_show_special_instruction: Boolean(
            vSpecialData[index]?.swt_print_special_instruction_normal,
          )
            ? 1
            : 0,
          txt_show_special_instruction_on_result:
            vSpecialData[index]?.txt_description_normal,
          swt_show_remarks: vSpecialData[index]?.swt_show_remarks,
          tgl_btn_note_type: vSpecialData[index]?.tgl_btn_note_type,
          tgl_btn_note_type_remarks:
            vSpecialData[index]?.tgl_btn_note_type_remarks,
          txt_remarks_label: vSpecialData[index]?.txt_remarks_label,
          group_type_list: x?.group_type_list?.map((item) => {
            return {
              line_reference_id: item?.line_reference_id,
              test_component_reference_id:
                formData?.param?.test_component_reference_id,
              header_reference_id: header_reference_id,
              group_type_line_id: null,
              group_type_header_id: null,
              txt_sequence_no: item?.txt_sequence_no,
              txt_line_code: item?.txt_line_code,
              txt_display_name: item?.txt_display_name,
              txt_print_name: item?.txt_print_name,
              txt_short_name: item?.txt_short_name,
              txt_item_icon_path: item?.txt_item_icon_path,
              swt_status: item?.swt_status,
              ddl_uom: item?.ddl_uom,
            };
          }),
        };
      });
      testTypeData = mergedGroupTypeData;
    }
    if (formData?.param?.ddl_test_type === "MULTIPLE_GROUP_TYPE") {
      const vMultipleGroup =
        componentMasterStore?.getMultipleGroupTypeData() || [];
      let data = vMultipleGroup?.map((x, index) => {
        let header_reference_id = uuidv4();
        return {
          txt_caption: x?.txt_caption,
          ddl_gender_codes: x?.ddl_gender_codes,
          ddl_age_from_stream: x?.ddl_age_from_stream,
          ddl_age_to_stream: x?.ddl_age_to_stream,
          txt_age_from: x?.txt_age_from,
          txt_age_to: x?.txt_age_to,
          test_component_id:
            Number(test_component_id) === 0 ? null : Number(test_component_id),
          header_reference_id: header_reference_id,
          test_component_reference_id:
            formData?.param?.test_component_reference_id,
          group_type_header_id: null,
          swt_status: 1,
          tgl_btn_note_type: vSpecialData[index]?.tgl_btn_note_type,
          swt_print_on_report_normal: vSpecialData[index]
            ?.swt_print_on_report_normal
            ? 1
            : 0,
          swt_view_on_test_result_entry_normal: vSpecialData[index]
            ?.swt_view_on_test_result_entry_normal
            ? 1
            : 0,
          swt_special_instruction: Boolean(vSpecialData[index]?.swt_instruction)
            ? 1
            : 0,
          txt_special_instruction:
            vSpecialData[index]?.txt_special_instruction_label_normal,
          swt_show_special_instruction: Boolean(
            vSpecialData[index]?.swt_print_special_instruction_normal,
          )
            ? 1
            : 0,
          txt_show_special_instruction_on_result:
            vSpecialData[index]?.txt_description_normal,
          swt_show_remarks: vSpecialData[index]?.swt_show_remarks,
          tgl_btn_note_type_remarks:
            vSpecialData[index]?.tgl_btn_note_type_remarks,
          txt_remarks_label: vSpecialData[index]?.txt_remarks_label,
          multiple_group_type: x?.multiple_group_type?.map((item, index) => {
            return {
              line_reference_id: item?.line_reference_id,
              test_component_reference_id:
                formData?.param?.test_component_reference_id,
              txt_sequence_no_list: item?.txt_sequence_no_list,
              atc_test_component_id:
                Number(item?.atc_test_component_id) === 0
                  ? null
                  : Number(item?.atc_test_component_id),
              header_reference_id: header_reference_id,
              group_type_line_id: null,
              group_type_header_id: null,
              swt_status: item?.swt_status,
              txt_test_display_name: item?.txt_test_display_name,
              txt_test_methodology_name: item?.txt_test_methodology_name,
            };
          }),
        };
      });
      let addition_details = await additionalDetailTRef?.current?.getData();
      additionalData = {
        ...addition_details,
        test_component_reference_id:
          formData?.param?.test_component_reference_id,
        test_component_id:
          Number(test_component_id) === 0 ? null : Number(test_component_id),
      };
      testTypeData = data;
    }
    if (formData?.param?.ddl_test_type === "NUMERIC_GROUP") {
      const jsonNumericGroupData = getNumericGroup?.map((item, index) => {
        const specialIns = getSpecialInstruction[index];
        const vSpecialData = omit(specialIns, ["reference_id"]);
        return {
          ...item,
          ...vSpecialData,
          // test_component_id: test_component_id,
          test_component_group_id: test_component_id,
          numeric_group: item?.numeric_group?.map((x) => ({
            ...x,
            test_component_id: test_component_id,
            test_component_group_id: test_component_id,
            test_component_group_reference_id:
              item?.test_component_group_reference_id,
          })),
        };
      });
      testTypeData = jsonNumericGroupData;
    }
    if (formData?.param?.ddl_test_type === "NUMERIC") {
      testTypeData = getNumericData.map((x, index) => {
        // let dt_active_from = new Date(x?.dt_active_from) ?? null;
        // let dt_active_to = new Date(x?.dt_active_to) ?? null;
        return {
          ...x,
          dt_active_from: x?.dt_active_from ?? null,
          dt_active_to: x?.dt_active_to ?? null,
          test_component_reference_id:
            formData?.param?.test_component_reference_id,
          test_component_id: test_component_id,
          ...getSpecialInstruction[index],
        };
      });
      console.log("testTypeData", testTypeData);
    }
    if (formData?.param?.ddl_test_type === "NUMERIC_CLUB") {
      // const vCulb = await testTypeDetailsRef?.current?.numericClubData()
      const test_component_group_club_reference_id = uuidv4();
      const jsonClubData = getNumericClub?.map((item, index) => {
        const specialIns = getSpecialInstruction[index];
        const vSpecialData = omit(specialIns, ["reference_id"]);
        return {
          ...item,
          ...vSpecialData,
          test_component_group_club_reference_id:
            item?.test_component_group_club_reference_id,
          test_group_club_id: test_component_id,
          numeric_club: item?.numeric_club?.map((x) => ({
            ...x,
            line_reference_id: uuidv4(),
            test_group_club_id: test_component_id,
            test_component_group_club_reference_id:
              item?.test_component_group_club_reference_id,
            test_group_club_detail_id: x?.test_group_club_detail_id
              ? x?.test_group_club_detail_id
              : 0,
          })),
        };
      });
      testTypeData = jsonClubData;
    }
    if (formData?.param?.ddl_test_type === "MAMMOGRAM") {
      testTypeData = getMammography.map((x, index) => {
        return {
          ...x,
          test_component_reference_id:
            formData?.param?.test_component_reference_id,
          test_component_id: test_component_id,
          ...getSpecialInstruction[index],
        };
      });
    }
    if (formData?.param?.ddl_test_type === "NUMERIC_TEXT") {
      testTypeData = numerictext.map((x, index: number) => {
        const vData = NumerictextData?.data[index]?.horizontal_data;
        const AdditionalData =
          NumerictextData?.data[index]?.additionalFieldList ?? [];
        return {
          ...x,
          test_component_reference_id:
            formData?.param?.test_component_reference_id,
          test_component_id: test_component_id,
          horizontal_data: x?.horizontal_data?.map((item, cIndex) => {
            const cData = vData?.[cIndex];
            if (cData?.numerictext_header_id === item?.numerictext_header_id) {
              return {
                ...item,
                numerictext_line_id: cData?.numerictext_line_id,
                numerictext_header_id: cData?.numerictext_header_id,
              };
            } else {
              return {
                ...item,
                numerictext_line_id: null,
                numerictext_header_id: null,
              };
            }
          }),
          additionalFieldList: x?.additionalFieldList?.map((aitem, aIndex) => {
            const vAdditionalData = AdditionalData?.[aIndex];
            if (
              vAdditionalData?.numerictext_header_id ===
              aitem?.numerictext_header_id
            ) {
              return {
                ...aitem,
                numerictext_additional_id:
                  vAdditionalData?.numerictext_additional_id ?? 0,
                numerictext_header_id:
                  vAdditionalData?.numerictext_header_id ?? 0,
              };
            } else {
              return {
                ...aitem,
                numerictext_additional_id: 0,
                numerictext_header_id: 0,
              };
            }
          }),
          columnsData: x?.columnsData ?? [
            {
              id: null,
              label: null,
              swt_name: null,
              width: null,
              name: null,
              swt_value: false,
            },
          ],

          ...getSpecialInstruction[index],
        };
      });
    }
    console.log("testTypeData", testTypeData);
    const request = {
      json_test_component: JSON.stringify([]),
      json_Data: JSON.stringify(testTypeData),
      flag: `${
        formData?.param?.ddl_test_type === "MULTIPLE_GROUP_TYPE"
          ? "MULTIPLE_GROUP"
          : formData?.param?.ddl_test_type ?? ""
      }`,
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
      if (res.data?.reference_id) {
        console.log("resData", res);
        setReference_type(res?.data?.reference_type);
        setTest_coomponent_id(res.data?.reference_id);
        await NumerictextRefechData();
      }
    } catch (error) {
      toast.error("something went wrong");
    } finally {
      setSectionProperties((prev) => ({
        ...prev,
        isSavingLoading: false,
      }));
    }
  };
  const HanldeOnSave = async () => {
    const vSpecial = componentMasterStore?.getSpecialInstructionDta() || [];
    const vSpecialData = vSpecial?.map((x) => ({
      swt_instruction: x?.swt_instruction,
      swt_print_on_report_normal: x?.swt_print_on_report_normal,
      swt_print_special_instruction_normal:
        x?.swt_print_special_instruction_normal,
      swt_view_on_test_result_entry_normal:
        x?.swt_view_on_test_result_entry_normal,
      tgl_btn_note_type: x?.tgl_btn_note_type,
      txt_description_normal: x?.txt_description_normal,
      txt_special_instruction_label_normal:
        x?.txt_special_instruction_label_normal,
      swt_show_remarks: x?.swt_show_remarks,
      tgl_btn_note_type_remarks: x?.tgl_btn_note_type_remarks,
      txt_remarks_label: x?.txt_remarks_label,
    }));
    let componentData;
    let testTypeData;
    let additionalData;
    let formData = await componentDetails?.current?.getData(true);

    let addition_details = await additionalDetailTRef?.current?.getData();

    const {
      test_component_group_reference_id,
      test_component_group_club_reference_id,
      ...headerData
    } = formData?.param as IcomponentsDetails;
    if (formData?.param?.ddl_test_type === "GROUP_TYPE") {
      let valid = await group_type?.current?.getData();
      if (valid?.isValidated) {
        return false;
      }

      const GroupType = componentMasterStore?.getGroupTypeData() || [];
      let header_reference_id = uuidv4();
      let vGroupType = GroupType?.filter((x) => x?.isValid === true);
      const mergedGroupTypeData = vGroupType.map((x, index: number) => {
        return {
          test_age_gender_segment_id: x?.test_age_gender_segment_id,
          is_valid: x?.isValid,
          header_reference_id: header_reference_id,
          // reference_id: uuidv4(),
          reference_type: "GROUP_TYPE",
          test_component_reference_id:
            formData?.param?.test_component_reference_id,
          test_component_id: Number(test_component_id),
          group_type_header_id: getGroupType
            ? getGroupType?.data?.[index]?.group_type_header_id
            : 0,
          group_type_line_id: getGroupType
            ? getGroupType?.data?.[index]?.group_type_line_id
            : 0,

          txt_caption: x?.txt_caption,
          ddl_gender_codes: x?.ddl_gender_codes,
          ddl_age_from_stream: x?.ddl_age_from_stream,
          ddl_age_to_stream: x?.ddl_age_to_stream,
          txt_age_from: x?.txt_age_from,
          txt_age_to: x?.txt_age_to,
          swt_special_instruction: Boolean(vSpecialData[index]?.swt_instruction)
            ? 1
            : 0,
          txt_special_instruction:
            vSpecialData[index]?.txt_special_instruction_label_normal,
          swt_show_special_instruction: Boolean(
            vSpecialData[index]?.swt_print_special_instruction_normal,
          )
            ? 1
            : 0,
          txt_show_special_instruction_on_result:
            vSpecialData[index]?.txt_description_normal,
          swt_show_remarks: vSpecialData[index]?.swt_show_remarks,
          tgl_btn_note_type: vSpecialData[index]?.tgl_btn_note_type,
          tgl_btn_note_type_remarks:
            vSpecialData[index]?.tgl_btn_note_type_remarks,
          txt_remarks_label: vSpecialData[index]?.txt_remarks_label,
          group_type_list: x?.group_type_list?.map((item) => {
            return {
              line_reference_id: item?.line_reference_id,
              test_component_reference_id:
                formData?.param?.test_component_reference_id,
              header_reference_id: header_reference_id,
              group_type_line_id: null,
              group_type_header_id: null,
              txt_sequence_no: item?.txt_sequence_no,
              txt_line_code: item?.txt_line_code,
              txt_display_name: item?.txt_display_name,
              txt_print_name: item?.txt_print_name,
              txt_short_name: item?.txt_short_name,
              txt_item_icon_path: item?.txt_item_icon_path,
              swt_status: item?.swt_status,
              ddl_uom: item?.ddl_uom,
            };
          }),
        };
      });
      console.log("getDatagg111", vGroupType, mergedGroupTypeData);
      testTypeData = mergedGroupTypeData;
      additionalData = {
        ...addition_details?.additionalData,
        test_component_reference_id:
          formData?.param?.test_component_reference_id,
        test_component_id: test_component_id,
      };
    }

    console.log("testTypeData", testTypeData);
    const request = {
      json_additional_details: JSON.stringify([additionalData]),
      json_test_component: JSON.stringify([formData?.param]),
      json_Data: JSON.stringify(testTypeData),
      flag: `${
        formData?.param?.ddl_test_type === "MULTIPLE_GROUP_TYPE"
          ? "MULTIPLE_GROUP"
          : formData?.param?.ddl_test_type ?? ""
      }`,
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
      let res = await InsertUpdateTestComponentsEP(request);
      toast[res.action as "success"](res?.title);
      if (res.data?.reference_id) {
        console.log("resData", res);
        setReference_type(res?.data?.reference_type);
        setTest_coomponent_id(res.data?.reference_id);
        // await NumerictextRefechData();
      }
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
    value: string,
  ): void {
    if (flag === "NEW") {
      genderRefechData();
      setTestComponentId(0);
      setTest_coomponent_id(0);
      componentDetails?.current?.clearAll();
      additionalDetailTRef?.current?.clearAll();
      componentMasterStore?.clearStoreAll();
      window.history.replaceState(null, "", window.location.pathname);
    }
    if (flag === "SAVE") {
      handleOnSave();
      HanldeOnSave();
    }
  }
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

  if (isFormError) {
    throw new CustomPageLoadError(
      "SERVER_ERROR",
      "E0001",
      "ComponentMasterDetailsForm",
      "Dms_components_master_section",
      null,
      "System error message",
      "Custom",
      "Oh no! Something went wrong.",
    );
  }

  const segmentColValues:
    | IComponentDetailsFormTabs
    | undefined = React.useMemo(() => {
    const segmentValues: IComponentDetailsFormTabs = {};

    if (!isFormError && formData) {
      for (const [key, value] of Object.entries(formData)) {
        if (Array.isArray(value)) {
          for (const f_tabs of value) {
            segmentValues[
              (f_tabs.tab_internal_control_id as unknown) as "tab_component_details"
            ] = f_tabs;

            for (const c_tabs of Object.entries(f_tabs)) {
              var ccl = new Map();
              if (Array.isArray(c_tabs[1])) {
                for (const f_ccl of c_tabs[1]) {
                  ccl.set(f_ccl.column_internal_control_id, f_ccl);
                }
                if (segmentValues) {
                  segmentValues[
                    (f_tabs?.tab_internal_control_id as unknown) as "tab_component_details"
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
  let columns = segmentColValues?.tab_component_details?.columns;

  const [printName, setPrintName] = React.useState<string>();
  const [displayName, setDisplayName] = React.useState<string>();
  const [shortName, setShortName] = React.useState<string>();
  const [formula, setFormula] = React.useState<boolean | undefined>(false);
  const printNameCB = React.useCallback(
    (
      vPrintName?: string,
      vDisplayName?: string,
      vShortName?: string,
      vUseFormula?: boolean,
    ) => {
      setPrintName(vPrintName);
      setDisplayName(vDisplayName);
      setShortName(vShortName);
      setFormula(vUseFormula);
    },
    [printName, formula, shortName, displayName],
  );

  console.log("props?.txt_display_name", formula);
  const [componentId, setComponentId] = React.useState(0);
  const onHandleItemClick = React.useCallback((pComponentID: number) => {
    setComponentId(pComponentID);
  }, []);

  const [loaded, setLoaded] = React.useState<boolean>(false);
  if (isFormLoading === true && isFormError === false) {
    return (
      <Loader1
        msg={isFormLoading === true ? "Loading....." : "Checking..."}
      ></Loader1>
    );
  }

  console.log("test_component_id", test_component_id);

  return (
    <React.Fragment>
      {/* <ErrorBoundary fallback={<div>Somethig went wrong...!</div>}> */}
      <Stack sx={{ flexDirection: "row", gap: "12px" }}>
        <Stack sx={{ flexDirection: "column", gap: "12px" }}>
          <ActionContainer renderFilters={undefined} renderMain={undefined}>
            <Stack about="actionstack" sx={headerStackFluid1CSS}>
              <ButtonContainer
                P_ButtonSet={{
                  isNewVisible: true,
                  isSaveVisible:
                    getPermission?.add_allowed &&
                    Number(props.test_component_id || test_component_id) === 0
                      ? true
                      : false,
                  isSaveLoading: sectionProperty.isSavingLoading,
                }}
                handleOnSubheaderButtonClick={handleOnSubheaderButtonClick}
              ></ButtonContainer>
            </Stack>
          </ActionContainer>
          <Grid container sx={containerSpacing1CSS}>
            {segmentColValues?.tab_component_details?.tab_visibility && (
              <Grid xs={12} sm={12} md={12}>
                <Dms_components_details_segment
                  printNameCB={printNameCB}
                  // handleOnSave={handleOnSave}
                  refetchListRef={
                    refetchListRef as React.MutableRefObject<
                      IRefetchListRef | undefined
                    >
                  }
                  segmentColValues={segmentColValues}
                  handleOnSubheaderButtonClick={handleOnSubheaderButtonClick}
                  test_component_id={test_component_id}
                  ref={componentDetails}
                  testTypeCallback={testTypeCallback}
                  additonalRef={
                    additionalDetailTRef as React.MutableRefObject<
                      IAdditionalDetailsref | undefined
                    >
                  }
                  flag={props?.flag}
                ></Dms_components_details_segment>
              </Grid>
            )}

            {segmentColValues?.tab_new_age_gender_segment?.tab_visibility &&
              showTestType.testTypeSeg !== "" &&
              showTestType.testTypeSeg !== null && (
                <Grid xs={12} sm={12} md={12}>
                  <Dms_component_test_type_details_segment
                    loadingNG={numericGroupLoading}
                    formula={formula}
                    displayName={displayName}
                    printName={printName}
                    shortName={shortName}
                    handleOnUpdate={handleOnUpdate}
                    refetchListRef={
                      refetchListRef as React.MutableRefObject<
                        IRefetchListRef | undefined
                      >
                    }
                    ref={testTypeDetailsRef}
                    test_component_id={testComponentId}
                    componentDetails={
                      componentDetails as React.MutableRefObject<
                        IComponentsDetailsref | undefined
                      >
                    }
                    showTestType={showTestType}
                    instructionRef={
                      instructionRef as React.RefObject<IInstructionform>
                    }
                    group_type={group_type}
                    segmentColValues={segmentColValues}
                    fontList={fontList?.data}
                  ></Dms_component_test_type_details_segment>
                </Grid>
              )}

            <Grid xs={12} sm={12} md={12}>
              <Dms_additional_details_segment
                ref={additionalDetailTRef}
                componentDetails={
                  componentDetails as React.MutableRefObject<
                    IComponentsDetailsref | undefined
                  >
                }
                test_component_id={testComponentId}
                flag={props.flag}
              ></Dms_additional_details_segment>
            </Grid>
          </Grid>
        </Stack>

        <NavigatorContainer>
          {/* <ErrorBoundary fallback={<div>Somethig went wrong...!</div>}> */}
          <Dms_components_details_navigator_sgm
            ref={refetchListRef}
            test_component_id={testComponentId}
            onHandleItemClick={onHandleItemClick}
          ></Dms_components_details_navigator_sgm>
          {/* </ErrorBoundary> */}
        </NavigatorContainer>
      </Stack>
      {/* </ErrorBoundary> */}
    </React.Fragment>
  );
};
export default React.memo(Dms_components_master_section);
Dms_components_master_section.displayName = "Dms_components_master_section";
