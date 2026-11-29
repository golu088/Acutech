import {
  Alert,
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  Chip,
  Grid,
  ListItemDecorator,
  MenuItem,
  Option,
  Stack,
  Tooltip,
  Typography,
} from "@mui/joy";
import * as React from "react";
import NavigatorContainer from "../../../_Containers/NavigatorContainer";
import Bms_billing_navigator_sgm from "./bms_billing_navigator_sgm";
import ActionContainer from "@acutech_CONTAINTER/ActionContainer";
import ButtonContainer, {
  buttonCodes,
} from "@acutech_CONTAINTER/ButtonContainer";
import CancelIcon from "@mui/icons-material/Cancel";
import { useAppDispatch } from "@my_redux/hooks";
import ReceiptLongIcon from "@mui/icons-material/ReceiptLong";
import KeyboardReturnIcon from "@mui/icons-material/KeyboardReturn";
import BlockIcon from "@mui/icons-material/Block";
import {
  colorTealCss,
  containerSpacing2CSS,
  headerStackFluid1CSS,
} from "@acutech_appearance/customStyle";
import TaskIcon from "@mui/icons-material/Task";
import Fds_patient_registration_details_segment2 from "@acutech_modules/FDS/fds_templates/fds_patient_registration_details_segment2";
import { v4 as uuidv4 } from "uuid";
import {
  IBillDtails,
  IBillingAmountRef,
  IBillingItemWithUom,
  IBillingPermission,
  IBillingTotals,
  IBillType,
  IClickNavItem,
  IIPDNavSelectedDetails,
  IItemDiscount,
  IItemDiscountRow,
  IItemResponseRef,
  IIWORefDefaultValueRes,
  IOnHandleClickTempBill,
  IOnHandleRefreshByFlag,
  IOverallDiscountData,
  IPatientBillDetailsRes,
  IPatientBillDtDefVal,
  IPatientDetailsRes,
  IReqHeaderDetails,
  IRequisitionReturnRef,
  IWORefDefaultValue,
} from "./Ibms_billing";
import { FormProvider, useForm, useWatch } from "react-hook-form";
import Bms_billing_item_entry_sgm from "./bms_billing_item_entry_sgm";
import Bms_bill_patient_bill_details_sgm from "./bms_bill_patient_bill_details_sgm";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { GetAllBillingItemsWithUomEP } from "@acutech_WEP_GLOBAL/IMS/ims_itemsWEB/ims_itemsWEB";
import { useBillingItems } from "./dexie_hooks/useBillingItems";
import LayoutSet2 from "../../../../_Layouts/LayoutSet2";
import { IPatientRegDetailsTem1 } from "@acutech_modules/FDS/fds_templates/Ifds_patient_registration_details_segment";
import { GetQuickCodesEP } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/sym_quick_codesWEB";
import SelectRF from "@acutech_lib/SelectRF";
import { IQuickCode } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/Isym_quick_codesWEB";
import Bms_billing_without_registration from "./bms_billing_without_registration";

import PatientSearchRF, {
  IPatientResult,
  IRegistrationSearchReasult,
} from "@acutech_lib/PatientSearchRF";
import { ApiBaseAddress } from "../../../../../_app_config/acutech_system_config";
import { vGlobalAPIPath } from "@acutech_WEP/Base/baseEndPoints";
import Bms_billing_amount_sgm, { IBillAmt } from "./bms_billing_amount_sgm";
import Fds_patient_admitted_details_segment1, {
  IPatientTemplateRes1,
} from "@acutech_modules/FDS/fds_templates/fds_patient_admitted_details_segment1";
import { IPatientAdmissionBillingDetails } from "@acutech_WEP_GLOBAL/FDS/fds_patient_detailsWEB/Ifds_patient_detailsWEB";
import Bms_bill_cr_with_sgm, { ISearchFlag } from "./casual_return/bms_bill_cr_with_sgm";
import { BillingPatientSubTitle, BillingwidgetIcon } from "./CustomComponent";
import Bms_bill_cr_without_sgm from "./casual_return/bms_bill_cr_without_sgm";
import { AllCommunityModule, InfiniteRowModelModule, ModuleRegistry } from "ag-grid-community";
ModuleRegistry.registerModules([AllCommunityModule]);
import InfoOutlined from "@mui/icons-material/InfoOutlined";
import { SxProps } from "@mui/material";
import Bms_billing_requisition_sgm from "./bms_billing_requisition/bms_billing_requisition_sgm";
import Bms_billing_requisition_return_sgm from "./bms_billing_requisition/bms_billing_requisition_return_sgm";
import { IBmsBillFormTab } from "./IBmsBillingColumnFormRules";
import { GetUserFormRuleEP } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/SYM_FormsRulesWEB";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";
import Loader1 from "../../../../_Layouts/Loader1";
import {
  IGetProfileValuesEP,
  IGetSystemProfileValuesEP,
} from "@acutech_WEP_GLOBAL/SYM/sym_profilesWEB/Isym_profilesWEB";
import {
  GetProfileValuesEP,
  GetSystemProfileValuesEP,
} from "@acutech_WEP_GLOBAL/SYM/sym_profilesWEB/sym_profilesWEB";
import { toast } from "react-toastify";
import { IPhoneInput } from "@acutech_lib/PhoneInputRF";
import {
  CheckTestResultExistsEP,
  GetBillingHeaderDetailsEP,
  InsertBillingLineReturnItemEP,
  InsertUpdateBillingEP,
} from "@acutech_WEP_GLOBAL/BMS/bms_billingWEB/bms_billingWEB";
import {
  IBillingHeaderSummary,
  IGetBillingItemForReturnEP,
  IGetRequisitionLinesEP,
  IInsertUpdateBillingEP,
} from "@acutech_WEP_GLOBAL/BMS/bms_billingWEB/Ibms_billingWEB";

import BmsBillingCancellationPopup from "./bms_billing_cancellation/bms_billing_cancellation_popup";
import { DefaultColorPalette } from "@mui/joy/styles/types";
import Bms_billing_date_temp_list from "./bms_billing_navigator/Bms_billing_date_temp_list";
import { format } from "date-fns";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import CloseIcon from "@mui/icons-material/Close";
import DoneIcon from "@mui/icons-material/Done";
import InsertLinkIcon from "@mui/icons-material/InsertLink";
import { iconSize_15px } from "@acutech_appearance/iconSize";
import {
  arrow,
  autoUpdate,
  flip,
  FloatingArrow,
  FloatingFocusManager,
  offset,
  shift,
  useClick,
  useDismiss,
  useFloating,
  useInteractions,
  useRole,
} from "@floating-ui/react";
import { IPermissionData } from "@acutech_WEP_GLOBAL/SYM/sym_user_permissionsWEB/Isym_user_permissionsWEB";
import { IABDMPushDataEP } from "@acutech_modules/SYM/sym_abdm_data_transfer/Isym_abdm_data_transfer";
import { ABDMPushDataEP } from "@acutech_WEP/Task/HIU/sym_abdm_data_upload_headerWEB/sym_abdm_data_upload_headerWEB";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  GetIPDBillingPrintEP,
  GetOPDBillingPrintEP,
} from "@acutech_WEP/Report/BMS/bms_billing_linesWEB/bms_billing_linesWEB";
import {
  GlobalDateTimeFormat,
  toSqlDate,
  toSqlDateTime,
} from "@acutech_utils/appConstants";
import { GetAdmissionDetailsAgainstBillDateEP } from "@acutech_WEP_FORMS/HCS/hcs_patient_bedsWEB/hcs_patient_bedsWEB";
import { GetPriceItemAgainstPriceListEP } from "@acutech_WEP_GLOBAL/BMS/bms_price_listsWEB/bms_price_listsWEB";
import { IGetPriceItemAgainstPriceListEP } from "@acutech_WEP_GLOBAL/BMS/bms_price_listsWEB/Ibms_price_listsWEB";
import { IGetAdmissionDetailsAgainstBillDateEP } from "@acutech_WEP_FORMS/HCS/hcs_patient_bedsWEB/Ihcs_patient_bedsWEB";
import BmsDiscountApprovalFloating from "./bms_billing_common_popup/BmsDiscountApprovalFloating";
import { setIsPageReadyToRefresh } from "@my_redux/store/menu/menuSlice";
import DoDisturbOnIcon from "@mui/icons-material/DoDisturbOn";
import { toastAT } from "@acutech_lib/ToastAT";
import Bms_billing_payment_return_modal, {
  IPaymentReturnModalContext,
} from "./bms_billing_payment_return/bms_billing_payment_return_modal";
import ConfirmDialog from "../../../../_Layouts/ConfirmDialog";
import Bms_billing_stock_return_entry_main_sgm from "./bms_billing_stock_return/bms_billing_stock_return_entry_main_sgm";
import { IStockReturnRef } from "./bms_billing_stock_return/bms_billing_stock_return_entry_sgm";
import ATAlert, { IATAlertStatus, IATAlertStatusItem } from "@acutech_lib/ATAlert";
import { useBackdrop } from "@acutech_LAYOUTS/BackdropProvider";
import { flushSync } from "react-dom";
import { GetPatientQuickSearchEP } from "@acutech_WEP_GLOBAL/FDS/fds_patient_detailsWEB/fds_patient_detailsWEB";
import { IOnClickBillingNavItem, IOnClickReqNavItem, IOnClickReqReturnNavItem, useBillingNavigatorStore } from "./context/BillingNavigatorZustand";
import { IPackageLineJsonItem } from "./bms_billing_package/Ibms_billing_package";


const regTypes = [
  {
    value: "WITH_REG",
    label: "With UHID",
  },
  {
    value: "WITHOUT_REG",
    label: "Without UHID",
  },
  {
    value: "ADV_BOOKING",
    label: "Advance Booking",
  },
];

const refTypes = [
  {
    value: "WITH",
    label: "With",
  },
  {
    value: "WITHOUT",
    label: "Without",
  },
];

interface IClearAll {
  new_bill_type: IBillType,
  is_ipd_to_opd?: boolean
}

export const customLayoutSet1Sx = {
  "& .ToolBarContainer": {
    height: "23px !important",
    minHeight: "unset !important",
  },
};

export const customLayoutSet2Sx = {
  "& .ToolBarContainer": {
    height: "29px !important",
    minHeight: "unset !important",
    "& .MuiBox-root": {
      height: "19px",
    },
  },
};

export const customLayoutSet3Sx = {
  "& .ToolBarContainer": {
    height: "29px !important",
    paddingTop: "2px",
    minHeight: "unset !important",
  },
};

export const titleContainerSx = {
  padding: "2px 0px 1px 0px !important",
  "& .MuiTypography-root": {},
};

export const titleContainer2Sx = {
  padding: "5px 0px 6px 0px !important",
  "& .MuiTypography-root": {},
};

type IRegType = "WITH_REG" | "WITHOUT_REG" | "ADV_BOOKING";
interface IDefaultValue {
  ddl_bill_type_code: IBillType;
  ddl_reg_type: IRegType;
  ddl_cr_ref_type: "WITH" | "WITHOUT";
  atc_search_result?: IRegistrationSearchReasult;
  billing_header_id: number;
  status?: "Cancel" | "Final" | "BILLED" | "REJECTED" | "CANCELLED";
  requisition_header_id: number;
}

const defaultValue: IDefaultValue = {
  ddl_bill_type_code: null,
  ddl_reg_type: "WITH_REG",
  ddl_cr_ref_type: "WITH",
  atc_search_result: { search_flag: "registration", patient_details: null },
  billing_header_id: 0,
  requisition_header_id: 0,
};

const PROFILE_VALUE_KEYS = [
  "ORG_DEFAULT_PRIMARY_CUSTOMER_TYPE_CODE",
  "ORG_DEFAULT_PRIMARY_CUSTOMER_CODE",
  "ORG_DEFAULT_PRIMARY_CASH_PRICE_CODE",
  "ORG_DEFAULT_PRIMARY_REFERED_BY_TYPE_CODE",
  "ORG_DEFAULT_PRIMARY_REFERED_BY_CODE",
  "ORG_DEFAULT_COUNTRY_CODE",
  "ORG_DEFAULT_STATE_CODE",
  "ORG_DEFAULT_DISTRICT_CODE",
  "ORG_DEFAULT_BILLING_RECEIPT_MODE_CODE",
  "VIEW_MEDICINE_EXPIRY_IN_TABLUAR_ON_BILLING",
  "VIEW_MEDICINEBATCHQUANTITY_TABULAR",
  "AUTO_CALCULATION_MEDICINEBATCHQUANTITY",
  "DUES_ON_OPD_ALLOWED",
  "OPD_BILLING_BACK_DATE_RESTRICTION",
  "IPD_BILLING_BACK_DATE_RESTRICTION",
  "ABDM_DATA_LINK",
  "BMS_FILTER_SORT_ITEMS_IN_BILLING",
  "BMS_ALLOW_OPD_CONSULTATION_BOOKING_WITHOUT_SETUP",
  "MONEY_RETURN_BACK_TIME_RESTRICTION",
  "MONEY_RETURN_BACK_DATE_RESTRICTION",
  "IPD_YES_NO",
  "BMS_AUTO_BILLING",
  "CASUAL_OPD_BILLING",
  "DUES_ON_CORPORATE_OPD_ALLOWED"
];

interface IBillingDetailsRef {
  forceRefresh: (key: string) => Promise<void>;
  reset: () => void;
  getData: () => Promise<IPatientBillDetailsRes>;
  bind: (billingHeaderId: number) => void;
  setIPDBillDetails: (param: {
    billing_date_time?: Date | string | null;
    invoice_number?: string;
    is_temp_bill_exists: boolean;
  }) => void;
  onHandleNewClick: () => void;
}

export interface IBillingItemRef {
  reset: (isAdditionalClear?: boolean) => void;
  additional_reset?: () => void;
  refreshBillLine: () => void;
  initFocus: () => void;
  getData: () => Promise<IItemResponseRef>;
  bind: (billingHeaderId: number) => void;
  addRequistionItemToList: (data: IGetRequisitionLinesEP[]) => void;
  getOverallDiscountData: () => Promise<IOverallDiscountData>;
  getPackageJson: () => IPackageLineJsonItem[];
}

interface IPatientWithoutRef {
  reset: () => void;
  getData: () => Promise<IIWORefDefaultValueRes>;
}

interface INavigatorRef {
  refresh: (
    billingDate?: Date,
    temp_bill_number?: string,
    refreshKey?: string,
    billingHeaderId?: number,
  ) => void;
  clear: () => void;
  fullRefresh: () => void;
  refetchTempNumber: () => void;
  selectTab: (billType: IBillType) => void;

}

const VerticalStatusBox = React.memo(
  ({
    label,
    value = "15",
    color = "danger",
    billDetails,
  }: {
    label?: string;
    value: string;
    color: DefaultColorPalette;
    billDetails: IPatientBillDtDefVal | null | undefined;
  }) => {
    return (
      <Stack>
        {label && label !== "" && (
          <Typography level="body-sm" fontWeight={600}>
            {label}
          </Typography>
        )}

        <Chip
          color={color}
          sx={{ fontWeight: "600", fontSize: "12px" }}
          startDecorator={
            value === "Cancel" ? (
              <DoDisturbOnIcon fontSize="small" />
            ) : value === "Freeze" || value === "Final" ? (
              <TaskIcon fontSize="small" />
            ) : undefined
          }
        >
          {value === "Cancel" ? "Cancelled" : value}
        </Chip>
      </Stack>
    );
  },
);

VerticalStatusBox.displayName = "VerticalStatusBox";

interface IProps {
  userPermission: IPermissionData | undefined;
  param_bill_type?: string | null;
  param_ssn?: string | null;
  param_admission_number?: string | null;
  param_patient_encounter_id?: number | null;
  param_patient_id?: number | null;
  param_billing_header_id?: number | null;
}

