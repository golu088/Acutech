"use client";
import * as React from "react";
import {
  containerSpacing1CSS,
  containerSpacing2CSS,
  headerStackFluid1CSS,
} from "@acutech_appearance/customStyle";
import ActionContainer from "@acutech_CONTAINTER/ActionContainer";
import ButtonContainer from "@acutech_CONTAINTER/ButtonContainer";
import {
  Button,
  ButtonGroup,
  Grid,
  IconButton,
  ListItemDecorator,
  Menu,
  MenuItem,
  Option,
  Stack,
  Tooltip,
  Typography,
} from "@mui/joy";
import { FormProvider, useForm } from "react-hook-form";
import Fds_patient_admitted_details_segment1, {
  IPatientTemplateRes1,
} from "@acutech_modules/FDS/fds_templates/fds_patient_admitted_details_segment1";
import Bms_ipd_bill_details_segment from "./bms_ipd_bill_details_segment";
import Bms_opd_bill_details_segment from "./bms_opd_bill_details_segment";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import Bms_ipd__opd_bill_breakup_popup from "./bms_ipd__opd_bill_breakup_popup";
import { useQuery } from "@tanstack/react-query";
import { GetUserFormRuleEP } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/SYM_FormsRulesWEB";
import { IOPDIPDFormTab } from "./Ibms_ipd_opd_bill_details_section";
import ReceiptIcon from "@mui/icons-material/Receipt";
import PrintIcon from "@mui/icons-material/Print";
import { iconSize_13px, iconSize_15px } from "@acutech_appearance/iconSize";
import Loader1 from "../../../../_Layouts/Loader1";
import { v4 as uuidv4 } from "uuid";
import ReplayIcon from "@mui/icons-material/Replay";
import Image from "next/image";
import Bms_ipd_hims_bill_detail_seg from "./bms_ipd_hims_bill_detail_seg";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";
import { ErrorBoundary } from "react-error-boundary";
import { CustomPageLoadError } from "@acutech_utils/uErrors/CustomPageLoadError";
import LayoutSet2 from "../../../../_Layouts/LayoutSet2";
import { SVG_Female_Icon, SVG_Male_Icon } from "../../../_Svgs/CustomSvg";
import PatientSearchRF, {
  IRegistrationSearchReasult,
} from "@acutech_lib/PatientSearchRF";
import { vGlobalAPIPath } from "@acutech_WEP/Base/baseEndPoints";
import { ApiBaseAddress } from "../../../../../_app_config/acutech_system_config";
import {
  GetBillAmountDetailEP,
  GetBillAmountDetailPharmacyEP,
  GetViewBillitemWithPackageListEP,
} from "@acutech_WEP_FORMS/BMS/bms_billing_linesWEB/bms_billing_linesWEB";
import { IPermissionData } from "@acutech_WEP_GLOBAL/SYM/sym_user_permissionsWEB/Isym_user_permissionsWEB";
import {
  GetViewBillItemWiseRateSummaryReportEP,
  GetViewBillItemWiseSummaryReportEP,
  GetViewBillPrintReportEP,
  GetViewBillSummaryCorporateReportEP,
  GetViewBillSummaryReportEP,
} from "@acutech_WEP/Report/BMS/bms_billing_linesWEB/bms_billing_linesWEB";
import { toast } from "react-toastify";
import SelectRF from "@acutech_lib/SelectRF";
import { useRouter } from "next/navigation";
import Bms_ipd_opd_bill_departmemt_new_segment from "./bms_ipd_opd_bill_departmemt_new_segment";
import Bms_ipd_opd_bill_item_wise_new_segment from "./Bms_ipd_opd_bill_item_wise_new_segment";
import Bms_ipd_opd_bill_date_wise_new_segment from "./Bms_ipd_opd_bill_date_wise_new_segment";
import {
  GetBillingHeaderDetailsEP,
  RecalculateAutoBillingEP,
} from "@acutech_WEP_GLOBAL/BMS/bms_billingWEB/bms_billingWEB";
import { format, parseISO } from "date-fns";
import { GlobalDateTimeFormat } from "@acutech_utils/appConstants";
import AutorenewIcon from "@mui/icons-material/Autorenew";
import { IGetProfileValuesEP } from "@acutech_WEP_GLOBAL/SYM/sym_profilesWEB/Isym_profilesWEB";
import { GetProfileValuesEP } from "@acutech_WEP_GLOBAL/SYM/sym_profilesWEB/sym_profilesWEB";
import { GetCommonValueEP } from "@acutech_WEP_GLOBAL/BMS/bms_commonsWEB/bms_commonsWEB";
import Bms_ipd_pharmacy_bill_detail_seg from "./bms_ipd_pharmacy_bill_detail_seg";
import { env } from "next-runtime-env";
export type buttonCodes =
  | "Bill Summary"
  | "Bill Summary Coprate"
  | "Bill Summary Coprate Tax"
  | "Bill Summary With Medicine";

interface IActionRef {
  current: (() => void) | null;
}
const SEPARTOR = 20000;
interface IOptions {
  icon: React.ReactNode;
  action: null;
  label: string;
  code: buttonCodes;
  tooltip: string;
  flag?: string;
}

interface ItglButton {
  tgl_btn_view_mode?: string;
  tgl_btn_bill_mode?: string;
  ddl_package_view_mode?: string;
  atc_search_result?: IRegistrationSearchReasult;
}
const initValues: ItglButton = {
  tgl_btn_view_mode: "department_wise",
  tgl_btn_bill_mode: "only_ipd",
  atc_search_result: { search_flag: "admission", patient_details: null },
  ddl_package_view_mode: "As_popup",
};
interface IProps {
  userPermission?: IPermissionData | undefined;
  admission_number?: string;
  patient_encounter_id?: number | null;
  bill_type?: string;
}
const BillMode = [
  {
    id: 1,
    value: "only_ipd",
    label: "Only IPD",
  },
  {
    id: 2,
    value: "with_opd",
    label: "With OPD",
  },
];
const ViewMode = [
  {
    id: 1,
    value: "department_wise",
    label: "Dept. Wise",
  },
  {
    id: 2,
    value: "item_wise",
    label: "Item Wise",
  },
  {
    id: 3,
    value: "billdate_wise",
    label: "BillDt Wise",
  },
];
const PackageViewMode = [
  {
    id: 1,
    value: "As_popup",
    label: "As Popup",
  },
  {
    id: 2,
    value: "As_lines",
    label: "As Line",
  },
];
const PROFILE_VALUE_KEYS = ["BMS_AUTO_BILLING"];

