"use client";
import * as React from "react";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import InputRF from "@acutech_lib/InputRF";
import SelectRF from "@acutech_lib/SelectRF";
import { v4 as uuidv4 } from "uuid";
import FullscreenIcon from "@mui/icons-material/Fullscreen";
import * as allVs from "@acutech_utils/validationSchema";
import HighlightOffIcon from "@mui/icons-material/HighlightOff";
import {
  arrow,
  autoUpdate,
  flip,
  FloatingArrow,
  FloatingFocusManager,
  FloatingPortal,
  offset,
  OpenChangeReason,
  shift,
  useClick,
  useClientPoint,
  useDismiss,
  useFloating,
  useInteractions,
  useRole,
} from "@floating-ui/react";
import {
  GenderDefaultValue,
  ICommonPlayform,
  IGenderEntry,
  IGroupTList,
  IInstructionform,
  INumericClubDefaultRef,
  INumericGroupDefault,
  INumericGroupDefaultRef,
  IPLLoadings,
  ISpecialIns,
  ITTFData,
  ITestTypeform,
  group_type_ref,
  group_type,
  INumericGroup,
  ITestTypeCommonData,
  INumericDetails,
  testTypeNumCopyData,
  IComponentsDetailsref,
  IXrayRef,
  IEchoTypeRef,
  ITabularTypeRef,
} from "./Idms_components_master";
import DoneIcon from "@mui/icons-material/Done";
import LayoutSet2 from "../../../../_Layouts/LayoutSet2";
import {
  Box,
  Button,
  DialogTitle,
  Divider,
  Grid,
  IconButton,
  Modal,
  ModalDialog,
  Option,
  Stack,
  Tab,
  tabClasses,
  TabList,
  Tabs,
  Typography,
  useTheme,
  ModalOverflow,
  CardContent,
  CardActions,
  Card,
  TabPanel,
} from "@mui/joy";
import Dms_numeric_details_segment from "./dms_numeric_details_segment";
import CloseIcon from "@mui/icons-material/Close";
import {
  containerSpacing1CSS,
  containerSpacing2CSS,
} from "@acutech_appearance/customStyle";
import AddIcon from "@mui/icons-material/Add";
import SaveIcon from "@mui/icons-material/Save";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import ClearAllIcon from "@mui/icons-material/ClearAll";
import Dms_test_type_common_playground_segment from "./dms_test_type_common_playground_segment";
import Dms_numeric_copied_list_popup_segment from "./dms_numeric_copied_list_popup_segment";
import Dms_component_master_special_instruction_segment from "./dms_component_master_special_instruction_segment";
import Dms_componet_master_group_list_type_segment, {
  IGender,
} from "./dms_componet_master_group_list_type_segment";
import Dms_components_master_group_type_segment from "./dms_components_master_group_type_segment";
import Dms_component_master_numeric_club_segment from "../dms_component_master_numeric_club/dms_component_master_numeric_club_segment";
import Dms_component_master_numeric_group_segment from "../dms_component_master_numeric_group/dms_component_master_numeric_group_segment";
import { useQuery } from "@tanstack/react-query";

import { GetQuickCodesEP } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/sym_quick_codesWEB";
import { GetUomEP } from "@acutech_WEP_GLOBAL/SYM/SYM_UomWEB/SYM_UomWEB";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import { SxProps, useMediaQuery } from "@mui/material";
import { toast } from "react-toastify";
import Dms_numeric_text_sgm from "./dms_numeric_text_sgm";
import NumbersIcon from "@mui/icons-material/Numbers";
import Diversity2Icon from "@mui/icons-material/Diversity2";
import TableViewIcon from "@mui/icons-material/TableView";
import GroupsIcon from "@mui/icons-material/Groups";
import ConfirmationNumberIcon from "@mui/icons-material/ConfirmationNumber";
import { IRefetchListRef } from "./dms_components_master_section";
import { useComponentMasterSection } from "./dms_component_master_store";
import Dms_component_master_echo_test_type_seg from "./dms_component_master_echo_test_type_seg";
import Dms_test_type_common_playground_2_seg from "./dms_test_type_common_playground_2_seg";
// ?lalit
import { InsertUpdateTestComponentsEP } from "@acutech_WEP_MASTER/DMS/dms_test_componentsWEB/dms_test_componentsWEB";
//sakshi==============
import Dms_mammogram_test_detail_sgm from "./dms_mammogram_test_detail_sgm";
//=======================
//satendra==============================
import Dms_xray_component_master_seg from "./dms_xray_component_master_seg";
import Dms_component_master_mri_segment from "./dms_component_master_mri_segment";
import Dms_culture_test_component_master_seg from "./dms_culture_test_component_master_seg";

//=============================================
// !puspanjli--
import Dms_component_master_usg_segment from "../dms_component_master_usg/dms_component_master_usg_segment";
import Dms_component_master_ct_scan_segment from "../dms_component_master_ct_scan/dms_component_master_ct_scan_segment";
import Dms_component_master_text_segment from "../dms_component_master_text/dms_component_master_text_segment";
import TextFieldsIcon from "@mui/icons-material/TextFields";
// !--
import {
  SVG_Culture_Icon,
  SVG_Echo_test_Icon,
  SVG_Mammogram_test_Icon,
  SVG_MRI_Icon,
  SVG_Tabular_Icon,
  SVG_USG_Icon,
  SVG_XRay_Icon,
} from "../../../_Svgs/CustomSvg";
import Dms_component_tabular_test_type_seg from "./dms_component_tabular_test_type_seg";
import { IFontStyle } from "./IDms_tabular_test_type_seg";
import { IMammography } from "./IMammography_type";
import { INumericTextData } from "./INumeric_text";
import { IComponentDetailsFormTabs } from "./IDms_components_details";
import CheckOptionRF from "@acutech_lib/CheckOptionRF";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import { iconSize_15px } from "@acutech_appearance/iconSize";
interface IProps {
  loadingNG: boolean;
  formula?: boolean;
  displayName?: string;
  printName?: string;
  shortName?: string;
  group_type?: React.MutableRefObject<group_type_ref | null>;
  handleOnUpdate: () => Promise<false | undefined>;
  instructionRef: React.RefObject<IInstructionform>;
  refetchListRef: React.MutableRefObject<IRefetchListRef | undefined>;
  test_component_id: number | null | undefined;
  componentDetails: React.MutableRefObject<IComponentsDetailsref | undefined>;
  showTestType: {
    testTypeSeg: string;
  };
  segmentColValues: IComponentDetailsFormTabs | undefined;
  fontList: IFontStyle;
}
interface Idata {
  txt_low_value: string;
  txt_high_value: string;
  ddl_reporting_uom: string;
  txt_range_label: string;
  swt_status: boolean;
}
interface IUSGRef {
  getGender: () => {
    txt_caption: string;
    ddl_gender_codes: string[];
    ddl_age_from_stream: string;
    ddl_age_to_stream: string;
    txt_age_from: string;
    txt_age_to: string;
    isValidated: boolean;
  };
}
interface ICtScanRef {
  getGender: () => {
    txt_caption: string;
    ddl_gender_codes: string[];
    ddl_age_from_stream: string;
    ddl_age_to_stream: string;
    txt_age_from: string;
    txt_age_to: string;
    isValidated: boolean;
  };
}
interface ITextRef {
  getGender: () => {
    txt_caption: string;
    ddl_gender_codes: string[];
    ddl_age_from_stream: string;
    ddl_age_to_stream: string;
    txt_age_from: string;
    txt_age_to: string;
    isValidated: boolean;
  };
}
interface INumericDataRef {
  getData(): { param: INumericDetails; isValidated: boolean };
  clearAll(): boolean;
}
interface IMemmogramRef {
  getData(): {
    data?: IMammography;
    isValidated?: boolean;
  };
}
interface INumericTextDataRef {
  getGender(): {
    data?: INumericTextData;
    isValidated?: boolean;
  };
}
type AdditionalFieldType =
  | "CAPTION"
  | "GENDER"
  | "AGE_FROM"
  | "AGE_FROM_STREAM"
  | "AGE_TO"
  | "AGE_TO_STREAM"
  | "RANGE";