const Bms_billing_section = ({
  userPermission,
  param_bill_type,
  param_ssn,
  param_admission_number,
  param_patient_encounter_id,
  param_patient_id,
  param_billing_header_id

}: IProps) => {
  const { SessionUser, isAuthLoading } = useCheckAuthentication();
  const dispatch = useAppDispatch();
  const router = useRouter();

  const pathname = usePathname();
  const backdrop = useBackdrop();

  const [isEditable, setIsEditable] = React.useState<boolean>();
  const [patientFlag, setPatientsFlag] = React.useState<string>("");
  const [isSavedItemEdited, setIsSavedItemEdited] =
    React.useState<boolean>(false);
  const [isPending, startTransition] = React.useTransition();
  const stockReturnRef = React.useRef<IStockReturnRef>(null);
  const lastNavClickRef = React.useRef<IOnClickBillingNavItem | null>(null);
  const [navClickProps, setNavClickProps] = React.useState<IClickNavItem | null>();
  const [selectedReqNavItem, setSelectedReqNavItem] = React.useState<IOnClickReqNavItem | null>(null);

  const [segmentProperties, setSegmnetProperties] = React.useState({
    isSaving: false,
    isItemLoading: true,
    isprintLoading: false,
    isNewLoading: false,
    isRejecting: false
  });
  const billingDetailsRef = React.useRef<IBillingDetailsRef>(null);
  const billingItemRef = React.useRef<IBillingItemRef>(null);
  const billAmountRef = React.useRef<IBillingAmountRef>(null);
  const patientWithoutRefRef = React.useRef<IPatientWithoutRef>(null);
  const navigatorRef = React.useRef<INavigatorRef>(null);
  const navigatorRef2 = React.useRef<INavigatorRef>(null);
  const tempBillRef = React.useRef<INavigatorRef>(null);
  const [isBillingItemDirty, setIsBillingItemDirty] = React.useState(false);
  const useBillingItem = useBillingItems();
  const [billedAmtDetails, setBilledAmtDetails] = React.useState<IBillAmt>();
  const isBillTypeChanging = React.useRef(false);
  const [isInfiniteScrollMode, setIsInfiniteScrollMode] = React.useState(false);

  const formMethods = useForm({
    mode: "onBlur",
    defaultValues: defaultValue,
  });


  const {
    getValues,
    reset,
    handleSubmit,
    watch,
    setValue,
    control,
    register,
    setFocus,
    formState: { isValid: fromIsValid },
  } = formMethods;

  // const regTypeWatch = watch().ddl_reg_type;
  // const billTypeWatch = watch().ddl_bill_type_code;
  // const crRefTypeWatch = watch().ddl_cr_ref_type;
  // const searchResultWatch = watch().atc_search_result;
  // const billingHeaderIdWatch = watch().billing_header_id;
  // const billingStatusWatch = watch().status;
  // const requisitionHeaderIdWatch = watch().requisition_header_id;

  const regTypeWatch = useWatch({
    control,
    name: "ddl_reg_type",
  });

  const billTypeWatch = useWatch({
    control,
    name: "ddl_bill_type_code",
  });

  const crRefTypeWatch = useWatch({
    control,
    name: "ddl_cr_ref_type",
  });

  const searchResultWatch = watch("atc_search_result");


  const billingHeaderIdWatch = useWatch({
    control,
    name: "billing_header_id",
  });



  const billingStatusWatch = useWatch({
    control,
    name: "status",
  });

  const requisitionHeaderIdWatch = useWatch({
    control,
    name: "requisition_header_id",
  });

  const { userPermission: userPermissionPayReturn } = useCheckAuthentication(
    "BMS/bms_payment_return_cash",
  );

  const [ipdNavSelectedDetails, setIPDNavSelectedDetails] =
    React.useState<IIPDNavSelectedDetails>();

  const [patientDetail, setPatientsDetail] = React.useState<
    (IPatientAdmissionBillingDetails & IPatientRegDetailsTem1) | null
  >();

  const cancelButtonRef = React.useRef<HTMLButtonElement | null>(null);
  const [isTempItemClick, setIsTempItemClick] = React.useState<boolean>();
  const [billDetails, setBillDetails] =
    React.useState<IPatientBillDtDefVal | null>();
  const [forceAmountRefresh, setForceAmountRefresh] =
    React.useState<string>(uuidv4());
  const [hasStockableItem, setHasStockableItem] = React.useState(false);

  const [tempBillDetails, setTempBillDetails] =
    React.useState<IOnHandleClickTempBill | null>();
  const [openCancelPopup, setOpenCancelPopup] = React.useState(false);
  const requisitionReturnRef = React.useRef<IRequisitionReturnRef>(null);
  const [segmentProp, setSegmentProp] = React.useState({
    return_source: "",
    openPaymentReturnConfirm: false
  });

  console.log('onBillDetailsChange-',billDetails?.sponser_type_code);
  

  // const [openPaymentReturnConfirm, setOpenPaymentReturnConfirm] =
  //   React.useState(false);

  const [openPaymentReturnModal, setOpenPaymentReturnModal] =
    React.useState(false);

  const [selectedNavBillType, setSelectedNavBillType] =
    React.useState<IBillType>();
  const [cancelAnchor, setCancelAnchor] = React.useState<HTMLElement | null>(
    null,
  );
  const [isItemDetailVisible, setIsItemDetailVisible] =
    React.useState<boolean>(true);
  const [isAbha, setIsAbha] = React.useState<boolean>(false);

  const [errorDescription, setErrorDescription] = React.useState<string>("");

  const [isStockReturnMode, setIsStockReturnMode] = React.useState(false);

  const [billingTotals, setBillingTotals] = React.useState<IBillingTotals>({
    total_line_amount: 0,
    total_payable_amount: 0,
    total_discount: 0,
    billing_amount: 0,
    after_discount: 0,
    total_tax_amount: 0
  });

  const admNumber = useWatch({
    name: "atc_search_result.patient_details.admission_number",
    control,
  });

  const searchParams = useSearchParams();
  const [pendingApprovalDiscounts, setPendingApprovalDiscounts] =
    React.useState<any[]>([]);

  const [approvalAnchorEl, setApprovalAnchorEl] =
    React.useState<HTMLElement | null>(null);

  const saveButtonRef = React.useRef<HTMLButtonElement | null>(null);

  const [isBillDateDisbled, setIsBillDateDisbled] =
    React.useState<boolean>(true);

  const isNavigatorClickRef = React.useRef(false);

  React.useEffect(() => {
    const flag = searchResultWatch?.search_flag;
    if (flag === "admission") {
      setPatientsFlag("FOR_ADMISSION");
    } else if (flag === "OPD_BILL_NUMBER") {
      setPatientsFlag("OPD_BILL_NUMBER");
    }

  }, [searchResultWatch?.search_flag])

  // React.useEffect(() => {

  //   if (!billType) return;
  //   if (isNavigatorClickRef.current) {
  //     return;
  //   }

  //   queueMicrotask(() => {
  //     if (billType === "IPD" && ((param_patient_encounter_id ?? 0) > 0 || (admision_number && admision_number !== ""))) {
  //       reset({
  //         ...defaultValue,
  //         ddl_bill_type_code: "IPD",
  //         atc_search_result: {
  //           search_flag: "admission",
  //           patient_details: {
  //             admission_number: admision_number ?? "",
  //             patient_encounter_id: 0,
  //           },
  //         },
  //       });
  //     }

  //     else if (billType === "OPD" && (((param_patient_id ?? 0) > 0) || (UHID && UHID !== ""))) {
  //       reset({
  //         ...defaultValue,
  //         ddl_bill_type_code: "OPD",
  //         atc_search_result: {
  //           search_flag: "registration",
  //           patient_details: { registation_no: UHID ?? "", ssn: UHID ?? "", patient_id: param_patient_id ?? 0 },
  //         },
  //       });
  //     }
  //   });
  // }, [billType]);

  // React.useEffect(() => {

  //   if (isNavigatorClickRef.current) {
  //     return;
  //   }

  //   if (billType && billType !== "" && billType === "OPD" &&
  //     (patientDetail?.patient_id ?? 0) > 0 && (param_patient_id ?? 0) > 0 && (!UHID || UHID === "")) {

  //     const ssn = patientDetail?.ssn ?? patientDetail?.registration_number ?? "";

  //     reset({
  //       ...defaultValue,
  //       ddl_bill_type_code: billType,
  //       atc_search_result: {
  //         search_flag: "registration",
  //         patient_details: { registation_no: ssn, ssn: ssn ?? "" },
  //       },
  //     });

  //   }

  //   else if (billType && billType !== "" && billType === "IPD" &&
  //     (patientDetail?.patient_encounter_id ?? 0) > 0 && (param_patient_encounter_id ?? 0) > 0 &&
  //     (!admision_number || admision_number === "")) {
  //     setValue("atc_search_result.patient_details.admission_number", patientDetail?.admission_number ?? "");
  //   }

  // }, [patientDetail, billType])




  const getPatientSearchValue = React.useCallback(
    async ({
      billType,
      patientId,
      patientEncounterId,
      uhid,
      admissionNumber,
    }: {
      billType: "OPD" | "IPD";
      patientId?: number;
      patientEncounterId?: number;
      uhid?: string;
      admissionNumber?: string;
    }) => {

      if (billType === "OPD" && uhid && uhid !== "") {
        return {
          ssn: uhid,
          registrationNo: uhid,
          admissionNumber: "",
        };
      }

      if (billType === "IPD" && admissionNumber && admissionNumber !== "") {
        return {
          ssn: "",
          registrationNo: "",
          admissionNumber,
        };
      }

      if (
        (billType === "OPD" && (patientId ?? 0) <= 0) ||
        (billType === "IPD" && (patientEncounterId ?? 0) <= 0)
      ) {
        return {
          ssn: "",
          registrationNo: "",
          admissionNumber: "",
        };
      }

      const res = await GetPatientQuickSearchEP(
        billType === "OPD" ? "GET_SSN_BY_PID" : "GET_ADMISSION_NUMBER",
        "",
        patientId ?? 0,
        "",
        "",
        patientEncounterId ?? 0,
        "1",
        "",
        true
      );

      const patient = res?.data?.[0];

      return {
        ssn: patient?.ssn ?? patient?.registation_no ?? "",
        registrationNo: patient?.ssn ?? patient?.registation_no ?? "",
        admissionNumber: patient?.admission_number ?? "",
      };
    },
    []
  );

  React.useEffect(() => {
    if (!param_bill_type || isNavigatorClickRef.current) return;

    queueMicrotask(async () => {
      const patient = await getPatientSearchValue({
        billType: param_bill_type as "OPD" | "IPD",
        patientId: param_patient_id ?? 0,
        patientEncounterId: param_patient_encounter_id ?? 0,
        uhid: param_ssn ?? "",
        admissionNumber: param_admission_number ?? "",
      });
      startTransition(() => {


        if (param_bill_type === "OPD") {
          reset({
            ...defaultValue,
            ddl_bill_type_code: "OPD",
            billing_header_id: param_billing_header_id ?? 0,
            atc_search_result: {
              search_flag: "registration",
              patient_details: {
                patient_id: param_patient_id ?? 0,
                registation_no: patient.ssn,
                ssn: patient.ssn,
              },
            },
          });

          if ((param_billing_header_id ?? 0) > 0) {
            queueMicrotask(() => {
              setValue("billing_header_id", param_billing_header_id ?? 0);
              setForceAmountRefresh(uuidv4());
            });

          }


        } else {
          reset({
            ...defaultValue,
            ddl_bill_type_code: "IPD",
            atc_search_result: {
              search_flag: "admission",
              patient_details: {
                patient_encounter_id: param_patient_encounter_id ?? 0,
                admission_number: patient.admissionNumber,
              },
            },
          });
        }
      });

    });
  }, [param_bill_type, param_patient_id, param_patient_encounter_id, param_billing_header_id]);


  const queryClient = useQueryClient();


  const { data: savedBillPatient } = useQuery<
    IPatientResult & { ddl_reg_type: IRegType; billing_header_id: number }
  >({
    queryKey: [
      "GetBillingHeaderDetailsEP",
      "PatientDetails",
      billingHeaderIdWatch,
      navClickProps
    ],
    refetchOnWindowFocus: false,
    enabled: !!(
      Number(billingHeaderIdWatch ?? 0) > 0 ||
      (admNumber && admNumber !== "") ||
      navClickProps?.flag
    ),
    queryFn: async () => {

      const jsonFilter = {
        admision_number: billTypeWatch === "IPD" ? admNumber : "",
        nav_flag: navClickProps?.flag,
        bill_type: billTypeWatch,
        patient_id: navClickProps?.patient_id ?? 0,
        patient_encounter_id: navClickProps?.patient_encounter_id ?? 0,
      };

      const res = await GetBillingHeaderDetailsEP(
        billingHeaderIdWatch,
        "PATIENT_DETAILS",
        true,
        5,
        1,
        JSON.stringify(jsonFilter),
      );
      return res?.data;
    },
  });

  console.log('savedBillPatient-PATIENT_DETAILS-', savedBillPatient, billingHeaderIdWatch, admNumber);


  const { data: requisitionHeaderDetails } = useQuery<IReqHeaderDetails>({
    queryKey: [
      "GetBillingHeaderDetailsEP",
      "PatientDetails",
      requisitionHeaderIdWatch,
      navClickProps,
    ],
    refetchOnWindowFocus: false,
    enabled: Number(requisitionHeaderIdWatch ?? 0) > 0 && !!navClickProps?.flag,
    queryFn: async () => {

      const jsonFilter = {
        nav_flag: navClickProps?.flag,
        bill_type: billTypeWatch,
        patient_id: navClickProps?.patient_id ?? 0,
        patient_encounter_id: navClickProps?.patient_encounter_id ?? 0,
        requisition_header_id: requisitionHeaderIdWatch ?? 0
      };

      const res = await GetBillingHeaderDetailsEP(
        0,
        "REQUISITION_HEADER_DETAILS",
        true,
        5,
        1,
        JSON.stringify(jsonFilter),
      );
      return res?.data;
    },
  });


  const updatePatientSearchQueryParams = React.useCallback(
    (patientEncounterId: number) => {
      const params = new URLSearchParams(searchParams.toString());

      params.set("bill_type", "IPD");
      params.set("patient_encounter_id", String(patientEncounterId));

      window.history.replaceState(
        window.history.state,
        "",
        `${pathname}?${params.toString()}`
      );
    },
    [router, pathname, searchParams]
  );

  React.useEffect(() => {
    if (billTypeWatch !== "IPD") return;

    const encounterId =
      searchResultWatch?.patient_details?.patient_encounter_id ?? 0;

    if (encounterId > 0) {
      updatePatientSearchQueryParams(encounterId);
    }
  }, [
    billTypeWatch,
    searchResultWatch?.patient_details?.patient_encounter_id,
  ]);


  const validateDiscountApproval = (
    billingItemList: any[],
    anchor?: HTMLElement | null,
  ) => {
    debugger;
    const pendingApprovalItems =
      billingItemList?.flatMap((item: any) =>
        (item?.item_dicount_list ?? [])
          .filter(
            (disc: any) =>
              Number(disc?.discount_amount ?? 0) > 0 &&
              !disc?.ddl_discount_approved_by?.employee_id,
          )
          .map((disc: any) => ({
            ...disc,
            item_ref_id: item?.ref_id,
            item_name: item?.items?.item_name,
          })),
      ) ?? [];

    if (pendingApprovalItems.length > 0) {
      setPendingApprovalDiscounts(pendingApprovalItems);

      setApprovalAnchorEl(anchor ?? null);

      toast.warning("Please select approved by for discount.");

      return false;
    }

    return true;
  };

  React.useEffect(() => {
    const seletedADM = searchResultWatch?.patient_details?.admission_number;
    const billHeaderId = searchResultWatch?.patient_details?.billing_header_id;
    if (seletedADM) {
      setIPDNavSelectedDetails((prev) => ({
        ...prev,
        admissionNumber: seletedADM ?? "",
      }));
    }

    if (billTypeWatch === "IPD") {
      queueMicrotask(() => {
        if ((billHeaderId ?? 0) > 0) {
          setValue("billing_header_id", billHeaderId ?? 0);
        }
      });
    }
  }, [searchResultWatch]);


  React.useEffect(() => {
    setPatientsDetail(null);
    if (regTypeWatch === "ADV_BOOKING") {
      setValue("atc_search_result", {
        search_flag: "ADV_BOOKING",
        patient_details: null,
      });
    } else {
      setValue("atc_search_result.patient_details", null);
    }
  }, [regTypeWatch]);



  React.useEffect(() => {

    const vValue = getValues();

    // if (isBillTypeChanging.current === true) {
    //   isBillTypeChanging.current = false;

    //   if (billTypeWatch === "OPD") {
    //     setPatientsFlag("registration");
    //     setValue("atc_search_result", {
    //       search_flag: regTypeWatch === "ADV_BOOKING" ? "ADV_BOOKING" : "registration",
    //       patient_details: null,
    //     });
    //   } else if (billTypeWatch === "IPD") {
    //     setPatientsFlag("FOR_ADDMITTED_ADMISSION");

    //     setValue("atc_search_result", {
    //       search_flag: "admission",
    //       patient_details: null,
    //     });

    //   } else if (billTypeWatch === "CR") {

    //     setPatientsFlag("OPD_BILL_NUMBER");
    //     setValue("atc_search_result", {
    //       search_flag: vValue.atc_search_result?.patient_details ? vValue.atc_search_result?.search_flag : "OPD_BILL_NUMBER",
    //       patient_details: null,
    //     });
    //   }

    //   return;
    // }

    debugger;
    if (billTypeWatch === "OPD") {
      setPatientsFlag("registration");
      setValue("atc_search_result", {
        search_flag: regTypeWatch === "ADV_BOOKING" ? "ADV_BOOKING" : "registration",
        patient_details:
          Number(savedBillPatient?.patient_id) > 0
            ? savedBillPatient
            : vValue?.atc_search_result?.patient_details,
      });
    } else if (billTypeWatch === "IPD") {
      setPatientsFlag("FOR_ADDMITTED_ADMISSION");

      setValue("atc_search_result", {
        search_flag: "admission",
        patient_details:
          Number(savedBillPatient?.patient_id) > 0 ? savedBillPatient : null,
      });

      const admNum = savedBillPatient?.admission_number;

      if (admNum && admNum !== "") {
        setIPDNavSelectedDetails((prev) => ({
          ...prev,
          admissionNumber: admNum ?? "",
        }));
      }
    } else if (billTypeWatch === "CR") {

      setPatientsFlag("OPD_BILL_NUMBER");
      setValue("atc_search_result", {
        search_flag: vValue.atc_search_result?.patient_details ? vValue.atc_search_result?.search_flag : "OPD_BILL_NUMBER",
        patient_details: vValue.atc_search_result?.patient_details,
      });
    }

    let dTimeOut: NodeJS.Timeout | null = null;

    if ((savedBillPatient?.patient_id ?? 0) < 1) {
      dTimeOut = setTimeout(() => {
        setValue(
          "ddl_reg_type",
          savedBillPatient?.ddl_reg_type ?? ("WITH_REG" as IRegType),
        );
      }, 150);
    }
    const tempHeaderId = savedBillPatient?.billing_header_id ?? 0;

    if ((billingHeaderIdWatch ?? 0) === 0 && tempHeaderId > 0) {
      setValue("billing_header_id", tempHeaderId);
    }

    return () => {
      if (dTimeOut) {
        clearTimeout(dTimeOut);
      }
    };
  }, [billTypeWatch, savedBillPatient]);

  const {
    isLoading: isBillingItemsLoading,
    error: error,
    data: billingItemList,
    isFetching: isBillingItemsFetching,
    isError: isBillingItemsError,
  } = useQuery({
    queryKey: ["GetAllBillingItemsWithUom"],
    refetchOnWindowFocus: false,
    gcTime: 1000,
    queryFn: async () => {
      setSegmnetProperties({ ...segmentProperties, isItemLoading: true });
      return await GetAllBillingItemsWithUomEP(
        0,
        "",
        true,
        5,
        1,
        "",
        "BILLING",
      );
    },
  });

  const getSearchPatient = React.useMemo(
    () => searchResultWatch?.patient_details,
    [searchResultWatch?.patient_details],
  );
  const patientEncounterId = React.useMemo(() => {
    return getSearchPatient?.patient_encounter_id ?? 0;
  }, [getSearchPatient?.patient_encounter_id]);

  const billingDate = React.useMemo(() => {
    return billDetails?.dt_billing_date_time
  }, [billDetails?.dt_billing_date_time]);

  const priceListId = React.useMemo(() => {
    return billDetails?.ddl_price_list_id ?? 0;
  }, [billDetails?.ddl_price_list_id]);

  const {
    data: admissionDetails,
    isLoading: isAdmissionLoading,
    isFetching: isAdmissionFetching,
  } = useQuery<IGetAdmissionDetailsAgainstBillDateEP>({
    queryKey: [
      "GetAdmissionDetailsAgainstBillDate",
      patientEncounterId,
      billingDate,
    ],
    enabled: Boolean(patientEncounterId && billingDate),
    refetchOnWindowFocus: false,
    queryFn: async () => {

      const res = await GetAdmissionDetailsAgainstBillDateEP(
        patientEncounterId,
        toSqlDateTime(billingDate),
        "BILLING_PAGE",
        true,
        5,
        1,
        "",
      );

      return res?.data;
    },
  });

  const {
    data: priceItemList,
    isLoading: isPriceItemLoading,
    isFetching: isPriceItemFetching,
  } = useQuery<IGetPriceItemAgainstPriceListEP[]>({
    queryKey: ["GetPriceItemAgainstPriceList", priceListId, billingDate, admissionDetails?.facility_id, billDetails?.atc_customer?.customer_location_id],
    enabled: (priceListId ?? 0) > 0,
    refetchOnWindowFocus: false,
    queryFn: async () => {
      const res = await GetPriceItemAgainstPriceListEP(
        toSqlDate(billingDate ?? new Date()),
        priceListId,
        "BILLING",
        true,
        5,
        1,
        billDetails?.atc_customer?.customer_location_id,
        admissionDetails?.facility_id
      );
      return res?.data;
    },
  });

  const { data: billTypeListTemp } = useQuery({
    queryKey: ["BILLING_CONTENT_BILL_TYPE", "Bill Type"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      const res = await GetQuickCodesEP(
        "BILLING_CONTENT_BILL_TYPE",
        true,
        5,
        1,
      );
      return res?.data;
    },
  });

  const { data: systemProfileValues } = useQuery<IGetSystemProfileValuesEP>({
    queryKey: ["GetSystemProfileValuesEP"],
    queryFn: async () => {
      const profileNames = "BMS_SHOW_ONLY_SAME_FACILITY_ITEM_DEPARTMENTS";
      const res = await GetSystemProfileValuesEP(profileNames, true);
      const data = res?.data;

      return data?.find(
        (x: IGetSystemProfileValuesEP) =>
          x?.system_profile_name ===
          "BMS_SHOW_ONLY_SAME_FACILITY_ITEM_DEPARTMENTS",
      );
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

  const [isIPDBill, setIsNewIPDBill] = React.useState<boolean>(false);

  const profileMap = React.useMemo(() => {
    return (
      profileValueData?.reduce<Record<string, string>>((acc, cur) => {
        acc[cur.profile_code] = cur.profile_defind_value ?? "";
        return acc;
      }, {}) ?? {}
    );
  }, [profileValueData]);

  

  const getProfileValue = React.useMemo(() => {
      const is_dues_allowed = profileMap?.[
       billDetails?.sponser_type_code?.toLowerCase() === "cash"
        ? "DUES_ON_OPD_ALLOWED"
        : "DUES_ON_CORPORATE_OPD_ALLOWED"
    ];


    const isShowAbhaLinkButon = profileMap?.["ABDM_DATA_LINK"];
    const isIPD = profileMap?.["IPD_YES_NO"];


    console.log('profileValueData-',is_dues_allowed);
    

    return {
      is_dues_allowed: is_dues_allowed?.toLowerCase() === "yes",
      isShowAbhaLinkButon: isShowAbhaLinkButon?.toLowerCase() === "yes",
      isIPD: isIPD?.toLowerCase() === "yes",
    };
  }, [profileMap,billDetails?.sponser_type_code]);

  // console.log('profileValueData=', getProfileValue?.is_dues_allowed,profileMap, (
  //   billDetails?.sponser_type_code?.toLowerCase() === "cash"
  //     ? "DUES_ON_OPD_ALLOWED"
  //     : "DUES_ON_CORPORATE_OPD_ALLOWED"

  // ), profileValueData);


  const getPermission: IBillingPermission = React.useMemo(() => {
    const viewBillVisible = userPermission?.web_functions?.find(
      (x) => x.function_code === "100" && x.function_number === "100",
    );
    const sponsorDetailsVisible = userPermission?.web_functions?.find(
      (x) =>
        x.function_code === "Sponsor_Details" && x.function_number === "220",
    );
    const finalizeBill = userPermission?.web_functions?.find(
      (x) => x.function_code === "Finalize_Bill" && x.function_number === "230",
    );
    const funDuesAllowed = userPermission?.web_functions?.find(
      (x) => x.function_code === "120" && x.function_number === "120",
    );

    const isOPDVisbile = userPermission?.web_functions?.find(
      (x) => x.function_code === "40" && x.function_number === "40",
    );
    const isIPDVisible = userPermission?.web_functions?.find(
      (x) => x.function_code === "30" && x.function_number === "30",
    );
    const isOPDReturnVisible = userPermission?.web_functions?.find(
      (x) => x.function_code === "110" && x.function_number === "110",
    );

    const isCasualReturnVisible = userPermission?.web_functions?.find(
      (x) => x.function_code === "200" && x.function_number === "200",
    );

    const isRequisitionVisible = userPermission?.web_functions?.find(
      (x) => x.function_code === "50" && x.function_number === "50",
    );

    const isStockReturnVisible = userPermission?.web_functions?.find(
      (x) => x.function_code === "90" && x.function_number === "90",
    );

    return {
      add_allowed: userPermission?.add_allowed ?? false,
      view_allowed: userPermission?.view_allowed ?? false,
      update_allowed: userPermission?.update_allowed ?? false,
      delete_allowed: userPermission?.delete_allowed ?? false,
      print_allowed: userPermission?.print_allowed ?? false,
      cancel_allowed: userPermission?.cancel_allowed ?? false,
      is_view_bill_visible: viewBillVisible?.is_exclude !== true,
      is_sponsor_details_visible: sponsorDetailsVisible?.is_exclude !== true,
      is_finalize_bill_visible: finalizeBill?.is_exclude !== true,
      is_dues_allowed: funDuesAllowed?.is_exclude !== true,
      isOPDVisbile: isOPDVisbile?.is_exclude !== true,
      isIPDVisible:
        getProfileValue.isIPD === true && isIPDVisible?.is_exclude !== true,
      isOPDReturnVisible: isOPDReturnVisible?.is_exclude !== true,
      isCasualReturnVisible: isCasualReturnVisible?.is_exclude !== true,
      isRequisitionVisible: isRequisitionVisible?.is_exclude !== true,
      isStockReturnVisible: isStockReturnVisible?.is_exclude !== true,
    };
  }, [userPermission, getProfileValue?.isIPD]);

  const billTypeList = React.useMemo(() => {
    return billTypeListTemp?.filter((item: IQuickCode) => {
      if (item.value === "OPD") {
        return getPermission.isOPDVisbile;
      }

      if (item.value === "IPD") {
        return getPermission.isIPDVisible;
      }

      if (item.value === "REQUISITION" || item.value === "REQUISITION_RETURN") {
        return getPermission.isRequisitionVisible;
      }

      if (item.value === "OPD_RETURN") {
        return getPermission.isOPDReturnVisible;
      }

      if (item.value === "CR") {
        return getPermission.isCasualReturnVisible;
      }

      return true;
    });
  }, [
    billTypeListTemp,
    getPermission.isOPDVisbile,
    getPermission.isIPDVisible,
    getPermission.isRequisitionVisible,
    getPermission.isOPDReturnVisible,
    getPermission.isCasualReturnVisible,
  ]);

  const handleBillDateRestriction = React.useCallback(() => {
    const opdRestriction =
      profileMap?.["OPD_BILLING_BACK_DATE_RESTRICTION"]?.toLowerCase() ===
      "yes";
    const ipdRestriction =
      profileMap?.["IPD_BILLING_BACK_DATE_RESTRICTION"]?.toLowerCase() ===
      "yes";

    let isDisabled = true;

    if (billTypeWatch === "OPD") {
      isDisabled = opdRestriction;
    } else if (billTypeWatch === "IPD") {
      isDisabled = ipdRestriction;
    }

    setIsBillDateDisbled(isDisabled);
  }, [profileMap, billTypeWatch]);

  const toggleBillDateDisabled = React.useCallback((flag: boolean) => {
    setIsBillDateDisbled((prev) => {
      if (prev === flag) return prev;
      return flag;
    });
  }, []);

  React.useEffect(() => {
    handleBillDateRestriction();
  }, [handleBillDateRestriction]);

  const isDuesAllowed = React.useMemo(() => {
    return (
      getProfileValue.is_dues_allowed === true &&
      getPermission.is_dues_allowed === true
    );
  }, [getProfileValue.is_dues_allowed, getPermission.is_dues_allowed]);

  React.useEffect(() => {
    setItemToBillingItemDb();
  }, [billingItemList?.data]);

  const setItemToBillingItemDb = async () => {
    await useBillingItem?.clearBillingItems();

    if (billingItemList?.data) {
      const res = await useBillingItem?.addBillingItems(
        billingItemList?.data as IBillingItemWithUom[],
      );
    } else {
      useBillingItem?.addBillingItems([]);
    }

    setSegmnetProperties({ ...segmentProperties, isItemLoading: false });
  };

  const handleGetpatientDetail = React.useCallback(
    async (
      vPatientData:
        | IPatientAdmissionBillingDetails
        | IPatientRegDetailsTem1
        | IPatientTemplateRes1,
    ) => {
      console.log('patientWithoutRefRef.current--', "Data");

      setPatientsDetail(
        vPatientData as IPatientAdmissionBillingDetails &
        IPatientRegDetailsTem1,
      );
    },
    [],
  );

  const {
    isLoading: isFormLoading,
    error: formError,
    data: formData,
    isFetching: isdetailsFetching,
    isError: isFormError,
    refetch,
  } = useQuery({
    queryKey: ["hcs_user_help_desk_section"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      let res = await GetUserFormRuleEP("bms_billing");

      if (res && res.data[0]) {
        let data = res?.data[0];
        return data;
      } else {
        return {};
      }
    },
  });

  const segmentColValues: IBmsBillFormTab | undefined = React.useMemo(() => {
    const segmentValues: IBmsBillFormTab = {};

    if (!isFormError && formData) {
      for (const [key, value] of Object.entries(formData)) {
        if (Array.isArray(value)) {
          for (const f_tabs of value) {
            segmentValues[
              f_tabs.tab_internal_control_id as unknown as "tab_filter_section"
            ] = f_tabs;

            for (const c_tabs of Object.entries(f_tabs)) {
              var ccl = new Map();
              if (Array.isArray(c_tabs[1])) {
                for (const f_ccl of c_tabs[1]) {
                  ccl.set(f_ccl.column_internal_control_id, f_ccl);
                }
                if (segmentValues) {
                  segmentValues[
                    f_tabs?.tab_internal_control_id as unknown as "tab_filter_section"
                  ]!.columns = Object.fromEntries(ccl);
                }
              }
            }
          }
        }
      }

      return {
        ...(segmentValues as IBmsBillFormTab),
      } as IBmsBillFormTab;
    }
  }, [formData]);

  const filterColumns = segmentColValues?.tab_filter_section?.columns;

  const {
    data: billingSummary,
    isLoading: isBillingSummaryLoading,
    refetch: refetchBillingSummary,
  } = useQuery<IBillingHeaderSummary>({
    queryKey: ["GetBillingHeaderDetailsEP", billingHeaderIdWatch],
    enabled: billingHeaderIdWatch > 0,
    refetchOnWindowFocus: false,
    queryFn: async () => {
      const res = await GetBillingHeaderDetailsEP(
        billingHeaderIdWatch,
        "BILLING_SUMMARY",
        true,
        5,
        1
      );

      return res?.data;
    },
  });

  const addtionalClear = (newBillType?: IBillType) => {

    setIPDNavSelectedDetails(undefined);
    setTempBillDetails(null);
    setIsTempItemClick(false);

    billingDetailsRef.current?.reset();
    patientWithoutRefRef.current?.reset();

    setPatientsDetail(null);

  }


  const onHandleRefetchBillingSummary = React.useCallback(() => {
    refetchBillingSummary();
  }, [])

  const clearAll = React.useCallback(
    (
      isAdditionalClear?: boolean,
      action?: "ON_BILL_WATCH" | "ON_CHNAGE" | "SEARCH_RF_ON_CHANGE",
      data?: IClearAll
    ) => {
      try {
        setIsInfiniteScrollMode(false);
        const vValue = getValues();
        setIsStockReturnMode(false);
        isBillTypeChanging.current = false;
        if (isAdditionalClear && (vValue?.ddl_bill_type_code !== 'IPD' || data?.new_bill_type !== 'IPD')) {
          clearBillingQueryParams();
        }
        navigatorRef.current?.clear();
        tempBillRef.current?.fullRefresh();
        setIsEditable(false);
        onHandlesetIsSavedItemEdited(false);
        setIsItemDetailVisible(true);
        setNavClickProps(null);
        setForceAmountRefresh(uuidv4());
        setBillingTotals({
          total_line_amount: 0,
          total_payable_amount: 0,
          total_discount: 0,
          billing_amount: 0,
          after_discount: 0,
          total_tax_amount: 0,
        });

        setIsNewIPDBill(false);

        if (vValue?.ddl_bill_type_code === "OPD" || vValue?.ddl_bill_type_code === "CR") {
          reset({
            ...defaultValue,
            ddl_bill_type_code: (action === "ON_CHNAGE" && data?.new_bill_type) ? data.new_bill_type : vValue.ddl_bill_type_code,
            billing_header_id: 0,
            ddl_reg_type: vValue.ddl_reg_type,
            atc_search_result:
              billTypeWatch === "IPD"
                ? vValue?.atc_search_result
                : {
                  ...defaultValue?.atc_search_result,
                  search_flag: vValue.ddl_reg_type === "ADV_BOOKING" ? "ADV_BOOKING" : vValue?.ddl_bill_type_code === "CR" ? "OPD_BILL_NUMBER" : "registration"
                },
          });

          setValue(
            "atc_search_result.patient_details",
            action === "ON_BILL_WATCH" || action === "SEARCH_RF_ON_CHANGE"
              ? vValue?.atc_search_result?.patient_details
              : null,
          );
          addtionalClear();
        }

        if (action === "ON_CHNAGE") {

          if (data?.is_ipd_to_opd === true) {
            isBillTypeChanging.current = true;
            queryClient.removeQueries({
              queryKey: ["GetBillingHeaderDetailsEP", "PatientDetails"],
            });
          }

          addtionalClear(data?.new_bill_type);

          if (vValue?.ddl_bill_type_code === "IPD") {
            reset({
              ...defaultValue,
              ddl_bill_type_code: data?.new_bill_type,
            })
          }
        }

        setIsTempItemClick(false);
        setTempBillDetails(null);

        billingItemRef.current?.reset(isAdditionalClear);
        billAmountRef.current?.reset();
        handleBillDateRestriction();
      } catch (error) {
        toast.error("Something went wrong while clearing.");
        return false;
      }

      return true;
    },
    [getValues],
  );


  const clearBillingQueryParams = React.useCallback(() => {
    const params = new URLSearchParams(searchParams.toString());

    params.delete("bill_type");
    params.delete("ssn");
    params.delete("admision_number");
    params.delete("patient_encounter_id");
    params.delete("patient_id");
    params.delete("billing_header_id");
    params.delete("patient_id");

    const query = params.toString();

    window.history.replaceState(
      window.history.state,
      "",
      query ? `${pathname}?${query}` : pathname
    );

  }, [pathname, searchParams]);

  const validate = React.useCallback(() => {
    if (!billTypeWatch) {
      toast.error("Please select bill type");
      return false;
    }

    if (
      Number(patientDetail?.patient_id ?? 0) < 1 &&
      (regTypeWatch === "WITH_REG" || regTypeWatch === "ADV_BOOKING")
    ) {
      toast.error("Please select patient.");
      return false;
    }

    return true;
  }, [billTypeWatch, patientDetail, regTypeWatch]);

  const getPatientDetails = async () => {
    const formDataRes: IIWORefDefaultValueRes | undefined =
      await patientWithoutRefRef?.current?.getData();

    const formData = formDataRes?.data;
    const pDef = patientDetail;

    const phoneNum: IPhoneInput = {
      dialingCode: "+91",
      type: "BOTH",
      value: (formData?.lib_mobile_no ?? pDef?.cell_phone) as string,
    };

    const defaultValueEmpty: IWORefDefaultValue = {
      reference_id: formData?.reference_id ?? uuidv4(),
      ddl_saluation_id: formData?.ddl_saluation_id ?? pDef?.salutation_id,
      txt_first_name: formData?.txt_first_name ?? pDef?.First_name,
      txt_middle_name: formData?.txt_middle_name ?? pDef?.Middle_name,
      txt_last_name: formData?.txt_last_name ?? pDef?.last_name,
      dt_date_of_birth: (formData?.dt_date_of_birth ??
        pDef?.date_of_birth) as string,
      ddl_gender_code: formData?.ddl_gender_code ?? pDef?.gender,
      txt_father_name: formData?.txt_father_name ?? pDef?.father_name,
      ddl_father_salutation_id:
        formData?.ddl_father_salutation_id ?? pDef?.father_salutation_id,
      txt_spouse_name: formData?.txt_spouse_name ?? pDef?.spouse_name,
      ddl_spouse_salutation_id:
        formData?.ddl_spouse_salutation_id ?? pDef?.spouse_salutation_id,
      lib_mobile_no: phoneNum,
      txt_patient_email: formData?.txt_patient_email ?? pDef?.email,
      img_profile_image: formData?.img_profile_image ?? null,
      patient_id: formData?.patient_id ?? patientDetail?.patient_id ?? 0,
      ddl_city_id: formData?.ddl_city_id ?? patientDetail?.city_id ?? null,
      txt_address: formData?.txt_address ?? patientDetail?.patient_address,
      ddl_country_id: formData?.ddl_country_id ?? patientDetail?.country_id,
      ddl_state_id: formData?.ddl_state_id ?? patientDetail?.state_id,
      ddl_district_id: formData?.ddl_district_id ?? patientDetail?.district_id,
      txt_location_name:
        ((formData?.txt_location_name ??
          patientDetail?.location_name) as string) ?? null,
      txt_address1: formData?.txt_address1 ?? patientDetail?.address1,
      txt_address2: formData?.txt_address2 ?? patientDetail?.address2,
      txt_address3: formData?.txt_address3 ?? patientDetail?.address3,
      txt_zip_code: formData?.txt_zip_code ?? patientDetail?.txt_zip,
      txt_landmark: (formData?.txt_landmark ??
        patientDetail?.landmark) as string,
      ddl_address_type_id:
        ((formData?.ddl_address_type_id ??
          patientDetail?.address_type_id) as number) ?? null,
      admission_number: patientDetail?.admission_number,
    };

    const res: IIWORefDefaultValueRes = {
      data: defaultValueEmpty,
      isValid:
        regTypeWatch === "WITH_REG" || regTypeWatch === "ADV_BOOKING"
          ? true
          : (formDataRes?.isValid as boolean),
    };

    return res;
  };

  const refreshNavigator = React.useCallback(
    (refreshKey: string, billingHeaderId?: number) => {
      navigatorRef.current?.refresh(
        new Date(),
        "",
        refreshKey,
        billingHeaderId,
      );
    },
    [],
  );

  const refreshIPDNavigator = React.useCallback(
    (billingDate: Date, temp_bill_number?: string) => {
      if (billTypeWatch === "IPD") {
        tempBillRef.current?.refresh(billingDate, temp_bill_number);
      }
    },
    [billTypeWatch],
  );

  const updateBillingQueryParams = React.useCallback(
    (res: IOnClickBillingNavItem) => {
      const params = new URLSearchParams();

      params.set("bill_type", res.bill_type ?? "");

      if (res.bill_type === "OPD") {
        params.set("billing_header_id", String(res.billing_header_id));
        params.set("patient_id", String(res.patient_id ?? 0));
      } else if (res.bill_type === "IPD") {
        params.set(
          "patient_encounter_id",
          String(res.patient_encounter_id ?? 0)
        );
      }
      window.history.replaceState(
        window.history.state,
        "",
        `${pathname}?${params.toString()}`
      );
    },
    [pathname]
  );



  const onHandleClickReqReturnItem = React.useCallback(
    (res: IOnClickReqReturnNavItem) => {
      clearBillingQueryParams();
      isNavigatorClickRef.current = true;

      flushSync(() => {
        clearAll(true);
      });
      const bType = res?.bill_Type;

      queueMicrotask(() => {
        setValue("ddl_bill_type_code", bType);
        setValue("requisition_header_id", res?.requisition_header_id ?? 0);
        setValue("status", res?.status);

        setNavClickProps({
          flag: "REQUISITION_RETURN",
          patient_id: res?.patient_id,
          patient_encounter_id: bType === "IPD" ? res?.patient_encounter_id : 0,
          requisition_date: res?.requisition_date ?? "",
          requisition_number: res?.requisition_number ?? '',
          remarks: res?.remarks

        });
        setIsItemDetailVisible(false);
        updateBillingQueryParams({
          bill_type: bType,
          billing_header_id: 0,
          patient_encounter_id: bType === "IPD" ? res?.patient_encounter_id : 0,
        });
      });

    },
    [],
  );


  const onClickReqNavItem = React.useCallback(
    (res: IOnClickReqNavItem) => {

      clearBillingQueryParams();
      isNavigatorClickRef.current = true;

      flushSync(() => {
        clearAll(true);
      });
      const bType = res?.bill_Type;

      queueMicrotask(() => {
        setValue("ddl_bill_type_code", bType);
        setValue("requisition_header_id", res?.requisition_header_id ?? 0);

        setNavClickProps({
          flag: "REQUISITION",
          patient_id: res?.patient_id,
          patient_encounter_id: bType === "IPD" ? res?.patient_encounter_id : 0,
        });
        setIsItemDetailVisible(false);
        updateBillingQueryParams({
          bill_type: res?.bill_Type,
          patient_encounter_id: res?.patient_encounter_id ?? 0,
          billing_header_id: 0,
          patient_id: res?.patient_id
        });

        setSelectedReqNavItem(res);

      });

    },
    [],
  );


  const onClickBillingNavItem = React.useCallback(
    (res: IOnClickBillingNavItem) => {
      lastNavClickRef.current = res;
      clearBillingQueryParams();
      isNavigatorClickRef.current = true;
      flushSync(() => {
        clearAll(true);
      });
      const bType = res?.bill_type;
      const headerId = Number(res?.billing_header_id ?? 0);
      tempBillRef.current?.fullRefresh();

      queueMicrotask(() => {
        setValue("ddl_bill_type_code", bType);
        setValue(
          "status",
          res?.bill_status === "Final" ? "Final" : res?.status,
        );
        setValue("billing_header_id", headerId ?? 0);
        updateBillingQueryParams(res);
        setTimeout(() => {
          setForceAmountRefresh(uuidv4());
        }, 120)

      });
    },
    [],
  );

  const refreshAfterBillCancel = React.useCallback(
    (isReturnAmountAvailable: boolean) => {
      if (isReturnAmountAvailable && userPermissionPayReturn?.view_allowed) {
        setSegmentProp((prev) => ({ ...prev, openPaymentReturnConfirm: true, return_source: "CANCEL" }))
        return;
      }

      startTransition(() => {
        const vData = getValues();

        refreshNavigator(uuidv4(), vData.billing_header_id ?? 0);

        reset({
          ...vData,
          status: "Cancel",
        });

        billingDetailsRef.current?.forceRefresh(uuidv4());

        setForceAmountRefresh(uuidv4());

        // if (lastNavClickRef.current) {
        //   onClickBillingNavItem(
        //     lastNavClickRef.current
        //   );
        // }
      });
    },
    [userPermissionPayReturn?.view_allowed, refreshNavigator],
  );

  const handleAfterCancelCompleted = () => {
    const vData = getValues();

    refreshNavigator(uuidv4(), vData.billing_header_id ?? 0);

    reset({
      ...vData,
      status: "Cancel",
    });

    setForceAmountRefresh(uuidv4());
  };

  const handleAfterReturn = () => {
    const vData = getValues();

    refreshNavigator(uuidv4(), vData.billing_header_id ?? 0);

    reset({
      ...vData,
    });

    setForceAmountRefresh(uuidv4());
  };

  const handleReturnMoneyYes = () => {
    setSegmentProp((prev) => ({ ...prev, openPaymentReturnConfirm: false, return_source: "" }))
    setOpenPaymentReturnModal(true);
  };

  const handleReturnMoneyNo = () => {
    setSegmentProp((prev) => ({ ...prev, openPaymentReturnConfirm: false, return_source: "" }))
    handleAfterReturn();
  };

  const isNewIPDBill = React.useMemo(
    () => billTypeWatch === "IPD" && tempBillDetails == null,
    [billTypeWatch, tempBillDetails],
  );

  const [removeService, setRemoveService] = React.useState({
    isPopper: false,
    removeIndex: 0,
  });

  React.useEffect(() => {
    onHandleSetFocus();
  }, [billTypeWatch]);

  const onHandleSetFocus = React.useCallback(async () => {
    let dTimeOut: NodeJS.Timeout | null = null;
    if (billTypeWatch) {
      dTimeOut = setTimeout(() => {
        if (billTypeWatch === "IPD") {
          if (billingHeaderIdWatch > 0) {
            billingItemRef.current?.initFocus();
          } else {
            setFocus("atc_search_result");
          }
        } else if (billTypeWatch == "OPD") {
          setFocus("atc_search_result");
        }
      }, 150);
    }
    return () => {
      if (dTimeOut) {
        clearTimeout(dTimeOut);
      }
    };
  }, [billTypeWatch, billingHeaderIdWatch]);

  const setFocusToReceviedAmt = () => {
    billAmountRef.current?.setFocus("RECEIVED_AMOUNT");
  };

  const onHandleClickSave = React.useCallback(
    async (
      anchor?: HTMLElement | null,
      approvedDiscounts?: IItemDiscount[] | IItemDiscountRow[],
    ) => {
      const isValid = validate();
      const patientDetails = await getPatientDetails();
      let isSuccess = false;

      if (isValid === true && patientDetails?.isValid) {
        const vValue = getValues();

        try {
          const billingDetails = await billingDetailsRef.current?.getData();

          if (billingDetails?.isValidate === true) {
            let billingItems = await billingItemRef.current?.getData();

            let billingItemList = billingItems?.data ?? [];

            if ((approvedDiscounts?.length ?? 0) > 0) {
              billingItemList = billingItemList?.map((item: any) => {
                const updatedDiscountList = (item?.item_dicount_list ?? []).map(
                  (disc: any) => {
                    const matched = approvedDiscounts?.find(
                      (u: any) =>
                        u.item_ref_id === item.ref_id &&
                        u.discount_type_id === disc.discount_type_id,
                    );
                    if (!matched) return disc;
                    return {
                      ...disc,
                      ddl_discount_approved_by:
                        matched?.ddl_discount_approved_by,
                    };
                  },
                );

                return {
                  ...item,
                  item_dicount_list: updatedDiscountList,
                };
              });

              billingItems = {
                isValid: billingItems?.isValid ?? true,
                data: billingItemList,
              };
            }

            const isValidDiscountApproval = validateDiscountApproval(
              billingItemList ?? [],
              anchor,
            );

            if (!isValidDiscountApproval) {
              isSuccess = false;
              return false;
            }

            const billAmt = await billAmountRef.current?.getData();

            if (billTypeWatch === "OPD") {
              const totalReceivedAmount =
                billAmt?.data?.reduce(
                  (sum, item) => sum + Number(item.txt_received_amount ?? 0),
                  0,
                ) ?? 0;

              const totalPayableAmount =
                billingTotals?.total_payable_amount ?? 0;

              if (
                !isDuesAllowed === true &&
                totalReceivedAmount < totalPayableAmount
              ) {
                toast.error("Dues Not Allowed.");
                setFocusToReceviedAmt();
                isSuccess = false;
                return false;
              }

              if (
                (vValue?.billing_header_id ?? 0) < 1 &&
                totalReceivedAmount > totalPayableAmount
              ) {
                toast.error(
                  "Received amount cannot be greater than payable amount" +
                  totalPayableAmount,
                );
                isSuccess = false;
                return false;
              }
            }

            if (billingItems?.isValid === true) {
              setSegmnetProperties({ ...segmentProperties, isSaving: true });

              const packageJson = await billingItemRef.current?.getPackageJson() ?? [];

              const data: IInsertUpdateBillingEP = {
                billing_header_id: vValue?.billing_header_id ?? 0,
                billing_type: billTypeWatch as string,
                json_patient_details: JSON.stringify([patientDetails?.data]),
                json_billing_details: JSON.stringify([billingDetails?.data]),
                json_billing_items: JSON.stringify(billingItems?.data),
                json_receipt_details: JSON.stringify(billAmt?.data),
                total_discount_amount: billingTotals?.total_discount,
                json_package_list: JSON.stringify(packageJson),
                status: 1,
                language_id: 0,
                location_id: 0,
                json_filter: JSON.stringify({
                  is_new_ipd_billing: isNewIPDBill ? 1 : 0,
                }),
              };

              const res = await InsertUpdateBillingEP(data);

              toastAT[res.action as "success"]({
                title: res?.title,
                description: res?.message?.description,
              });
              const result = res?.data;

              if (res.action === "success") {
                setForceAmountRefresh(uuidv4());
                onHandlesetIsSavedItemEdited(false);
                const billingHeaderId = result?.billing_header_id;

                refreshNavigator(uuidv4(), billingHeaderId);
                refreshIPDNavigator(
                  billingDetails?.data?.dt_billing_date_time as Date,
                  result?.temp_bill_number,
                );

                const navClickRes = {
                  bill_type: vValue.ddl_bill_type_code,
                  billing_header_id: billingHeaderId,
                  patient_id: patientDetail?.patient_id,
                  patient_encounter_id: patientDetail?.patient_encounter_id,
                  temp_bill_number: vValue.ddl_bill_type_code === "IPD" ? result?.temp_bill_number : undefined

                }

                onClickBillingNavItem(navClickRes);

                navigatorRef2.current?.selectTab(billTypeWatch);

                if (billTypeWatch === "OPD") {
                  if (regTypeWatch === "ADV_BOOKING") {
                    setValue("ddl_reg_type", "WITH_REG");
                  }

                }

                if (
                  billTypeWatch === "IPD" &&
                  result?.temp_bill_number &&
                  result?.temp_bill_number !== ""
                ) {

                  navigatorRef2.current?.selectTab("IPD");

                  const billDate = billingDetails?.data?.dt_billing_date_time;
                  billingDetailsRef.current?.setIPDBillDetails({
                    billing_date_time: billDate ?? new Date(),
                    invoice_number: result?.temp_bill_number,
                    is_temp_bill_exists: true,
                  });

                  updateBillingQueryParams(navClickRes);

                  const params = new URLSearchParams(window.location.search);

                  params.set("temp_bill_number", result?.temp_bill_number);

                  router.replace(`?${params.toString()}`, {
                    scroll: false,
                  });

                }
                isSuccess = true;
              } else {
                const erroDesc = res?.message?.description;
                if (erroDesc && erroDesc !== "") {
                  setErrorDescription(erroDesc);
                }
              }
            }
          }
        } catch (error) {
          toast.error("Something went wrong. Please try again");
        } finally {
          setSegmnetProperties({ ...segmentProperties, isSaving: false });
        }
      }

      return isSuccess;
    },
    [
      validate,
      patientDetail,
      getPatientDetails,
      getValues,
      billTypeWatch,
      clearAll,
      refreshNavigator,
      onClickBillingNavItem,
      billingTotals,
      isNewIPDBill,
    ],
  );

  const handleCancelValidation = React.useCallback(
    async (billingHeaderId: number) => {
      if (billingHeaderId <= 0) {
        return true;
      }

      const validationRes = await CheckTestResultExistsEP(
        0,
        billingHeaderId,
        0,
        "HEADER_LEVEL",
        true,
        5,
        1,
      );

      if (!validationRes?.data?.is_valid) {
        toast.error(validationRes?.title);
        return false;
      }

      return true;
    },
    [],
  );

  const onHandleClickCancel = async (anchor?: HTMLElement | null) => {
    const isValid = await handleCancelValidation(billingHeaderIdWatch ?? 0);

    if (!isValid) return;

    setCancelAnchor(anchor as HTMLElement);
    setOpenCancelPopup(true);
  };

  ////////////
  const handleonpoperClose = () => {
    debugger;

    setRemoveService((prev) => ({ ...prev, isPopper: false, removeIndex: 0 }));
  };
  const arrowRef = React.useRef(null);
  const { refs, floatingStyles, context, middlewareData } = useFloating({
    open: removeService.isPopper,
    //onOpenChange: handleOnOpenChage,
    middleware: [
      offset(2),
      flip({ fallbackAxisSideDirection: "start", crossAxis: true }),
      shift(),
      arrow({
        element: arrowRef,
      }),
    ],
    whileElementsMounted: autoUpdate,
  });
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

  const handleOnAbhaLink = async () => {
    setRemoveService({ ...removeService, isPopper: false });
    setIsAbha(true);

    const refNum =
      billTypeWatch === "OPD"
        ? billDetails?.txt_invoice_number
        : patientDetail?.admission_number;

    const request: IABDMPushDataEP = {
      ref_id: 0,
      ref_number: refNum ?? "",
      hi_type: "Invoice",
      flag: "",
      status: true,
      user_id: 0,
      session_id: "",
      language_id: 0,
      location_id: 0,
      installation_id: 1,
      org_id: 5,
      json_filter: "",
    };

    try {
      let res = await ABDMPushDataEP(request);

      if (res && res[0]) {
        const data = res[0];
        toast[data.action as "success"](data?.title);
      } else {
        toast.error("Something went wrong. Please try again");
      }
    } catch (error) {
      toast.error("Something went wrong. Please try again");
    } finally {
      setIsAbha(false);
    }
  };

  const OnHandlePrint = async () => {
    try {
      setSegmnetProperties((prev) => ({ ...prev, isprintLoading: true }));

      const webPageUrl =
        billTypeWatch === "OPD"
          ? "BMS/bms_opd_billing"
          : "HCS/hcs_ipd_bill_detail_rpt";

      let res;

      if (billTypeWatch === "OPD") {
        res = await GetOPDBillingPrintEP({
          web_page_url: webPageUrl,
          billing_header_id: billingHeaderIdWatch ?? 0,
          report_code: "OPD_BILLING_PRINT",
          flag: "OPD",
          status: true,
          org_id: 5,
          installation_id: 1,
        });
      } else {
        res = await GetIPDBillingPrintEP({
          web_page_url: webPageUrl,
          patient_encounter_id: patientDetail?.patient_encounter_id ?? 0,
          web_page_id: 75,
          report_code: "IPD_BILLING_PRINT",
          flag: "IPD",
          status: true,
          org_id: 5,
          installation_id: 1,
          json_filter: JSON.stringify({
            temp_bill_date: tempBillDetails?.bill_date,
            temp_bill_number: tempBillDetails?.temp_bill_number,
          }),
        });
      }

      let url = URL.createObjectURL(res.body as Blob);

      const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);

      if (isMobile) {
        window.open(url, "_blank");
      } else {
        const printJS = await import("print-js").then((mod) => mod.default);
        printJS({
          printable: url, type: "pdf", onLoadingStart: () => {
            backdrop.show('Printing...');
          }, onLoadingEnd: () => { backdrop.update('Printing dialog opening...') }, onPrintDialogClose: () => { backdrop.hide(); },
        });
      }

      URL.revokeObjectURL(url);
    } catch (e) {
      toast.error("Something went wrong while printing. Please try again");
    } finally {
      setSegmnetProperties((prev) => ({ ...prev, isprintLoading: false }));
    }
  };

  const handleReloadCurrentBill = React.useCallback(() => {
    if (lastNavClickRef.current) {
      onClickBillingNavItem(lastNavClickRef.current);
    }
  }, [onClickBillingNavItem]);

  const getSearchFlag = React.useMemo(
    () => searchResultWatch?.search_flag as ISearchFlag,
    [searchResultWatch?.search_flag],
  );


  const handleStockReturnSave = React.useCallback(async () => {
    const returnData = await stockReturnRef.current?.getData();

    if (!returnData?.is_valid) {
      toast.error(returnData?.message);
      return false;
    }

    try {
      setSegmnetProperties({ ...segmentProperties, isSaving: true });

      const payload = returnData?.data?.map(
        (item: IGetBillingItemForReturnEP, index: number) => ({
          billing_line_id: item.billing_line_id,
          line_number: index + 1,
          billing_header_id: item.billing_header_id,
          unit_price: item.unit_price,
          quantity_uom_id: item.billing_uom_id,
          primary_uom_id: item.primary_uom_id,
          secondary_uom_id: item.secondary_uom_id,
          return_qty_1: Number(item.return_qty_1 ?? 0),
          quantity: Number(item.return_qty_1 ?? 0),
          return_qty_2: Number(item.return_qty_2 ?? 0),
          created_by: SessionUser?.user_id ?? 0,
          internal_requisition_line_id: null,
          remarks: item?.remarks
        }),
      );

      let billType = billTypeWatch;

      if (billTypeWatch === "CR") {

        if (getSearchFlag === "OPD_BILL_NUMBER") {
          billType = 'OPD';
        } else if (getSearchFlag === "admission") {
          billType = 'IPD';
        }

      }

      const res = await InsertBillingLineReturnItemEP({
        json_return_item: JSON.stringify(payload),
        bill_type: billType ?? "",
        status: true,
        location_id: 1,
      });

      const action = res.action;

      toastAT[action as "success"]?.({
        title: res?.title,
        description: res?.message?.description,
      });

      if (action === "success") {
        const billingHeaderId = res?.data?.billing_header_id;

        const data = res?.data;

        if (billType === "OPD") {
          navigatorRef2.current?.selectTab("OPD_RETURN");

          const amountRes = await GetBillingHeaderDetailsEP(
            billingHeaderId,
            "AMOUNT_DETAILS",
            true,
            5,
            1,
          );

          const amountData: IBillAmt = amountRes?.data;

          const duesAmount = Number(amountData?.dues_amt ?? 0);

          if (duesAmount < 0 && userPermissionPayReturn?.view_allowed) {
            setSegmentProp((prev) => ({ ...prev, openPaymentReturnConfirm: true, return_source: "RETURN" }))
          }
        }

        onClickBillingNavItem({
          bill_type: billType ?? "",
          billing_header_id: billingHeaderId,
        });

        if (
          billType === "IPD" &&
          data?.temp_bill_number &&
          data?.temp_bill_number !== ""
        ) {

          if (billTypeWatch === "CR") {
            navigatorRef2.current?.selectTab("IPD");

            const params = new URLSearchParams(window.location.search);

            params.set("temp_bill_number", data.temp_bill_number);

            router.replace(`?${params.toString()}`, {
              scroll: false,
            });
          }

          refreshIPDNavigator(new Date(), data?.temp_bill_number);

          billingDetailsRef.current?.setIPDBillDetails({
            billing_date_time: new Date(),
            invoice_number: data,
            is_temp_bill_exists: true,
          });

        }
      }

      return action === "success";
    } catch (ee) {
    } finally {
      setSegmnetProperties({ ...segmentProperties, isSaving: false });
    }

    return false;
  }, [billTypeWatch, SessionUser?.user_id, getSearchFlag]);

  const onHandleNewClick = React.useCallback(() => {
    startTransition(() => {

      clearAll(true);
      onHandleSetFocus();

      if (billTypeWatch === "IPD" && lastNavClickRef.current) {
        updateBillingQueryParams(lastNavClickRef.current);
      }

      if (billTypeWatch === "OPD") {
        setValue("atc_search_result", { search_flag: "registration", patient_details: null })
      }

      billingDetailsRef.current?.onHandleNewClick();

    });

  }, [clearAll, onHandleSetFocus, updateBillingQueryParams, billTypeWatch])

  const handleOnSubheaderButtonClick = React.useCallback(
    async (
      flag: buttonCodes,
      value: string,
      anchor?: HTMLElement | null,
      isEditable?: boolean,
    ) => {

      if (flag === "NEW") {
        try {
          setSegmnetProperties((prev) => ({
            ...prev,
            isNewLoading: true,
          }));

          await new Promise((resolve) => setTimeout(resolve, 100));

          if ((billTypeWatch === "IPD" && navClickProps?.flag === "REQUISITION_RETURN" && navClickProps?.patient_encounter_id > 0)) {
            onHandleIPDReqReturnClick()
          } else {
            onHandleNewClick();
          }

        } finally {
          setTimeout(() => {
            setSegmnetProperties((prev) => ({
              ...prev,
              isNewLoading: false,
            }));
          }, 250);
        }
      } else if (flag === "SAVE" || flag === "UPDATE") {

        if ((billTypeWatch === "IPD" && navClickProps?.flag === "REQUISITION_RETURN" && navClickProps?.patient_encounter_id > 0)) {
          onHandleReqReturnSave();
          return;
        }

        if (isStockReturnMode || billTypeWatch === "CR") {
          return await handleStockReturnSave();
        }
        const isSaved = await onHandleClickSave(anchor);
        return isSaved;
      } else if (flag === "EDIT") {
        setIsEditable(isEditable);
      } else if (flag === "CANCEL" && event) {
        await onHandleClickCancel(anchor);
      } else if (flag === "PRINT") {
        OnHandlePrint();
      } else if (flag === "CANCEL_EDIT") {
        setIsEditable(false);
        handleReloadCurrentBill();
      }
      if (flag == "ABHA_LINK") {
        handleOnAbhaLink();
      }
    },
    [
      clearAll,
      onHandleClickSave,
      onHandleClickCancel,
      billTypeWatch,
      onHandleSetFocus,
      handleOnAbhaLink,
      isStockReturnMode,
      getSearchFlag
    ],
  );

  const onHandleClickTempBill = React.useCallback(
    (data: IOnHandleClickTempBill) => {
      setTempBillDetails(data);
      setIsTempItemClick(data?.is_temp_bill_exists);

      billingDetailsRef.current?.setIPDBillDetails({
        billing_date_time: data?.is_temp_bill_exists
          ? data?.bill_date_time
          : new Date(),

        invoice_number: data?.is_temp_bill_exists ? data?.temp_bill_number : "",

        is_temp_bill_exists: data?.is_temp_bill_exists,
      });
    },
    [],
  );

  const onHandleChangeNavBillType = React.useCallback(
    (navBillType: IBillType) => {
      setSelectedNavBillType(navBillType);
    },
    [],
  );

  const onHandleClickAddRequisitionItem = React.useCallback(
    (data: IGetRequisitionLinesEP[] | undefined) => {
      setIsItemDetailVisible(true);
      navigatorRef2.current?.selectTab(billTypeWatch);
      setTimeout(() => {
        billingItemRef.current?.addRequistionItemToList(
          data as IGetRequisitionLinesEP[],
        );
      }, 200);
    },
    [billingItemRef, billTypeWatch],
  );

  const handleIPDNewBillDetect = React.useCallback((isNew: boolean) => {
    setIsNewIPDBill(isNew);
  }, []);

  const onSuccessfullyDelete = React.useCallback(() => {
    setForceAmountRefresh(uuidv4());
  }, []);

  const onHandlesetIsSavedItemEdited = React.useCallback(
    (isSavedItemEdited: boolean) => {
      setIsSavedItemEdited(isSavedItemEdited);
    },
    [],
  );

  const memoBillDetails = React.useMemo<IBillDtails | null>(() => {
    if (Number(billingHeaderIdWatch ?? 0) < 1) {
      return null;
    }

    return {
      billing_header_id: billingHeaderIdWatch ?? 0,
      bill_type: billTypeWatch ?? "",
      billing_number: billDetails?.txt_invoice_number ?? "",
      billing_date: billDetails?.dt_billing_date_time
        ? (format(
          billDetails?.dt_billing_date_time as Date,
          GlobalDateTimeFormat(),
        ) ?? "")
        : "",
    };
  }, [
    billingHeaderIdWatch,
    billTypeWatch,
    billDetails?.txt_invoice_number,
    billDetails?.dt_billing_date_time,
  ]);

  const isPageReadyToRefresh = React.useMemo(() => {
    return isEditable === true || isBillingItemDirty === true;
  }, [isEditable, isBillingItemDirty]);

  React.useEffect(() => {
    dispatch(setIsPageReadyToRefresh(isPageReadyToRefresh));

    const handleBeforeUnload = (event: BeforeUnloadEvent) => {
      if (!isPageReadyToRefresh) {
        return;
      }

      event.preventDefault();
      event.returnValue =
        "Are you sure you want to leave the page because some changes are not saved yet.";
      return event.returnValue;
    };

    window.addEventListener("beforeunload", handleBeforeUnload);

    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);

      dispatch(setIsPageReadyToRefresh(false));
    };
  }, [dispatch, isPageReadyToRefresh]);

  const loadData = async () => {
    let patientTempDetail: IPatientRegDetailsTem1 | null = null;

    let isValid = true;

    if (regTypeWatch === "WITH_REG" || regTypeWatch === "ADV_BOOKING") {
      const getPatientDetails = patientDetail as IPatientRegDetailsTem1 | null;

      if (!getPatientDetails) {
        return;
      }

      patientTempDetail = {
        registration_number: getPatientDetails?.registration_number ?? "",

        patient_id: Number(getPatientDetails?.patient_id ?? 0),

        patient_address_id: getPatientDetails?.patient_address_id ?? 0,

        patient_name: getPatientDetails?.patient_name ?? "",

        cell_phone: getPatientDetails?.cell_phone ?? "",

        gender: getPatientDetails?.gender ?? "",

        age: getPatientDetails?.age ?? "",

        patient_address: getPatientDetails?.patient_address ?? "",

        avtar: getPatientDetails?.avtar ?? "",

        registration_date: getPatientDetails?.registration_date ?? "",

        abha_number: getPatientDetails?.abha_number ?? "",

        abha_address: getPatientDetails?.abha_address ?? "",

        email: getPatientDetails?.email ?? "",

        ssn: getPatientDetails?.ssn ?? "",

        admission_date: getPatientDetails?.admission_date,

        admission_number: getPatientDetails?.admission_number ?? "",

        billing_number: getPatientDetails?.billing_number ?? "",

        doctor_id: getPatientDetails?.doctor_id ?? 0,

        patient_encounter_id: getPatientDetails?.patient_encounter_id ?? 0,

        registration_date_with_time:
          getPatientDetails?.registration_date_with_time ?? "",

        in_time: getPatientDetails?.in_time ?? "",

        spouse_name: getPatientDetails?.spouse_name ?? "",

        father_name: getPatientDetails?.father_name ?? "",

        dt_casualty_date: getPatientDetails?.dt_casualty_date ?? "",

        casual_number: getPatientDetails?.casual_number ?? "",

        customer_code: getPatientDetails?.customer_code ?? "",

        price_list_id: getPatientDetails?.price_list_id ?? 0,

        customer_location_id: getPatientDetails?.customer_location_id ?? 0,

        booking_id: getPatientDetails?.booking_id ?? 0,
      };
    } else {
      const formDataRes: IIWORefDefaultValueRes | undefined =
        await patientWithoutRefRef?.current?.getData();

      const getPatientDetails = formDataRes?.data as
        | IWORefDefaultValue
        | undefined;

      if (!getPatientDetails) {
        return;
      }

      isValid = formDataRes?.isValid ?? true;

      patientTempDetail = {
        registration_number: getPatientDetails?.reference_id ?? "",

        patient_id: Number(getPatientDetails?.patient_id ?? 0),

        patient_address_id: getPatientDetails?.ddl_address_type_id ?? 0,

        patient_name:
          [
            getPatientDetails?.txt_first_name,
            getPatientDetails?.txt_middle_name,
            getPatientDetails?.txt_last_name,
          ]
            ?.filter(Boolean)
            ?.join(" ") ?? "",

        cell_phone: getPatientDetails?.lib_mobile_no?.value ?? "",

        gender: getPatientDetails?.ddl_gender_code ?? "",

        age: "",

        patient_address:
          [
            getPatientDetails?.txt_address,
            getPatientDetails?.txt_address1,
            getPatientDetails?.txt_address2,
            getPatientDetails?.txt_address3,
          ]
            ?.filter(Boolean)
            ?.join(", ") ?? "",

        avtar: getPatientDetails?.img_profile_image ?? "",

        registration_date: "",

        abha_number: "",

        abha_address: "",

        email: getPatientDetails?.txt_patient_email ?? "",

        ssn: "",

        admission_date: undefined,

        admission_number: getPatientDetails?.admission_number ?? "",

        billing_number: "",

        doctor_id: 0,

        patient_encounter_id: 0,

        registration_date_with_time: "",

        in_time: "",

        spouse_name: getPatientDetails?.txt_spouse_name ?? "",

        father_name: getPatientDetails?.txt_father_name ?? "",

        dt_casualty_date: "",

        casual_number: "",

        customer_code: "",

        price_list_id: 0,

        customer_location_id: 0,

        booking_id: 0,
      };
    }

    return {
      is_valid: isValid,
      data: patientTempDetail,
    };
  };

  React.useEffect(() => {
    if (!searchResultWatch?.patient_details) return;

    billingItemRef.current?.additional_reset?.();
  }, [searchResultWatch?.patient_details]);

  const onHandleGetPatientDetails = React.useCallback(async () => {
    return (await loadData()) as IPatientDetailsRes;
  }, [regTypeWatch, patientDetail]);

  const isBillLocked =
    billDetails?.bill_status === "Final" ||
    billDetails?.bill_status === "Freeze" ||
    billingStatusWatch === "Cancel";

  const handlePaymentNavigation = React.useCallback(
    (type: "RECEIPT" | "RETURN") => {
      if (Number(billingHeaderIdWatch ?? 0) < 1) return;

      const duesAmount = Number(billedAmtDetails?.dues_amt ?? 0);

      // OPD
      if (billTypeWatch === "OPD") {

        if (type === "RECEIPT" && duesAmount > 0) {
          window.open(
            `/BMS/bms_payment_receipt_cash?pay_for=OPD&billing_header_id=${billingHeaderIdWatch}`,
            "_blank",
          );
        }

        if (type === "RETURN" && duesAmount < 0) {
          window.open(
            `/BMS/bms_payment_return_cash?pay_for=OPD&billing_header_id=${billingHeaderIdWatch}`,
            "_blank",
          );
        }

        return;
      }

      // IPD
      if (billTypeWatch === "IPD") {

        if (type === "RECEIPT") {
          window.open(
            `/BMS/bms_payment_receipt_cash?pay_for=IPD&billing_header_id=${billingHeaderIdWatch}`,
            "_blank",
          );
        }

        if (type === "RETURN") {
          window.open(
            `/BMS/bms_payment_return_cash?pay_for=IPD&billing_header_id=${billingHeaderIdWatch}`,
            "_blank",
          );
        }
      }
    },
    [
      billTypeWatch,
      billingHeaderIdWatch,
      billedAmtDetails?.dues_amt

    ],
  );

  const onHandleSetBilledAmt = React.useCallback((data: IBillAmt) => {
    setBilledAmtDetails(data);
  }, []);

  const hasReceiptAccess = React.useMemo(() => {
    return (
      (billTypeWatch === "OPD" &&
        Number(billingHeaderIdWatch ?? 0) > 0 &&
        Number(billedAmtDetails?.dues_amt ?? 0) > 0) ||
      (billTypeWatch === "IPD" && Number(billingHeaderIdWatch ?? 0) > 0)
    );
  }, [billTypeWatch, billingHeaderIdWatch, billedAmtDetails?.dues_amt]);

  const hasReturnAccess = React.useMemo(() => {
    return (
      (billTypeWatch === "OPD" &&
        Number(billingHeaderIdWatch ?? 0) > 0 &&
        Number(billedAmtDetails?.dues_amt ?? 0) < 0) ||
      (billTypeWatch === "IPD" && Number(billingHeaderIdWatch ?? 0) > 0)
    );
  }, [billTypeWatch, billingHeaderIdWatch, billedAmtDetails?.dues_amt]);

  const handleStockReturn = React.useCallback(() => {
    setIsStockReturnMode(true);
  }, []);

  const handleCloseStockReturn = React.useCallback(() => {
    setIsStockReturnMode(false);
  }, []);

  const alertStatuses = React.useMemo<IATAlertStatusItem[]>(() => {
    const statuses: IATAlertStatusItem[] = [];

    if (billDetails?.encounter_status === "Released") {
      statuses.push({
        status: "Released",
        tooltip: (
          <Stack sx={{ gap: 0.5, p: 0.5 }}>
            <Typography level="body-xs" sx={{ fontWeight: "bold" }}>
              Patient Discharged
            </Typography>

            {billDetails?.discharge_date && (
              <Typography level="body-xs">
                <b>Discharge Date :</b>{" "}
                {format(
                  new Date(billDetails.discharge_date),
                  GlobalDateTimeFormat()
                )}
              </Typography>
            )}

            {billDetails?.discharge_number && (
              <Typography level="body-xs">
                <b>Discharge Number :</b>{" "}
                {billDetails.discharge_number}
              </Typography>
            )}

            {billDetails?.discharge_reason && (
              <Typography level="body-xs">
                <b>Discharge Reason :</b>{" "}
                {billDetails.discharge_reason}
              </Typography>
            )}

            {billDetails?.discharge_by && (
              <Typography level="body-xs">
                <b>Discharged By :</b>{" "}
                {billDetails.discharge_by}
              </Typography>
            )}

            {billDetails?.discharge_remarks && (
              <Typography level="body-xs">
                <b>Remarks :</b>{" "}
                {billDetails.discharge_remarks}
              </Typography>
            )}

            {billDetails?.discharge_internal_remark && (
              <Typography level="body-xs">
                <b>Internal Remark :</b>{" "}
                {billDetails.discharge_internal_remark}
              </Typography>
            )}
          </Stack>
        ),
      });
    }

    if (
      billDetails?.bill_status === "Final" ||
      billingStatusWatch === "Final"
    ) {
      statuses.push({
        status: "Final",
        tooltip: (
          <Stack sx={{ gap: 0.5, p: 0.5 }}>
            <Typography level="body-xs" sx={{ fontWeight: "bold" }}>
              Bill Finalised
            </Typography>

            {billDetails?.finalised_by && (
              <Typography level="body-xs">
                <b>Finalised By :</b>{" "}
                {billDetails.finalised_by}
              </Typography>
            )}

            {billDetails?.bill_finalised_date && (
              <Typography level="body-xs">
                <b>Finalised Date :</b>{" "}
                {format(
                  new Date(billDetails.bill_finalised_date),
                  GlobalDateTimeFormat()
                )}
              </Typography>
            )}

            {billDetails?.bill_finalized_remarks && (
              <Typography level="body-xs">
                <b>Remarks :</b>{" "}
                {billDetails.bill_finalized_remarks}
              </Typography>
            )}
          </Stack>
        ),
      });
    }

    if (billDetails?.bill_status === "Freeze") {
      statuses.push({
        status: "Freeze",
      });
    }

    if (billingStatusWatch === "Cancel") {
      statuses.push({
        status: "Cancel",
        tooltip: (
          <Stack sx={{ gap: 0.5, p: 0.5 }}>
            <Typography level="body-xs" sx={{ fontWeight: "bold" }}>
              Bill has been cancelled
            </Typography>

            {billDetails?.cancelled_by_user_name && (
              <Typography level="body-xs">
                <b>Cancelled By :</b>{" "}
                {billDetails.cancelled_by_user_name}
              </Typography>
            )}

            {billDetails?.approved_by_employee_name && (
              <Typography level="body-xs">
                <b>Approved By :</b>{" "}
                {billDetails.approved_by_employee_name}
              </Typography>
            )}

            {billDetails?.cancel_reason && (
              <Typography level="body-xs">
                <b>Reason :</b> {billDetails.cancel_reason}
              </Typography>
            )}

            {billDetails?.cancel_on && (
              <Typography level="body-xs">
                <b>Cancelled On :</b>{" "}
                {format(
                  new Date(billDetails.cancel_on),
                  GlobalDateTimeFormat()
                )}
              </Typography>
            )}
          </Stack>
        ),
      });
    }

    if (billingStatusWatch === "CANCELLED") {
      statuses.push({
        status: "CANCELLED",
      });
    }

    if (billingStatusWatch === "REJECTED") {
      statuses.push({
        status: "REJECTED",
      });
    }

    if (billingStatusWatch === "BILLED") {
      statuses.push({
        status: "BILLED",
      });
    }

    return statuses;
  }, [
    billDetails?.encounter_status,
    billDetails?.bill_status,
    billDetails?.cancelled_by_user_name,
    billDetails?.approved_by_employee_name,
    billDetails?.cancel_reason,
    billDetails?.cancel_on,
    billingStatusWatch,
  ]);

  const handleReqReturnSaveReject = async (flag: "SAVE" | "REJECT") => {
    return await requisitionReturnRef.current?.getData(
      flag,
      (loading) =>
        setSegmnetProperties((prev) => ({
          ...prev,
          [flag === "SAVE" ? "isSaving" : "isRejecting"]: loading,
        }))
    );
  };

  const onHandleReqReturnSave = async () => {
    await handleReqReturnSaveReject("SAVE");
  };

  const onHandleReqReturnReject = async () => {
    await handleReqReturnSaveReject("REJECT");
  };

  const onHandleIPDReqReturnClick = React.useCallback(() => {

    clearAll(true, "ON_CHNAGE", { new_bill_type: "IPD" });
    setTimeout(() => {
      navigatorRef.current?.clear();
      clearBillingQueryParams();
      setIsTempItemClick(false);
      setTempBillDetails(null);

      billingItemRef.current?.reset(true);
      billAmountRef.current?.reset();
      addtionalClear();
    }, 100)
  }, [])

  const onHandleRefreshByFlag = React.useCallback((flag: IOnHandleRefreshByFlag) => {

    if (flag === "TEMP_BILL_LIST") {
      if (tempBillRef.current) {
        tempBillRef.current?.refetchTempNumber();
      }

    }

  }, [])

  const onChaneIsInfiniteScrollMode = React.useCallback((isInfiniteScrollMode: boolean) => {
    setIsInfiniteScrollMode(isInfiniteScrollMode);
  }, [])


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
        <Box>
          <Stack sx={{ flexDirection: "row", gap: "6px", width: "100%" }}>
            <Stack
              sx={{
                flexDirection: "column",
                gap: { xs: "0px", sm: "12px" },
                flexGrow: 1,
              }}
            >
              <ActionContainer
                renderFilters={undefined}
                renderMain={undefined}
              >
                <Stack about="actionstack" sx={headerStackFluid1CSS}>
                  <Stack sx={{ width: "100%" }}>
                    <Grid container spacing={1}>
                      {filterColumns?.ddl_bill_type?.column_visibility && (
                        <Grid
                          xs={6}
                          sm={6}
                          md={4}
                          lg={2.5}
                          sx={{
                            marginTop: { xs: "10px", sm: "0px" },
                          }}
                        >
                          <SelectRF
                            onChange={(newBillType: IBillType) => {
                              if (newBillType !== billTypeWatch) {
                                clearAll(true, "ON_CHNAGE", { new_bill_type: newBillType, is_ipd_to_opd: (billTypeWatch === "IPD" && newBillType === "OPD") });

                              }
                            }}
                            name="ddl_bill_type_code"
                            title={
                              filterColumns?.ddl_bill_type?.column_tool_tip
                            }
                            disabled={
                              billTypeWatch === "OPD"
                                ? Number(billingHeaderIdWatch) > 0
                                : false
                            }
                          >
                            <Option value={null} disabled hidden>
                              Bill Type
                            </Option>
                            {billTypeList?.map((data: IQuickCode) => (
                              <Option key={data.value} value={data.value}>
                                {data.description}
                              </Option>
                            ))}
                          </SelectRF>
                        </Grid>
                      )}

                      {filterColumns?.ddl_reg_type?.column_visibility &&
                        billTypeWatch === "OPD" &&
                        navClickProps?.flag !== "REQUISITION" && navClickProps?.flag !== "REQUISITION_RETURN" &&
                        billDetails?.is_return_bill !== true && (
                          <Grid
                            xs={6}
                            sm={6}
                            md={regTypeWatch === "WITHOUT_REG" ? 3 : 2.5}
                            sx={{
                              marginTop: { xs: "10px", sm: "0px" },
                            }}
                          >
                            <SelectRF
                              name="ddl_reg_type"
                              title={
                                filterColumns?.ddl_reg_type?.column_tool_tip
                              }
                              disabled={Number(billingHeaderIdWatch) > 0}
                            >
                              {regTypes?.map((data) => (
                                <Option key={data.value} value={data.value}>
                                  {data.label}
                                </Option>
                              ))}
                            </SelectRF>
                          </Grid>
                        )}

                      {/* {filterColumns?.ddl_cr_ref_type?.column_visibility &&
                          billTypeWatch === "CR" && (
                            <Grid
                              xs={6}
                              sm={6}
                              md={crRefTypeWatch === "WITH" ? 2 : 3}
                              sx={{
                                marginTop: { xs: "10px", sm: "0px" },
                              }}
                            >
                              <SelectRF
                                name="ddl_cr_ref_type"
                                title={
                                  filterColumns?.ddl_cr_ref_type
                                    ?.column_tool_tip
                                }
                              >
                                {refTypes?.map((data) => (
                                  <Option key={data.value} value={data.value}>
                                    {data.label}
                                  </Option>
                                ))}
                              </SelectRF>
                            </Grid>
                          )} */}

                      {filterColumns?.atc_search_result?.column_visibility &&
                        (billTypeWatch === "IPD" ||
                          (billTypeWatch === "CR" &&
                            crRefTypeWatch === "WITH") ||
                          (billTypeWatch === "OPD" &&
                            (regTypeWatch === "WITH_REG" ||
                              regTypeWatch === "ADV_BOOKING"))) && (
                          <Grid xs={12} sm={6} md={6}

                            sx={{
                              '& .MuiAutocomplete-input': {
                                minWidth: 'fit-content'
                              }
                            }}
                          >
                            <PatientSearchRF
                              name="atc_search_result"
                              apiFn={() => {
                                return `${ApiBaseAddress}${vGlobalAPIPath}/v1/FDS/fds_patients/GetPatientQuickSearch?org_id=5&installation_id=1&flag=SUGGEST&reference_number=${billTypeWatch === "IPD" ? "FOR_ADMISSION" : regTypeWatch === "ADV_BOOKING" ? "ADV_BOOKING" : patientFlag}`;
                              }}
                              label={""}
                              Flag={patientFlag}
                              startdisabled={
                                billTypeWatch === "CR" ? false : true
                              }
                              show_opd_bill_no_option={true}
                              show_all_option={false}
                              disabled={
                                navClickProps?.flag === "REQUISITION" ||
                                navClickProps?.flag === "REQUISITION_RETURN" ||
                                (billTypeWatch === "OPD"
                                  ? Number(billingHeaderIdWatch) > 0
                                  : false)
                              }
                              onChange={() => {
                                // clearAll(true, "SEARCH_RF_ON_CHANGE");
                              }}
                              show_adv_booking_no_option={
                                regTypeWatch === "ADV_BOOKING"
                              }
                              show_uhid_option={billTypeWatch !== "CR"}
                            ></PatientSearchRF>
                          </Grid>
                        )}
                    </Grid>
                  </Stack>



                  <ButtonContainer
                    ref={saveButtonRef}
                    handleOnSubheaderButtonClick={
                      handleOnSubheaderButtonClick
                    }
                    actionMode={
                      isStockReturnMode === true
                        ? "SAVE"
                        : (billTypeWatch === "OPD" &&
                          Number(billingHeaderIdWatch ?? 0) > 0) ||
                          (billTypeWatch === "IPD" &&
                            isTempItemClick === true)
                          ? "EDIT"
                          : "SAVE"
                    }
                    P_ButtonSet={{
                      isEditVisible:
                        (billDetails?.is_return_bill !== true &&
                          !isBillLocked &&
                          getPermission?.update_allowed) ??
                        false,
                      isSaveLoading: segmentProperties.isSaving,
                      isNewLoading: segmentProperties.isNewLoading,
                      isPrintLoading: segmentProperties.isprintLoading,
                      isSaveVisible:
                        billDetails?.is_return_bill !== true &&
                        (isStockReturnMode === true ||
                          (!isBillLocked &&
                            getPermission?.add_allowed &&
                            (!(billingHeaderIdWatch > 0) ||
                              isEditable === true ||
                              (billTypeWatch === "IPD" &&
                                tempBillDetails == null)))) && billingStatusWatch !== "BILLED" &&
                        billingStatusWatch !== "REJECTED",
                      isNewVisible:
                        billDetails?.bill_status === "Final" ? false : true,
                      isPrintVisible:
                        isStockReturnMode === true
                          ? false
                          : (billTypeWatch === "OPD" &&
                            Number(billingHeaderIdWatch ?? 0) > 0) ||
                          (billTypeWatch === "IPD" &&
                            // isTempItemClick === true &&
                            getPermission?.print_allowed),
                    }}
                    isShowTextInCancelEdit={false}
                    contextMenuList={
                      <React.Fragment>
                        {hasReceiptAccess && (
                          <MenuItem
                            onClick={() => {
                              handlePaymentNavigation("RECEIPT");
                            }}
                          >
                            <ListItemDecorator>
                              <ReceiptLongIcon fontSize="small" />
                            </ListItemDecorator>
                            Money Receipt
                          </MenuItem>
                        )}

                        {hasReturnAccess && (
                          <MenuItem
                            onClick={() => {
                              handlePaymentNavigation("RETURN");
                            }}
                          >
                            <ListItemDecorator>
                              <KeyboardReturnIcon fontSize="small" />
                            </ListItemDecorator>
                            Payment Return
                          </MenuItem>
                        )}
                      </React.Fragment>
                    }
                  >

                    {(billTypeWatch === "IPD" && navClickProps?.flag === "REQUISITION_RETURN" &&
                      navClickProps?.patient_encounter_id > 0
                      && billingStatusWatch !== "REJECTED" && billingStatusWatch !== "BILLED") && (

                        <Button
                          color="danger"
                          size="sm"
                          startDecorator={<BlockIcon />}
                          loading={segmentProperties.isRejecting}
                          disabled={segmentProperties.isSaving}
                          onClick={onHandleReqReturnReject}
                        >
                          Reject
                        </Button>

                      )}

                    {(getPermission.isStockReturnVisible &&
                      hasStockableItem &&
                      billingHeaderIdWatch > 0 &&
                      billDetails?.is_return_bill !== true &&
                      !["Final", "Freeze", "Cancel"].includes(
                        billDetails?.bill_status ?? ""
                      )) && (
                        <React.Fragment>

                          {!isStockReturnMode ? (
                            <Tooltip title="Return Stock" arrow>
                              <Button
                                startDecorator={<KeyboardReturnIcon />}
                                onClick={handleStockReturn}
                                sx={{
                                  paddingLeft: "4px",
                                  paddingRight: "4px",
                                }}
                              >
                                Return
                              </Button>
                            </Tooltip>
                          ) : (
                            <Tooltip title="Close Stock Return" arrow>
                              <Button
                                color="danger"
                                startDecorator={<CloseIcon />}
                                onClick={handleCloseStockReturn}
                                sx={{
                                  paddingLeft: "4px",
                                  paddingRight: "4px",
                                  minWidth: "105px",
                                }}
                              >
                                Close Return
                              </Button>
                            </Tooltip>
                          )}
                        </React.Fragment>
                      )}

                    {getPermission.cancel_allowed &&
                      billingHeaderIdWatch > 0 &&
                      billingStatusWatch !== "Cancel" &&
                      isStockReturnMode !== true && (
                        <React.Fragment>
                          {billTypeWatch === "OPD" &&
                            billDetails?.is_return_bill !== true && (
                              <Button
                                color="danger"
                                ref={cancelButtonRef}
                                onClick={async () => {
                                  await onHandleClickCancel(cancelButtonRef.current);
                                }}
                                startDecorator={<CancelIcon />}
                                sx={{
                                  paddingLeft: "4px",
                                  paddingRight: "4px",
                                }}
                              >
                                Cancel
                              </Button>
                            )}

                          <BmsBillingCancellationPopup
                            open={openCancelPopup}
                            anchorEl={cancelAnchor}
                            onClose={() => setOpenCancelPopup(false)}
                            refreshAfterBillCancel={refreshAfterBillCancel}
                            billingHeaderId={billingHeaderIdWatch ?? 0}
                            hasStockableItem={hasStockableItem}
                          ></BmsBillingCancellationPopup>
                        </React.Fragment>
                      )}

                    {getProfileValue.isShowAbhaLinkButon === true &&
                      billingHeaderIdWatch > 0 &&
                      billDetails?.is_return_bill !== true &&
                      isStockReturnMode !== true && (
                        <Button
                          onClick={() =>
                            setRemoveService({
                              ...removeService,
                              isPopper: true,
                            })
                          }
                          size="sm"
                          loading={Boolean(isAbha)}
                          startDecorator={
                            <InsertLinkIcon sx={{ ...iconSize_15px }} />
                          }
                          sx={{ paddingLeft: "4px", paddingRight: "4px" }}
                        >
                          {"ABHA"}
                        </Button>
                      )}
                    {removeService.isPopper && (
                      <FloatingFocusManager context={context} modal={false}>
                        <Box
                          ref={refs.setFloating}
                          sx={{
                            display: "flex",
                            justifyContent: "center",
                            position: "absolute",
                            top: "40px",
                            alignItems: "center",
                          }}
                          {...getFloatingProps()}
                        >
                          <Card
                            variant="soft"
                            color="primary"
                            // invertedColors
                            sx={{
                              zIndex: 1,
                              display: "flex",
                              justifyContent: "center",
                            }}
                          >
                            <FloatingArrow
                              fill="#c7dff7"
                              ref={arrowRef}
                              context={context}
                              width={ARROW_WIDTH}
                              height={ARROW_HEIGHT}
                              style={{
                                left: "85%",
                              }}
                            />
                            <CardContent orientation="vertical">
                              <Alert
                                size="sm"
                                startDecorator={
                                  <WarningAmberIcon fontSize="small" />
                                }
                              >
                                Are you sure? Once you link it, you cannot
                                undo
                              </Alert>
                            </CardContent>
                            <CardActions
                              sx={{
                                display: "flex",
                                justifyContent: "flex-end",
                              }}
                            >
                              <Button
                                size="sm"
                                color="danger"
                                variant="soft"
                                // onClick={() =>
                                //   setRemoveService({ ...removeService, isPopper: false })
                                // }
                                onClick={handleonpoperClose}
                                startDecorator={
                                  <CloseIcon sx={{ ...iconSize_15px }} />
                                }
                              >
                                No
                              </Button>

                              <Button
                                size="sm"
                                onClick={() =>
                                  handleOnSubheaderButtonClick(
                                    "ABHA_LINK",
                                    "",
                                    null,
                                  )
                                }
                                startDecorator={
                                  <DoneIcon sx={{ ...iconSize_15px }} />
                                }
                              >
                                Yes
                              </Button>
                            </CardActions>
                          </Card>
                        </Box>
                      </FloatingFocusManager>
                    )}
                  </ButtonContainer>
                </Stack>
              </ActionContainer>

              {/* <Bms_billing_package_after_sgm /> */}

              {billTypeWatch ? (
                <React.Fragment>
                  <Grid container sx={containerSpacing2CSS}>


                    {alertStatuses.length > 0 && (
                      <Grid xs={12}>
                        <ATAlert status={alertStatuses} />
                      </Grid>
                    )}

                    {(billTypeWatch === "IPD" ||
                      (billTypeWatch === "OPD" &&
                        (regTypeWatch === "WITH_REG" ||
                          regTypeWatch === "ADV_BOOKING")) ||
                      (billTypeWatch === "OPD" &&
                        regTypeWatch === "WITHOUT_REG") || billTypeWatch === "CR") && (
                        <Grid xs={12}>

                          <LayoutSet2
                            expanded={
                              regTypeWatch === "WITHOUT_REG" ? true : false
                            }
                            sx={{ height: "unset", margin: "unset" }}
                            title={
                              Number(patientDetail?.patient_id) > 0
                                ? patientDetail?.patient_name
                                : "Patient Details"
                            }
                            subtitle={
                              ((crRefTypeWatch === "WITH" ||
                                billTypeWatch === "IPD" ||
                                regTypeWatch === "WITH_REG" ||
                                regTypeWatch === "ADV_BOOKING" || billTypeWatch === "CR") &&
                                Number(patientDetail?.patient_id) > 0) ? (
                                <BillingPatientSubTitle
                                  patientDetail={patientDetail}
                                  getSearchPatient={getSearchPatient}
                                  billType={billTypeWatch as string}
                                  searchResultWatch={searchResultWatch}
                                ></BillingPatientSubTitle>
                              ) : null
                            }
                            widgetIcon={
                              <BillingwidgetIcon
                                gender={patientDetail?.gender ?? ""}
                              ></BillingwidgetIcon>
                            }
                          >
                            {(((billTypeWatch === "OPD" &&
                              (regTypeWatch === "WITH_REG" ||
                                regTypeWatch === "ADV_BOOKING")) ||
                              searchResultWatch?.search_flag === "registration" || searchResultWatch?.search_flag === "OPD_BILL_NUMBER") &&
                              ((Number(getSearchPatient?.patient_id) > 0 || Number(param_patient_id ?? 0) > 0) ||
                                (param_ssn && param_ssn !== ""))) ? (
                              <Fds_patient_registration_details_segment2
                                handleGetpatientDetail={
                                  handleGetpatientDetail
                                }
                                patient_id={getSearchPatient?.patient_id ?? param_patient_id ?? 0}
                                ssn={param_ssn ?? ""}
                                isSpouseSectionVisible={true}
                              />
                            ) : ((billTypeWatch === "IPD" || searchResultWatch?.search_flag === "admission") &&
                              (Number(getSearchPatient?.patient_encounter_id) > 0) || Number(param_patient_encounter_id ?? 0) > 0) ? (
                              <Fds_patient_admitted_details_segment1
                                patient_id={
                                  Number(getSearchPatient?.patient_id ?? 0) ?? 0
                                }
                                patient_encounter_id={Number(
                                  billTypeWatch === "IPD" ? getSearchPatient?.patient_encounter_id ?? Number(param_patient_encounter_id ?? 0) ?? 0 : 0,
                                )}
                                handleGetpatientDetail={
                                  handleGetpatientDetail
                                }
                              ></Fds_patient_admitted_details_segment1>
                            ) : regTypeWatch === "WITHOUT_REG" &&
                              billTypeWatch === "OPD" ? (
                              <Bms_billing_without_registration
                                tab_details={
                                  segmentColValues?.tab_new_registration
                                }
                                profileMap={profileMap}
                                ref={patientWithoutRefRef}
                                billingHeaderId={billingHeaderIdWatch}
                                isEditable={isEditable ?? false}
                              ></Bms_billing_without_registration>
                            ) : (
                              <Typography
                                color="danger"
                                level="body-md"
                                fontWeight={"bold"}
                                textAlign={"center"}
                              >
                                Data Not Found
                              </Typography>
                            )}
                          </LayoutSet2>
                        </Grid>
                      )}

                    {(billTypeWatch !== "CR" && navClickProps?.flag !== "REQUISITION_RETURN") && (
                      <Grid xs={12}>
                        <Bms_bill_patient_bill_details_sgm
                          ref={billingDetailsRef}
                          tab_details={
                            segmentColValues?.tab_billing_details
                          }
                          profileMap={profileMap}
                          onBillDetailsChange={(
                            data: IPatientBillDtDefVal,
                          ) => {
                            setBillDetails(data);
                          }}
                          billingHeaderId={billingHeaderIdWatch}
                          isEditable={isEditable ?? false}
                          isNewIPDBill={isNewIPDBill ?? false}
                          billType={billTypeWatch}
                          navClickProps={navClickProps}
                          admNumber={admNumber}
                          requisitionHeaderId={requisitionHeaderIdWatch}
                          isBillDateDisbled={isBillDateDisbled}
                          isStockReturnMode={isStockReturnMode}
                          isAdvancedBooking={regTypeWatch === "ADV_BOOKING"}
                          advance_booking_id={searchResultWatch?.patient_details?.advance_booking_id ?? 0}
                          onHandleNewClick={onHandleNewClick}
                          hasBillingItems={isBillingItemDirty ?? false}
                          tempBillDetails={tempBillDetails}
                        />
                      </Grid>
                    )}

                    {navClickProps?.flag === "REQUISITION_RETURN" &&
                      segmentColValues?.tab_requisition_return_details
                        ?.tab_visibility && (
                        <Grid xs={12}>
                          <Bms_billing_requisition_return_sgm
                            ref={requisitionReturnRef}
                            tab_details={segmentColValues?.tab_requisition_return_details}
                            navClickProps={navClickProps}
                            searchResultWatch={searchResultWatch}
                            requisition_header_id={requisitionHeaderIdWatch ?? 0}
                            bill_type={billTypeWatch}
                            onSuccess={(
                              { billing_header_id,
                                temp_bill_number,
                                isRejected
                              }:
                                {
                                  billing_header_id: number,
                                  temp_bill_number: string,
                                  isRejected: boolean
                                }) => {

                              if (!isRejected) {

                                navigatorRef2.current?.selectTab("IPD");
                                const billingHeaderId = billing_header_id;

                                onClickBillingNavItem({
                                  bill_type: "IPD",
                                  billing_header_id: billingHeaderId,
                                });

                                if (
                                  temp_bill_number && temp_bill_number !== ""
                                ) {

                                  if (billTypeWatch === "CR") {
                                    navigatorRef2.current?.selectTab("IPD");

                                    const params = new URLSearchParams(window.location.search);

                                    params.set("temp_bill_number", temp_bill_number);

                                    router.replace(`?${params.toString()}`, {
                                      scroll: false,
                                    });
                                  }

                                  refreshIPDNavigator(new Date(), temp_bill_number);

                                  billingDetailsRef.current?.setIPDBillDetails({
                                    billing_date_time: new Date(),
                                    invoice_number: temp_bill_number,
                                    is_temp_bill_exists: true,
                                  });

                                }
                              } else {
                                onHandleIPDReqReturnClick();
                              }


                            }}
                            requisition_details={{
                              requisition_date: navClickProps?.requisition_date ?? "",
                              requisition_number: navClickProps?.requisition_number ?? ""
                            }} />
                        </Grid>
                      )}

                    {billTypeWatch !== "CR" &&
                      navClickProps?.flag === "REQUISITION" &&
                      segmentColValues?.tab_requisition_details
                        ?.tab_visibility &&
                      isItemDetailVisible === false &&
                      !isStockReturnMode && (
                        <Grid xs={12}>
                          <Bms_billing_requisition_sgm
                            tab_details={
                              segmentColValues?.tab_requisition_details
                            }
                            searchResultWatch={searchResultWatch}
                            requisition_header_id={requisitionHeaderIdWatch}
                            billDetails={
                              billDetails as IPatientBillDtDefVal
                            }
                            onHandleClickAddRequisitionItem={
                              onHandleClickAddRequisitionItem
                            }
                            billing_header_id={billingHeaderIdWatch ?? 0}
                            patient_encounter_id={patientDetail?.patient_encounter_id ?? 0}
                            bill_type={billTypeWatch}
                            admissionDetails={admissionDetails}
                            requisitionHeaderDetails={requisitionHeaderDetails}
                            onBillDateDisableChange={setIsBillDateDisbled}
                            selectedReqNavItem={selectedReqNavItem}
                          ></Bms_billing_requisition_sgm>
                        </Grid>
                      )}

                    {(isItemDetailVisible === true &&
                      billTypeWatch !== "CR" &&
                      !isStockReturnMode && navClickProps?.flag !== "REQUISITION_RETURN") && (
                        <Grid xs={12}>
                          <Bms_billing_item_entry_sgm
                            ref={billingItemRef}
                            isItemLoading={segmentProperties.isItemLoading}
                            billType={billTypeWatch as string}
                            backdrop={backdrop}
                            isTempItemClick={isTempItemClick}
                            tab_details={
                              segmentColValues?.tab_billing_items
                            }
                            tab_multiple_entry={
                              segmentColValues?.tab_multiple_entry
                            }
                            billDetails={
                              billDetails as IPatientBillDtDefVal
                            }
                            onTotalsChange={setBillingTotals}
                            billingHeaderId={billingHeaderIdWatch}
                            isEditable={isEditable ?? false}
                            selectedNavBillType={
                              selectedNavBillType as IBillType
                            }
                            tempBillDetails={
                              tempBillDetails as IOnHandleClickTempBill
                            }
                            admission_number={
                              searchResultWatch?.patient_details
                                ?.admission_number
                            }
                            error_description={errorDescription}
                            profileMap={profileMap}
                            patientId={Number(
                              getSearchPatient?.patient_id ?? 0,
                            )}
                            getPermission={getPermission}
                            isBillingItemsLoading={
                              isBillingItemsLoading ||
                              isBillingItemsFetching
                            }
                            onIPDNewBillDetect={handleIPDNewBillDetect}
                            onSuccessfullyDelete={onSuccessfullyDelete}
                            billingTotals={billingTotals}
                            toggleBillDateDisabled={toggleBillDateDisabled}
                            handleBillDateRestriction={
                              handleBillDateRestriction
                            }
                            systemProfileValues={systemProfileValues}
                            admissionDetails={admissionDetails}
                            priceItemList={priceItemList}
                            onHandlesetIsSavedItemEdited={
                              onHandlesetIsSavedItemEdited
                            }
                            onBillingItemDirtyChange={setIsBillingItemDirty}
                            isBillLocked={isBillLocked}
                            billAmountRef={billAmountRef}
                            onStockableItemChange={setHasStockableItem}
                            isAdvancedBooking={regTypeWatch === "ADV_BOOKING"}
                            advance_booking_id={searchResultWatch?.patient_details?.advance_booking_id ?? 0}
                            patientEncounterId={patientEncounterId}
                            patientDetail={patientDetail}
                            onHandleRefreshByFlag={onHandleRefreshByFlag}
                            billingSummary={billingSummary}
                            onChaneIsInfiniteScrollMode={onChaneIsInfiniteScrollMode}
                          />
                        </Grid>
                      )}

                    {isStockReturnMode &&
                      (billTypeWatch === "IPD" ||
                        billTypeWatch === "OPD") && (
                        <Grid xs={12}>
                          <Bms_billing_stock_return_entry_main_sgm
                            bill_type={billTypeWatch}
                            reference_number={
                              billTypeWatch === "IPD"
                                ? (patientDetail?.admission_number ?? "")
                                : (billDetails?.txt_invoice_number ?? "")
                            }
                            isStockReturnMode={isStockReturnMode}
                            ref={stockReturnRef}
                          />
                        </Grid>
                      )}

                    {(isItemDetailVisible === true &&
                      billTypeWatch !== "CR" &&
                      isStockReturnMode !== true && navClickProps?.flag !== "REQUISITION_RETURN") && (
                        <Grid xs={12}>
                          <Bms_billing_amount_sgm
                            patient_detail={getSearchPatient}
                            tab_details={segmentColValues?.tab_bill_details}
                            profileMap={profileMap}
                            ref={billAmountRef}
                            totals={billingTotals}
                            billType={billTypeWatch}
                            billingHeaderId={billingHeaderIdWatch}
                            selectedNavBillType={selectedNavBillType}
                            billItemRef={billingItemRef}
                            isEditable={isEditable ?? true}
                            is_finalize_bill_visible={
                              getPermission?.is_finalize_bill_visible
                            }
                            is_sponsor_details_visible={
                              getPermission?.is_sponsor_details_visible
                            }
                            is_view_bill_visible={
                              getPermission?.is_view_bill_visible
                            }
                            isIPDBill={isIPDBill}
                            forceAmountRefresh={forceAmountRefresh}
                            isSavedItemEditedTemp={isSavedItemEdited}
                            billdetails={memoBillDetails as IBillDtails}
                            onHandleGetPatientDetails={
                              onHandleGetPatientDetails
                            }
                            onHandleSetBilledAmt={onHandleSetBilledAmt}
                            billDetails={billDetails}
                            isInfiniteScrollMode={isInfiniteScrollMode}
                          ></Bms_billing_amount_sgm>
                        </Grid>
                      )}

                    {billTypeWatch === "CR" &&
                      crRefTypeWatch === "WITH" && (
                        <Grid xs={12}>
                          <Bms_bill_cr_with_sgm
                            searchResultWatch={searchResultWatch}
                            tab_details={segmentColValues?.tab_cr_with}
                            ref={stockReturnRef}
                          ></Bms_bill_cr_with_sgm>
                        </Grid>
                      )}

                    {billTypeWatch === "CR" &&
                      crRefTypeWatch === "WITHOUT" && (
                        <Grid xs={12}>
                          <Bms_bill_cr_without_sgm
                            isItemLoading={segmentProperties.isItemLoading}
                            billType={billTypeWatch}
                            tab_details={segmentColValues?.tab_cr_without}
                          ></Bms_bill_cr_without_sgm>
                        </Grid>
                      )}
                  </Grid>
                </React.Fragment>
              ) : (
                <Stack
                  direction="row"
                  alignItems="center"
                  spacing={1}
                  sx={{
                    alignSelf: "center",
                    height: "100%",
                  }}
                >
                  <InfoOutlined
                    sx={{
                      fontSize: "35px",
                      ...(colorTealCss as SxProps),
                    }}
                  />
                  <Typography
                    color="danger"
                    sx={{
                      ...colorTealCss,
                      fontSize: { xs: "25px", sm: "35px" },
                    }}
                  >
                    Please Select Bill Type.
                  </Typography>
                </Stack>
              )}
            </Stack>

            <Stack
              sx={{
                flexDirection: "row",
              }}
            >
              {selectedNavBillType === "IPD" && (
                <Bms_billing_date_temp_list
                  onHandleClickTempBill={onHandleClickTempBill}
                  ipdNavSelectedDetails={
                    ipdNavSelectedDetails as IIPDNavSelectedDetails
                  }
                  ref={tempBillRef}
                  billing_header_id={billingHeaderIdWatch}
                  billType={billTypeWatch}
                  onHandleRefetchBillingSummary={onHandleRefetchBillingSummary}
                />
              )}

              <NavigatorContainer height={"calc(100vh - 65px)"}>
                <Bms_billing_navigator_sgm
                  onClickBillingNavItem={onClickBillingNavItem}
                  onClickReqNavItem={onClickReqNavItem}

                  onHandleClickReqReturnItem={onHandleClickReqReturnItem}
                  ref={navigatorRef}
                  billType={billTypeWatch}
                  navBillType={navClickProps?.flag}
                  onHandleChangeNavBillType={onHandleChangeNavBillType}
                  canViewOPD={getPermission?.isOPDVisbile ?? false}
                  canViewIPD={getPermission?.isIPDVisible ?? false}
                  canViewOPDReturn={
                    getPermission?.isOPDReturnVisible ?? false
                  }
                  canViewCasualReturn={
                    getPermission?.isCasualReturnVisible ?? false
                  }
                  isRequisitionVisible={
                    getPermission?.isRequisitionVisible ?? false
                  }
                  isReturnBill={billDetails?.is_return_bill ?? false}
                  ref2={navigatorRef2}
                />
              </NavigatorContainer>
            </Stack>
          </Stack>
        </Box>
      </FormProvider>

      {Boolean(approvalAnchorEl) && (
        <BmsDiscountApprovalFloating
          open={Boolean(approvalAnchorEl)}
          anchorEl={approvalAnchorEl}
          discounts={pendingApprovalDiscounts}
          onClose={() => {
            setApprovalAnchorEl(null);
          }}
          onSubmit={async (
            updatedDiscounts: IItemDiscount[] | IItemDiscountRow[],
          ) => {
            setApprovalAnchorEl(null);

            await onHandleClickSave(approvalAnchorEl, updatedDiscounts);
          }}
        />
      )}

      {openPaymentReturnModal === true && (

        <Bms_billing_payment_return_modal
          open={openPaymentReturnModal}
          onClose={() => {
            setOpenPaymentReturnModal(false);
            if (!billDetails?.is_return_bill) {
              handleAfterCancelCompleted();

            }
          }}
          onSaveSuccess={({ payment_id, Pay_for }) => {
            setOpenPaymentReturnModal(false);
            if (!billDetails?.is_return_bill) {
              handleAfterCancelCompleted();
            }
          }}
          toogleType={billTypeWatch ?? "OPD"}
          bindData={{
            billing_header_id: billingHeaderIdWatch,
            patient_id: patientDetail?.patient_id,
            patient_encounter_id: patientDetail?.patient_encounter_id,
          }}
          context={
            {
              Pay_for: billTypeWatch ?? "OPD",
              tgl_payment_return_type: "AGAINST_BILL",
              txt_bill_no:
                billTypeWatch === "OPD"
                  ? billDetails?.txt_invoice_number
                  : undefined,
              txt_adm_no:
                billTypeWatch === "IPD"
                  ? patientDetail?.admission_number
                  : undefined,
              billing_header_id: billingHeaderIdWatch,
              patient_id: patientDetail?.patient_id,
              payment_id: 0,
              patient_name: patientDetail?.full_name,
              uhid: patientDetail?.ssn,
            } satisfies IPaymentReturnModalContext
          }
        />
      )}

      {segmentProp.openPaymentReturnConfirm === true && (
        <ConfirmDialog
          open={segmentProp.openPaymentReturnConfirm}
          onClose={() => setSegmentProp((prev) => ({ ...prev, openPaymentReturnConfirm: false, return_source: "" }))}
          type="warning"
          title={
            (segmentProp?.return_source)
              ? "Return Processed Successfully"
              : "Bill Cancelled Successfully"
          }
          description={
            <>
              Do you want to <strong>return money</strong> to the patient?
            </>
          }
          actions={[
            {
              label: "No",
              color: "neutral",
              variant: "outlined",
              onClick: handleReturnMoneyNo,
            },
            {
              label: "Yes, Return Money",
              color: "primary",
              variant: "solid",
              onClick: handleReturnMoneyYes,
            },
          ]}
        />
      )}

    </React.Fragment>

  );
};

export default React.memo(Bms_billing_section);
Bms_billing_section.displayName = "Bms_billing_section";