"use client";
import * as React from "react";
import {
  Button,
  Grid,
  Stack,
  Option,
  Card,
  Box,
  Tooltip,
  Typography,
  Chip,
  AutocompleteOption,
} from "@mui/joy";
import ActionContainer from "@acutech_CONTAINTER/ActionContainer";
import ButtonContainer from "@acutech_CONTAINTER/ButtonContainer";
import {
  containerSpacing1CSS,
  containerSpacing2CSS,
  headerStackFixed1CSS,
  headerStackFluid1CSS,
} from "@acutech_appearance/customStyle";
import { v4 as uuidv4 } from "uuid";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import CloseIcon from "@mui/icons-material/Close";
import SelectRF from "@acutech_lib/SelectRF";
import NavigatorContainer from "@acutech_CONTAINTER/NavigatorContainer";
import Bms_payment_return_navigator_segment from "./bms_payment_return_navigator_segment";
import { GetUserFormRuleEP } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/SYM_FormsRulesWEB";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { IPaymentReturnFormTabs } from "./Ibms_payment_return_segment";
import Loader1 from "../../../../_Layouts/Loader1";
import ReplayIcon from "@mui/icons-material/Replay";
import { SVG_Female_Icon, SVG_Male_Icon } from "../../../_Svgs/CustomSvg";
import {
  useFloating,
  autoUpdate,
  offset,
  flip,
  shift,
  useDismiss,
  useRole,
  useClick,
  useInteractions,
  FloatingFocusManager,
  FloatingArrow,
  arrow,
} from "@floating-ui/react";
import TextAreaRF from "@acutech_lib/TextAreaRF";
import { CustomPageLoadError } from "@acutech_utils/uErrors/CustomPageLoadError";
import { ErrorBoundary } from "react-error-boundary";
import Bms_return_details_segment from "./Bms_return_details_segment";
import DoneIcon from "@mui/icons-material/Done";
import { iconSize_15px } from "@acutech_appearance/iconSize";
import { IPaymentRef } from "../bms_money_receipts/bms_money_receipts_section";
import Fds_patient_registration_details_segment2 from "@acutech_modules/FDS/fds_templates/fds_patient_registration_details_segment2";
import Fds_patient_admitted_details_segment1, {
  IPatientTemplateRes1,
} from "@acutech_modules/FDS/fds_templates/fds_patient_admitted_details_segment1";
import { GetQuickCodesEP } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/sym_quick_codesWEB";
import {
  GetPaymentBillsEP,
  GetPaymentReturnDetailsEP,
  InsertUpdatePaymentReturnEP,
  UpdateCancelPaymentReturnEP,
} from "@acutech_WEP_FORMS/BMS/bms_paymentsWEB/bms_paymentsWEB";
import { toast } from "react-toastify";
import { GetSearchBillAgainstReceiptTypeEP } from "@acutech_WEP_GLOBAL/BMS/bms_receiptsWEB/bms_receiptsWEB";
import { IPatientRegDetailsTem1 } from "@acutech_modules/FDS/fds_templates/Ifds_patient_registration_details_segment";
import Image from "next/image";
import { AllCommunityModule, ModuleRegistry } from "ag-grid-community";
import LayoutSet2 from "../../../../_Layouts/LayoutSet2";
import { useRouter } from "next/navigation";
import { GetEmployeeListEP } from "@acutech_WEP_MASTER/EMS/ems_employee_listWEB/ems_employee_listWEB";
import { GetStatusValueEP } from "@acutech_WEP_GLOBAL/SYM/SYM_StatusWEB/SYM_StatusWEB";
import PatientSearchRF, {
  IRegistrationSearchReasult,
} from "@acutech_lib/PatientSearchRF";
import { ApiBaseAddress } from "../../../../../_app_config/acutech_system_config";
import { vGlobalAPIPath } from "@acutech_WEP/Base/baseEndPoints";
import { useAppSelector } from "@my_redux/hooks";
import { selectPageHeaderRd } from "@my_redux/features/HeaderRx/headerSlice";
import UpdateButtonContainer, {
  buttonCodes,
} from "@acutech_CONTAINTER/UpdateButtonContainer";
import {
  combineDateTime,
  FormatDateTIME,
  GlobalDateTimeFormat,
  isParseDateFormatter,
} from "@acutech_utils/appConstants";
import Bms_money_payment_return_bill_details_segment from "./bms_money_payment_return_bill_details_segment";
import { IGetProfileValuesEP } from "@acutech_WEP_GLOBAL/SYM/sym_profilesWEB/Isym_profilesWEB";
import { GetProfileValuesEP } from "@acutech_WEP_GLOBAL/SYM/sym_profilesWEB/sym_profilesWEB";
import CancelIcon from "@mui/icons-material/Cancel";
import { GetCommonValueEP } from "@acutech_WEP_GLOBAL/BMS/bms_commonsWEB/bms_commonsWEB";
import { IPermissionData } from "@acutech_WEP_GLOBAL/SYM/sym_user_permissionsWEB/Isym_user_permissionsWEB";
import PrintIcon from "@mui/icons-material/Print";
import { GetPaymentReturnDetailReportEP } from "@acutech_WEP/Report/BMS/bms_paymentsWEB/bms_paymentsWEB";
import { DefaultColorPalette } from "@mui/joy/styles/types";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";
import { vsCheckAutoComplete, vsCheckDiscription, vsCheckSelect } from "@acutech_utils/validationSchema";
import AutoCompleteRF from "@acutech_lib/AutoCompleteRF";
import { IEmployees1 } from "@acutech_WEP_GLOBAL/EMS/ems_employeesWEB/Iems_employeesWEB";
import { IQuickCode } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/Isym_quick_codesWEB";
import { GetEmployeesAgainstEmpTypeEP } from "@acutech_WEP_GLOBAL/EMS/ems_employeesWEB/ems_employees";
import Fds_patient_creditmemo_details_template_seg from "@acutech_modules/FDS/fds_templates/fds_patient_creditmemo_details_template_seg";
import Fds_patient_opd_details_template_seg from "@acutech_modules/FDS/fds_templates/fds_patient_opd_details_template_seg";
import { IGetMemoOPDDetails } from "@acutech_WEP_GLOBAL/FDS/fds_patient_detailsWEB/Ifds_patient_detailsWEB";
ModuleRegistry.registerModules([AllCommunityModule]);
export interface IPaymentDetails {
  status?: string;
  account_number?: string | number | null;
  bank_name?: string | number | null;
  payment_number?: number | null;
  balance_amount?: number;
  dt_payment_date_time?: Date | null;
  transaction_value?: string;
  transaction_org_id?: number;
  payment_mode?: string;
  payment_notes?: number | string;
  payment_amount?: number;
  on_account_amount?: number;
  unidentified_amount?: number;
  applied_amount?: number;
  sponsor_id?: number;
  sponsor_location_id?: number;
  txt_bank_name?: string;
  txt_branch_name?: string;
  bank_address?: string;
  instrument_number?: number;
  instrument_date?: Date | null;
  customer_name?: string;
  customer_address?: string;
  patient_id?: number;
  txt_reg_no?: string;
  cancel_status?: number | null | string;
  cancel_date?: Date | null;
  canceled_by?: string;
  Pay_for?: string;
  txt_bill_no?: string;
  billing_header_id?: number;
  txt_booking_no?: string;
  txt_casualty_no?: string;
  txt_services?: string;
  txt_corporate?: string;
  txt_remarks?: string;
  invoice_amt?: number;
  total_bill_amt?: number;
  dues_amt?: number;
  paid_amt?: number;
  tax_amt?: number;
  disc_amt?: number;
  line_after_desc?: string | number;
  charge_amt?: number;
  mou_disc_amt?: number;
  return_amount?: number;
  patient_paid_amt?: number;
  sponsor_paid_amt?: number;
  total_bill_actual?: number;
  round_off_actual?: number;
  total_round_actual_amount?: number;
  bill_amount_actual?: number;
  txt_admn_no?: string | null;
  ddl_deposite_to_id?: number | string;
  txt_card_number?: number | string;
  dt_expiry_date?: Date | null | number;
  swt_narration?: boolean;
  txt_narration_description?: string;
  tgl_reconcile_mode?: string;
  txt_upi_id?: number | string;
  txt_demand_draft_number?: string | number;
  payment_mode_id?: number;
  payment_bill_id?: number;
  memo_dues?: number
}

interface IPaymentReturnDefault {
  billing_header_id: number;
  patient_id: number;
  receipt_reference_id: string;
  tgl_payment_return_type: string;
  ddl_transaction_type: string;
  txt_bill_no: string;
  txt_adm_no: string;
  txt_reg_no: string;
  txt_booking_no: string;
  txt_casualty_no: string;
  txt_services: string;
  txt_memo_no: string;
  txt_internal_remark?: string;
  txt_remark?: string;
  ddl_mark_payment_status?: string;
  ddl_cancel_emp_id?: IEmployees1 | null;
  atc_search_result?: IRegistrationSearchReasult;
  ddl_cancellation_reason_codes?: string;
}


interface IPaymentSearchConfig {
  apiUrl: string;
  showmsg: string;
  flag: string;
  searchFlag: string;
  showOpdBillNoOption?: boolean;
  show_credit?: boolean;
}

const PAYMENT_SEARCH_CONFIGS: Record<string, IPaymentSearchConfig> = {
  OPD: {
    apiUrl: `${ApiBaseAddress}${vGlobalAPIPath}/v1/FDS/fds_patients/GetPatientQuickSearch?org_id=5&installation_id=1&top=10&flag=SUGGEST&reference_number=FOR_OPD_RETURN`,
    showmsg: "Bill Number",
    flag: "FOR_OPD_RETURN",
    searchFlag: "OPD_BILL_NUMBER",
    showOpdBillNoOption: true,
  },
  IPD: {
    apiUrl: `${ApiBaseAddress}${vGlobalAPIPath}/v1/FDS/fds_patients/GetPatientQuickSearch?org_id=5&installation_id=1&flag=SUGGEST&reference_number=FOR_IPD_RETURN`,
    showmsg: "Admission Number",
    flag: "FOR_IPD_RETURN",
    searchFlag: "admission",
  },
  reg: {
    apiUrl: `${ApiBaseAddress}${vGlobalAPIPath}/v1/FDS/fds_patients/GetPatientQuickSearch?org_id=5&installation_id=1&Flag=REGISTRATION`,
    showmsg: "UHID Number",
    flag: "FOR_NEW_ADMISSION",
    searchFlag: "registration",
  },
  creditMemo: {
    apiUrl: `${ApiBaseAddress}${vGlobalAPIPath}/v1/FDS/fds_patients/GetPatientQuickSearch?org_id=5&installation_id=1&top=10&flag=SUGGEST&reference_number=FOR_OPD_MEMO`,
    showmsg: "Memo Number",
    flag: "FOR_OPD_MEMO",
    searchFlag: "FOR_OPD_MEMO",
    show_credit: true,
  },
};

