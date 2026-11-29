"use client";
import * as React from "react";
import {
  Button,
  Grid,
  Stack,
  Option,
  Card,
  IconButton,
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
import InputRF from "@acutech_lib/InputRF";
import CloseIcon from "@mui/icons-material/Close";
import DoneIcon from "@mui/icons-material/Done";
import { ApiBaseAddress } from "../../../../../_app_config/acutech_system_config";
import { vGlobalAPIPath } from "@acutech_WEP/Base/baseEndPoints";
import Bms_money_receipt_reconcile_transaction_segment from "./bms_money_receipt_reconcile_transaction_segment";
import SelectRF from "@acutech_lib/SelectRF";
import NavigatorContainer from "@acutech_CONTAINTER/NavigatorContainer";
import ReplayIcon from "@mui/icons-material/Replay";
import SearchIcon from "@mui/icons-material/Search";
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
  arrow,
  FloatingArrow,
  FloatingPortal,
} from "@floating-ui/react";
import TextAreaRF from "@acutech_lib/TextAreaRF";
import Bms_money_receipts_navigator_segment from "./bms_money_receipts_navigator_segment";
import { GetUserFormRuleEP } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/SYM_FormsRulesWEB";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { IMoneyReceiptFormTabs } from "./Ibms_money_receipts_segment";
import Loader1 from "../../../../_Layouts/Loader1";
import { CustomPageLoadError } from "@acutech_utils/uErrors/CustomPageLoadError";
import { ErrorBoundary } from "react-error-boundary";
import ClearAllIcon from "@mui/icons-material/ClearAll";
import Hcs_sponsor_details_template_segment from "@acutech_modules/HCS/hcs_templates/hcs_sponsor_details_template_segment";
import Fds_patient_registration_details_segment2 from "@acutech_modules/FDS/fds_templates/fds_patient_registration_details_segment2";
import Fds_patient_admitted_details_segment1, {
  IPatientTemplateRes1,
} from "@acutech_modules/FDS/fds_templates/fds_patient_admitted_details_segment1";
import Bms_receipts_details_segment from "./bms_receipts_details_segment";
import { IPaymentReceivedDefaultValue } from "../bms_payment_mode/bms_payment_entry_segment";
import {
  IChequeDefaultValue,
  ICreditDebitDefaultValue,
  IDemandDraftDefaultValue,
  IUpiDefaultValue,
} from "../bms_payment_mode/ibms_payment_mode";
import { INarrationDefaultValue } from "../bms_payment_mode/bms_payment_mode_narration_segment";
import Bms_money_receipt_sponser_details_segment from "./bms_money_receipt_sponser_details_segment";
import { GetSearchBillAgainstReceiptTypeEP } from "@acutech_WEP_GLOBAL/BMS/bms_receiptsWEB/bms_receiptsWEB";
import { GetQuickCodesEP } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/sym_quick_codesWEB";
import {
  GetMoneyReceiptDetailsEP,
  GetReceiptBillsEP,
  InsertUpdateMoneyReceiptEP,
  UpdateCancelMoneyReceiptEP,
} from "@acutech_WEP_FORMS/BMS/bms_receiptsWEB/bms_receiptsWEB";
import { toast } from "react-toastify";
import { SVG_Female_Icon, SVG_Male_Icon } from "../../../_Svgs/CustomSvg";
import Image from "next/image";
import { IPatientRegDetailsTem1 } from "@acutech_modules/FDS/fds_templates/Ifds_patient_registration_details_segment";
import { AllCommunityModule, ModuleRegistry } from "ag-grid-community";
import LayoutSet2 from "../../../../_Layouts/LayoutSet2";
import { GetEmployeeListEP } from "@acutech_WEP_MASTER/EMS/ems_employee_listWEB/ems_employee_listWEB";
import { GetStatusValueEP } from "@acutech_WEP_GLOBAL/SYM/SYM_StatusWEB/SYM_StatusWEB";
import PatientSearchRF, {
  IRegistrationSearchReasult,
} from "@acutech_lib/PatientSearchRF";
import Bms_money_receipt_bill_details from "./bms_money_receipt_bill_details";
import { useAppSelector } from "@my_redux/hooks";
import { selectPageHeaderRd } from "@my_redux/features/HeaderRx/headerSlice";
import {
  combineDateTime,
  FormatDateTIME,
  GlobalDateTimeFormat,
  isParseDateFormatter,
} from "@acutech_utils/appConstants";
import UpdateButtonContainer, {
  buttonCodes,
} from "@acutech_CONTAINTER/UpdateButtonContainer";
import { GetUserPermissionEP } from "@acutech_WEP_GLOBAL/SYM/sym_user_permissionsWEB/sym_user_permissionsWEB";
import { IGetProfileValuesEP } from "@acutech_WEP_GLOBAL/SYM/sym_profilesWEB/Isym_profilesWEB";
import { GetProfileValuesEP } from "@acutech_WEP_GLOBAL/SYM/sym_profilesWEB/sym_profilesWEB";
import CancelIcon from "@mui/icons-material/Cancel";
import { GetCommonValueEP } from "@acutech_WEP_GLOBAL/BMS/bms_commonsWEB/bms_commonsWEB";
import PrintIcon from "@mui/icons-material/Print";
import { IPermissionData } from "@acutech_WEP_GLOBAL/SYM/sym_user_permissionsWEB/Isym_user_permissionsWEB";
import { GetMoneyReceiptDetailReportEP } from "@acutech_WEP/Report/BMS/bms_receiptsWEB/bms_receiptsWEB";
import { DefaultColorPalette } from "@mui/joy/styles/types";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";
import { GetEmployeesAgainstEmpTypeEP } from "@acutech_WEP_GLOBAL/EMS/ems_employeesWEB/ems_employees";
import { vsCheckAutoComplete, vsCheckDiscription, vsCheckSelect } from "@acutech_utils/validationSchema";
import { IEmployees1 } from "@acutech_WEP_GLOBAL/EMS/ems_employeesWEB/Iems_employeesWEB";
import { IQuickCode } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/Isym_quick_codesWEB";
import AutoCompleteRF from "@acutech_lib/AutoCompleteRF";
import ConfirmDialog from "@acutech_LAYOUTS/ConfirmDialog";
import { useRouter } from "next/navigation";
import Fds_patient_opd_details_template_seg from "@acutech_modules/FDS/fds_templates/fds_patient_opd_details_template_seg";
ModuleRegistry.registerModules([AllCommunityModule]);

export interface ImSponserDetails {
  sponsor_id?: number | null;
  ddl_location_id?: number;
  ddl_sponsor_name_id?: number | null;
  ddl_type_id?: number | null;
  ddl_tpa_id?: number | null;
}
export interface IMReceiptDetails {
  receipt_bill_id?: number | null;
  receipt_mode_id?: number | null;
  ddl_deposite_to_id?: number;
  dt_cheque_date?: Date | null;
  cheque_number?: string;
  status?: string;
  transaction_value?: string;
  bank_name?: string | number | null;
  account_number?: string | number | null;
  balance_amount?: number;
  txt_admn_no?: number;
  receipt_number?: string;
  dt_received_date_time?: Date | null;
  tgl_receipt_type?: string;
  transaction_org_id?: number;
  electronic_payment_id?: number | null;
  receipt_mode?: string | null;
  instrument_number?: string;
  instrument_date?: Date | null;
  receipt_notes?: number | null;
  txt_received_amount?: number;
  on_account_amount?: number;
  unidentified_amount?: number | null;
  applied_amount?: number;
  sponsor_id?: number | null;
  sponsor_location_id?: number | null;
  customer_bank_id?: number | null;
  txt_bank_name?: string;
  txt_branch_name?: number | null;
  issue_instrument_type?: number | null;
  issue_instrument_amount?: number | null;
  issue_instrument_number?: number | null;
  issue_instrument_date?: number | null;
  customer_name?: number | null;
  customer_address?: number | null;
  patient_id?: number;
  txt_reg_no?: string;
  cancel_status?: number | null;
  cancel_date?: number | null;
  canceled_by?: number | null;
  Pay_for?: number | null;
  txt_bill_no?: string;
  verification_number?: number | null;
  all_receipt_amount?: number;
  billing_header_id?: number;
  txt_booking_no?: number | null;
  txt_casualty_no?: number | null;
  txt_services?: number | null;
  txt_corporate?: number | null;
  txt_card_number?: string | number | null;
  dt_expiry_date?: Date | null;
  swt_narration?: boolean;
  txt_narration_description?: string;
  tgl_reconcile_mode?: number | null;
  txt_upi_id?: number | null;
  invoice_amt?: number;
  total_bill_amt?: number;
  dues_amt?: number;
  paid_amt?: number;
  tax_amt?: number;
  disc_amt?: number;
  line_after_desc?: number;
  charge_amt?: number;
  mou_disc_amt?: number;
  return_amt?: number;
  patient_paid_amt?: number;
  sponsor_paid_amt?: number;
  total_bill_actual?: number;
  round_off_actual?: number;
  total_round_actual_amount?: number;
  bill_amount_actual?: number | null;
  txt_authorized_bill_amt?: number | null | undefined;
  txt_tds?: number | null;
  ddl_tds?: string;
  txt_actual_received?: number | null;
  txt_disallow_amount?: number | null;
  txt_tax_on_tds?: number | null;
  ddl_tax_on_tds?: string;
  txt_adjust_amt?: number | null;
  txt_onAccount_amount?: number | null;
  txt_remarks?: string;
  txt_tds_in_percent?: number | null;
  txt_tds_in_amount?: number | null;
  txt_tds_service_tax_in_percent?: number | null;
  txt_tds_service_tax_in_amount?: number | null;
}
interface IMoneryReceipts {
  tgl_receipt_type: string;
  billing_header_id: number;
  patient_id: number;
  ddl_transaction_type: string;
  // ddl_transaction_type: string;
  txt_bill_no: string;
  txt_adm_no: string;
  txt_reg_no: string;
  txt_booking_no: string;
  txt_casualty_no: string;
  txt_services: string;
  txt_corporate: string;
  txt_internal_remark?: string;
  txt_remark?: string;
  ddl_mark_payment_status?: string;
  ddl_cancel_emp_id?: IEmployees1 | null;
  atc_search_result?: IRegistrationSearchReasult;
  ddl_cancellation_reason_codes?: string;
}
interface IReceiptSearchConfig {
  apiUrl: string;
  showmsg: string;
  flag: string;
  searchFlag: string;
  showOpdBillNoOption?: boolean;
}