const Dms_component_test_type_details = ({
  ref,
  ...props
}: IProps & {
  ref: React.RefObject<unknown>;
}) => {
  const [removeLocation, setRemoveLocation] = React.useState({
    isPopper: false,
    removeIndex: 0,
  });
  const ageGenColumns = props?.segmentColValues?.tab_new_age_gender_segment;
  const columns = ageGenColumns?.columns;
  const fieldValidations = React.useCallback(
    (Flag: AdditionalFieldType) => {
      const defaultReturn = undefined;
      switch (Flag) {
        case "CAPTION": {
          return columns?.txt_caption?.column_visibility &&
            columns?.txt_caption?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_caption
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_caption?.column_display_name_1,
                  columns?.txt_caption?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "GENDER": {
          return columns?.ddl_gender?.column_visibility &&
            columns?.ddl_gender?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.ddl_gender
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.ddl_gender?.column_display_name_1,
                  columns?.ddl_gender?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "AGE_FROM": {
          return columns?.txt_age_from?.column_visibility &&
            columns?.txt_age_from?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_age_from
                    ?.column_validation_schema_name as "vsCheckSelect"
                ](
                  columns?.txt_age_from?.column_display_name_1,
                  columns?.txt_age_from?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "AGE_FROM_STREAM": {
          return columns?.ddl_age_to_stream?.column_visibility &&
            columns?.ddl_age_to_stream?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.ddl_age_to_stream
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.ddl_age_to_stream?.column_display_name_1,
                  columns?.ddl_age_to_stream?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "AGE_TO": {
          return columns?.txt_age_to?.column_visibility &&
            columns?.txt_age_to?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_age_to
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_age_to?.column_display_name_1,
                  columns?.txt_age_to?.column_not_null
                ),
              }
            : defaultReturn;
        }

        case "AGE_TO_STREAM": {
          return columns?.ddl_age_to_stream?.column_visibility &&
            columns?.ddl_age_to_stream?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.ddl_age_to_stream
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.ddl_age_to_stream?.column_display_name_1,
                  columns?.ddl_age_to_stream?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "RANGE": {
          return columns?.txt_range?.column_visibility &&
            columns?.txt_range?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_range
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_range?.column_display_name_1,
                  columns?.txt_range?.column_not_null
                ),
              }
            : defaultReturn;
        }
      }
    },
    [columns]
  );

  const componentMasterStore = useComponentMasterSection();
  const getNumericClub = React.useMemo(
    () => componentMasterStore?.getNumericClub(),
    [componentMasterStore.getNumericClub]
  );
  const getNumericGroup = React.useMemo(
    () => componentMasterStore?.getNumericGroup(),
    [componentMasterStore.getNumericGroup]
  );
  const [tabIndex, setTabIndex] = React.useState<number>(0);
  const [prevTabIndex, setPrevTabIndex] = React.useState(0);
  const numericTextData = React.useRef<INumericTextDataRef>(null);
  const memmogramRef = React.useRef<IMemmogramRef>(null);
  const echoTypeRef = React.useRef<IEchoTypeRef>(null);
  const tabularRef = React.useRef<ITabularTypeRef>(null);
  const usgRef = React.useRef<IUSGRef>(null);
  const ctScanRef = React.useRef<ICtScanRef>(null);
  const textRef = React.useRef<ITextRef>(null);
  const xrayRef = React.useRef<IXrayRef>(null);
  const mriRef = React.useRef<IXrayRef>(null);
  const cultureRef = React.useRef<IXrayRef>(null);
  const group_type = props?.group_type;
  const groupTypeListDataRef = React.useRef<IGender>(null);
  const theme = useTheme();
  const isSM = useMediaQuery(theme.breakpoints.down("sm"));
  console.log(
    "props?.showTestType?.testTypeSeg",
    props.showTestType.testTypeSeg
  );
  const handleClick = async () => {
    componentMasterStore?.clearStoreAll();
    await group_type?.current?.clearAll();
  };
  const TabFocusRef = React.useRef(null);
  const handleOnTab = React.useCallback(
    async (event: React.SyntheticEvent | null, newIndex: number) => {
      if (props?.showTestType?.testTypeSeg === "TABULAR") {
        if (newIndex !== prevTabIndex) {
          const tabData = await tabularRef?.current?.getData();
          if (!tabData?.isValided) {
            return false;
          } else {
            setTabIndex(newIndex);
            setPrevTabIndex(newIndex);
          }
        }
      } else if (props.showTestType.testTypeSeg === "NUMERIC_TEXT") {
        if (newIndex !== prevTabIndex) {
          const numerictext = await numericTextData.current?.getGender();
          if (!numerictext?.isValidated) {
            return false;
          } else {
            setTabIndex(newIndex);
            setPrevTabIndex(newIndex);
          }
        }
      } else if (props.showTestType.testTypeSeg === "MAMMOGRAM") {
        if (newIndex !== prevTabIndex) {
          const memmoData = await memmogramRef.current?.getData();
          if (!memmoData?.isValidated) {
            return false;
          } else {
            setTabIndex(newIndex);
            setPrevTabIndex(newIndex);
          }
        }
      } else if (props.showTestType.testTypeSeg === "ECHO") {
        if (newIndex !== prevTabIndex) {
          const echoData = await echoTypeRef.current?.getData();
          if (!echoData?.isValidated) {
            return false;
          } else {
            setTabIndex(newIndex);
            setPrevTabIndex(newIndex);
          }
        }
      } else if (props.showTestType.testTypeSeg === "NUMERIC") {
        let vNumeric = await numericDataRef?.current?.getData();
        console.log("pushpanjali", numericDataRef?.current?.getData());
        if (vNumeric) {
          if (!vNumeric?.isValidated) {
            return false;
          }
          if (vNumeric?.isValidated === true) {
            setTabIndex(newIndex);
          }
        }
      } else if (props.showTestType.testTypeSeg === "NUMERIC_CLUB") {
        let vClub = await numeric_club?.current?.getData();
        if (vClub) {
          if (!vClub?.isValidated) {
            return false;
          }
          if (vClub?.isValidated === true) {
            setTabIndex(newIndex);
          }
        }
      } else if (props.showTestType.testTypeSeg === "NUMERIC_GROUP") {
        let vNumericGroup = await numeric_group?.current?.getData();
        if (vNumericGroup) {
          if (!vNumericGroup?.isValidated) {
            return false;
          }
          if (vNumericGroup?.isValidated === true) {
            setTabIndex(newIndex);
          }
        }
      } else if (
        props.showTestType.testTypeSeg === "USG" ||
        "CT_SCAN" ||
        "TEXT"
      ) {
        let usgValue = await usgRef?.current?.getGender();
        let ctScanValue = await ctScanRef?.current?.getGender();
        let textValue = await textRef?.current?.getGender();

        if (usgValue) {
          if (!usgValue?.isValidated) {
            return false;
          }
          if (typeof newIndex === "number") {
            setTabIndex(newIndex);
          }
        }
        if (ctScanValue) {
          if (!ctScanValue?.isValidated) {
            return false;
          }

          if (typeof newIndex === "number") {
            setTabIndex(newIndex);
          }
        }
        if (textValue) {
          if (!textValue?.isValidated) {
            return false;
          }

          if (typeof newIndex === "number") {
            setTabIndex(newIndex);
          }
        }
      }
      if (
        props?.showTestType?.testTypeSeg === "X_RAY" ||
        props?.showTestType?.testTypeSeg === "MRI" ||
        props?.showTestType?.testTypeSeg === "CULTURE_TEST" ||
        props?.showTestType?.testTypeSeg === "MULTIPLE_GROUP_TYPE" ||
        props?.showTestType?.testTypeSeg === "GROUP_TYPE"
      ) {
        let xray = await xrayRef?.current?.getData();
        let mri = await mriRef?.current?.getData();
        let culture = await cultureRef?.current?.getData();
        let groupType = await group_type?.current?.getData();
        const multipleGroup = await groupTypeListDataRef?.current?.getData();
        if (groupType) {
          if (groupType?.isValidated) {
            return false;
          }
          if (typeof newIndex === "number") {
            setTabIndex(newIndex);
          }
        }

        if (xray) {
          if (!xray?.isValidated) {
            return false;
          }
          if (typeof newIndex === "number") {
            setTabIndex(newIndex);
          }
        }
        if (culture) {
          if (culture?.isValidated) {
            return false;
          }
          if (typeof newIndex === "number") {
            setTabIndex(newIndex);
          }
        }
        if (mri) {
          if (!mri?.isValidated) {
            return false;
          }

          if (typeof newIndex === "number") {
            setTabIndex(newIndex);
          }
        }

        if (multipleGroup) {
          return false;
        } else if (typeof newIndex === "number") {
          setTabIndex(newIndex);
        }
      }
    },
    [
      tabIndex,
      prevTabIndex,
      memmogramRef,
      echoTypeRef,
      props.showTestType,
      usgRef,
      ctScanRef,
      xrayRef,
      mriRef,
      cultureRef,
      group_type,
      groupTypeListDataRef,
    ]
    // []
  );

  const groupTypeDataList = React.useMemo(
    () => componentMasterStore.getGroupTypeData(),
    [componentMasterStore.getGroupTypeData]
  );
  const multipleGroupType = React.useMemo(
    () => componentMasterStore.getMultipleGroupTypeData(),
    [componentMasterStore.getMultipleGroupTypeData]
  );
  const storeNumericText = React.useMemo(
    () => componentMasterStore?.getNumericTextDataList(),
    [componentMasterStore?.getNumericTextDataList]
  );

  const getNumericDetailsDataList = React.useMemo(
    () => componentMasterStore?.getNumericDetailsDataList(),
    [componentMasterStore.getNumericDetailsDataList]
  );

  const echoTypeData = React.useMemo(
    () => componentMasterStore?.getEchoTypeDataList(),
    [componentMasterStore?.getEchoTypeDataList]
  );
  const tabularDetailsList = React.useMemo(
    () => componentMasterStore.getTabularTypeDataList(),
    [componentMasterStore.getTabularTypeDataList]
  );
  //sakshi================================
  const getmammographyDetailData = React.useMemo(
    () => componentMasterStore?.getMammographyDetailList(),
    [componentMasterStore.getMammographyDetailList]
  );
  //=========================================
  //satendra============================================
  const storeXRay = React.useMemo(() => componentMasterStore?.getXRay(), [
    componentMasterStore?.getXRay,
  ]);
  const storeMRI = React.useMemo(() => componentMasterStore?.getMRI(), [
    componentMasterStore?.getMRI,
  ]);
  const storeCulture = React.useMemo(
    () => componentMasterStore?.getCultureTest(),
    [componentMasterStore?.getXRay]
  );
  //=======================================================

  // !puspanjli--
  const storeUSG = React.useMemo(() => componentMasterStore?.getUSG(), [
    componentMasterStore?.getUSG,
  ]);

  const storeCtScan = React.useMemo(() => componentMasterStore?.getCtScan(), [
    componentMasterStore?.getCtScan,
  ]);
  const storeText = React.useMemo(() => componentMasterStore?.getText(), [
    componentMasterStore?.getText,
  ]);
  // !--
  const [sectionProperty, setSectionProperties] = React.useState<IPLLoadings>({
    isNewLoading: false,
    isSavingLoading: false,
  });
  const [commonData, setCommonData] = React.useState<ITestTypeCommonData[]>([]);

  const testTypeformRef = React.useRef<ITestTypeform>(null);
  const [numericData, setNumericData] = React.useState<ITTFData | undefined>();
  const commonPlayRef = React.useRef<ICommonPlayform>(null);
  const instructionRef = props?.instructionRef;

  const [grup_type_data, setGroup_type_data] = React.useState<
    group_type | undefined
  >();
  const numeric_club = React.useRef<INumericClubDefaultRef | undefined>(null);
  // const [numericClub, setNumericClub] = React.useState<
  //   INumericClubDefault[] | undefined
  // >();
  const numeric_group = React.useRef<INumericGroupDefaultRef | undefined>(null);
  const [numericGroup, setNumricGroup] = React.useState<
    INumericGroupDefault[] | undefined
  >();

  const [specialIns, setSpecialIns] = React.useState<ISpecialIns>();
  const [groupTypeList, setGroupTypeList] = React.useState<
    IGroupTList[] | undefined
  >();
  const [test_component_id, setTest_component_id] = React.useState(
    props?.test_component_id
  );
  const [
    test_component_group_reference_id,
    setTest_component_group_reference_id,
  ] = React.useState<string | number | null | undefined>();

  const isXs = useMediaQuery("(max-width:740px)");
  const clearAll = async () => {
    await testTypeformRef?.current?.clearAll();
    await instructionRef?.current?.clearAll();
    await group_type?.current?.clearAll();
  };
  //-----------------

  const specialInsData = async () => {
    if (props.showTestType.testTypeSeg !== "NUMERIC") {
      const groupTypeData = await group_type?.current?.getData();
      setGroup_type_data(groupTypeData);
      // const grupData = await numeric_group?.current?.getData().rows;
      // setNumricGroup(grupData);
      // const clubData = await numeric_club?.current?.getData();
      // setNumericClub(clubData);
      const data = await instructionRef?.current?.getData();
      setSpecialIns(data?.param);
    }
  };
  const NumericData = React.useMemo(
    () => componentMasterStore?.getNumericDetailsDataList(),
    [componentMasterStore.getNumericDetailsDataList]
  );
  const specialInsDatajson = React.useMemo(
    () => componentMasterStore?.getSpecialInstructionDta(),
    [componentMasterStore?.getSpecialInstructionDta]
  );
  const tabularData = React.useMemo(
    () => componentMasterStore.getTabularTypeDataList(),
    [componentMasterStore.getTabularTypeDataList]
  );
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
  }));
  const vUSG = componentMasterStore?.getUSG() || [];
  const vCTScan = componentMasterStore?.getCtScan() || [];
  const mergedUSGData = vUSG.map((x, index) => {
    return {
      ...x,
      ...vSpecialData[index],
      // Check if ddl_result_type is not "Free Text"
      ...(x.ddl_result_type !== "FREETEXT"
        ? { additionalFieldList: vUSG[index]?.additionalFieldList }
        : { additionalFieldList: [] }),
    };
  });
  const mergedCTScanData = vCTScan.map((x, index) => {
    return {
      ...x,
      ...vSpecialData[index],
      // Check if ddl_result_type is not "Free Text"
      ...(x.ddl_result_type !== "FREETEXT"
        ? { additionalFieldList: vCTScan[index]?.additionalFieldList }
        : { additionalFieldList: [] }),
    };
  });
  const [isSavingLoading, setIsSavingLoading] = React.useState<boolean>(false);
  const handleOnClick = async () => {
    if (props.showTestType.testTypeSeg === "TABULAR") {
      setIsSavingLoading(true);

      const updateTabularData = tabularData.map((x, index) => {
        return {
          ...x,
          swt_instruction: specialInsDatajson[index].swt_instruction,
          swt_print_on_report_normal:
            specialInsDatajson[index].swt_print_on_report_normal,
          swt_print_special_instruction_normal:
            specialInsDatajson[index].swt_print_special_instruction_normal,
          swt_view_on_test_result_entry_normal:
            specialInsDatajson[index].swt_view_on_test_result_entry_normal,
          tgl_btn_note_type: specialInsDatajson[index].tgl_btn_note_type,
          txt_description_normal:
            specialInsDatajson[index].txt_description_normal,
          txt_special_instruction_label_normal:
            specialInsDatajson[index].txt_special_instruction_label_normal,
          swt_show_remarks: specialInsDatajson[index].swt_show_remarks,
          tgl_btn_note_type_remarks:
            specialInsDatajson[index].tgl_btn_note_type_remarks,
          txt_remarks_label: specialInsDatajson[index].txt_remarks_label,
        };
      });
      const tabData = await tabularRef?.current?.getData();
      let testTypeData;
      if (props.showTestType.testTypeSeg === "TABULAR") {
        if (!tabData?.isValided) {
          return false;
        } else {
          testTypeData = updateTabularData;
        }
      }

      if (testTypeData === undefined || testTypeData === null) {
        setIsSavingLoading(false);
        return;
      }
      const request = {
        json_test_component: JSON.stringify([]),
        json_Data: JSON.stringify(testTypeData),
        flag: `${props?.showTestType?.testTypeSeg ?? ""}`,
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
          setTest_component_id(res.data?.reference_id);
        }
      } catch (error) {
        toast.error("something went wrong");
      } finally {
        setIsSavingLoading(false);
      }
    } else {
      await props?.handleOnUpdate();
    }
  };

  const numericDataRef = React.useRef<INumericDataRef>(null);

  React.useImperativeHandle(ref, () => ({
    numericData: async () => {
      let component_details1 = await props?.componentDetails?.current?.getData(
        true
      );
      let headerData1 = component_details1?.param;
      let data2 = NumericData.map((obj, index) => {
        return {
          ...obj,
          ...specialInsDatajson[index],
        };
      });
      return data2;
    },
    numericGroupData: async () => {
      let numericGroupData = await numeric_group?.current?.getData();
      return numericGroupData;
    },
    usgData: async () => {
      return usgRef?.current?.getGender();
    },
    ctScanData: async () => {
      return ctScanRef?.current?.getGender();
    },
    textData: async () => {
      return textRef?.current?.getGender();
    },
    tabularData: async () => {
      const data1 = tabularData.map((x, index) => {
        return {
          ...x,
          swt_show_remarks: specialInsDatajson[index].swt_show_remarks,
          tgl_btn_note_type_remarks:
            specialInsDatajson[index].tgl_btn_note_type_remarks,
          txt_remarks_label: specialInsDatajson[index].txt_remarks_label,
          swt_instruction: specialInsDatajson[index].swt_instruction,
          swt_print_on_report_normal:
            specialInsDatajson[index].swt_print_on_report_normal,
          swt_print_special_instruction_normal:
            specialInsDatajson[index].swt_print_special_instruction_normal,
          swt_view_on_test_result_entry_normal:
            specialInsDatajson[index].swt_view_on_test_result_entry_normal,
          tgl_btn_note_type: specialInsDatajson[index].tgl_btn_note_type,
          txt_description_normal:
            specialInsDatajson[index].txt_description_normal,
          txt_special_instruction_label_normal:
            specialInsDatajson[index].txt_special_instruction_label_normal,
        };
      });
      return data1;
    },
    tabularValid: async () => {
      const tabData = await tabularRef?.current?.getData();
      const valided = tabData?.isValided ?? true;
      return valided;
    },
  }));

  const handleOnClear = () => {
    window.history.replaceState(null, "", window.location.pathname);
    clearAll();
    setTabIndex(0);
  };
  const [isCopyModelOpen, setCopyModelOpen] = React.useState<boolean>(false);
  const [isPlayGroundModelOpen, setPlayGroundModelOpen] = React.useState<
    boolean
  >(false);
  const showPreviewCallback = React.useCallback((show: boolean) => {
    setPlayGroundModelOpen(show);
  }, []);
  const handleOnCopyClick = () => {
    setCopyModelOpen(true);
  };
  const [numCopyData, setNumCopyData] = React.useState<testTypeNumCopyData>({
    LowValue: "",
    HighValue: "",
    ReportingUOM: "",
    RangeLabel: "",
    Status: false,
  });
  const numericCopyDataCallback = React.useCallback((copyFormData: Idata) => {
    setNumCopyData({
      ...numCopyData,
      LowValue: copyFormData.txt_low_value,
      HighValue: copyFormData.txt_high_value,
      ReportingUOM: copyFormData.ddl_reporting_uom,
      RangeLabel: copyFormData.txt_range_label,
      Status: copyFormData.swt_status,
    });
  }, []);
  const buttonClickCallback = React.useCallback((ck: boolean) => {
    setCopyModelOpen(ck);
  }, []);
  let showNormal = false;
  let showAbnormal = false;
  if (props.showTestType.testTypeSeg === "NUMERIC") {
    showNormal = true;
    showAbnormal = true;
  } else if (props.showTestType.testTypeSeg === "GROUP_TYPE") {
    showNormal = true;
    showAbnormal = false;
  } else if (props.showTestType.testTypeSeg === "MULTIPLE_GROUP_TYPE") {
    showNormal = true;
    showAbnormal = false;
  } else if (props.showTestType.testTypeSeg === "NUMERIC_GROUP") {
    showNormal = true;
    showAbnormal = true;
  } else if (props.showTestType.testTypeSeg === "NUMERIC_CLUB") {
    showNormal = true;
    showAbnormal = true;
  } else if (props.showTestType.testTypeSeg === "MAMMOGRAM") {
    showNormal = true;
    showAbnormal = true;
  }

  const formMethods = useForm<IGenderEntry>({
    defaultValues: GenderDefaultValue,
  });
  const {
    handleSubmit,
    watch,
    setValue,
    clearErrors,
    reset,
    setFocus,
    getValues,
    formState: { isValid: fromIsValid },
  } = formMethods;

  const {
    isLoading: isGenderLoading,
    error: GenderError,
    data: genderList,
    isFetching: isGenderFetching,
  } = useQuery({
    queryKey: ["genderKey"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      return await GetQuickCodesEP("gender", true, 5, 1);
    },
  });
  const { data: ageList } = useQuery({
    queryKey: ["ageGroupTypeTopUpKey"],
    queryFn: async () => {
      return await GetUomEP("AGE_STREAM");
    },
  });

  const [open, setOpen] = React.useState<boolean>(false);
  const hadleOpenModel = () => {
    setOpen(true);

    return;
  };
  const [numericSubmit, setNumericSubmit] = React.useState(false);
  const GenderhandleSubmit = async () => {
    try {
      const newGenders = getValues("ddl_gender");
      const newAgeFrom = parseInt(getValues("txt_age_from"));
      const newAgeTo = parseInt(getValues("txt_age_to"));
      const newAgeFromStream = getValues("ddl_age_from_stream");
      const newAgeToStream = getValues("ddl_age_to_stream");
      let valid = false;
      let param;
      await handleSubmit(
        (param1: IGenderEntry) => {
          param = param1;
        },
        (param: FieldErrors<IGenderEntry>) => {
          valid = true;
          const fieldError = (Object.keys(param)[0] as unknown) as IGenderEntry;
          const eProperty = (fieldError as unknown) as keyof FieldErrors<
            IGenderEntry
          >;
          toast.error(param[eProperty]?.message);
        }
      )();
      const convertToYears = (age: number, stream: string) => {
        if (stream === "Year(s)") return age;
        if (stream === "Month(s)") return age / 12;
        if (stream === "Days(s)") return age / 365;
        return 0;
      };
      if (newAgeFrom < 0) {
        valid = true;
        toast.error("Age From can't be less then zero");
        setFocus("txt_age_from");
        return;
      } else if (newAgeTo < 0) {
        valid = true;
        toast.error("Age To can't be less then zero");
        setFocus("txt_age_to");
        return;
      } else if (newAgeTo === 0) {
        valid = true;
        toast.error("Age To can't zero");
        setFocus("txt_age_to");
        return;
      }

      const newAgeFromInYears = convertToYears(newAgeFrom, newAgeFromStream);
      const newAgeToInYears = convertToYears(newAgeTo, newAgeToStream);
      if (newAgeFromInYears > newAgeToInYears) {
        valid = true;
        toast.error("Age From value cannot be greater than Age To value.");
        setFocus("txt_age_to");
        return;
      }
      if (
        newAgeToStream === "Year(s)" &&
        newAgeFromStream !== "Year(s)" &&
        newAgeFromStream !== null &&
        newAgeToStream !== null
      ) {
        if (newAgeFromStream > newAgeToStream) {
          valid = true;
          toast.error(
            "From stream value cannot be ahead of to stream value when to stream is set to year(s) and from stream is not set to year(s)."
          );
          return;
        }
      }
      if (
        newAgeFromStream === "Year(s)" &&
        (newAgeToStream === "Days(s)" || newAgeToStream === "Month(s)")
      ) {
        valid = true;
        toast.error(
          `${newAgeToStream} please choose according to ${newAgeFromStream}`
        );
        return;
      }
      if (
        newAgeFromStream === "Year(s)" &&
        (newAgeToStream === "Month(s)" || newAgeToStream === "Days(s)")
      ) {
        valid = true;
        toast.error(
          `${newAgeToStream} please choose according to ${newAgeFromStream}`
        );
        return;
      }

      const isOverlapping = commonData.some((data) => {
        const existingGender = data.ddl_gender;
        const existingAgeFrom = parseInt(data.txt_age_from);
        const existingAgeTo = parseInt(data.txt_age_to);
        const existingAgeFromStream = data.ddl_age_from_stream;
        const existingAgeToStream = data.ddl_age_to_stream;

        const existingAgeFromInYears = convertToYears(
          existingAgeFrom,
          existingAgeFromStream
        );
        const existingAgeToInYears = convertToYears(
          existingAgeTo,
          existingAgeToStream
        );

        return (
          newGenders.some((gender) => existingGender.includes(gender)) &&
          newAgeFromInYears <= existingAgeToInYears &&
          newAgeToInYears >= existingAgeFromInYears
        );
      });

      if (isOverlapping) {
        valid = true;
        toast.error(
          "The specified age or gender combination overlaps with an existing entry."
        );
        setFocus("ddl_gender");

        return;
      }
      newGenders.forEach((newGender) => {
        let commonData =
          props.showTestType.testTypeSeg === "NUMERIC"
            ? getNumericDetailsDataList
            : props.showTestType.testTypeSeg === "TABULAR"
            ? tabularDetailsList
            : props.showTestType.testTypeSeg === "NUMERIC_CLUB"
            ? getNumericClub
            : props.showTestType.testTypeSeg === "NUMERIC_GROUP"
            ? getNumericGroup
            : props.showTestType.testTypeSeg === "GROUP_TYPE"
            ? groupTypeDataList
            : props.showTestType.testTypeSeg === "NUMERIC_TEXT"
            ? storeNumericText
            : props.showTestType.testTypeSeg === "ECHO"
            ? echoTypeData
            : //satendra=============================
            props?.showTestType?.testTypeSeg === "X_RAY"
            ? storeXRay
            : props?.showTestType?.testTypeSeg === "MRI"
            ? storeMRI
            : //=====================================
            // !puspanjli
            props?.showTestType?.testTypeSeg === "USG"
            ? storeUSG
            : props?.showTestType?.testTypeSeg === "CT_SCAN"
            ? storeCtScan
            : props?.showTestType?.testTypeSeg === "TEXT"
            ? storeText
            : props.showTestType.testTypeSeg === "MULTIPLE_GROUP_TYPE"
            ? multipleGroupType
            : [];
        if (newAgeFrom >= 0) {
          // if (newAgeFrom) {
          const isDuplicate = commonData.some((data) => {
            const existingGender = data?.ddl_gender_codes;
            // const existingAgeFrom = parseInt((data.txt_age_from ) ?data.txt_age_from:data.txt_age_from);
            const existingAgeFrom = Number(data.txt_age_from);
            // const existingAgeTo = parseInt(data.txt_age_to);
            const existingAgeTo = Number(data.txt_age_to);
            const existingAgeFromStream = data.ddl_age_from_stream
              ? data.ddl_age_from_stream
              : "";
            const existingAgeToStream = data.ddl_age_to_stream
              ? data.ddl_age_to_stream
              : "";

            const existingAgeFromInYears = convertToYears(
              existingAgeFrom,
              existingAgeFromStream
            );
            const existingAgeToInYears = convertToYears(
              existingAgeTo,
              existingAgeToStream
            );

            return (
              existingGender?.includes(newGender) &&
              ((newAgeFromInYears >= existingAgeFromInYears &&
                newAgeFromInYears <= existingAgeToInYears) ||
                (newAgeToInYears >= existingAgeFromInYears &&
                  newAgeToInYears <= existingAgeToInYears) ||
                (newAgeFromInYears <= existingAgeFromInYears &&
                  newAgeToInYears >= existingAgeToInYears))
            );
          });

          if (isDuplicate) {
            valid = true;
            toast.error(
              `The ${newGender} entry for the specified age range already exists.`
            );
            return;
          }
        }
      });
      if (newGenders.length > 0 && !valid) {
        if (props.showTestType.testTypeSeg === "GROUP_TYPE") {
          componentMasterStore.setGroupTypeData({
            txt_age_from: getValues("txt_age_from"),
            ddl_age_from_stream: getValues("ddl_age_from_stream"),
            txt_age_to: getValues("txt_age_to"),
            ddl_age_to_stream: getValues("ddl_age_to_stream"),
            reference_id: uuidv4(),
            txt_caption: getValues("txt_caption"),
            ddl_gender_codes: newGenders?.toString(),
          });
          let data = componentMasterStore?.getGroupTypeData();
          let newTabIndex = data?.length;
          if (newTabIndex > 0) {
            setTabIndex(Number(newTabIndex) - 1);
          }
        }
        if (props.showTestType.testTypeSeg === "MULTIPLE_GROUP_TYPE") {
          componentMasterStore?.setMultipleGroupTypeData({
            txt_age_from: getValues("txt_age_from"),
            ddl_age_from_stream: getValues("ddl_age_from_stream"),
            txt_age_to: getValues("txt_age_to"),
            ddl_age_to_stream: getValues("ddl_age_to_stream"),
            reference_id: uuidv4(),
            txt_caption: getValues("txt_caption"),
            swt_special_instruction: true,
            txt_special_instruction: "",
            swt_show_special_instruction: true,
            txt_show_special_instruction_on_result: "",
            ddl_gender_codes: newGenders?.toString(),
            swt_instruction: true,
            tgl_btn_note_type: "editor",
            swt_print_special_instruction_normal: false,
            swt_print_on_report_normal: true,
            swt_view_on_test_result_entry_normal: true,
            txt_special_instruction_label_normal: "Description",
            txt_description_normal: "group Data",
            multiple_group_type: [
              {
                line_reference_id: uuidv4(),
                header_reference_id: "",
                group_type_header_id: 0,
                test_component_reference_id: "",
                txt_sequence_no_list: 1,
                txt_test_display_name: "RBC",
                txt_test_methodology_name: "methology Name",
                atc_test_component_id: null,
                swt_status: true,
                group_type_line_id: 0,
              },
            ],
          });
          let data = componentMasterStore?.getMultipleGroupTypeData();
          let newTabIndex = data?.length;
          if (newTabIndex > 0) {
            setTabIndex(Number(newTabIndex) - 1);
          }
        }
        if (props?.showTestType.testTypeSeg === "NUMERIC") {
          await handleSubmit((param: IGenderEntry) => {
            componentMasterStore.setNumericDetailsDataList({
              reference_id: uuidv4(),
              txt_age_from: param.txt_age_from,
              ddl_age_from_stream: param.ddl_age_from_stream,
              txt_age_to: param.txt_age_to,
              ddl_age_to_stream: param.ddl_age_to_stream,
              txt_caption: param.txt_caption,
              ddl_gender_codes: param.ddl_gender.toString(),
              txt_low_value: "",
              txt_high_value: "",
              ddl_reporting_uom: "",
              txt_range_label: "reference range",
              ddl_range_label_alignment: "",
              swt_status: true,
              dt_active_from: "",
              dt_active_to: "",
              ddl_high_value_start_option: "Start",
              ddl_high_value_end_option: "Start",
              ddl_low_value_start_option: "Start",
              ddl_low_value_end_option: "Start",
            });
            componentMasterStore.setSpecialInstructionDataList({
              swt_instruction: false,
              tgl_btn_note_type: "textbox",
              swt_print_special_instruction_normal: false,
              swt_print_on_report_normal: true,
              swt_view_on_test_result_entry_normal: true,
              txt_special_instruction_label_normal: "Description",
              swt_print_special_instruction_abnormal: false,
              swt_print_on_report_abnormal: false,
              swt_view_on_test_result_entry_abnormal: true,
              txt_special_instruction_label_abnormal: "Description",
              txt_description_normal: "",
              txt_description_abnormal: "",
              swt_show_remarks: false,
              tgl_btn_note_type_remarks: "textbox",
              txt_remarks_label: "Remarks",
            });
            if (handleOnTab) {
              handleOnTab(null, getNumericDetailsDataList?.length - 1);
            }
          })();
        }
        if (props?.showTestType.testTypeSeg === "NUMERIC_CLUB") {
          await handleSubmit((param: IGenderEntry) => {
            componentMasterStore.setNumericClub({
              test_component_group_club_reference_id: uuidv4(),
              txt_age_from: param.txt_age_from,
              ddl_age_from_stream: param.ddl_age_from_stream,
              txt_age_to: param.txt_age_to,
              ddl_age_to_stream: param.ddl_age_to_stream,
              txt_caption: param.txt_caption,
              ddl_gender_codes: param.ddl_gender.toString(),
              numeric_club: [],
            });
            componentMasterStore.setSpecialInstructionDataList({
              swt_instruction: false,
              tgl_btn_note_type: "textbox",
              swt_print_special_instruction_normal: false,
              swt_print_on_report_normal: true,
              swt_view_on_test_result_entry_normal: true,
              txt_special_instruction_label_normal: "Description",
              swt_print_special_instruction_abnormal: false,
              swt_print_on_report_abnormal: false,
              swt_view_on_test_result_entry_abnormal: true,
              txt_special_instruction_label_abnormal: "Description",
              txt_description_normal: "",
              txt_description_abnormal: "",
              swt_show_remarks: false,
              tgl_btn_note_type_remarks: "textbox",
              txt_remarks_label: "Remarks",
            });
            if (handleOnTab) {
              handleOnTab(null, getNumericClub?.length - 1);
            }
          })();
        }
        if (props?.showTestType.testTypeSeg === "NUMERIC_GROUP") {
          await handleSubmit((param: IGenderEntry) => {
            componentMasterStore.setNumericGroup({
              txt_age_from: param.txt_age_from,
              ddl_age_from_stream: param.ddl_age_from_stream,
              txt_age_to: param.txt_age_to,
              ddl_age_to_stream: param.ddl_age_to_stream,
              txt_caption: param.txt_caption,
              ddl_gender_codes: param.ddl_gender.toString(),
              numeric_group: [],
            });
            componentMasterStore.setSpecialInstructionDataList({
              swt_instruction: false,
              tgl_btn_note_type: "textbox",
              swt_print_special_instruction_normal: false,
              swt_print_on_report_normal: true,
              swt_view_on_test_result_entry_normal: true,
              txt_special_instruction_label_normal: "Description",
              swt_print_special_instruction_abnormal: false,
              swt_print_on_report_abnormal: false,
              swt_view_on_test_result_entry_abnormal: true,
              txt_special_instruction_label_abnormal: "Description",
              txt_description_normal: "",
              txt_description_abnormal: "",
              swt_show_remarks: false,
              tgl_btn_note_type_remarks: "textbox",
              txt_remarks_label: "Remarks",
            });
            if (handleOnTab) {
              handleOnTab(null, getNumericGroup?.length - 1);
            }
          })();
        }
        if (props.showTestType.testTypeSeg === "ECHO") {
          await handleSubmit((param: IGenderEntry) => {
            componentMasterStore.setEchoTypeDataList({
              reference_id: uuidv4(),
              ddl_age_from_stream: param.ddl_age_from_stream,
              ddl_age_to_stream: param.ddl_age_to_stream,
              txt_caption: param.txt_caption,
              ddl_gender_codes: param.ddl_gender,
              txt_age_to: param.txt_age_to,
              txt_age_from: param.txt_age_from,
              atc_doctor_ids: [],
              ddl_impression: "",
              txt_pap: "",
              ck_impression: "",
              swt_measurement_table_image_uploader: true,
              txt_no_of_rows_measurement_table: "",
              txt_no_of_columns_measurement_table: "",
              txt_table_caption_measurement_table: "",
              txt_seq_no_measurement_table: 1,
              measurement_table: [],
              swt_value_table_image_uploader: true,
              txt_table_caption_value_table: "",
              txt_no_of_rows_value_table: "",
              txt_no_of_columns_value_table: "",
              txt_seq_no_value_table: 3,
              value_table: [],
              swt_summary_table_image_uploader: true,
              txt_table_caption_summary_table: "",
              txt_no_of_rows_summary_table: "",
              txt_no_of_columns_summary_table: "",
              txt_seq_no_summary_table: 2,

              summary_table: [],
            });

            componentMasterStore.setSpecialInstructionDataList({
              swt_instruction: false,
              tgl_btn_note_type: "textbox",
              swt_print_special_instruction_normal: false,
              swt_print_on_report_normal: true,
              swt_view_on_test_result_entry_normal: true,
              txt_special_instruction_label_normal: "Description",
              swt_print_special_instruction_abnormal: false,
              swt_print_on_report_abnormal: false,
              swt_view_on_test_result_entry_abnormal: true,
              txt_special_instruction_label_abnormal: "Description",
              txt_description_normal: "",
              txt_description_abnormal: "",
              swt_show_remarks: false,
              tgl_btn_note_type_remarks: "textbox",
              txt_remarks_label: "Remarks",
            });
          })();
        }
        if (props.showTestType.testTypeSeg === "TABULAR") {
          await handleSubmit((param: IGenderEntry) => {
            componentMasterStore.setTabularTypeDataList({
              tabular_reference_id: uuidv4(),
              tabular_header_id: null,
              ddl_age_from_stream: param.ddl_age_from_stream,
              ddl_age_to_stream: param.ddl_age_to_stream,
              txt_caption: param.txt_caption,
              ddl_gender_codes: param.ddl_gender.toString(),
              txt_age_to: param.txt_age_to,
              txt_age_from: param.txt_age_from,
              test_component_id: Number(props.test_component_id) ?? null,
              txt_tabular_code: "",
              txt_set_of: "",
              txt_table_caption: "",
              txt_no_of_rows: "",
              txt_no_of_columns: "",

              swt_status: true,
              tabular_lines: [],
              isValid: false,
              test_age_gender_segment_id: null,
            });
            componentMasterStore.setSpecialInstructionDataList({
              swt_instruction: false,
              tgl_btn_note_type: "textbox",
              swt_print_special_instruction_normal: false,
              swt_print_on_report_normal: true,
              swt_view_on_test_result_entry_normal: true,
              txt_special_instruction_label_normal: "Description",
              swt_print_special_instruction_abnormal: false,
              swt_print_on_report_abnormal: false,
              swt_view_on_test_result_entry_abnormal: true,
              txt_special_instruction_label_abnormal: "Description",
              txt_description_normal: "",
              txt_description_abnormal: "",
              swt_show_remarks: false,
              tgl_btn_note_type_remarks: "textbox",
              txt_remarks_label: "Remarks",
            });
          })();
        }
        if (props.showTestType.testTypeSeg === "NUMERIC_TEXT") {
          await handleSubmit((param: IGenderEntry) => {
            componentMasterStore.setNumericTextDetailsDataList({
              reference_id: uuidv4(),
              numerictext_header_id: 0,
              txt_age_from: param.txt_age_from,
              ddl_age_from_stream: param.ddl_age_from_stream,
              txt_age_to: param.txt_age_to,
              ddl_age_to_stream: param.ddl_age_to_stream,
              txt_caption: param.txt_caption,
              ddl_gender_codes: param.ddl_gender.toString() ?? "",
              tgl_button_numeric_text: "horizontal",
              horizontal_data: [],
              columnsData: [
                {
                  id: 1,
                  label: "Header",
                  swt_name: "swt_header",
                  width: 185,
                  name: "txt_header",
                  swt_value: true,
                },
                {
                  id: 2,
                  label: "Sl",
                  swt_name: "swt_sl",
                  width: 185,
                  name: "txt_sl",
                  swt_value: true,
                },
                {
                  id: 3,
                  label: "Invetigation",
                  swt_name: "swt_investigation",
                  width: 200,
                  name: "txt_investigation",
                  swt_value: true,
                },
                {
                  id: 4,
                  label: "Result",
                  swt_name: "swt_result",
                  width: 185,
                  name: "txt_result",
                  swt_value: true,
                },
                {
                  id: 5,
                  label: "Postfix",
                  swt_name: "swt_postfix",
                  width: 185,
                  name: "txt_postfix",
                  swt_value: true,
                },
                {
                  id: 6,
                  label: "UOM",
                  swt_name: "swt_uom",
                  width: 185,
                  name: "txt_uom",
                  swt_value: true,
                },
                {
                  id: 7,
                  label: "IsNumeric",
                  swt_name: "swt_is_numeric",
                  width: 185,
                  name: "txt_is_numeric",
                  swt_value: true,
                },
                {
                  id: 8,
                  label: "Methodology",
                  swt_name: "swt_methodology",
                  width: 185,
                  name: "txt_methology",
                  swt_value: true,
                },
                {
                  id: 9,
                  label: "RefRange",
                  swt_name: "swt_ref_range",
                  width: 188,
                  name: "txt_ref_range",
                  swt_value: true,
                },
                {
                  id: 10,
                  label: "Status",
                  swt_name: "swt_status",
                  width: 185,
                  name: "txt_status",
                  swt_value: true,
                },
              ],
            });
            componentMasterStore.setSpecialInstructionDataList({
              swt_instruction: false,
              tgl_btn_note_type: "textbox",
              swt_print_special_instruction_normal: false,
              swt_print_on_report_normal: true,
              swt_view_on_test_result_entry_normal: true,
              txt_special_instruction_label_normal: "Description",
              swt_print_special_instruction_abnormal: false,
              swt_print_on_report_abnormal: false,
              swt_view_on_test_result_entry_abnormal: true,
              txt_special_instruction_label_abnormal: "Description",
              txt_description_normal: "",
              txt_description_abnormal: "",
              swt_show_remarks: false,
              tgl_btn_note_type_remarks: "textbox",
              txt_remarks_label: "Remarks",
            });
            if (handleOnTab) {
              handleOnTab(null, storeNumericText?.length - 1);
            }
          })();
        }
        //sakshi=============
        if (props.showTestType.testTypeSeg === "MAMMOGRAM") {
          await handleSubmit((param: IGenderEntry) => {
            componentMasterStore.setMammographyDetailList({
              reference_id: uuidv4(),
              mammography_header_id: 0,
              txt_age_from: param.txt_age_from,
              ddl_age_from_stream: param.ddl_age_from_stream,
              txt_age_to: param.txt_age_to,
              ddl_age_to_stream: param.ddl_age_to_stream,
              txt_caption: param.txt_caption,
              ddl_gender_codes: param.ddl_gender.toString() ?? "",
              ddl_direction: "",
              swt_mammogram_tabel_image_uploader: true,
              txt_clinical: "",
              txt_breast_composition: "",
              ck_impression: "",
              txt_technique: "",
              txt_breast_issue: "",
              ddl_direction_level: "",
              mammogram_table: [
                {
                  header_reference_id: "",
                  mammography_header_id: 0,
                  mammography_line_id: 0,
                  id: "",
                  show_direction: true,
                  field: [],
                  value: [],
                  parent_index: 0,
                },
              ],
            });
            componentMasterStore.setSpecialInstructionDataList({
              swt_instruction: false,
              tgl_btn_note_type: "textbox",
              swt_print_special_instruction_normal: false,
              swt_print_on_report_normal: true,
              swt_view_on_test_result_entry_normal: true,
              txt_special_instruction_label_normal: "Description",
              swt_print_special_instruction_abnormal: false,
              swt_print_on_report_abnormal: false,
              swt_view_on_test_result_entry_abnormal: true,
              txt_special_instruction_label_abnormal: "Description",
              txt_description_normal: "",
              txt_description_abnormal: "",
              swt_show_remarks: false,
              tgl_btn_note_type_remarks: "textbox",
              txt_remarks_label: "Remarks",
            });
            if (handleOnTab) {
              handleOnTab(null, getmammographyDetailData?.length - 1);
            }
          })();
        }
        //=======================
        //SATENDRA================================
        if (props.showTestType.testTypeSeg === "X_RAY") {
          await handleSubmit((param: IGenderEntry) => {
            componentMasterStore.setXRay({
              txt_age_from: param.txt_age_from,
              ddl_age_from_stream: param.ddl_age_from_stream,
              txt_age_to: param.txt_age_to,
              ddl_age_to_stream: param.ddl_age_to_stream,
              txt_caption: param.txt_caption,
              ddl_gender_codes: param.ddl_gender?.join(""),
              swt_header: false,
              ddl_result_type: "Free Text",
              additionalFieldList: [
                {
                  code: "ADDITIONAL_1",
                  value: "",
                  label: "Additional 1",
                  seq_num: 0,
                  field_number: 1,
                },
              ],
              swt_is_image_upload: false,
              swt_is_save_tamplate: false,
            });
            componentMasterStore.setSpecialInstructionDataList({
              swt_instruction: false,
              tgl_btn_note_type: "textbox",
              swt_print_special_instruction_normal: false,
              swt_print_on_report_normal: true,
              swt_view_on_test_result_entry_normal: true,
              txt_special_instruction_label_normal: "Description",
              swt_print_special_instruction_abnormal: false,
              swt_print_on_report_abnormal: false,
              swt_view_on_test_result_entry_abnormal: true,
              txt_special_instruction_label_abnormal: "Description",
              txt_description_normal: "",
              txt_description_abnormal: "",
              swt_show_remarks: false,
              tgl_btn_note_type_remarks: "textbox",
              txt_remarks_label: "Remarks",
            });
          })();
          let data = componentMasterStore?.getXRay();
          let newTabIndex = data?.length;
          if (newTabIndex > 0) {
            setTabIndex(Number(newTabIndex) - 1);
          }
        }
        if (props.showTestType.testTypeSeg === "MRI") {
          await handleSubmit((param: IGenderEntry) => {
            componentMasterStore.setMRI({
              txt_age_from: param.txt_age_from,
              ddl_age_from_stream: param.ddl_age_from_stream,
              txt_age_to: param.txt_age_to,
              ddl_age_to_stream: param.ddl_age_to_stream,
              txt_caption: param.txt_caption,
              ddl_gender_codes: param.ddl_gender?.join(""),
              isValidated: false,
              ddl_result_type: "Free Text",
              additionalFieldList: [
                {
                  code: "ADDITIONAL_1",
                  value: "",
                  label: "Additional 1",
                  seq_num: 0,
                  field_number: 1,
                },
              ],
              swt_is_image_upload: false,
              swt_is_save_tamplate: false,
            });
            componentMasterStore.setSpecialInstructionDataList({
              swt_instruction: false,
              tgl_btn_note_type: "textbox",
              swt_print_special_instruction_normal: false,
              swt_print_on_report_normal: true,
              swt_view_on_test_result_entry_normal: true,
              txt_special_instruction_label_normal: "Description",
              swt_print_special_instruction_abnormal: false,
              swt_print_on_report_abnormal: false,
              swt_view_on_test_result_entry_abnormal: true,
              txt_special_instruction_label_abnormal: "Description",
              txt_description_normal: "",
              txt_description_abnormal: "",
              swt_show_remarks: false,
              tgl_btn_note_type_remarks: "textbox",
              txt_remarks_label: "Remarks",
            });
          })();
          let data = componentMasterStore?.getMRI();
          let newTabIndex = data?.length;
          if (newTabIndex > 0) {
            setTabIndex(Number(newTabIndex) - 1);
          }
        }
        if (props.showTestType.testTypeSeg === "CULTURE_TEST") {
          await handleSubmit((param: IGenderEntry) => {
            componentMasterStore.setCultureTest({
              txt_age_from: param.txt_age_from,
              ddl_age_from_stream: param.ddl_age_from_stream,
              txt_age_to: param.txt_age_to,
              ddl_age_to_stream: param.ddl_age_to_stream,
              txt_caption: param.txt_caption,
              ddl_gender_codes: param.ddl_gender.toString(),
              //TODO: added by lalit because of store data [remove any error]

              txt_code: "",
              test_component_id: undefined,
              json_culture_test_lines: [],
            });
            componentMasterStore.setSpecialInstructionDataList({
              swt_instruction: false,
              tgl_btn_note_type: "textbox",
              swt_print_special_instruction_normal: false,
              swt_print_on_report_normal: true,
              swt_view_on_test_result_entry_normal: true,
              txt_special_instruction_label_normal: "Description",
              swt_print_special_instruction_abnormal: false,
              swt_print_on_report_abnormal: false,
              swt_view_on_test_result_entry_abnormal: true,
              txt_special_instruction_label_abnormal: "Description",
              txt_description_normal: "",
              txt_description_abnormal: "",
              swt_show_remarks: false,
              tgl_btn_note_type_remarks: "textbox",
              txt_remarks_label: "Remarks",
            });
          })();
        }
        //==============================
        // !puspanjli---
        if (props.showTestType.testTypeSeg === "USG") {
          await handleSubmit((param: IGenderEntry) => {
            componentMasterStore.setUSG({
              txt_age_from: param.txt_age_from,
              ddl_age_from_stream: param.ddl_age_from_stream,
              txt_age_to: param.txt_age_to,
              ddl_age_to_stream: param.ddl_age_to_stream,
              txt_caption: param.txt_caption,
              ddl_gender_codes: param.ddl_gender?.join(","),
              usg_reference_id: uuidv4(),
              ddl_result_type: "FREETEXT",
              additionalFieldList: [],
              //TODO: added by lalit because of store data [remove any error]
              special_instruction_seq_num: 0,
              swt_is_image_upload: false,
              ck_free_text: "",
              swt_is_save_template: false,
            });
            componentMasterStore.setSpecialInstructionDataList({
              swt_instruction: true,
              tgl_btn_note_type: "textbox",
              swt_print_special_instruction_normal: true,
              swt_print_on_report_normal: true,
              swt_view_on_test_result_entry_normal: true,
              txt_special_instruction_label_normal: "Description",
              swt_print_special_instruction_abnormal: true,
              swt_print_on_report_abnormal: true,
              swt_view_on_test_result_entry_abnormal: true,
              txt_special_instruction_label_abnormal: "Description",
              txt_description_normal: "",
              txt_description_abnormal: "",
              swt_show_remarks: false,
              tgl_btn_note_type_remarks: "textbox",
              txt_remarks_label: "Remarks",
            });
          })();
        }
        if (props.showTestType.testTypeSeg === "CT_SCAN") {
          await handleSubmit((param: IGenderEntry) => {
            componentMasterStore.setCTSacn({
              txt_age_from: param.txt_age_from,
              ddl_age_from_stream: param.ddl_age_from_stream,
              txt_age_to: param.txt_age_to,
              ddl_age_to_stream: param.ddl_age_to_stream,
              txt_caption: param.txt_caption,
              ddl_gender_codes: param.ddl_gender?.join(","),
              ctscan_reference_id: uuidv4(),
              ddl_result_type: "FREETEXT",
              additionalFieldList: [
                {
                  code: "Sl No",
                  value: "",
                  label: "Sl No",
                  seq_num: 0,
                  field_number: 1,
                },
              ],
              //TODO: added by lalit because of store data [remove any error]
              special_instruction_seq_num: 0,
              swt_is_image_upload: false,
              ck_free_text: "",
              swt_is_save_template: false,
            });
            componentMasterStore.setSpecialInstructionDataList({
              swt_instruction: true,
              tgl_btn_note_type: "textbox",
              swt_print_special_instruction_normal: true,
              swt_print_on_report_normal: true,
              swt_view_on_test_result_entry_normal: true,
              txt_special_instruction_label_normal: "Description",
              swt_print_special_instruction_abnormal: true,
              swt_print_on_report_abnormal: true,
              swt_view_on_test_result_entry_abnormal: true,
              txt_special_instruction_label_abnormal: "Description",
              txt_description_normal: "",
              txt_description_abnormal: "",
              swt_show_remarks: false,
              tgl_btn_note_type_remarks: "textbox",
              txt_remarks_label: "Remarks",
            });
          })();
        }
        if (props.showTestType.testTypeSeg === "TEXT") {
          await handleSubmit((param: IGenderEntry) => {
            componentMasterStore.setText({
              txt_age_from: param.txt_age_from,
              ddl_age_from_stream: param.ddl_age_from_stream,
              txt_age_to: param.txt_age_to,
              ddl_age_to_stream: param.ddl_age_to_stream,
              txt_caption: param.txt_caption,
              ddl_gender_codes: param.ddl_gender?.join(" "),
              text_reference_id: uuidv4(),
              ddl_result_type: "FREETEXT",
              additionalFieldList: [
                {
                  code: "Sl No",
                  value: "",
                  label: "Sl No",
                  seq_num: 0,
                  field_number: 1,
                },
              ],
              //TODO: added by lalit because of store data [remove any error]
              special_instruction_seq_num: 0,
              swt_is_image_upload: false,
              ck_free_text: "",
              swt_is_save_template: false,
            });
            componentMasterStore.setSpecialInstructionDataList({
              swt_instruction: true,
              tgl_btn_note_type: "textbox",
              swt_print_special_instruction_normal: true,
              swt_print_on_report_normal: true,
              swt_view_on_test_result_entry_normal: true,
              txt_special_instruction_label_normal: "Description",
              swt_print_special_instruction_abnormal: true,
              swt_print_on_report_abnormal: true,
              swt_view_on_test_result_entry_abnormal: true,
              txt_special_instruction_label_abnormal: "Description",
              txt_description_normal: "",
              txt_description_abnormal: "",
              swt_show_remarks: false,
              tgl_btn_note_type_remarks: "textbox",
              txt_remarks_label: "Remarks",
            });
          })();
        }
        // !----
        handleOfFlow();
        reset(GenderDefaultValue);
      }
      if (!valid) {
        setNumericSubmit(true);
        setOpen(false);
        reset(GenderDefaultValue);
      }
    } catch (err) {
      console.error(err);
      return false;
    }
  };

  const handleTabChange = React.useCallback(
    async (
      event: React.SyntheticEvent | null,
      newValue: number | string | null
    ) => {
      let formData = await testTypeformRef?.current?.getData();
      let formGroup = await group_type?.current?.getData();
      // let numericText = await numericTextData?.current?.getGender();
      if (formData) {
        if (formData?.isValidated) {
          return false;
        } else {
          if (typeof newValue === "number") {
            setTabIndex(newValue);
          }
        }
      }
      if (formGroup) {
        if (formGroup?.isValidated) {
          return false;
        } else {
          if (typeof newValue === "number") {
            setTabIndex(newValue);
          }
        }
      }
      // if (!numericText?.isValidated) {
      //   return false;
      // }
      // if (numericText?.isValidated) {
      //   setTabIndex(Number(newValue));
      // }
    },
    []
  );

  const getData = React.useCallback(
    async (value: INumericGroup, indexTab: number, type: string) => {
      if (type === "NUMERIC") {
        const addData: ITestTypeCommonData = {
          id: indexTab,
          ddl_gender: value?.ddl_gender_codes,
          txt_age_from: value?.txt_age_from,
          ddl_age_from_stream: value?.ddl_age_from_stream,
          txt_age_to: value?.txt_age_to,
          ddl_age_to_stream: value?.ddl_age_to_stream,
          txt_range: `${value?.ddl_low_value_start_option} ${value?.txt_low_value} ${value?.ddl_low_value_end_option} -  ${value?.ddl_high_value_start_option} ${value?.txt_high_value} ${value?.ddl_high_value_end_option}`,
          caption: value?.txt_caption ?? "",
        };
        setCommonData((prev) =>
          prev.map((item, index) => (index === indexTab ? addData : item))
        );
      } else if (type === "GROUP_TYPE") {
        const addData: ITestTypeCommonData = {
          id: indexTab,
          ddl_gender: value?.ddl_gender_codes,
          txt_age_from: value?.txt_age_from,
          ddl_age_from_stream: value?.ddl_age_from_stream,
          txt_age_to: value?.txt_age_to,
          ddl_age_to_stream: value?.ddl_age_to_stream,
          txt_range: "Range",
          caption: value?.txt_caption ?? "",
        };
        setCommonData((prev) =>
          prev.map((item, index) => (index === indexTab ? addData : item))
        );
      } else if (type === "MAMMOGRAM") {
        const addData: ITestTypeCommonData = {
          id: indexTab,
          ddl_gender: value?.ddl_gender_codes,
          txt_age_from: value?.txt_age_from,
          ddl_age_from_stream: value?.ddl_age_from_stream,
          txt_age_to: value?.txt_age_to,
          ddl_age_to_stream: value?.ddl_age_to_stream,
          txt_range: `${value?.ddl_low_value_start_option} ${value?.txt_low_value} ${value?.ddl_low_value_end_option} -  ${value?.ddl_high_value_start_option} ${value?.txt_high_value} ${value?.ddl_high_value_end_option}`,
          caption: value?.txt_caption ?? "",
        };
        setCommonData((prev) =>
          prev.map((item, index) => (index === indexTab ? addData : item))
        );
      } else if (type === "TABULAR") {
        const addData: ITestTypeCommonData = {
          id: indexTab,
          ddl_gender: value?.ddl_gender_codes,
          txt_age_from: value?.txt_age_from,
          ddl_age_from_stream: value?.ddl_age_from_stream,
          txt_age_to: value?.txt_age_to,
          ddl_age_to_stream: value?.ddl_age_to_stream,
          txt_range: `${value?.ddl_low_value_start_option} ${value?.txt_low_value} ${value?.ddl_low_value_end_option} -  ${value?.ddl_high_value_start_option} ${value?.txt_high_value} ${value?.ddl_high_value_end_option}`,
          caption: value?.txt_caption ?? "",
        };
        setCommonData((prev) =>
          prev.map((item, index) => (index === indexTab ? addData : item))
        );
      }
    },
    []
  );
  const Refs = React.useRef<HTMLDivElement>(null);
  const [isTabOverflow, setIsTabOverflow] = React.useState<boolean | null>(
    false
  );
  const pLink = {
    textAlign: "left",
    backgroundColor: "transparent",
    margin: 0,
    padding: 0,
    border: "none",
    cursor: "pointer",
    userSelect: "none",
  };

  const tabViewNav: SxProps = {
    background: "#ffffff",
    color: " #06b6d4",
    boxShadow:
      "0 3px 1px -2px rgba(0, 0, 0, 0.2), 0 2px 2px 0 rgba(0, 0, 0, 0.14), 0 1px 5px 0 rgba(0, 0, 0, 0.12)",
    borderRadius: 0,
    ...pLink,
    minWidth: "20px",
    width: "20px",
  };

  const tabSx = {
    overflowX: "auto",
    overflowY: "hidden",
    scrollBehavior: "smooth",
    scrollbarWidth: "thin",
    overscrollBehavior: "contain auto",
    position: "relative",
    width: "100%",
  };

  const handleOfFlow = () => {
    const vIsTabOverflow =
      Refs.current &&
      (Refs.current.offsetHeight < Refs.current.scrollHeight ||
        Refs.current.offsetWidth < Refs.current.scrollWidth);
    setIsTabOverflow(vIsTabOverflow);
  };
  React.useEffect(() => {
    handleOfFlow();
  }, [Refs.current]);
  const isSmallDevice = React.useMemo(() => {
    handleOfFlow();
    return isXs;
  }, [isXs]);

  const handleOnPlayground2 = async () => {
    let memmoData = await memmogramRef.current?.getData();
    let echoData = await echoTypeRef?.current?.getData();
    if (memmoData?.isValidated) {
      setPlayGroundModelOpen((prev) => !prev);
    } else if (echoData?.isValidated) {
      setPlayGroundModelOpen((prev) => !prev);
    } else if (props.showTestType.testTypeSeg === "CULTURE_TEST") {
      setPlayGroundModelOpen((prev) => !prev);
    } else if (props.showTestType.testTypeSeg === "MULTIPLE_GROUP_TYPE") {
      setPlayGroundModelOpen((prev) => !prev);
    } else if (props.showTestType.testTypeSeg === "GROUP_TYPE") {
      setPlayGroundModelOpen((prev) => !prev);
    } else if (props.showTestType.testTypeSeg === "TABULAR") {
      setPlayGroundModelOpen((prev) => !prev);
    } else if (props.showTestType.testTypeSeg === "NUMERIC_TEXT") {
      setPlayGroundModelOpen((prev) => !prev);
    } else if (props.showTestType.testTypeSeg === "NUMERIC") {
      setPlayGroundModelOpen((prev) => !prev);
    } else if (props.showTestType.testTypeSeg === "NUMERIC_CLUB") {
      setPlayGroundModelOpen((prev) => !prev);
    } else if (props.showTestType.testTypeSeg === "NUMERIC_GROUP") {
      setPlayGroundModelOpen((prev) => !prev);
    } else if (props.showTestType.testTypeSeg === "X_RAY") {
      setPlayGroundModelOpen((prev) => !prev);
    } else if (props.showTestType.testTypeSeg === "MRI") {
      setPlayGroundModelOpen((prev) => !prev);
    } else if (props.showTestType.testTypeSeg === "USG") {
      setPlayGroundModelOpen((prev) => !prev);
    } else if (props.showTestType.testTypeSeg === "CT_SCAN") {
      setPlayGroundModelOpen((prev) => !prev);
    } else if (props.showTestType.testTypeSeg === "TEXT") {
      setPlayGroundModelOpen((prev) => !prev);
    }
  };

  const ageFromStream = watch("ddl_age_from_stream");
  const ageToStream = watch("ddl_age_to_stream");
  React.useEffect(() => {
    if (
      (ageFromStream === "" || ageFromStream === null) &&
      ageGenColumns?.columns?.ddl_age_from_stream?.column_default_value
    ) {
      setValue(
        "ddl_age_from_stream",
        ageGenColumns?.columns?.ddl_age_from_stream?.column_default_value
      );
    }
    if (
      (ageToStream === "" || ageToStream === null) &&
      ageGenColumns?.columns?.ddl_age_to_stream?.column_default_value
    ) {
      setValue(
        "ddl_age_to_stream",
        ageGenColumns?.columns?.ddl_age_to_stream?.column_default_value
      );
    }
  }, [
    ageToStream,
    ageFromStream,
    ageGenColumns?.columns?.ddl_age_from_stream?.column_default_value,
    props?.test_component_id,
    ageGenColumns?.columns?.ddl_age_to_stream?.column_default_value,
  ]);

  const arrowRef = React.useRef(null);
  const { refs, floatingStyles, context, middlewareData } = useFloating({
    open: removeLocation.isPopper,
    //onOpenChange: handleOnOpenChage,
    middleware: [
      offset(5),
      flip({ fallbackAxisSideDirection: "end", crossAxis: true }),
      //"crossAxis": true
      shift(),
      arrow({
        element: arrowRef,
      }),
    ],
    whileElementsMounted: autoUpdate,
  });
  //const sPoint = useClientPoint(context)
  const ARROW_WIDTH = 15;
  const ARROW_HEIGHT = 10;
  const arrowX = middlewareData.arrow?.x ?? 0;
  const arrowY = middlewareData.arrow?.y ?? 0;
  const transformX = arrowX + ARROW_WIDTH / 2;
  const transformY = arrowY + ARROW_HEIGHT;
  const org_popover_click = useClick(context);
  const org_popover_dismiss = useDismiss(context);
  const org_popover_role = useRole(context);
  const arrowEls = document.querySelectorAll("#floating-offset .arrow");
  const PLACEMENTS = ["top", "bottom", "left", "right"] as const;
  const { getReferenceProps, getFloatingProps } = useInteractions([
    org_popover_click,
    org_popover_dismiss,
    org_popover_role,
  ]);

  const handleonRemove = async () => {
    // console.log('Removing location:', await termNotesRef?.current?.getData())
    // await supplierSectionStore.deleteLocationFromLocationList(removeLocation.removeIndex)
    setRemoveLocation({ ...removeLocation, isPopper: false, removeIndex: 0 });
  };
  const cPlay2Ref = React.useRef(null);
  const clubRef = React.useRef(null);
  const groupRef = React.useRef(null);
  const numCopied = React.useRef(null);

  return (
    <React.Fragment>
      {(props.showTestType.testTypeSeg === "MULTIPLE_GROUP_TYPE" ||
        props.showTestType.testTypeSeg === "GROUP_TYPE" ||
        props.showTestType.testTypeSeg === "NUMERIC" ||
        props.showTestType.testTypeSeg === "NUMERIC_CLUB" ||
        props.showTestType.testTypeSeg === "NUMERIC_GROUP" ||
        props.showTestType.testTypeSeg === "ECHO" ||
        props.showTestType.testTypeSeg === "MAMMOGRAM" ||
        props.showTestType.testTypeSeg === "CULTURE_TEST" ||
        //standra====================
        props.showTestType.testTypeSeg === "X_RAY" ||
        props.showTestType.testTypeSeg === "MRI" ||
        props.showTestType.testTypeSeg === "Culture Test" ||
        //================================
        // !puspanjli---

        props.showTestType.testTypeSeg === "USG" ||
        props.showTestType.testTypeSeg === "CT_SCAN" ||
        props.showTestType.testTypeSeg === "TEXT" ||
        // !--
        props.showTestType.testTypeSeg === "TABULAR" ||
        props.showTestType.testTypeSeg === "NUMERIC_TEXT") && (
        <FormProvider {...formMethods}>
          <LayoutSet2
            expanded={true}
            title={`${
              props.showTestType.testTypeSeg == "NUMERIC_TEXT"
                ? "Numeric Text"
                : props.showTestType.testTypeSeg === "TABULAR"
                ? "Tabular"
                : props.showTestType.testTypeSeg === "MULTIPLE_GROUP_TYPE"
                ? "Multiple Group Type"
                : props.showTestType.testTypeSeg === "GROUP_TYPE"
                ? "Group Type"
                : props.showTestType.testTypeSeg === "NUMERIC"
                ? "Numeric"
                : props.showTestType.testTypeSeg === "NUMERIC_CLUB"
                ? "Numeric Club"
                : props.showTestType.testTypeSeg === "ECHO"
                ? "Echo"
                : props.showTestType.testTypeSeg === "NUMERIC_GROUP"
                ? "Numeric Group"
                : props.showTestType.testTypeSeg === "MAMMOGRAM"
                ? "Mammogram"
                : props.showTestType.testTypeSeg === "X_RAY"
                ? "X-Ray"
                : props.showTestType.testTypeSeg === "CULTURE_TEST"
                ? "Culture Test"
                : props.showTestType.testTypeSeg === "MRI"
                ? "MRI"
                : props.showTestType.testTypeSeg === "CT_SCAN"
                ? "CT Scan"
                : props.showTestType.testTypeSeg === "USG"
                ? "USG"
                : props.showTestType.testTypeSeg === "TEXT"
                ? "Text"
                : props.showTestType.testTypeSeg
            } Details`}
            subtitle=""
            // isLoading={isTabuRefeching || isTabuLoading}
            widgetIcon={
              props.showTestType.testTypeSeg == "NUMERIC_TEXT" ? (
                <NumbersIcon sx={{ color: "#007475" }}></NumbersIcon>
              ) : props.showTestType.testTypeSeg === "GROUP_TYPE" ? (
                <Diversity2Icon sx={{ color: "#007475" }}></Diversity2Icon>
              ) : props.showTestType.testTypeSeg === "NUMERIC" ? (
                <NumbersIcon sx={{ color: "#007475" }}></NumbersIcon>
              ) : props.showTestType.testTypeSeg === "NUMERIC_GROUP" ? (
                <TableViewIcon sx={{ color: "#007475" }}></TableViewIcon>
              ) : props.showTestType.testTypeSeg === "MULTIPLE_GROUP_TYPE" ? (
                <GroupsIcon sx={{ color: "#007475" }}></GroupsIcon>
              ) : props.showTestType.testTypeSeg === "NUMERIC_CLUB" ? (
                <ConfirmationNumberIcon
                  sx={{ color: "#007475" }}
                ></ConfirmationNumberIcon>
              ) : props.showTestType.testTypeSeg === "MAMMOGRAM" ? (
                <SVG_Mammogram_test_Icon fontColor="#077263"></SVG_Mammogram_test_Icon>
              ) : props.showTestType.testTypeSeg === "MRI" ? (
                <SVG_MRI_Icon fontColor="#077263"></SVG_MRI_Icon>
              ) : props.showTestType.testTypeSeg === "X_RAY" ? (
                <SVG_XRay_Icon fontColor="#077263"></SVG_XRay_Icon>
              ) : props.showTestType.testTypeSeg === "CULTURE_TEST" ? (
                <SVG_Culture_Icon fontColor="#077263"></SVG_Culture_Icon>
              ) : props.showTestType.testTypeSeg === "ECHO" ? (
                <SVG_Echo_test_Icon fontColor="#077263"></SVG_Echo_test_Icon>
              ) : props.showTestType.testTypeSeg === "USG" ? (
                <SVG_USG_Icon fontColor="#007475" />
              ) : props.showTestType.testTypeSeg === "TEXT" ? (
                <TextFieldsIcon sx={{ color: "#007475" }} />
              ) : props.showTestType.testTypeSeg === "CT_SCAN" ? (
                <SVG_MRI_Icon fontColor="#007475" />
              ) : props.showTestType.testTypeSeg === "TABULAR" ? (
                <SVG_Tabular_Icon fontColor="#007475" />
              ) : null
            }
            toolbar={
              <Box about="accordionToolbarContainer">
                <Stack
                  about="accordionToolbarContainer"
                  spacing={2}
                  direction="row"
                >
                  <Button
                    color="primary"
                    variant="solid"
                    onClick={hadleOpenModel}
                    startDecorator={<AddIcon />}
                  >
                    Add Gender
                  </Button>
                  {Number(props.test_component_id) > 0 && (
                    <React.Fragment>
                      <Button
                        title="Save"
                        size="sm"
                        onClick={() => {
                          handleOnClick();
                        }}
                        startDecorator={<SaveIcon />}
                      >
                        Save
                      </Button>
                      <Button
                        title="Copy"
                        size="sm"
                        onClick={() => {
                          handleOnCopyClick();
                        }}
                        startDecorator={<ContentCopyIcon />}
                      >
                        Copy
                      </Button>
                      <Button
                        title="Clear "
                        size="sm"
                        onClick={() => {
                          // handleOnClear();
                          handleClick();
                        }}
                      >
                        <ClearAllIcon />
                      </Button>
                    </React.Fragment>
                  )}

                  {(props.showTestType.testTypeSeg === "ECHO" ||
                    props.showTestType.testTypeSeg === "MAMMOGRAM" ||
                    props.showTestType.testTypeSeg === "TABULAR" ||
                    props.showTestType.testTypeSeg === "NUMERIC_TEXT" ||
                    props.showTestType.testTypeSeg === "CULTURE_TEST" ||
                    props.showTestType.testTypeSeg === "NUMERIC" ||
                    props.showTestType.testTypeSeg === "MULTIPLE_GROUP_TYPE" ||
                    props.showTestType.testTypeSeg === "GROUP_TYPE" ||
                    props.showTestType.testTypeSeg === "NUMERIC_GROUP" ||
                    props.showTestType.testTypeSeg === "NUMERIC_CLUB" ||
                    props.showTestType.testTypeSeg === "X_RAY" ||
                    props.showTestType.testTypeSeg === "MRI" ||
                    props.showTestType.testTypeSeg === "USG" ||
                    props.showTestType.testTypeSeg === "CT_SCAN" ||
                    props.showTestType.testTypeSeg === "TEXT") && (
                    <Button
                      title={isPlayGroundModelOpen ? "Close" : "Full Screen"}
                      startDecorator={
                        isPlayGroundModelOpen ? (
                          <CloseIcon />
                        ) : (
                          <FullscreenIcon />
                        )
                      }
                      size="sm"
                      // onClick={() => setPlayGroundModelOpen((prev) => !prev)}
                      onClick={handleOnPlayground2}
                    ></Button>
                  )}
                </Stack>
              </Box>
            }
          >
            <Grid container sx={containerSpacing1CSS}>
              {(props.showTestType.testTypeSeg === "GROUP_TYPE" ||
                props.showTestType.testTypeSeg === "NUMERIC" ||
                props.showTestType.testTypeSeg === "NUMERIC_CLUB" ||
                props.showTestType.testTypeSeg === "NUMERIC_GROUP" ||
                props.showTestType.testTypeSeg === "ECHO" ||
                props.showTestType.testTypeSeg === "MAMMOGRAM" ||
                props.showTestType.testTypeSeg === "MULTIPLE_GROUP_TYPE" ||
                props.showTestType.testTypeSeg === "X_RAY" ||
                props.showTestType.testTypeSeg === "Culture Test" ||
                props.showTestType.testTypeSeg === "MRI" ||
                props.showTestType.testTypeSeg === "USG" ||
                props.showTestType.testTypeSeg === "CULTURE_TEST" ||
                props.showTestType.testTypeSeg === "CT_SCAN" ||
                props.showTestType.testTypeSeg === "NUMERIC_TEXT" ||
                props.showTestType.testTypeSeg === "TABULAR" ||
                props.showTestType.testTypeSeg === "TEXT") && (
                <Grid xs={12} sm={12} md={12}>
                  <Stack
                    sx={{
                      flexDirection: "row",
                      overflow: "hidden",
                      position: "relative",
                      width: "auto",
                    }}
                  >
                    {isTabOverflow && (
                      <IconButton
                        size="sm"
                        sx={{
                          left: "0",
                          ...tabViewNav,
                          padding: 0,
                        }}
                        onClick={() => {
                          if (Refs.current) {
                            Refs.current.scrollLeft -= 500;
                          }
                        }}
                      >
                        <ChevronLeftIcon fontSize="small"></ChevronLeftIcon>
                      </IconButton>
                    )}

                    <Tabs
                      value={tabIndex}
                      onChange={(event, newIndex) =>
                        handleOnTab(event, newIndex as number)
                      }
                      variant="outlined"
                      aria-label="Pricing plan"
                      sx={{
                        ...tabSx,
                        display: "flex",
                        justifyContent: "space-between",
                      }}
                      slotProps={{
                        root: { Refs: Refs },
                      }}
                    >
                      <TabList
                        // disableUnderline
                        sx={{
                          overflow: "auto",
                          scrollSnapType: "x mandatory",
                          // '&::-webkit-scrollbar': ,
                          borderRadius: "lg",
                          p: 0,
                          [`& .${tabClasses.root}`]: {
                            fontSize: "sm",
                            fontWeight: "lg",
                            [`&.${tabClasses.focusVisible}`]: {
                              outlineOffset: "-4px",
                            },
                            [`&.${tabClasses.selected}`]: {
                              color: "white",
                              bgcolor: "var(--Main-Header-Background)",
                            },
                            [`&:not(.${tabClasses.selected})`]: {
                              bgcolor:
                                "var(--variant-softBg, var(--joy-palette-neutral-softBg, var(--joy-palette-neutral-100, #F0F4F8)))",
                              color: "gray",
                            },
                          },
                          "--Tabs-spacing": "0.65rem",
                        }}
                      >
                        {props.showTestType.testTypeSeg === "NUMERIC" &&
                          getNumericDetailsDataList &&
                          getNumericDetailsDataList?.length > 0 &&
                          getNumericDetailsDataList?.map((item, index) => {
                            return (
                              <Tab
                                disableIndicator
                                variant="soft"
                                sx={{
                                  flex: "none",
                                  scrollSnapAlign: "start",
                                  flexGrow: 1,
                                }}
                                key={index}
                              >
                                <Box>
                                  <Typography
                                    level="body-sm"
                                    sx={
                                      index === tabIndex
                                        ? {
                                            color: "white",
                                          }
                                        : {}
                                    }
                                  >
                                    {item.txt_caption}
                                  </Typography>
                                  <Typography
                                    level="body-xs"
                                    sx={
                                      index === tabIndex
                                        ? {
                                            color: "white",
                                          }
                                        : {}
                                    }
                                  >
                                    {item?.ddl_gender_codes}
                                  </Typography>
                                  <Typography
                                    level="body-xs"
                                    sx={
                                      index === tabIndex
                                        ? {
                                            color: "white",
                                          }
                                        : {}
                                    }
                                  >
                                    {item?.txt_age_from}{" "}
                                    {item?.ddl_age_from_stream}{" "}
                                    {item?.txt_age_to} {item?.ddl_age_to_stream}
                                  </Typography>
                                </Box>
                              </Tab>
                            );
                          })}
                        {props.showTestType.testTypeSeg === "GROUP_TYPE" &&
                          groupTypeDataList &&
                          groupTypeDataList?.length > 0 &&
                          groupTypeDataList?.map((item, index) => {
                            console.log("group...", item);
                            return (
                              <Tab
                                disableIndicator
                                variant="soft"
                                key={index}
                                indicatorInset
                                sx={{
                                  flex: "none",
                                  scrollSnapAlign: "start",
                                  flexGrow: 1,
                                }}
                              >
                                <Box>
                                  <Typography
                                    level="body-sm"
                                    sx={
                                      index === tabIndex
                                        ? {
                                            color: "white",
                                          }
                                        : {}
                                    }
                                  >
                                    {item.txt_caption}
                                  </Typography>
                                  <Typography
                                    level="body-xs"
                                    sx={
                                      index === tabIndex
                                        ? {
                                            color: "white",
                                          }
                                        : {}
                                    }
                                  >
                                    {" "}
                                    {item?.ddl_gender_codes}
                                  </Typography>
                                  <Typography
                                    level="body-xs"
                                    sx={
                                      index === tabIndex
                                        ? {
                                            color: "white",
                                          }
                                        : {}
                                    }
                                  >
                                    {item?.txt_age_from}{" "}
                                    {item?.ddl_age_from_stream}
                                    {" " + " "}
                                    {item?.txt_age_to} {item.ddl_age_to_stream}
                                  </Typography>
                                </Box>
                              </Tab>
                            );
                          })}

                        {props.showTestType.testTypeSeg ===
                          "MULTIPLE_GROUP_TYPE" &&
                          multipleGroupType?.map((item, index) => {
                            return (
                              <Tab
                                disableIndicator
                                variant="soft"
                                key={index}
                                indicatorInset
                                sx={{
                                  flex: "none",
                                  scrollSnapAlign: "start",
                                  flexGrow: 1,
                                }}
                              >
                                <Box>
                                  <Typography
                                    level="body-sm"
                                    sx={
                                      index === tabIndex
                                        ? {
                                            color: "white",
                                          }
                                        : {}
                                    }
                                  >
                                    {item.txt_caption}
                                  </Typography>
                                  <Typography
                                    level="body-xs"
                                    sx={
                                      index === tabIndex
                                        ? {
                                            color: "white",
                                          }
                                        : {}
                                    }
                                  >
                                    {" "}
                                    {item?.ddl_gender_codes}
                                  </Typography>
                                  <Typography
                                    level="body-xs"
                                    sx={
                                      index === tabIndex
                                        ? {
                                            color: "white",
                                          }
                                        : {}
                                    }
                                  >
                                    {item?.txt_age_from}{" "}
                                    {item?.ddl_age_from_stream}
                                    {" - "}
                                    {item?.txt_age_to} {item.ddl_age_to_stream}
                                  </Typography>
                                </Box>
                              </Tab>
                            );
                          })}
                        {props.showTestType.testTypeSeg === "NUMERIC_TEXT" &&
                          storeNumericText.map((item, index) => {
                            return (
                              <Tab
                                disableIndicator
                                variant="soft"
                                key={index}
                                indicatorInset
                                sx={{
                                  flex: "none",
                                  scrollSnapAlign: "start",
                                  flexGrow: 1,
                                }}
                              >
                                <Box>
                                  <Typography
                                    level="body-sm"
                                    sx={
                                      index === tabIndex
                                        ? {
                                            color: "white",
                                          }
                                        : {}
                                    }
                                  >
                                    {item.txt_caption}
                                  </Typography>
                                  <Typography
                                    level="body-xs"
                                    sx={
                                      index === tabIndex
                                        ? {
                                            color: "white",
                                          }
                                        : {}
                                    }
                                  >
                                    {item?.ddl_gender_codes ?? ""}
                                  </Typography>
                                  <Typography
                                    level="body-xs"
                                    sx={
                                      index === tabIndex
                                        ? {
                                            color: "white",
                                          }
                                        : {}
                                    }
                                  >
                                    {item?.txt_age_from}
                                    {item?.ddl_age_from_stream ?? "Year(s)"}
                                    {" - "}
                                    {item?.txt_age_to}
                                    {item.ddl_age_to_stream ?? "Year(s)"}
                                  </Typography>
                                </Box>
                              </Tab>
                            );
                          })}
                        {props.showTestType.testTypeSeg === "TABULAR" &&
                          tabularDetailsList?.map((item, index) => {
                            return (
                              <Tab
                                disableIndicator
                                variant="soft"
                                key={index}
                                indicatorInset
                                sx={{
                                  flex: "none",
                                  scrollSnapAlign: "start",
                                  flexGrow: 1,
                                }}
                              >
                                <Box>
                                  <Typography
                                    level="body-sm"
                                    sx={
                                      index === tabIndex
                                        ? {
                                            color: "white",
                                          }
                                        : {}
                                    }
                                  >
                                    {item.txt_caption}
                                  </Typography>
                                  <Typography
                                    level="body-xs"
                                    sx={
                                      index === tabIndex
                                        ? {
                                            color: "white",
                                          }
                                        : {}
                                    }
                                  >
                                    {" "}
                                    {item?.ddl_gender_codes}
                                  </Typography>
                                  <Typography
                                    level="body-xs"
                                    sx={
                                      index === tabIndex
                                        ? {
                                            color: "white",
                                          }
                                        : {}
                                    }
                                  >
                                    {item?.txt_age_from}{" "}
                                    {item?.ddl_age_from_stream}
                                    {" - "}
                                    {item?.txt_age_to} {item.ddl_age_to_stream}
                                  </Typography>
                                </Box>
                              </Tab>
                            );
                          })}
                        {props.showTestType.testTypeSeg === "ECHO" &&
                          echoTypeData?.map((item, index) => {
                            return (
                              <Tab
                                disableIndicator
                                variant="soft"
                                key={index}
                                indicatorInset
                                sx={{
                                  flex: "none",
                                  scrollSnapAlign: "start",
                                  flexGrow: 1,
                                }}
                              >
                                <Box>
                                  <Typography
                                    level="body-sm"
                                    sx={
                                      index === tabIndex
                                        ? {
                                            color: "white",
                                          }
                                        : {}
                                    }
                                  >
                                    {item.txt_caption}
                                  </Typography>
                                  <Typography
                                    level="body-xs"
                                    sx={
                                      index === tabIndex
                                        ? {
                                            color: "white",
                                          }
                                        : {}
                                    }
                                  >
                                    {" "}
                                    {item?.ddl_gender_codes?.join(" ")}
                                  </Typography>
                                  <Typography
                                    level="body-xs"
                                    sx={
                                      index === tabIndex
                                        ? {
                                            color: "white",
                                          }
                                        : {}
                                    }
                                  >
                                    {item?.txt_age_from}{" "}
                                    {item?.ddl_age_from_stream}
                                    {" - "}
                                    {item?.txt_age_to} {item.ddl_age_to_stream}
                                  </Typography>
                                </Box>
                              </Tab>
                            );
                          })}
                        {props.showTestType.testTypeSeg === "MAMMOGRAM" &&
                          getmammographyDetailData?.map((item, index) => {
                            return (
                              <Tab
                                disableIndicator
                                variant="soft"
                                key={index}
                                indicatorInset
                                sx={{
                                  flex: "none",
                                  scrollSnapAlign: "start",
                                  flexGrow: 1,
                                }}
                              >
                                {/* <>{alert("true")}</> */}
                                <Box>
                                  <Typography
                                    level="body-sm"
                                    sx={
                                      index === tabIndex
                                        ? {
                                            color: "white",
                                          }
                                        : {}
                                    }
                                  >
                                    {item.txt_caption}
                                  </Typography>
                                  <Typography
                                    level="body-xs"
                                    sx={
                                      index === tabIndex
                                        ? {
                                            color: "white",
                                          }
                                        : {}
                                    }
                                  >
                                    {" "}
                                    {item?.ddl_gender_codes}
                                  </Typography>
                                  <Typography
                                    level="body-xs"
                                    sx={
                                      index === tabIndex
                                        ? {
                                            color: "white",
                                          }
                                        : {}
                                    }
                                  >
                                    {item?.txt_age_from}{" "}
                                    {item?.ddl_age_from_stream}
                                    {" - "}
                                    {item?.txt_age_to} {item.ddl_age_to_stream}
                                  </Typography>
                                </Box>
                              </Tab>
                            );
                          })}
                        {props.showTestType.testTypeSeg === "X_RAY" &&
                          storeXRay?.map((item, index) => {
                            return (
                              <Tab
                                disableIndicator
                                variant="soft"
                                key={index}
                                indicatorInset
                                sx={{
                                  flex: "none",
                                  scrollSnapAlign: "start",
                                  flexGrow: 1,
                                }}
                              >
                                <Box>
                                  <Typography
                                    level="body-sm"
                                    sx={
                                      index === tabIndex
                                        ? {
                                            color: "white",
                                          }
                                        : {}
                                    }
                                  >
                                    {item.txt_caption}
                                  </Typography>
                                  <Typography
                                    level="body-xs"
                                    sx={
                                      index === tabIndex
                                        ? {
                                            color: "white",
                                          }
                                        : {}
                                    }
                                  >
                                    {" "}
                                    {item?.ddl_gender_codes}
                                  </Typography>
                                  <Typography
                                    level="body-xs"
                                    sx={
                                      index === tabIndex
                                        ? {
                                            color: "white",
                                          }
                                        : {}
                                    }
                                  >
                                    {item?.txt_age_from}{" "}
                                    {item?.ddl_age_from_stream}
                                    {" - "}
                                    {item?.txt_age_to} {item.ddl_age_to_stream}
                                  </Typography>
                                </Box>
                              </Tab>
                            );
                          })}
                        {props.showTestType.testTypeSeg === "CULTURE_TEST" &&
                          storeCulture?.map((item, index) => {
                            return (
                              <Tab
                                disableIndicator
                                variant="soft"
                                key={index}
                                indicatorInset
                                sx={{
                                  flex: "none",
                                  scrollSnapAlign: "start",
                                  flexGrow: 1,
                                }}
                              >
                                <Box>
                                  <Typography
                                    level="body-sm"
                                    sx={
                                      index === tabIndex
                                        ? {
                                            color: "white",
                                          }
                                        : {}
                                    }
                                  >
                                    {item?.txt_caption}
                                  </Typography>
                                  <Typography
                                    level="body-xs"
                                    sx={
                                      index === tabIndex
                                        ? {
                                            color: "white",
                                          }
                                        : {}
                                    }
                                  >
                                    {" "}
                                    {item?.ddl_gender_codes}
                                  </Typography>
                                  <Typography
                                    level="body-xs"
                                    sx={
                                      index === tabIndex
                                        ? {
                                            color: "white",
                                          }
                                        : {}
                                    }
                                  >
                                    {item?.txt_age_from}{" "}
                                    {item?.ddl_age_from_stream}
                                    {" - "}
                                    {item?.txt_age_to} {item.ddl_age_to_stream}
                                  </Typography>
                                </Box>
                              </Tab>
                            );
                          })}
                        {props.showTestType.testTypeSeg === "MRI" &&
                          storeMRI?.map((item, index) => {
                            return (
                              <Tab
                                disableIndicator
                                variant="soft"
                                key={index}
                                indicatorInset
                                sx={{
                                  flex: "none",
                                  scrollSnapAlign: "start",
                                  flexGrow: 1,
                                }}
                              >
                                <Box>
                                  <Typography
                                    level="body-sm"
                                    sx={
                                      index === tabIndex
                                        ? {
                                            color: "white",
                                          }
                                        : {}
                                    }
                                  >
                                    {item.txt_caption}
                                  </Typography>
                                  <Typography
                                    level="body-xs"
                                    sx={
                                      index === tabIndex
                                        ? {
                                            color: "white",
                                          }
                                        : {}
                                    }
                                  >
                                    {" "}
                                    {item?.ddl_gender_codes}
                                  </Typography>
                                  <Typography
                                    level="body-xs"
                                    sx={
                                      index === tabIndex
                                        ? {
                                            color: "white",
                                          }
                                        : {}
                                    }
                                  >
                                    {item?.txt_age_from}{" "}
                                    {item?.ddl_age_from_stream}
                                    {" - "}
                                    {item?.txt_age_to} {item.ddl_age_to_stream}
                                  </Typography>
                                </Box>
                              </Tab>
                            );
                          })}
                        {props.showTestType.testTypeSeg === "NUMERIC_CLUB" &&
                          getNumericClub &&
                          getNumericClub?.length > 0 &&
                          getNumericClub?.map((item, index) => {
                            return (
                              <Tab
                                disableIndicator
                                variant="soft"
                                key={index}
                                indicatorInset
                                sx={{
                                  flex: "none",
                                  scrollSnapAlign: "start",
                                  flexGrow: 1,
                                }}
                              >
                                <Box>
                                  <Typography
                                    level="body-sm"
                                    sx={
                                      index === tabIndex
                                        ? {
                                            color: "white",
                                          }
                                        : {}
                                    }
                                  >
                                    {item.txt_caption}
                                  </Typography>
                                  <Typography
                                    level="body-xs"
                                    sx={
                                      index === tabIndex
                                        ? {
                                            color: "white",
                                          }
                                        : {}
                                    }
                                  >
                                    {" "}
                                    {item?.ddl_gender_codes}
                                  </Typography>
                                  <Typography
                                    level="body-xs"
                                    sx={
                                      index === tabIndex
                                        ? {
                                            color: "white",
                                          }
                                        : {}
                                    }
                                  >
                                    {item?.txt_age_from}{" "}
                                    {item?.ddl_age_from_stream}
                                    {" " + " "}
                                    {item?.txt_age_to} {item.ddl_age_to_stream}
                                  </Typography>
                                </Box>
                              </Tab>
                            );
                          })}
                        {props.showTestType.testTypeSeg === "NUMERIC_GROUP" &&
                          getNumericGroup &&
                          getNumericGroup?.length > 0 &&
                          getNumericGroup?.map((item, index) => {
                            return (
                              <Tab
                                disableIndicator
                                variant="soft"
                                key={index}
                                indicatorInset
                                sx={{
                                  flex: "none",
                                  scrollSnapAlign: "start",
                                  flexGrow: 1,
                                }}
                              >
                                <Box>
                                  <Typography
                                    level="body-sm"
                                    sx={
                                      index === tabIndex
                                        ? {
                                            color: "white",
                                          }
                                        : {}
                                    }
                                  >
                                    {item.txt_caption}
                                  </Typography>
                                  <Typography
                                    level="body-xs"
                                    sx={
                                      index === tabIndex
                                        ? {
                                            color: "white",
                                          }
                                        : {}
                                    }
                                  >
                                    {" "}
                                    {item?.ddl_gender_codes}
                                  </Typography>
                                  <Typography
                                    level="body-xs"
                                    sx={
                                      index === tabIndex
                                        ? {
                                            color: "white",
                                          }
                                        : {}
                                    }
                                  >
                                    {item?.txt_age_from}{" "}
                                    {item?.ddl_age_from_stream}
                                    {" " + " "}
                                    {item?.txt_age_to} {item.ddl_age_to_stream}
                                  </Typography>
                                </Box>
                              </Tab>
                            );
                          })}

                        {props.showTestType.testTypeSeg === "USG" &&
                          storeUSG?.map((item, index) => {
                            return (
                              <Tab
                                disableIndicator
                                variant="soft"
                                key={index}
                                indicatorInset
                                sx={{
                                  flex: "none",
                                  scrollSnapAlign: "start",
                                  flexGrow: 1,
                                }}
                              >
                                <Box>
                                  <Typography
                                    level="body-sm"
                                    sx={
                                      index === tabIndex
                                        ? {
                                            color: "white",
                                          }
                                        : {}
                                    }
                                  >
                                    {item.txt_caption}
                                  </Typography>
                                  <Typography
                                    level="body-xs"
                                    sx={
                                      index === tabIndex
                                        ? {
                                            color: "white",
                                          }
                                        : {}
                                    }
                                  >
                                    {" "}
                                    {item?.ddl_gender_codes}
                                  </Typography>
                                  <Typography
                                    level="body-xs"
                                    sx={
                                      index === tabIndex
                                        ? {
                                            color: "white",
                                          }
                                        : {}
                                    }
                                  >
                                    {item?.txt_age_from}{" "}
                                    {item?.ddl_age_from_stream}
                                    {" - "}
                                    {item?.txt_age_to} {item.ddl_age_to_stream}
                                  </Typography>
                                </Box>
                              </Tab>
                            );
                          })}

                        {props.showTestType.testTypeSeg === "CT_SCAN" &&
                          storeCtScan?.map((item, index) => {
                            return (
                              <Tab
                                disableIndicator
                                variant="soft"
                                key={index}
                                indicatorInset
                                sx={{
                                  flex: "none",
                                  scrollSnapAlign: "start",
                                  flexGrow: 1,
                                }}
                              >
                                <Box>
                                  <Typography
                                    level="body-sm"
                                    sx={
                                      index === tabIndex
                                        ? {
                                            color: "white",
                                          }
                                        : {}
                                    }
                                  >
                                    {item.txt_caption}
                                  </Typography>
                                  <Typography
                                    level="body-xs"
                                    sx={
                                      index === tabIndex
                                        ? {
                                            color: "white",
                                          }
                                        : {}
                                    }
                                  >
                                    {" "}
                                    {item?.ddl_gender_codes}
                                  </Typography>
                                  <Typography
                                    level="body-xs"
                                    sx={
                                      index === tabIndex
                                        ? {
                                            color: "white",
                                          }
                                        : {}
                                    }
                                  >
                                    {item?.txt_age_from}{" "}
                                    {item?.ddl_age_from_stream}
                                    {" - "}
                                    {item?.txt_age_to} {item.ddl_age_to_stream}
                                  </Typography>
                                </Box>
                              </Tab>
                            );
                          })}
                        {props.showTestType.testTypeSeg === "TEXT" &&
                          storeText?.map((item, index) => {
                            return (
                              <Tab
                                disableIndicator
                                variant="soft"
                                key={index}
                                indicatorInset
                                sx={{
                                  flex: "none",
                                  scrollSnapAlign: "start",
                                  flexGrow: 1,
                                }}
                              >
                                <Box>
                                  <Typography
                                    level="body-sm"
                                    sx={
                                      index === tabIndex
                                        ? {
                                            color: "white",
                                          }
                                        : {}
                                    }
                                  >
                                    {item.txt_caption}
                                  </Typography>
                                  <Typography
                                    level="body-xs"
                                    sx={
                                      index === tabIndex
                                        ? {
                                            color: "white",
                                          }
                                        : {}
                                    }
                                  >
                                    {" "}
                                    {item?.ddl_gender_codes}
                                  </Typography>
                                  <Typography
                                    level="body-xs"
                                    sx={
                                      index === tabIndex
                                        ? {
                                            color: "white",
                                          }
                                        : {}
                                    }
                                  >
                                    {item?.txt_age_from}{" "}
                                    {item?.ddl_age_from_stream}
                                    {" - "}
                                    {item?.txt_age_to} {item.ddl_age_to_stream}
                                  </Typography>
                                </Box>
                              </Tab>
                            );
                          })}
                      </TabList>
                      <TabPanel value={tabIndex} about=" Tab Panel">
                        {props.showTestType.testTypeSeg === "NUMERIC" && (
                          <Grid container sx={containerSpacing1CSS}>
                            <Grid xs={12} sm={12} md={12}>
                              <Dms_numeric_details_segment
                                numericSubmit={numericSubmit}
                                getData={getData}
                                ref={numericDataRef}
                                tabIndex={tabIndex}
                                commonData={commonData[tabIndex as number]}
                                numCopyData={numCopyData}
                                instructionRef={instructionRef}
                              ></Dms_numeric_details_segment>
                            </Grid>
                            <Grid xs={12} sm={12} md={12}>
                              <Dms_component_master_special_instruction_segment
                                // numeric={mSpecialInstruction}

                                tabIndex={tabIndex}
                                testType={props.showTestType.testTypeSeg}
                                ref={instructionRef}
                                showNormal={showNormal}
                                showAbnormal={showAbnormal}
                              ></Dms_component_master_special_instruction_segment>
                            </Grid>
                          </Grid>
                        )}
                        {props.showTestType.testTypeSeg === "GROUP_TYPE" && (
                          <Grid xs={12} sm={12}>
                            <Dms_components_master_group_type_segment
                              test_component_id={props?.test_component_id}
                              specialInstruction={instructionRef}
                              ref={groupTypeListDataRef}
                              tabIndex={tabIndex}
                              handleOnTab={handleOnTab}
                            />
                          </Grid>
                        )}
                        {props.showTestType.testTypeSeg === "NUMERIC_TEXT" && (
                          <Grid xs={12} sm={12} md={12}>
                            <Dms_numeric_text_sgm
                              tabIndex={tabIndex}
                              // commonData={commonData[tabIndex as number]}
                              ref={numericTextData}
                              test_component_id={Number(
                                props?.test_component_id
                              )}
                              specialInstruction={instructionRef}
                            />
                          </Grid>
                        )}
                        {props.showTestType.testTypeSeg ===
                          "MULTIPLE_GROUP_TYPE" && (
                          <Grid xs={12} sm={12}>
                            <Dms_componet_master_group_list_type_segment
                              test_component_id={props?.test_component_id}
                              specialInstruction={instructionRef}
                              ref={groupTypeListDataRef}
                              tabIndex={tabIndex}
                              handleOnTab={handleOnTab}
                            />
                          </Grid>
                        )}
                        {props.showTestType.testTypeSeg === "NUMERIC_CLUB" && (
                          <Grid xs={12} sm={12} md={12}>
                            <Dms_component_master_numeric_club_segment
                              ref={clubRef}
                              tabIndex={tabIndex}
                              specialInstructionRef={instructionRef}
                              numeric_club={
                                numeric_club as React.MutableRefObject<
                                  INumericClubDefaultRef | undefined
                                >
                              }
                              test_component_id={
                                props?.test_component_id ?? test_component_id
                              }
                            />
                          </Grid>
                        )}
                        {props.showTestType.testTypeSeg === "NUMERIC_GROUP" && (
                          <Grid xs={12} sm={12} md={12}>
                            <Dms_component_master_numeric_group_segment
                              ref={groupRef}
                              isLoading={props?.loadingNG}
                              tabIndex={tabIndex}
                              formula={props?.formula}
                              specialInstructionRef={instructionRef}
                              numeric_group={
                                numeric_group as React.MutableRefObject<
                                  INumericGroupDefaultRef
                                >
                              }
                              test_component_id={
                                props?.test_component_id ?? test_component_id
                              }
                            />
                          </Grid>
                        )}
                        {props.showTestType.testTypeSeg === "ECHO" && (
                          <Grid container sx={containerSpacing1CSS}>
                            <Grid xs={12} sm={12}>
                              <Dms_component_master_echo_test_type_seg
                                tabIndex={tabIndex}
                                ref={echoTypeRef}
                              />
                            </Grid>
                            <Grid xs={12} sm={12} md={12}>
                              <Dms_component_master_special_instruction_segment
                                ref={instructionRef}
                                tabIndex={tabIndex}
                                testType={props.showTestType.testTypeSeg}
                                showNormal={true}
                                showAbnormal={false}
                              ></Dms_component_master_special_instruction_segment>
                            </Grid>
                          </Grid>
                        )}
                        {props.showTestType?.testTypeSeg === "TABULAR" && (
                          <Grid container sx={containerSpacing1CSS}>
                            <Grid xs={12} sm={12}>
                              <Dms_component_tabular_test_type_seg
                                tabIndex={tabIndex}
                                test_component_id={props?.test_component_id}
                                ref={tabularRef}
                                fontList={props?.fontList}
                              />
                            </Grid>
                            <Grid xs={12} sm={12} md={12}>
                              <Dms_component_master_special_instruction_segment
                                ref={instructionRef}
                                tabIndex={tabIndex}
                                testType={props.showTestType.testTypeSeg}
                                showNormal={true}
                                showAbnormal={false}
                              ></Dms_component_master_special_instruction_segment>
                            </Grid>
                          </Grid>
                        )}
                        {props.showTestType.testTypeSeg === "MAMMOGRAM" && (
                          <Grid container sx={containerSpacing1CSS}>
                            <Grid xs={12} sm={12} md={12}>
                              <Dms_mammogram_test_detail_sgm
                                ref={memmogramRef}
                                tabIndex={tabIndex}
                              ></Dms_mammogram_test_detail_sgm>
                            </Grid>
                            <Grid xs={12} sm={12} md={12}>
                              <Dms_component_master_special_instruction_segment
                                ref={instructionRef}
                                tabIndex={tabIndex}
                                testType={props.showTestType.testTypeSeg}
                                showNormal={true}
                                showAbnormal={false}
                              ></Dms_component_master_special_instruction_segment>
                            </Grid>
                          </Grid>
                        )}

                        {props.showTestType.testTypeSeg === "USG" && (
                          <Grid xs={12} sm={12} md={12}>
                            <Dms_component_master_usg_segment
                              //  getData={getData}
                              tabIndex={Number(tabIndex)}
                              // handleTabChange={handleTabChange}
                              commonData={commonData[tabIndex as number]}
                              ref={usgRef}
                              specialInstruction={instructionRef}
                            />
                          </Grid>
                        )}
                        {props.showTestType.testTypeSeg === "CT_SCAN" && (
                          <Grid xs={12} sm={12} md={12}>
                            <Dms_component_master_ct_scan_segment
                              tabIndex={tabIndex}
                              handleTabChange={handleTabChange}
                              commonData={commonData[tabIndex as number]}
                              specialInstruction={instructionRef}
                              ref={ctScanRef}
                            />
                          </Grid>
                        )}
                        {props.showTestType.testTypeSeg === "TEXT" && (
                          <Grid xs={12} sm={12} md={12}>
                            <Dms_component_master_text_segment
                              // getData={getData}
                              tabIndex={tabIndex}
                              handleTabChange={handleTabChange}
                              commonData={commonData[tabIndex as number]}
                              ref={textRef}
                              specialInstruction={instructionRef}
                            />
                          </Grid>
                        )}
                        {props.showTestType.testTypeSeg === "X_RAY" && (
                          <Grid xs={12} sm={12} md={12}>
                            <Dms_xray_component_master_seg
                              getData={getData}
                              tabIndex={tabIndex}
                              handleTabChange={handleTabChange}
                              commonData={commonData[tabIndex as number]}
                              ref={xrayRef}
                              specialInstruction={instructionRef}
                              testType={props?.showTestType?.testTypeSeg}
                            />
                          </Grid>
                        )}
                        {props.showTestType.testTypeSeg === "CULTURE_TEST" && (
                          <Grid xs={12} sm={12} md={12}>
                            <Dms_culture_test_component_master_seg
                              // getData={getData}
                              tabIndex={tabIndex}
                              handleTabChange={handleTabChange}
                              commonData={commonData[tabIndex as number]}
                              ref={cultureRef}
                              test_component_id={props?.test_component_id}
                            />
                          </Grid>
                        )}
                        {props.showTestType.testTypeSeg === "MRI" && (
                          <Grid xs={12} sm={12} md={12}>
                            <Dms_component_master_mri_segment
                              getData={getData}
                              tabIndex={tabIndex}
                              handleTabChange={handleTabChange}
                              commonData={commonData[tabIndex as number]}
                              ref={mriRef}
                              specialInstruction={instructionRef}
                              testType={props?.showTestType?.testTypeSeg}
                            />
                          </Grid>
                        )}
                      </TabPanel>
                    </Tabs>
                    {isTabOverflow && (
                      <IconButton
                        size="sm"
                        sx={{
                          right: "0",
                          ...tabViewNav,
                        }}
                        onClick={() => {
                          if (Refs.current) {
                            Refs.current.scrollLeft += 500;
                          }
                        }}
                      >
                        <ChevronRightIcon fontSize="small"></ChevronRightIcon>
                      </IconButton>
                    )}
                  </Stack>
                </Grid>
              )}

              {/* SAKSHI=================================================== */}

              {/* ============================================================================ */}
            </Grid>
            {open && ageGenColumns?.tab_visibility && (
              <Modal
                open={open}
                onClose={() => setOpen(false)}
                disableRestoreFocus
              >
                <ModalDialog sx={{ width: "30%", overflow: "auto" }}>
                  <DialogTitle sx={{ color: "#20a6bb", fontSize: "1rem" }}>
                    {ageGenColumns?.tab_display_name_1}
                  </DialogTitle>
                  <Divider />
                  <Grid container sx={containerSpacing2CSS}>
                    <Grid
                      container
                      sx={{
                        ...containerSpacing2CSS,
                      }}
                    >
                      {ageGenColumns?.columns?.txt_caption
                        ?.column_visibility && (
                        <Grid
                          xs={12}
                          sm={12}
                          sx={{
                            order:
                              ageGenColumns?.columns?.txt_caption
                                ?.column_sequence_no + 1,
                          }}
                        >
                          <InputRF
                            autoFocus
                            autoComplete="off"
                            name="txt_caption"
                            label={
                              ageGenColumns?.columns?.txt_caption
                                ?.column_display_name_1
                            }
                            placeholder={
                              ageGenColumns?.columns?.txt_caption
                                ?.column_place_holder ?? ""
                            }
                            title={
                              ageGenColumns?.columns?.txt_caption
                                ?.column_tool_tip ?? ""
                            }
                            isRequired={
                              ageGenColumns?.columns?.txt_caption
                                ?.column_not_null
                            }
                            rules={fieldValidations("CAPTION")}
                          ></InputRF>
                        </Grid>
                      )}
                      {ageGenColumns?.columns?.ddl_gender
                        ?.column_visibility && (
                        <Grid
                          xs={12}
                          sm={12}
                          sx={{
                            order:
                              ageGenColumns?.columns?.ddl_gender
                                ?.column_sequence_no + 1,
                          }}
                        >
                          <SelectRF
                            name="ddl_gender"
                            label={
                              ageGenColumns?.columns?.ddl_gender
                                ?.column_display_name_1
                            }
                            placeholder={
                              ageGenColumns?.columns?.ddl_gender
                                ?.column_place_holder ?? ""
                            }
                            title={
                              ageGenColumns?.columns?.ddl_gender
                                ?.column_tool_tip ?? ""
                            }
                            isRequired={
                              ageGenColumns?.columns?.ddl_gender
                                ?.column_not_null
                            }
                            rules={fieldValidations("GENDER")}
                            multiple
                          >
                            {!isGenderLoading && genderList?.data
                              ? genderList?.data.map(
                                  (data: {
                                    code: string[] | undefined;
                                    description: string[] | undefined;
                                    quick_code_value_id: number | null;
                                  }) => (
                                    <CheckOptionRF
                                      key={data.quick_code_value_id}
                                      value={data?.code}
                                      label={data?.description}
                                    ></CheckOptionRF>
                                  )
                                )
                              : null}
                          </SelectRF>
                        </Grid>
                      )}
                      {ageGenColumns?.columns?.txt_age_from
                        ?.column_visibility && (
                        <Grid
                          xs={12}
                          sm={12}
                          sx={{
                            order:
                              ageGenColumns?.columns?.txt_age_from
                                ?.column_sequence_no + 1,
                          }}
                        >
                          <InputRF
                            autoComplete="off"
                            name="txt_age_from"
                            label={
                              ageGenColumns?.columns?.txt_age_from
                                ?.column_display_name_1
                            }
                            placeholder={
                              ageGenColumns?.columns?.txt_age_from
                                ?.column_place_holder ?? ""
                            }
                            title={
                              ageGenColumns?.columns?.txt_age_from
                                ?.column_tool_tip ?? ""
                            }
                            rules={fieldValidations("AGE_FROM")}
                            isRequired={
                              ageGenColumns?.columns?.txt_age_from
                                ?.column_not_null
                            }
                            type="number"
                            endDecorator={
                              ageGenColumns?.columns?.ddl_age_from_stream
                                ?.column_visibility && (
                                <SelectRF
                                  name={"ddl_age_from_stream"}
                                  rules={fieldValidations("AGE_FROM_STREAM")}
                                  placeholder={
                                    ageGenColumns?.columns?.ddl_age_from_stream
                                      ?.column_place_holder ?? ""
                                  }
                                  isRequired={
                                    ageGenColumns?.columns?.ddl_age_from_stream
                                      ?.column_not_null
                                  }
                                  variant="outlined"
                                  alignSelf="center"
                                  title={
                                    ageGenColumns?.columns?.ddl_age_from_stream
                                      ?.column_tool_tip ?? ""
                                  }
                                >
                                  {ageList?.data?.map(
                                    (ageitem: {
                                      uom_id:
                                        | number
                                        | string
                                        | null
                                        | undefined;
                                      uom_display_name: string | undefined;
                                      uom_code: string;
                                    }) => (
                                      <Option
                                        key={ageitem.uom_id}
                                        value={ageitem.uom_code}
                                      >
                                        {ageitem.uom_display_name}
                                      </Option>
                                    )
                                  )}
                                </SelectRF>
                              )
                            }
                          ></InputRF>
                        </Grid>
                      )}
                      {ageGenColumns?.columns?.txt_age_to
                        ?.column_visibility && (
                        <Grid
                          xs={12}
                          sm={12}
                          sx={{
                            order:
                              ageGenColumns?.columns?.txt_age_to
                                ?.column_sequence_no + 1,
                          }}
                        >
                          <InputRF
                            autoComplete="off"
                            name="txt_age_to"
                            label={
                              ageGenColumns?.columns?.txt_age_to
                                ?.column_display_name_1
                            }
                            rules={fieldValidations("AGE_TO")}
                            isRequired={
                              ageGenColumns?.columns?.txt_age_to
                                ?.column_not_null
                            }
                            placeholder={
                              ageGenColumns?.columns?.txt_age_to
                                ?.column_place_holder ?? ""
                            }
                            title={
                              ageGenColumns?.columns?.txt_age_to
                                ?.column_tool_tip ?? ""
                            }
                            type="number"
                            endDecorator={
                              ageGenColumns?.columns?.ddl_age_to_stream
                                ?.column_visibility && (
                                <SelectRF
                                  name={"ddl_age_to_stream"}
                                  variant="outlined"
                                  placeholder={
                                    ageGenColumns?.columns?.ddl_age_to_stream
                                      ?.column_place_holder ?? ""
                                  }
                                  alignSelf="center"
                                  title={
                                    ageGenColumns?.columns?.ddl_age_to_stream
                                      ?.column_tool_tip ?? ""
                                  }
                                  rules={fieldValidations("AGE_TO_STREAM")}
                                  isRequired={
                                    ageGenColumns?.columns?.ddl_age_to_stream
                                      ?.column_not_null
                                  }
                                >
                                  {ageList?.data?.map(
                                    (ageitem: {
                                      uom_id:
                                        | number
                                        | string
                                        | null
                                        | undefined;
                                      uom_display_name: string | undefined;
                                      uom_code: string;
                                    }) => (
                                      <Option
                                        key={ageitem.uom_id}
                                        value={ageitem.uom_code}
                                      >
                                        {ageitem.uom_display_name}
                                      </Option>
                                    )
                                  )}
                                </SelectRF>
                              )
                            }
                          ></InputRF>
                        </Grid>
                      )}
                      {props.showTestType.testTypeSeg === "NUMERIC" &&
                        ageGenColumns?.columns?.txt_range
                          ?.column_visibility && (
                          <Grid
                            xs={12}
                            sm={12}
                            sx={{
                              order:
                                ageGenColumns?.columns?.txt_range
                                  ?.column_sequence_no + 1,
                            }}
                          >
                            <InputRF
                              autoComplete="off"
                              name="txt_range"
                              label={
                                ageGenColumns?.columns?.txt_range
                                  ?.column_display_name_1
                              }
                              rules={fieldValidations("RANGE")}
                              title={
                                ageGenColumns?.columns?.txt_range
                                  ?.column_tool_tip ?? ""
                              }
                              placeholder={
                                ageGenColumns?.columns?.txt_range
                                  ?.column_place_holder ?? ""
                              }
                              isRequired={
                                ageGenColumns?.columns?.txt_range
                                  ?.column_not_null
                              }
                            ></InputRF>
                          </Grid>
                        )}
                    </Grid>

                    <Grid
                      xs={12}
                      sx={{
                        display: "flex",
                        justifyContent: "center",
                        gap: 1,
                      }}
                    >
                      {ageGenColumns?.columns?.btn_dismiss
                        ?.column_visibility && (
                        <Button
                          onClick={() => {
                            reset(GenderDefaultValue), setOpen(false);
                          }}
                          color="danger"
                          variant="soft"
                          title={
                            ageGenColumns?.columns?.btn_dismiss
                              ?.column_tool_tip ?? ""
                          }
                        >
                          {
                            ageGenColumns?.columns?.btn_dismiss
                              ?.column_display_name_1
                          }
                        </Button>
                      )}
                      {ageGenColumns?.columns?.btn_submit
                        ?.column_visibility && (
                        <Button
                          onClick={() => GenderhandleSubmit()}
                          title={
                            ageGenColumns?.columns?.btn_submit
                              ?.column_tool_tip ?? ""
                          }
                        >
                          {
                            ageGenColumns?.columns?.btn_submit
                              ?.column_display_name_1
                          }
                        </Button>
                      )}
                    </Grid>
                  </Grid>
                </ModalDialog>
              </Modal>
            )}
          </LayoutSet2>
        </FormProvider>
      )}
      <Modal open={isCopyModelOpen} onClose={() => setCopyModelOpen(false)}>
        <ModalDialog size="md" layout="center" sx={{ padding: 0 }}>
          <Grid sm={12} xs={12} md={12}>
            <Dms_numeric_copied_list_popup_segment
              ref={numCopied}
              numericCopyDataCallback={numericCopyDataCallback}
              buttonClickCallback={buttonClickCallback}
            ></Dms_numeric_copied_list_popup_segment>
          </Grid>
        </ModalDialog>
      </Modal>
      <Modal
        disableRestoreFocus
        open={isPlayGroundModelOpen}
        // open={handleOnPlayground2}
        onClose={() => setPlayGroundModelOpen(false)}
      >
        {props.showTestType.testTypeSeg === "CULTURE_TEST" ? (
          <ModalOverflow>
            <ModalDialog
              aria-labelledby="modal-dialog-overflow"
              size="lg"
              layout={isSM ? "fullscreen" : "center"}
              sx={{ padding: 0, minWidth: { md: "75vw" } }}
              // sx={{ ...mobileModelCSS, padding: 0, margin: 0 }}
            >
              {/* <Grid sm={12} xs={12} md={12}> */}
              <Dms_test_type_common_playground_2_seg
                ref={cPlay2Ref}
                componentDetails={props?.componentDetails}
                header={props.showTestType.testTypeSeg}
                tabIndex={tabIndex}
                showPreviewCallback={showPreviewCallback}
                isPlayGroundModelOpen={isPlayGroundModelOpen}
                specialInstruction={specialIns}
              />
              {/* </Grid> */}
            </ModalDialog>
          </ModalOverflow>
        ) : (
          <ModalDialog
            aria-labelledby="modal-dialog-overflow"
            size="lg"
            layout={isSM ? "fullscreen" : "center"}
            sx={{ padding: 0, minWidth: { md: "75vw" } }}
            // sx={{ ...mobileModelCSS, padding: 0, margin: 0 }}
          >
            {/* <Grid sm={12} xs={12} md={12}> */}
            <Dms_test_type_common_playground_2_seg
              ref={cPlay2Ref}
              componentDetails={props?.componentDetails}
              header={props.showTestType.testTypeSeg}
              tabIndex={tabIndex}
              showPreviewCallback={showPreviewCallback}
              isPlayGroundModelOpen={isPlayGroundModelOpen}
              specialInstruction={specialIns}
            />
            {/* </Grid> */}
          </ModalDialog>
        )}
      </Modal>
    </React.Fragment>
  );
};

export default React.memo(Dms_component_test_type_details);
Dms_component_test_type_details.displayName = "Dms_component_test_type_details";