const getSearchFlagByPayType = (payType?: string): string => {
  return PAYMENT_SEARCH_CONFIGS[payType ?? ""]?.searchFlag ?? "all";
};

const geyFlagByPayType = (payType?: string): string => {
  return PAYMENT_SEARCH_CONFIGS[payType ?? ""]?.flag ?? "all";
};

const initValues: IPaymentReturnDefault = {
  patient_id: 0,
  billing_header_id: 0,
  receipt_reference_id: "",
  tgl_payment_return_type: "OPD",
  ddl_transaction_type: "AGAINST_BILL",
  txt_bill_no: "",
  txt_adm_no: "",
  txt_reg_no: "",
  txt_booking_no: "",
  txt_casualty_no: "",
  txt_services: "",
  txt_memo_no: "",
  txt_internal_remark: "",
  txt_remark: "",
  ddl_mark_payment_status: "CANCELLED",
  ddl_cancel_emp_id: null,
  atc_search_result: {
    search_flag: PAYMENT_SEARCH_CONFIGS.OPD.searchFlag,
    patient_details: null,
  },
  ddl_cancellation_reason_codes: ''
};

const PROFILE_VALUE_KEYS = [
  "MONEY_RETURN_BACK_TIME_RESTRICTION",
  "MONEY_RETURN_BACK_DATE_RESTRICTION",
];
interface IProps {
  payment_id?: number;
  pay_for?: string;
  billing_header_id?: number;
  userPermission: IPermissionData | undefined;
  admission_no?: string;
  billing_no?: string
}
interface IPaymnetListRef {
  getData: () => void;
}
export type IPaymentNewRef = {
  getData(): any;
  clearAll(): any;
  focusAmount(): any;
};
const VerticalStatusBox = React.memo(
  ({
    label,
    value = "15",
    color = "danger",
  }: {
    label?: string;
    value: string;
    color: DefaultColorPalette;
  }) => {
    return (
      <Stack>
        {label && label !== "" && (
          <Typography level="body-sm" fontWeight={600}>
            {label}
          </Typography>
        )}

        <Chip color={color} size="sm">
          {value === "Cancel" ? "Cancelled" : value}
        </Chip>
      </Stack>
    );
  }
);