const Receipt_SEARCH_CONFIGS: Record<string, IReceiptSearchConfig> = {
  OPD: {
    apiUrl: `${ApiBaseAddress}${vGlobalAPIPath}/v1/FDS/fds_patients/GetPatientQuickSearch?org_id=5&installation_id=1&top=10&flag=SUGGEST&reference_number=FOR_OPD_RECEIPT`,
    showmsg: "Bill Number",
    flag: "FOR_OPD_RECEIPT",
    searchFlag: "OPD_BILL_NUMBER",
    showOpdBillNoOption: true,
  },
  IPD: {
    apiUrl: `${ApiBaseAddress}${vGlobalAPIPath}/v1/FDS/fds_patients/GetPatientQuickSearch?org_id=5&installation_id=1&flag=SUGGEST&reference_number=FOR_IPD_RECEIPT`,
    showmsg: "Admission Number",
    flag: "FOR_IPD_RECEIPT",
    searchFlag: "admission",

  },
  reg: {
    apiUrl: `${ApiBaseAddress}${vGlobalAPIPath}/v1/FDS/fds_patients/GetPatientQuickSearch?org_id=5&installation_id=1&Flag=REGISTRATION`,
    showmsg: "UHID Number",
    flag: "FOR_NEW_ADMISSION",
    searchFlag: "registration",
  },

};

const getSearchFlagByPayType = (payType?: string): string => {
  return Receipt_SEARCH_CONFIGS[payType ?? ""]?.searchFlag ?? "all";
};

const geyFlagByPayType = (payType?: string): string => {
  return Receipt_SEARCH_CONFIGS[payType ?? ""]?.flag ?? "all";
};

const initValues: IMoneryReceipts = {
  tgl_receipt_type: "OPD",
  patient_id: 0,
  billing_header_id: 0,
  ddl_transaction_type: "AGAINST_BILL",
  // ddl_transaction_type: "",
  txt_bill_no: "",
  txt_adm_no: "",
  txt_reg_no: "",
  txt_booking_no: "",
  txt_casualty_no: "",
  txt_services: "",
  txt_corporate: "",
  txt_internal_remark: "",
  txt_remark: "",
  ddl_mark_payment_status: "CANCELLED",
  ddl_cancel_emp_id: null,
  ddl_cancellation_reason_codes: '',
  atc_search_result: {
    search_flag: Receipt_SEARCH_CONFIGS.OPD.searchFlag,
    patient_details: null,
  },
  // atc_search_result: { search_flag: "all", patient_details: null },
};

