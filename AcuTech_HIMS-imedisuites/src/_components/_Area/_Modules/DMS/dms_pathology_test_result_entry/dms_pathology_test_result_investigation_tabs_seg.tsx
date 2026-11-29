"use client";
import {
  Box,
  Button,
  ButtonGroup,
  Chip,
  Grid,
  IconButton,
  ChipPropsColorOverrides,
  ChipPropsSizeOverrides,
  ColorPaletteProp,
  ChipPropsVariantOverrides,
  ChipSlotsAndSlotProps,
  VariantProp,
  ListItemDecorator,
  Menu,
  MenuItem,
  Stack,
  TabList,
  Tabs,
  Tooltip,
  Sheet,
} from "@mui/joy";
import Tab, { tabClasses } from "@mui/joy/Tab";
import _ from "lodash";
import * as React from "react";
import Dms_pathology_test_result_type_numeric_seg from "./dms_pathology_test_result_type_numeric_seg";
import CheckboxRF from "@acutech_lib/CheckboxRF";
import SwitchRF from "@acutech_lib/SwitchRF";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import {
  buttonCodes,
  IAntibiotic,
  IBillingTest,
  ICultureBillingDetail,
  IFluidTest,
  IGroupBillingLine,
  IHeaderData,
  IInvetigationFilterTabDetails,
  IInvGroupTypeRef,
  IInvGrpTypeListRef,
  IInvNumClubRef,
  IInvNumericDataRef,
  IInvNumericGrpTypeRef,
  INumericTextBillingData,
  INumericTextDataRef,
  ISamplePathoDetails,
  ITabularDataDetails,
  ITextPathologyResult,
  TextPathologyTest,
} from "./Idms_pathology_test_result_entry_sec";
import PrintIcon from "@mui/icons-material/Print";
import { iconSize_15px } from "@acutech_appearance/iconSize";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import Dms_pathology_test_result_type_numeric_club_seg from "./dms_pathology_test_result_type_numeric_club_seg";
import Dms_pathology_test_result_type_numeric_group_seg from "./dms_pathology_test_result_type_numeric_group_seg";
import Dms_pathology_test_result_type_group_type_seg from "./dms_pathology_test_result_type_group_type_seg";
import { RestartAlt } from "@mui/icons-material";
import Dms_pathology_numreic_text_seg from "./dms_pathology_numreic_text_seg";
import Dms_pathology_group_type_list_seg from "./dms_pathology_group_type_list_seg";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import Dms_pathology_tabluar_seg, {
  ITabularTest,
} from "./dms_pathology_tabluar_seg";
import { SxProps } from "@mui/joy/styles/types";
import Dms_pathology_test_result_type_culture_common_seg from "./dms_pathology_test_result_type_culture_common_seg";
import { IField } from "./dms_pathology_tabular_table_content_seg";
import { ICulture } from "../dms_test_components_culture_form/dms_test_components_culture_preview_segment";
import LayoutSet2 from "../../../../_Layouts/LayoutSet2";
import { OverridableStringUnion } from "@mui/types";
import { FormProvider, useFieldArray, useForm } from "react-hook-form";
import InputRF from "@acutech_lib/InputRF";
import TextAreaRF from "@acutech_lib/TextAreaRF";
import CKEditorClientRF from "@acutech_lib/CKEditorClientRF";
import {
  GetPathologySetupEP,
  GetPathologyTestResultEP,
} from "@acutech_WEP_FORMS/DMS/dms_patient_test_resultWEB/dms_patient_test_resultWEB";
import { useQuery } from "@tanstack/react-query";
import { GetDoctorsAgainstSpecializationEP } from "@acutech_WEP_GLOBAL/FDS/fds_doctors_specializationsWEB/fds_doctors_specializationsWEB";
import Dms_pathology_text_seg from "./dms_pathology_text_seg";
import Dms_pathology_fluid_seg from "./dms_pathology_fluid_seg";
import { format } from "date-fns";
import { IPatientAdmissionBillingDetails } from "@acutech_WEP_GLOBAL/FDS/fds_patient_detailsWEB/Ifds_patient_detailsWEB";
import { IPatientRegDetailsTem1 } from "@acutech_modules/FDS/fds_templates/Ifds_patient_registration_details_segment";
import { usePathologySection } from "./dms_pathology_store_seg";
import Loader1 from "../../../../_Layouts/Loader1";
import { toast } from "react-toastify";
interface IActionRef {
  current: (() => void) | null;
}