VerticalStatusBox.displayName = "VerticalStatusBox";
const Bms_payment_return_section = React.forwardRef((props: IProps, ref) => {
  const queryClient = useQueryClient();
  const { SessionUser, isAuthLoading } = useCheckAuthentication();
  const { is_navigatior_open } = useAppSelector(selectPageHeaderRd);
  const navigatorProperty = !is_navigatior_open;
  const [paymentId, setPaymentId] = React.useState<number | null>(0);
  const [BillingId, setBillingId] = React.useState<number | null>(0);
  const [payFor, setPayFor] = React.useState<string>("");
  const [tamplateData, setTamplateData] = React.useState<
    IPatientTemplateRes1 | IPatientRegDetailsTem1 | IGetMemoOPDDetails | null
  >();
  const rPaymentListRef = React.useRef<IPaymnetListRef>(null);
  const paymentNewRef = React.useRef<IPaymentNewRef>(null);
  const formMethods = useForm({
    defaultValues: initValues,
  });
  const {
    handleSubmit,
    watch,
    setValue,
    clearErrors,
    reset,
    getValues,
    setFocus,
  } = formMethods;
  const watchPatientId = watch("patient_id");
  const watchBillHeaderId = watch("billing_header_id");
  const wtcTransactionType = watch("ddl_transaction_type");
  const atcresultsearch = watch("atc_search_result");
  const patient_detail = atcresultsearch?.patient_details;
  const toggle = watch("tgl_payment_return_type");
  const UpdateButtonRef = React.useRef(null);
  const [updateProperties, setupdateProperties] = React.useState({
    isDisable: false,
    isCancel: false,
    isEditing: false,
  });
  const [validProperties, setValidProperties] = React.useState({
    isAction: "",
    isValid: true,
  });


  const paymentSearchConfig = React.useMemo(() => {
    return PAYMENT_SEARCH_CONFIGS[toggle];
  }, [toggle]);
  React.useEffect(() => {
    debugger;
    const desiredFlag = getSearchFlagByPayType(toggle);
    const current = getValues("atc_search_result");
    if (current?.search_flag !== desiredFlag) {
      setValue("atc_search_result", {
        search_flag: desiredFlag,
        patient_details: current?.patient_details ?? null,
      });
    }
  }, [toggle]);
  console.log("toggle", toggle)

  const getRefFlag = React.useMemo(() => {

    const jsonFilter = {
      reference_flag: geyFlagByPayType(toggle)
    }
    return JSON.stringify(jsonFilter);
  }, [toggle])

  React.useEffect(() => {
    debugger;
    if (Number(props?.payment_id) > 0) {
      setPaymentId(Number(props?.payment_id));
    }
    if (props?.pay_for !== "") {
      setPayFor(props?.pay_for ?? "");
      setValue("tgl_payment_return_type", props?.pay_for ? props?.pay_for === "REG" ? "reg" : props?.pay_for : '');
    }
    if (props?.billing_header_id) {
      setBillingId(Number(props?.billing_header_id));
      setValue("billing_header_id", Number(props?.billing_header_id));
    }
    if ((props?.admission_no || props?.billing_no || tamplateData?.admission_number || tamplateData?.billing_number || tamplateData?.credit_memo_number
      || tamplateData?.opd_billing_number
    ) && props?.pay_for) {
      const billing_number = props?.billing_no || tamplateData?.opd_billing_number as string
      const admission_no = props?.admission_no || tamplateData?.admission_number
      const credit_no = tamplateData?.credit_memo_number
      const vPatient = {
        patient_id: tamplateData?.patient_id,
        patient_registration_date: "",
        registation_no: null,
        patient_name: null,
        gender: "",
        age: "",
        avtar: " ",
        reference_number:
          props?.pay_for === "OPD"
            ? billing_number
            : props?.pay_for === "creditMemo"
              ? credit_no
              : props?.pay_for === "IPD"
                ? admission_no
                : null,
        reference_date: "",
        reference_name: null,
        billing_header_id: props?.billing_header_id || BillingId,
      };
      setValue("atc_search_result", {
        search_flag: getSearchFlagByPayType(props?.pay_for),
        patient_details: vPatient as any,
      });
      if (props?.billing_no) {
        setValue("txt_bill_no", billing_number as string);
      }
      if (props?.admission_no) {
        setValue("txt_adm_no", admission_no as string);
      }
    }
  }, [props?.payment_id, props?.pay_for, props?.billing_header_id, props?.admission_no, props?.billing_no, tamplateData]);
  React.useEffect(() => {
    if (Number(paymentId) > 0) {
      setupdateProperties((prev) => ({
        ...prev,
        isDisable: true,
        isEditing: false,
      }));
    }
  }, [Number(paymentId)]);


  React.useEffect(() => {
    if (patient_detail && Number(paymentId) === 0) {
      if (
        props?.pay_for &&
        getValues("tgl_payment_return_type") === props?.pay_for
      ) {
        return;
      }
      if (toggle === "OPD" && patient_detail?.reference_number) {
        setSearchBillType(patient_detail?.reference_number);
        setValue("txt_bill_no", patient_detail?.reference_number);
        setValue("billing_header_id", patient_detail?.billing_header_id ?? 0);
        setValue("patient_id", patient_detail?.patient_id);
        router.push(
          `/BMS/bms_payment_return_cash?billing_header_id=${patient_detail?.billing_header_id}&pay_for=${"OPD"}`,
        );
      }
      if (toggle === "IPD" && patient_detail?.reference_number) {
        setSearchBillType(patient_detail?.reference_number);
        setValue("txt_adm_no", patient_detail?.reference_number);
        setValue("billing_header_id", patient_detail?.billing_header_id ?? 0);
        setValue("patient_id", patient_detail?.patient_id);
        router.push(
          `/BMS/bms_payment_return_cash?billing_header_id=${patient_detail?.billing_header_id}&pay_for=${"IPD"}`,
        );
      }
      if (toggle === "reg" && patient_detail?.registation_no) {
        setSearchBillType(patient_detail?.registation_no);
        setValue("txt_reg_no", patient_detail?.registation_no);
        setValue("patient_id", patient_detail?.patient_id);
      }
      if (toggle === "creditMemo" && patient_detail?.reference_number) {
        setSearchBillType(patient_detail?.reference_number);
        setValue("txt_memo_no", patient_detail?.reference_number);
        setValue("billing_header_id", patient_detail?.billing_header_id ?? 0);
        setValue("patient_id", patient_detail?.patient_id);
        router.push(
          `/BMS/bms_payment_return_cash?billing_header_id=${patient_detail?.billing_header_id}&pay_for=${"creditMemo"}`,
        );
      }
      setValue("patient_id", patient_detail?.patient_id);
      // setTimeout(() => {
      paymentNewRef.current?.focusAmount();
      // }, 200);
    } else if (patient_detail?.registation_no && Number(paymentId) > 0) {
      setValue("patient_id", patient_detail?.patient_id);
      if (toggle === "OPD") {
        setValue("txt_bill_no", patient_detail?.registation_no);
      } else if (toggle === "IPD") {
        setValue("txt_adm_no", patient_detail?.registation_no);
      } else if (toggle === "reg") {
        setValue("txt_reg_no", patient_detail?.registation_no);
      } else if (toggle === "creditMemo") {
        setValue("txt_memo_no", patient_detail?.registation_no);
      }
    } else if (!patient_detail && Number(paymentId) === 0) {
      setValue("txt_bill_no", "");
      setValue("txt_adm_no", "");
      setValue("txt_memo_no", "");
      setValue("billing_header_id", 0);
      setValue("patient_id", 0);
    }
    // setTimeout(() => {
    //   paymentNewRef.current?.focusAmount();
    // }, 200);
  }, [patient_detail, paymentId, props?.pay_for]);
  React.useEffect(() => {
    if (!patient_detail) {
      HandleOnNew();
      window.history.replaceState(null, "", window.location.pathname);
    }
  }, [patient_detail])
  // React.useEffect(() => {
  //   if (Number(BillingId) > 0) return;
  //   const run = async () => {
  //     setValue("txt_bill_no", "");
  //     setValue("txt_adm_no", "");
  //     setValue("txt_reg_no", "");
  //     setValue("txt_casualty_no", "");
  //     setValue("txt_services", "");
  //     setValue("txt_booking_no", "");

  //     if (toggle === "booking" || (toggle === "services" && paymentId === 0)) {
  //       setValue("ddl_transaction_type", "");
  //     }

  //     setValue("billing_header_id", 0);
  //     setValue("patient_id", 0);

  //     setValue("atc_search_result", {
  //       search_flag: "all",
  //       patient_details: null,
  //     });

  //     setTamplateData(null);

  //     if (paymentNewRef?.current?.clearAll) {
  //       await paymentNewRef.current.clearAll();
  //     }
  //   };

  //   run();
  // }, [toggle, paymentId, BillingId]);

  const paymentRef = React.useRef<IPaymentRef>(null);
  const [sectionProperty, setSectionProperties] = React.useState({
    isNewLoading: false,
    isSavingLoading: false,
    isprintLoading: false,
    sectionKey: uuidv4(),
  });
  const [transactionType, setTransactionType] = React.useState<string>("");

  const { data: reasonList } = useQuery({
    queryKey: ["BMS_RETURN_CANCELATION_REASON"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      const res = await GetQuickCodesEP(
        "BMS_RETURN_CANCELATION_REASON",
        true,
        5,
        1
      );
      return res?.data;
    },
  });

  const { data: employeeList } = useQuery({
    queryKey: ["employeeList", "Bms_return_cancellation_content"],
    queryFn: async () => {
      return await GetEmployeesAgainstEmpTypeEP(
        0,
        "",
        0,
        "DOC",
        0,
        "",
        "",
        true,
        5,
        1
      );
    },
  });

  const {
    data: getPaymentBills,
    refetch: refetchPaymentBills,
    isLoading: isPaymentloading,
  } = useQuery({
    enabled:
      wtcTransactionType === ""
        ? false
        : watchBillHeaderId > 0 || watchPatientId > 0,
    queryKey: ["getPaymentBillsKey", watchBillHeaderId, watchPatientId, wtcTransactionType],
    queryFn: async () => {
      const jsonFilter = {
        patient_id: watchPatientId,
      };
      return await GetPaymentBillsEP(
        wtcTransactionType === "AGAINST_REG_NO" ? 0 : watchBillHeaderId,
        JSON.stringify(jsonFilter),
        true,
        5,
        1,
      );
    },
  });

  const { data: getTransactionType } = useQuery({
    queryKey: ["getTransactionTypePaymentKey", transactionType],
    enabled: toggle !== "" || toggle !== null || toggle !== undefined,
    queryFn: async () => {
      return await GetQuickCodesEP(transactionType, true, 5, 1);
    },
  });

  const [searchBillType, setSearchBillType] = React.useState<string | null>(
    null,
  );
  const { data: GetDataType } = useQuery({
    queryKey: ["GetDataType", BillingId],
    enabled: Number(BillingId) > 0,
    queryFn: async () => {
      const json_filter = { billing_header_id: Number(BillingId) };
      return await GetCommonValueEP(
        "BILLING_DETAILS_BY_BILLID",
        true,
        5,
        1,
        JSON.stringify(json_filter),
      );
    },
  });
  React.useEffect(() => {
    debugger;
    if (!GetDataType?.data || Number(BillingId) === 0) return;
    if (GetDataType?.data !== null && Number(BillingId) > 0) {
      const Data = GetDataType?.data;
      const vPatient = {
        patient_id: Data?.patient_id ?? null,
        patient_registration_date: "",
        registation_no: null,
        patient_name: null,
        gender: "",
        age: "",
        avtar: " ",
        reference_number:
          Data?.billing_type === "OPD"
            ? Data?.billing_number
            : Data?.billing_type === "IPD"
              ? Data?.patient_admission_number
              : null,
        reference_date: "",
        reference_name: null,
        billing_header_id: Number(BillingId),
      };
      setValue("tgl_payment_return_type", Data?.billing_type ?? "");
      setValue("atc_search_result", {
        search_flag: getSearchFlagByPayType(Data?.billing_type),
        patient_details: vPatient as any,
      });
    }
  }, [GetDataType, BillingId]);
  const {
    data: GetSearchBillAgainstReceiptType,
    refetch: refetchSearchBillAgainst,
    isFetching: searchBillAgainstFeching,
  } = useQuery({
    queryKey: ["searchBillAgainstReceiptTypeKey", toggle, searchBillType],
    enabled: searchBillType !== null,
    queryFn: async () => {
      return await GetSearchBillAgainstReceiptTypeEP(
        toggle === "creditMemo" ? "credit_memo" : toggle,
        String(searchBillType),
        true,
      );
    },
  });

  const {
    data: getPaymentDetails,
    refetch: refetchPaymentDetails,
    isLoading: paymentLoading,
    isFetching: paymentFetching,
  } = useQuery({
    queryKey: [
      "getPaymentDetailsKey",
      watchBillHeaderId,
      Number(paymentId),
      Number(watchPatientId),
      // wtcTransactionType,
      // payFor
    ],
    enabled:
      Number(paymentId) > 0 ||
      // || wtcTransactionType !== '' || payFor !== '' ||
      Number(watchBillHeaderId) > 0,
    // ||
    // Number(watchPatientId) > 0,
    queryFn: async () => {
      const jsonFilter = {
        patient_id: watchPatientId,
      };
      const vData = await GetPaymentReturnDetailsEP(
        Number(paymentId),
        Number(watchBillHeaderId) ? Number(watchBillHeaderId) : 0,
        true,
        5,
        1,

        wtcTransactionType === "AGAINST_REG_NO" ||
          payFor === "reg" ||
          payFor === "REG"
          ? "REG"
          : "",
        wtcTransactionType === "AGAINST_REG_NO"
          ? JSON.stringify(jsonFilter)
          : "",
      );
      return vData?.data && vData?.data[0];
    },
  });

  const {
    isLoading: isprofileValueLoading,
    error: profileValueerror,
    data: profileValueData,
    isFetching: isprofileValueFetching,
    isError: isprofileValueError,
    refetch: profileValueref,
  } = useQuery<IGetProfileValuesEP[]>({
    queryKey: ["PaymentReturnProfileValuesKey"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      const res = await GetProfileValuesEP(PROFILE_VALUE_KEYS.join(","), true);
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

  React.useEffect(() => {
    debugger;
    if (getPaymentDetails && Number(paymentId) > 0) {
      const vPatient = {
        patient_id: getPaymentDetails?.patient_id,
        patient_registration_date: "",
        registation_no: getPaymentDetails?.patient_visitor_details?.ssn,
        patient_name:
          getPaymentDetails?.patient_visitor_details?.patient_visitor_name,
        gender: getPaymentDetails?.patient_visitor_details?.gender,
        age: getPaymentDetails?.patient_visitor_details?.age,
        avtar: " ",
        reference_number:
          getPaymentDetails?.Pay_for === "OPD"
            ? getPaymentDetails?.txt_bill_no
            : getPaymentDetails?.Pay_for === "IPD"
              ? getPaymentDetails?.txt_admn_no
              : getPaymentDetails?.Pay_for === "creditMemo"
                ? getPaymentDetails?.txt_bill_no
                : getPaymentDetails?.Pay_for === "reg"
                  ? getPaymentDetails?.txt_reg_no
                  : null,
        reference_date: "",
        reference_name: null,
        billing_header_id: getPaymentDetails?.billing_header_id,
      };
      const vValue = {
        patient_id: getPaymentDetails?.patient_id,
        registation_no: getPaymentDetails?.txt_reg_no,
        gender: getPaymentDetails?.patient_visitor_details?.gender,
        age: getPaymentDetails?.patient_visitor_details?.age,
        avtar: " ",
        patient_encounter_id: null,
        admission_number: null,
        patient_bed_id: null,
      };
      reset({
        tgl_payment_return_type: getPaymentDetails?.Pay_for || payFor,
        ddl_transaction_type:
          getPaymentDetails?.tgl_payment_return_type === "Against Bill"
            ? "AGAINST_BILL"
            : getPaymentDetails?.tgl_payment_return_type,
        // ddl_transaction_type: getPaymentDetails?.tgl_payment_return_type,
        atc_search_result: {
          search_flag: getSearchFlagByPayType(
            getPaymentDetails?.Pay_for || payFor,
          ),
          patient_details:
            // null,

            getPaymentDetails?.Pay_for === "reg" ? vValue : (vPatient as any),
        },
      });
      if (getPaymentDetails?.billing_header_id) {
        setValue("billing_header_id", getPaymentDetails?.billing_header_id);
      }
      if (getPaymentDetails?.tgl_payment_return_type) {
        setValue(
          "ddl_transaction_type",
          getPaymentDetails?.tgl_payment_return_type,
        );
      }
      if (getPaymentDetails?.patient_id) {
        setValue("patient_id", getPaymentDetails?.patient_id);
      }
    }
  }, [
    getPaymentDetails,
    paymentId,
    getPaymentDetails?.billing_header_id,
    getPaymentDetails?.patient_id,
    props?.pay_for
  ]);
  const headerId: number =
    GetSearchBillAgainstReceiptType?.data &&
    GetSearchBillAgainstReceiptType?.data[0]?.billing_header_id;
  const patientId: number =
    GetSearchBillAgainstReceiptType?.data &&
    GetSearchBillAgainstReceiptType?.data[0]?.patient_id;

  React.useEffect(() => {
    if (Number(headerId) > 0) {
      setValue("billing_header_id", Number(headerId) ?? 0);
    } else {
      setValue("billing_header_id", 0);
    }
    if (Number(patientId) > 0) {
      setValue("patient_id", Number(patientId));
    } else {
      setValue("patient_id", 0);
    }
  }, [GetSearchBillAgainstReceiptType?.data]);

  const mPaymentDetails = React.useMemo(() => {
    if (getPaymentDetails) {
      const vData: IPaymentDetails = getPaymentDetails;
      return {
        ...vData,
        txt_return_amount: vData.return_amount,
        dt_return_date_time: vData?.dt_payment_date_time,
      };
    }
  }, [getPaymentDetails]);

  const transactionTypeSer = [
    { id: 1, value: "Home Care Services" },
    { id: 2, value: "Clinical Services" },
  ];

  const router = useRouter();

  React.useEffect(() => {
    if (toggle === "IPD") {
      setTransactionType("BMS_TRANSACTION_TYP_IPD");
      setValue("billing_header_id", 0);
      setValue("patient_id", 0);
    }
    if (toggle === "OPD") {
      setTransactionType("BMS_TRANSACTION_TYP_OPD");
      setValue("billing_header_id", 0);
      setValue("patient_id", 0);
    }
    if (toggle === "reg") {
      setTransactionType("BMS_TRANSACTION_TYP_REG");
      setValue("billing_header_id", 0);
      setValue("patient_id", 0);
    }
    if (toggle === "booking") {
      setTransactionType("BMS_ADVANCE_BOOKING_TYPES");
      setValue("billing_header_id", 0);
      setValue("patient_id", 0);
    }
    if (toggle === "casualty") {
      setTransactionType("BMS_TRANSACTION_TYP_CASUALTY");
      setValue("billing_header_id", 0);
      setValue("patient_id", 0);
    }
    if (toggle === "creditMemo") {
      setTransactionType("BMS_TRANSACTION_TYP_OPD");
      setValue("billing_header_id", 0);
      setValue("patient_id", 0);
    }
    setFocus("tgl_payment_return_type");
  }, [toggle, transactionType]);

  React.useEffect(() => {
    if (
      toggle !== "booking" &&
      toggle !== "services" &&
      getTransactionType?.data &&
      getTransactionType?.data.length > 0
    ) {
      setValue(
        "ddl_transaction_type",
        getTransactionType?.data && getTransactionType?.data[0]?.code,
      );
    }
  }, [getTransactionType?.data]);
  const HandleOnNew = (async () => {
    setSectionProperties((prev) => ({
      ...prev,
      isNewLoading: true,
      sectionKey: uuidv4(),
    }));
    setTamplateData(null);
    setBillingId(null)
    setSearchBillType(null)
    setPaymentId(0);
    reset({ ...initValues });
    setValue("atc_search_result", {
      search_flag: getSearchFlagByPayType(initValues.tgl_payment_return_type),
      patient_details: null,
    });
    setPayFor("");
    setSearchBillType(null);
    await paymentNewRef?.current?.clearAll();
    setupdateProperties((prev) => ({
      ...prev,
      isDisable: false,
      isEditing: false,
    }));
    setSectionProperties((prev) => ({ ...prev, isNewLoading: false }));
    setFocus("tgl_payment_return_type");
  })
  const handleOnSubheaderButtonClick = async (flag: string) => {
    if (flag == "SAVE") {
      await handleOnNewSave();
      // const cResSaveData = await handleOnSave();
    }

    if (flag === "NEW") {
      HandleOnNew()
      window.history.replaceState(null, "", window.location.pathname);

    }
  };

  const handleOnSave = async () => {
    const vPaymentReturnDetails = getValues();
    //   console.log("vPaymentReturnDetails", vPaymentReturnDetails);

    const vData = await paymentRef?.current?.getData();
    const vEntry = vData ? vData.entryRef : null;
    const vCredit = vData ? vData.creditRef : null;
    const vCheck = vData ? vData.checkRef : null;
    const vUpi = vData ? vData.upiRef : null;
    const vDemadDraft = vData ? vData.demadDraftRef : null;
    const vNarration = vData ? vData.narrationRef : null;
    // const vReceiptDetails = getValues()
    const payment_return_ref_id = uuidv4();
    const getPaymentBills = {
      payment_return_ref_id: payment_return_ref_id,
      Pay_for: vPaymentReturnDetails?.tgl_payment_return_type,
      tgl_payment_return_type: vPaymentReturnDetails?.ddl_transaction_type,
      // ddl_transaction_type: vPaymentReturnDetails?.ddl_transaction_type,
      txt_bill_no: vPaymentReturnDetails?.txt_bill_no,
      txt_adm_no: vPaymentReturnDetails?.txt_adm_no,
      txt_reg_no: vPaymentReturnDetails?.txt_reg_no,
      txt_booking_no: vPaymentReturnDetails?.txt_booking_no,
      txt_casualty_no: vPaymentReturnDetails?.txt_casualty_no,
      txt_services: vPaymentReturnDetails?.txt_services,
      txt_memo_no: vPaymentReturnDetails?.txt_memo_no,
    };
    // // const check = vData.checkRef
    const jsonPaymentDetails = {
      payment_return_ref_id: payment_return_ref_id,
      payment_id: paymentId,
      payment_mode: "Cash",
      billing_header_id: watchBillHeaderId || getPaymentDetails?.billing_header_id || patient_detail?.billing_header_id || null,
      // toggle === "reg" && watchBillHeaderId > 0
      //   ? watchBillHeaderId
      //   : watchBillHeaderId > 0
      //     ? watchBillHeaderId
      //     : null,
      patient_id: watchPatientId,
      payment_details_ref_id: uuidv4(),
      ...vEntry,
      ...vCredit,
      ...vCheck,
      ...vUpi,
      ...vDemadDraft,
      ...vNarration,
    };
    console.log("getReceiptDetails", getPaymentBills, jsonPaymentDetails);

    const saveJson = {
      json_payment_bills: JSON.stringify([getPaymentBills]),
      json_payment_details: JSON.stringify([jsonPaymentDetails]),
      flag: toggle === "reg" ? "REG" : "",
      status: true,
      user_id: SessionUser?.user_id ?? 0,
      session_id: "",
      language_id: 0,
      location_id: 0,
      installation_id: 1,
      org_id: 5,
      json_filter: "",
    };
    console.log("saveJson", saveJson);
    try {
      setSectionProperties((prev) => ({ ...prev, isSavingLoading: true }));
      const res = await InsertUpdatePaymentReturnEP(saveJson);
      toast[res.action as "success"](res?.title);
      setSectionProperties((prev) => ({ ...prev, isSavingLoading: false }));
      if (res.action === "success") {
        if (res?.data?.payment_id > 0) {
          await rPaymentListRef?.current?.getData();
          await refetchPaymentDetails();
          await refetchPaymentBills();

          router.replace(
            `/BMS/bms_payment_return?payment_id=${res?.data?.payment_id}`,
          );
        }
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

  const handleOnNewSave = async () => {
    setSectionProperties((prev) => ({
      ...prev,
      isSavingLoading: true,
    }));
    const vPaymentReturnDetails = getValues();

    const vNewPayment = await paymentNewRef?.current?.getData();
    // console.log("vNewPayment", vNewPayment)
    if (
      vNewPayment === undefined ||
      vNewPayment === null ||
      vNewPayment.isValidated === false
    ) {
      setSectionProperties((prev) => ({
        ...prev,
        isSavingLoading: false,
      }));

      return;
    }

    const payment_return_ref_id = uuidv4();
    const getPaymentBills = {
      payment_return_ref_id: payment_return_ref_id,
      Pay_for: vPaymentReturnDetails?.tgl_payment_return_type,
      tgl_payment_return_type: vPaymentReturnDetails?.ddl_transaction_type,
      // ddl_transaction_type: vPaymentReturnDetails?.ddl_transaction_type,
      txt_bill_no: vPaymentReturnDetails?.txt_bill_no,
      txt_adm_no: vPaymentReturnDetails?.txt_adm_no,
      txt_reg_no: vPaymentReturnDetails?.txt_reg_no,
      txt_booking_no: vPaymentReturnDetails?.txt_booking_no,
      txt_casualty_no: vPaymentReturnDetails?.txt_casualty_no,
      txt_services: vPaymentReturnDetails?.txt_services,
      txt_memo_no: vPaymentReturnDetails?.txt_memo_no,
    };

    const jsonPaymentDetails = {
      ...vNewPayment?.params,
      dt_cheque_date: FormatDateTIME(vNewPayment?.params?.dt_cheque_date),
      dt_demand_draft_date: FormatDateTIME(
        vNewPayment?.params?.dt_demand_draft_date,
      ),
      dt_expiry_date: FormatDateTIME(vNewPayment?.params?.dt_expiry_date),
      dt_return_date_time: combineDateTime(
        vNewPayment?.params?.dt_received_date,
        vNewPayment?.params?.dt_received_time,
      ),
      txt_billing_amount: vNewPayment?.params?.txt_billing_amount,
      txt_paid_amount: vNewPayment?.params?.txt_paid_amount,
      txt_dues_amount: vNewPayment?.params?.txt_dues_amount,
      txt_return_amount: Number(vNewPayment?.params?.txt_amount) ?? null,
      tgl_reconcile_mode: "Auto",
      payment_mode: vNewPayment?.params?.ddl_mode_type,
      ddl_deposite_to: vNewPayment?.params?.ddl_deposite_to_id,
      payment_return_ref_id: payment_return_ref_id,
      patient_id: watchPatientId,
      payment_details_ref_id: uuidv4(),
      billing_header_id: watchBillHeaderId || getPaymentDetails?.billing_header_id || patient_detail?.billing_header_id || null,
      // toggle === "reg" && watchBillHeaderId > 0
      //   ? watchBillHeaderId
      //   : watchBillHeaderId > 0
      //     ? watchBillHeaderId
      //     : null,
      payment_id: paymentId,
      receipt_bill_id: 0,
    };
    const saveJson = {
      json_payment_bills: JSON.stringify([getPaymentBills]),
      json_payment_details: JSON.stringify([jsonPaymentDetails]),
      flag: toggle === "reg" ? "REG" : "",
      status: true,
      user_id: SessionUser?.user_id ?? 0,
      session_id: "",
      language_id: 0,
      location_id: 0,
      installation_id: 1,
      org_id: 5,
      json_filter: "",
    };
    console.log("saveJson", saveJson);
    try {
      setSectionProperties((prev) => ({ ...prev, isSavingLoading: true }));
      const res = await InsertUpdatePaymentReturnEP(saveJson);
      toast[res.action as "success"](res?.title);
      setSectionProperties((prev) => ({ ...prev, isSavingLoading: false }));
      if (res.action === "success") {
        if (res?.data?.payment_id > 0 && res?.data?.Pay_for !== "") {
          await rPaymentListRef?.current?.getData();
          setPaymentId(res?.data?.payment_id);
          setPayFor(res?.data?.Pay_for ?? "");
          await refetchPaymentDetails();
          await refetchPaymentBills();
          const newUrl = `/BMS/bms_payment_return_cash?payment_id=${res?.data?.payment_id}&pay_for=${res?.data?.Pay_for}`;
          window.history.replaceState(null, "", newUrl);
        }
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
  const handleOnSubheaderUpdateButtonClick = (
    flag: buttonCodes,
    value: string,
  ) => {
    if (flag === "UPDATE") {
      handleOnUpdateClick();
    }
  };
  const handleOnUpdateClick = async () => {
    setSectionProperties((prev) => ({
      ...prev,
      isSavingLoading: true,
    }));

    const vPaymentReturnDetails = getValues();

    const vNewPayment = await paymentNewRef?.current?.getData();
    if (
      vNewPayment === undefined ||
      vNewPayment === null ||
      vNewPayment.isValidated === false
    ) {
      setSectionProperties((prev) => ({
        ...prev,
        isSavingLoading: false,
      }));
      setupdateProperties((prev) => ({
        ...prev,
        isDisable: false,
        isEditing: true,
      }));
      return;
    }
    const payment_return_ref_id = uuidv4();
    const getPaymentBills = {
      payment_return_ref_id: payment_return_ref_id,
      Pay_for: vPaymentReturnDetails?.tgl_payment_return_type,
      tgl_payment_return_type: vPaymentReturnDetails?.ddl_transaction_type,
      // ddl_transaction_type: vPaymentReturnDetails?.ddl_transaction_type,
      txt_bill_no: vPaymentReturnDetails?.txt_bill_no,
      txt_adm_no: vPaymentReturnDetails?.txt_adm_no,
      txt_reg_no: vPaymentReturnDetails?.txt_reg_no,
      txt_booking_no: vPaymentReturnDetails?.txt_booking_no,
      txt_casualty_no: vPaymentReturnDetails?.txt_casualty_no,
      txt_services: vPaymentReturnDetails?.txt_services,
      txt_memo_no: vPaymentReturnDetails?.txt_memo_no,
      payment_bill_id: vNewPayment?.params?.payment_bill_id,
    };

    const jsonPaymentDetails = {
      ...vNewPayment?.params,
      dt_cheque_date: FormatDateTIME(vNewPayment?.params?.dt_cheque_date),
      dt_demand_draft_date: FormatDateTIME(
        vNewPayment?.params?.dt_demand_draft_date,
      ),
      dt_expiry_date: FormatDateTIME(vNewPayment?.params?.dt_expiry_date),
      dt_return_date_time: combineDateTime(
        vNewPayment?.params?.dt_received_date,
        vNewPayment?.params?.dt_received_time,
      ),
      txt_billing_amount: vNewPayment?.params?.txt_billing_amount,
      txt_paid_amount: vNewPayment?.params?.txt_paid_amount,
      txt_dues_amount: vNewPayment?.params?.txt_dues_amount,
      txt_return_amount: vNewPayment?.params?.txt_amount,
      tgl_reconcile_mode: "Auto",
      payment_mode: vNewPayment?.params?.ddl_mode_type,
      ddl_deposite_to: vNewPayment?.params?.ddl_deposite_to_id,
      payment_return_ref_id: payment_return_ref_id,
      patient_id: watchPatientId,
      payment_details_ref_id: uuidv4(),
      billing_header_id: watchBillHeaderId || getPaymentDetails?.billing_header_id || patient_detail?.billing_header_id || null,
      // toggle === "reg" && watchBillHeaderId > 0
      //   ? watchBillHeaderId
      //   : watchBillHeaderId > 0
      //     ? watchBillHeaderId
      //     : null,
      payment_id: paymentId,
      payment_bill_id: vNewPayment?.params?.payment_bill_id,
    };
    const saveJson = {
      json_payment_bills: JSON.stringify([getPaymentBills]),
      json_payment_details: JSON.stringify([jsonPaymentDetails]),
      flag: toggle === "reg" ? "REG" : "",
      status: true,
      user_id: SessionUser?.user_id ?? 0,
      session_id: "",
      language_id: 0,
      location_id: 0,
      installation_id: 1,
      org_id: 5,
      json_filter: "",
    };
    console.log("saveJson", saveJson);
    try {
      setSectionProperties((prev) => ({ ...prev, isSavingLoading: true }));
      const res = await InsertUpdatePaymentReturnEP(saveJson);
      toast[res.action as "success"](res?.title);
      if (res?.action === "success") {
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
        await rPaymentListRef?.current?.getData();
        await refetchPaymentDetails();
        await refetchPaymentBills();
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
        isSavingLoading: false,
      }));
    }
  };


  const onHandleItemClick = React.useCallback(
    (billing_header_id: number, patient_id: number, payment_type: string) => {
      setValue("patient_id", patient_id);
      setValue("billing_header_id", billing_header_id);
      setValue("ddl_transaction_type", payment_type);
      console.log("billing_header_id>>", billing_header_id, patient_id, payment_type);
    },
    [],
  );
  const [isOpen, setIsOpen] = React.useState(false);
  const [
    referenceElement,
    setReferenceElement,
  ] = React.useState<HTMLButtonElement | null>(null);
  const arrowRef = React.useRef(null);

  const { refs, floatingStyles, context } = useFloating({
    open: isOpen,
    // onOpenChange: setIsOpen,

    middleware: [
      offset(5),
      flip({
        fallbackAxisSideDirection: "end",
        padding: 5,
      }),
      shift({ padding: 5 }),
      arrow({
        element: arrowRef,
      }),
    ],
    whileElementsMounted: autoUpdate,
  });
  const click = useClick(context);
  const dismiss = useDismiss(context);
  const role = useRole(context);
  const { getReferenceProps, getFloatingProps } = useInteractions([
    click,
    dismiss,
    role,
  ]);
  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setIsOpen((prev) => !prev);
    setReferenceElement(event.currentTarget);
  };

  const handleClose = () => {
    setIsOpen(false);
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
    queryKey: ["paymentReturn"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      let res = await GetUserFormRuleEP("bms_payment_return");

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
      "paymentReturn",
      "Bms_payment_return_section",
      null,
      "System error message",
      "Custom",
      "Oh no! Something went wrong.",
    );
  }
  const segmentColValues:
    | IPaymentReturnFormTabs
    | undefined = React.useMemo(() => {
      const segmentValues: IPaymentReturnFormTabs = {};

      if (!isFormError && formData) {
        for (const [key, value] of Object.entries(formData)) {
          if (Array.isArray(value)) {
            for (const f_tabs of value) {
              segmentValues[
                (f_tabs.tab_internal_control_id as unknown) as "tab_payment_return_action_container"
              ] = f_tabs;

              for (const c_tabs of Object.entries(f_tabs)) {
                var ccl = new Map();
                if (Array.isArray(c_tabs[1])) {
                  for (const f_ccl of c_tabs[1]) {
                    ccl.set(f_ccl.column_internal_control_id, f_ccl);
                  }
                  if (segmentValues) {
                    segmentValues[
                      (f_tabs?.tab_internal_control_id as unknown) as "tab_payment_return_action_container"
                    ]!.columns = Object.fromEntries(ccl);
                  }
                }
              }
            }
          }
        }

        return {
          ...(segmentValues as IPaymentReturnFormTabs),
          column_form_rule_id: formData?.column_form_rule_id as Number,
          form_name: formData?.form_name as string,
          display_name: formData?.display_name as string,
        } as IPaymentReturnFormTabs;
      }
    }, [formData]);

  const {
    tabPaymentReturnViewAllowed,
    tabPatientViewAllowed,
    tabReturnViewAllowed,
    tabPaymentViewAllowed,
  } = React.useMemo(() => {
    const segmentList = props?.userPermission?.segment_list || [];

    const getViewAllowed = (code: string) =>
      segmentList.find(
        (segment: { segment_code?: string }) => segment.segment_code === code,
      )?.segment_view_allowed ?? false;

    return {
      tabPaymentReturnViewAllowed: getViewAllowed(
        "tab_payment_return_action_container",
      ),
      tabPatientViewAllowed: getViewAllowed("tab_patient_template"),
      tabReturnViewAllowed: getViewAllowed("tab_return_details"),
      tabPaymentViewAllowed: getViewAllowed("tab_payment_return_details_new"),
    };
  }, [props?.userPermission]);

  const { data: getMerkPaymentStatus } = useQuery({
    queryKey: ["markPaymentStatusAsKey"],
    enabled: Number(paymentId) > 0,
    refetchOnWindowFocus: false,
    queryFn: async () => {
      return await GetStatusValueEP("BMS_MARK_PAYMENT_STATUS");
    },
  });


  const handleGetpatientDetail = React.useCallback(
    (vData: IPatientTemplateRes1 | IPatientRegDetailsTem1) => {
      console.log("vData..", vData);
      if (
        toggle === "OPD" &&
        (!vData ||
          (Object.keys(vData).length === 0 && vData.constructor === Object))
      ) {
        setTamplateData(null);
      } else if (toggle === "IPD" && (!vData || vData?.patient_id === 0)) {
        setTamplateData(null);
      } else {
        setTamplateData(vData);
      }
    },
    [toggle, tamplateData],
  );

  const handleOnPaymentSatusOk = React.useCallback(
    async (vValue: IPaymentReturnDefault) => {


      const vJson = {
        payment_id: paymentId,
        ddl_cancel_emp_id: vValue?.ddl_cancel_emp_id?.employee_id,
        ddl_mark_payment_status: vValue?.ddl_mark_payment_status,
        txt_remark: vValue?.txt_remark,
        txt_internal_remark: vValue?.txt_internal_remark,
        cancelation_reason_codes: vValue?.ddl_cancellation_reason_codes,
        payment_bill_id: getPaymentDetails[0]?.payment_bill_id
      };
      console.log("vJson", vJson);
      const jsonPaymentReturnCancel = {
        json_cancel_payment: JSON.stringify([vJson]),
        flag: "",
        status: true,
        user_id: SessionUser?.user_id ?? 0,
        session_id: "",
        language_id: 0,
        location_id: 0,
        installation_id: 1,
        org_id: 5,
        json_filter: "",
      };
      try {
        setSectionProperties((prev) => ({ ...prev, isSavingLoading: true }));
        const res = await UpdateCancelPaymentReturnEP(jsonPaymentReturnCancel);
        toast[res.action as "success"](res?.title);
        if (res.action === "success") {
          if (res?.data?.payment_id > 0) {
            setIsOpen(false);
            await rPaymentListRef?.current?.getData();
            await refetchPaymentDetails();
            await refetchPaymentBills();
          }
        }
      } catch (error) {
        toast.error("something went wrong");
      }
      finally {
        setSectionProperties((prev) => ({ ...prev, isSavingLoading: false }));
      }
    }, [paymentId, SessionUser]);
  const onHandleSubmitClick = React.useCallback(async () => {
    await handleSubmit(
      (param: IPaymentReturnDefault) => {
        handleOnPaymentSatusOk(param);
      },
      (param: FieldErrors<IPaymentReturnDefault>) => {
        const fieldError = (Object.keys(
          param
        )[0] as unknown) as keyof FieldErrors<IPaymentReturnDefault>;
        toast.error(param[fieldError]?.message as string);
      }
    )();
  }, [handleOnPaymentSatusOk]);
  React.useEffect(() => {
    if (
      (props?.admission_no || props?.billing_no) &&
      props?.pay_for
    ) {
      const referenceNo =
        props?.pay_for === "OPD"
          ? props?.billing_no
          : props?.admission_no;

      setSearchBillType(referenceNo ?? "");
    }
  }, [props?.admission_no, props?.billing_no, props?.pay_for]);
  const Action_Columns =
    segmentColValues?.tab_payment_return_action_container?.columns;
  React.useEffect(() => {
    if (
      Action_Columns?.tgl_receipt_type?.column_default_value &&
      paymentId === 0 && !props?.pay_for
    ) {
      setValue(
        "tgl_payment_return_type",
        Action_Columns?.tgl_receipt_type?.column_default_value,
      );
    }
  }, [props?.pay_for, paymentId]);
  const getTransTypeList = React.useMemo(() => {
    const fValue = Action_Columns?.tgl_receipt_type?.column_filter_values;
    const filterOption: [{ label: string; code: string }] =
      fValue && fValue !== "" ? JSON.parse(fValue) : undefined;
    return filterOption;
  }, [Action_Columns?.tgl_receipt_type?.column_filter_values]);
  const getUrl = async (receiptDetails: any) => {
    let Pdfdata = await GetPaymentReturnDetailReportEP({
      web_page_url: "BMS/bms_payment_return_cash",
      payment_id: receiptDetails?.payment_id || paymentId || 0,
      web_page_id: 0,
      report_code: "PAYMENT_RETURN_PRINT",
      argument_one: "",
      flag: "",
      user_id: 0,
      status: true,
      org_id: 5,
      installation_id: 1,
      json_filter: '',
      location_id: 0,
    });

    return URL.createObjectURL(Pdfdata.body as Blob);
  };

  const onHandlePrintClick = async () => {
    try {
      setSectionProperties((prev) => ({ ...prev, isprintLoading: true }));
      const { data } = await refetchPaymentDetails();

      if (!data) {
        toast.error("Payment details not found");
        return;
      }
      let url = await getUrl(data);

      const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
      if (isMobile) {
        window.open(url, "_blank");
      } else {
        const printJS = await import("print-js").then((mod) => mod.default);
        printJS({ printable: url, type: "pdf" });
      }

      URL.revokeObjectURL(url);
    } catch (error) {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setSectionProperties((prev) => ({ ...prev, isprintLoading: false }));
    }
  };
  if (isFormLoading === true && isFormError === false) {
    return (
      <Loader1
        msg={isFormLoading === true ? "Loading..." : "Checking.."}
      ></Loader1>
    );
  }
  return (
    <FormProvider {...formMethods}>
      {isFormError ? (
        <Button
          sx={{ alignSelf: "center", my: 1, mx: 1 }}
          startDecorator={<ReplayIcon></ReplayIcon>}
          variant="soft"
          loading={isFormLoading || isFormFetching || isFormRefetching}
          color="warning"
          onClick={() => {
            setSectionProperties((prev) => ({ ...prev, sectionKey: uuidv4() }));
          }}
        >
          Reload
        </Button>
      ) : (
        <Grid
          xs={12}
          container
          sx={{
            flexDirection: "row",
            display: "flex",
            flexGrow: 1,
            m: 0,
            ...(!navigatorProperty ? containerSpacing1CSS : {}),
          }}
        >
          <Stack sx={{ flexDirection: "row", gap: "12px" }}>
            <ErrorBoundary fallback={<div>Something went wrong...!</div>}>
              <Grid
                xs={!navigatorProperty ? 3.5 : 12}
                sx={{ flexDirection: "column", display: "flex", m: 0, p: 0 }}
              >
                {/* <Stack sx={{ flexDirection: "column", gap: '12px' }}> */}
                {segmentColValues?.tab_payment_return_action_container
                  ?.tab_visibility && (
                    <ActionContainer
                      renderFilters={undefined}
                      renderMain={undefined}
                    >
                      <Stack
                        about="actionstack"
                        sx={
                          !navigatorProperty
                            ? headerStackFixed1CSS
                            : headerStackFluid1CSS
                        }
                      >
                        {/* <Box about="fluidbox" sx={headerBoxFluid1CSS}> */}
                        <Grid container sx={{ ...containerSpacing2CSS }}>
                          {Action_Columns?.tgl_receipt_type
                            ?.column_visibility && (
                              <Grid
                                xs={6}
                                md={!navigatorProperty ? 6 : 3}
                                lg={!navigatorProperty ? 6 : 3}
                              >
                                <SelectRF
                                  name={"tgl_payment_return_type"}
                                  disabled={Number(paymentId) > 0 ? true : false}
                                  label={
                                    Action_Columns?.tgl_receipt_type
                                      ?.column_display_name_1
                                  }
                                >
                                  {getTransTypeList?.map(
                                    (x: { label: string; code: string }) => (
                                      <Option key={x.code} value={x.code}>
                                        {x.label}
                                      </Option>
                                    ),
                                  )}
                                </SelectRF>
                              </Grid>
                            )}
                          {toggle !== "corporate" && toggle !== "" && (
                            <Grid
                              sm={6}
                              xs={6}
                              md={!navigatorProperty ? 6 : 4}
                            //  sx={{ display: !is_navigatior_open ? "unset" : "flex" }}
                            >
                              <SelectRF
                                name="ddl_transaction_type"
                                default={""}
                                disabled={
                                  toggle !== "booking" && toggle !== "services"
                                    ? true
                                    : false
                                }
                                label={
                                  Action_Columns?.ddl_opd_transaction_type
                                    ?.column_display_name_1
                                }
                              >
                                {toggle !== "corporate" &&
                                  toggle !== "services" &&
                                  getTransactionType &&
                                  getTransactionType?.data?.map(
                                    (
                                      x: {
                                        code: string;
                                        description: string;
                                      },
                                      index: number,
                                    ) => (
                                      <Option key={x?.code} value={x?.code}>
                                        {x?.description}
                                      </Option>
                                    ),
                                  )}

                                {toggle !== "corporate" &&
                                  toggle === "services" &&
                                  transactionTypeSer?.map(
                                    (data: { id: number; value: string }) => (
                                      <Option key={data.value} value={data.id}>
                                        {data.value}
                                      </Option>
                                    ),
                                  )}
                              </SelectRF>
                            </Grid>
                          )}


                          {paymentSearchConfig && (
                            <>
                              {navigatorProperty ? (
                                <Grid sm={12} xs={12} md={5}>
                                  <Box about="fluidbox">
                                    <Stack
                                      sx={{
                                        width: { xs: "auto", md: "290px !important" },
                                      }}
                                    >
                                      <PatientSearchRF
                                        apiFn={() => paymentSearchConfig.apiUrl}
                                        startdisabled={true}
                                        name="atc_search_result"
                                        showmsg={paymentSearchConfig.showmsg}
                                        label=""
                                        Flag={paymentSearchConfig.flag}
                                        show_opd_bill_no_option={paymentSearchConfig.showOpdBillNoOption}
                                        disabled={Number(paymentId) ? true : false}
                                        jsonFilter={getRefFlag}
                                        show_credit={paymentSearchConfig.show_credit}
                                      />
                                    </Stack>
                                  </Box>
                                </Grid>
                              ) : (
                                <Grid sm={12} xs={12} md={12}>
                                  <PatientSearchRF
                                    apiFn={() => paymentSearchConfig.apiUrl}
                                    startdisabled={true}
                                    name="atc_search_result"
                                    showmsg={paymentSearchConfig.showmsg}
                                    label=""
                                    show_opd_bill_no_option={paymentSearchConfig.showOpdBillNoOption}
                                    Flag={paymentSearchConfig.flag}
                                    disabled={Number(paymentId) ? true : false}
                                    jsonFilter={getRefFlag}
                                    show_credit={paymentSearchConfig.show_credit}
                                  />
                                </Grid>
                              )}
                            </>
                          )}
                        </Grid>
                        <Grid xs={12}>
                          <ButtonContainer
                            P_ButtonSet={{
                              isNewVisible: true,
                              isNewLoading: sectionProperty?.isNewLoading,
                              isSaveLoading: sectionProperty?.isSavingLoading,
                              isSaveVisible:
                                paymentId === 0 &&
                                  props?.userPermission?.add_allowed
                                  ? true
                                  : false,
                              //  (receiptId && receiptId > 0) ? false : true
                            }}
                            handleOnSubheaderButtonClick={
                              handleOnSubheaderButtonClick
                            }
                            sx={{
                              "& :first-child": {
                                justifyContent: !navigatorProperty
                                  ? "center"
                                  : "",
                                // gap: 0.5,
                                // flexShrink: 1
                              },
                            }}
                          >
                            {Number(paymentId) > 0 &&
                              props?.userPermission?.update_allowed && (
                                <UpdateButtonContainer
                                  sx={{
                                    isContainerSx: {
                                      flex: "0 0 auto",
                                      width: "auto",
                                      display: "inline-flex",
                                    },
                                  }}
                                  handleOnSubheaderButtonClick={
                                    handleOnSubheaderUpdateButtonClick
                                  }
                                  id={Number(paymentId)}
                                  P_ButtonSet={{
                                    isUpdateVisible:
                                      props?.userPermission?.update_allowed,
                                    isEditVisible:
                                      props?.userPermission?.add_allowed,
                                    isCancelVisible: false,
                                    // props?.userPermission?.cancel_allowed,
                                    isUpdateLoading:
                                      sectionProperty?.isSavingLoading,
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
                              )}

                            {Number(paymentId) > 0 && props?.userPermission?.print_allowed && (
                              <Tooltip arrow title={"Print"}>
                                <Button
                                  variant="soft" color="primary" size="sm"
                                  onClick={onHandlePrintClick}
                                  loading={sectionProperty?.isprintLoading}
                                //  / startDecorator={<PrintIcon />}
                                >
                                  {
                                    <PrintIcon />
                                  }
                                </Button>
                              </Tooltip>
                            )}
                            {getPaymentDetails?.status !== "Cancelled" &&
                              Number(paymentId) > 0 &&
                              props?.userPermission?.cancel_allowed &&
                              Action_Columns?.btn_cancel?.column_visibility && (
                                <>
                                  <Button
                                    onClick={handleClick}
                                    ref={refs.setReference}
                                    color="danger"
                                    startDecorator={<CancelIcon />}
                                  >
                                    {
                                      Action_Columns?.btn_cancel
                                        ?.column_display_name_1
                                    }
                                  </Button>
                                  {isOpen && (
                                    <FloatingFocusManager
                                      context={context}
                                      modal={false}
                                    >
                                      <div
                                        style={{
                                          zIndex: 999,
                                          ...floatingStyles,
                                          width: "250px",
                                        }}
                                        ref={refs.setFloating}
                                        // sx={{
                                        //     display: "flex", justifyContent: "center", position: "absolute", top: "40px",
                                        //     right: 0,
                                        //     alignItems: "center", zIndex: 99
                                        // }}

                                        {...getFloatingProps()}
                                      >
                                        <FloatingArrow
                                          ref={arrowRef}
                                          context={context}
                                          fill="#c7dff7"
                                        />
                                        <Card
                                          color="primary"
                                          variant="soft"
                                          sx={{
                                            paddingLeft: "20px",
                                            paddingRight: "20px",
                                            paddingBottom: "10px",
                                            paddingTop: "30px",
                                            overflow: "hidden",
                                          }}
                                        >
                                          <Grid container spacing={1}>
                                            {Action_Columns?.txt_internal_remark
                                              ?.column_visibility && (
                                                <Grid md={12}>
                                                  <TextAreaRF
                                                    isRequired={Action_Columns
                                                      ?.txt_internal_remark
                                                      ?.column_not_null}
                                                    name="txt_internal_remark"
                                                    rules={{ ...vsCheckDiscription("Internal Remark") }}
                                                    label={
                                                      Action_Columns
                                                        ?.txt_internal_remark
                                                        ?.column_display_name_1
                                                    }
                                                  ></TextAreaRF>
                                                </Grid>
                                              )}
                                            {Action_Columns?.txt_remark
                                              ?.column_visibility && (
                                                <Grid md={12}>
                                                  <TextAreaRF
                                                    name="txt_remark"
                                                    label={
                                                      Action_Columns?.txt_remark
                                                        ?.column_display_name_1
                                                    }
                                                  ></TextAreaRF>
                                                </Grid>
                                              )}

                                            <Grid xs={12}>
                                              <AutoCompleteRF<IEmployees1>
                                                name="ddl_cancel_emp_id"
                                                label={"Approved By"}
                                                rules={{ ...vsCheckAutoComplete("Approved By", true) }}
                                                isRequired={true}
                                                optionList={employeeList?.data ?? []}
                                                getOptionLabel={(option: IEmployees1) => `${option.employee_name}`}
                                                isOptionEqualToValue={(option: IEmployees1, value: IEmployees1) =>
                                                  option.employee_name === value.employee_name &&
                                                  option?.department_id === value?.department_id
                                                }
                                                // isVirtualization={true}
                                                slotProps={{
                                                  listbox: {
                                                    sx: {
                                                      padding: 0,
                                                    },
                                                  },
                                                }}
                                                renderOption={(propss: any, option: IEmployees1) => (
                                                  <AutocompleteOption {...propss} key={option.employee_id}>
                                                    {option.employee_name}
                                                  </AutocompleteOption>
                                                )}
                                                defaultValue={null}
                                              ></AutoCompleteRF>
                                            </Grid>

                                            <Grid xs={12}>
                                              <SelectRF
                                                name="ddl_cancellation_reason_codes"
                                                label={"Cancel Reason"}
                                                rules={{ ...vsCheckSelect("Cancel Reason") }}
                                                isRequired={true}
                                              >
                                                {reasonList?.map((data: IQuickCode) => (
                                                  <Option key={data.value} value={data.value}>
                                                    {data.description}
                                                  </Option>
                                                ))}
                                              </SelectRF>
                                            </Grid>

                                            {Action_Columns
                                              ?.ddl_mark_payment_status
                                              ?.column_visibility && (
                                                <Grid md={12}>
                                                  <SelectRF
                                                    name="ddl_mark_payment_status"
                                                    value={"CANCELLED"}
                                                    disabled
                                                    label={
                                                      Action_Columns
                                                        ?.ddl_mark_payment_status
                                                        ?.column_display_name_1
                                                    }
                                                  >
                                                    {getMerkPaymentStatus?.data?.map(
                                                      (
                                                        item: {
                                                          code: string;
                                                          value: string;
                                                        },
                                                        index: number,
                                                      ) => (
                                                        <Option
                                                          key={item?.code}
                                                          value={item?.code}
                                                        >
                                                          {item?.value}
                                                        </Option>
                                                      ),
                                                    )}
                                                  </SelectRF>
                                                </Grid>
                                              )}
                                            <Grid
                                              sm={12}
                                              sx={{
                                                display: "flex",
                                                justifyContent: "center",
                                                alignItems: "center",
                                              }}
                                              gap={1}
                                            >
                                              {Action_Columns?.btn_dismiss
                                                ?.column_visibility && (
                                                  <Button
                                                    size="sm"
                                                    color="danger"
                                                    variant="soft"
                                                    onClick={handleClose}
                                                    startDecorator={
                                                      <CloseIcon
                                                        sx={iconSize_15px}
                                                      />
                                                    }
                                                  >
                                                    {
                                                      Action_Columns?.btn_dismiss
                                                        ?.column_display_name_1
                                                    }
                                                  </Button>
                                                )}
                                              {Action_Columns?.btn_ok
                                                ?.column_visibility && (
                                                  <Button
                                                    startDecorator={
                                                      <DoneIcon
                                                        sx={iconSize_15px}
                                                      />
                                                    }
                                                    onClick={onHandleSubmitClick}
                                                  >
                                                    {
                                                      Action_Columns?.btn_ok
                                                        ?.column_display_name_1
                                                    }
                                                  </Button>
                                                )}
                                            </Grid>

                                            <Grid></Grid>
                                          </Grid>
                                        </Card>
                                      </div>
                                    </FloatingFocusManager>
                                  )}
                                </>
                              )}


                            {getPaymentDetails?.status === "Cancelled" &&
                              Number(paymentId) > 0 && (
                                <Tooltip
                                  title={
                                    "Cancel"
                                  }
                                  arrow
                                  color={"danger"}
                                >
                                  <Box pl={"5px"} pr={"10px"}>
                                    <VerticalStatusBox
                                      color="danger"
                                      value={"Cancel"}
                                    />
                                  </Box>
                                </Tooltip>
                              )}
                          </ButtonContainer>
                        </Grid>
                        {/* </Box> */}
                      </Stack>
                    </ActionContainer>
                  )}
                <Grid container key={sectionProperty.sectionKey}>
                  {(
                    // toggle === "OPD" ||
                    toggle === "reg") &&
                    tabPatientViewAllowed && (
                      <Grid
                        xs={12}
                        md={12}
                        sm={12}
                        sx={{ p: 0, mt: 1, flexGrow: 1 }} key={sectionProperty.sectionKey}
                      >
                        <LayoutSet2
                          title={
                            tamplateData
                              ? `${tamplateData?.patient_name || "Patient"} ${tamplateData?.registration_number
                                ? `(${tamplateData.registration_number})`
                                : ""
                              }`
                              : "Patient Details"
                          }
                          titleContainerSx={{
                            flexDirection: "column !important",
                          }}
                          titleSx={{
                            display: "flex !important",
                            flexGrow: 1,
                            "&.MuiTypography-root": { display: "flex" },
                          }}
                          subtitle={
                            tamplateData ? (
                              <Typography
                                sx={{ display: "block", fontSize: "0.7rem" }}
                              >
                                <Tooltip arrow title="Bill Type">
                                  <span>OPD : </span>
                                </Tooltip>

                                <Tooltip arrow title="Bill Date Time">
                                  <span>
                                    {isParseDateFormatter(tamplateData?.billing_date as Date, GlobalDateTimeFormat())}
                                    {/* {tamplateData?.registration_date_with_time
                                      ? tamplateData?.registration_date_with_time
                                      : ""} */}
                                  </span>
                                </Tooltip>

                                {mPaymentDetails?.txt_bill_no ? " | " : ""}

                                <Tooltip arrow title="Bill No">
                                  <span>
                                    {mPaymentDetails?.txt_bill_no || ""}
                                  </span>
                                </Tooltip>
                              </Typography>
                            ) : (
                              ""
                            )
                          }
                          widgetIcon={
                            tamplateData?.gender === "Male" ||
                              tamplateData?.gender === "MALE" ? (
                              <SVG_Male_Icon fontColor="#077263" />
                            ) : tamplateData?.gender === "Female" ||
                              tamplateData?.gender === "FEMALE" ? (
                              <SVG_Female_Icon fontColor="#077263" />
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
                          <Fds_patient_registration_details_segment2
                            forceSmallScreen={!navigatorProperty ? true : false}
                            patient_id={Number(watchPatientId)}
                            BillingHeaderId={Number(watchBillHeaderId) || Number(BillingId)}
                            // ref={rPatientRef}
                            handleGetpatientDetail={handleGetpatientDetail}
                          ></Fds_patient_registration_details_segment2>
                        </LayoutSet2>{" "}
                      </Grid>
                    )}
                  {toggle === "IPD" && tabPatientViewAllowed && (
                    <Grid
                      xs={12}
                      md={12}
                      sm={12}
                      sx={{ p: 0, mt: 1, flexGrow: 1 }} key={sectionProperty.sectionKey}
                    >
                      <LayoutSet2
                        title={
                          tamplateData
                            ? `${tamplateData?.patient_name || "Patient"} ${tamplateData?.registration_number
                              ? `(${tamplateData.registration_number})`
                              : ""
                            }`
                            : "Admission Details"
                        }
                        titleContainerSx={{
                          flexDirection: "column !important",
                        }}
                        titleSx={{
                          display: "flex !important",
                          flexGrow: 1,
                          "&.MuiTypography-root": { display: "flex" },
                        }}
                        // title={tamplateData && tamplateData?.patient_name ? tamplateData?.patient_name : "Admission Details"}
                        widgetIcon={
                          tamplateData?.gender === "Male" ||
                            tamplateData?.gender === "MALE" ? (
                            <SVG_Male_Icon fontColor="#077263" />
                          ) : tamplateData?.gender === "Female" ||
                            tamplateData?.gender === "FEMALE" ? (
                            <SVG_Female_Icon fontColor="#077263" />
                          ) : (
                            <Image
                              width={20}
                              height={20}
                              alt="Patient"
                              src="/images/patient_img.svg"
                            />
                          )
                        }
                        subtitle={
                          tamplateData ? (
                            <Typography
                              sx={{ display: "block", fontSize: "0.7rem" }}
                            >
                              <Tooltip arrow title="Bill Type">
                                <span>
                                  {" "}
                                  {tamplateData && toggle === "IPD"
                                    ? "IPD :"
                                    : ""}{" "}
                                </span>
                              </Tooltip>

                              <Tooltip arrow title="Admission Date Time">
                                <span>
                                  {tamplateData?.admission_date
                                    ? isParseDateFormatter(
                                      (tamplateData?.in_time as unknown) as Date,
                                      GlobalDateTimeFormat(),
                                    )
                                    : ""}
                                </span>
                              </Tooltip>

                              {tamplateData?.admission_number ? " | " : ""}

                              <Tooltip arrow title="Admision No">
                                <span>
                                  {tamplateData?.admission_number || ""}
                                </span>
                              </Tooltip>
                            </Typography>
                          ) : (
                            ""
                          )
                        }
                      >
                        <Fds_patient_admitted_details_segment1
                          // isPatientSectionVisible={false}
                          // isAdmissionSectionVisible={true}
                          // isAvtarSectionVisible={false}
                          forceSmallScreen={!navigatorProperty ? true : false}
                          isAddressSectionVisible={false}
                          patient_id={watchPatientId}
                          BillingHeaderId={Number(watchBillHeaderId) || Number(BillingId)}
                          handleGetpatientDetail={handleGetpatientDetail}
                        ></Fds_patient_admitted_details_segment1>
                      </LayoutSet2>
                    </Grid>
                  )}
                  {toggle === "creditMemo" && tabPatientViewAllowed && (
                    <Grid
                      xs={12}
                      md={12}
                      sm={12}
                      sx={{ p: 0, mt: 1, flexGrow: 1 }} key={sectionProperty.sectionKey}
                    >
                      {/* <LayoutSet2 sx={{ height: "unset", margin: "unset" }}
                        title={Number(tamplateData?.patient_id) > 0 ? tamplateData?.patient_name : "Patient Details"} */}
                      <LayoutSet2
                        title={
                          tamplateData
                            ? `${tamplateData?.patient_name || "Patient"} ${tamplateData?.registration_number
                              ? `(${tamplateData.registration_number})`
                              : ""
                            }`
                            : "Patient Details"
                        }
                        titleContainerSx={{
                          flexDirection: "column !important",
                        }}
                        titleSx={{
                          display: "flex !important",
                          flexGrow: 1,
                          "&.MuiTypography-root": { display: "flex" },
                        }}
                        subtitle={
                          tamplateData ? (
                            <Typography
                              sx={{ display: "block", fontSize: "0.7rem" }}
                            >
                              <Tooltip arrow title="Bill Type">
                                <span>OPD : </span>
                              </Tooltip>

                              <Tooltip arrow title="Bill Date Time">
                                <span>
                                  {isParseDateFormatter(tamplateData?.credit_billing_date as Date, GlobalDateTimeFormat())}
                                  {/* {tamplateData?.registration_date_with_time
                                      ? tamplateData?.registration_date_with_time
                                      : ""} */}
                                </span>
                              </Tooltip>

                              {tamplateData?.credit_memo_number ? " | " : ""}

                              <Tooltip arrow title="Bill No">
                                <span>
                                  {tamplateData?.credit_memo_number}
                                </span>
                              </Tooltip>
                            </Typography>
                          ) : (
                            ""
                          )
                        }

                        widgetIcon={(tamplateData?.gender?.toUpperCase() == "MALE") ? (<SVG_Male_Icon fontColor="#077263" />) : (tamplateData?.gender?.toUpperCase() == "FEMALE") ? (
                          <SVG_Female_Icon fontColor="#077263" />) : (!tamplateData?.gender) ? (<Image width={20} height={20} alt="Patient" src="/images/patient_img.svg" />) : (<Image width={20} height={20} alt="Patient" src="/images/patient_img.svg" />)}
                      >

                        <Fds_patient_creditmemo_details_template_seg
                          forceSmallScreen={!navigatorProperty ? true : false}
                          // billing_header_id={4343}
                          billing_header_id={Number(watchBillHeaderId) || Number(BillingId)}
                          handleGetpatientDetail={handleGetpatientDetail}
                        />
                      </LayoutSet2>
                    </Grid>
                  )}
                  {toggle === "OPD" && tabPatientViewAllowed && (
                    <Grid
                      xs={12}
                      md={12}
                      sm={12}
                      sx={{ p: 0, mt: 1, flexGrow: 1 }} key={sectionProperty.sectionKey}
                    >
                      <LayoutSet2
                        title={
                          tamplateData
                            ? `${tamplateData?.patient_name || "Patient"} ${tamplateData?.registration_number
                              ? `(${tamplateData.registration_number})`
                              : ""
                            }`
                            : "Patient Details"
                        }
                        titleContainerSx={{
                          flexDirection: "column !important",
                        }}
                        titleSx={{
                          display: "flex !important",
                          flexGrow: 1,
                          "&.MuiTypography-root": { display: "flex" },
                        }}
                        subtitle={
                          tamplateData ? (
                            <Typography
                              sx={{ display: "block", fontSize: "0.7rem" }}
                            >
                              <Tooltip arrow title="Bill Type">
                                <span>OPD : </span>
                              </Tooltip>

                              <Tooltip arrow title="Bill Date Time">
                                <span>
                                  {isParseDateFormatter(tamplateData?.opd_billing_date as Date, GlobalDateTimeFormat())}
                                  {/* {tamplateData?.registration_date_with_time
                                      ? tamplateData?.registration_date_with_time
                                      : ""} */}
                                </span>
                              </Tooltip>

                              {tamplateData?.opd_billing_number ? " | " : ""}

                              <Tooltip arrow title="Bill No">
                                <span>
                                  {tamplateData?.opd_billing_number}
                                </span>
                              </Tooltip>
                            </Typography>
                          ) : (
                            ""
                          )
                        }
                        widgetIcon={(tamplateData?.gender?.toUpperCase() == "MALE") ? (<SVG_Male_Icon fontColor="#077263" />) : (tamplateData?.gender?.toUpperCase() == "FEMALE") ? (
                          <SVG_Female_Icon fontColor="#077263" />) : (!tamplateData?.gender) ? (<Image width={20} height={20} alt="Patient" src="/images/patient_img.svg" />) : (<Image width={20} height={20} alt="Patient" src="/images/patient_img.svg" />)}
                      >

                        <Fds_patient_opd_details_template_seg
                          forceSmallScreen={!navigatorProperty ? true : false}
                          // billing_header_id={4343}
                          billing_header_id={Number(watchBillHeaderId) || Number(BillingId)}
                          handleGetpatientDetail={handleGetpatientDetail}
                        />
                      </LayoutSet2>
                    </Grid>
                  )}
                  {segmentColValues?.tab_payment_return_details_new
                    ?.tab_visibility &&
                    tabPaymentViewAllowed && (
                      <Grid xs={12} md={12} sm={12} sx={{ p: 0, mt: 1 }} key={sectionProperty.sectionKey}>
                        <Bms_money_payment_return_bill_details_segment

                          isLoading={paymentFetching || paymentLoading}
                          ref={paymentNewRef}
                          profileMap={profileMap}
                          toogleType={toggle}
                          updateProperties={updateProperties?.isDisable}
                          paymentId={Number(paymentId) ?? 0}
                          watchBillHeaderId={watchBillHeaderId}
                          // handleOnNewSave={handleOnNewSave}
                          mPaymentreturnDetails={getPaymentDetails}
                          navigatorProperty={navigatorProperty}
                          tab_payment_return_details_new={
                            segmentColValues?.tab_payment_return_details_new
                          }
                        />
                      </Grid>
                    )}

                  {/* {segmentColValues?.tab_reconcile_transaction?.tab_visibility && toggle && Number(receiptId) > 0 && (
                  <Grid xs={12} md={12} sm={12}>
                    <Bms_money_receipt_reconcile_transaction_segment
                      tab_reconcile_transaction={segmentColValues?.tab_reconcile_transaction}
                      billingHeaderId={Number(watchBillHeaderId)}
                      receiptId={Number(receiptId)}
                      getMoneyReceiptDetails={getMoneyReceiptDetails}
                      receipt_number={getMoneyReceiptDetails ? getMoneyReceiptDetails?.receipt_number : ""}
                    ></Bms_money_receipt_reconcile_transaction_segment>
                  </Grid>
                )} */}
                </Grid>
                {/* </Stack> */}
              </Grid>
            </ErrorBoundary>

            <Grid xs={8.5} sx={{ display: "flex", m: 0, p: 0 }}>
              <NavigatorContainer
                formControlSx={{
                  backgroundColor: "white",
                  background: "white",
                  border: "none",
                }}
                maxWidth="850px"
              // maxWidth="830px"
              // minWidth="820px"
              // maxWidth="var(--Navigator-maxWidth,900px)"
              // minWidth="var(--Navigator-minWidth,830px)"
              // height="100vh"
              >
                <ErrorBoundary fallback={<div>Something went wrong...!</div>}>
                  {/* < Grid xs={12} container
                  sx={{
                    // height: "100vh",
                    flexDirection: "column",
                    // width: "100%",
                    margin: 0,
                  }}
                > */}
                  <Grid
                    xs={12}
                    sx={{
                      // flex: "0 0 62.5%",
                      // overflow: "hidden",
                      height: "59.5vh",
                      p: 0,
                      m: 0,
                    }}
                  >
                    <Bms_payment_return_navigator_segment
                      getTransTypeList={getTransTypeList}
                      onHandleItemClick={onHandleItemClick}
                      paymentId={Number(paymentId)}
                      ref={rPaymentListRef}
                    ></Bms_payment_return_navigator_segment>
                  </Grid>
                  {segmentColValues?.tab_reciept_details?.tab_visibility &&
                    tabReturnViewAllowed && (
                      <Grid
                        xs={12}
                        sx={{
                          // flex: "0 0 37.5%",
                          // overflow: "auto",
                          height: "30.5vh",
                          pr: 0,
                          mr: 0,
                          pl: 0,
                          ml: 0,
                        }}
                        key={sectionProperty.sectionKey}
                      >
                        {/* <Box marginTop={"10px"}> */}
                        <Bms_return_details_segment
                          getPaymentBills={getPaymentBills?.data}
                          isPaymentloading={isPaymentloading}
                          tab_return_details={
                            segmentColValues?.tab_reciept_details
                          }
                        />
                        {/* </Box> */}
                      </Grid>
                    )}
                  {/* </Grid> */}
                </ErrorBoundary>
              </NavigatorContainer>
            </Grid>
          </Stack>
        </Grid>
      )}
    </FormProvider>
  );
});

export default React.memo(Bms_payment_return_section);
Bms_payment_return_section.displayName = "Bms_payment_return_section";