const PROFILE_VALUE_KEYS = [
  "MONEY_RECEIPT_BACK_DATE_RESTRICTION",
  "MONEY_RECEIPT_BACK_TIME_RESTRICTION",
];
export type IPaymentNewRef = {
  getData(): any;
  clearAll(): any;
  focusAmount(): any;
};
export type IPaymentRef = {
  getData(): {
    entryRef: IPaymentReceivedDefaultValue;
    creditRef: ICreditDebitDefaultValue;
    checkRef: IChequeDefaultValue;
    upiRef: IUpiDefaultValue;
    demadDraftRef: IDemandDraftDefaultValue;
    narrationRef: INarrationDefaultValue;
  };
};
export type ISponserRef = {
  getData(): {
    encounter_billed_to_id?: number;
    ddl_tpa_id?: [];
    ddl_type_id?: string;
    ddl_sponsor_name_id?: {
      customer_name: string;
      tpa_reference_id: string;
      customer_id: number;
      encounter_billed_to_id: number;
    };
    ddl_location_id?: number;
  };
};
interface IProps {
  receipt_id: number;
  pay_for: string;
  billing_header_id?: number;
  userPermission: IPermissionData | undefined;
  admission_no?: string;
  billing_no?: string
}
interface IReceiptListRef {
  getData: () => void;
}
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
const Bms_money_receipts_section = (props: IProps) => {
  const { is_navigatior_open } = useAppSelector(selectPageHeaderRd);
  const navigatorProperty = !is_navigatior_open;
  const [search, setSearch] = React.useState<boolean>();
  const { SessionUser, isAuthLoading } = useCheckAuthentication();
  const rPatientRef = React.useRef(null);
  const paymentNewRef = React.useRef<IPaymentNewRef>(null);
  const rReceiptListRef = React.useRef<IReceiptListRef>(null);
  const hasMountedRef = React.useRef(false);
  const [
    referenceElement,
    setReferenceElement,
  ] = React.useState<HTMLButtonElement | null>(null);
  const arrowRef = React.useRef(null);
  const [isOpen, setIsOpen] = React.useState(false);
  const [receiptId, setReceiptId] = React.useState<number | null>(0);
  const [BillingId, setBillingId] = React.useState<number | null>(0);
  const [payFor, setPayFor] = React.useState<string>("");
  const [transactionType, setTransactionType] = React.useState<string>("");
  const [sponserDetails, setSponserDetails] = React.useState({
    customer_location_id: 0,
    customer_id: 0,
  });
  const [tamplateData, setTamplateData] = React.useState<
    IPatientTemplateRes1 | IPatientRegDetailsTem1 | null
  >();
  const sponserRef = React.useRef<ISponserRef>(null);
  const paymentRef = React.useRef<IPaymentRef>(null);
  const [sectionProperty, setSectionProperties] = React.useState({
    isNewLoading: false,
    isSavingLoading: false,
    isprintLoading: false,
    sectionKey: uuidv4(),
  });
  const [segmentProp, setSegmentProp] = React.useState({
    openConfirm: false,
    return_source: "",
    confirmTitle: "",

  });
  const router = useRouter();
  const formMethods = useForm({
    defaultValues: initValues,
  });
  console.log("tamplateData", tamplateData)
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
  const toggle = watch("tgl_receipt_type");
  const patient_detail = atcresultsearch?.patient_details;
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
  console.log("tgl_receipt_type", tamplateData, atcresultsearch, props?.billing_header_id, watchBillHeaderId, BillingId)
  React.useEffect(() => {

    if (props?.receipt_id > 0) {
      setReceiptId(Number(props?.receipt_id));
    }
    if (props?.pay_for !== "") {
      setPayFor(props?.pay_for ?? "");
      setValue("tgl_receipt_type", props.pay_for === "REG" ? "reg" : props.pay_for);
    }
    if (props?.billing_header_id) {
      setBillingId(Number(props?.billing_header_id));
      setValue("billing_header_id", Number(props?.billing_header_id));
    }
    if ((props?.admission_no || props?.billing_no || tamplateData?.admission_number || tamplateData?.billing_number || tamplateData?.opd_billing_number) && props?.pay_for && !props?.receipt_id) {

      const billing_number = props?.billing_no || tamplateData?.opd_billing_number as string
      const admission_no = props?.admission_no || tamplateData?.admission_number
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
      if (props?.billing_no || tamplateData?.billing_number || tamplateData?.opd_billing_number) {
        setValue("txt_bill_no", billing_number as string);
      }
      if (props?.admission_no || tamplateData?.admission_number) {
        setValue("txt_adm_no", admission_no as string);
      }
    }
  }, [props?.receipt_id, props?.pay_for, props?.billing_header_id, props?.admission_no, props?.billing_no, setValue, tamplateData]);
  React.useEffect(() => {

    if (Number(receiptId) > 0) {
      setupdateProperties((prev) => ({
        ...prev,
        isDisable: true,
        isEditing: false,
      }));
    }
  }, [Number(receiptId)]);
  // console.log("watchBillHeaderId", watchBillHeaderId, patient_detail)
  React.useEffect(() => {

    // if (
    //   props?.pay_for &&
    //   getValues("tgl_receipt_type") === props?.pay_for
    // ) {
    //   return;
    // }
    if (patient_detail && Number(receiptId) === 0 && patient_detail?.patient_id) {
      if (toggle === "OPD" && patient_detail?.reference_number) {
        setSearchBillType(patient_detail?.reference_number);
        setValue("txt_bill_no", patient_detail?.reference_number);
        setValue("billing_header_id", patient_detail?.billing_header_id ?? 0);
        if (patient_detail?.billing_header_id && patient_detail?.billing_header_id > 0) {
          // if (!patient_detail || Number(getValues("billing_header_id")) === 0) return;
          router.push(
            `/BMS/bms_payment_receipt_cash?billing_header_id=${patient_detail?.billing_header_id}&pay_for=${"OPD"}`,
          );
        }
      }
      if (toggle === "IPD" && patient_detail?.reference_number) {
        setSearchBillType(patient_detail?.reference_number);
        setValue("txt_adm_no", patient_detail?.reference_number);
        setValue("billing_header_id", patient_detail?.billing_header_id ?? 0);
        const vValue = getValues()
        if (patient_detail?.billing_header_id && patient_detail?.billing_header_id > 0) {
          router.push(
            `/BMS/bms_payment_receipt_cash?billing_header_id=${patient_detail?.billing_header_id}&pay_for=${"IPD"}`,
          );
        }
      }
      if ((toggle === "reg" || toggle === "REG") && patient_detail?.registation_no) {
        setSearchBillType(patient_detail?.registation_no);
        setValue("txt_reg_no", patient_detail?.registation_no);
      }
      setValue("patient_id", patient_detail?.patient_id);
      // setTimeout(() => {
      paymentNewRef.current?.focusAmount();
      // }, 2000);
    } else if (patient_detail?.registation_no && Number(receiptId) > 0) {
      setValue("patient_id", patient_detail?.patient_id);
      if (toggle === "OPD") {
        setValue("txt_bill_no", patient_detail?.registation_no);
      } else if (toggle === "IPD") {
        setValue("txt_adm_no", patient_detail?.registation_no);
      } else if ((toggle === "reg" || toggle === "REG")) {
        setValue("txt_reg_no", patient_detail?.registation_no);
      }
    } else if (!patient_detail && Number(receiptId) === 0) {
      setValue("txt_bill_no", "");
      setValue("txt_adm_no", "");
      setValue("txt_adm_no", "");
      setValue("billing_header_id", 0);
      setValue("patient_id", 0);
      // window.history.replaceState(null, "", window.location.pathname);
    }
    // setTimeout(() => {
    //   paymentNewRef.current?.focusAmount();
    // }, 200);
  }, [patient_detail, atcresultsearch, props?.pay_for]);

  // React.useEffect(() => {
  //   if (!patient_detail) {
  //     HandleOnNew();
  //     window.history.replaceState(null, "", window.location.pathname);
  //   }
  // }, [patient_detail])

  const transactionTypeAdv = [
    { id: 1, value: "Opd Advance Booking" },
    { id: 2, value: "OT Advance Booking" },
  ];

  const transactionTypeSer = [
    { id: 1, value: "Home Care Services" },
    { id: 2, value: "Clinical Services" },
  ];

  const { refs, floatingStyles, context } = useFloating({
    open: isOpen,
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

  const handleOnCancelClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setIsOpen(true);
    setReferenceElement(event.currentTarget);
  };

  const handleClose = () => {
    setIsOpen(false);
  };

  const { data: reasonList } = useQuery({
    queryKey: ["BMS_RECEIPT_CANCELATION_REASON"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      const res = await GetQuickCodesEP(
        "BMS_RECEIPT_CANCELATION_REASON",
        true,
        5,
        1
      );
      return res?.data;
    },
  });

  const { data: employeeList } = useQuery({
    queryKey: ["employeeList", "Bms_receipt_cancellation_content"],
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
      setValue("tgl_receipt_type", Data?.billing_type ?? "");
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
    isLoading: searchBillLoading,
  } = useQuery({
    queryKey: ["searchBillAgainstReceiptTypeKey", toggle, searchBillType],
    queryFn: async () => {
      return await GetSearchBillAgainstReceiptTypeEP(
        toggle,
        String(searchBillType),
        true,
      );
    },
  });

  const { data: getTransactionType } = useQuery({
    queryKey: ["getTransactionTypeKey", transactionType],
    enabled: toggle !== "" || toggle !== null || toggle !== undefined,
    queryFn: async () => {
      return await GetQuickCodesEP(transactionType, true, 5, 1);
    },
  });

  const { data: getMerkPaymentStatus } = useQuery({
    queryKey: ["markPaymentStatusAsKey"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      return await GetStatusValueEP("BMS_MARK_PAYMENT_STATUS");
    },
  });

  const {
    data: getMoneyReceiptDetails,
    refetch: refetchMoneyReceipt,
    isFetching: receiptFetching,
    isLoading: receiptLoading,
  } = useQuery({
    queryKey: [
      "getMoneyReceiptDetailsKey",
      watchBillHeaderId,
      Number(receiptId),
      Number(watchPatientId),
      Number(sponserDetails?.customer_location_id),
    ],
    enabled:
      Number(receiptId) > 0 ||
      Number(watchBillHeaderId) > 0 ||
      Number(watchPatientId) > 0 ||
      Number(sponserDetails?.customer_location_id) > 0,
    queryFn: async () => {
      const jsonFilter = {
        // patient_id: watchPatientId,
        patient_id: Number(watchBillHeaderId) ? null : watchPatientId,
      };
      const jsonFilterComp = {
        customer_location_id: sponserDetails?.customer_location_id,
      };
      const vData = await GetMoneyReceiptDetailsEP(
        Number(receiptId),
        Number(watchBillHeaderId) ? Number(watchBillHeaderId) : 0,
        true,
        5,
        1,
        payFor === "reg" ||
          payFor === "REG" ||
          wtcTransactionType === "AGAINST_REG_NO"
          ? "REG"
          : payFor === "COMP" || wtcTransactionType === "Corporate / Insurance"
            ? "COMP"
            : "",
        // payFor !== 'COMP' ? "REG" : payFor,
        wtcTransactionType === "Corporate / Insurance"
          ? JSON.stringify(jsonFilterComp)
          : JSON.stringify(jsonFilter),
      );
      return vData?.data && vData?.data[0];
    },
  });





  const [corporateData, setCorporateData] = React.useState<{
    sponsor_display_name: string;
    sponsor_number: string;
    sponsor_type: string;
    location_name: string;
  }>({
    sponsor_display_name: "",
    sponsor_number: "",
    sponsor_type: "",
    location_name: "",
  });

  const corporate = React.useCallback(
    (
      sponsor_display_name: string,
      sponsor_number: string,
      sponsor_type: string,
      location_name: string,
    ) => {
      setCorporateData({
        sponsor_display_name: sponsor_display_name,
        sponsor_number: sponsor_number,
        sponsor_type: sponsor_type,
        location_name: location_name,
      });
    },
    [],
  );

  const {
    data: getReceiptBills,
    refetch: refechReceiptBills,
    isLoading: isgetReceiptloading,
  } = useQuery({
    queryKey: [
      "getMoneyReceiptBillsKey",
      watchBillHeaderId,
      watchPatientId,
      wtcTransactionType,
    ],
    enabled:
      wtcTransactionType === ""
        ? false
        : watchBillHeaderId > 0 || watchPatientId > 0,
    queryFn: async () => {
      const jsonFilter = {
        patient_id: watchPatientId,
      };
      return await GetReceiptBillsEP(
        wtcTransactionType === "AGAINST_REG_NO" ? 0 : watchBillHeaderId,
        JSON.stringify(jsonFilter),
        true,
        5,
        1,
      );
    },
  });

  React.useEffect(() => {

    // if (!GetSearchBillAgainstReceiptType?.data) return;
    GetSearchBillAgainstReceiptType?.data
    const headerId: number =
      GetSearchBillAgainstReceiptType?.data &&
      GetSearchBillAgainstReceiptType?.data[0]?.billing_header_id;
    const patientId: number =
      GetSearchBillAgainstReceiptType?.data &&
      GetSearchBillAgainstReceiptType?.data[0]?.patient_id;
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
    if ((toggle === "reg" || toggle === "REG")) {
      setTransactionType("BMS_TRANSACTION_TYP_REG");
      setValue("billing_header_id", 0);
      setValue("patient_id", 0);
    }
    if (toggle === "booking") {
      setTransactionType("BMS_ADVANCE_BOOKING_TYPES");
    }
    if (toggle === "casualty") {
      setTransactionType("BMS_TRANSACTION_TYP_CASUALTY");
    }
    if (toggle === "services") {
      setTransactionType("");
      setValue("billing_header_id", 0);
      setValue("patient_id", 0);
    }
    setFocus("tgl_receipt_type");
  }, [toggle, transactionType]);

  React.useEffect(() => {

    if (toggle === "corporate") {
      setValue("ddl_transaction_type", "Corporate / Insurance");
    }
  }, [toggle]);

  React.useEffect(() => {
    debugger;
    if (getMoneyReceiptDetails && Number(receiptId) > 0) {
      const vPatient = {
        patient_id: getMoneyReceiptDetails?.patient_id,
        patient_registration_date: "",
        registation_no: getMoneyReceiptDetails?.patient_visitor_details?.ssn,
        patient_name:
          getMoneyReceiptDetails?.patient_visitor_details?.patient_visitor_name,
        gender: getMoneyReceiptDetails?.patient_visitor_details?.gender,
        age: getMoneyReceiptDetails?.patient_visitor_details?.age,
        avtar: " ",
        reference_number:
          getMoneyReceiptDetails?.Pay_for === "OPD"
            ? getMoneyReceiptDetails?.txt_bill_no
            : getMoneyReceiptDetails?.Pay_for === "IPD"
              ? getMoneyReceiptDetails?.txt_admn_no
              : (getMoneyReceiptDetails?.Pay_for === "reg" || getMoneyReceiptDetails?.Pay_for === "REG")
                ? getMoneyReceiptDetails?.txt_reg_no
                : null,
        reference_date: "",
        reference_name: null,
        billing_header_id: getMoneyReceiptDetails?.billing_header_id,
      };
      const vValue = {
        patient_id: getMoneyReceiptDetails?.patient_id,
        registation_no: getMoneyReceiptDetails?.txt_reg_no,
        gender: getMoneyReceiptDetails?.patient_visitor_details?.gender,
        age: getMoneyReceiptDetails?.patient_visitor_details?.age,
        avtar: " ",
        patient_encounter_id: null,
        admission_number: null,
        patient_bed_id: null,
      };
      // console.log("Autocomplete", getMoneyReceiptDetails, vValue, vPatient)
      // reset({
      //   tgl_receipt_type:
      //     getMoneyReceiptDetails?.Pay_for === "COMP"
      //       ? "corporate"
      //       : getMoneyReceiptDetails?.Pay_for === "REG"
      //         ? "reg"
      //         : getMoneyReceiptDetails?.Pay_for || payFor,

      //   ddl_transaction_type:
      //     getMoneyReceiptDetails?.tgl_receipt_type === "Against Bill"
      //       ? "AGAINST_BILL"
      //       : getMoneyReceiptDetails?.tgl_receipt_type,
      //   atc_search_result: {
      //     search_flag: "all",
      //     patient_details:
      //       // vPatient
      //       getMoneyReceiptDetails?.Pay_for === "reg" ? vValue : vPatient as any,
      //   },
      // });
      // if (getMoneyReceiptDetails?.billing_header_id) {
      //   setValue(
      //     "billing_header_id",
      //     getMoneyReceiptDetails?.billing_header_id
      //   );
      // }
      // if (getMoneyReceiptDetails?.patient_id) {
      //   setValue("patient_id", getMoneyReceiptDetails?.patient_id);
      // }
      // if (getMoneyReceiptDetails?.receipt_type) {
      //   setValue("ddl_transaction_type", getMoneyReceiptDetails?.receipt_type);
      // }
      const patientObj =
        (getMoneyReceiptDetails?.Pay_for === "reg" || getMoneyReceiptDetails?.Pay_for === "REG") ? vValue : vPatient;
      const timer = setTimeout(() => {
        reset({
          tgl_receipt_type:
            getMoneyReceiptDetails?.Pay_for === "COMP"
              ? "corporate"
              : getMoneyReceiptDetails?.Pay_for === "REG"
                ? "reg"
                : getMoneyReceiptDetails?.Pay_for,

          ddl_transaction_type:
            getMoneyReceiptDetails?.tgl_receipt_type === "Against Bill"
              ? "AGAINST_BILL"
              : getMoneyReceiptDetails?.tgl_receipt_type === "Against Reg No"
                ? "AGAINST_REG_NO"
                : getMoneyReceiptDetails?.tgl_receipt_type,

          atc_search_result: {
            search_flag: getSearchFlagByPayType(
              getMoneyReceiptDetails?.Pay_for === "COMP" ? "corporate"
                : getMoneyReceiptDetails?.Pay_for === "REG" ? "reg"
                  : getMoneyReceiptDetails?.Pay_for
            ),
            patient_details: patientObj as any,
          },
        });

        if (getMoneyReceiptDetails?.billing_header_id) {
          setValue(
            "billing_header_id",
            getMoneyReceiptDetails.billing_header_id,
          );
        }

        if (getMoneyReceiptDetails?.patient_id) {
          setValue("patient_id", getMoneyReceiptDetails.patient_id);
        }
      }, 0);

      return () => clearTimeout(timer);
    }
    // setFocus("tgl_receipt_type")
  }, [getMoneyReceiptDetails, receiptId, props?.pay_for]);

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

  const mReceiptDetails = React.useMemo(() => {
    if (getMoneyReceiptDetails) {
      const vData: IMReceiptDetails = getMoneyReceiptDetails;
      return {
        ...vData,
        txt_actual_received: vData?.txt_received_amount,
      };
    }
  }, [getMoneyReceiptDetails]);
  const mSponserDetails = React.useMemo(() => {
    if (getMoneyReceiptDetails) {
      const vData = getMoneyReceiptDetails;
      return {
        sponsor_id: vData?.sponsor_id,
        ddl_location_id: vData?.ddl_location_id,
        ddl_sponsor_name_id: vData?.ddl_sponsor_name_id,
        ddl_type_id: vData?.ddl_type_id,
        ddl_tpa_id: vData?.ddl_tpa_id,
      };
    }
  }, [getMoneyReceiptDetails]);

  const {
    isLoading: isprofileValueLoading,
    error: profileValueerror,
    data: profileValueData,
    isFetching: isprofileValueFetching,
    isError: isprofileValueError,
    refetch: profileValueref,
  } = useQuery<IGetProfileValuesEP[]>({
    queryKey: ["moneyReceiptProfileValuesKey"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      const res = await GetProfileValuesEP(PROFILE_VALUE_KEYS.join(","), true);
      return res?.data;
    },
  });
  const ReceiptSearchConfig = React.useMemo(() => {
    return Receipt_SEARCH_CONFIGS[toggle];
  }, [toggle]);
  React.useEffect(() => {
    const desiredFlag = getSearchFlagByPayType(toggle);
    const current = getValues("atc_search_result");
    if (current?.search_flag !== desiredFlag) {
      setValue("atc_search_result", {
        search_flag: desiredFlag,
        patient_details: current?.patient_details ?? null,
      });
    }
  }, [toggle]);
  // console.log("toggle:", toggle, typeof toggle);
  // console.log("config found:", Receipt_SEARCH_CONFIGS[toggle]);
  const getRefFlag = React.useMemo(() => {

    const jsonFilter = {
      reference_flag: geyFlagByPayType(toggle)
    }
    return JSON.stringify(jsonFilter);
  }, [toggle])
  const profileMap = React.useMemo(() => {
    return (
      profileValueData?.reduce<Record<string, string>>((acc, cur) => {
        acc[cur.profile_code] = cur.profile_defind_value ?? "";
        return acc;
      }, {}) ?? {}
    );
  }, [profileValueData]);

  // const {
  //   isLoading: isUserpremissionLoading,
  //   error: Userpremissionerror,
  //   data: UserPremissionDetails,
  //   isFetching: isUserPremissionFetching,
  //   isError: isUserPremissionError,
  //   refetch: Userpremissionref,
  // } = useQuery({
  //   queryKey: ["UserPremissionDetailkey"],
  //   refetchOnWindowFocus: false,
  //   queryFn: async () => {
  //     return await GetUserPermissionEP(
  //       "BMS/bms_payment_receipt_cash",
  //       true,
  //       5,
  //       1,
  //       "",
  //     );
  //   },
  // });
  const {
    tabMoneyReceiptViewAllowed,
    tabPatientViewAllowed,
    tabReceiptViewAllowed,
    tabPaymentViewAllowed,
  } = React.useMemo(() => {
    const segmentList = props?.userPermission?.segment_list || [];

    const getViewAllowed = (code: string) =>
      segmentList.find(
        (segment: { segment_code?: string }) => segment.segment_code === code,
      )?.segment_view_allowed ?? false;

    return {
      tabMoneyReceiptViewAllowed: getViewAllowed(
        "tab_money_receipts_action_container",
      ),
      tabPatientViewAllowed: getViewAllowed("tab_patient_template"),
      tabReceiptViewAllowed: getViewAllowed("tab_reciept_details"),
      tabPaymentViewAllowed: getViewAllowed("tab_payment_details_new"),
    };
  }, [props?.userPermission]);

  const {
    isLoading: isFormLoading,
    error: formError,
    data: formData,
    isFetching: isFormFetching,
    isError: isFormError,
    isRefetching: isFormRefetching,
    refetch,
  } = useQuery({
    queryKey: ["moneyReceipts"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      let res = await GetUserFormRuleEP("bms_money_receipts_form");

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
      "moneyReceipts",
      "Bms_money_receipts_section",
      null,
      "System error message",
      "Custom",
      "Oh no! Something went wrong.",
    );
  }

  const segmentColValues:
    | IMoneyReceiptFormTabs
    | undefined = React.useMemo(() => {
      const segmentValues: IMoneyReceiptFormTabs = {};

      if (!isFormError && formData) {
        for (const [key, value] of Object.entries(formData)) {
          if (Array.isArray(value)) {
            for (const f_tabs of value) {
              segmentValues[
                (f_tabs.tab_internal_control_id as unknown) as "tab_money_receipts_action_container"
              ] = f_tabs;

              for (const c_tabs of Object.entries(f_tabs)) {
                var ccl = new Map();
                if (Array.isArray(c_tabs[1])) {
                  for (const f_ccl of c_tabs[1]) {
                    ccl.set(f_ccl.column_internal_control_id, f_ccl);
                  }
                  if (segmentValues) {
                    segmentValues[
                      (f_tabs?.tab_internal_control_id as unknown) as "tab_money_receipts_action_container"
                    ]!.columns = Object.fromEntries(ccl);
                  }
                }
              }
            }
          }
        }

        return {
          ...(segmentValues as IMoneyReceiptFormTabs),
          column_form_rule_id: formData?.column_form_rule_id as Number,
          form_name: formData?.form_name as string,
          display_name: formData?.display_name as string,
        } as IMoneyReceiptFormTabs;
      }
    }, [formData]);

  const getTransTypeList = React.useMemo(() => {
    const fValue =
      segmentColValues?.tab_money_receipts_action_container?.columns
        ?.tgl_receipt_type?.column_filter_values;
    const filterOption: [{ label: string; code: string }] =
      fValue && fValue !== "" ? JSON.parse(fValue) : undefined;
    return filterOption;
  }, [
    segmentColValues?.tab_money_receipts_action_container?.columns
      ?.tgl_receipt_type?.column_filter_values,
  ]);

  const onHandleItemClick = React.useCallback(
    (billing_header_id: number, patient_id: number, receipt_type: string) => {
      setValue("patient_id", patient_id);
      setValue("billing_header_id", billing_header_id);
      setValue("ddl_transaction_type", receipt_type);
      console.log(
        "billing_header_id..",
        billing_header_id,
        patient_id,
        receipt_type,
      );
    },
    [],
  );

  const CB_SponserDetails = React.useCallback(
    (sponsordetail: { customer_id: number; customer_location_id: number }) => {
      console.log("sponsordetail", sponsordetail);
      setSponserDetails((prev) => ({
        ...prev,
        customer_id: sponsordetail.customer_id ?? 0,
        customer_location_id: Number(sponsordetail.customer_location_id) ?? 0,
      }));
    },
    [],
  );
  const HandleOnNew = (async () => {
    setSectionProperties((prev) => ({
      ...prev,
      isNewLoading: true,
      sectionKey: uuidv4(),
    }));
    setBillingId(0)
    setSearchBillType(null)
    setTamplateData(null)
    setReceiptId(0);
    setPayFor("");
    setSponserDetails({
      customer_id: 0,
      customer_location_id: 0,
    });
    await reset({ ...initValues });
    await paymentNewRef?.current?.clearAll();

    setupdateProperties((prev) => ({
      ...prev,
      isDisable: false,
      isEditing: false,
    }));

    setSectionProperties((prev) => ({
      ...prev,
      isNewLoading: false,
      isSavingLoading: false,
    }));
    setFocus("tgl_receipt_type");
  })
  const handleOnSubheaderButtonClick = async (flag: string) => {
    if (flag == "SAVE") {
      await handleOnNewSave();
    }

    if (flag === "NEW") {
      await window.history.replaceState(null, "", window.location.pathname);
      await HandleOnNew();

    }
  };

  const handleOnNewSave = async (isForce: boolean = false) => {

    setSectionProperties((prev) => ({
      ...prev,
      isSavingLoading: true,
    }));
    const vReceiptDetails = getValues();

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
    const vSponsetDetails =
      toggle === "corporate" ? await sponserRef?.current?.getData() : null;
    const reference_id = uuidv4();
    const getReceiptDetails = {
      ...vSponsetDetails,
      reference_id: reference_id,
      receipt_id: receiptId ?? 0,
      patient_id: watchPatientId,
      billing_header_id: Number(watchBillHeaderId)
        ? Number(watchBillHeaderId)
        : null,
      Pay_for:
        toggle == "corporate" ? "COMP"
          : vReceiptDetails?.tgl_receipt_type === "reg"
            ? "REG"
            : vReceiptDetails?.tgl_receipt_type,
      tgl_receipt_type:
        toggle == "corporate"
          ? "Corporate / Insurance"
          : vReceiptDetails?.ddl_transaction_type,
      txt_bill_no: vReceiptDetails?.txt_bill_no,
      txt_adm_no: vReceiptDetails?.txt_adm_no,
      txt_reg_no: vReceiptDetails?.txt_reg_no,
      txt_booking_no: vReceiptDetails?.txt_booking_no,
      txt_casualty_no: vReceiptDetails?.txt_casualty_no,
      txt_services: vReceiptDetails?.txt_services,
      txt_corporate: vReceiptDetails?.txt_corporate,
      isforce: isForce ? 1 : 0,
      is_force: isForce ? 1 : 0,
    };

    const jsonPaymentDetails = {
      ...vNewPayment?.params,
      dt_cheque_date: FormatDateTIME(vNewPayment?.params?.dt_cheque_date),
      dt_demand_draft_date: FormatDateTIME(
        vNewPayment?.params?.dt_demand_draft_date,
      ),
      dt_expiry_date: FormatDateTIME(vNewPayment?.params?.dt_expiry_date),
      dt_received_date_time: combineDateTime(
        vNewPayment?.params?.dt_received_date,
        vNewPayment?.params?.dt_received_time,
      ),
      txt_received_amount:
        toggle !== "corporate" ? vNewPayment?.params?.txt_amount : null,
      txt_billing_amount:
        toggle !== "corporate" ? vNewPayment?.params?.txt_billing_amount : null,
      txt_paid_amount:
        toggle !== "corporate" ? vNewPayment?.params?.txt_paid_amount : null,
      txt_dues_amount:
        toggle !== "corporate" ? vNewPayment?.params?.txt_dues_amount : null,
      txt_amount:
        toggle !== "corporate" ? vNewPayment?.params?.txt_amount : null,

      receipt_mode: vNewPayment?.params?.ddl_mode_type,
      reference_id: reference_id,
      receipt_bill_id: 0,
      txt_authorized_bill_amt: vNewPayment?.params?.txt_authorized_bill_amt,
      txt_actual_received: vNewPayment?.params?.txt_actual_received,
      ddl_tds: vNewPayment?.params?.ddl_tds,
      txt_onAccount_amount: vNewPayment?.params?.txt_onAccount_amount,
      ddl_tax_on_tds: vNewPayment?.params?.ddl_tax_on_tds,
      txt_tds_in_amount: Number(vNewPayment?.params?.txt_tds_in_amount),
      txt_tds_in_percent: Number(vNewPayment?.params?.txt_tds_in_percent),
      txt_tds_service_tax_in_percent: Number(
        vNewPayment?.params?.txt_tds_service_tax_in_percent,
      ),
      txt_tds_service_tax_in_amount: Number(
        vNewPayment?.params?.txt_tds_service_tax_in_amount,
      ),
      isforce: isForce ? 1 : 0,
      is_force: isForce ? 1 : 0,
    };
    const jsonObj = {
      web_page_url: "BMS/bms_receipts",
      json_receipt_details: JSON.stringify([getReceiptDetails]),
      json_payment_details: JSON.stringify([jsonPaymentDetails]),
      flag:
        (vReceiptDetails?.tgl_receipt_type === "reg" || vReceiptDetails?.tgl_receipt_type === "REG")
          ? "REG"
          : vReceiptDetails?.tgl_receipt_type === "corporate"
            ? "COMP"
            : "",
      status: true,
      user_id: SessionUser?.user_id ?? 0,
      session_id: null,
      language_id: 1,
      location_id: 1,
      installation_id: 1,
      org_id: 5,
      json_filter: "",
    };
    try {
      setSectionProperties((prev) => ({ ...prev, isSavingLoading: true }));
      const res = await InsertUpdateMoneyReceiptEP(jsonObj);
      if (res.action === "warning") {
        setSegmentProp((prev) => ({
          ...prev,
          openConfirm: true,
          confirmTitle: res?.title ?? "",
        }));
        setSectionProperties((prev) => ({ ...prev, isSavingLoading: false }));
        return;
      }

      toast[res.action as "success"](res?.title);
      setSectionProperties((prev) => ({ ...prev, isSavingLoading: false }));
      if (res.action === "success") {
        setSegmentProp((prev) => ({
          ...prev,
          openConfirm: false,
          confirmTitle: "",
        }));
        if (res?.data?.receipt_id > 0 && res?.data?.Pay_for !== "") {
          await rReceiptListRef?.current?.getData();
          setReceiptId(res?.data?.receipt_id);
          setPayFor(res?.data?.Pay_for ?? "");
          await refetchMoneyReceipt();
          await refechReceiptBills();
          const newUrl = `/BMS/bms_payment_receipt_cash?receipt_id=${res?.data?.receipt_id}&pay_for=${res?.data?.Pay_for}`;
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
  const handleOnUpdateClick = async () => {
    setSectionProperties((prev) => ({
      ...prev,
      isSavingLoading: true,
    }));
    const vData = await paymentRef?.current?.getData();
    const vEntry = vData ? vData.entryRef : null;
    const vReceiptDetails = getValues();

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
    const vSponsetDetails =
      toggle === "corporate" ? await sponserRef?.current?.getData() : null;
    const reference_id = uuidv4();
    const getReceiptDetails = {
      ...vSponsetDetails,
      reference_id: reference_id,
      receipt_id: receiptId ?? 0,
      patient_id: watchPatientId,
      billing_header_id: Number(watchBillHeaderId)
        ? Number(watchBillHeaderId)
        : null,
      Pay_for:
        toggle == "corporate" ? "COMP"
          : vReceiptDetails?.tgl_receipt_type === "reg"
            ? "REG"
            : vReceiptDetails?.tgl_receipt_type,
      tgl_receipt_type:
        toggle == "corporate"
          ? "Corporate / Insurance"
          : vReceiptDetails?.ddl_transaction_type,
      txt_bill_no: vReceiptDetails?.txt_bill_no,
      txt_adm_no: vReceiptDetails?.txt_adm_no,
      txt_reg_no: vReceiptDetails?.txt_reg_no,
      txt_booking_no: vReceiptDetails?.txt_booking_no,
      txt_casualty_no: vReceiptDetails?.txt_casualty_no,
      txt_services: vReceiptDetails?.txt_services,
      txt_corporate: vReceiptDetails?.txt_corporate,
    };

    const jsonPaymentDetails = {
      ...vNewPayment?.params,
      dt_cheque_date: FormatDateTIME(vNewPayment?.params?.dt_cheque_date),
      dt_demand_draft_date: FormatDateTIME(
        vNewPayment?.params?.dt_demand_draft_date,
      ),
      dt_expiry_date: FormatDateTIME(vNewPayment?.params?.dt_expiry_date),
      dt_received_date_time: combineDateTime(
        vNewPayment?.params?.dt_received_date,
        vNewPayment?.params?.dt_received_time,
      ),
      txt_received_amount:
        toggle !== "corporate" ? vNewPayment?.params?.txt_amount : null,
      txt_billing_amount:
        toggle !== "corporate" ? vNewPayment?.params?.txt_billing_amount : null,
      txt_paid_amount:
        toggle !== "corporate" ? vNewPayment?.params?.txt_paid_amount : null,
      txt_dues_amount:
        toggle !== "corporate" ? vNewPayment?.params?.txt_dues_amount : null,
      txt_amount:
        toggle !== "corporate" ? vNewPayment?.params?.txt_amount : null,

      receipt_mode: vNewPayment?.params?.ddl_mode_type,

      reference_id: reference_id,
      receipt_bill_id: vNewPayment?.params?.receipt_bill_id ?? 0,
      receipt_id: receiptId,
      txt_authorized_bill_amt: vNewPayment?.params?.txt_authorized_bill_amt,
      txt_actual_received: vNewPayment?.params?.txt_actual_received,
      ddl_tds: vNewPayment?.params?.ddl_tds,
      txt_onAccount_amount: vNewPayment?.params?.txt_onAccount_amount,
      ddl_tax_on_tds: vNewPayment?.params?.ddl_tax_on_tds,
      txt_tds_in_amount: Number(vNewPayment?.params?.txt_tds_in_amount),
      txt_tds_in_percent: Number(vNewPayment?.params?.txt_tds_in_percent),
      txt_tds_service_tax_in_percent: Number(
        vNewPayment?.params?.txt_tds_service_tax_in_percent,
      ),
      txt_tds_service_tax_in_amount: Number(
        vNewPayment?.params?.txt_tds_service_tax_in_amount,
      ),
    };
    const jsonObj = {
      web_page_url: "BMS/bms_receipts",
      json_receipt_details: JSON.stringify([getReceiptDetails]),
      json_payment_details: JSON.stringify([jsonPaymentDetails]),
      flag:
        (vReceiptDetails?.tgl_receipt_type === "reg" || vReceiptDetails?.tgl_receipt_type === "REG")
          ? "REG"
          : vReceiptDetails?.tgl_receipt_type === "corporate"
            ? "COMP"
            : "",
      status: true,
      user_id: SessionUser?.user_id ?? 0,
      session_id: null,
      language_id: 1,
      location_id: 1,
      installation_id: 1,
      org_id: 5,
      json_filter: "",
    };
    try {
      setSectionProperties((prev) => ({ ...prev, isSavingLoading: true }));
      const res = await InsertUpdateMoneyReceiptEP(jsonObj);
      toast[res.action as "success" | "error"](res?.title);
      if (res?.action === "success") {
        await rReceiptListRef?.current?.getData();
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
        await refetchMoneyReceipt();
        await refechReceiptBills();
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
  const handleGetpatientDetail = React.useCallback(
    (vData: IPatientTemplateRes1 | IPatientRegDetailsTem1) => {
      console.log("vData..", vData);
      if (
        (toggle === "OPD" || toggle === "reg" || toggle === "REG") &&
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

  const handleOnSearchClick = async () => {
    const vValue = getValues();
    // console.log("vValue..", vValue);

    const searchBillType = {
      IPD: vValue?.txt_adm_no,
      OPD: vValue?.txt_bill_no,
      reg: vValue?.txt_reg_no,
      booking: vValue?.txt_booking_no,
      casualty: vValue?.txt_casualty_no,
      services: vValue?.txt_services,
      corporate: vValue?.txt_corporate,
    };

    if (!receiptId) {
      const SearchBillAgainstReceiptType =
        searchBillType[toggle as keyof typeof searchBillType] || "";
      setSearchBillType(SearchBillAgainstReceiptType);
      setSearch(!search);
    } else if (Number(receiptId) > 0) {
      const vData = getValues();
      console.log("vData?.txt_bill_no", vData?.txt_bill_no);

      setSectionProperties((prev) => ({ ...prev, isNewLoading: true }));
      // window.history.replaceState(null, "", window.location.pathname);
      // setReceiptId(0);
      setValue("billing_header_id", 0);
      setSectionProperties((prev) => ({ ...prev, isNewLoading: false }));

      const SearchBillAgainstReceiptType =
        searchBillType[toggle as keyof typeof searchBillType] || "";
      setSearchBillType(SearchBillAgainstReceiptType);
      setSearch(!search);
    }
  };

  // React.useEffect(() => {
  //   if (isFirstRender.current) {
  //     isFirstRender.current = false;
  //     return;
  //   }
  //   refetchSearchBillAgainst();
  //   if (
  //     Number(receiptId) > 0 ||
  //     Number(watchBillHeaderId) > 0 ||
  //     Number(watchPatientId) > 0 ||
  //     Number(sponserDetails?.customer_location_id) > 0
  //   ) {
  //     refetchMoneyReceipt();
  //   }
  // }, [search]);

  // const handleOnClearClick = async () => {
  //   setValue("txt_bill_no", "");
  //   setValue("txt_adm_no", "");
  //   setValue("txt_reg_no", "");
  //   setValue("txt_casualty_no", "");
  //   setValue("txt_services", "");
  //   setValue("txt_booking_no", "");
  //   if (toggle === "booking" || toggle === "services")
  //     setValue("ddl_transaction_type", "");
  //   setValue("billing_header_id", 0);
  //   setValue("patient_id", 0);
  //   setTamplateData(null);
  //   setValue("atc_search_result", {
  //     search_flag: getSearchFlagByPayType(toggle),
  //     patient_details: null,
  //   });

  //   setSearchBillType(null);
  //   setBillingId(0);
  //   window.history.replaceState(null, "", window.location.pathname);
  // };
  // React.useEffect(() => {

  //   if (Number(BillingId) > 0) return;
  //   const run = async () => {
  //     setValue("txt_bill_no", "");
  //     setValue("txt_adm_no", "");
  //     setValue("txt_reg_no", "");
  //     setValue("txt_casualty_no", "");
  //     setValue("txt_services", "");
  //     setValue("txt_booking_no", "");

  //     if (toggle === "booking" || (toggle === "services" && receiptId === 0)) {
  //       setValue("ddl_transaction_type", "");
  //     }

  //     setValue("billing_header_id", 0);
  //     setValue("patient_id", 0);
  //     const atcData = getValues("atc_search_result");

  //     if (atcData?.patient_details) {
  //       return;
  //     }
  //     setValue("atc_search_result", {
  //       search_flag: getSearchFlagByPayType(toggle),
  //       patient_details: null,
  //     });

  //     setTamplateData(null);

  //     setSponserDetails({
  //       customer_id: 0,
  //       customer_location_id: 0,
  //     });

  //     if (paymentNewRef?.current?.clearAll) {
  //       await paymentNewRef.current.clearAll();
  //     }
  //   };

  //   run();
  // }, [toggle, receiptId, BillingId]);



  React.useEffect(() => {
    if (Number(BillingId) > 0) return;

    // Pehli render (mount) par skip karo agar URL se props aa rahe hain
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      if (props?.billing_header_id || props?.receipt_id || props?.admission_no || props?.billing_no) {
        return; // props still loading, reset mat karo
      }
    }

    const run = async () => {
      setValue("txt_bill_no", "");
      setValue("txt_adm_no", "");
      setValue("txt_reg_no", "");
      setValue("txt_casualty_no", "");
      setValue("txt_services", "");
      setValue("txt_booking_no", "");

      if (toggle === "booking" || (toggle === "services" && receiptId === 0)) {
        setValue("ddl_transaction_type", "");
      }

      setValue("billing_header_id", 0);
      setValue("patient_id", 0);
      const atcData = getValues("atc_search_result");
      if (atcData?.patient_details) return;

      setValue("atc_search_result", {
        search_flag: getSearchFlagByPayType(toggle),
        patient_details: null,
      });
      setTamplateData(null);
      setSponserDetails({ customer_id: 0, customer_location_id: 0 });
      if (paymentNewRef?.current?.clearAll) {
        await paymentNewRef.current.clearAll();
      }
    };

    run();
  }, [toggle, receiptId, BillingId]);
  const handleOnPaymentSatusOk = React.useCallback(
    async (vValue: IMoneryReceipts) => {

      const vCancleData = {
        ddl_cancel_emp_id: vValue?.ddl_cancel_emp_id?.employee_id,
        receipt_id: receiptId,
        ddl_mark_payment_status: vValue?.ddl_mark_payment_status,
        txt_remark: vValue?.txt_remark,
        txt_internal_remark: vValue?.txt_internal_remark,
        cancelation_reason_codes: vValue?.ddl_cancellation_reason_codes,
      };
      console.log("vJson", vCancleData);
      const jsonMoneyReceiptCancel = {
        json_cancel_receipt: JSON.stringify([vCancleData]),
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
        const res = await UpdateCancelMoneyReceiptEP(jsonMoneyReceiptCancel);
        toast[res.action as "success"](res?.title);
        if (res.action === "success") {
          if (res?.data?.receipt_id > 0) {
            setIsOpen(false);
            await rReceiptListRef?.current?.getData();
            await refetchMoneyReceipt();
            await refechReceiptBills();
          }
        }
      } catch (error) {
        toast.error("something went wrong");
      } finally {
        setSectionProperties((prev) => ({ ...prev, isSavingLoading: false }));
      }
    }, [receiptId, SessionUser]);
  const onHandleSubmitClick = React.useCallback(async () => {
    await handleSubmit(
      (param: IMoneryReceipts) => {
        handleOnPaymentSatusOk(param);
      },
      (param: FieldErrors<IMoneryReceipts>) => {
        const fieldError = (Object.keys(
          param
        )[0] as unknown) as keyof FieldErrors<IMoneryReceipts>;
        toast.error(param[fieldError]?.message as string);
      }
    )();
  }, [handleOnPaymentSatusOk]);
  const Action_Columns =
    segmentColValues?.tab_money_receipts_action_container?.columns;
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
  React.useEffect(() => {

    if (receiptId === 0 && !props?.pay_for) {
      setValue("tgl_receipt_type", "OPD");
    }
  }, [receiptId, props?.pay_for]);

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
  const getUrl = async (receiptDetails: any) => {
    let Pdfdata = await GetMoneyReceiptDetailReportEP({
      web_page_url: "BMS/bms_payment_receipt_cash",
      receipt_id: receiptDetails?.receipt_id || receiptId || 0,
      web_page_id: 0,
      report_code: "MONEY_RECEIPT_PRINT",
      argument_one: "",
      flag: receiptDetails?.pay_for || payFor || "",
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
      const { data } = await refetchMoneyReceipt();

      if (!data) {
        toast.error("Receipt details not found");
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
            ...(!navigatorProperty ? containerSpacing1CSS : {}),
            m: 0,
          }}
        >
          <Stack sx={{ flexDirection: "row", gap: "12px" }}>
            <ErrorBoundary fallback={<div>Something went wrong...!</div>}>
              <Grid
                xs={!navigatorProperty ? 3.5 : 12}
                sx={{ flexDirection: "column", display: "flex", m: 0, p: 0 }}
              >
                {segmentColValues?.tab_money_receipts_action_container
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
                                  name={"tgl_receipt_type"}
                                  disabled={Number(receiptId) > 0 ? true : false}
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
                          {toggle === "corporate" && (
                            <Grid
                              sm={6}
                              xs={12}
                              md={!navigatorProperty ? 6 : 4}
                            // sx={{ display: !is_navigatior_open ? "unset" : "flex" }}
                            >
                              <SelectRF
                                name="ddl_transaction_type"
                                disabled={true}
                                value={"Corporate / Insurance"}
                                label={
                                  Action_Columns?.ddl_opd_transaction_type
                                    ?.column_display_name_1
                                }
                              >
                                <Option
                                  value={"Corporate / Insurance"}
                                  key={"Corporate / Insurance"}
                                >
                                  {"Corporate/Insurance"}
                                </Option>
                              </SelectRF>
                            </Grid>
                          )}
                          {/* {toggle === "OPD" && (
                            <>
                              {navigatorProperty ? (
                                <>
                                  <Grid sm={12} xs={12} md={5}>
                                    <Box about="fluidbox">
                                      <Stack
                                        sx={{
                                          width: {
                                            xs: "auto",
                                            md: "290px !important",
                                          },
                                          // width: "290px !important",
                                        }}
                                      >
                                        <PatientSearchRF
                                          apiFn={() => {
                                            return `${ApiBaseAddress}${vGlobalAPIPath}/v1/FDS/fds_patients/GetPatientQuickSearch?org_id=5&installation_id=1&top=10&flag=SUGGEST&reference_number=FOR_OPD_RECEIPT`;
                                          }}
                                          sx={{ width: "100%" }}
                                          name="atc_search_result"
                                          // label="Bill No"
                                          label=""
                                          Flag="FOR_OPD_RECEIPT"
                                          showmsg={"Bill Number"}
                                          disabled={
                                            Number(receiptId) ? true : false
                                          }
                                        />
                                      </Stack>
                                    </Box>
                                  </Grid>
                                </>
                              ) : (
                                <Grid sm={12} xs={12} md={12}>
                                  <PatientSearchRF
                                    apiFn={() => {
                                      return `${ApiBaseAddress}${vGlobalAPIPath}/v1/FDS/fds_patients/GetPatientQuickSearch?org_id=5&installation_id=1&top=10&flag=SUGGEST&reference_number=FOR_OPD_RECEIPT`;
                                    }}
                                    sx={{ width: "100%" }}
                                    name="atc_search_result"
                                    // label="Bill No"
                                    label=""
                                    Flag="FOR_OPD_RECEIPT"
                                    showmsg={"Bill Number"}
                                    disabled={Number(receiptId) ? true : false}
                                  />
                                </Grid>
                              )}
                            </>
                          )}

                          {toggle === "IPD" && (
                            <>
                              {navigatorProperty ? (
                                <>
                                  <Grid sm={12} xs={12} md={5}>
                                    <Box about="fluidbox">
                                      <Stack
                                        sx={{
                                          width: {
                                            xs: "auto",
                                            md: "290px !important",
                                          },
                                          // width: "290px !important",
                                        }}
                                      >
                                        <PatientSearchRF
                                          apiFn={() => {
                                            return `${ApiBaseAddress}${vGlobalAPIPath}/v1/FDS/fds_patients/GetPatientQuickSearch?org_id=5&installation_id=1&top=10&flag=SUGGEST&reference_number=FOR_IPD_RECEIPT`;
                                          }}
                                          sx={{ width: "100%" }}
                                          name="atc_search_result"
                                          // label="Admission No"
                                          label=""
                                          Flag="FOR_IPD_RECEIPT"
                                          showmsg={"Admission Number"}
                                          disabled={
                                            Number(receiptId) ? true : false
                                          }
                                        ></PatientSearchRF>
                                      </Stack>
                                    </Box>
                                  </Grid>
                                </>
                              ) : (
                                <Grid sm={12} xs={12} md={12}>
                                  <PatientSearchRF
                                    apiFn={() => {
                                      return `${ApiBaseAddress}${vGlobalAPIPath}/v1/FDS/fds_patients/GetPatientQuickSearch?org_id=5&installation_id=1&top=10&flag=SUGGEST&reference_number=FOR_IPD_RECEIPT`;
                                    }}
                                    sx={{ width: "100%" }}
                                    showmsg={"Admission Number"}
                                    name="atc_search_result"
                                    // label="Admission No"
                                    label=""
                                    Flag="FOR_IPD_RECEIPT"
                                    disabled={Number(receiptId) ? true : false}
                                  ></PatientSearchRF>
                                </Grid>
                              )}
                            </>
                          )}
                          {(toggle === "reg" || toggle === "REG") && (
                            <>
                              {navigatorProperty ? (
                                <>
                                  <Grid sm={12} xs={12} md={5}>
                                    <Box about="fluidbox">
                                      <Stack
                                        sx={{
                                          width: {
                                            xs: "auto",
                                            md: "290px !important",
                                          },
                                          // width: "290px !important",
                                        }}
                                      >
                                        <PatientSearchRF
                                          apiFn={() => {
                                            return `${ApiBaseAddress}${vGlobalAPIPath}/v1/FDS/fds_patients/GetPatientQuickSearch?org_id=5&installation_id=1&Flag=REGISTRATION`;
                                          }}
                                          sx={{ width: "100%" }}
                                          name="atc_search_result"
                                          // label="UHID No"
                                          showmsg={"UHID Number"}
                                          label=""
                                          Flag="FOR_NEW_ADMISSION"
                                          disabled={
                                            Number(receiptId) ? true : false
                                          }
                                        ></PatientSearchRF>
                                      </Stack>
                                    </Box>
                                  </Grid>
                                </>
                              ) : (
                                <Grid sm={12} xs={12} md={12}>
                                  <PatientSearchRF
                                    apiFn={() => {
                                      return `${ApiBaseAddress}${vGlobalAPIPath}/v1/FDS/fds_patients/GetPatientQuickSearch?org_id=5&installation_id=1&Flag=REGISTRATION`;
                                    }}
                                    sx={{ width: "100%" }}
                                    name="atc_search_result"
                                    // label="UHID No"
                                    label=""
                                    showmsg={"UHID Number"}
                                    Flag="FOR_NEW_ADMISSION"
                                    disabled={Number(receiptId) ? true : false}
                                  ></PatientSearchRF>
                                </Grid>
                              )}
                            </>
                          )} */}


                          {ReceiptSearchConfig && (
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
                                        apiFn={() => ReceiptSearchConfig.apiUrl}
                                        startdisabled={true}
                                        name="atc_search_result"
                                        showmsg={ReceiptSearchConfig.showmsg}
                                        label=""
                                        Flag={ReceiptSearchConfig.flag}
                                        show_opd_bill_no_option={ReceiptSearchConfig.showOpdBillNoOption}
                                        disabled={Number(receiptId) ? true : false}
                                        jsonFilter={getRefFlag}
                                      />
                                    </Stack>
                                  </Box>
                                </Grid>
                              ) : (
                                <Grid sm={12} xs={12} md={12}>
                                  <PatientSearchRF
                                    apiFn={() => ReceiptSearchConfig.apiUrl}
                                    startdisabled={true}
                                    name="atc_search_result"
                                    showmsg={ReceiptSearchConfig.showmsg}
                                    label=""
                                    show_opd_bill_no_option={ReceiptSearchConfig.showOpdBillNoOption}
                                    Flag={ReceiptSearchConfig.flag}
                                    disabled={Number(receiptId) ? true : false}
                                    jsonFilter={getRefFlag}
                                  />
                                </Grid>
                              )}
                            </>
                          )}
                          {toggle === "booking" && (
                            <Grid xs={12} md={4} sm={4}>
                              <InputRF
                                name="txt_booking_no"
                                label="Booking No"
                                error={
                                  GetSearchBillAgainstReceiptType?.action ===
                                    "info"
                                    ? true
                                    : false
                                }
                                helperText={
                                  searchBillLoading ||
                                    searchBillAgainstFeching === true
                                    ? "Searching..."
                                    : GetSearchBillAgainstReceiptType?.action !==
                                      "success"
                                      ? GetSearchBillAgainstReceiptType?.title
                                      : null
                                }
                              ></InputRF>
                            </Grid>
                          )}
                          {toggle === "casualty" && (
                            <Grid xs={12} md={4} sm={4}>
                              <InputRF
                                name="txt_casualty_no"
                                label="Casualty No"
                                error={
                                  GetSearchBillAgainstReceiptType?.action ===
                                    "info"
                                    ? true
                                    : false
                                }
                                helperText={
                                  searchBillLoading ||
                                    searchBillAgainstFeching === true
                                    ? "Searching..."
                                    : GetSearchBillAgainstReceiptType?.action !==
                                      "success"
                                      ? GetSearchBillAgainstReceiptType?.title
                                      : null
                                }
                              ></InputRF>
                            </Grid>
                          )}

                          {toggle === "services" && (
                            <Grid xs={12} md={4} sm={4}>
                              <InputRF
                                name="txt_services"
                                label="Search Key"
                              ></InputRF>
                            </Grid>
                          )}
                          {toggle !== "reg" && toggle !== "REG" &&
                            toggle !== "IPD" &&
                            toggle !== "OPD" &&
                            toggle !== "corporate" &&
                            Action_Columns?.btn_search?.column_visibility && (
                              <Grid xs={12} md={12} sm={2}>
                                <Stack
                                  marginTop={1.5}
                                  spacing={0.5}
                                  direction="row"
                                  height={"26px"}
                                >
                                  <Button
                                    fullWidth
                                    sx={{ padding: "5px 10px" }}
                                    size="sm"
                                    title="Search"
                                    variant="soft"
                                    color="warning"
                                    startDecorator={<SearchIcon />}
                                    onClick={() => handleOnSearchClick()}
                                    loading={
                                      searchBillAgainstFeching ||
                                      searchBillLoading
                                    }
                                  >
                                    Search
                                  </Button>
                                  <IconButton
                                    sx={{ padding: "5px 10px" }}
                                    variant="soft"
                                    color="danger"
                                    title="Clear"
                                    size="sm"
                                  // onClick={handleOnClearClick}
                                  >
                                    <ClearAllIcon></ClearAllIcon>
                                  </IconButton>
                                </Stack>
                              </Grid>
                            )}
                        </Grid>
                        <Grid xs={12}>
                          <ButtonContainer
                            P_ButtonSet={{
                              isNewVisible: true,
                              isNewLoading: sectionProperty?.isNewLoading,
                              isSaveLoading: sectionProperty?.isSavingLoading,
                              isSaveVisible:
                                receiptId === 0 &&
                                  props?.userPermission &&
                                  props?.userPermission?.add_allowed
                                  ? true
                                  : false,
                              // isPrintVisible:
                              //   Number(receiptId) > 0 && props?.userPermission?.print_allowed
                              //     ? true
                              //     : false,
                              // isPrintLoading: sectionProperty?.isprintLoading,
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
                            {Number(receiptId) > 0 &&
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
                                  id={Number(receiptId)}
                                  P_ButtonSet={{
                                    isUpdateVisible:
                                      props?.userPermission?.update_allowed,
                                    isEditVisible:
                                      props?.userPermission?.update_allowed,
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
                            {Number(receiptId) > 0 && props?.userPermission?.print_allowed && (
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

                            {mReceiptDetails?.status !== "Cancelled" &&
                              Number(receiptId) > 0 &&
                              props?.userPermission?.cancel_allowed &&
                              Action_Columns?.btn_cancel?.column_visibility && (
                                // <Grid
                                // sx={{
                                //   display: "flex",
                                //   justifyContent: "center",
                                //   alignItems: "flex-end",
                                // }}
                                // >
                                <>

                                  <Button
                                    onClick={handleOnCancelClick}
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
                                      <FloatingPortal>
                                        <div
                                          style={{
                                            zIndex: 999,
                                            ...floatingStyles,
                                            width: "300px",
                                          }}
                                          ref={refs.setFloating}
                                          {...getFloatingProps()}
                                        >
                                          <FloatingArrow
                                            ref={arrowRef}
                                            context={context}
                                            fill="#c7dff7"
                                          />
                                          <Card color="primary" variant="soft">
                                            <Grid container spacing={1}>
                                              {Action_Columns?.txt_internal_remark
                                                ?.column_visibility && (
                                                  <Grid md={12}>
                                                    <TextAreaRF
                                                      name="txt_internal_remark"
                                                      isRequired={Action_Columns
                                                        ?.txt_internal_remark
                                                        ?.column_not_null}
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
                                                  <Grid md={12} sm={12} xs={12}>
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
                                                        (item: {
                                                          code: string;
                                                          value: string;
                                                        }) => (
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
                                                          style={{ fontSize: 15 }}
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
                                                          style={{ fontSize: 15 }}
                                                        />
                                                      }
                                                      onClick={
                                                        onHandleSubmitClick
                                                      }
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
                                      </FloatingPortal>
                                    </FloatingFocusManager>
                                  )}
                                </>
                                // </Grid>
                              )}
                            {mReceiptDetails?.status === "Cancelled" &&
                              Number(receiptId) > 0 && (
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
                    toggle === "reg" || toggle === "REG") &&
                    tabPatientViewAllowed && (
                      <Grid
                        xs={12}
                        md={12}
                        sm={12}
                        sx={{ p: 0, mt: 1, flexGrow: 1 }}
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
                          // subtitle={
                          //   tamplateData ? (
                          //     <Typography
                          //       sx={{ display: "block", fontSize: "0.7rem" }}
                          //     >
                          //       {/* <Tooltip arrow title="Bill Type">
                          //         <span>OPD : </span>
                          //       </Tooltip> */}

                          //       <Tooltip arrow title="Bill Date Time">
                          //         <span>
                          //           {isParseDateFormatter(tamplateData?.billing_date as Date, GlobalDateTimeFormat())}

                          //         </span>
                          //       </Tooltip>

                          //       {mReceiptDetails?.txt_bill_no ? " | " : ""}

                          //       <Tooltip arrow title="Bill No">
                          //         <span>
                          //           {mReceiptDetails?.txt_bill_no || ""}
                          //         </span>
                          //       </Tooltip>
                          //     </Typography>
                          //   ) : (
                          //     ""
                          //   )
                          // }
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
                            // BillingHeaderId={Number(watchBillHeaderId) || Number(BillingId)}
                            ref={rPatientRef}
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
                      sx={{ p: 0, mt: 1, flexGrow: 1 }}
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
                          forceSmallScreen={!navigatorProperty ? true : false}
                          isAddressSectionVisible={false}
                          BillingHeaderId={Number(watchBillHeaderId) || Number(BillingId)}
                          handleGetpatientDetail={handleGetpatientDetail}
                        ></Fds_patient_admitted_details_segment1>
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

                  {toggle === "corporate" && (
                    <Grid container xs={12}>
                      <Grid xs={12} md={12} sm={12} sx={{ p: 0, mt: 1 }}>
                        <Bms_money_receipt_sponser_details_segment
                          isLoading={receiptFetching || receiptLoading}
                          receiptId={Number(receiptId)}
                          updateProperties={updateProperties?.isDisable}
                          mSponserDetails={mSponserDetails}
                          tab_patient_sponsor_master_details={
                            segmentColValues?.tab_patient_sponsor_master_details
                          }
                          ref={sponserRef}
                          CB_SponserDetails={CB_SponserDetails}
                        ></Bms_money_receipt_sponser_details_segment>
                      </Grid>
                      <Grid xs={12} md={12} sm={12} sx={{ p: 0, mt: 1 }}>
                        <LayoutSet2
                          title={
                            corporateData.sponsor_display_name !== "" ? (
                              <Typography>
                                <Typography>{"Corporate Details"}</Typography>{" "}
                                <Typography
                                  level="title-sm"
                                  sx={{ color: "#007475" }}
                                >{`(${corporateData.sponsor_display_name}) | ${corporateData.sponsor_number} | ${corporateData.sponsor_type} | ${corporateData.location_name}`}</Typography>
                              </Typography>
                            ) : (
                              `Corporate Details`
                            )
                          }
                        >
                          <Hcs_sponsor_details_template_segment
                            customer_id={
                              sponserDetails && sponserDetails?.customer_id
                                ? Number(sponserDetails?.customer_id)
                                : undefined
                            }
                            corporate={corporate}
                            forceSmallScreen={!navigatorProperty ? true : false}
                            // AddressSection={false}
                            // AvtarSection={false}
                            handleGetsponsorDetail={undefined}
                            customer_location_id={
                              sponserDetails &&
                                sponserDetails?.customer_location_id
                                ? Number(sponserDetails?.customer_location_id)
                                : undefined
                            }
                          ></Hcs_sponsor_details_template_segment>
                        </LayoutSet2>
                      </Grid>
                    </Grid>
                  )}
                  {segmentColValues?.tab_payment_details_new?.tab_visibility &&
                    tabPaymentViewAllowed && (
                      <Grid xs={12} md={12} sm={12} sx={{ p: 0, mt: 1 }}>
                        <Bms_money_receipt_bill_details
                          isLoading={receiptFetching || receiptLoading}
                          profileMap={profileMap}
                          ref={paymentNewRef}
                          toogleType={toggle}
                          updateProperties={updateProperties?.isDisable}
                          receiptId={Number(receiptId)}
                          watchBillHeaderId={watchBillHeaderId}
                          handleOnNewSave={handleOnNewSave}
                          mReceiptDetails={getMoneyReceiptDetails}
                          navigatorProperty={navigatorProperty}
                          tab_payment_details_new={
                            segmentColValues?.tab_payment_details_new
                          }
                        />
                      </Grid>
                    )}

                  {segmentColValues?.tab_reconcile_transaction
                    ?.tab_visibility &&
                    toggle &&
                    Number(receiptId) > 0 && (
                      <Grid xs={12} md={12} sm={12}>
                        <Bms_money_receipt_reconcile_transaction_segment
                          tab_reconcile_transaction={
                            segmentColValues?.tab_reconcile_transaction
                          }
                          billingHeaderId={Number(watchBillHeaderId)}
                          receiptId={Number(receiptId)}
                          getMoneyReceiptDetails={getMoneyReceiptDetails}
                          receipt_number={
                            getMoneyReceiptDetails
                              ? getMoneyReceiptDetails?.receipt_number
                              : ""
                          }
                        ></Bms_money_receipt_reconcile_transaction_segment>
                      </Grid>
                    )}
                </Grid>
              </Grid>
            </ErrorBoundary>

            <Grid xs={8.5} sx={{ display: "flex", m: 0, p: 0 }}>
              <NavigatorContainer
                formControlSx={{
                  backgroundColor: "white",
                  background: "white",
                  border: "none",
                }}
                maxWidth="1850px"
              // maxWidth="var(--Navigator-maxWidth,900px)"
              // minWidth="var(--Navigator-minWidth,830px)"
              // height="100vh"
              >
                <ErrorBoundary fallback={<div>Something went wrong...!</div>}>
                  {/* < Grid xs={12} container
                    sx={{
                      height: "100vh",
                      flexDirection: "column",
                      width: "auto",
                      margin: 0,
                    }}
                  > */}
                  <Grid
                    xs={12}
                    sx={{
                      height: toggle !== "corporate" ? "59.5vh" : "100vh",
                      p: 0,
                      m: 0,
                    }}
                  >
                    <Bms_money_receipts_navigator_segment
                      getTransTypeList={getTransTypeList}
                      onHandleItemClick={onHandleItemClick}
                      receiptId={Number(receiptId)}
                      ref={rReceiptListRef}
                      toggle={toggle}
                    ></Bms_money_receipts_navigator_segment>
                  </Grid>
                  {toggle !== "corporate" &&
                    segmentColValues?.tab_reciept_details?.tab_visibility &&
                    toggle &&
                    tabReceiptViewAllowed && (
                      <Grid
                        xs={12}
                        sx={{ height: "30.5vh", pr: 0, mr: 0, pl: 0, ml: 0 }}
                        key={sectionProperty.sectionKey}
                      >
                        {/* <Box marginTop={"10px"}> */}
                        <Bms_receipts_details_segment
                          getReceiptBills={getReceiptBills?.data}
                          isgetReceiptloading={isgetReceiptloading}
                          tab_reciept_details={
                            segmentColValues?.tab_reciept_details
                          }
                        ></Bms_receipts_details_segment>
                        {/* </Box> */}
                      </Grid>
                    )}
                  {/* </Grid> */}
                </ErrorBoundary>
              </NavigatorContainer>
            </Grid>
            <ConfirmDialog
              open={segmentProp.openConfirm}
              onClose={() =>
                setSegmentProp((prev) => ({ ...prev, openConfirm: false, return_source: "", confirmTitle: "" }))
              }
              type="warning"
              title={"Sponsor Saved  Successfully"
              }
              description={
                <>
                  {/* 👇 Show warning title from API response */}
                  {segmentProp.confirmTitle && (
                    <p><strong>{segmentProp.confirmTitle}</strong></p>
                  )}
                  Do you want to <strong>saved</strong> again?
                </>
              }
              actions={[
                {
                  label: "No",
                  color: "neutral",
                  variant: "outlined",
                  onClick: () => {
                    setSegmentProp((prev) => ({
                      ...prev,
                      openConfirm: false,
                      confirmTitle: "",
                    }));
                  },
                },
                {
                  label: "Yes",
                  color: "primary",
                  variant: "solid",
                  onClick: async () => {
                    await handleOnNewSave(true);
                  },
                },
              ]}
            />
          </Stack>
        </Grid>
      )}
    </FormProvider>
  );
};

export default React.memo(Bms_money_receipts_section);
Bms_money_receipts_section.displayName = "Bms_money_receipts_section";