const options: IOptions[] = [
  {
    icon: <ReceiptIcon></ReceiptIcon>,
    action: null,
    label: "Bill Summary",
    code: "Bill Summary",
    tooltip: " Bill Summary",
    flag: "BILL_SUMMARY",
  },
  {
    icon: <ReceiptIcon></ReceiptIcon>,
    action: null,
    label: "Bill Summary Coprate",
    code: "Bill Summary Coprate",
    tooltip: " Bill Summary Coprate ",
    flag: "BILL_SUMMARY_CORPORATE",
  },

  {
    icon: <ReceiptIcon></ReceiptIcon>,
    action: null,
    label: "Bill Summary Coprate Tax",
    code: "Bill Summary Coprate Tax",
    tooltip: " Bill Summary Coprate Tax",
  },

  {
    icon: <ReceiptIcon></ReceiptIcon>,
    action: null,
    label: "Bill Summary With Medicine",
    code: "Bill Summary With Medicine",
    tooltip: " Bill Summary With Medicine",
  },
];
const Bms_ipd_opd_bill_details_section = (props: IProps) => {
  const router = useRouter();
  const [Buttonopen, setButtonOpen] = React.useState(false);
  const [selectedIndex, setSelectedIndex] = React.useState(0);
  const actionRef = React.useRef<IActionRef["current"]>(null);
  const anchorRef = React.useRef<HTMLDivElement>(null);
  const { SessionUser, isAuthLoading } = useCheckAuthentication();
  const [sectionProperty, setSectionProperties] = React.useState({
    isNewLoading: false,
    isSavingLoading: false,
    sectionKey: uuidv4(),
    isReadyForReload: false,
    isNavigator: false,
  });
  const [selectedBillingLineIds, setSelectedBillingLineIds] = React.useState<
    number[]
  >([]);
  const [lastAutoBillUpdatedOn, setLastAutoBillUpdatedOn] = React.useState<
    string | null
  >(null);
  const [isReCalculatingAutoBill, setIsReCalculatingAutoBill] =
    React.useState(false);
  const [patientDetail, setPatientsDetail] =
    React.useState<IPatientTemplateRes1 | null>(null);
  const [segmentProperties, setSegmentProperties] = React.useState({
    issaveModelShow: false,
    isprintLoading: false,
    isitemWiseSummaryLoading: false,
    isitemWiseRateSummaryLoading: false,
    isbillSummaryLoading: false,
    isbillSummaryCorporateLoading: false,
    isMenuLoading: false,
  });
  const formMethods = useForm({
    mode: "onBlur",
    defaultValues: initValues,
  });
  const {
    getValues,
    reset,
    handleSubmit,
    watch,
    setValue,
    control,
    register,
    formState: { isValid: fromIsValid },
  } = formMethods;
  const viewMode = watch("tgl_btn_view_mode");
  const billMode = watch("tgl_btn_bill_mode");
  const atcresultsearch = watch("atc_search_result");
  const patient_detail = atcresultsearch?.patient_details;
  const PackageMode = watch("ddl_package_view_mode");

  // console.log("patient_detail", patient_detail, patientDetail)

  const {
    isLoading: isprofileValueLoading,
    error: profileValueerror,
    data: profileValueData,
    isFetching: isprofileValueFetching,
    isError: isprofileValueError,
    refetch: profileValueref,
  } = useQuery<IGetProfileValuesEP[]>({
    queryKey: ["billing"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      const res = await GetProfileValuesEP(
        PROFILE_VALUE_KEYS.join(","),
        true,
        5,
        1,
      );
      return res?.data;
    },
  });

  const profileMap = React.useMemo(() => {
    return (
      profileValueData?.reduce<Record<string, string>>((acc, cur) => {
        acc[cur.profile_code] = cur.profile_defind_value ?? "";
        return acc;
      }, {}) ?? {}
    );
  }, [profileValueData]);
  const {
    data: billingSummary,
    isLoading: isBillingSummaryLoading,
    refetch: refetchBillingSummary,
  } = useQuery({
    queryKey: [
      "VIEW_BILL",
      patient_detail?.billing_header_id || patientDetail?.billing_header_id,
    ],
    enabled:
      Number(
        patient_detail?.billing_header_id || patientDetail?.billing_header_id,
      ) > 0,
    refetchOnWindowFocus: false,
    queryFn: async () => {
      const res = await GetBillingHeaderDetailsEP(
        Number(
          patient_detail?.billing_header_id || patientDetail?.billing_header_id,
        ),
        "VIEW_BILL",
        true,
        5,
        1,
      );

      return res?.data;
    },
  });
  const totalCount = React.useMemo(() => {
    const count = Number(
      billingSummary?.total_bill_count ?? billingSummary?.totalBillCount ?? 0,
    );

    return Number.isFinite(count) ? count : 0;
  }, [billingSummary?.total_bill_count, billingSummary?.totalBillCount]);
  const encounterId = React.useMemo(
    () =>
      patient_detail?.patient_encounter_id ||
      patientDetail?.patient_encounter_id ||
      0,
    [patient_detail?.patient_encounter_id, patientDetail?.patient_encounter_id],
  );

  const billingHeaderId = React.useMemo(
    () =>
      patient_detail?.billing_header_id ||
      patientDetail?.billing_header_id ||
      0,
    [patient_detail?.billing_header_id, patientDetail?.billing_header_id],
  );

  const flag = React.useMemo(() => {
    switch (viewMode) {
      case "department_wise":
        return "DEPT_WISE";

      case "billdate_wise":
        return "BILLDATE_WISE";

      case "item_wise":
        return "ITEM_WISE";

      default:
        return "";
    }
  }, [viewMode]);

  const hasPagination = React.useMemo(
    () => totalCount > SEPARTOR,
    [totalCount],
  );

  const {
    data: FirstListData,
    isLoading: isListLoading,
    isFetching: isListFetching,
    error: FirsListErrorstListErrors,
    refetch: FirstListRef,
  } = useQuery({
    queryKey: [
      "BillListPage0",
      encounterId,
      billingHeaderId,
      // flag,
      PackageMode,
    ],

    enabled: Number(totalCount) > 0 && Number(encounterId) > 0,

    refetchOnWindowFocus: false,

    queryFn: async () => {
      const json_filter = JSON.stringify({
        PageNumber: 0,
        TotalbillCount: totalCount,
        Separtor: SEPARTOR,
        maxParallel: 4,
      });

      return await GetViewBillitemWithPackageListEP(
        "",
        "",
        encounterId,
        billingHeaderId,
        PackageMode === "As_lines" ? "OUTSIDE" : "INSIDE",
        json_filter,
        "ALL",
        true,
        5,
        1,
      );
    },
  });

  const ListData = React.useMemo(() => {
    const firstData = Array.isArray(FirstListData?.data)
      ? FirstListData?.data
      : [];
    return {
      data: [...firstData],
    };
  }, [FirstListData]);

  const {
    isLoading: BillAmountLoading,
    error: BillAmountErrors,
    isFetching: BillAmountFetching,
    data: BillAmountData,
    refetch: BillAmountdataref,
  } = useQuery({
    queryKey: [
      "BillAmountData",
      patient_detail?.billing_header_id,
      patientDetail?.patient_encounter_id,
    ],
    enabled: Number(patient_detail?.patient_encounter_id) > 0,
    refetchOnWindowFocus: false,
    queryFn: async () => {
      return await GetBillAmountDetailEP(
        patient_detail?.patient_encounter_id ||
          patientDetail?.patient_encounter_id,
        patient_detail?.billing_header_id || patientDetail?.billing_header_id,
        0,
        "",
        "",
        true,
        5,
        1,
      );
    },
  });
  // console.log("ListData", ListData?.data, patient_detail)
  const {
    isLoading: PharmacyBillAmountLoading,
    error: PharmacyBillAmountErrors,
    isFetching: PharmacyBillAmountFetching,
    data: PharmacyBillAmountData,
    refetch: PharmacyBillAmountdataref,
  } = useQuery({
    queryKey: [
      "PharmacyBillAmountData",
      patient_detail?.billing_header_id,
      patientDetail?.patient_encounter_id,
    ],
    enabled:
      Number(patient_detail?.patient_encounter_id) > 0 &&
      env("NEXT_PUBLIC_PHARMACY_EP_ADDRESS") !== "",
    refetchOnWindowFocus: false,
    queryFn: async () => {
      return await GetBillAmountDetailPharmacyEP(
        patient_detail?.patient_encounter_id ||
          patientDetail?.patient_encounter_id,
        patient_detail?.billing_header_id || patientDetail?.billing_header_id,
        0,
        "",
        "",
        true,
        5,
        1,
      );
    },
  });
  React.useEffect(() => {
    if (patient_detail && patient_detail?.patient_encounter_id) {
      router.push(
        `/BMS/bms_ipd_opd_bill_details?patient_encounter_id=${patient_detail?.patient_encounter_id}&bill_type=${"IPD"}`,
      );
    }
  }, [patient_detail]);

  React.useEffect(() => {
    if (
      props?.patient_encounter_id &&
      props?.patient_encounter_id > 0 &&
      props?.admission_number
    ) {
      const vPatient = {
        patient_id: 0,
        registation_no: "",
        patient_name: "",
        gender: "",
        age: "",
        avtar: "",
        patient_encounter_id: props?.patient_encounter_id,
        admission_number: props?.admission_number || "",
        patient_bed_id: 0,
        billing_header_id: 0,
      };

      setValue("atc_search_result", {
        search_flag: "admission",
        patient_details: vPatient as any,
      });
    }

    if (
      props?.patient_encounter_id &&
      props?.patient_encounter_id > 0 &&
      !props?.admission_number
    ) {
      const vPatient = {
        patient_id: patientDetail?.patient_id ?? 0,
        registation_no: "",
        patient_name: patientDetail?.patient_name ?? "",
        gender: patientDetail?.gender ?? "",
        age: "",
        avtar: "",
        patient_encounter_id:
          props?.patient_encounter_id ||
          patientDetail?.patient_encounter_id ||
          0,
        admission_number: patientDetail?.admission_number || "",
        patient_bed_id: 0,
        billing_header_id: patientDetail?.billing_header_id || 0,
      };

      setValue("atc_search_result", {
        search_flag: "admission",
        patient_details: vPatient as any,
      });
    }
  }, [props?.patient_encounter_id, patientDetail]);

  const handleMenuItemClick = (
    event: React.MouseEvent<HTMLDivElement, MouseEvent>,
    index: number,
  ) => {
    setSelectedIndex(index);
    setButtonOpen(false);
  };

  React.useEffect(() => {
    if (props.patient_encounter_id === 0) {
      setPatientsDetail(null);
    }
  }, [props.patient_encounter_id]);
  const handleGetpatientDetail = React.useCallback(
    (vPatientData: IPatientTemplateRes1) => {
      // console.log("Callback", vPatientData);
      setPatientsDetail(vPatientData ?? null);
    },
    [],
  );

  const getPermission = React.useMemo(() => {
    return {
      add_allowed: props?.userPermission?.add_allowed ?? false,
      update_allowed: props?.userPermission?.update_allowed ?? false,
      delete_allowed: props?.userPermission?.delete_allowed ?? false,
      print_allowed_allowed: props?.userPermission?.print_allowed ?? false,
    };
  }, [props?.userPermission]);

  const onHandlePopupClose = React.useCallback(() => {
    setSegmentProperties({ ...segmentProperties, issaveModelShow: false });
  }, [segmentProperties.issaveModelShow]);

  const {
    isLoading: isFormLoading,
    error: formError,
    data: formData,
    isFetching: isFormFetching,
    isError: isFormError,
    isRefetching: isFormRefetching,
    refetch,
  } = useQuery({
    queryKey: ["IPD OPD Bill Detail"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      let res = await GetUserFormRuleEP("bms_ipd_opd_bill_details");
      if (res) {
        return res.data[0];
      } else {
        return {};
      }
    },
  });

  const segmentColValues: IOPDIPDFormTab | undefined = React.useMemo(() => {
    const segmentValues: IOPDIPDFormTab = {};
    if (!isFormError && formData) {
      for (const [key, value] of Object.entries(formData)) {
        if (Array.isArray(value)) {
          for (const f_tabs of value) {
            segmentValues[
              f_tabs.tab_internal_control_id as unknown as "tab_action_container"
            ] = f_tabs;
            for (const c_tabs of Object.entries(f_tabs)) {
              var ccl = new Map();
              if (Array.isArray(c_tabs[1])) {
                for (const f_ccl of c_tabs[1]) {
                  ccl.set(f_ccl.column_internal_control_id, f_ccl);
                }
                if (segmentValues) {
                  segmentValues[
                    f_tabs?.tab_internal_control_id as unknown as "tab_action_container"
                  ]!.columns = Object.fromEntries(ccl);
                }
              }
            }
          }
        }
      }
      return {
        ...(segmentValues as IOPDIPDFormTab),
        column_form_rule_id: formData?.column_form_rule_id as Number,
        form_name: formData?.form_name as string,
        display_name: formData?.display_name as string,
      } as IOPDIPDFormTab;
    }
  }, [formData]);

  const {
    data: hasServiceItemData,
    isLoading: isHasServiceItemLoading,
    refetch: refetchHasServiceItem,
  } = useQuery({
    queryKey: ["CHECK_HAS_SERVICE_ITEM", patientDetail?.billing_header_id],
    enabled: Number(patientDetail?.billing_header_id) > 0,
    refetchOnWindowFocus: false,
    queryFn: async () => {
      return await GetCommonValueEP(
        "CHECK_HAS_SERVICE_ITEM",
        true,
        5,
        1,
        JSON.stringify({
          billing_header_id: patientDetail?.billing_header_id,
        }),
      );
    },
  });

  const hasServiceItem = hasServiceItemData?.data?.has_service_item ?? false;

  const handleReCalculateAutoBill = React.useCallback(async () => {
    const patient_encounter_id = getEncounterIdOrToast();
    if (!patient_encounter_id) return;

    try {
      setIsReCalculatingAutoBill(true);

      const res = await RecalculateAutoBillingEP(
        patientDetail?.billing_header_id ?? 0,
        billMode === "with_opd" ? "OPD" : "IPD",
        patient_encounter_id,
        "RECALCULATE_AUTO_BILL",
        true,
        5,
        1,
      );

      const action = res?.action;

      if (action === "success") {
        toast.success("Auto bill items have been re-calculated successfully.");

        const executedOn = res?.data?.service_executed_on;
        if (executedOn) {
          setLastAutoBillUpdatedOn(
            format(parseISO(executedOn), GlobalDateTimeFormat()),
          );
        }
        FirstListRef();

        BillAmountdataref();
      } else if (action) {
        toast[action as "warning" | "error"](res?.title);
      }
    } catch (err) {
      toast.error("Unable to re-calculate auto bill.");
    } finally {
      setIsReCalculatingAutoBill(false);
    }
  }, [patientDetail?.billing_header_id, billMode]);

  const getEncounterIdOrToast = (): number | null => {
    const encounterId = Number(patient_detail?.patient_encounter_id);

    if (!encounterId || encounterId <= 0) {
      toast.error("Please Select Admission Number");
      return null;
    }

    return encounterId;
  };

  const callPrintAPI = async (): Promise<string | null> => {
    const patient_encounter_id = getEncounterIdOrToast();

    if (!patient_encounter_id) {
      return null;
    }

    // const json_filter =
    //   selectedBillingLineIds.length > 0
    //     ? JSON.stringify({
    //       billing_line_ids: selectedBillingLineIds.map((id) => ({
    //         billing_line_id: id,
    //       })),
    //     })
    //     : "";
    let json_filter = "";

    if (viewMode === "department_wise" && selectedBillingLineIds.length > 0) {
      json_filter = JSON.stringify({
        department_ids: selectedBillingLineIds,
      });
    } else if (viewMode === "billdate_wise") {
      json_filter = JSON.stringify({
        billing_date: selectedBillingLineIds,
      });
    } else if (viewMode === "item_wise") {
      json_filter = JSON.stringify({
        item_ids: selectedBillingLineIds,
      });
    }
    const Pdfdata = await GetViewBillPrintReportEP({
      patient_encounter_id,
      ssn: "",
      argument_one: "",
      web_page_url: "HCS/hcs_ipd_bill_detail_rpt",
      report_code: "IPD_VIEW_PRINT",
      flag: "",
      user_id: 0,
      status: true,
      org_id: 5,
      installation_id: 1,
      json_filter: json_filter,
      location_id: 0,
    });

    return URL.createObjectURL(Pdfdata.body as Blob);
  };

  const callItemWiseSummaryAPI = async (): Promise<string | null> => {
    const patient_encounter_id = getEncounterIdOrToast();
    if (!patient_encounter_id) return null;

    const Pdfdata = await GetViewBillItemWiseSummaryReportEP({
      patient_encounter_id,
      ssn: "",
      argument_one: "",
      web_page_url: "HCS/hcs_ipd_bill_detail_rpt",
      report_code: "IPD_ITEM_WISE_SUMMARY_PRINT",
      flag: "",
      user_id: 0,
      status: true,
      org_id: 5,
      installation_id: 1,
      json_filter: "",
      location_id: 0,
    });

    return URL.createObjectURL(Pdfdata.body as Blob);
  };

  const callItemWiseRateSummaryAPI = async (): Promise<string | null> => {
    const patient_encounter_id = getEncounterIdOrToast();
    if (!patient_encounter_id) return null;

    const Pdfdata = await GetViewBillItemWiseRateSummaryReportEP({
      patient_encounter_id,
      ssn: "",
      argument_one: "",
      web_page_url: "HCS/hcs_ipd_bill_detail_rpt",
      report_code: "IPD_ITEM_WISE_RATE_SUMMARY_PRINT",
      flag: "",
      user_id: 0,
      status: true,
      org_id: 5,
      installation_id: 1,
      json_filter: "",
      location_id: 0,
    });

    return URL.createObjectURL(Pdfdata.body as Blob);
  };

  const callBillSummaryAPI = async (): Promise<string | null> => {
    const patient_encounter_id = getEncounterIdOrToast();
    if (!patient_encounter_id) return null;

    const Pdfdata = await GetViewBillSummaryReportEP({
      patient_encounter_id,
      ssn: "",
      argument_one: "",
      web_page_url: "HCS/hcs_ipd_bill_detail_rpt",
      report_code: "IPD_BILL_SUMMARY_PRINT",
      flag: "",
      user_id: 0,
      status: true,
      org_id: 5,
      installation_id: 1,
      json_filter: "",
      location_id: 0,
    });

    return URL.createObjectURL(Pdfdata.body as Blob);
  };

  const callBillCorporateSummaryAPI = async (): Promise<string | null> => {
    const patient_encounter_id = getEncounterIdOrToast();
    if (!patient_encounter_id) return null;

    const Pdfdata = await GetViewBillSummaryCorporateReportEP({
      patient_encounter_id,
      ssn: "",
      argument_one: "",
      web_page_url: "HCS/hcs_ipd_bill_detail_rpt",
      report_code: "IPD_BILLING_SUMMARY_CORPORATE_PRINT",
      flag: "",
      user_id: 0,
      status: true,
      org_id: 5,
      installation_id: 1,
      json_filter: "",
      location_id: 0,
    });

    return URL.createObjectURL(Pdfdata.body as Blob);
  };
  const handleActionClick = async (flag?: string) => {
    switch (flag) {
      case "PRINT":
        try {
          setSegmentProperties((prev) => ({
            ...prev,
            isprintLoading: true,
          }));

          // const url = await callPrintAPI();
          const url = await callPrintAPI();
          if (!url) return;
          const isMobile = /iPhone|iPad|iPod|Android/i.test(
            navigator.userAgent,
          );

          if (isMobile) {
            window.open(url, "_blank");
          } else {
            const printJS = (await import("print-js")).default;
            printJS({ printable: url, type: "pdf" });
          }
          setTimeout(() => URL.revokeObjectURL(url), 1000);
        } catch (error) {
          console.error(error);
          toast.error("Something went wrong. Please try again.");
        } finally {
          setSegmentProperties((prev) => ({
            ...prev,
            isprintLoading: false,
          }));
        }
        break;

      case "ITEM_WISE_SUMMARY":
        // await callItemWiseSummaryAPI();
        try {
          setSegmentProperties((prev) => ({
            ...prev,
            isitemWiseSummaryLoading: true,
          }));
          const url = await callItemWiseSummaryAPI();
          if (!url) return;

          const isMobile = /iPhone|iPad|iPod|Android/i.test(
            navigator.userAgent,
          );

          if (isMobile) {
            window.open(url, "_blank");
          } else {
            const printJS = (await import("print-js")).default;
            printJS({ printable: url, type: "pdf" });
          }
          setTimeout(() => URL.revokeObjectURL(url), 1000);
        } catch (error) {
          console.error(error);
          toast.error("Something went wrong. Please try again.");
        } finally {
          setSegmentProperties((prev) => ({
            ...prev,
            isitemWiseSummaryLoading: false,
          }));
        }
        break;

      case "ITEM_WISE_RATE_SUMMARY":
        // await callItemWiseRateSummaryAPI();
        try {
          setSegmentProperties((prev) => ({
            ...prev,
            isitemWiseRateSummaryLoading: true,
          }));
          const url = await callItemWiseRateSummaryAPI();
          if (!url) return;

          const isMobile = /iPhone|iPad|iPod|Android/i.test(
            navigator.userAgent,
          );

          if (isMobile) {
            window.open(url, "_blank");
          } else {
            const printJS = (await import("print-js")).default;
            printJS({ printable: url, type: "pdf" });
          }
          setTimeout(() => URL.revokeObjectURL(url), 1000);
        } catch (error) {
          console.error(error);
          toast.error("Something went wrong. Please try again.");
        } finally {
          setSegmentProperties((prev) => ({
            ...prev,
            isitemWiseRateSummaryLoading: false,
          }));
        }
        break;

      case "BILL_SUMMARY":
        // await callBillSummaryAPI();
        try {
          setSegmentProperties((prev) => ({
            ...prev,
            isMenuLoading: true,
          }));
          const url = await callBillSummaryAPI();
          if (!url) return;

          const isMobile = /iPhone|iPad|iPod|Android/i.test(
            navigator.userAgent,
          );

          if (isMobile) {
            window.open(url, "_blank");
          } else {
            const printJS = (await import("print-js")).default;
            printJS({ printable: url, type: "pdf" });
          }
          setTimeout(() => URL.revokeObjectURL(url), 1000);
        } catch (error) {
          console.error(error);
          toast.error("Something went wrong. Please try again.");
        } finally {
          setSegmentProperties((prev) => ({
            ...prev,
            isMenuLoading: false,
          }));
        }
        break;

      case "BILL_SUMMARY_CORPORATE":
        // await callBillCorporateSummaryAPI();
        try {
          setSegmentProperties((prev) => ({
            ...prev,
            isMenuLoading: true,
          }));
          const url = await callBillCorporateSummaryAPI();
          if (!url) return;

          const isMobile = /iPhone|iPad|iPod|Android/i.test(
            navigator.userAgent,
          );

          if (isMobile) {
            window.open(url, "_blank");
          } else {
            const printJS = (await import("print-js")).default;
            printJS({ printable: url, type: "pdf" });
          }
          setTimeout(() => URL.revokeObjectURL(url), 1000);
        } catch (error) {
          console.error(error);
          toast.error("Something went wrong. Please try again.");
        } finally {
          setSegmentProperties((prev) => ({
            ...prev,
            isMenuLoading: false,
          }));
        }
        break;

      default:
        console.warn("Unknown action flag:", flag);
    }
  };
  const handleSelectedBillingLineIds = React.useCallback((ids: number[]) => {
    setSelectedBillingLineIds(ids);
  }, []);

  if (isFormError) {
    throw new CustomPageLoadError(
      "SERVER_ERROR",
      "E0001",
      "IPDOPDFormDataQuery",
      "Bms_ipd_opd_bill_details_section",
      null,
      "System error message",
      "Custom",
      "Oh no! Something went wrong.",
    );
  }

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
    <React.Fragment>
      <FormProvider {...formMethods}>
        {isFormError ? (
          <Button
            sx={{ alignSelf: "center", my: 1, mx: 1 }}
            startDecorator={<ReplayIcon></ReplayIcon>}
            variant="soft"
            loading={isFormLoading || isFormFetching || isFormRefetching}
            color="warning"
            onClick={() => {
              setSectionProperties((prev) => ({
                ...prev,
                sectionKey: uuidv4(),
              }));
            }}
          >
            Reload
          </Button>
        ) : (
          <Stack sx={{ flexDirection: "row", gap: "12px" }}>
            <ErrorBoundary fallback={<div>Something went wrong...!</div>}>
              <Stack sx={{ flexDirection: "column", gap: "12px" }}>
                <ActionContainer
                  renderFilters={undefined}
                  renderMain={undefined}
                >
                  <Stack about="actionstack" sx={headerStackFluid1CSS}>
                    <Grid container sx={containerSpacing2CSS} md={5}>
                      {segmentColValues?.tab_action_container?.columns
                        ?.tgl_btn_bill_mode?.column_visibility && (
                        // <Grid xs={12} sm={12} md={4.5} lg={4.5}
                        //     sx={{ order: segmentColValues?.tab_action_container?.columns?.tgl_btn_bill_mode?.column_sequence_no }}>
                        //     <ToggleButtonGroupRF
                        //         name="tgl_btn_bill_mode"
                        //         title={segmentColValues?.tab_action_container?.columns?.tgl_btn_bill_mode?.column_tool_tip ?? ""}
                        //         label={segmentColValues?.tab_action_container?.columns?.tgl_btn_bill_mode?.column_display_name_1}
                        //         // label="Bill Mode"
                        //         variant={"soft"} color="primary" >
                        //         {BillMode?.map(
                        //             (
                        //                 data, index
                        //             ) => (
                        //                 <Button key={index} value={data?.value}>
                        //                     {data?.label}
                        //                 </Button>
                        //             )
                        //         )}
                        //     </ToggleButtonGroupRF>
                        // </Grid>
                        <Grid xs={12} sm={12} md={7} lg={7}>
                          <PatientSearchRF
                            apiFn={() => {
                              return `${ApiBaseAddress}${vGlobalAPIPath}/v1/FDS/fds_patients/GetPatientQuickSearch?org_id=5&installation_id=1&flag=SUGGEST&reference_number=FOR_ADMISSION`;
                            }}
                            name="atc_search_result"
                            label="Admission No"
                            showmsg={"Admisission Number"}
                            startdisabled={true}
                            Flag="FOR_ADDMITTED_ADMISSION"
                          ></PatientSearchRF>
                        </Grid>
                      )}
                      {segmentColValues?.tab_action_container?.columns
                        ?.tgl_btn_view_mode?.column_visibility && (
                        <Grid
                          xs={12}
                          sm={12}
                          md={2.5}
                          lg={2.5}
                          sx={{
                            order:
                              segmentColValues?.tab_action_container?.columns
                                ?.tgl_btn_view_mode?.column_sequence_no,
                          }}
                        >
                          <SelectRF
                            name="tgl_btn_view_mode"
                            // title={segmentColValues?.tab_casualty_form_action?.columns?.tgl_btn_reg?.column_tool_tip ?? ""}
                            title={
                              segmentColValues?.tab_action_container?.columns
                                ?.tgl_btn_view_mode?.column_tool_tip ?? ""
                            }
                            label={
                              segmentColValues?.tab_action_container?.columns
                                ?.tgl_btn_view_mode?.column_display_name_1
                            }
                          >
                            {ViewMode?.map((data, index) => (
                              <Option key={data.label} value={data?.value}>
                                {data.label}
                              </Option>
                            ))}
                          </SelectRF>
                          {/* <ToggleButtonGroupRF
                              name="tgl_btn_view_mode"
                              // title={segmentColValues?.tab_casualty_form_action?.columns?.tgl_btn_reg?.column_tool_tip ?? ""}
                              title={
                                segmentColValues?.tab_action_container?.columns
                                  ?.tgl_btn_view_mode?.column_tool_tip ?? ""
                              }
                              label={
                                segmentColValues?.tab_action_container?.columns
                                  ?.tgl_btn_view_mode?.column_display_name_1
                              }
                              // label="View Mode"
                              togglesx={{
                                display: "inline-flex",
                                justifyContent: "center",
                                alignItems: "center",
                                p: 0,
                                m: 0,
                                gap: 0,
                                border: "none",
                                "& .MuiButton-root": {
                                  flexGrow: 0,
                                  paddingInline: "0.1rem",
                                  whiteSpace: "nowrap",
                                  // m: 0,
                                },
                              }}
                              variant={"soft"}
                              color="primary"
                            >
                              {ViewMode?.map((data, index) => (
                                <Button key={index} value={data?.value}>
                                  {data?.label}
                                </Button>
                              ))}
                            </ToggleButtonGroupRF> */}
                        </Grid>
                      )}
                      <Grid
                        xs={12}
                        sm={12}
                        md={2.5}
                        lg={2.5}
                        sx={{
                          order:
                            (segmentColValues?.tab_action_container?.columns
                              ?.tgl_btn_view_mode?.column_sequence_no ?? 0) + 1,
                        }}
                      >
                        <SelectRF
                          name="ddl_package_view_mode"
                          label={"Package Mode"}
                        >
                          {PackageViewMode?.map((data, index) => (
                            <Option key={data.label} value={data?.value}>
                              {data.label}
                            </Option>
                          ))}
                        </SelectRF>
                      </Grid>
                    </Grid>
                    <ButtonContainer
                      P_ButtonSet={{
                        isNewVisible: false,
                        isSaveVisible: false,

                        // getPermission?.add_allowed,
                        isSaveandNewVisible: false,
                      }}
                    >
                      <Grid container>
                        <Grid
                          spacing={1}
                          gap={0.5}
                          sx={{
                            display: "flex",
                            flexWrap: "wrap",
                            alignItems: "flex-end",
                          }}
                          // display={"flex"}
                          // justifyContent={"center"}
                          // alignItems={"center"}
                          // columnGap={0.2}
                        >
                          {segmentColValues?.tab_action_container?.columns
                            ?.btn_print?.column_visibility &&
                            getPermission?.print_allowed_allowed && (
                              <Tooltip arrow title={"Print"}>
                                <Button
                                  sx={{
                                    order:
                                      segmentColValues?.tab_action_container
                                        ?.columns?.btn_print
                                        ?.column_sequence_no,
                                    flex: "1 1 auto",
                                  }}
                                  loading={segmentProperties?.isprintLoading}
                                  size="sm"
                                  onClick={() => handleActionClick("PRINT")}
                                  startDecorator={
                                    <PrintIcon sx={{ ...iconSize_13px }} />
                                  }
                                  variant="soft"
                                  color="primary"
                                >
                                  {
                                    segmentColValues?.tab_action_container
                                      ?.columns?.btn_print
                                      ?.column_display_name_1
                                  }
                                </Button>
                              </Tooltip>
                            )}
                          {segmentColValues?.tab_action_container?.columns
                            ?.btn_item_wise_summary?.column_visibility && (
                            <Tooltip arrow title={"Item Wise Summary"}>
                              <Button
                                sx={{
                                  order:
                                    segmentColValues?.tab_action_container
                                      ?.columns?.btn_item_wise_summary
                                      ?.column_sequence_no,
                                  flex: "1 1 auto",
                                }}
                                size="sm"
                                loading={
                                  segmentProperties?.isitemWiseSummaryLoading
                                }
                                onClick={() =>
                                  handleActionClick("ITEM_WISE_SUMMARY")
                                }
                                startDecorator={
                                  <ReceiptIcon sx={{ ...iconSize_13px }} />
                                }
                                variant="soft"
                                color="primary"
                              >
                                {
                                  segmentColValues?.tab_action_container
                                    ?.columns?.btn_item_wise_summary
                                    ?.column_display_name_1
                                }
                              </Button>
                            </Tooltip>
                          )}
                          {segmentColValues?.tab_action_container?.columns
                            ?.btn_item_wise_rate_summary?.column_visibility && (
                            <Tooltip arrow title={"Item Wise Rate Summary"}>
                              <Button
                                sx={{
                                  order:
                                    segmentColValues?.tab_action_container
                                      ?.columns?.btn_item_wise_rate_summary
                                      ?.column_sequence_no,
                                  flex: "1 1 auto",
                                }}
                                size="sm"
                                loading={
                                  segmentProperties?.isitemWiseRateSummaryLoading
                                }
                                onClick={() =>
                                  handleActionClick("ITEM_WISE_RATE_SUMMARY")
                                }
                                startDecorator={
                                  <ReceiptIcon sx={{ ...iconSize_13px }} />
                                }
                                variant="soft"
                                color="primary"
                              >
                                {
                                  segmentColValues?.tab_action_container
                                    ?.columns?.btn_item_wise_rate_summary
                                    ?.column_display_name_1
                                }
                              </Button>
                            </Tooltip>
                          )}
                          {segmentColValues?.tab_action_container?.columns
                            ?.btn_bill_summary?.column_visibility && (
                            <ButtonGroup
                              sx={{
                                order:
                                  segmentColValues?.tab_action_container
                                    ?.columns?.btn_bill_summary
                                    ?.column_sequence_no,
                                flex: "1 1 auto",
                                "& .MuiMenuButton-root": {
                                  padding: 0,
                                },
                              }}
                              size="sm"
                              ref={anchorRef}
                              variant="solid"
                              color="primary"
                              aria-label="split button"
                            >
                              <Tooltip
                                arrow
                                title={options[selectedIndex].tooltip}
                              >
                                <Button
                                  sx={{
                                    flex: "1 1 auto",
                                  }}
                                  loading={segmentProperties?.isMenuLoading}
                                  onClick={() =>
                                    handleActionClick(
                                      options[selectedIndex].flag,
                                    )
                                  }
                                  startDecorator={options[selectedIndex].icon}
                                >
                                  {options[selectedIndex].label}
                                </Button>
                              </Tooltip>
                              <IconButton
                                sx={{
                                  "--IconButton-size": "1.65rem",
                                  minHeight: "unset",
                                }}
                                color="primary"
                                aria-controls={
                                  Buttonopen ? "split-button-menu" : undefined
                                }
                                aria-expanded={Buttonopen ? "true" : undefined}
                                aria-label="select merge strategy"
                                aria-haspopup="menu"
                                onMouseDown={() => {
                                  actionRef.current = () =>
                                    setButtonOpen(!Buttonopen);
                                }}
                                onKeyDown={() => {
                                  actionRef.current = () =>
                                    setButtonOpen(!Buttonopen);
                                }}
                                onClick={() => {
                                  actionRef.current?.();
                                }}
                              >
                                <ArrowDropDownIcon sx={{ ...iconSize_15px }} />
                              </IconButton>
                            </ButtonGroup>
                          )}
                          <Menu
                            open={Buttonopen}
                            onClose={() => setButtonOpen(false)}
                            anchorEl={anchorRef.current}
                            size="sm"
                          >
                            {options.map((option, index) => (
                              // <Tooltip arrow title={options[selectedIndex].tooltip}>
                              <MenuItem
                                key={option.code}
                                selected={index === selectedIndex}
                                onClick={(event) =>
                                  handleMenuItemClick(event, index)
                                }
                              >
                                <ListItemDecorator>
                                  {option.icon}
                                </ListItemDecorator>{" "}
                                {option.label}
                              </MenuItem>
                              // </Tooltip>
                            ))}
                          </Menu>
                          {segmentColValues?.tab_action_container?.columns
                            ?.btn_bill_breakup?.column_visibility && (
                            <Tooltip arrow title={"Bill Braekup"}>
                              <Button
                                sx={{
                                  order:
                                    segmentColValues?.tab_action_container
                                      ?.columns?.btn_bill_breakup
                                      ?.column_sequence_no,
                                  flex: "1 1 auto",
                                }}
                                size="sm"
                                onClick={() => {
                                  if (
                                    patient_detail !== null &&
                                    patient_detail !== undefined
                                  ) {
                                    setSegmentProperties({
                                      ...segmentProperties,
                                      issaveModelShow: true,
                                    });
                                  } else {
                                    toast.error("Please select admission no");
                                  }
                                }}
                                startDecorator={
                                  <ReceiptIcon sx={{ ...iconSize_13px }} />
                                }
                                variant="soft"
                                color="primary"
                              >
                                {
                                  segmentColValues?.tab_action_container
                                    ?.columns?.btn_bill_breakup
                                    ?.column_display_name_1
                                }
                              </Button>
                            </Tooltip>
                          )}
                          {Number(
                            patient_detail?.patient_encounter_id ??
                              patientDetail?.patient_encounter_id ??
                              0,
                          ) > 0 &&
                            profileMap?.["BMS_AUTO_BILLING"] === "Yes" &&
                            hasServiceItem === true && (
                              <Tooltip
                                arrow
                                title={
                                  lastAutoBillUpdatedOn
                                    ? `Last auto bill updated on: ${lastAutoBillUpdatedOn}`
                                    : "Re-Calculate Auto Bill"
                                }
                              >
                                <Button
                                  size="sm"
                                  color="success"
                                  loading={isReCalculatingAutoBill}
                                  onClick={handleReCalculateAutoBill}
                                  startDecorator={
                                    <AutorenewIcon sx={{ ...iconSize_13px }} />
                                  }
                                  variant="soft"
                                  sx={{
                                    order:
                                      (segmentColValues?.tab_action_container
                                        ?.columns?.btn_bill_breakup
                                        ?.column_sequence_no ?? 0) + 1,
                                    flex: "1 1 auto",
                                  }}
                                >
                                  Re-Calc Bill
                                </Button>
                              </Tooltip>
                            )}
                          {/* </Grid> */}
                        </Grid>
                      </Grid>
                    </ButtonContainer>
                  </Stack>
                </ActionContainer>
                <Grid
                  container
                  sx={{ ...containerSpacing1CSS }}
                  key={sectionProperty.sectionKey}
                >
                  <Grid xs={12} key={sectionProperty.sectionKey}>
                    {segmentColValues?.tab_patient_template?.tab_visibility && (
                      // <LayoutSet1 title={segmentColValues?.tab_patient_template?.tab_display_name_1}
                      //     widgetIcon={<Image width={20} height={20} alt="Patient" src="/images/patient_img.svg"></Image>}>
                      <LayoutSet2
                        sx={{ height: "unset", margin: "unset" }}
                        title={
                          Number(patientDetail?.patient_id) > 0
                            ? patientDetail?.patient_name
                            : "Patients Detail"
                        }
                        subtitle={
                          <>
                            {patientDetail?.admission_number && (
                              <React.Fragment>
                                <Tooltip arrow title={"Admission Number"}>
                                  <span style={{ fontWeight: "bold" }}>
                                    {patientDetail?.admission_number}
                                  </span>
                                </Tooltip>{" "}
                                ({" "}
                                <Tooltip arrow title={"Admission Date"}>
                                  <span style={{ fontWeight: "bold" }}>
                                    {patientDetail?.admission_date}
                                  </span>
                                </Tooltip>
                                )
                              </React.Fragment>
                            )}

                            {patientDetail?.customer_number && (
                              <>
                                {" | "}
                                <Tooltip arrow title={"Company Name"}>
                                  <Typography>
                                    <span style={{ fontWeight: "bold" }}>
                                      {patientDetail?.customer_name}
                                    </span>{" "}
                                    (
                                    <span style={{ fontWeight: "bold" }}>
                                      {patientDetail?.customer_number}
                                    </span>
                                    )
                                  </Typography>
                                </Tooltip>
                              </>
                            )}

                            {patientDetail?.bed_number && (
                              <>
                                {" | "}
                                <Tooltip
                                  arrow
                                  title={"Bed Number ( Category )"}
                                >
                                  <Typography>
                                    <span style={{ fontWeight: "bold" }}>
                                      {patientDetail?.bed_number}
                                    </span>{" "}
                                    (
                                    <span style={{ fontWeight: "bold" }}>
                                      {patientDetail?.facility_name}
                                    </span>
                                    )
                                  </Typography>
                                </Tooltip>
                              </>
                            )}
                          </>
                        }
                        widgetIcon={
                          patientDetail?.gender?.toUpperCase() == "MALE" ? (
                            <SVG_Male_Icon fontColor="#077263" />
                          ) : patientDetail?.gender?.toUpperCase() ==
                            "FEMALE" ? (
                            <SVG_Female_Icon fontColor="#077263" />
                          ) : !patientDetail?.gender ? (
                            <Image
                              width={20}
                              height={20}
                              alt="Patient"
                              src="/images/patient_img.svg"
                            />
                          ) : (
                            <Image
                              width={20}
                              height={20}
                              alt="Patient"
                              src="/images/patient_img.svg"
                            />
                          )
                        }
                      >
                        <Fds_patient_admitted_details_segment1
                          patient_encounter_id={
                            Number(props?.patient_encounter_id) || 0
                          }
                          // patient_encounter_id={
                          //   Number(patient_detail?.patient_encounter_id) > 0 ? patient_detail?.patient_encounter_id : Number(props?.patient_encounter_id)
                          // }
                          handleGetpatientDetail={handleGetpatientDetail}
                        ></Fds_patient_admitted_details_segment1>
                      </LayoutSet2>
                    )}
                  </Grid>
                  {viewMode === "department_wise" &&
                    segmentColValues?.tab_ipd_opd_department
                      ?.tab_visibility && (
                      <Grid
                        xs={12}
                        sx={{
                          order:
                            segmentColValues?.tab_ipd_opd_department
                              ?.tab_sequence_no,
                        }}
                      >
                        <Bms_ipd_opd_bill_departmemt_new_segment
                          billMode={billMode}
                          tab_ipd_opd_department={
                            segmentColValues?.tab_ipd_opd_department
                          }
                          ListData={ListData?.data}
                          loading={isListLoading || isListFetching}
                          patient_encounter_id={
                            patient_detail?.patient_encounter_id
                          }
                          onSelectionChange={handleSelectedBillingLineIds}
                          PackageMode={PackageMode}
                        ></Bms_ipd_opd_bill_departmemt_new_segment>
                      </Grid>
                    )}
                  {viewMode === "item_wise" &&
                    segmentColValues?.tab_ipd_opd_item?.tab_visibility && (
                      <Grid
                        xs={12}
                        sx={{
                          order:
                            segmentColValues?.tab_ipd_opd_item?.tab_sequence_no,
                        }}
                      >
                        {/* <Bms_ipd_opd_bill_item_wise_segment
                          billMode={billMode}
                          tab_ipd_opd_item={segmentColValues?.tab_ipd_opd_item}
                          ListData={ListData?.data}
                          loading={isListLoading || isListFetching}
                        ></Bms_ipd_opd_bill_item_wise_segment> */}
                        <Bms_ipd_opd_bill_item_wise_new_segment
                          billMode={billMode}
                          tab_ipd_opd_item={segmentColValues?.tab_ipd_opd_item}
                          ListData={ListData?.data}
                          loading={isListLoading || isListFetching}
                          patient_encounter_id={
                            patient_detail?.patient_encounter_id
                          }
                          onSelectionChange={handleSelectedBillingLineIds}
                          PackageMode={PackageMode}
                        ></Bms_ipd_opd_bill_item_wise_new_segment>
                      </Grid>
                    )}

                  {viewMode === "billdate_wise" &&
                    segmentColValues?.tab_ipd_opd_bill_date?.tab_visibility && (
                      <Grid
                        xs={12}
                        sx={{
                          order:
                            segmentColValues?.tab_ipd_opd_bill_date
                              ?.tab_sequence_no,
                        }}
                      >
                        {/* <Bms_ipd_opd_bill_date_wise_segment
                          billMode={billMode}
                          tab_ipd_opd_bill_date={
                            segmentColValues?.tab_ipd_opd_bill_date
                          }
                          ListData={ListData?.data}
                          loading={isListLoading || isListFetching}
                        ></Bms_ipd_opd_bill_date_wise_segment> */}
                        <Bms_ipd_opd_bill_date_wise_new_segment
                          billMode={billMode}
                          tab_ipd_opd_bill_date={
                            segmentColValues?.tab_ipd_opd_bill_date
                          }
                          ListData={ListData?.data}
                          loading={isListLoading || isListFetching}
                          patient_encounter_id={
                            patient_detail?.patient_encounter_id
                          }
                          onSelectionChange={handleSelectedBillingLineIds}
                          PackageMode={PackageMode}
                        ></Bms_ipd_opd_bill_date_wise_new_segment>
                      </Grid>
                    )}
                  {billMode === "only_ipd" &&
                    segmentColValues?.tab_ipd_hims_bill_detail
                      ?.tab_visibility && (
                      <Grid
                        xs={12}
                        sx={{
                          order:
                            segmentColValues?.tab_ipd_bill_detail
                              ?.tab_sequence_no,
                        }}
                      >
                        <Bms_ipd_hims_bill_detail_seg
                          tab_ipd_hims_bill_detail={
                            segmentColValues?.tab_ipd_hims_bill_detail
                          }
                          billAmount={
                            BillAmountData?.data ? BillAmountData?.data[0] : {}
                          }
                        ></Bms_ipd_hims_bill_detail_seg>
                      </Grid>
                    )}
                  {PharmacyBillAmountData && PharmacyBillAmountData?.data && (
                    <Grid
                      xs={12}
                      sx={{
                        order:
                          Number(
                            segmentColValues?.tab_ipd_bill_detail
                              ?.tab_sequence_no,
                          ) + 1,
                      }}
                    >
                      <Bms_ipd_pharmacy_bill_detail_seg
                        tab_ipd_pharmacy_bill_detail={
                          segmentColValues?.tab_ipd_hims_bill_detail
                        }
                        billAmount={
                          PharmacyBillAmountData?.data
                            ? PharmacyBillAmountData?.data[0]
                            : {}
                        }
                      ></Bms_ipd_pharmacy_bill_detail_seg>
                    </Grid>
                  )}
                  {/* {billMode === 'only_ipd' && ( */}
                  {/* {(billMode === 'only_ipd' && segmentColValues?.tab_ipd_pharmacy_bill_detail?.tab_visibility) && (
                                        <Grid xs={6}
                                            sx={{ order: segmentColValues?.tab_opd_bill_detail?.tab_sequence_no }}>
                                            <Bms_ipd_pharmacy_bill_detail_seg
                                                tab_ipd_pharmacy_bill_detail={segmentColValues?.tab_ipd_pharmacy_bill_detail}>
                                            </Bms_ipd_pharmacy_bill_detail_seg>
                                        </Grid>
                                    )} */}
                  {billMode === "with_opd" &&
                    segmentColValues?.tab_ipd_bill_detail?.tab_visibility && (
                      <Grid
                        xs={6}
                        sx={{
                          order:
                            segmentColValues?.tab_ipd_bill_detail
                              ?.tab_sequence_no,
                        }}
                      >
                        <Bms_ipd_bill_details_segment
                          tab_ipd_bill_detail={
                            segmentColValues?.tab_ipd_bill_detail
                          }
                        ></Bms_ipd_bill_details_segment>
                      </Grid>
                    )}
                  {/* {billMode === 'only_ipd' && ( */}
                  {billMode === "with_opd" &&
                    segmentColValues?.tab_opd_bill_detail?.tab_visibility && (
                      <Grid
                        xs={6}
                        sx={{
                          order:
                            segmentColValues?.tab_opd_bill_detail
                              ?.tab_sequence_no,
                        }}
                      >
                        <Bms_opd_bill_details_segment
                          tab_opd_bill_detail={
                            segmentColValues?.tab_opd_bill_detail
                          }
                        ></Bms_opd_bill_details_segment>
                      </Grid>
                    )}
                  {/* {(segmentColValues?.tab_ipd_opd_bill_detail?.tab_visibility &&
                                        <Grid xs={12}
                                            sx={{ order: segmentColValues?.tab_ipd_opd_bill_detail?.tab_sequence_no }}>
                                            <Bms_ipd_opd_total_amount_seg
                                                billMode={billMode}
                                                tab_ipd_opd_bill_detail={segmentColValues?.tab_ipd_opd_bill_detail}
                                            ></Bms_ipd_opd_total_amount_seg>
                                        </Grid>
                                    )} */}
                </Grid>
                {segmentColValues?.tab_bill_break_popup?.tab_visibility && (
                  <Grid
                    xs={12}
                    sx={{
                      order:
                        segmentColValues?.tab_bill_break_popup?.tab_sequence_no,
                    }}
                  >
                    {segmentProperties?.issaveModelShow && (
                      <Bms_ipd__opd_bill_breakup_popup
                        tab_bill_break_popup={
                          segmentColValues?.tab_bill_break_popup
                        }
                        patient_encounter_id={
                          patient_detail?.patient_encounter_id
                        }
                        billing_header_id={patientDetail?.billing_header_id}
                        onHandlePopupClose={onHandlePopupClose}
                      ></Bms_ipd__opd_bill_breakup_popup>
                    )}
                  </Grid>
                )}
              </Stack>
            </ErrorBoundary>
          </Stack>
        )}
      </FormProvider>
    </React.Fragment>
  );
};
export default React.memo(Bms_ipd_opd_bill_details_section);
Bms_ipd_opd_bill_details_section.displayName =
  "Bms_ipd_opd_bill_details_section";