export type IInvTabularDataRef = {
  getData(): {
    tabular_data: ITabularTest[];
    tabular_line: IField[];
  };
};
export interface InvCultureDataRef {
  getData(): { culture_lines: ICulture; antibiotic_data: IAntibiotic };
}
export interface ITextRef {
  getData(): {
    params: TextPathologyTest[];
    upLoadId: {
      upload_document_id: number;
    }[];
  };
}
export interface IFluidRef {
  getData(): IFluidTest[];
}
interface IProps {
  header_ref_no: string;
  GroupByData: string;
  cateFiltData: string;
  FiltKeyData: string;
  tab_investigation_filter_tabs?: IInvetigationFilterTabDetails;
  SamplePathoData: IHeaderData[];
  pathologist1Watch: string;
  billingNo: {
    billing_num: string | number | null;
    bill_type: string | null;
    billing_header_no: string | number | null;
    billing_date: string | null;
    patient_test_result_id: string | number | null;
  };
  saveIds: {
    action: string;
    billing_line_id: number;
    display: string;
    patient_test_result_id: number;
    test_type: string;
  }[];
  edit: boolean;
  LoadingAp: (isLoading: boolean) => void;
  patientDetail?:
    | (IPatientAdmissionBillingDetails & IPatientRegDetailsTem1)
    | null;
  saveTab: string;
  handleTabChange: (value: string) => void;
}
let count = 0;
interface IData {
  chk_check_all_hold: boolean;
  chk_check_all_disapproved: boolean;
  chk_check_all_approved: boolean;
  chk_check_all_pending: boolean;
}
const Dms_pathology_test_result_investigation_tabs_seg = ({
  ref,
  ...props
}: IProps & {
  ref: React.RefObject<unknown>;
}) => {
  const initValues: IData = {
    chk_check_all_hold: false,
    chk_check_all_disapproved: false,
    chk_check_all_approved: false,
    chk_check_all_pending: false,
  };
  const formMethods = useForm<IData>({
    mode: "onBlur",
    defaultValues: initValues,
  });

  const {
    getValues,
    reset,
    resetField,
    handleSubmit,
    watch,
    setValue,
    control,
    register,
    formState: { isValid: fromIsValid },
  } = formMethods;
  console.time("FilterNumericSampleData");
  const PathologySectionStore = usePathologySection();

  const [Buttonopen, setButtonOpen] = React.useState(false);
  const [selectedIndex, setSelectedIndex] = React.useState(0);
  const actionRef = React.useRef<IActionRef["current"]>(null);
  const anchorRef = React.useRef<HTMLDivElement>(null);
  const tabListRef = React.useRef<HTMLDivElement>(null);
  const InvTabularDataRef = React.useRef<IInvTabularDataRef>(null);
  const InvNumericDataRef = React.useRef<IInvNumericDataRef>(null);
  const InvGroupTypeRef = React.useRef<IInvGroupTypeRef>(null);
  const InvNumericGrpTypeRef = React.useRef<IInvNumericGrpTypeRef>(null);
  const InvGrouptypeListRef = React.useRef<IInvGrpTypeListRef>(null);
  const InvNumericClubRef = React.useRef<IInvNumClubRef>(null);
  const InvNumericTextRef = React.useRef<INumericTextDataRef>(null);
  const InvCultureDataRef = React.useRef<InvCultureDataRef>(null);
  const textRef = React.useRef<ITextRef>(null);
  const fluidRef = React.useRef<IFluidRef>(null);

  React.useImperativeHandle(
    ref,
    () => ({
      getData: async () => {
        const tabularJsonData = await InvTabularDataRef.current?.getData();
        const numericJsonData = await InvNumericDataRef.current?.getData();
        const groupTypeJson = await InvGroupTypeRef.current?.getData();
        const numericGroupType = await InvNumericGrpTypeRef.current?.getData();
        const groupTypeList = await InvGrouptypeListRef.current?.getData();
        const numericClub = await InvNumericClubRef.current?.getData();
        const numericText = await InvNumericTextRef.current?.getData();
        const cultureData = await InvCultureDataRef.current?.getData();
        const textData = await textRef.current?.getData();
        const fluidData = await fluidRef.current?.getData();
        return {
          tabularJsonData,
          numericJsonData,
          groupTypeJson,
          numericGroupType,
          groupTypeList,
          numericClub,
          numericText,
          cultureData,
          textData,
          fluidData,
        };
      },
    }),
    [],
  );
  const check = async () => {
    const numericText = await InvNumericTextRef.current?.getData();
    console.log("numericText", numericText);
  };

  interface IOptions {
    icon: React.ReactNode;
    action: null;
    label: string;
    code: buttonCodes;
    tooltip: string;
  }
  const options: IOptions[] = [
    {
      icon: <PrintIcon></PrintIcon>,
      action: null,
      label: "Print",
      code: "Print",
      tooltip: "Print",
    },
  ];
  const handleMenuItemClick = (
    event: React.MouseEvent<HTMLDivElement, MouseEvent>,
    index: number,
  ) => {
    setSelectedIndex(index);
    setButtonOpen(false);
  };

  const handleOnClick = () => {
    console.log(`Button clicked with ${options[selectedIndex].label}`);
  };
  const [resTabValue, setResTabValue] = React.useState("");
  const billingLineType = React.useMemo(() => {
    const result = props?.SamplePathoData?.filter(
      (x) => x?.save_status_value !== "SAVED",
    )
      ?.map(
        ({ billing_line_id, patho_test_type }) =>
          `${billing_line_id}$${patho_test_type}`,
      )
      ?.join(",");

    return result;
  }, [props?.SamplePathoData]);

  const billingLineTypeResult = React.useMemo(() => {
    const result = props?.SamplePathoData?.filter?.(
      (x) => x?.save_status_value === "SAVED",
    )
      ?.map(
        ({ billing_line_id, patho_test_type }) =>
          `${billing_line_id}$0$${patho_test_type}`,
      )
      ?.join(",");

    return result;
  }, [props?.SamplePathoData]);

  // const billingLineTypeSaveResult = React.useMemo(() => {
  //   const results = props?.saveIds
  //     ?.map(
  //       ({ billing_line_id, test_type }) => `${billing_line_id}$0$${test_type}`,
  //     )
  //     ?.join(",");
  //   return results;
  // }, [props?.saveIds]);
  const {
    isLoading: ispathoDetailsLoading,
    error: pathoDetailserror,
    data: pathoDetails,
    isFetching: ispathoDetailsFetching,
    isError: ispathoDetailsError,
    refetch: pathoDetailsref,
  } = useQuery({
    queryKey: [
      "pathology_test_result_entry_Sample_setup_Details",
      billingLineType,
      props?.patientDetail?.age,
      props?.patientDetail?.gender,
    ],

    refetchOnWindowFocus: false,
    queryFn: async () => {
      return await GetPathologySetupEP(
        "",
        billingLineType ?? "",
        props?.patientDetail?.age?.split(" ")[0]
          ? parseInt(props?.patientDetail?.age.split(" ")[0])
          : 0,
        props?.patientDetail?.gender ?? "",
        "",
        "",
        true,
        props?.patientDetail?.age?.split(" ")[0].slice(-1) === "y"
          ? '{"age_stream":"Year(s)"}'
          : props?.patientDetail?.age?.split(" ")[0].slice(-1) === "m"
            ? '{"age_stream":"Month(s)"}'
            : props?.patientDetail?.age?.split(" ")[0].slice(-1) === "d"
              ? '{"age_stream":"Day(s)"}'
              : "",
      );
    },
  });

  console.log(
    "billingLineTypeSaveResult---",

    billingLineTypeResult,
  );
  const {
    isLoading: ispathoResultDetailsLoading,
    error: pathoResultDetailserror,
    data: pathoResultDetails,
    isFetching: ispathoResultDetailsFetching,
    isError: ispathoResultDetailsError,
    refetch: pathoResultDetailsref,
  } = useQuery({
    queryKey: [
      "pathology_Results_Details",
      props?.billingNo?.patient_test_result_id,
      props?.patientDetail?.gender,
      props?.patientDetail?.age,
      billingLineTypeResult,
    ],
    enabled: Number(props?.billingNo?.patient_test_result_id) > 0,
    refetchOnWindowFocus: false,
    queryFn: async () => {
      return await GetPathologyTestResultEP(
        "",
        Number(props?.billingNo?.patient_test_result_id),

        billingLineTypeResult ?? "",
        props?.patientDetail?.age.split(" ")[0]
          ? parseInt(props?.patientDetail?.age.split(" ")[0])
          : 0,
        props?.patientDetail?.gender ?? "",
        props?.patientDetail?.age.split(" ")[0].slice(-1) === "y"
          ? "Year(s)"
          : props?.patientDetail?.age.split(" ")[0].slice(-1) === "m"
            ? "Month(s)"
            : props?.patientDetail?.age.split(" ")[0].slice(-1) === "d"
              ? "Day(s)"
              : "",
        "2025-08-23",
        true,
        "",
      );
    },
  });

  React.useEffect(() => {
    if (ispathoDetailsLoading) {
      PathologySectionStore?.setLoader_loading({
        loading: ispathoDetailsLoading,
      });
    }
  }, [ispathoDetailsLoading, PathologySectionStore]);

  console.log(
    "ispathoResultDetailsLoading---",
    ispathoResultDetailsFetching,
    ispathoResultDetailsLoading,
    pathoResultDetails,
    ispathoResultDetailsError,
  );
  // console.log("ispathoResultDetailsLoading", ispathoResultDetailsLoading);
  const {
    isLoading: isDoctorsLoading,
    error: Doctorserror,
    data: doctorsData,
    isFetching: isDoctorsFetching,
    isError: isDoctorsError,
    refetch: Doctorsref,
  } = useQuery({
    queryKey: ["doctorsAganistPathology"],

    refetchOnWindowFocus: false,
    queryFn: async () => {
      const filData = { specialization_code: "PATHO" };
      return await GetDoctorsAgainstSpecializationEP(
        "DOC",
        0,
        JSON.stringify(filData),
      );
    },
  });

  const SamplePathoData = React.useMemo(
    () =>
      pathoDetails?.data && props?.SamplePathoData
        ? props?.SamplePathoData?.filter(
            (x) => x?.save_status_value !== "SAVED",
          )?.map((itemA) => {
            const match = pathoDetails?.data?.find(
              (itemB: { billing_line_id: number }) =>
                itemB?.billing_line_id === itemA?.billing_line_id,
            );
            return { ...itemA, ...match };
          })
        : [],
    [props?.SamplePathoData, pathoDetails, pathoResultDetails],
  );

  React.useEffect(() => {
    if (
      props?.GroupByData == "APPROVAL_STATUS" &&
      props?.SamplePathoData?.filter(
        (x) => x?.pending_status?.toUpperCase() === "PENDING",
      )?.length > 0 &&
      props?.saveTab === ""
    ) {
      setResTabValue("PENDING");
    } else if (
      props?.GroupByData == "APPROVAL_STATUS" &&
      props?.SamplePathoData?.filter(
        (x) => x?.pending_status?.toUpperCase() === "APPROVED",
      )?.length > 0 &&
      props?.saveTab === ""
    ) {
      setResTabValue("APPROVED");
    } else if (
      props?.GroupByData == "APPROVAL_STATUS" &&
      props?.SamplePathoData?.filter(
        (x) => x?.pending_status?.toUpperCase() === "DIS_APPROVED",
      )?.length > 0 &&
      props?.saveTab === ""
    ) {
      setResTabValue("DIS_APPROVED");
    } else if (
      props?.GroupByData == "APPROVAL_STATUS" &&
      props?.SamplePathoData?.filter(
        (x) => x?.pending_status?.toUpperCase() === "HOLD",
      )?.length > 0 &&
      props?.saveTab === ""
    ) {
      setResTabValue("HOLD");
    }
  }, [props?.SamplePathoData, props?.GroupByData, props?.saveTab]);

  console.log("doctorsData--", doctorsData);

  const apiPathoData = React.useMemo(() => {
    debugger;
    let aData = [];
    if (
      props?.SamplePathoData &&
      pathoResultDetails?.data &&
      pathoResultDetails?.data?.length > 0
    ) {
      aData = props?.SamplePathoData?.filter(
        (x) => x?.save_status_value === "SAVED",
      )?.map((itemA) => {
        const match = pathoResultDetails?.data?.find(
          (itemB: { billing_line_id: number; save_status_value: string }) =>
            itemB?.billing_line_id === itemA?.billing_line_id,
        );
        return { ...itemA, ...match };
      });
    }
    return aData;
  }, [props?.SamplePathoData, pathoResultDetails?.data]);

  const checkPending = watch("chk_check_all_pending");
  const checkApproved = watch("chk_check_all_approved");
  const checkDisapproved = watch("chk_check_all_disapproved");
  const checkHold = watch("chk_check_all_hold");
  const chkCheckboxValue = React.useMemo(() => {
    switch (resTabValue) {
      case "PENDING":
        return Boolean(checkPending);

      case "APPROVED":
        return Boolean(checkApproved);

      case "DIS_APPROVED":
        return Boolean(checkDisapproved);

      case "HOLD":
        return Boolean(checkHold);

      default:
        return false;
    }
  }, [resTabValue, checkPending, checkApproved, checkDisapproved, checkHold]);
  const NumericApiData: IBillingTest[] = React.useMemo(() => {
    const aData = apiPathoData?.filter((x) =>
      props?.GroupByData === "APPROVAL_STATUS"
        ? props.cateFiltData === "All Category" && props.FiltKeyData !== ""
          ? x.patho_test_type?.toUpperCase() == "NUMERIC" &&
            x.pending_status?.toUpperCase() === resTabValue &&
            x.item_name
              ?.toUpperCase()
              .includes(props.FiltKeyData?.toUpperCase())
          : props.cateFiltData === "All Category" && props.FiltKeyData === ""
            ? x.patho_test_type?.toUpperCase() == "NUMERIC" &&
              x.pending_status?.toUpperCase() === resTabValue
            : props?.cateFiltData !== "All Category" && props.FiltKeyData !== ""
              ? x.patho_test_type?.toUpperCase() == "NUMERIC" &&
                x.test_category_name.toString() === props?.cateFiltData &&
                x.pending_status?.toUpperCase() === resTabValue &&
                x.item_name
                  ?.toUpperCase()
                  .includes(props.FiltKeyData?.toUpperCase())
              : x.patho_test_type?.toUpperCase() == "NUMERIC" &&
                x.test_category_name.toString() === props?.cateFiltData &&
                x.pending_status?.toUpperCase() === resTabValue
        : props?.GroupByData === "Category"
          ? props.cateFiltData === "All Category" && props.FiltKeyData !== ""
            ? x.patho_test_type?.toUpperCase() == "NUMERIC" &&
              x?.test_category_name === resTabValue &&
              x?.item_name
                ?.toUpperCase()
                ?.includes(props.FiltKeyData?.toUpperCase())
            : props.cateFiltData === "All Category" && props.FiltKeyData === ""
              ? x.patho_test_type?.toUpperCase() == "NUMERIC" &&
                x?.test_category_name === resTabValue
              : props?.cateFiltData !== "All Category" &&
                  props.FiltKeyData !== ""
                ? x.patho_test_type?.toUpperCase() == "NUMERIC" &&
                  x.test_category_name.toString() === props?.cateFiltData &&
                  x.test_category_name === resTabValue &&
                  x.item_name
                    ?.toUpperCase()
                    .includes(props?.FiltKeyData?.toUpperCase())
                : x.patho_test_type?.toUpperCase() == "NUMERIC" &&
                  x.test_category_name.toString() === props?.cateFiltData &&
                  x.test_category_name === resTabValue
          : x.patho_test_type?.toUpperCase() == "NUMERIC",
    );

    const cData =
      pathoResultDetails?.data?.filter(
        (x: { patho_test_type: string }) =>
          x.patho_test_type?.toUpperCase() == "NUMERIC",
      )?.length > 0
        ? aData
            ?.filter((x) => x?.save_status_value === "SAVED")
            ?.map((data: IBillingTest) => {
              return {
                conclusion: data?.conclusion ?? "",
                billing_date: data?.billing_date
                  ? new Date(data?.billing_date)
                  : "",
                test_category_id: data?.test_category_id,
                save_status_value: data?.save_status_value,
                billing_line_id: data?.billing_line_id,
                billing_header_id: data?.billing_header_id,
                line_number: data?.line_number,
                item_name: data?.item_name,
                item_id: data?.item_id,
                service_department_id: data?.service_department_id,
                patho_test_type: data?.patho_test_type,
                save_status: data?.save_status,
                pending_status: data?.pending_status,
                sample_required: data?.sample_required,
                status: data?.status,
                house_type: data?.house_type,
                package_name: data?.package_name,
                remarks_label: data?.remarks_label,
                special_instruction_label_abnormal:
                  data?.special_instruction_label_abnormal,
                special_instruction_label_normal:
                  data?.special_instruction_label_normal,
                test_component_id: data?.test_component_id,
                note_type: data?.note_type,
                note_type_remarks: data?.note_type_remarks,
                special_instruction_normal: data?.special_instruction_normal,
                special_instruction_abnormal:
                  data?.special_instruction_abnormal,
                remarks: data?.remarks,
                sample_type: data?.sample_type,
                sample_collection_date: data?.sample_collection_date,
                sample_collected_by: data?.sample_collected_by,
                report_date: data?.report_date
                  ? new Date(data?.report_date)
                  : null,
                report_time: data?.report_time
                  ? new Date(`1900-01-01T${data.report_time}`)
                  : null,
                is_show_remarks: data?.is_show_remarks,
                is_special_instruction: data?.is_special_instruction,
                details: data?.details,
                chk_checkbox: chkCheckboxValue,
                ddl_pathologist: data?.ddl_pathologist,
              };
            })
        : [];
    return cData;
  }, [
    props?.SamplePathoData,
    chkCheckboxValue,
    pathoResultDetails?.data,
    apiPathoData,
    props?.FiltKeyData,
    props?.GroupByData,
    props?.cateFiltData,
    resTabValue,
  ]);
  const NumericClubApiData: IBillingTest[] = React.useMemo(() => {
    const aData = apiPathoData?.filter((x) =>
      props?.GroupByData === "APPROVAL_STATUS"
        ? props.cateFiltData === "All Category" && props.FiltKeyData !== ""
          ? x.patho_test_type?.toUpperCase() == "NUMERIC_CLUB" &&
            x.pending_status?.toUpperCase() === resTabValue &&
            x.item_name
              ?.toUpperCase()
              .includes(props.FiltKeyData?.toUpperCase())
          : props.cateFiltData === "All Category" && props.FiltKeyData === ""
            ? x.patho_test_type?.toUpperCase() == "NUMERIC_CLUB" &&
              x.pending_status?.toUpperCase() === resTabValue
            : props?.cateFiltData !== "All Category" && props.FiltKeyData !== ""
              ? x.patho_test_type?.toUpperCase() == "NUMERIC_CLUB" &&
                x.test_category_name.toString() === props?.cateFiltData &&
                x.pending_status?.toUpperCase() === resTabValue &&
                x.item_name
                  ?.toUpperCase()
                  .includes(props.FiltKeyData?.toUpperCase())
              : x.patho_test_type?.toUpperCase() == "NUMERIC_CLUB" &&
                x.test_category_name.toString() === props?.cateFiltData &&
                x.pending_status?.toUpperCase() === resTabValue
        : props?.GroupByData === "Category"
          ? props.cateFiltData === "All Category" && props.FiltKeyData !== ""
            ? x.patho_test_type?.toUpperCase() == "NUMERIC_CLUB" &&
              x?.test_category_name === resTabValue &&
              x.item_name
                ?.toUpperCase()
                .includes(props.FiltKeyData?.toUpperCase())
            : props.cateFiltData === "All Category" && props.FiltKeyData === ""
              ? x.patho_test_type?.toUpperCase() == "NUMERIC_CLUB" &&
                x?.test_category_name === resTabValue
              : props?.cateFiltData !== "All Category" &&
                  props.FiltKeyData !== ""
                ? x.patho_test_type?.toUpperCase() == "NUMERIC_CLUB" &&
                  x.test_category_name.toString() === props?.cateFiltData &&
                  x.test_category_name === resTabValue &&
                  x.item_name
                    ?.toUpperCase()
                    .includes(props.FiltKeyData?.toUpperCase())
                : x.patho_test_type?.toUpperCase() == "NUMERIC_CLUB" &&
                  x.test_category_name.toString() === props?.cateFiltData &&
                  x.test_category_name === resTabValue
          : x.patho_test_type?.toUpperCase() == "NUMERIC_CLUB",
    );
    const cData =
      pathoResultDetails?.data?.filter(
        (x: { patho_test_type: string }) =>
          x.patho_test_type?.toUpperCase() == "NUMERIC_CLUB",
      )?.length > 0
        ? aData?.map((data: IBillingTest) => {
            return {
              conclusion: data?.conclusion ?? "",
              billing_date: data?.billing_date
                ? new Date(data?.billing_date)
                : "",
              test_category_id: data?.test_category_id,
              save_status_value: data?.save_status_value,
              billing_line_id: data?.billing_line_id,
              billing_header_id: data?.billing_header_id,
              line_number: data?.line_number,
              item_name: data?.item_name,
              item_id: data?.item_id,
              service_department_id: data?.service_department_id,
              patho_test_type: data?.patho_test_type,
              save_status: data?.save_status,
              pending_status: data?.pending_status,
              sample_required: data?.sample_required,
              status: data?.status,
              house_type: data?.house_type,
              package_name: data?.package_name,

              remarks_label: data?.remarks_label,
              special_instruction_label_abnormal:
                data?.special_instruction_label_abnormal,
              special_instruction_label_normal:
                data?.special_instruction_label_normal,
              test_component_id: data?.test_component_id,
              note_type: data?.note_type,
              note_type_remarks: data?.note_type_remarks,
              special_instruction_normal: data?.special_instruction_normal,
              special_instruction_abnormal: data?.special_instruction_abnormal,
              remarks: data?.remarks,
              sample_type: data?.sample_type,
              sample_collection_date: data?.sample_collection_date,
              sample_collected_by: data?.sample_collected_by,
              report_date: data?.report_date
                ? new Date(data?.report_date)
                : null,
              report_time: data?.report_time
                ? new Date(`1900-01-01T${data.report_time}`)
                : null,

              is_show_remarks: data?.is_show_remarks,
              is_special_instruction: data?.is_special_instruction,
              details: data?.details,
              chk_checkbox: chkCheckboxValue,
              ddl_pathologist: data?.ddl_pathologist,
            };
          })
        : [];
    return cData;
  }, [
    pathoResultDetails?.data,
    chkCheckboxValue,
    apiPathoData,
    props?.FiltKeyData,
    props?.GroupByData,
    props?.cateFiltData,
    resTabValue,
  ]);
  const NumericGroupApiData: IBillingTest[] = React.useMemo(() => {
    const aData = apiPathoData?.filter((x) =>
      props?.GroupByData === "APPROVAL_STATUS"
        ? props.cateFiltData === "All Category" && props.FiltKeyData !== ""
          ? x.patho_test_type?.toUpperCase() == "NUMERIC_GROUP" &&
            x.pending_status?.toUpperCase() === resTabValue &&
            x.item_name
              ?.toUpperCase()
              .includes(props.FiltKeyData?.toUpperCase())
          : props.cateFiltData === "All Category" && props.FiltKeyData === ""
            ? x.patho_test_type?.toUpperCase() == "NUMERIC_GROUP" &&
              x.pending_status?.toUpperCase() === resTabValue
            : props?.cateFiltData !== "All Category" && props.FiltKeyData !== ""
              ? x.patho_test_type?.toUpperCase() == "NUMERIC_GROUP" &&
                x.test_category_name.toString() === props?.cateFiltData &&
                x.pending_status?.toUpperCase() === resTabValue &&
                x.item_name
                  ?.toUpperCase()
                  .includes(props.FiltKeyData?.toUpperCase())
              : x.patho_test_type?.toUpperCase() == "NUMERIC_GROUP" &&
                x.test_category_name.toString() === props?.cateFiltData &&
                x.pending_status?.toUpperCase() === resTabValue
        : props?.GroupByData === "Category"
          ? props.cateFiltData === "All Category" && props.FiltKeyData !== ""
            ? x.patho_test_type?.toUpperCase() == "NUMERIC_GROUP" &&
              x?.test_category_name === resTabValue &&
              x.item_name
                ?.toUpperCase()
                .includes(props.FiltKeyData?.toUpperCase())
            : props.cateFiltData === "All Category" && props.FiltKeyData === ""
              ? x.patho_test_type?.toUpperCase() == "NUMERIC_GROUP" &&
                x?.test_category_name === resTabValue
              : props?.cateFiltData !== "All Category" &&
                  props.FiltKeyData !== ""
                ? x.patho_test_type?.toUpperCase() == "NUMERIC_GROUP" &&
                  x.test_category_name.toString() === props?.cateFiltData &&
                  x.test_category_name === resTabValue &&
                  x.item_name
                    ?.toUpperCase()
                    .includes(props.FiltKeyData?.toUpperCase())
                : x.patho_test_type?.toUpperCase() == "NUMERIC_GROUP" &&
                  x.test_category_name.toString() === props?.cateFiltData &&
                  x.test_category_name === resTabValue
          : x.patho_test_type?.toUpperCase() == "NUMERIC_GROUP",
    );
    const cData =
      pathoResultDetails?.data?.filter(
        (x: { patho_test_type: string }) =>
          x.patho_test_type?.toUpperCase() == "NUMERIC_GROUP",
      )?.length > 0
        ? aData?.map((data: IBillingTest) => {
            return {
              conclusion: data?.conclusion ?? "",
              billing_date: data?.billing_date
                ? new Date(data?.billing_date)
                : "",
              test_category_id: data?.test_category_id,
              save_status_value: data?.save_status_value,
              billing_line_id: data?.billing_line_id,
              billing_header_id: data?.billing_header_id,
              line_number: data?.line_number,
              item_name: data?.item_name,
              item_id: data?.item_id,
              service_department_id: data?.service_department_id,
              patho_test_type: data?.patho_test_type,
              save_status: data?.save_status,
              pending_status: data?.pending_status,
              sample_required: data?.sample_required,
              status: data?.status,
              house_type: data?.house_type,
              package_name: data?.package_name,

              remarks_label: data?.remarks_label,
              special_instruction_label_abnormal:
                data?.special_instruction_label_abnormal,
              special_instruction_label_normal:
                data?.special_instruction_label_normal,
              test_component_id: data?.test_component_id,
              note_type: data?.note_type,
              note_type_remarks: data?.note_type_remarks,
              special_instruction_normal: data?.special_instruction_normal,
              special_instruction_abnormal: data?.special_instruction_abnormal,
              remarks: data?.remarks,
              sample_type: data?.sample_type,
              sample_collection_date: data?.sample_collection_date,
              sample_collected_by: data?.sample_collected_by,
              report_date: data?.report_date
                ? new Date(data?.report_date)
                : null,
              report_time: data?.report_time
                ? new Date(`1900-01-01T${data.report_time}`)
                : null,

              is_show_remarks: data?.is_show_remarks,
              is_special_instruction: data?.is_special_instruction,
              details: data?.details,
              chk_checkbox: chkCheckboxValue,
              ddl_pathologist: data?.ddl_pathologist,
            };
          })
        : [];
    return cData;
  }, [
    pathoResultDetails?.data,
    chkCheckboxValue,
    apiPathoData,
    props?.FiltKeyData,
    props?.GroupByData,
    props?.cateFiltData,
    resTabValue,
  ]);
  const GroupTypeApiData: IGroupBillingLine[] = React.useMemo(() => {
    const aData = apiPathoData?.filter((x) =>
      props?.GroupByData === "APPROVAL_STATUS"
        ? props.cateFiltData === "All Category" && props.FiltKeyData !== ""
          ? x.patho_test_type?.toUpperCase() == "GROUP_TYPE" &&
            x.pending_status?.toUpperCase() === resTabValue &&
            x.item_name.includes(props.FiltKeyData)
          : props.cateFiltData === "All Category" && props.FiltKeyData === ""
            ? x.patho_test_type?.toUpperCase() == "GROUP_TYPE" &&
              x.pending_status?.toUpperCase() === resTabValue
            : props?.cateFiltData !== "All Category" && props.FiltKeyData !== ""
              ? x.patho_test_type?.toUpperCase() == "GROUP_TYPE" &&
                x.test_category_name.toString() === props?.cateFiltData &&
                x.pending_status?.toUpperCase() === resTabValue &&
                x.item_name.includes(props.FiltKeyData)
              : x.patho_test_type?.toUpperCase() == "GROUP_TYPE" &&
                x.test_category_name.toString() === props?.cateFiltData &&
                x.pending_status?.toUpperCase() === resTabValue
        : props?.GroupByData === "Category"
          ? props.cateFiltData === "All Category" && props.FiltKeyData !== ""
            ? x.patho_test_type?.toUpperCase() == "GROUP_TYPE" &&
              x?.test_category_name === resTabValue &&
              x.item_name.includes(props.FiltKeyData)
            : props.cateFiltData === "All Category" && props.FiltKeyData === ""
              ? x.patho_test_type?.toUpperCase() == "GROUP_TYPE" &&
                x?.test_category_name === resTabValue
              : props?.cateFiltData !== "All Category" &&
                  props.FiltKeyData !== ""
                ? x.patho_test_type?.toUpperCase() == "GROUP_TYPE" &&
                  x.test_category_name.toString() === props?.cateFiltData &&
                  x.test_category_name === resTabValue &&
                  x.item_name.includes(props.FiltKeyData)
                : x.patho_test_type?.toUpperCase() == "GROUP_TYPE" &&
                  x.test_category_name.toString() === props?.cateFiltData &&
                  x.test_category_name === resTabValue
          : x.patho_test_type?.toUpperCase() == "GROUP_TYPE",
    );
    const cData =
      pathoResultDetails?.data?.filter(
        (x: { patho_test_type: string }) =>
          x.patho_test_type?.toUpperCase() == "GROUP_TYPE",
      )?.length > 0
        ? aData?.map((data: IGroupBillingLine) => {
            return {
              conclusion: data?.conclusion ?? "",
              billing_date: data?.billing_date
                ? new Date(data?.billing_date)
                : "",
              billing_line_id: data?.billing_line_id,
              billing_header_id: data?.billing_header_id,
              line_number: data?.line_number,
              item_name: data?.item_name,
              item_id: data?.item_id,
              service_department_id: data?.service_department_id,
              patho_test_type: data?.patho_test_type,
              test_category_id: data?.test_category_id,
              save_status: data?.save_status,
              pending_status: data?.pending_status,
              sample_required: data?.sample_required,
              status: data?.status,
              house_type: data?.house_type,
              package_name: data?.package_name,
              save_status_value: data?.save_status_value,
              remarks_label: data?.remarks_label,
              special_instruction_label_abnormal:
                data?.special_instruction_label_abnormal,
              special_instruction_label_normal:
                data?.special_instruction_label_normal,
              test_component_id: data?.test_component_id,
              note_type: data?.note_type,
              note_type_remarks: data?.note_type_remarks,
              special_instruction_normal: data?.special_instruction_normal,
              special_instruction_abnormal: data?.special_instruction_abnormal,
              remarks: data?.remarks,
              sample_type: data?.sample_type,
              sample_collection_date: data?.sample_collection_date,
              sample_collected_by: data?.sample_collected_by,
              report_date: data?.report_date
                ? new Date(data?.report_date)
                : null,
              report_time: data?.report_time
                ? new Date(`1900-01-01T${data.report_time}`)
                : null,

              is_show_remarks: data?.is_show_remarks,
              is_special_instruction: data?.is_special_instruction,
              details: data?.details,
              chk_checkbox: chkCheckboxValue,
              ddl_pathologist: data?.ddl_pathologist,
            };
          })
        : [];
    return cData;
  }, [
    pathoResultDetails?.data,
    chkCheckboxValue,
    apiPathoData,
    props?.FiltKeyData,
    props?.GroupByData,
    props?.cateFiltData,
    resTabValue,
  ]);

  const MultiGroupTypeApiData: IGroupBillingLine[] = React.useMemo(() => {
    const aData = apiPathoData?.filter((x) =>
      props?.GroupByData === "APPROVAL_STATUS"
        ? props.cateFiltData === "All Category" && props.FiltKeyData !== ""
          ? x.patho_test_type?.toUpperCase() == "MULTIPLE_GROUP_TYPE" &&
            x.pending_status?.toUpperCase() === resTabValue &&
            x.item_name
              ?.toUpperCase()
              .includes(props.FiltKeyData?.toUpperCase())
          : props.cateFiltData === "All Category" && props.FiltKeyData === ""
            ? x.patho_test_type?.toUpperCase() == "MULTIPLE_GROUP_TYPE" &&
              x.pending_status?.toUpperCase() === resTabValue
            : props?.cateFiltData !== "All Category" && props.FiltKeyData !== ""
              ? x.patho_test_type?.toUpperCase() == "MULTIPLE_GROUP_TYPE" &&
                x.test_category_name.toString() === props?.cateFiltData &&
                x.pending_status?.toUpperCase() === resTabValue &&
                x.item_name
                  ?.toUpperCase()
                  .includes(props.FiltKeyData?.toUpperCase())
              : x.patho_test_type?.toUpperCase() == "MULTIPLE_GROUP_TYPE" &&
                x.test_category_name.toString() === props?.cateFiltData &&
                x.pending_status?.toUpperCase() === resTabValue
        : props?.GroupByData === "Category"
          ? props.cateFiltData === "All Category" && props.FiltKeyData !== ""
            ? x.patho_test_type?.toUpperCase() == "MULTIPLE_GROUP_TYPE" &&
              x?.test_category_name === resTabValue &&
              x.item_name
                ?.toUpperCase()
                .includes(props.FiltKeyData?.toUpperCase())
            : props.cateFiltData === "All Category" && props.FiltKeyData === ""
              ? x.patho_test_type?.toUpperCase() == "MULTIPLE_GROUP_TYPE" &&
                x?.test_category_name === resTabValue
              : props?.cateFiltData !== "All Category" &&
                  props.FiltKeyData !== ""
                ? x.patho_test_type?.toUpperCase() == "MULTIPLE_GROUP_TYPE" &&
                  x.test_category_name.toString() === props?.cateFiltData &&
                  x.test_category_name === resTabValue &&
                  x.item_name
                    ?.toUpperCase()
                    .includes(props.FiltKeyData?.toUpperCase())
                : x.patho_test_type?.toUpperCase() == "MULTIPLE_GROUP_TYPE" &&
                  x.test_category_name.toString() === props?.cateFiltData &&
                  x.test_category_name === resTabValue
          : x.patho_test_type?.toUpperCase() == "MULTIPLE_GROUP_TYPE",
    );
    const cData =
      pathoResultDetails?.data?.filter(
        (x: { patho_test_type: string }) =>
          x.patho_test_type?.toUpperCase() == "MULTIPLE_GROUP_TYPE",
      )?.length > 0
        ? aData?.map((data: IGroupBillingLine) => {
            return {
              conclusion: data?.conclusion ?? "",
              billing_date: data?.billing_date
                ? new Date(data?.billing_date)
                : "",
              test_category_id: data?.test_category_id,
              billing_line_id: data?.billing_line_id,
              billing_header_id: data?.billing_header_id,
              line_number: data?.line_number,
              item_name: data?.item_name,
              item_id: data?.item_id,
              service_department_id: data?.service_department_id,
              patho_test_type: data?.patho_test_type,
              save_status: data?.save_status,
              pending_status: data?.pending_status,
              sample_required: data?.sample_required,
              status: data?.status,
              house_type: data?.house_type,
              package_name: data?.package_name,
              save_status_value: data?.save_status_value,
              remarks_label: data?.remarks_label,
              special_instruction_label_abnormal:
                data?.special_instruction_label_abnormal,
              special_instruction_label_normal:
                data?.special_instruction_label_normal,
              test_component_id: data?.test_component_id,
              note_type: data?.note_type,
              note_type_remarks: data?.note_type_remarks,
              special_instruction_normal: data?.special_instruction_normal,
              special_instruction_abnormal: data?.special_instruction_abnormal,
              remarks: data?.remarks,
              sample_type: data?.sample_type,
              sample_collection_date: data?.sample_collection_date,
              sample_collected_by: data?.sample_collected_by,
              report_date: data?.report_date
                ? new Date(data?.report_date)
                : null,
              report_time: data?.report_time
                ? new Date(`1900-01-01T${data.report_time}`)
                : null,

              is_show_remarks: data?.is_show_remarks,
              is_special_instruction: data?.is_special_instruction,
              details: data?.details,
              chk_checkbox: chkCheckboxValue,
              ddl_pathologist: data?.ddl_pathologist,
            };
          })
        : [];
    return cData;
  }, [
    pathoResultDetails?.data,
    chkCheckboxValue,
    apiPathoData,
    props?.FiltKeyData,
    props?.GroupByData,
    props?.cateFiltData,
    resTabValue,
  ]);

  const NumTextApiData: INumericTextBillingData[] = React.useMemo(() => {
    const aData = apiPathoData?.filter((x) =>
      props?.GroupByData === "APPROVAL_STATUS"
        ? props.cateFiltData === "All Category" && props.FiltKeyData !== ""
          ? (x.patho_test_type?.toUpperCase() == "NUMERIC_TEXT" ||
              x.patho_test_type?.toUpperCase() == "NUMERICTEXT") &&
            x.pending_status?.toUpperCase() === resTabValue &&
            x.item_name
              ?.toUpperCase()
              .includes(props.FiltKeyData?.toUpperCase())
          : props.cateFiltData === "All Category" && props.FiltKeyData === ""
            ? (x.patho_test_type?.toUpperCase() == "NUMERIC_TEXT" ||
                x.patho_test_type?.toUpperCase() == "NUMERICTEXT") &&
              x.pending_status?.toUpperCase() === resTabValue
            : props?.cateFiltData !== "All Category" && props.FiltKeyData !== ""
              ? (x.patho_test_type?.toUpperCase() == "NUMERIC_TEXT" ||
                  x.patho_test_type?.toUpperCase() == "NUMERICTEXT") &&
                x.test_category_name.toString() === props?.cateFiltData &&
                x.pending_status?.toUpperCase() === resTabValue &&
                x.item_name
                  ?.toUpperCase()
                  .includes(props.FiltKeyData?.toUpperCase())
              : (x.patho_test_type?.toUpperCase() == "NUMERIC_TEXT" ||
                  x.patho_test_type?.toUpperCase() == "NUMERICTEXT") &&
                x.test_category_name.toString() === props?.cateFiltData &&
                x.pending_status?.toUpperCase() === resTabValue
        : props?.GroupByData === "Category"
          ? props.cateFiltData === "All Category" && props.FiltKeyData !== ""
            ? (x.patho_test_type?.toUpperCase() == "NUMERIC_TEXT" ||
                x.patho_test_type?.toUpperCase() == "NUMERICTEXT") &&
              x?.test_category_name === resTabValue &&
              x.item_name
                ?.toUpperCase()
                .includes(props.FiltKeyData?.toUpperCase())
            : props.cateFiltData === "All Category" && props.FiltKeyData === ""
              ? (x.patho_test_type?.toUpperCase() == "NUMERIC_TEXT" ||
                  x.patho_test_type?.toUpperCase() == "NUMERICTEXT") &&
                x?.test_category_name === resTabValue
              : props?.cateFiltData !== "All Category" &&
                  props.FiltKeyData !== ""
                ? (x.patho_test_type?.toUpperCase() == "NUMERIC_TEXT" ||
                    x.patho_test_type?.toUpperCase() == "NUMERICTEXT") &&
                  x.test_category_name.toString() === props?.cateFiltData &&
                  x.test_category_name === resTabValue &&
                  x.item_name
                    ?.toUpperCase()
                    .includes(props.FiltKeyData?.toUpperCase())
                : (x.patho_test_type?.toUpperCase() == "NUMERIC_TEXT" ||
                    x.patho_test_type?.toUpperCase() == "NUMERICTEXT") &&
                  x.test_category_name.toString() === props?.cateFiltData &&
                  x.test_category_name === resTabValue
          : x.patho_test_type?.toUpperCase() == "NUMERIC_TEXT" ||
            x.patho_test_type?.toUpperCase() == "NUMERICTEXT",
    );
    const cData =
      pathoResultDetails?.data?.filter(
        (x: { patho_test_type: string }) =>
          x.patho_test_type?.toUpperCase() == "NUMERIC_TEXT" ||
          x.patho_test_type?.toUpperCase() == "NUMERICTEXT",
      )?.length > 0
        ? aData?.map((data: INumericTextBillingData) => {
            return {
              conclusion: data?.conclusion ?? "",
              billing_date: data?.billing_date
                ? new Date(data?.billing_date)
                : "",
              test_category_id: data?.test_category_id,
              save_status_value: data?.save_status_value,
              billing_line_id: data?.billing_line_id,
              billing_header_id: data?.billing_header_id,
              line_number: data?.line_number,
              item_name: data?.item_name,
              item_id: data?.item_id,
              service_department_id: data?.service_department_id,
              patho_test_type: data?.patho_test_type,
              save_status: data?.save_status,
              pending_status: data?.pending_status,
              sample_required: data?.sample_required,
              status: data?.status,
              house_type: data?.house_type,
              package_name: data?.package_name,
              id: data?.id ?? "",
              ddl_pathologist: data?.ddl_pathologist,
              remarks_label: data?.remarks_label,
              special_instruction_label_abnormal:
                data?.special_instruction_label_abnormal,
              special_instruction_label_normal:
                data?.special_instruction_label_normal,
              test_component_id: data?.test_component_id,
              note_type: data?.note_type,
              note_type_remarks: data?.note_type_remarks,
              special_instruction_normal: data?.special_instruction_normal,
              special_instruction_abnormal: data?.special_instruction_abnormal,
              remarks: data?.remarks,
              sample_type: data?.sample_type,
              sample_collection_date: data?.sample_collection_date,
              sample_collected_by: data?.sample_collected_by,
              report_date:
                data?.report_date && data?.report_date !== null
                  ? new Date(data?.report_date)
                  : null,
              report_time:
                data?.report_time && data?.report_time !== null
                  ? new Date(`1900-01-01T${data.report_time}`)
                  : null,

              is_show_remarks: data?.is_show_remarks,
              is_special_instruction: data?.is_special_instruction,
              details: data?.details,
              chk_checkbox: chkCheckboxValue,
            };
          })
        : [];
    return cData;
  }, [
    pathoResultDetails?.data,
    chkCheckboxValue,
    apiPathoData,
    props?.FiltKeyData,
    props?.GroupByData,
    props?.cateFiltData,
    resTabValue,
  ]);
  const TabularApiData: ITabularDataDetails[] = React.useMemo(() => {
    const aData = apiPathoData?.filter((x) =>
      props?.GroupByData === "APPROVAL_STATUS"
        ? props.cateFiltData === "All Category" && props.FiltKeyData !== ""
          ? x.patho_test_type?.toUpperCase() == "TABULAR" &&
            x.pending_status?.toUpperCase() === resTabValue &&
            x.item_name
              ?.toUpperCase()
              .includes(props.FiltKeyData?.toUpperCase())
          : props.cateFiltData === "All Category" && props.FiltKeyData === ""
            ? x.patho_test_type?.toUpperCase() == "TABULAR" &&
              x.pending_status?.toUpperCase() === resTabValue
            : props?.cateFiltData !== "All Category" && props.FiltKeyData !== ""
              ? x.patho_test_type?.toUpperCase() == "TABULAR" &&
                x.test_category_name.toString() === props?.cateFiltData &&
                x.pending_status?.toUpperCase() === resTabValue &&
                x.item_name
                  ?.toUpperCase()
                  .includes(props.FiltKeyData?.toUpperCase())
              : x.patho_test_type?.toUpperCase() == "TABULAR" &&
                x.test_category_name.toString() === props?.cateFiltData &&
                x.pending_status?.toUpperCase() === resTabValue
        : props?.GroupByData === "Category"
          ? props.cateFiltData === "All Category" && props.FiltKeyData !== ""
            ? x.patho_test_type?.toUpperCase() == "TABULAR" &&
              x?.test_category_name === resTabValue &&
              x.item_name
                ?.toUpperCase()
                .includes(props.FiltKeyData?.toUpperCase())
            : props.cateFiltData === "All Category" && props.FiltKeyData === ""
              ? x.patho_test_type?.toUpperCase() == "TABULAR" &&
                x?.test_category_name === resTabValue
              : props?.cateFiltData !== "All Category" &&
                  props.FiltKeyData !== ""
                ? x.patho_test_type?.toUpperCase() == "TABULAR" &&
                  x.test_category_name.toString() === props?.cateFiltData &&
                  x.test_category_name === resTabValue &&
                  x.item_name
                    ?.toUpperCase()
                    .includes(props.FiltKeyData?.toUpperCase())
                : x.patho_test_type?.toUpperCase() == "TABULAR" &&
                  x.test_category_name.toString() === props?.cateFiltData &&
                  x.test_category_name === resTabValue
          : x.patho_test_type?.toUpperCase() == "TABULAR",
    );
    const cData =
      pathoResultDetails?.data?.filter(
        (x: { patho_test_type: string }) =>
          x.patho_test_type?.toUpperCase() == "TABULAR",
      )?.length > 0
        ? aData?.map((data: ITabularDataDetails) => {
            return {
              conclusion: data?.conclusion ?? "",
              billing_date: data?.billing_date
                ? new Date(data?.billing_date)
                : "",
              test_category_id: data?.test_category_id,
              billing_line_id: data?.billing_line_id,
              save_status_value: data?.save_status_value,
              billing_header_id: data?.billing_header_id,
              line_number: data?.line_number,
              item_name: data?.item_name,
              item_id: data?.item_id,
              service_department_id: data?.service_department_id,
              patho_test_type: data?.patho_test_type,
              save_status: data?.save_status,
              pending_status: data?.pending_status,
              sample_required: data?.sample_required,
              status: data?.status,
              house_type: data?.house_type,
              package_name: data?.package_name,
              remarks_label: data?.remarks_label,
              special_instruction_label_abnormal:
                data?.special_instruction_label_abnormal,
              special_instruction_label_normal:
                data?.special_instruction_label_normal,
              test_component_id: data?.test_component_id,
              note_type: data?.note_type,
              note_type_remarks: data?.note_type_remarks,
              special_instruction_normal: data?.special_instruction_normal,
              special_instruction_abnormal: data?.special_instruction_abnormal,
              remarks: data?.remarks,
              sample_type: data?.sample_type,
              sample_collection_date: data?.sample_collection_date,
              sample_collected_by: data?.sample_collected_by,
              report_date: data?.report_date
                ? new Date(data?.report_date)
                : null,
              report_time: data?.report_time
                ? new Date(`1900-01-01T${data.report_time}`)
                : null,

              is_show_remarks: data?.is_show_remarks,
              is_special_instruction: data?.is_special_instruction,
              details: data?.details,
              chk_checkbox: chkCheckboxValue,
              ddl_pathologist: data?.ddl_pathologist,
              result: data?.result,
            };
          })
        : [];
    return cData;
  }, [
    pathoResultDetails?.data,
    apiPathoData,
    chkCheckboxValue,
    props?.FiltKeyData,
    props?.GroupByData,
    props?.cateFiltData,
    resTabValue,
  ]);

  const cultureApiData: ICultureBillingDetail[] = React.useMemo(() => {
    const aData = apiPathoData?.filter((x) =>
      props?.GroupByData === "APPROVAL_STATUS"
        ? props.cateFiltData === "All Category" && props.FiltKeyData !== ""
          ? x.patho_test_type?.toUpperCase() == "CULTURE" &&
            x.pending_status?.toUpperCase() === resTabValue &&
            x.item_name
              ?.toUpperCase()
              .includes(props.FiltKeyData?.toUpperCase())
          : props.cateFiltData === "All Category" && props.FiltKeyData === ""
            ? x.patho_test_type?.toUpperCase() == "CULTURE" &&
              x.pending_status?.toUpperCase() === resTabValue
            : props?.cateFiltData !== "All Category" && props.FiltKeyData !== ""
              ? x.patho_test_type?.toUpperCase() == "CULTURE" &&
                x.test_category_name.toString() === props?.cateFiltData &&
                x.pending_status?.toUpperCase() === resTabValue &&
                x.item_name
                  ?.toUpperCase()
                  .includes(props.FiltKeyData?.toUpperCase())
              : x.patho_test_type?.toUpperCase() == "CULTURE" &&
                x.test_category_name.toString() === props?.cateFiltData &&
                x.pending_status?.toUpperCase() === resTabValue
        : props?.GroupByData === "Category"
          ? props.cateFiltData === "All Category" && props.FiltKeyData !== ""
            ? x.patho_test_type?.toUpperCase() == "CULTURE" &&
              x?.test_category_name === resTabValue &&
              x.item_name
                ?.toUpperCase()
                .includes(props.FiltKeyData?.toUpperCase())
            : props.cateFiltData === "All Category" && props.FiltKeyData === ""
              ? x.patho_test_type?.toUpperCase() == "CULTURE" &&
                x?.test_category_name === resTabValue
              : props?.cateFiltData !== "All Category" &&
                  props.FiltKeyData !== ""
                ? x.patho_test_type?.toUpperCase() == "CULTURE" &&
                  x.test_category_name.toString() === props?.cateFiltData &&
                  x.test_category_name === resTabValue &&
                  x.item_name
                    ?.toUpperCase()
                    .includes(props.FiltKeyData?.toUpperCase())
                : x.patho_test_type?.toUpperCase() == "CULTURE" &&
                  x.test_category_name.toString() === props?.cateFiltData &&
                  x.test_category_name === resTabValue
          : x.patho_test_type?.toUpperCase() == "CULTURE",
    );
    const culData =
      pathoResultDetails?.data?.filter(
        (x: { patho_test_type: string }) =>
          x.patho_test_type?.toUpperCase() == "CULTURE",
      )?.length > 0
        ? aData?.map((data: ICultureBillingDetail) => {
            return {
              conclusion: data?.conclusion ?? "",
              billing_date: data?.billing_date
                ? new Date(data?.billing_date)
                : "",
              chk_checkbox: chkCheckboxValue,
              billing_line_id: data?.billing_line_id,
              billing_header_id: data?.billing_header_id,
              line_number: data?.line_number,
              item_name: data?.item_name,
              item_id: data?.item_id,
              service_department_id: data?.service_department_id,
              patho_test_type: data?.patho_test_type,
              save_status: data?.save_status,
              pending_status: data?.pending_status,
              sample_required: data?.sample_required,
              status: data?.status,
              house_type: data?.house_type,
              package_name: data?.package_name,
              save_status_value: data?.save_status_value,
              ddl_pathologist: data?.ddl_pathologist ?? "",
              remarks_label: data?.remarks_label ?? "",
              special_instruction_label_abnormal:
                data?.special_instruction_label_abnormal ?? "",
              special_instruction_label_normal:
                data?.special_instruction_label_normal ?? "",
              test_component_id: data?.test_component_id,
              note_type: data?.note_type,
              note_type_remarks: data?.note_type_remarks,
              special_instruction_normal: data?.special_instruction_normal,
              special_instruction_abnormal: data?.special_instruction_abnormal,
              remarks: data?.remarks,
              sample_type: data?.sample_type,
              sample_collection_date: data?.sample_collection_date,
              sample_collected_by: data?.sample_collected_by,
              report_date: data?.report_date
                ? new Date(data?.report_date)
                : null,
              report_time: data?.report_time
                ? new Date(`1900-01-01T${data.report_time}`)
                : null,
              test_category_id: data?.test_category_id,
              is_show_remarks: data?.is_show_remarks,
              is_special_instruction: data?.is_special_instruction,

              details: data?.details?.map((x) => {
                return {
                  culture_test_header_id: x?.culture_test_header_id,
                  culture_code: x?.culture_code,
                  is_colony_count: x?.is_colony_count,
                  colony_count_default_value: x?.colony_count ?? "",
                  colony_count: x?.colony_count ?? "",
                  colony_count_label: x?.colony_count_label,
                  is_gram_strain: x?.is_gram_strain,
                  test_method: x?.test_method,
                  gram_strain_default_value: x?.gram_strain_id ?? "",
                  gram_strain_id: x?.gram_strain_id ?? "",
                  gram_strain_label: x?.gram_strain_label,
                  is_organism_isolated: x?.is_organism_isolated,
                  organism_isolated_default_value:
                    x?.cultured_iso_organism_id ?? "",
                  cultured_iso_organism_id: x?.cultured_iso_organism_id ?? " ",
                  organism_isolated_label: x?.organism_isolated_label,
                  is_solid_media: x?.is_solid_media,
                  solid_media_default_value: x?.solid_media_default_value,
                  solid_media_label: x?.solid_media_label,
                  is_liquid_media: x?.is_liquid_media,
                  liquid_media_default_value: x?.liquid_media_default_value,
                  liquid_media_label: x?.liquid_media_label,
                  result_value: x?.result_value,
                  culture_type: x?.culture_type,
                  max_result_count: x?.max_result_count,
                  is_report_type: x?.is_report_type,
                  report_type_default_value: x?.report_type_default_value,
                  report_type_label: x?.report_type_label,
                  patient_test_result_line_id:
                    x?.patient_test_result_line_id ?? 0,
                  lines: x?.lines?.map((a) => {
                    return {
                      culture_test_line_id: a?.culture_test_line_id,
                      gram_strain_id: a?.gram_strain_id,
                      anti_medicine_list_id: a?.anti_medicine_list_id,
                      sequence_no: a?.sequence_no,
                      anti_medicine_list_code: a?.anti_medicine_list_code,
                      anti_medicine_list_name: a?.anti_medicine_list_name,
                      result_value: a?.result_value
                        ? encodeURIComponent(a?.result_value)
                        : "",
                      patient_test_culture_line_result_id:
                        a?.patient_test_culture_line_result_id,
                    };
                  }),
                };
              }),
            };
          })
        : [];
    return culData;
  }, [
    pathoResultDetails?.data,
    chkCheckboxValue,
    apiPathoData,
    props?.FiltKeyData,
    props?.GroupByData,
    props?.cateFiltData,
    resTabValue,
  ]);

  const textApiData: TextPathologyTest[] = React.useMemo(() => {
    const aData = apiPathoData?.filter((x) =>
      props?.GroupByData === "APPROVAL_STATUS"
        ? props.cateFiltData === "All Category" && props.FiltKeyData !== ""
          ? x.patho_test_type?.toUpperCase() == "TEXT" &&
            x.pending_status?.toUpperCase() === resTabValue &&
            x.item_name
              ?.toUpperCase()
              .includes(props.FiltKeyData?.toUpperCase())
          : props.cateFiltData === "All Category" && props.FiltKeyData === ""
            ? x.patho_test_type?.toUpperCase() == "TEXT" &&
              x.pending_status?.toUpperCase() === resTabValue
            : props?.cateFiltData !== "All Category" && props.FiltKeyData !== ""
              ? x.patho_test_type?.toUpperCase() == "TEXT" &&
                x.test_category_name.toString() === props?.cateFiltData &&
                x.pending_status?.toUpperCase() === resTabValue &&
                x.item_name
                  ?.toUpperCase()
                  .includes(props.FiltKeyData?.toUpperCase())
              : x.patho_test_type?.toUpperCase() == "TEXT" &&
                x.test_category_name.toString() === props?.cateFiltData &&
                x.pending_status?.toUpperCase() === resTabValue
        : props?.GroupByData === "Category"
          ? props.cateFiltData === "All Category" && props.FiltKeyData !== ""
            ? x.patho_test_type?.toUpperCase() == "TEXT" &&
              x?.test_category_name === resTabValue &&
              x.item_name
                ?.toUpperCase()
                .includes(props.FiltKeyData?.toUpperCase())
            : props.cateFiltData === "All Category" && props.FiltKeyData === ""
              ? x.patho_test_type?.toUpperCase() == "TEXT" &&
                x?.test_category_name === resTabValue
              : props?.cateFiltData !== "All Category" &&
                  props.FiltKeyData !== ""
                ? x.patho_test_type?.toUpperCase() == "TEXT" &&
                  x.test_category_name.toString() === props?.cateFiltData &&
                  x.test_category_name === resTabValue &&
                  x.item_name
                    ?.toUpperCase()
                    .includes(props.FiltKeyData?.toUpperCase())
                : x.patho_test_type?.toUpperCase() == "TEXT" &&
                  x.test_category_name.toString() === props?.cateFiltData &&
                  x.test_category_name === resTabValue
          : x.patho_test_type?.toUpperCase() == "TEXT",
    );
    const textData =
      pathoResultDetails?.data?.filter(
        (x: { patho_test_type: string }) =>
          x.patho_test_type?.toUpperCase() == "TEXT",
      )?.length > 0
        ? aData?.map((data: ITextPathologyResult) => {
            return {
              conclusion: data?.conclusion ?? "",
              save_status_value: data?.save_status_value,
              billing_date: data?.billing_date
                ? new Date(data?.billing_date)
                : "",
              billing_line_id: data?.billing_line_id,
              billing_header_id: data?.billing_header_id,
              line_number: data?.line_number,
              item_name: data?.item_name,
              item_id: data?.item_id,
              service_department_id: data?.service_department_id,
              test_category_id: data?.test_category_id,
              patho_test_type: data?.patho_test_type,
              save_status: data?.save_status,
              pending_status: data?.pending_status,
              sample_required: data?.sample_required,
              status: data?.status,
              house_type: data?.house_type,
              package_name: data?.package_name,
              chk_checkbox: chkCheckboxValue,
              ddl_pathologist: data?.ddl_pathologist,
              remarks_label: data?.remarks_label,
              special_instruction_label_abnormal:
                data?.special_instruction_label_abnormal,
              special_instruction_label_normal:
                data?.special_instruction_label_normal,
              test_component_id: data?.test_component_id,
              note_type: data?.note_type,
              note_type_remarks: data?.note_type_remarks,
              special_instruction_normal: data?.special_instruction_normal,
              special_instruction_abnormal: data?.special_instruction_abnormal,
              remarks: data?.remarks,
              sample_type: data?.sample_type,
              sample_collection_date: data?.sample_collection_date,
              sample_collected_by: data?.sample_collected_by,
              report_date: data?.report_date
                ? new Date(data?.report_date)
                : new Date(),
              report_time: data?.report_time
                ? new Date(`1900-01-01T${data.report_time}`)
                : new Date(),

              is_show_remarks: data?.is_show_remarks,
              is_special_instruction: data?.is_special_instruction,
              details: data?.details?.map((y) => {
                return {
                  text_type_result: y?.text_test_type,
                  test_name: y?.test_name,
                  test_component_nr_id: y?.test_component_nr_id,
                  result_line_id: y?.result_line_id,
                  test_method: y?.test_method,
                };
              }),
            };
          })
        : [];
    return textData;
  }, [
    pathoResultDetails?.data,
    chkCheckboxValue,
    apiPathoData,
    props?.FiltKeyData,
    props?.GroupByData,
    props?.cateFiltData,
    resTabValue,
  ]);

  const fluidApiData: IFluidTest[] = React.useMemo(() => {
    const aData = apiPathoData?.filter((x) =>
      props?.GroupByData === "APPROVAL_STATUS"
        ? props.cateFiltData === "All Category" && props.FiltKeyData !== ""
          ? x.patho_test_type?.toUpperCase() == "FLUID" &&
            x.pending_status?.toUpperCase() === resTabValue &&
            x.item_name
              ?.toUpperCase()
              .includes(props.FiltKeyData?.toUpperCase())
          : props.cateFiltData === "All Category" && props.FiltKeyData === ""
            ? x.patho_test_type?.toUpperCase() == "FLUID" &&
              x.pending_status?.toUpperCase() === resTabValue
            : props?.cateFiltData !== "All Category" && props.FiltKeyData !== ""
              ? x.patho_test_type?.toUpperCase() == "FLUID" &&
                x.test_category_name.toString() === props?.cateFiltData &&
                x.pending_status?.toUpperCase() === resTabValue &&
                x.item_name
                  ?.toUpperCase()
                  .includes(props.FiltKeyData?.toUpperCase())
              : x.patho_test_type?.toUpperCase() == "FLUID" &&
                x.test_category_name.toString() === props?.cateFiltData &&
                x.pending_status?.toUpperCase() === resTabValue
        : props?.GroupByData === "Category"
          ? props.cateFiltData === "All Category" && props.FiltKeyData !== ""
            ? x.patho_test_type?.toUpperCase() == "FLUID" &&
              x?.test_category_name === resTabValue &&
              x.item_name
                ?.toUpperCase()
                .includes(props.FiltKeyData?.toUpperCase())
            : props.cateFiltData === "All Category" && props.FiltKeyData === ""
              ? x.patho_test_type?.toUpperCase() == "FLUID" &&
                x?.test_category_name === resTabValue
              : props?.cateFiltData !== "All Category" &&
                  props.FiltKeyData !== ""
                ? x.patho_test_type?.toUpperCase() == "FLUID" &&
                  x.test_category_name.toString() === props?.cateFiltData &&
                  x.test_category_name === resTabValue &&
                  x.item_name
                    ?.toUpperCase()
                    .includes(props.FiltKeyData?.toUpperCase())
                : x.patho_test_type?.toUpperCase() == "FLUID" &&
                  x.test_category_name.toString() === props?.cateFiltData &&
                  x.test_category_name === resTabValue
          : x.patho_test_type?.toUpperCase() == "FLUID",
    );
    const fluidData =
      pathoResultDetails?.data?.filter(
        (x: { patho_test_type: string }) =>
          x.patho_test_type?.toUpperCase() == "FLUID",
      )?.length > 0
        ? aData?.map((data: IFluidTest) => {
            return {
              conclusion: data?.conclusion ?? "",
              billing_date: data?.billing_date
                ? new Date(data?.billing_date)
                : "",
              test_category_id: data?.test_category_id,

              chk_checkbox: chkCheckboxValue,
              billing_line_id: data?.billing_line_id,
              billing_header_id: data?.billing_header_id,
              line_number: data?.line_number,
              item_name: data?.item_name,
              item_id: data?.item_id,
              service_department_id: data?.service_department_id,
              patho_test_type: data?.patho_test_type,
              save_status: data?.save_status,
              pending_status: data?.pending_status,
              sample_required: data?.sample_required,
              status: data?.status,
              house_type: data?.house_type,
              package_name: data.package_name,
              save_status_value: data?.save_status_value,
              ddl_pathologist: data?.ddl_pathologist,
              remarks_label: data?.remarks_label,
              special_instruction_label_abnormal:
                data?.special_instruction_label_normal,
              special_instruction_label_normal:
                data?.special_instruction_label_normal,
              test_component_id: data?.test_component_id,
              note_type: data?.note_type,
              note_type_remarks: data?.note_type_remarks,
              special_instruction_normal: data?.special_instruction_normal,
              special_instruction_abnormal: data?.special_instruction_abnormal,
              remarks: data?.remarks,
              sample_type: data?.sample_type,
              sample_collection_date: data?.sample_collection_date,
              sample_collected_by: data?.sample_collected_by,
              report_date: data?.report_date
                ? new Date(data?.report_date)
                : null,
              report_time: data?.report_time
                ? new Date(`1900-01-01T${data.report_time}`)
                : null,

              is_show_remarks: data?.is_show_remarks,
              is_special_instruction: data?.is_special_instruction,
              details: data?.details,
            };
          })
        : [];

    return fluidData;
  }, [
    pathoResultDetails?.data,
    chkCheckboxValue,
    apiPathoData,
    props?.FiltKeyData,
    props?.GroupByData,
    props?.cateFiltData,
    resTabValue,
  ]);

  const NumData = React.useMemo(
    () =>
      SamplePathoData?.filter((x) =>
        props?.GroupByData === "APPROVAL_STATUS"
          ? props.cateFiltData === "All Category" && props.FiltKeyData !== ""
            ? x.patho_test_type?.toUpperCase() == "NUMERIC" &&
              x.pending_status?.toUpperCase() === resTabValue &&
              x.item_name
                ?.toUpperCase()
                .includes(props.FiltKeyData?.toUpperCase())
            : props.cateFiltData === "All Category" && props.FiltKeyData === ""
              ? x.patho_test_type?.toUpperCase() == "NUMERIC" &&
                x.pending_status?.toUpperCase() === resTabValue
              : props?.cateFiltData !== "All Category" &&
                  props.FiltKeyData !== ""
                ? x.patho_test_type?.toUpperCase() == "NUMERIC" &&
                  x.test_category_name.toString() === props?.cateFiltData &&
                  x.pending_status?.toUpperCase() === resTabValue &&
                  x.item_name
                    ?.toUpperCase()
                    .includes(props.FiltKeyData?.toUpperCase())
                : x.patho_test_type?.toUpperCase() == "NUMERIC" &&
                  x.test_category_name.toString() === props?.cateFiltData &&
                  x.pending_status?.toUpperCase() === resTabValue
          : props?.GroupByData === "Category"
            ? props.cateFiltData === "All Category" && props.FiltKeyData !== ""
              ? x.patho_test_type?.toUpperCase() == "NUMERIC" &&
                x?.test_category_name === resTabValue &&
                x.item_name
                  ?.toUpperCase()
                  .includes(props.FiltKeyData?.toUpperCase())
              : props.cateFiltData === "All Category" &&
                  props.FiltKeyData === ""
                ? x.patho_test_type?.toUpperCase() == "NUMERIC" &&
                  x?.test_category_name === resTabValue
                : props?.cateFiltData !== "All Category" &&
                    props.FiltKeyData !== ""
                  ? x.patho_test_type?.toUpperCase() == "NUMERIC" &&
                    x.test_category_name.toString() === props?.cateFiltData &&
                    x.test_category_name === resTabValue &&
                    x.item_name
                      ?.toUpperCase()
                      .includes(props.FiltKeyData?.toUpperCase())
                  : x.patho_test_type?.toUpperCase() == "NUMERIC" &&
                    x.test_category_name.toString() === props?.cateFiltData &&
                    x.test_category_name === resTabValue
            : x.patho_test_type?.toUpperCase() == "NUMERIC",
      ),

    [
      SamplePathoData,
      props?.FiltKeyData,
      props?.GroupByData,
      props?.cateFiltData,
      resTabValue,
    ],
  );

  const FilterNumericSampleData = React.useMemo(
    () =>
      ispathoResultDetailsLoading === false &&
      ispathoResultDetailsFetching === false
        ? NumericApiData &&
          NumData &&
          [...NumericApiData, ...NumData]?.map((x) => {
            return {
              ...x,
              chk_checkbox: chkCheckboxValue,
              report_date: x?.report_date
                ? new Date(x.report_date)
                : new Date(),
              report_time: x?.report_time
                ? new Date(x?.report_time)
                : new Date(),
            };
          })
        : [],
    [
      NumericApiData,
      ispathoResultDetailsLoading,
      pathoResultDetails,
      NumData,
      props?.billingNo?.patient_test_result_id,
      ispathoResultDetailsFetching,
      resTabValue,
      chkCheckboxValue,
    ],
  );

  const NumClubData = React.useMemo(
    () =>
      SamplePathoData?.filter((x) =>
        props?.GroupByData === "APPROVAL_STATUS"
          ? props.cateFiltData === "All Category" && props.FiltKeyData !== ""
            ? x.patho_test_type?.toUpperCase() == "NUMERIC_CLUB" &&
              x.pending_status?.toUpperCase() === resTabValue &&
              x.item_name
                ?.toUpperCase()
                .includes(props.FiltKeyData?.toUpperCase())
            : props.cateFiltData === "All Category" && props.FiltKeyData === ""
              ? x.patho_test_type?.toUpperCase() == "NUMERIC_CLUB" &&
                x.pending_status?.toUpperCase() === resTabValue
              : props?.cateFiltData !== "All Category" &&
                  props.FiltKeyData !== ""
                ? x.patho_test_type?.toUpperCase() == "NUMERIC_CLUB" &&
                  x.test_category_name.toString() === props?.cateFiltData &&
                  x.pending_status?.toUpperCase() === resTabValue &&
                  x.item_name
                    ?.toUpperCase()
                    .includes(props.FiltKeyData?.toUpperCase())
                : x.patho_test_type?.toUpperCase() == "NUMERIC_CLUB" &&
                  x.test_category_name.toString() === props?.cateFiltData &&
                  x.pending_status?.toUpperCase() === resTabValue
          : props?.GroupByData === "Category"
            ? props.cateFiltData === "All Category" && props.FiltKeyData !== ""
              ? x.patho_test_type?.toUpperCase() == "NUMERIC_CLUB" &&
                x?.test_category_name === resTabValue &&
                x.item_name
                  ?.toUpperCase()
                  .includes(props.FiltKeyData?.toUpperCase())
              : props.cateFiltData === "All Category" &&
                  props.FiltKeyData === ""
                ? x.patho_test_type?.toUpperCase() == "NUMERIC_CLUB" &&
                  x?.test_category_name === resTabValue
                : props?.cateFiltData !== "All Category" &&
                    props.FiltKeyData !== ""
                  ? x.patho_test_type?.toUpperCase() == "NUMERIC_CLUB" &&
                    x.test_category_name.toString() === props?.cateFiltData &&
                    x.test_category_name === resTabValue &&
                    x.item_name
                      ?.toUpperCase()
                      .includes(props.FiltKeyData?.toUpperCase())
                  : x.patho_test_type?.toUpperCase() == "NUMERIC_CLUB" &&
                    x.test_category_name.toString() === props?.cateFiltData &&
                    x.test_category_name === resTabValue
            : x.patho_test_type?.toUpperCase() == "NUMERIC_CLUB",
      ),

    [
      props?.FiltKeyData,
      props?.GroupByData,
      SamplePathoData,
      props?.cateFiltData,
      resTabValue,
    ],
  );

  const FilterNumClubSampleData = React.useMemo(
    () =>
      ispathoResultDetailsLoading === false &&
      ispathoResultDetailsFetching === false
        ? NumericClubApiData &&
          NumClubData &&
          [...NumClubData, ...NumericClubApiData]?.map((x) => {
            return {
              ...x,
              chk_checkbox: chkCheckboxValue,
              report_date: x?.report_date
                ? new Date(x.report_date)
                : new Date(),
              report_time: x?.report_time
                ? new Date(x?.report_time)
                : new Date(),
            };
          })
        : [],
    [
      ispathoResultDetailsLoading,
      NumClubData,
      pathoResultDetails,
      NumericClubApiData,
      props?.billingNo?.patient_test_result_id,
      ispathoResultDetailsFetching,
      resTabValue,
      chkCheckboxValue,
    ],
  );

  const NumGroupData = React.useMemo(
    () =>
      SamplePathoData?.filter((x) =>
        props?.GroupByData === "APPROVAL_STATUS"
          ? props.cateFiltData === "All Category" && props.FiltKeyData !== ""
            ? x.patho_test_type?.toUpperCase() == "NUMERIC_GROUP" &&
              x.pending_status?.toUpperCase() === resTabValue &&
              x.item_name
                ?.toUpperCase()
                .includes(props.FiltKeyData?.toUpperCase())
            : props.cateFiltData === "All Category" && props.FiltKeyData === ""
              ? x.patho_test_type?.toUpperCase() == "NUMERIC_GROUP" &&
                x.pending_status?.toUpperCase() === resTabValue
              : props?.cateFiltData !== "All Category" &&
                  props.FiltKeyData !== ""
                ? x.patho_test_type?.toUpperCase() == "NUMERIC_GROUP" &&
                  x.test_category_name.toString() === props?.cateFiltData &&
                  x.pending_status?.toUpperCase() === resTabValue &&
                  x.item_name
                    ?.toUpperCase()
                    .includes(props.FiltKeyData?.toUpperCase())
                : x.patho_test_type?.toUpperCase() == "NUMERIC_GROUP" &&
                  x.test_category_name.toString() === props?.cateFiltData &&
                  x.pending_status?.toUpperCase() === resTabValue
          : props?.GroupByData === "Category"
            ? props.cateFiltData === "All Category" && props.FiltKeyData !== ""
              ? x.patho_test_type?.toUpperCase() == "NUMERIC_GROUP" &&
                x?.test_category_name === resTabValue &&
                x.item_name
                  ?.toUpperCase()
                  .includes(props.FiltKeyData?.toUpperCase())
              : props.cateFiltData === "All Category" &&
                  props.FiltKeyData === ""
                ? x.patho_test_type?.toUpperCase() == "NUMERIC_GROUP" &&
                  x?.test_category_name === resTabValue
                : props?.cateFiltData !== "All Category" &&
                    props.FiltKeyData !== ""
                  ? x.patho_test_type?.toUpperCase() == "NUMERIC_GROUP" &&
                    x.test_category_name.toString() === props?.cateFiltData &&
                    x.test_category_name === resTabValue &&
                    x.item_name
                      ?.toUpperCase()
                      .includes(props.FiltKeyData?.toUpperCase())
                  : x.patho_test_type?.toUpperCase() == "NUMERIC_GROUP" &&
                    x.test_category_name.toString() === props?.cateFiltData &&
                    x.test_category_name === resTabValue
            : x.patho_test_type?.toUpperCase() == "NUMERIC_GROUP",
      ),

    [
      props?.FiltKeyData,
      props?.GroupByData,
      SamplePathoData,
      props?.cateFiltData,
      resTabValue,
    ],
  );
  const FilterNumGroupSampleData = React?.useMemo(
    () =>
      ispathoResultDetailsLoading === false &&
      ispathoResultDetailsFetching === false
        ? NumericGroupApiData &&
          NumGroupData &&
          [...NumGroupData, ...NumericGroupApiData]?.map((x) => {
            return {
              ...x,
              chk_checkbox: chkCheckboxValue,
              report_date: x?.report_date
                ? new Date(x.report_date)
                : new Date(),
              report_time: x?.report_time
                ? new Date(x?.report_time)
                : new Date(),
            };
          })
        : [],
    [
      NumericGroupApiData,
      pathoResultDetails,
      NumGroupData,
      props?.billingNo?.patient_test_result_id,
      ispathoResultDetailsLoading,
      ispathoResultDetailsFetching,
      resTabValue,
      chkCheckboxValue,
    ],
  );

  const GroupTypeData = React.useMemo(
    () =>
      SamplePathoData?.filter((x) =>
        props?.GroupByData === "APPROVAL_STATUS"
          ? props.cateFiltData === "All Category" && props.FiltKeyData !== ""
            ? x.patho_test_type?.toUpperCase() == "GROUP_TYPE" &&
              x.pending_status?.toUpperCase() === resTabValue &&
              x.item_name
                ?.toUpperCase()
                .includes(props.FiltKeyData?.toUpperCase())
            : props.cateFiltData === "All Category" && props.FiltKeyData === ""
              ? x.patho_test_type?.toUpperCase() == "GROUP_TYPE" &&
                x.pending_status?.toUpperCase() === resTabValue
              : props?.cateFiltData !== "All Category" &&
                  props.FiltKeyData !== ""
                ? x.patho_test_type?.toUpperCase() == "GROUP_TYPE" &&
                  x.test_category_name.toString() === props?.cateFiltData &&
                  x.pending_status?.toUpperCase() === resTabValue &&
                  x.item_name
                    ?.toUpperCase()
                    .includes(props.FiltKeyData?.toUpperCase())
                : x.patho_test_type?.toUpperCase() == "GROUP_TYPE" &&
                  x.test_category_name.toString() === props?.cateFiltData &&
                  x.pending_status?.toUpperCase() === resTabValue
          : props?.GroupByData === "Category"
            ? props.cateFiltData === "All Category" && props.FiltKeyData !== ""
              ? x.patho_test_type?.toUpperCase() == "GROUP_TYPE" &&
                x?.test_category_name === resTabValue &&
                x.item_name
                  ?.toUpperCase()
                  .includes(props.FiltKeyData?.toUpperCase())
              : props.cateFiltData === "All Category" &&
                  props.FiltKeyData === ""
                ? x.patho_test_type?.toUpperCase() == "GROUP_TYPE" &&
                  x?.test_category_name === resTabValue
                : props?.cateFiltData !== "All Category" &&
                    props.FiltKeyData !== ""
                  ? x.patho_test_type?.toUpperCase() == "GROUP_TYPE" &&
                    x.test_category_name.toString() === props?.cateFiltData &&
                    x.test_category_name === resTabValue &&
                    x.item_name
                      ?.toUpperCase()
                      .includes(props.FiltKeyData?.toUpperCase())
                  : x.patho_test_type?.toUpperCase() == "GROUP_TYPE" &&
                    x.test_category_name.toString() === props?.cateFiltData &&
                    x.test_category_name === resTabValue
            : x.patho_test_type?.toUpperCase() == "GROUP_TYPE",
      ),

    [
      props?.FiltKeyData,
      props?.GroupByData,
      SamplePathoData,
      props?.cateFiltData,
      resTabValue,
    ],
  );

  const FilterGroupTypeSampleData = React.useMemo(
    () =>
      ispathoResultDetailsLoading === false &&
      ispathoResultDetailsFetching === false
        ? GroupTypeApiData &&
          GroupTypeData &&
          [...GroupTypeData, ...GroupTypeApiData]?.map((x) => {
            return {
              ...x,
              chk_checkbox: chkCheckboxValue,
              report_date: x?.report_date
                ? new Date(x.report_date)
                : new Date(),
              report_time: x?.report_time
                ? new Date(x?.report_time)
                : new Date(),
            };
          })
        : [],
    [
      GroupTypeData,
      pathoResultDetails,
      GroupTypeApiData,
      props?.billingNo?.patient_test_result_id,
      ispathoResultDetailsLoading,
      ispathoResultDetailsFetching,
      resTabValue,
      chkCheckboxValue,
    ],
  );

  const MultiGroupTypeData = React.useMemo(
    () =>
      SamplePathoData?.filter((x) =>
        props?.GroupByData === "APPROVAL_STATUS"
          ? props.cateFiltData === "All Category" && props.FiltKeyData !== ""
            ? x.patho_test_type?.toUpperCase() == "MULTIPLE_GROUP_TYPE" &&
              x.pending_status?.toUpperCase() === resTabValue &&
              x.item_name
                ?.toUpperCase()
                .includes(props.FiltKeyData?.toUpperCase())
            : props.cateFiltData === "All Category" && props.FiltKeyData === ""
              ? x.patho_test_type?.toUpperCase() == "MULTIPLE_GROUP_TYPE" &&
                x.pending_status?.toUpperCase() === resTabValue
              : props?.cateFiltData !== "All Category" &&
                  props.FiltKeyData !== ""
                ? x.patho_test_type?.toUpperCase() == "MULTIPLE_GROUP_TYPE" &&
                  x.test_category_name.toString() === props?.cateFiltData &&
                  x.pending_status?.toUpperCase() === resTabValue &&
                  x.item_name
                    ?.toUpperCase()
                    .includes(props.FiltKeyData?.toUpperCase())
                : x.patho_test_type?.toUpperCase() == "MULTIPLE_GROUP_TYPE" &&
                  x.test_category_name.toString() === props?.cateFiltData &&
                  x.pending_status?.toUpperCase() === resTabValue
          : props?.GroupByData === "Category"
            ? props.cateFiltData === "All Category" && props.FiltKeyData !== ""
              ? x.patho_test_type?.toUpperCase() == "MULTIPLE_GROUP_TYPE" &&
                x?.test_category_name === resTabValue &&
                x.item_name
                  ?.toUpperCase()
                  .includes(props.FiltKeyData?.toUpperCase())
              : props.cateFiltData === "All Category" &&
                  props.FiltKeyData === ""
                ? x.patho_test_type?.toUpperCase() == "MULTIPLE_GROUP_TYPE" &&
                  x?.test_category_name === resTabValue
                : props?.cateFiltData !== "All Category" &&
                    props.FiltKeyData !== ""
                  ? x.patho_test_type?.toUpperCase() == "MULTIPLE_GROUP_TYPE" &&
                    x.test_category_name.toString() === props?.cateFiltData &&
                    x.test_category_name === resTabValue &&
                    x.item_name
                      ?.toUpperCase()
                      .includes(props.FiltKeyData?.toUpperCase())
                  : x.patho_test_type?.toUpperCase() == "MULTIPLE_GROUP_TYPE" &&
                    x.test_category_name.toString() === props?.cateFiltData &&
                    x.test_category_name === resTabValue
            : x.patho_test_type?.toUpperCase() == "MULTIPLE_GROUP_TYPE",
      ),

    [
      props?.FiltKeyData,
      props?.GroupByData,
      SamplePathoData,
      props?.cateFiltData,
      resTabValue,
    ],
  );
  const FilterMultiGroupSampleData = React.useMemo(
    () =>
      ispathoResultDetailsLoading === false &&
      ispathoResultDetailsFetching === false
        ? MultiGroupTypeApiData &&
          MultiGroupTypeData &&
          [...MultiGroupTypeData, ...MultiGroupTypeApiData]?.map((x) => {
            return {
              ...x,
              chk_checkbox: chkCheckboxValue,
              report_date: x?.report_date
                ? new Date(x.report_date)
                : new Date(),
              report_time: x?.report_time
                ? new Date(x?.report_time)
                : new Date(),
            };
          })
        : [],
    [
      MultiGroupTypeData,
      MultiGroupTypeApiData,
      props?.billingNo?.patient_test_result_id,
      pathoResultDetails,
      ispathoResultDetailsLoading,
      ispathoResultDetailsFetching,
      resTabValue,
      chkCheckboxValue,
    ],
  );

  const FilterNumericTextSampleData = React.useMemo(
    () =>
      SamplePathoData?.filter((x) =>
        props?.GroupByData === "APPROVAL_STATUS"
          ? props.cateFiltData === "All Category" && props.FiltKeyData !== ""
            ? (x.patho_test_type?.toUpperCase() == "NUMERIC_TEXT" ||
                x.patho_test_type?.toUpperCase() == "NUMERICTEXT") &&
              x.pending_status?.toUpperCase() === resTabValue &&
              x.item_name
                ?.toUpperCase()
                .includes(props.FiltKeyData?.toUpperCase())
            : props.cateFiltData === "All Category" && props.FiltKeyData === ""
              ? (x.patho_test_type?.toUpperCase() == "NUMERIC_TEXT" ||
                  x.patho_test_type?.toUpperCase() == "NUMERICTEXT") &&
                x.pending_status?.toUpperCase() === resTabValue
              : props?.cateFiltData !== "All Category" &&
                  props.FiltKeyData !== ""
                ? (x.patho_test_type?.toUpperCase() == "NUMERIC_TEXT" ||
                    x.patho_test_type?.toUpperCase() == "NUMERICTEXT") &&
                  x.test_category_name.toString() === props?.cateFiltData &&
                  x.pending_status?.toUpperCase() === resTabValue &&
                  x.item_name
                    ?.toUpperCase()
                    .includes(props.FiltKeyData?.toUpperCase())
                : (x.patho_test_type?.toUpperCase() == "NUMERIC_TEXT" ||
                    x.patho_test_type?.toUpperCase() == "NUMERICTEXT") &&
                  x.test_category_name.toString() === props?.cateFiltData &&
                  x.pending_status?.toUpperCase() === resTabValue
          : props?.GroupByData === "Category"
            ? props.cateFiltData === "All Category" && props.FiltKeyData !== ""
              ? (x.patho_test_type?.toUpperCase() == "NUMERIC_TEXT" ||
                  x.patho_test_type?.toUpperCase() == "NUMERICTEXT") &&
                x?.test_category_name === resTabValue &&
                x.item_name
                  ?.toUpperCase()
                  .includes(props.FiltKeyData?.toUpperCase())
              : props.cateFiltData === "All Category" &&
                  props.FiltKeyData === ""
                ? (x.patho_test_type?.toUpperCase() == "NUMERIC_TEXT" ||
                    x.patho_test_type?.toUpperCase() == "NUMERICTEXT") &&
                  x?.test_category_name === resTabValue
                : props?.cateFiltData !== "All Category" &&
                    props.FiltKeyData !== ""
                  ? (x.patho_test_type?.toUpperCase() == "NUMERIC_TEXT" ||
                      x.patho_test_type?.toUpperCase() == "NUMERICTEXT") &&
                    x.test_category_name.toString() === props?.cateFiltData &&
                    x.test_category_name === resTabValue &&
                    x.item_name
                      ?.toUpperCase()
                      .includes(props.FiltKeyData?.toUpperCase())
                  : (x.patho_test_type?.toUpperCase() == "NUMERIC_TEXT" ||
                      x.patho_test_type?.toUpperCase() == "NUMERICTEXT") &&
                    x.test_category_name.toString() === props?.cateFiltData &&
                    x.test_category_name === resTabValue
            : x.patho_test_type?.toUpperCase() == "NUMERIC_TEXT" ||
              x.patho_test_type?.toUpperCase() == "NUMERICTEXT",
      ),

    [
      props?.FiltKeyData,
      props?.GroupByData,
      SamplePathoData,
      props?.cateFiltData,
      resTabValue,
    ],
  );

  const NumericTextSampleData = React.useMemo(
    () =>
      ispathoResultDetailsLoading === false &&
      ispathoResultDetailsFetching === false
        ? NumTextApiData &&
          FilterNumericTextSampleData &&
          [...FilterNumericTextSampleData, ...NumTextApiData]?.map((x) => {
            return {
              ...x,
              chk_checkbox: chkCheckboxValue,
              report_date: x?.report_date
                ? new Date(x.report_date)
                : new Date(),
              report_time: x?.report_time
                ? new Date(x?.report_time)
                : new Date(),
            };
          })
        : [],
    [
      pathoResultDetails,
      FilterNumericTextSampleData,
      NumTextApiData,
      props?.billingNo?.patient_test_result_id,
      ispathoResultDetailsLoading,
      ispathoResultDetailsFetching,
      resTabValue,
      chkCheckboxValue,
    ],
  );
  const TabularData = React.useMemo(
    () =>
      SamplePathoData?.filter((x) =>
        props?.GroupByData === "APPROVAL_STATUS"
          ? props.cateFiltData === "All Category" && props.FiltKeyData !== ""
            ? x.patho_test_type?.toUpperCase() == "TABULAR" &&
              x.pending_status?.toUpperCase() === resTabValue &&
              x.item_name
                ?.toUpperCase()
                .includes(props.FiltKeyData?.toUpperCase())
            : props.cateFiltData === "All Category" && props.FiltKeyData === ""
              ? x.patho_test_type?.toUpperCase() == "TABULAR" &&
                x.pending_status?.toUpperCase() === resTabValue
              : props?.cateFiltData !== "All Category" &&
                  props.FiltKeyData !== ""
                ? x.patho_test_type?.toUpperCase() == "TABULAR" &&
                  x.test_category_name.toString() === props?.cateFiltData &&
                  x.pending_status?.toUpperCase() === resTabValue &&
                  x.item_name
                    ?.toUpperCase()
                    .includes(props.FiltKeyData?.toUpperCase())
                : x.patho_test_type?.toUpperCase() == "TABULAR" &&
                  x.test_category_name.toString() === props?.cateFiltData &&
                  x.pending_status?.toUpperCase() === resTabValue
          : props?.GroupByData === "Category"
            ? props.cateFiltData === "All Category" && props.FiltKeyData !== ""
              ? x.patho_test_type?.toUpperCase() == "TABULAR" &&
                x?.test_category_name === resTabValue &&
                x.item_name
                  ?.toUpperCase()
                  .includes(props.FiltKeyData?.toUpperCase())
              : props.cateFiltData === "All Category" &&
                  props.FiltKeyData === ""
                ? x.patho_test_type?.toUpperCase() == "TABULAR" &&
                  x?.test_category_name === resTabValue
                : props?.cateFiltData !== "All Category" &&
                    props.FiltKeyData !== ""
                  ? x.patho_test_type?.toUpperCase() == "TABULAR" &&
                    x.test_category_name.toString() === props?.cateFiltData &&
                    x.test_category_name === resTabValue &&
                    x.item_name
                      ?.toUpperCase()
                      .includes(props.FiltKeyData?.toUpperCase())
                  : x.patho_test_type?.toUpperCase() == "TABULAR" &&
                    x.test_category_name.toString() === props?.cateFiltData &&
                    x.test_category_name === resTabValue
            : x.patho_test_type?.toUpperCase() == "TABULAR",
      ),

    [
      props?.FiltKeyData,
      props?.GroupByData,
      SamplePathoData,
      props?.cateFiltData,
      resTabValue,
    ],
  );

  const FilterTabularData = React.useMemo(
    () =>
      // Number(props?.patientIds?.patient_test_result_id) > 0 &&
      ispathoResultDetailsLoading === false &&
      ispathoResultDetailsFetching === false
        ? TabularApiData &&
          TabularData &&
          [...TabularData, ...TabularApiData]?.map((x) => {
            return {
              ...x,
              chk_checkbox: chkCheckboxValue,
              report_date: x?.report_date
                ? new Date(x.report_date)
                : new Date(),
              report_time: x?.report_time
                ? new Date(x?.report_time)
                : new Date(),
            };
          })
        : [],
    [
      TabularData,
      pathoResultDetails,
      TabularApiData,
      props?.billingNo?.patient_test_result_id,
      ispathoResultDetailsLoading,
      ispathoResultDetailsFetching,
      resTabValue,
      chkCheckboxValue,
    ],
  );

  const fluidData = React.useMemo(
    () =>
      SamplePathoData?.filter((x) =>
        props?.GroupByData === "APPROVAL_STATUS"
          ? props.cateFiltData === "All Category" && props.FiltKeyData !== ""
            ? x.patho_test_type?.toUpperCase() == "FLUID" &&
              x.pending_status?.toUpperCase() === resTabValue &&
              x.item_name
                ?.toUpperCase()
                .includes(props.FiltKeyData?.toUpperCase())
            : props.cateFiltData === "All Category" && props.FiltKeyData === ""
              ? x.patho_test_type?.toUpperCase() == "FLUID" &&
                x.pending_status?.toUpperCase() === resTabValue
              : props?.cateFiltData !== "All Category" &&
                  props.FiltKeyData !== ""
                ? x.patho_test_type?.toUpperCase() == "FLUID" &&
                  x.test_category_name.toString() === props?.cateFiltData &&
                  x.pending_status?.toUpperCase() === resTabValue &&
                  x.item_name
                    ?.toUpperCase()
                    .includes(props.FiltKeyData?.toUpperCase())
                : x.patho_test_type?.toUpperCase() == "FLUID" &&
                  x.test_category_name.toString() === props?.cateFiltData &&
                  x.pending_status?.toUpperCase() === resTabValue
          : props?.GroupByData === "Category"
            ? props.cateFiltData === "All Category" && props.FiltKeyData !== ""
              ? x.patho_test_type?.toUpperCase() == "FLUID" &&
                x?.test_category_name === resTabValue &&
                x.item_name
                  ?.toUpperCase()
                  .includes(props.FiltKeyData?.toUpperCase())
              : props.cateFiltData === "All Category" &&
                  props.FiltKeyData === ""
                ? x.patho_test_type?.toUpperCase() == "FLUID" &&
                  x?.test_category_name === resTabValue
                : props?.cateFiltData !== "All Category" &&
                    props.FiltKeyData !== ""
                  ? x.patho_test_type?.toUpperCase() == "FLUID" &&
                    x.test_category_name.toString() === props?.cateFiltData &&
                    x.test_category_name === resTabValue &&
                    x.item_name
                      ?.toUpperCase()
                      .includes(props.FiltKeyData?.toUpperCase())
                  : x.patho_test_type?.toUpperCase() == "FLUID" &&
                    x.test_category_name.toString() === props?.cateFiltData &&
                    x.test_category_name === resTabValue
            : x.patho_test_type?.toUpperCase() == "FLUID",
      ),

    [
      props?.FiltKeyData,
      props?.GroupByData,
      SamplePathoData,
      props?.cateFiltData,
      resTabValue,
    ],
  );

  const fluidFilterData = React.useMemo(
    () =>
      ispathoResultDetailsLoading === false &&
      ispathoResultDetailsFetching === false
        ? fluidApiData &&
          fluidData &&
          [...fluidData, ...fluidApiData]?.map((x) => {
            return {
              ...x,
              chk_checkbox: chkCheckboxValue,
              report_date: x?.report_date
                ? new Date(x.report_date)
                : new Date(),
              report_time: x?.report_time
                ? new Date(x?.report_time)
                : new Date(),
            };
          })
        : [],
    [
      fluidData,
      pathoResultDetails,
      fluidApiData,
      ispathoResultDetailsLoading,
      ispathoResultDetailsFetching,
      resTabValue,
      chkCheckboxValue,
    ],
  );

  console.log("SamplePathoData--112", SamplePathoData, fluidFilterData);
  const cultureData = React.useMemo(
    () =>
      SamplePathoData?.filter((x) =>
        props?.GroupByData === "APPROVAL_STATUS"
          ? props.cateFiltData === "All Category" && props.FiltKeyData !== ""
            ? x.patho_test_type?.toUpperCase() == "CULTURE" &&
              x.pending_status?.toUpperCase() === resTabValue &&
              x.item_name
                ?.toUpperCase()
                .includes(props.FiltKeyData?.toUpperCase())
            : props.cateFiltData === "All Category" && props.FiltKeyData === ""
              ? x.patho_test_type?.toUpperCase() == "CULTURE" &&
                x.pending_status?.toUpperCase() === resTabValue
              : props?.cateFiltData !== "All Category" &&
                  props.FiltKeyData !== ""
                ? x.patho_test_type?.toUpperCase() == "CULTURE" &&
                  x.test_category_name.toString() === props?.cateFiltData &&
                  x.pending_status?.toUpperCase() === resTabValue &&
                  x.item_name
                    ?.toUpperCase()
                    .includes(props.FiltKeyData?.toUpperCase())
                : x.patho_test_type?.toUpperCase() == "CULTURE" &&
                  x.test_category_name.toString() === props?.cateFiltData &&
                  x.pending_status?.toUpperCase() === resTabValue
          : props?.GroupByData === "Category"
            ? props.cateFiltData === "All Category" && props.FiltKeyData !== ""
              ? x.patho_test_type?.toUpperCase() == "CULTURE" &&
                x?.test_category_name === resTabValue &&
                x.item_name
                  ?.toUpperCase()
                  .includes(props.FiltKeyData?.toUpperCase())
              : props.cateFiltData === "All Category" &&
                  props.FiltKeyData === ""
                ? x.patho_test_type?.toUpperCase() == "CULTURE" &&
                  x?.test_category_name === resTabValue
                : props?.cateFiltData !== "All Category" &&
                    props.FiltKeyData !== ""
                  ? x.patho_test_type?.toUpperCase() == "CULTURE" &&
                    x.test_category_name.toString() === props?.cateFiltData &&
                    x.test_category_name === resTabValue &&
                    x.item_name
                      ?.toUpperCase()
                      .includes(props.FiltKeyData?.toUpperCase())
                  : x.patho_test_type?.toUpperCase() == "CULTURE" &&
                    x.test_category_name.toString() === props?.cateFiltData &&
                    x.test_category_name === resTabValue
            : x.patho_test_type?.toUpperCase() == "CULTURE",
      ),
    [
      props?.FiltKeyData,
      props?.GroupByData,
      SamplePathoData,
      props?.cateFiltData,
      resTabValue,
    ],
  );

  const cultureFilterData = React.useMemo(
    () =>
      ispathoResultDetailsLoading === false &&
      ispathoResultDetailsFetching === false
        ? cultureApiData &&
          cultureData &&
          [...cultureApiData, ...cultureData]?.map((x) => {
            return {
              ...x,
              chk_checkbox: chkCheckboxValue,
              report_date: x?.report_date
                ? new Date(x.report_date)
                : new Date(),
              report_time: x?.report_time
                ? new Date(x?.report_time)
                : new Date(),
            };
          })
        : [],
    [
      cultureData,
      pathoResultDetails,
      cultureApiData,
      ispathoResultDetailsLoading,
      ispathoResultDetailsFetching,
      resTabValue,
      chkCheckboxValue,
    ],
  );

  const textData = React.useMemo(
    () =>
      SamplePathoData?.filter((x) =>
        props?.GroupByData === "APPROVAL_STATUS"
          ? props.cateFiltData === "All Category" && props.FiltKeyData !== ""
            ? x.patho_test_type?.toUpperCase() == "TEXT" &&
              x.pending_status?.toUpperCase() === resTabValue &&
              x.item_name.includes(props.FiltKeyData)
            : props.cateFiltData === "All Category" && props.FiltKeyData === ""
              ? x.patho_test_type?.toUpperCase() == "TEXT" &&
                x.pending_status?.toUpperCase() === resTabValue
              : props?.cateFiltData !== "All Category" &&
                  props.FiltKeyData !== ""
                ? x.patho_test_type?.toUpperCase() == "TEXT" &&
                  x.test_category_name.toString() === props?.cateFiltData &&
                  x.pending_status?.toUpperCase() === resTabValue &&
                  x.item_name.includes(props.FiltKeyData)
                : x.patho_test_type?.toUpperCase() == "TEXT" &&
                  x.test_category_name.toString() === props?.cateFiltData &&
                  x.pending_status?.toUpperCase() === resTabValue
          : props?.GroupByData === "Category"
            ? props.cateFiltData === "All Category" && props.FiltKeyData !== ""
              ? x.patho_test_type?.toUpperCase() == "TEXT" &&
                x?.test_category_name === resTabValue &&
                x.item_name
                  ?.toUpperCase()
                  .includes(props.FiltKeyData?.toUpperCase())
              : props.cateFiltData === "All Category" &&
                  props.FiltKeyData === ""
                ? x.patho_test_type?.toUpperCase() == "TEXT" &&
                  x?.test_category_name === resTabValue
                : props?.cateFiltData !== "All Category" &&
                    props.FiltKeyData !== ""
                  ? x.patho_test_type?.toUpperCase() == "TEXT" &&
                    x.test_category_name.toString() === props?.cateFiltData &&
                    x.test_category_name === resTabValue &&
                    x.item_name
                      ?.toUpperCase()
                      .includes(props.FiltKeyData?.toUpperCase())
                  : x.patho_test_type?.toUpperCase() == "TEXT" &&
                    x.test_category_name.toString() === props?.cateFiltData &&
                    x.test_category_name === resTabValue
            : x.patho_test_type?.toUpperCase() == "TEXT",
      ),

    [
      props?.FiltKeyData,
      props?.GroupByData,
      SamplePathoData,
      props?.cateFiltData,
      resTabValue,
    ],
  );
  const cultureTextData = React.useMemo(
    () =>
      ispathoResultDetailsLoading === false &&
      ispathoResultDetailsFetching === false
        ? textApiData &&
          textData &&
          [...textData, ...textApiData]?.map((x) => {
            return {
              ...x,
              chk_checkbox: chkCheckboxValue,
              report_date: x?.report_date
                ? new Date(x.report_date)
                : new Date(),
              report_time: x?.report_time
                ? new Date(x?.report_time)
                : new Date(),
            };
          })
        : [],
    [
      textData,
      ispathoResultDetailsFetching,
      pathoResultDetails,
      textApiData,
      ispathoResultDetailsLoading,
      resTabValue,
      chkCheckboxValue,
    ],
  );
  console.log("GroupByData---", props.GroupByData);
  const resultEntryTabs = [
    { value: "PENDING", label: "Pending" },
    { value: "APPROVED", label: "Approved" },
    { value: "DIS_APPROVED", label: "Disapproved" },
    { value: "HOLD", label: "Hold" },
  ];
  React.useEffect(() => {
    if (resTabValue) {
      props?.handleTabChange && props?.handleTabChange(resTabValue);
    }
  }, [resTabValue, props?.handleTabChange]);
  // React.useEffect(() => {
  //   if (ispathoDetailsLoading) {
  //     props?.LoadingAp(ispathoDetailsLoading);
  //   } else if (ispathoResultDetailsLoading) {
  //     props?.LoadingAp(ispathoResultDetailsLoading);
  //   }
  // }, [props?.LoadingAp, ispathoResultDetailsLoading, ispathoDetailsLoading]);
  const counts: Record<string, number> = resultEntryTabs.reduce(
    (acc, tab) => {
      const totalCount = props?.SamplePathoData?.filter(
        (num) => num.pending_status === tab.value,
      )?.length;

      acc[tab.value] = totalCount;
      return acc;
    },
    {} as Record<string, number>,
  );

  const filterCateWise = React.useMemo(() => {
    if (props?.GroupByData === "Category") {
      const uniqueDeptIds: string[] = [];
      props?.SamplePathoData?.forEach((item) => {
        if (!uniqueDeptIds?.includes(item.test_category_name)) {
          uniqueDeptIds?.push(item.test_category_name);
        }
      });
      return uniqueDeptIds;
    } else {
      return [];
    }
  }, [props?.SamplePathoData, props.GroupByData]);
  const countCategories: Record<string, number> = filterCateWise?.reduce(
    (acc, tab) => {
      const totalCount = props?.SamplePathoData?.filter(
        (num) => num?.test_category_name === tab,
      )?.length;

      acc[tab] = totalCount;
      return acc;
    },
    {} as Record<string, number>,
  );
  React.useEffect(() => {
    if (filterCateWise && filterCateWise?.length > 0) {
      setResTabValue(filterCateWise[0]?.toString());
    }
  }, [filterCateWise, props.GroupByData]);
  console.log("filterCateWise--121", filterCateWise);
  React.useEffect(() => {
    if (props?.saveTab) {
      setResTabValue(props?.saveTab);
    }
  }, [props?.saveTab]);
  const CategoryTabs = filterCateWise?.map((x, index) => (
    <Tab
      key={x}
      disableIndicator
      variant="soft"
      value={x}
      sx={{
        flex: "none",
        scrollSnapAlign: "start",
        //order: item.sequence
      }}
    >
      {x} ({countCategories[x]})
    </Tab>
  ));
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
    //width: "1rem",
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
    scrollbarWidth: "none",
    overscrollBehavior: "contain auto",
    position: "relative",
    width: "100%",
  };
  const [isTabOverflow, setIsTabOverflow] = React.useState<boolean | null>(
    false,
  );

  const columns = props?.tab_investigation_filter_tabs?.columns;
  console.timeEnd("FilterNumericSampleData");
  return (
    <FormProvider {...formMethods}>
      <Grid container sx={containerSpacing2CSS}>
        <Grid xs={12}>
          {props.GroupByData === "APPROVAL_STATUS" && (
            <Tabs
              variant="outlined"
              aria-label="Pricing plan"
              sx={{
                // width: 343,
                borderRadius: "lg",
                boxShadow: "sm",
                overflow: "auto",
              }}
              onChange={(event, index) => {
                if (
                  index === "APPROVED" &&
                  (checkDisapproved || checkHold || checkPending)
                ) {
                  toast.error("First Uncheck the tab to this tab!");
                  setResTabValue(resTabValue);
                } else if (
                  index === "HOLD" &&
                  (checkDisapproved || checkApproved || checkPending)
                ) {
                  toast.error("First Uncheck the tab to this tab!");
                  setResTabValue(resTabValue);
                } else if (
                  index === "DIS_APPROVED" &&
                  (checkApproved || checkHold || checkPending)
                ) {
                  toast.error("First Uncheck the tab to this tab!");
                  setResTabValue(resTabValue);
                } else if (
                  index === "PENDING" &&
                  (checkDisapproved || checkHold || checkApproved)
                ) {
                  toast.error("First Uncheck the tab to this tab!");
                  setResTabValue(resTabValue);
                } else {
                  setResTabValue(index as string);
                }
                props?.handleTabChange &&
                  props?.handleTabChange(index as string);
              }}
              value={resTabValue}
            >
              <TabList
                disableUnderline
                tabFlex={1}
                sx={{
                  [`& .${tabClasses.root}`]: {
                    fontSize: "sm",
                    fontWeight: "lg",
                    [`&[aria-selected="true"]`]: {
                      color: "primary.500",
                      bgcolor: "background.surface",
                    },
                    [`&.${tabClasses.focusVisible}`]: {
                      outlineOffset: "-4px",
                    },
                  },
                }}
              >
                {resultEntryTabs?.map((tab, index) => (
                  <Tab
                    key={tab?.value}
                    disableIndicator
                    variant="soft"
                    value={tab.value}
                    sx={{
                      flexGrow: 1,
                    }}
                  >
                    {tab.label == "Pending" ? (
                      <CheckboxRF
                        name="chk_check_all_pending"
                        disabled={tab?.label == "Pending" ? false : true}
                      />
                    ) : tab.label == "Approved" ? (
                      <CheckboxRF
                        name="chk_check_all_approved"
                        disabled={tab?.label == "Approved" ? false : true}
                      />
                    ) : tab.label == "Disapproved" ? (
                      <CheckboxRF
                        name="chk_check_all_disapproved"
                        disabled={tab?.label == "Disapproved" ? false : true}
                      />
                    ) : tab.label == "Hold" ? (
                      <CheckboxRF
                        name="chk_check_all_hold"
                        disabled={tab?.label === "Hold" ? false : true}
                      />
                    ) : (
                      ""
                    )}{" "}
                    {tab.label} ({counts[tab.value]})
                  </Tab>
                ))}
              </TabList>
              {FilterNumericSampleData?.length !== 0 && (
                <Dms_pathology_test_result_type_numeric_seg
                  FilterSampleData={FilterNumericSampleData}
                  ref={InvNumericDataRef}
                  doctorsData={doctorsData?.data}
                  patientId={Number(props?.patientDetail?.patient_id)}
                  edit={props?.edit}
                  showHideApprovalStatus={false}
                  chkCheckboxValue={chkCheckboxValue}
                  pathologist1Watch={props?.pathologist1Watch}
                />
              )}
              {FilterNumClubSampleData?.length !== 0 && (
                <Dms_pathology_test_result_type_numeric_club_seg
                  FilterNumClubSampleData={FilterNumClubSampleData}
                  ref={InvNumericClubRef}
                  doctorsData={doctorsData?.data}
                  patientId={Number(props?.patientDetail?.patient_id)}
                  edit={props?.edit}
                  showHideApprovalStatus={false}
                  chkCheckboxValue={chkCheckboxValue}
                  pathologist1Watch={props?.pathologist1Watch}
                />
              )}
              {FilterNumGroupSampleData?.length !== 0 && (
                <Dms_pathology_test_result_type_numeric_group_seg
                  FilterNumGroupSampleData={FilterNumGroupSampleData}
                  ref={InvNumericGrpTypeRef}
                  doctorsData={doctorsData?.data}
                  patientId={Number(props?.patientDetail?.patient_id)}
                  edit={props?.edit}
                  showHideApprovalStatus={false}
                  chkCheckboxValue={chkCheckboxValue}
                  pathologist1Watch={props?.pathologist1Watch}
                />
              )}
              {FilterGroupTypeSampleData?.length !== 0 && (
                <Dms_pathology_test_result_type_group_type_seg
                  FilterGroupTypeSampleData={FilterGroupTypeSampleData}
                  ref={InvGroupTypeRef}
                  doctorsData={doctorsData?.data}
                  edit={props?.edit}
                  showHideApprovalStatus={false}
                  chkCheckboxValue={chkCheckboxValue}
                  pathologist1Watch={props?.pathologist1Watch}
                />
              )}
              {FilterMultiGroupSampleData?.length !== 0 && (
                <Dms_pathology_group_type_list_seg
                  FilterSampleData={FilterMultiGroupSampleData}
                  ref={InvGrouptypeListRef}
                  doctorsData={doctorsData?.data}
                  edit={props?.edit}
                  showHideApprovalStatus={false}
                  chkCheckboxValue={chkCheckboxValue}
                  pathologist1Watch={props?.pathologist1Watch}
                ></Dms_pathology_group_type_list_seg>
              )}
              {FilterTabularData?.length !== 0 && (
                <Dms_pathology_tabluar_seg
                  FilterTabularData={FilterTabularData}
                  ref={InvTabularDataRef}
                  doctorsData={doctorsData?.data}
                  edit={props?.edit}
                  showHideApprovalStatus={false}
                  chkCheckboxValue={chkCheckboxValue}
                  pathologist1Watch={props?.pathologist1Watch}
                ></Dms_pathology_tabluar_seg>
              )}
              {NumericTextSampleData?.length !== 0 && (
                <Dms_pathology_numreic_text_seg
                  NumericSampleData={NumericTextSampleData}
                  ref={InvNumericTextRef}
                  doctorsData={doctorsData?.data}
                  edit={props?.edit}
                  showHideApprovalStatus={false}
                  chkCheckboxValue={chkCheckboxValue}
                  pathologist1Watch={props?.pathologist1Watch}
                ></Dms_pathology_numreic_text_seg>
              )}
              {cultureFilterData?.length !== 0 && (
                <Dms_pathology_test_result_type_culture_common_seg
                  cultureFilterData={cultureFilterData}
                  resTabValue={resTabValue}
                  resultEntryTabs={resultEntryTabs}
                  ref={InvCultureDataRef}
                  edit={props?.edit}
                  showHideApprovalStatus={false}
                  doctorsData={doctorsData?.data}
                  chkCheckboxValue={chkCheckboxValue}
                  pathologist1Watch={props?.pathologist1Watch}
                />
              )}
              {cultureTextData?.length !== 0 && (
                <Dms_pathology_text_seg
                  cultureTextData={cultureTextData}
                  doctorsData={doctorsData?.data}
                  ref={textRef}
                  header_ref_no={props?.header_ref_no}
                  patient_test_result_id={Number(
                    props?.billingNo?.patient_test_result_id,
                  )}
                  edit={props?.edit}
                  showHideApprovalStatus={false}
                  chkCheckboxValue={chkCheckboxValue}
                  pathologist1Watch={props?.pathologist1Watch}
                />
              )}
              {fluidFilterData?.length !== 0 && (
                <Dms_pathology_fluid_seg
                  fluidFilterData={fluidFilterData}
                  ref={fluidRef}
                  edit={props?.edit}
                  doctorsData={doctorsData?.data}
                  showHideApprovalStatus={false}
                  chkCheckboxValue={chkCheckboxValue}
                  pathologist1Watch={props?.pathologist1Watch}
                />
              )}
            </Tabs>
          )}
        </Grid>

        {props.GroupByData === "Category" && (
          <Grid container sx={containerSpacing2CSS} xs={12}>
            <Grid xs={12} sm={5}>
              <Stack
                direction={"column"}
                sx={{
                  display: "flex",
                }}
              >
                <FormLabelAT>Print With Heading</FormLabelAT>
                <SwitchRF
                  sx={{ display: "flex", alignSelf: "start" }}
                  size="sm"
                  name="swt_print_with_heading"
                  startDecorator={"Inactive"}
                  endDecorator={"Active"}
                />
              </Stack>
            </Grid>
            <Grid xs={10} sm={5}>
              <Stack
                direction={"column"}
                sx={{
                  display: "flex",
                }}
              >
                <FormLabelAT>Attached Digital Signature</FormLabelAT>
                <SwitchRF
                  sx={{ display: "flex", alignSelf: "start" }}
                  size="sm"
                  name="swt_attached_digital_signature"
                  startDecorator={"Inactive"}
                  endDecorator={"Active"}
                />
              </Stack>
            </Grid>
            <Grid
              xs={2}
              sm={2}
              sx={{
                alignItems: "flex-end",
                display: "flex",
                justifyContent: "flex-end",
              }}
            >
              <ButtonGroup
                size="sm"
                ref={anchorRef}
                variant="soft"
                color="primary"
                aria-label="split button"
              >
                <Tooltip arrow title={options[selectedIndex].tooltip}>
                  <Button
                    // sx={{
                    //   flex: "1 1 auto",
                    // }}
                    onClick={() => handleOnClick}
                    startDecorator={options[selectedIndex].icon}
                  >
                    {options[selectedIndex].label}
                  </Button>
                </Tooltip>
                <IconButton
                  sx={{
                    "--IconButton-size": "1.65rem",
                  }}
                  color="primary"
                  aria-controls={Buttonopen ? "split-button-menu" : undefined}
                  aria-expanded={Buttonopen ? "true" : undefined}
                  aria-label="select merge strategy"
                  aria-haspopup="menu"
                  onMouseDown={() => {
                    actionRef.current = () => setButtonOpen(!Buttonopen);
                  }}
                  onKeyDown={() => {
                    actionRef.current = () => setButtonOpen(!Buttonopen);
                  }}
                  onClick={() => {
                    actionRef.current?.();
                  }}
                >
                  <ArrowDropDownIcon sx={{ ...iconSize_15px }} />
                </IconButton>
              </ButtonGroup>
              <Menu
                open={Buttonopen}
                onClose={() => setButtonOpen(false)}
                anchorEl={anchorRef.current}
                size="sm"
              >
                {options?.map((option, index) => (
                  // <Tooltip arrow title={options[selectedIndex].tooltip}>
                  <MenuItem
                    key={option.code}
                    selected={index === selectedIndex}
                    onClick={(event) => handleMenuItemClick(event, index)}
                  >
                    <ListItemDecorator>{option.icon}</ListItemDecorator>{" "}
                    {option.label}
                  </MenuItem>
                  // </Tooltip>
                ))}
              </Menu>
            </Grid>

            <Grid xs={12}>
              <Box>
                <Stack
                  sx={{
                    flexDirection: "row",
                    overflow: "hidden",
                    position: "relative",
                    width: "100%",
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
                        if (tabListRef.current) {
                          tabListRef.current.scrollLeft -= 300;
                        }
                      }}
                    >
                      <ChevronLeftIcon fontSize="small"></ChevronLeftIcon>
                    </IconButton>
                  )}
                  <Tabs
                    variant="outlined"
                    aria-label="Pricing plan"
                    // sx={{
                    //   width: "calc(100 % - 1px)",
                    //   borderRadius: "lg",
                    //   boxShadow: "sm",
                    //   overflow: "auto",
                    // }}
                    sx={{
                      ...tabSx,
                      display: "flex",
                      justifyContent: "space-between",
                    }}
                    slotProps={{ root: { ref: tabListRef } }}
                    onChange={(event, index) => {
                      setResTabValue(index as string);
                    }}
                    value={resTabValue}
                  >
                    <TabList
                      disableUnderline
                      tabFlex={1}
                      sx={{
                        [`& .${tabClasses.root}`]: {
                          fontSize: "sm",
                          fontWeight: "lg",
                          [`&[aria-selected="true"]`]: {
                            color: "primary.500",
                            bgcolor: "background.surface",
                          },
                          [`&.${tabClasses.focusVisible}`]: {
                            outlineOffset: "-4px",
                          },
                          // flexWrap: "nowrap",
                        },
                      }}
                    >
                      {CategoryTabs}
                    </TabList>

                    {FilterNumericSampleData?.length !== 0 && (
                      <Dms_pathology_test_result_type_numeric_seg
                        FilterSampleData={FilterNumericSampleData}
                        showHideApprovalStatus={true}
                        ref={InvNumericDataRef}
                        doctorsData={doctorsData?.data}
                        patientId={Number(props?.patientDetail?.patient_id)}
                        edit={props?.edit}
                        chkCheckboxValue={chkCheckboxValue}
                        pathologist1Watch={props?.pathologist1Watch}
                      />
                    )}
                    {FilterNumClubSampleData?.length !== 0 && (
                      <Dms_pathology_test_result_type_numeric_club_seg
                        FilterNumClubSampleData={FilterNumClubSampleData}
                        ref={InvNumericClubRef}
                        doctorsData={doctorsData?.data}
                        patientId={Number(props?.patientDetail?.patient_id)}
                        edit={props?.edit}
                        showHideApprovalStatus={true}
                        chkCheckboxValue={chkCheckboxValue}
                        pathologist1Watch={props?.pathologist1Watch}
                      />
                    )}
                    {FilterNumGroupSampleData?.length !== 0 && (
                      <Dms_pathology_test_result_type_numeric_group_seg
                        FilterNumGroupSampleData={FilterNumGroupSampleData}
                        ref={InvNumericGrpTypeRef}
                        doctorsData={doctorsData?.data}
                        patientId={Number(props?.patientDetail?.patient_id)}
                        edit={props?.edit}
                        showHideApprovalStatus={true}
                        chkCheckboxValue={chkCheckboxValue}
                        pathologist1Watch={props?.pathologist1Watch}
                      />
                    )}
                    {FilterGroupTypeSampleData?.length !== 0 && (
                      <Dms_pathology_test_result_type_group_type_seg
                        FilterGroupTypeSampleData={FilterGroupTypeSampleData}
                        ref={InvGroupTypeRef}
                        doctorsData={doctorsData?.data}
                        edit={props?.edit}
                        showHideApprovalStatus={true}
                        chkCheckboxValue={chkCheckboxValue}
                        pathologist1Watch={props?.pathologist1Watch}
                      />
                    )}
                    {FilterMultiGroupSampleData?.length !== 0 && (
                      <Dms_pathology_group_type_list_seg
                        FilterSampleData={FilterMultiGroupSampleData}
                        ref={InvGrouptypeListRef}
                        doctorsData={doctorsData?.data}
                        edit={props?.edit}
                        showHideApprovalStatus={true}
                        chkCheckboxValue={chkCheckboxValue}
                        pathologist1Watch={props?.pathologist1Watch}
                      ></Dms_pathology_group_type_list_seg>
                    )}
                    {NumericTextSampleData?.length !== 0 && (
                      <Dms_pathology_numreic_text_seg
                        NumericSampleData={NumericTextSampleData}
                        ref={InvNumericTextRef}
                        doctorsData={doctorsData?.data}
                        edit={props?.edit}
                        showHideApprovalStatus={true}
                        chkCheckboxValue={chkCheckboxValue}
                        pathologist1Watch={props?.pathologist1Watch}
                      ></Dms_pathology_numreic_text_seg>
                    )}

                    {FilterTabularData?.length !== 0 && (
                      <Dms_pathology_tabluar_seg
                        FilterTabularData={FilterTabularData}
                        ref={InvTabularDataRef}
                        doctorsData={doctorsData?.data}
                        edit={props?.edit}
                        showHideApprovalStatus={true}
                        chkCheckboxValue={chkCheckboxValue}
                        pathologist1Watch={props?.pathologist1Watch}
                      ></Dms_pathology_tabluar_seg>
                    )}
                    {cultureFilterData?.length !== 0 && (
                      <Dms_pathology_test_result_type_culture_common_seg
                        cultureFilterData={cultureFilterData}
                        resTabValue={resTabValue}
                        resultEntryTabs={resultEntryTabs}
                        ref={InvCultureDataRef}
                        doctorsData={doctorsData?.data}
                        edit={props?.edit}
                        showHideApprovalStatus={true}
                        chkCheckboxValue={chkCheckboxValue}
                        pathologist1Watch={props?.pathologist1Watch}
                      />
                    )}
                    {cultureTextData?.length !== 0 && (
                      <Dms_pathology_text_seg
                        cultureTextData={cultureTextData}
                        ref={textRef}
                        header_ref_no={props?.header_ref_no}
                        patient_test_result_id={Number(
                          props?.billingNo?.patient_test_result_id,
                        )}
                        doctorsData={doctorsData?.data}
                        edit={props?.edit}
                        showHideApprovalStatus={true}
                        chkCheckboxValue={chkCheckboxValue}
                        pathologist1Watch={props?.pathologist1Watch}
                      />
                    )}
                    {fluidFilterData?.length !== 0 && (
                      <Dms_pathology_fluid_seg
                        fluidFilterData={fluidFilterData}
                        ref={fluidRef}
                        edit={props?.edit}
                        doctorsData={doctorsData?.data}
                        showHideApprovalStatus={true}
                        chkCheckboxValue={chkCheckboxValue}
                        pathologist1Watch={props?.pathologist1Watch}
                      />
                    )}
                  </Tabs>{" "}
                  {isTabOverflow && (
                    <IconButton
                      size="sm"
                      sx={{
                        right: "0",
                        ...tabViewNav,
                      }}
                      onClick={() => {
                        if (tabListRef.current) {
                          tabListRef.current.scrollLeft += 300;
                        }
                      }}
                    >
                      <ChevronRightIcon fontSize="small"></ChevronRightIcon>
                    </IconButton>
                  )}
                </Stack>
              </Box>
            </Grid>
          </Grid>
        )}
      </Grid>
    </FormProvider>
  );
};
export default React.memo(Dms_pathology_test_result_investigation_tabs_seg);
Dms_pathology_test_result_investigation_tabs_seg.displayName =
  "Dms_pathology_test_result_investigation_tabs_seg";
