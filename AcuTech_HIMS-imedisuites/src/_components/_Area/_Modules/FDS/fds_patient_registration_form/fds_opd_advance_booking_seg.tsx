import {
  containerSpacing2CSS,
  inputStartDecorator1CSS,
  mobileModelCSS,
} from "@acutech_appearance/customStyle";
import LayoutSet1 from "@acutech_LAYOUTS/LayoutSet1";
import AutoCompleteRF from "@acutech_lib/AutoCompleteRF";
import CheckboxRF from "@acutech_lib/CheckboxRF";
import DatePickerRF from "@acutech_lib/DatePickerRF";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import SelectRF from "@acutech_lib/SelectRF";
import TextAreaRF from "@acutech_lib/TextAreaRF";
import { formatTime } from "@acutech_modules/BMS/bms_billing/bms_billing_item_entry_sgm";
import {
  IBillingItemWithUom,
  IBillingReceiptDetails,
} from "@acutech_modules/BMS/bms_billing/Ibms_billing";
import {
  applyDefault,
  applyDefaultObject,
  toSqlDate,
  toSqlDateTime,
} from "@acutech_utils/appConstants";
import { GetCommonValueEP } from "@acutech_WEP_GLOBAL/BMS/bms_commonsWEB/bms_commonsWEB";
import { GetCustomersEP } from "@acutech_WEP_GLOBAL/BMS/bms_customersWEB/bms_customersWEB";
import { ICustomer } from "@acutech_WEP_GLOBAL/BMS/bms_customersWEB/Ibms_customersWEB";
import { GetEmployeesAgainstEmpTypeEP } from "@acutech_WEP_GLOBAL/EMS/ems_employeesWEB/ems_employees";
import { IEmployees1 } from "@acutech_WEP_GLOBAL/EMS/ems_employeesWEB/Iems_employeesWEB";
import { GetDoctorVisitTimeEP } from "@acutech_WEP_GLOBAL/FDS/fds_doctor_visitWEB/fds_doctor_visitWEB";
import { IGetDoctorVisitTimeEP } from "@acutech_WEP_GLOBAL/FDS/fds_doctor_visitWEB/Ifds_doctor_visitWEB";
import { GetAllBillingItemsWithUomEP } from "@acutech_WEP_GLOBAL/IMS/ims_itemsWEB/ims_itemsWEB";
import { GetDepartmentsEP } from "@acutech_WEP_GLOBAL/SYM/sym_departmentsWEB/sym_departmentsWEB";
import { GetReferredByEP } from "@acutech_WEP_GLOBAL/SYM/sym_referred_byWEB/sym_referred_byWEB";
import { GetReferredByTypeEP } from "@acutech_WEP_MASTER/SYM/sym_referred_byWEB/sym_referred_byWEB";
import { v4 as uuidv4 } from "uuid";
import {
  AutocompleteOption,
  Avatar,
  Box,
  Button,
  Chip,
  DialogActions,
  DialogContent,
  Grid,
  IconButton,
  ListItemButton,
  ListItemContent,
  ListItemDecorator,
  Modal,
  ModalDialog,
  ModalOverflow,
  Option,
  Sheet,
  Stack,
  Tooltip,
  Typography,
} from "@mui/joy";
import { deepOrange } from "@mui/material/colors";
import { useQuery } from "@tanstack/react-query";
import * as React from "react";
import { FormProvider, useForm } from "react-hook-form";
import { IPatientIds, IPaymentMode } from "./IRegistrationForm";
import { toast } from "react-toastify";
import { IGetPriceListDetailsEP } from "@acutech_WEP_GLOBAL/BMS/bms_price_listsWEB/Ibms_price_listsWEB";
import { GetPriceListEP } from "@acutech_WEP_GLOBAL/BMS/bms_price_listsWEB/bms_price_listsWEB";
import { IGetBillingPriceListDetailsEP } from "@acutech_WEP_GLOBAL/BMS/bms_item_price_listWEB/Ibms_item_price_listWEB";
import { format } from "date-fns";
import { GetBillingPriceListDetailsEP } from "@acutech_WEP_GLOBAL/BMS/bms_item_price_listWEB/bms_item_price_listWEB";
import { IGetProfileValuesEP } from "@acutech_WEP_GLOBAL/SYM/sym_profilesWEB/Isym_profilesWEB";
import { GetProfileValuesEP } from "@acutech_WEP_GLOBAL/SYM/sym_profilesWEB/sym_profilesWEB";
import InputRF from "@acutech_lib/InputRF";
import { iconSize_15px } from "@acutech_appearance/iconSize";
import CreditCardIcon from "@mui/icons-material/CreditCard";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import AddIcon from "@mui/icons-material/Add";
import QrCodeIcon from "@mui/icons-material/QrCode";
import AccountBalanceIcon from "@mui/icons-material/AccountBalance";

import PaymentsIcon from "@mui/icons-material/Payments";
import CloseIcon from "@mui/icons-material/Close";
import CachedIcon from "@mui/icons-material/Cached";
import CurrencyRupeeIcon from "@mui/icons-material/CurrencyRupee";
import PaymentIcon from "@mui/icons-material/Payment";
import Bms_payment_mode_credit_debit_card_segement from "@acutech_modules/BMS/bms_payment_mode/bms_payment_mode_credit_debit_card_segement";

import {
  IChequeDefaultValue,
  ICreditDebitDefaultValue,
  IDemandDraftDefaultValue,
  IUpiDefaultValue,
} from "@acutech_modules/BMS/bms_payment_mode/ibms_payment_mode";
import Bms_payment_mode_narration_segment, {
  INarrationDefaultValue,
} from "@acutech_modules/BMS/bms_payment_mode/bms_payment_mode_narration_segment";
import { GetUserFormRuleEP } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/SYM_FormsRulesWEB";
import { IMoneyReceiptFormTabs } from "@acutech_modules/BMS/bms_money_receipts/Ibms_money_receipts_segment";
import Bms_payment_mode_cheque_segement from "@acutech_modules/BMS/bms_payment_mode/bms_payment_mode_cheque_segement";
import Bms_payment_mode_upi_or_segement from "@acutech_modules/BMS/bms_payment_mode/bms_payment_mode_upi_or_segement";
import Bms_payment_mode_demand_draft from "@acutech_modules/BMS/bms_payment_mode/bms_payment_mode_demand_draft";
import {
  GetAdvanceBookingDetailsEP,
  GetAdvanceBookingListEP,
} from "@acutech_WEP_FORMS/EMR/emr_employee_advance_bookingWEB/emr_employee_advance_bookingWEB";
import UpdateButtonContainer from "@acutech_CONTAINTER/UpdateButtonContainer";
import { buttonCodes } from "@acutech_CONTAINTER/ButtonContainer";
import { GetChargesEP } from "@acutech_WEP_FORMS/FDS/fds_patientsWEB/fds_patientsWEB";
import { IRegOpdAdvBookingTabDetails } from "./IRegistrationFormRules";
import * as allVs from "@acutech_utils/validationSchema";
interface IdefaultData {
  chk_is_billed: boolean;
  txt_pay_amount: string;
  txt_pay_amount_2: string;
  advance_booking_id: number | null;
  ddl_payment_mode_id_2: number;
  chk_registration_charge: boolean;
  doctor_full_fee_flag: string;
  dt_appointment_date: Date | null;
  appointment_visit_type_id?: number;
  doctor_visit_id: string;
  ddl_department_id: number;
  ddl_ref_type_id: number;
  ddl_ref_by_id: number;
  ddl_company_type_id: number;
  atc_company_name: ICustomer | null;
  ddl_doctor_name_id: number;
  atc_tpa: ICustomer | null;
  txt_remarks: string;
  ddl_payment_mode_id: number;
  appointment_id?: number;
  ddl_item_name: number;
}
interface IProps {
  patientIds: IPatientIds;
  handleONAdvBookingSaveUpdate: () => Promise<void>;
  isOpdAdvLoading: boolean;
  tab_opd_adv_booking?: IRegOpdAdvBookingTabDetails;
}

interface ICreditDebitRef {
  getData: () => Promise<ICreditDebitDefaultValue>;
  clearData: () => void;
}

interface IChequeRef {
  getData: () => Promise<IChequeDefaultValue>;
  clearData: () => void;
}

interface IUpiQrRef {
  getData: () => Promise<IUpiDefaultValue>;
  clearData: () => void;
}

interface IDemandDraftRef {
  getData: () => Promise<IDemandDraftDefaultValue>;
  clearData: () => void;
}
export type INarrationRef = {
  getData(): INarrationDefaultValue;
  crearAll(): void;
};
const PROFILE_VALUE_KEYS = [
  "ORG_DEFAULT_PRIMARY_CUSTOMER_CODE",
  "ORG_DEFAULT_PRIMARY_CASH_PRICE_CODE",
  "ORG_DEFAULT_PRIMARY_REFERED_BY_TYPE_CODE",
  "ORG_DEFAULT_PRIMARY_REFERED_BY_CODE",
  "ORG_DEFAULT_PRIMARY_CUSTOMER_TYPE_CODE",
];
type validationFlag =
  | "SPONSOR_TYPE"
  | "SPONSOR_NAME"
  | "PAY_MODE"
  | "DEPARTMENT"
  | "DOCTOR"
  | "ITEM"
  | "APPOINTMENT_DATE"
  | "APPOINTMENT_TYPE"
  | "REF_BY"
  | "REF_TYPE"
  | "REMARKS";
const Fds_opd_advance_booking_seg = ({
  ref,
  ...props
}: IProps & {
  ref: React.RefObject<unknown>;
}) => {
  const initValues: IdefaultData = {
    advance_booking_id: null,
    chk_is_billed: true,
    txt_pay_amount_2: "",
    txt_pay_amount: "",
    doctor_visit_id: "",
    appointment_id: 0,
    appointment_visit_type_id: 0,
    ddl_payment_mode_id: 1,
    ddl_payment_mode_id_2: 1,
    dt_appointment_date: new Date(),
    ddl_department_id: 0,
    txt_remarks: "",
    ddl_ref_type_id: 0,
    ddl_company_type_id: 0,
    ddl_ref_by_id: 0,
    atc_company_name: null,
    ddl_doctor_name_id: 0,
    atc_tpa: null,
    doctor_full_fee_flag: "",
    ddl_item_name: 0,
    chk_registration_charge: false,
  };
  const [shouldFocusError, setShouldFocusError] = React.useState<boolean>();

  const formMethods = useForm({
    defaultValues: initValues,
    mode: "onBlur",
    // shouldFocusError: shouldFocusError,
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
  const columns = props?.tab_opd_adv_booking?.columns;
  const iconMappingByCode: any = {
    Cash: <CurrencyRupeeIcon sx={{ ...iconSize_15px }} />,
    Cheque: <PaymentIcon sx={{ ...iconSize_15px }} />,
    UPI: <QrCodeIcon sx={{ ...iconSize_15px }} />,
    "Credit Card": <CreditCardIcon sx={{ ...iconSize_15px }} />,
    "Debit Card": <CreditCardIcon sx={{ ...iconSize_15px }} />,
    "Demand Draft": <PaymentIcon sx={{ ...iconSize_15px }} />,
    "Net Banking": <AccountBalanceIcon sx={{ ...iconSize_15px }} />,
    Swipe: <CreditCardIcon sx={{ ...iconSize_15px }} />,
    Contactless: <CreditCardIcon sx={{ ...iconSize_15px }} />,
    QR: <QrCodeIcon sx={{ ...iconSize_15px }} />,
  };
  const { data: sponserTypeList } = useQuery({
    queryKey: ["registration_advance_booking", "CustomerTypeKey"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      return await GetCommonValueEP("CUSTOMER_TYPE", true, 5, 1);
    },
  });
  const vValues = getValues();
  const sponserTypeIdWatch = watch("ddl_company_type_id");
  const employeeIdWatch = watch("ddl_doctor_name_id");
  const itemWatch = watch("ddl_item_name");
  const doctorVisitIdWatch = watch("doctor_visit_id");

  const refTypeWatch = watch("ddl_ref_type_id");
  const vValue = getValues();
  const [slotDetailsRaw, setSlotDetailsRaw] = React.useState<{
    message: { description: string };
  }>();
  const { data: customerList } = useQuery({
    queryKey: ["registration_opd_advance", "CustomerList", sponserTypeIdWatch],
    enabled: Number(sponserTypeIdWatch ?? 0) > 0,
    refetchOnWindowFocus: false,
    queryFn: async () => {
      const res = await GetCustomersEP(
        0,
        Number(sponserTypeIdWatch ?? 0),
        "",
        "",
        "",
        "CUST_WITH_LOCATION",
        true,
        5,
        1,
      );
      const data = res?.data;
      if (data && data?.length === 1) {
        const obj = data[0];
        // setValue("atc_company_name", obj);
      }
      return res;
    },
  });
  const { data: departmentList = [] } = useQuery({
    queryKey: ["departments_Reg_opd_advance", "APPOINTMENT_DOCTOR"],
    queryFn: async () =>
      (
        await GetDepartmentsEP(
          0,
          0,
          true,
          5,
          1,
          JSON.stringify({ flag: "APPOINTMENT_DOCTOR" }),
        )
      )?.data ?? [],
  });
  const {
    isLoading: isprofileValueLoading,
    error: profileValueerror,
    data: profileValueData,
    isFetching: isprofileValueFetching,
    isError: isprofileValueError,
    refetch: profileValueref,
  } = useQuery<IGetProfileValuesEP[]>({
    queryKey: ["registartion_profile"],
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
  const departmentId = watch("ddl_department_id");
  const { data: doctorList = [] } = useQuery<IEmployees1[]>({
    queryKey: ["doctors_reg", departmentId],
    enabled: departmentId > 0,
    queryFn: async () => {
      const jsonFilter = {
        patient_id: props?.patientIds?.patient_id ?? 0,
        bill_type: "OPD",
      };

      const res = await GetEmployeesAgainstEmpTypeEP(
        0,
        "",
        0,
        "DOC",
        departmentId,
        "",
        "BILLING",
        true,
        5,
        1,
        JSON.stringify(jsonFilter),
      );

      return res?.data ?? [];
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
  const { data: reftypeData } = useQuery({
    queryKey: ["GetReferredByTypeEP_opd_booking"],
    queryFn: async () => {
      const res = await GetReferredByTypeEP("", true, 5, 1);
      const data = res?.data;
      if (
        data &&
        data?.length === 1
        // && Number(billingHeaderId < 1    )
      ) {
        const deptObj = data[0];
        setValue("ddl_ref_type_id", Number(deptObj?.referred_type_id));
      }
      return res;
    },
  });
  const UpdateButtonRef = React.useRef(null);
  const [updateProperties, setupdateProperties] = React.useState({
    isDisable: false,
    isCancel: false,
    isEditing: false,
  });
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
  const {
    isLoading: isBillingItemsLoading,
    error: error,
    data: billingItemList,
    isFetching: isBillingItemsFetching,
    isError: isBillingItemsError,
  } = useQuery({
    queryKey: ["GetAllBillingItemsWithUom", "opd_Reg_advance", departmentId],
    refetchOnWindowFocus: false,

    queryFn: async () => {
      return await GetAllBillingItemsWithUomEP(
        Number(departmentId),
        "",
        true,
        5,
        1,
        "",
        "REGISTRATION",
      );
    },
  });
  const [forceReset, setForceReset] = React.useState<string>(uuidv4());
  const getSelectedDoctor = React.useMemo(() => {
    return doctorList?.find(
      (x: IEmployees1) => x?.employee_id === employeeIdWatch,
    );
  }, [employeeIdWatch, doctorList]);
  const selectedItem = React.useMemo(() => {
    return billingItemList?.data?.find(
      (x: IBillingItemWithUom) => x?.item_id === Number(itemWatch),
    );
  }, [itemWatch, billingItemList?.data]);
  const filteredBillingItems = React.useMemo(() => {
    if (!getSelectedDoctor || !billingItemList?.data) return [];

    const feeItemIds =
      getSelectedDoctor.fee_item_list
        ?.map((x) => Number(x.item_id))
        ?.filter(Boolean) ?? [];

    const allowedIds =
      feeItemIds.length > 0
        ? feeItemIds
        : [
            Number(getSelectedDoctor.opd_first_fee),
            Number(getSelectedDoctor.opd_emergency_fee),
          ].filter(Boolean);

    return billingItemList.data.filter((item: IBillingItemWithUom) =>
      allowedIds.includes(Number(item.item_id)),
    );
  }, [getSelectedDoctor, billingItemList?.data]);
  const docId = doctorList?.find(
    (x) => x?.employee_id === vValue?.ddl_doctor_name_id,
  );
  const { data: slotTimeList } = useQuery({
    queryKey: [
      "GetDoctorVisitTimeEP",
      "fds_consultation_seg_registration",
      vValue?.ddl_doctor_name_id,
      docId?.doctor_id,
      vValue?.dt_appointment_date,
      vValue?.ddl_department_id,
      props?.patientIds?.patient_id,
    ],
    enabled: Number(docId?.doctor_id ?? 0) > 0,
    queryFn: async () => {
      const res = await GetDoctorVisitTimeEP(
        Number(docId?.doctor_id),
        1,
        "Patient",
        true,
        5,
        1,
        JSON.stringify({
          appointment_date: toSqlDate(vValue?.dt_appointment_date),
          invoice_date_time: toSqlDateTime(vValue?.dt_appointment_date),
          patient_id: props?.patientIds?.patient_id,
          billing_header_id: 0,
          department_id: vValue?.ddl_department_id,
          employee_id: vValue?.ddl_doctor_name_id,
        }),
      );

      setSlotDetailsRaw(res);

      const data = res?.data ?? [];

      return data;
    },
  });
  const { data: primaryReferredByList } = useQuery({
    queryKey: ["Billing", refTypeWatch],
    enabled: Number(refTypeWatch) > 0,
    queryFn: async () => {
      const res = await GetReferredByEP(0, refTypeWatch ?? 0, "", "");

      const data = res?.data;
      if (
        data &&
        data?.length === 1
        // && Number(billingHeaderId < 1    )
      ) {
        const deptObj = data[0];
        setValue("ddl_ref_by_id", Number(deptObj?.referred_by_id));
      }

      return res;
    },
  });
  const { data: GetAllMode } = useQuery({
    queryKey: ["OPD_advance_AllMode"],
    queryFn: async () => {
      return await GetCommonValueEP("RECEIPT_MODE", true, 5, 1);
    },
  });
  const modifiedModeList = React.useMemo(
    () =>
      GetAllMode?.data
        ?.filter((item: any) => item?.receipt_mode_code !== null)
        ?.map((item: any) => ({
          ...item,
          icon: iconMappingByCode[item.receipt_mode_code] ?? null,
        })),
    [GetAllMode?.data],
  );
  const [validProperties, setValidProperties] = React.useState({
    isAction: "",
    isValid: true,
  });
  const paymentModeData = modifiedModeList;
  const appointemntDateWatch = watch("dt_appointment_date");
  const companyWatch = watch("atc_company_name");
  const debitCreditCardRef = React.useRef<ICreditDebitRef>(null);
  const debitCreditCardRef2 = React.useRef<ICreditDebitRef>(null);
  const chequeRef = React.useRef<IChequeRef>(null);
  const upiQrRef = React.useRef<IUpiQrRef>(null);
  const demandDraftRef = React.useRef<IDemandDraftRef>(null);
  const chequeRef2 = React.useRef<IChequeRef>(null);
  const upiQrRef2 = React.useRef<IUpiQrRef>(null);
  const demandDraftRef2 = React.useRef<IDemandDraftRef>(null);
  const [upiData, setUpiData] = React.useState<IUpiDefaultValue>();
  const [demandDraftData, setDemandDraftData] =
    React.useState<IDemandDraftDefaultValue>();
  const [creditData, setCreditData] =
    React.useState<ICreditDebitDefaultValue>();
  const [chequeData, setChequeData] = React.useState<IChequeDefaultValue>();
  const [narationData, setNarationData] =
    React.useState<INarrationDefaultValue>();

  const [upiData2, setUpiData2] = React.useState<IUpiDefaultValue>();
  const [demandDraftData2, setDemandDraftData2] =
    React.useState<IDemandDraftDefaultValue>();
  const [creditData2, setCreditData2] =
    React.useState<ICreditDebitDefaultValue>();
  const [chequeData2, setChequeData2] = React.useState<IChequeDefaultValue>();
  const [narationData2, setNarationData2] =
    React.useState<INarrationDefaultValue>();

  const narrationRef = React.useRef<INarrationRef>(null);
  const narrationRef2 = React.useRef<INarrationRef>(null);
  const paymentModeIdWatch2 = watch("ddl_payment_mode_id_2");

  const paymentModeIdWatch = watch("ddl_payment_mode_id");
  const paymentMode2 = paymentModeData?.find(
    (x: IPaymentMode) => x.receipt_mode_id === paymentModeIdWatch2,
  );
  const selectedModeCode2 = paymentMode2?.receipt_mode_code;
  const handleOnPayModeSaveClick = async () => {
    if (
      selectedModeCode === "Credit Card" ||
      selectedModeCode === "Debit Card"
    ) {
      const paymentModeData1 =
        (await debitCreditCardRef.current?.getData()) as ICreditDebitDefaultValue;
      setCreditData(paymentModeData1);
    } else if (selectedModeCode === "Cheque") {
      const paymentModeData2 =
        (await chequeRef.current?.getData()) as IChequeDefaultValue;
      setChequeData(paymentModeData2);
    } else if (
      selectedModeCode === "UPI" ||
      selectedModeCode === "Net Banking"
    ) {
      const paymentModeData3 =
        (await upiQrRef.current?.getData()) as IUpiDefaultValue;
      setUpiData(paymentModeData3);
    } else {
      const paymentModeData4 =
        (await demandDraftRef.current?.getData()) as IDemandDraftDefaultValue;
      setDemandDraftData(paymentModeData4);
    }
    const narationData1 = await narrationRef?.current?.getData();
    if (narationData1) {
      setNarationData(narationData1);
    }

    if (narationData) {
      handleClose();
    }
  };

  const handleOnPayModeSaveClick2 = async () => {
    if (
      selectedModeCode2 === "Credit Card" ||
      selectedModeCode2 === "Debit Card"
    ) {
      const paymentModeData1 =
        (await debitCreditCardRef2.current?.getData()) as ICreditDebitDefaultValue;
      setCreditData2(paymentModeData1);
    } else if (selectedModeCode2 === "Cheque") {
      const paymentModeData2 =
        (await chequeRef2.current?.getData()) as IChequeDefaultValue;
      setChequeData2(paymentModeData2);
    } else if (
      selectedModeCode2 === "UPI" ||
      selectedModeCode2 === "Net Banking"
    ) {
      const paymentModeData3 =
        (await upiQrRef2.current?.getData()) as IUpiDefaultValue;
      setUpiData2(paymentModeData3);
    } else {
      const paymentModeData4 =
        (await demandDraftRef2.current?.getData()) as IDemandDraftDefaultValue;
      setDemandDraftData2(paymentModeData4);
    }
    const narationData2 = await narrationRef2?.current?.getData();
    if (narationData2) {
      setNarationData2(narationData2);
    }

    if (narationData2) {
      handleClose();
    }
  };

  React.useEffect(() => {
    const defCode = profileMap?.["ORG_DEFAULT_PRIMARY_CUSTOMER_TYPE_CODE"];

    applyDefault(
      sponserTypeList?.data,
      defCode,
      "code",
      "id",
      "ddl_company_type_id",
      setValue,
    );
  }, [
    sponserTypeList?.data,
    profileMap,
    forceReset,
    props?.patientIds?.patient_id,
  ]);

  React.useEffect(() => {
    const defCode = profileMap?.["ORG_DEFAULT_PRIMARY_CUSTOMER_CODE"];

    applyDefaultObject(
      customerList?.data,
      defCode,
      "customer_code",
      "atc_company_name",
      setValue,
    );
  }, [
    customerList?.data,
    profileMap,
    forceReset,
    props?.patientIds?.patient_id,
  ]);
  React.useEffect(() => {
    const defCode = profileMap?.["ORG_DEFAULT_PRIMARY_REFERED_BY_TYPE_CODE"];

    applyDefault(
      reftypeData?.data,
      defCode,
      "referred_type",
      "referred_type_id",
      "ddl_ref_type_id",
      setValue,
    );
  }, [
    reftypeData?.data,
    profileMap,
    forceReset,
    props?.patientIds?.patient_id,
  ]);
  const [isEdit, setIsEdit] = React.useState(false);
  React.useEffect(() => {
    const defCode = profileMap?.["ORG_DEFAULT_PRIMARY_REFERED_BY_CODE"];

    applyDefault(
      primaryReferredByList?.data,
      defCode,
      "referred_by_code",
      "referred_by_id",
      "ddl_ref_by_id",
      setValue,
    );
  }, [
    primaryReferredByList?.data,

    profileMap,
    forceReset,
    props?.patientIds?.patient_id,
  ]);
  const {
    isLoading: isFormLoading,
    error: formError,
    data: formData,
    isFetching: isFormFetching,
    isError: isFormError,
    isRefetching: isFormRefetching,
    refetch,
  } = useQuery({
    queryKey: ["opd_advance_Receipts"],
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
  const segmentColValues: IMoneyReceiptFormTabs | undefined =
    React.useMemo(() => {
      const segmentValues: IMoneyReceiptFormTabs = {};

      if (!isFormError && formData) {
        for (const [key, value] of Object.entries(formData)) {
          if (Array.isArray(value)) {
            for (const f_tabs of value) {
              segmentValues[
                f_tabs.tab_internal_control_id as unknown as "tab_money_receipts_action_container"
              ] = f_tabs;

              for (const c_tabs of Object.entries(f_tabs)) {
                var ccl = new Map();
                if (Array.isArray(c_tabs[1])) {
                  for (const f_ccl of c_tabs[1]) {
                    ccl.set(f_ccl.column_internal_control_id, f_ccl);
                  }
                  if (segmentValues) {
                    segmentValues[
                      f_tabs?.tab_internal_control_id as unknown as "tab_money_receipts_action_container"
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
  const {
    data: priceList,
    isLoading: isPrictLoading,
    isFetching: isPriceFetching,
  } = useQuery<IGetPriceListDetailsEP[]>({
    queryKey: ["BILLING", companyWatch?.customer_location_id],
    enabled: (companyWatch?.customer_location_id ?? 0) > 0,
    queryFn: async () => {
      const jsonFilter = {
        flag: "BILLING",
        customer_location_id: companyWatch?.customer_location_id ?? 0,
      };
      const res = await GetPriceListEP(true, 5, 1, JSON.stringify(jsonFilter));

      const data = res?.data;

      return data ?? [];
    },
  });
  const {
    data: advBookingData,
    isLoading: advBookingLoading,
    error: advBookingError,
    isFetching: isadvBookingFetching,
    isError: isadvBookingError,
    isRefetching: isadvBookingRefetching,
    refetch: refetchadvBooking,
  } = useQuery({
    queryKey: ["OPD_ReG_advBookingList", props?.patientIds?.patient_id],
    enabled: props?.patientIds?.patient_id > 0,
    queryFn: async () => {
      const vValues = getValues();
      return await GetAdvanceBookingListEP(
        "",
        "",
        "",
        "",
        true,
        0,
        "",
        0,
        5,
        1,
        `{"patient_id":${props?.patientIds?.patient_id}}`,
      );
    },
  });
  const {
    data: priceDetails,
    isLoading: isPriceListLoading,
    isFetching: isPriceListFetching,
  } = useQuery<IGetBillingPriceListDetailsEP>({
    queryKey: [
      "GetBillingPriceListDetailsEP",
      "opd_advance_booking",
      selectedItem?.item_id,
      props?.patientIds?.patient_id,
      appointemntDateWatch,
      departmentId,
      employeeIdWatch,
      priceList,
      priceList?.[1]?.price_list_id,
    ],
    enabled: !!selectedItem?.item_id,
    refetchOnWindowFocus: false,
    queryFn: async () => {
      const billDate = format(new Date(), "yyyy-MM-dd");

      const apoitnment_date = appointemntDateWatch
        ? toSqlDateTime(appointemntDateWatch)
        : null;
      const department_id = departmentId ?? 0;
      const employee_id = employeeIdWatch ?? 0;

      const jsonFilter = {
        facility_id: 0,
        apoitnment_date,
        employee_id,
        bill_type: "OPD",
      };

      const res = await GetBillingPriceListDetailsEP(
        selectedItem?.item_id ?? 0,
        priceList?.[1]?.price_list_id ?? 0,
        companyWatch?.customer_location_id ?? 0,
        billDate,
        true,
        5,
        1,
        JSON.stringify(jsonFilter),
        department_id,
        props?.patientIds?.patient_id,
      );

      if (res?.data) {
        return res?.data;
      } else {
        return {
          uom_list: selectedItem?.uom_list,
        };
      }
    },
  });
  const [advBookingIds, setAdvBookingIds] = React.useState({
    advance_booking_id: 0,
    advance_booking_number: "",
  });

  const selectedSlotDetails = React.useMemo(() => {
    if (!doctorVisitIdWatch) {
      return null;
    }

    const [doctorVisitId, appointmentVisitTypeId] =
      String(doctorVisitIdWatch).split("|");

    return slotTimeList?.find(
      (x: IGetDoctorVisitTimeEP) =>
        Number(x.doctor_visit_id ?? 0) === Number(doctorVisitId) ||
        Number(x.appointment_visit_type_id ?? 0) ===
          Number(appointmentVisitTypeId),
    ) as IGetDoctorVisitTimeEP;
  }, [slotTimeList, doctorVisitIdWatch]);

  const defaultRegularSlot = React.useMemo(() => {
    if (!slotTimeList?.length) {
      return null;
    }

    if ((selectedItem?.visit_type_id ?? 0) > 0) {
      const visitTypeSlot = slotTimeList.find(
        (x: IGetDoctorVisitTimeEP) =>
          Number(x.visit_type_id ?? 0) === Number(selectedItem?.visit_type_id),
      );

      if (visitTypeSlot) {
        return visitTypeSlot;
      }
    }

    return slotTimeList.find(
      (x: IGetDoctorVisitTimeEP) => x.visit_type?.toLowerCase() === "regular",
    );
  }, [slotTimeList, selectedItem?.visit_type_id]);

  React.useEffect(() => {
    const currentValue = String(doctorVisitIdWatch ?? "");

    const [doctorVisitId, appointmentVisitTypeId] = String(
      currentValue ?? "0|0",
    ).split("|");

    if (Number(doctorVisitId) > 0 || Number(appointmentVisitTypeId) > 0) {
      return;
    }

    if (!defaultRegularSlot) {
      return;
    }

    const defaultVal = `${defaultRegularSlot?.doctor_visit_id ?? 0}|${
      defaultRegularSlot?.appointment_visit_type_id ?? 0
    }`;

    setValue("doctor_visit_id", defaultVal, {
      shouldValidate: true,
      shouldDirty: true,
    });
  }, [defaultRegularSlot, doctorVisitIdWatch, setValue]);

  const [selectedReceipt, setSelectedReceipt] =
    React.useState<IBillingReceiptDetails[]>();
  const [segmentProperties, setSegmentProperty] = React.useState({
    isModelShow: false,
  });

  const paymentMode = paymentModeData?.find(
    (x: IPaymentMode) => x.receipt_mode_id === paymentModeIdWatch,
  );
  const selectedModeCode = paymentMode?.receipt_mode_code;
  const onHandlePayModeClick = () => {
    setSegmentProperty({ ...segmentProperties, isModelShow: true });
  };
  const handleClose = React.useCallback(() => {
    setSegmentProperty({ ...segmentProperties, isModelShow: false });
  }, []);
  const {
    isLoading: isadvBookingDetailsDataLoading,
    data: advBookingDetailsData,
    isLoading: advBookingDetailsDataLoading,
    error: advBookingDetailsDataError,
    isFetching: isadvBookingDetailsDataFetching,
    isError: isaadvBookingDetailsDataError,
    isRefetching: isadvBookingDetailsDataRefetching,
    refetch: refetchadvBookingDetailsData,
  } = useQuery({
    queryKey: [
      "advBookingDetails",
      advBookingIds?.advance_booking_id,
      advBookingIds?.advance_booking_number,
    ],
    enabled: advBookingIds?.advance_booking_id > 0,
    queryFn: async () => {
      return await GetAdvanceBookingDetailsEP(
        "",
        advBookingIds?.advance_booking_id,
        advBookingIds?.advance_booking_number,

        true,
        0,
        "",
        0,
        5,
        1,
        "",
      );
    },
  });
  const locationWatch = watch("atc_company_name");
  const {
    isLoading: isChargeLoading,
    data: chargesData,
    error: chargesError,
    isFetching: ischargesFetching,
    isError: isChargesError,
    isRefetching: isChargesRefetching,
    refetch: refetchCharges,
  } = useQuery({
    queryKey: [
      "fds_opd_advance_data_charges",

      props?.patientIds?.patient_id,
      locationWatch?.customer_location_id,
    ],
    queryFn: async () => {
      const vValues = getValues();
      return await GetChargesEP(
        "CONSULTATION",
        props?.patientIds?.patient_id ?? 0,
        locationWatch?.customer_location_id ?? 0,
        vValues?.ddl_department_id ?? 0,
        vValues?.ddl_doctor_name_id ?? 0,
        true,
      );
    },
  });

  React.useImperativeHandle(ref, () => ({
    getData: async () => {
      if (
        isPriceListFetching ||
        isPriceListFetching ||
        isPriceFetching ||
        isPrictLoading
      ) {
        toast.error("Amount is Fetching Please Retry!");
        return;
      }

      let params;
      let payment1jsons;
      let payment2jsons;
      let chargeJSONData: any[] = [];
      const itemId = getValues("ddl_item_name");
      let isValid = false;
      const itemData = filteredBillingItems?.find(
        (x: { item_id: number }) => x?.item_id === itemId,
      );
      await handleSubmit((param: IdefaultData) => {
        const [doctorVisitId, appointmentVisitTypeId] = String(
          param?.doctor_visit_id ?? "0|0",
        ).split("|");
        params = {
          ddl_department_id: param?.ddl_department_id,
          txt_remarks: param?.txt_remarks,
          ddl_ref_type_id: param?.ddl_ref_type_id,
          ddl_company_type_id: param?.ddl_company_type_id,
          ddl_ref_by_id: param?.ddl_ref_by_id,
          chk_is_billed: param?.chk_is_billed,
          atc_company_name: param?.atc_company_name,
          ddl_doctor_name_id: param?.ddl_doctor_name_id,
          atc_tpa: param?.atc_tpa,
          item_id: param?.ddl_item_name ?? 0,
          item_code: itemData?.item_code ?? "",
          item_name: itemData?.item_name ?? "",
          doctor_visit_id: doctorVisitId,
          appointment_id: selectedSlotDetails?.appointment_id,
          appointment_visit_type_id: appointmentVisitTypeId,
          appointment_date: param?.dt_appointment_date
            ? format(new Date(param?.dt_appointment_date), "yyyy-MM-dd")
            : null,
          doctor_full_fee_flag: priceDetails?.doctor_full_fee_flag ?? "",
          item_amount: priceDetails?.price_amount ?? 0,
          uom_id: priceDetails?.uom_list?.[0]?.uom_id ?? 0,
          price_list_id: priceDetails?.price_list_id ?? 0,
          item_price_list_id: priceDetails?.item_price_list_id ?? 0,
          advance_booking_id: advBookingIds?.advance_booking_id ?? null,
        };

        if (vValues?.chk_registration_charge === true) {
          if (
            selectedModeCode === "Credit Card" ||
            selectedModeCode === "Debit Card"
          ) {
            chargeJSONData?.push({
              ddl_department_id: param?.ddl_department_id,
              ddl_ref_type_id: param?.ddl_ref_type_id,
              ddl_company_type_id: param?.ddl_company_type_id,
              ddl_ref_by_id: param?.ddl_ref_by_id,
              atc_company_name: param?.atc_company_name,
              ddl_doctor_name_id: param?.ddl_doctor_name_id,
              atc_tpa: param?.atc_tpa,
              is_registration_charge: true,
              item_id:
                chargesData?.data?.find(
                  (x: { label: string }) => x?.label === "Registration Charge",
                )?.item_id ?? "",
              item_code:
                chargesData?.data?.find(
                  (x: { label: string }) => x?.label === "Registration Charge",
                )?.item_code ?? "",
              item_name:
                chargesData?.data?.find(
                  (x: { label: string }) => x?.label === "Registration Charge",
                )?.item_name ?? "",
              price_amount:
                chargesData?.data?.find(
                  (x: { label: string }) => x?.label === "Registration Charge",
                )?.price ?? "",
              is_applicable: true,
              price_list_id:
                chargesData?.data?.find(
                  (x: { label: string }) => x?.label === "Registration Charge",
                )?.price_list_id ?? "",
              appointment_date: param?.dt_appointment_date
                ? format(new Date(param?.dt_appointment_date), "yyyy-MM-dd")
                : null,

              doctor_full_fee_flag:
                chargesData?.data?.find(
                  (x: { label: string }) => x?.label === "Registration Charge",
                )?.doctor_full_fee_flag ?? "",

              receipt_mode_id: param?.ddl_payment_mode_id,
              receipt_mode: paymentMode?.display_name ?? "",
              txt_transaction_number: creditData?.txt_transaction_number ?? "",
              txt_card_number: creditData?.txt_card_number,
              txt_bank_name: creditData?.txt_bank_name ?? "",
              dt_expiry_date: creditData?.dt_expiry_date ?? "",
              ddl_deposite_to_id: narationData?.ddl_deposite_to_id ?? 0,
            });
          } else if (selectedModeCode === "Cheque") {
            chargeJSONData?.push({
              ddl_department_id: param?.ddl_department_id,
              ddl_ref_type_id: param?.ddl_ref_type_id,
              ddl_company_type_id: param?.ddl_company_type_id,
              ddl_ref_by_id: param?.ddl_ref_by_id,
              atc_company_name: param?.atc_company_name,
              ddl_doctor_name_id: param?.ddl_doctor_name_id,
              is_registration_charge: true,
              atc_tpa: param?.atc_tpa,
              item_id:
                chargesData?.data?.find(
                  (x: { label: string }) => x?.label === "Registration Charge",
                )?.item_id ?? "",
              item_code:
                chargesData?.data?.find(
                  (x: { label: string }) => x?.label === "Registration Charge",
                )?.item_code ?? "",
              item_name:
                chargesData?.data?.find(
                  (x: { label: string }) => x?.label === "Registration Charge",
                )?.item_name ?? "",
              price_amount:
                chargesData?.data?.find(
                  (x: { label: string }) => x?.label === "Registration Charge",
                )?.price ?? "",
              is_applicable: true,
              price_list_id:
                chargesData?.data?.find(
                  (x: { label: string }) => x?.label === "Registration Charge",
                )?.price_list_id ?? "",
              appointment_date: param?.dt_appointment_date
                ? format(new Date(param?.dt_appointment_date), "yyyy-MM-dd")
                : null,

              doctor_full_fee_flag:
                chargesData?.data?.find(
                  (x: { label: string }) => x?.label === "Registration Charge",
                )?.doctor_full_fee_flag ?? "",
              receipt_mode_id: param?.ddl_payment_mode_id,
              receipt_mode: paymentMode?.display_name ?? "",
              txt_branch_name: chequeData?.txt_branch_name ?? "",
              txt_cheque_number: chequeData?.txt_cheque_number ?? "",
              txt_bank_name: chequeData?.txt_bank_name ?? "",
              dt_cheque_date: chequeData?.dt_cheque_date
                ? new Date(chequeData?.dt_cheque_date)
                : "",
              ddl_deposite_to_id: narationData?.ddl_deposite_to_id ?? 0,
            });
          } else if (
            selectedModeCode === "UPI" ||
            selectedModeCode === "Net Banking"
          ) {
            chargeJSONData?.push({
              ddl_department_id: param?.ddl_department_id,
              ddl_ref_type_id: param?.ddl_ref_type_id,
              ddl_company_type_id: param?.ddl_company_type_id,
              ddl_ref_by_id: param?.ddl_ref_by_id,
              atc_company_name: param?.atc_company_name,
              ddl_doctor_name_id: param?.ddl_doctor_name_id,
              atc_tpa: param?.atc_tpa,
              is_registration_charge: true,
              item_id:
                chargesData?.data?.find(
                  (x: { label: string }) => x?.label === "Registration Charge",
                )?.item_id ?? "",
              item_code:
                chargesData?.data?.find(
                  (x: { label: string }) => x?.label === "Registration Charge",
                )?.item_code ?? "",
              item_name:
                chargesData?.data?.find(
                  (x: { label: string }) => x?.label === "Registration Charge",
                )?.item_name ?? "",
              price_amount:
                chargesData?.data?.find(
                  (x: { label: string }) => x?.label === "Registration Charge",
                )?.price ?? "",
              is_applicable: true,
              price_list_id:
                chargesData?.data?.find(
                  (x: { label: string }) => x?.label === "Registration Charge",
                )?.price_list_id ?? "",
              appointment_date: param?.dt_appointment_date
                ? format(new Date(param?.dt_appointment_date), "yyyy-MM-dd")
                : null,

              doctor_full_fee_flag:
                chargesData?.data?.find(
                  (x: { label: string }) => x?.label === "Registration Charge",
                )?.doctor_full_fee_flag ?? "",
              receipt_mode_id: param?.ddl_payment_mode_id,
              receipt_mode: paymentMode?.display_name ?? "",
              txt_transaction_number: upiData?.txt_transaction_number ?? "",

              txt_upi_id: upiData?.txt_upi_id ?? "",

              ddl_deposite_to_id: narationData?.ddl_deposite_to_id ?? 0,
            });
          } else {
            chargeJSONData?.push({
              ddl_department_id: param?.ddl_department_id,
              ddl_ref_type_id: param?.ddl_ref_type_id,
              ddl_company_type_id: param?.ddl_company_type_id,
              ddl_ref_by_id: param?.ddl_ref_by_id,
              atc_company_name: param?.atc_company_name,
              ddl_doctor_name_id: param?.ddl_doctor_name_id,
              atc_tpa: param?.atc_tpa,
              is_registration_charge: true,
              item_id:
                chargesData?.data?.find(
                  (x: { label: string }) => x?.label === "Registration Charge",
                )?.item_id ?? "",
              item_code:
                chargesData?.data?.find(
                  (x: { label: string }) => x?.label === "Registration Charge",
                )?.item_code ?? "",
              item_name:
                chargesData?.data?.find(
                  (x: { label: string }) => x?.label === "Registration Charge",
                )?.item_name ?? "",
              price_amount:
                chargesData?.data?.find(
                  (x: { label: string }) => x?.label === "Registration Charge",
                )?.price ?? "",
              is_applicable: true,
              price_list_id:
                chargesData?.data?.find(
                  (x: { label: string }) => x?.label === "Registration Charge",
                )?.price_list_id ?? "",
              appointment_date: param?.dt_appointment_date
                ? format(new Date(param?.dt_appointment_date), "yyyy-MM-dd")
                : null,

              doctor_full_fee_flag:
                chargesData?.data?.find(
                  (x: { label: string }) => x?.label === "Registration Charge",
                )?.doctor_full_fee_flag ?? "",
              receipt_mode_id: param?.ddl_payment_mode_id,
              receipt_mode: paymentMode?.display_name ?? "",
              txt_demand_draft_number:
                demandDraftData?.txt_demand_draft_number ?? "",
              swt_narration: demandDraftData?.swt_narration ?? "",
              txt_bank_name: demandDraftData?.txt_bank_name ?? "",
              txt_branch_name: demandDraftData?.txt_branch_name ?? "",

              ddl_deposite_to_id: narationData?.ddl_deposite_to_id ?? 0,
            });
          }
        }
        if (
          selectedModeCode === "Credit Card" ||
          selectedModeCode === "Debit Card"
        ) {
          payment1jsons = {
            txt_price_amount_1:
              Number(param?.txt_pay_amount) > 0
                ? Number(param?.txt_pay_amount)
                : (totalAmount ?? null),
            receipt_mode_id_1: param?.ddl_payment_mode_id,
            receipt_mode_1: paymentMode?.display_name ?? "",
            txt_transaction_number_1: creditData?.txt_transaction_number ?? "",
            txt_card_number_1: creditData?.txt_card_number,
            txt_bank_name_1: creditData?.txt_bank_name ?? "",
            dt_expiry_date_1: creditData?.dt_expiry_date ?? "",
            ddl_deposite_to_id_1: narationData?.ddl_deposite_to_id ?? 0,
          };
        } else if (selectedModeCode === "Cheque") {
          payment1jsons = {
            txt_price_amount_1:
              Number(param?.txt_pay_amount) > 0
                ? Number(param?.txt_pay_amount)
                : (totalAmount ?? null),
            receipt_mode_id_1: param?.ddl_payment_mode_id,
            receipt_mode_1: paymentMode?.display_name ?? "",
            txt_branch_name_1: chequeData?.txt_branch_name ?? "",
            txt_cheque_number_1: chequeData?.txt_cheque_number ?? "",
            txt_bank_name_1: chequeData?.txt_bank_name ?? "",
            dt_cheque_date_1: chequeData?.dt_cheque_date
              ? new Date(chequeData?.dt_cheque_date)
              : "",
            ddl_deposite_to_id_1: narationData?.ddl_deposite_to_id ?? 0,
          };
        } else if (
          selectedModeCode === "UPI" ||
          selectedModeCode === "Net Banking"
        ) {
          payment1jsons = {
            txt_price_amount_1:
              Number(param?.txt_pay_amount) > 0
                ? Number(param?.txt_pay_amount)
                : (totalAmount ?? null),
            receipt_mode_id_1: param?.ddl_payment_mode_id,
            receipt_mode_1: paymentMode?.display_name ?? "",
            txt_transaction_number_1: upiData?.txt_transaction_number ?? "",

            txt_upi_id_1: upiData?.txt_upi_id ?? "",

            ddl_deposite_to_id_1: narationData?.ddl_deposite_to_id ?? 0,
          };
        } else {
          payment1jsons = {
            txt_price_amount_1:
              Number(param?.txt_pay_amount) > 0
                ? Number(param?.txt_pay_amount)
                : (totalAmount ?? null),
            receipt_mode_id_1: param?.ddl_payment_mode_id,
            receipt_mode_1: paymentMode?.display_name ?? "",
            txt_demand_draft_number_1:
              demandDraftData?.txt_demand_draft_number ?? "",
            swt_narration_1: demandDraftData?.swt_narration ?? "",
            txt_bank_name_1: demandDraftData?.txt_bank_name ?? "",
            txt_branch_name_1: demandDraftData?.txt_branch_name ?? "",

            ddl_deposite_to_id_1: narationData?.ddl_deposite_to_id ?? 0,
          };
        }
        if (
          selectedModeCode2 === "Credit Card" ||
          selectedModeCode2 === "Debit Card"
        ) {
          payment2jsons = {
            txt_price_amount_2:
              Number(param?.txt_pay_amount_2) > 0
                ? Number(param?.txt_pay_amount_2)
                : null,
            receipt_mode_id_2: param?.ddl_payment_mode_id_2,
            receipt_mode_2: paymentMode2?.display_name ?? "",
            txt_transaction_number_2: creditData2?.txt_transaction_number ?? "",
            txt_card_number_2: creditData2?.txt_card_number,
            txt_bank_name_2: creditData2?.txt_bank_name ?? "",
            dt_expiry_date_2: creditData2?.dt_expiry_date ?? "",
            ddl_deposite_to_id_2: narationData2?.ddl_deposite_to_id ?? 0,
          };
        } else if (selectedModeCode2 === "Cheque") {
          payment2jsons = {
            txt_price_amount_2:
              Number(param?.txt_pay_amount_2) > 0
                ? Number(param?.txt_pay_amount_2)
                : null,
            receipt_mode_id_2: param?.ddl_payment_mode_id_2,
            receipt_mode_2: paymentMode2?.display_name ?? "",
            txt_branch_name_2: chequeData2?.txt_branch_name ?? "",
            txt_cheque_number_2: chequeData2?.txt_cheque_number ?? "",
            txt_bank_name_2: chequeData2?.txt_bank_name ?? "",
            dt_cheque_date_2: chequeData2?.dt_cheque_date
              ? new Date(chequeData2?.dt_cheque_date)
              : "",
            ddl_deposite_to_id_2: narationData2?.ddl_deposite_to_id ?? 0,
          };
        } else if (
          selectedModeCode2 === "UPI" ||
          selectedModeCode2 === "Net Banking"
        ) {
          payment2jsons = {
            receipt_mode_id_2:
              Number(param?.txt_pay_amount_2) > 0
                ? Number(param?.txt_pay_amount_2)
                : null,
            receipt_mode_2: paymentMode2?.display_name ?? "",
            txt_transaction_number_2: upiData2?.txt_transaction_number ?? "",
            txt_price_amount_2: param?.txt_pay_amount_2 ?? null,
            txt_upi_id_2: upiData2?.txt_upi_id ?? "",

            ddl_deposite_to_id_2: narationData2?.ddl_deposite_to_id ?? 0,
          };
        } else {
          payment2jsons = {
            txt_price_amount_2:
              Number(param?.txt_pay_amount_2) > 0
                ? Number(param?.txt_pay_amount_2)
                : null,
            receipt_mode_id_2: param?.ddl_payment_mode_id_2,
            receipt_mode_2: paymentMode2?.display_name ?? "",
            txt_demand_draft_number_2:
              demandDraftData2?.txt_demand_draft_number ?? "",
            swt_narration_2: demandDraftData2?.swt_narration ?? "",
            txt_bank_name_2: demandDraftData2?.txt_bank_name ?? "",
            txt_branch_name_2: demandDraftData2?.txt_branch_name ?? "",

            ddl_deposite_to_id_1: narationData2?.ddl_deposite_to_id ?? 0,
          };
        }
      })();
      return { params, payment1jsons, payment2jsons, chargeJSONData };
    },

    crearAll: async () => {
      reset({ ...initValues });
      setForceReset(uuidv4());
      setIsEdit(false);

      setAdvBookingIds({ advance_booking_id: 0, advance_booking_number: "" });
    },
  }));

  React.useEffect(() => {
    const apiData = advBookingDetailsData?.data;
    if (apiData) {
      reset({
        appointment_id: apiData?.appointment_id,
        ddl_department_id: apiData?.department_id,
        txt_remarks: apiData?.remarks,
        ddl_doctor_name_id: apiData?.employee_id,
        appointment_visit_type_id: apiData?.appointment_visit_type_id,
        dt_appointment_date: apiData?.appointment_date
          ? new Date(
              `${apiData?.appointment_date}${apiData?.appointment_time ? ` ${apiData?.appointment_time}` : ""}`,
            )
          : null,
        ddl_item_name: apiData?.item_id ?? "",
        atc_company_name: apiData?.company_name ?? null,
        ddl_ref_type_id: apiData?.referred_by_id,
        ddl_ref_by_id: apiData?.referred_by_id,
        ddl_company_type_id: apiData?.customer_id,
        chk_is_billed: apiData?.is_billed,
        doctor_visit_id: `${apiData?.doctor_visit_id ?? 0}|${apiData?.appointment_visit_type_id ?? 0}`,
        atc_tpa: apiData?.tpa_customer_id
          ? {
              customer_id: apiData?.tpa_customer_id,
              customer_name: apiData?.tpa_customer_name,
            }
          : null,
      });
    }
  }, [
    advBookingDetailsData?.data,
    reset,
    customerList?.data,
    primaryReferredByList?.data,
    customerList?.data,
  ]);
  React.useEffect(() => {
    if (props?.patientIds?.patient_id > 0) {
      setIsEdit(true);
    }
  }, [props?.patientIds?.patient_id]);
  React.useEffect(() => {
    if (Number(advBookingIds?.advance_booking_id) > 0) {
      setIsEdit(true);
    }
  }, [advBookingIds?.advance_booking_id]);

  const totalAmount = React.useMemo(() => {
    const amt =
      (vValues?.chk_registration_charge
        ? Number(
            chargesData?.data?.find(
              (x: { label: string }) => x?.label === "Registration Charge",
            )?.price ?? "0",
          )
        : 0) + (priceDetails ? Number(priceDetails?.price_amount ?? "0") : 0);

    return amt;
  }, [chargesData?.data, vValues?.chk_registration_charge, priceDetails]);

  React.useEffect(() => {
    const chargeData = chargesData?.data;
    reset({
      ...getValues(),
      chk_registration_charge:
        chargeData?.find(
          (x: { label: string }) => x?.label === "Registration Charge",
        )?.value_checked === 1
          ? true
          : false,
    });
  }, [chargesData?.data]);

  const handleOnNew = () => {
    setIsEdit(false);
    setForceReset(uuidv4());
    setFocus("ddl_department_id");
    reset({ ...initValues });
    setAdvBookingIds({ advance_booking_id: 0, advance_booking_number: "" });
  };
  const handleOnSubheaderButtonClick = (flag: buttonCodes, value: string) => {
    if (flag === "UPDATE") {
      props?.handleONAdvBookingSaveUpdate();
    } else if (flag === "EDIT") {
      setIsEdit(false);
    } else if (flag === "CANCEL") {
      setIsEdit(true);
    }
  };
  const fieldValidations = React.useCallback(
    (flag: validationFlag) => {
      const defaultReturn = undefined;

      switch (flag) {
        case "SPONSOR_TYPE": {
          return columns?.ddl_sponsor_type?.column_visibility &&
            columns?.ddl_sponsor_type?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.ddl_sponsor_type
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.ddl_sponsor_type?.column_display_name_1,
                  columns?.ddl_sponsor_type?.column_not_null,
                ),
              }
            : defaultReturn;
        }
        case "SPONSOR_NAME": {
          return columns?.atc_sponsor_name?.column_visibility &&
            columns?.atc_sponsor_name?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.atc_sponsor_name
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.atc_sponsor_name?.column_display_name_1,
                  columns?.atc_sponsor_name?.column_not_null,
                ),
              }
            : defaultReturn;
        }
        case "DEPARTMENT": {
          return columns?.ddl_department?.column_visibility &&
            columns?.ddl_department?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.ddl_department
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.ddl_department?.column_display_name_1,
                  columns?.ddl_department?.column_not_null,
                ),
              }
            : defaultReturn;
        }
        case "ITEM": {
          return columns?.ddl_item?.column_visibility &&
            columns?.ddl_item?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.ddl_item
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.ddl_item?.column_display_name_1,
                  columns?.ddl_item?.column_not_null,
                ),
              }
            : defaultReturn;
        }
        case "APPOINTMENT_DATE": {
          return columns?.dt_appointment_date?.column_visibility &&
            columns?.dt_appointment_date?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.dt_appointment_date
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.dt_appointment_date?.column_display_name_1,
                  columns?.dt_appointment_date?.column_not_null,
                ),
              }
            : defaultReturn;
        }
        case "APPOINTMENT_TYPE": {
          return columns?.ddl_appointment_type?.column_visibility &&
            columns?.ddl_appointment_type?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.ddl_appointment_type
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.ddl_appointment_type?.column_display_name_1,
                  columns?.ddl_appointment_type?.column_not_null,
                ),
              }
            : defaultReturn;
        }
        case "DOCTOR": {
          return columns?.ddl_doctor?.column_visibility &&
            columns?.ddl_doctor?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.ddl_doctor
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.ddl_doctor?.column_display_name_1,
                  columns?.ddl_doctor?.column_not_null,
                ),
              }
            : defaultReturn;
        }

        case "PAY_MODE": {
          return columns?.ddl_pay_mode?.column_visibility &&
            columns?.ddl_pay_mode?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.ddl_pay_mode
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.ddl_pay_mode?.column_display_name_1,
                  columns?.ddl_pay_mode?.column_not_null,
                ),
              }
            : defaultReturn;
        }
        case "REF_BY": {
          return columns?.ddl_ref_by?.column_visibility &&
            columns?.ddl_ref_by?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.ddl_ref_by
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.ddl_ref_by?.column_display_name_1,
                  columns?.ddl_ref_by?.column_not_null,
                ),
              }
            : defaultReturn;
        }
        case "REF_TYPE": {
          return columns?.ddl_ref_type?.column_visibility &&
            columns?.ddl_ref_type?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.ddl_ref_type
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.ddl_ref_type?.column_display_name_1,
                  columns?.ddl_ref_type?.column_not_null,
                ),
              }
            : defaultReturn;
        }
        case "REMARKS": {
          return columns?.txt_remarks?.column_visibility &&
            columns?.txt_remarks?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_remarks
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_remarks?.column_display_name_1,
                  columns?.txt_remarks?.column_not_null,
                ),
              }
            : defaultReturn;
        }
        default: {
          return defaultReturn;
        }
      }
    },
    [columns],
  );
  return (
    <FormProvider {...formMethods}>
      <LayoutSet1
        title={props?.tab_opd_adv_booking?.tab_display_name_1 ?? ""}
        subtitle={
          <Stack direction="row" flexWrap="wrap">
            {chargesData?.data?.map((x: any) => {
              if (x?.label === "Registration Charge") {
                return (
                  <CheckboxRF
                    key="registration"
                    name="chk_registration_charge"
                    label={x?.label}
                  />
                );
              }
            })}
          </Stack>
        }
        toolbar={
          <Stack
            direction={"row"}
            sx={{
              display: "flex",
            }}
            gap={1}
          >
            {columns?.is_generate_bill?.column_visibility && (
              <CheckboxRF
                name={"chk_is_billed"}
                label={columns?.is_generate_bill?.column_display_name_1}
                disabled={isEdit}
              />
            )}

            {columns?.ddl_sponsor_type?.column_visibility && (
              <FormLabelAT>
                {" "}
                {columns?.ddl_sponsor_type?.column_display_name_1}
              </FormLabelAT>
            )}
            {columns?.ddl_sponsor_type?.column_visibility && (
              <SelectRF
                name="ddl_company_type_id"
                disabled={isEdit}
                isRequired={columns?.ddl_sponsor_type?.column_not_null}
                rules={fieldValidations("SPONSOR_TYPE")}
              >
                {sponserTypeList?.data?.map(
                  (data: { id: number; value: number }) => (
                    <Option key={data.id} value={data.id}>
                      {data.value}
                    </Option>
                  ),
                )}
              </SelectRF>
            )}

            {columns?.atc_sponsor_name?.column_visibility && (
              <FormLabelAT>
                {" "}
                {columns?.atc_sponsor_name?.column_display_name_1}
              </FormLabelAT>
            )}
            {columns?.atc_sponsor_name?.column_visibility && (
              <AutoCompleteRF<ICustomer>
                filterSelectedOptions={true}
                disabled={isEdit}
                name="atc_company_name"
                isRequired={columns?.atc_sponsor_name?.column_not_null}
                rules={fieldValidations("SPONSOR_NAME")}
                optionList={customerList?.data ?? []}
                getOptionLabel={(option: ICustomer) =>
                  `${option.customer_name}`
                }
                isOptionEqualToValue={(option: ICustomer, value: ICustomer) =>
                  option.customer_id === value.customer_id
                }
                renderOption={(
                  propss: Omit<React.HTMLAttributes<HTMLLIElement>, "color">,
                  option: ICustomer,
                ) => {
                  return (
                    <AutocompleteOption
                      {...propss}
                      key={`${option?.customer_id}_${option?.customer_location_id}`}
                    >
                      <ListItemDecorator>
                        <Avatar
                          sx={{
                            bgcolor: deepOrange[500],
                            color: "white",
                            width: 30,
                            height: 30,
                            fontSize: "12px",
                            fontWeight: 400,
                            alignItems: "center",
                          }}
                        >
                          {option?.photo_base64
                            ? null
                            : option?.customer_name?.[0] || "?"}
                        </Avatar>
                      </ListItemDecorator>
                      <ListItemContent
                        sx={{
                          fontSize: "xs",
                          color: "#080807",
                          fontWeight: 500,
                        }}
                      >
                        {option.customer_name}
                        <Typography fontSize={"10px"}>
                          {option.customer_number} |{" "}
                          {option?.customer_location_name}
                        </Typography>
                      </ListItemContent>
                    </AutocompleteOption>
                  );
                }}
                defaultValue={null}
              ></AutoCompleteRF>
            )}
            {columns?.ddl_pay_mode?.column_visibility && (
              <SelectRF
                name="ddl_payment_mode_id"
                disabled={advBookingIds?.advance_booking_id > 0 || isEdit}
                onChange={() => onHandlePayModeClick()}
                isRequired={columns?.ddl_pay_mode?.column_not_null}
                rules={fieldValidations("PAY_MODE")}
                renderValue={(option: any) => {
                  const code = option?.value;
                  const found = paymentModeData?.find(
                    (x: any) => x?.receipt_mode_id === code,
                  );
                  if (!found) return <span>{code ?? ""}</span>;
                  return (
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                      {found.icon}
                      {found.display_name}
                    </Box>
                  );
                }}
                // onChange={()=> onHandlePayModeClick();}
                endDecorator={
                  selectedModeCode != "CH" && (
                    <Button
                      sx={{
                        padding: "0px",
                        minHeight: "unset",
                        height: "18px",
                      }}
                      size="sm"
                      onClick={() => {
                        onHandlePayModeClick();
                      }}
                      startDecorator={<AddIcon fontSize="small" />}
                      title={"Pay Mode"}
                    >
                      {/* {columns?.btn_change_payment_mode?.column_display_name_1} */}
                    </Button>
                  )
                }
              >
                {paymentModeData?.map((option: IPaymentMode, index: number) => (
                  <Option
                    key={option?.receipt_mode_id}
                    value={option?.receipt_mode_id}
                  >
                    <ListItemDecorator>{option?.icon}</ListItemDecorator>
                    {option?.display_name}
                  </Option>
                ))}
              </SelectRF>
            )}

            <UpdateButtonContainer
              handleOnSubheaderButtonClick={handleOnSubheaderButtonClick}
              id={Number(props?.patientIds?.patient_id)}
              P_ButtonSet={{
                isUpdateVisible: Number(advBookingIds?.advance_booking_id) > 0,
                isCancelVisible:
                  Number(advBookingIds?.advance_booking_id) > 0 && !isEdit,

                isEditVisible: Number(advBookingIds?.advance_booking_id) > 0,
                isUpdateLoading: props?.isOpdAdvLoading,
                // isEditLoading: false,
                // isCancelLoading: false,
              }}
              is_Disable={segmentDisable}
              is_Valid={{
                valid: validProperties?.isValid,
                action: validProperties?.isAction,
              }}
              ref={UpdateButtonRef}
            >
              {props?.patientIds?.patient_id > 0 &&
                (Number(advBookingIds?.advance_booking_id) === 0 ||
                  (Number(advBookingIds?.advance_booking_id) > 0 &&
                    isEdit)) && (
                  <Button onClick={() => handleOnNew()}>New</Button>
                )}
              {Number(advBookingIds?.advance_booking_id) === 0 && (
                <Button
                  onClick={() => props?.handleONAdvBookingSaveUpdate()}
                  loading={props?.isOpdAdvLoading}
                >
                  Save
                </Button>
              )}
            </UpdateButtonContainer>
          </Stack>
          // </Grid>
        }
      >
        <Grid container sx={containerSpacing2CSS}>
          <Grid
            xs={12}
            sm={
              advBookingData?.data && advBookingData?.data?.length > 0 ? 8 : 12
            }
            container
            sx={containerSpacing2CSS}
          >
            {columns?.ddl_department?.column_visibility && (
              <Grid xs={12} sm={advBookingData?.data?.length > 0 ? 4 : 1.5}>
                <SelectRF
                  name="ddl_department_id"
                  label={columns?.ddl_department?.column_display_name_1}
                  title={columns?.ddl_department?.column_tool_tip ?? ""}
                  disabled={isEdit}
                  isRequired={columns?.ddl_department?.column_not_null}
                  rules={fieldValidations("DEPARTMENT")}
                >
                  {departmentList.map((d: any) => (
                    <Option key={d.department_id} value={d.department_id}>
                      {d.department_name}
                    </Option>
                  ))}
                </SelectRF>
              </Grid>
            )}
            {columns?.ddl_doctor?.column_visibility && (
              <Grid xs={12} sm={advBookingData?.data?.length > 0 ? 4 : 1.5}>
                <SelectRF
                  name="ddl_doctor_name_id"
                  label={columns?.ddl_doctor?.column_display_name_1}
                  disabled={isEdit}
                  onBlur={() => {
                    refetchCharges();
                  }}
                  isRequired={columns?.ddl_doctor?.column_not_null}
                  rules={fieldValidations("DOCTOR")}
                >
                  {doctorList.map((d) => (
                    <Option key={d.employee_id} value={d.employee_id}>
                      {d.employee_name}
                    </Option>
                  ))}
                </SelectRF>
              </Grid>
            )}
            {columns?.ddl_item?.column_visibility && (
              <Grid xs={12} sm={advBookingData?.data?.length > 0 ? 4 : 2}>
                <SelectRF
                  name="ddl_item_name"
                  label={columns?.ddl_item?.column_display_name_1}
                  title={columns?.ddl_item?.column_tool_tip}
                  isRequired={columns?.ddl_item?.column_not_null}
                  disabled={isEdit}
                  rules={fieldValidations("ITEM")}
                >
                  {filteredBillingItems?.map((x: IBillingItemWithUom) => (
                    <Option key={x?.item_id} value={x?.item_id}>
                      {x?.item_name}
                    </Option>
                  ))}
                </SelectRF>
              </Grid>
            )}
            {columns?.dt_appointment_date?.column_visibility && (
              <Grid xs={12} sm={advBookingData?.data?.length > 0 ? 3 : 2}>
                <DatePickerRF
                  name="dt_appointment_date"
                  label={columns?.dt_appointment_date?.column_display_name_1}
                  title={columns?.dt_appointment_date?.column_tool_tip}
                  isRequired={columns?.dt_appointment_date?.column_not_null}
                  disabled={isEdit}
                  minDate={new Date()}
                  rules={fieldValidations("APPOINTMENT_DATE")}
                ></DatePickerRF>
              </Grid>
            )}
            {columns?.ddl_appointment_type?.column_visibility && (
              <Grid xs={12} sm={advBookingData?.data?.length > 0 ? 3 : 2}>
                <SelectRF
                  name="doctor_visit_id"
                  label={columns?.ddl_appointment_type?.column_display_name_1}
                  title={columns?.ddl_appointment_type?.column_tool_tip}
                  isRequired={columns?.ddl_appointment_type?.column_not_null}
                  rules={fieldValidations("APPOINTMENT_TYPE")}
                  disabled={isEdit}
                >
                  {Object.entries(
                    (slotTimeList ?? []).reduce(
                      (
                        acc: Record<string, IGetDoctorVisitTimeEP[]>,
                        curr: IGetDoctorVisitTimeEP,
                      ) => {
                        const key = curr.visit_type || "Others";

                        if (!acc[key]) {
                          acc[key] = [];
                        }

                        acc[key].push(curr);

                        return acc;
                      },
                      {},
                    ),
                  ).map(([visitType, items]) => (
                    <Box key={visitType}>
                      <Box
                        sx={{
                          backgroundColor: "var(--Main-Header-Background)",
                          padding: "2px 4px",
                        }}
                      >
                        <FormLabelAT
                          sx={{
                            fontWeight: 700,
                            textAlign: "left",
                            color: "white",
                            mt: "1px",
                          }}
                        >
                          {visitType}
                        </FormLabelAT>
                      </Box>

                      {(items as IGetDoctorVisitTimeEP[]).map(
                        (item: IGetDoctorVisitTimeEP) => {
                          const booked = Number(item?.count_booking ?? 0);

                          const limit = Number(item?.booking_limit ?? 0);

                          const availability = Number(
                            item?.availability_percentage ?? 0,
                          );

                          const isFull = availability <= 0;

                          const extraBooked =
                            booked > limit ? booked - limit : 0;

                          const extraBookingLimit = Number(
                            item?.extra_booking_limit ?? 0,
                          );

                          const showExtraBooking =
                            item?.extra_allowed === true && availability < 1;

                          const chipConfig =
                            availability >= 50
                              ? {
                                  label: "AVL",
                                  color: "success" as const,
                                  tooltip: "Slots are available",
                                }
                              : availability >= 1
                                ? {
                                    label: "AVL",
                                    color: "warning" as const,
                                    tooltip: "Limited slots available",
                                  }
                                : {
                                    label: "FULL",
                                    color: "danger" as const,
                                    tooltip: "All slots are booked",
                                  };

                          return (
                            <Option
                              value={`${item?.doctor_visit_id ?? 0}|${item?.appointment_visit_type_id ?? 0}`}
                              key={`${item.doctor_visit_id}-${item.appointment_visit_type_id}`}
                              label={
                                <React.Fragment>
                                  {item?.booking_number_prefix &&
                                    item?.booking_number_prefix !== "" && (
                                      <React.Fragment>
                                        <Chip
                                          size="sm"
                                          variant="solid"
                                          color={"primary"}
                                          slotProps={{
                                            label: {
                                              sx: {
                                                lineHeight: "10px",
                                              },
                                            },
                                          }}
                                          sx={{
                                            "--Chip-paddingInline": "0px",
                                            padding: "2px 4px",
                                            minHeight: "10px",
                                            borderRadius: "xs",
                                            mr: 0.5,
                                          }}
                                        >
                                          {item?.booking_number_prefix}
                                        </Chip>{" "}
                                      </React.Fragment>
                                    )}

                                  {`${item.description ?? ""} (${formatTime(
                                    item.visit_start_time,
                                  )}-${formatTime(item.visit_end_time)})`}
                                </React.Fragment>
                              }
                            >
                              <Stack
                                direction="row"
                                justifyContent="space-between"
                                alignItems="center"
                                width="100%"
                                spacing={1}
                              >
                                <Stack
                                  spacing={0.2}
                                  sx={{
                                    overflow: "hidden",
                                  }}
                                >
                                  <Typography
                                    level="body-sm"
                                    sx={{
                                      fontWeight: 500,
                                      lineHeight: 1.2,
                                      fontSize: "11.5px",
                                    }}
                                  >
                                    {`${item.description ?? ""} (${formatTime(
                                      item.visit_start_time,
                                    )}-${formatTime(item.visit_end_time)})`}
                                  </Typography>

                                  {showExtraBooking && (
                                    <Typography
                                      level="body-xs"
                                      sx={{
                                        color: "danger.500",
                                        fontWeight: 500,
                                      }}
                                    >
                                      {`Extra Booking : ${extraBooked}/${extraBookingLimit}`}
                                    </Typography>
                                  )}
                                </Stack>
                                {((item?.appointment_id ?? 0) > 0 ||
                                  (item?.doctor_visit_id ?? 0) > 0) && (
                                  <Tooltip
                                    title={chipConfig.tooltip}
                                    arrow
                                    variant="soft"
                                  >
                                    <Chip
                                      size="sm"
                                      color={chipConfig.color}
                                      variant="soft"
                                      sx={{
                                        fontWeight: 700,
                                        borderRadius: "10px",
                                        justifyContent: "center",
                                        flexShrink: 0,
                                        display: "flex",
                                      }}
                                    >
                                      {chipConfig.label}
                                    </Chip>
                                  </Tooltip>
                                )}
                              </Stack>
                            </Option>
                          );
                        },
                      )}
                    </Box>
                  ))}
                </SelectRF>
              </Grid>
            )}

            {columns?.ddl_ref_type?.column_visibility && (
              <Grid xs={12} sm={advBookingData?.data?.length > 0 ? 3 : 1.5}>
                <SelectRF
                  name="ddl_ref_type_id"
                  label={columns?.ddl_ref_type?.column_display_name_1}
                  title={columns?.ddl_ref_type?.column_tool_tip}
                  isRequired={columns?.ddl_ref_type?.column_not_null}
                  disabled={isEdit}
                  sx={{ ...inputStartDecorator1CSS }}
                  rules={fieldValidations("REF_TYPE")}
                >
                  {reftypeData?.data?.map(
                    (data: {
                      referred_type: String;
                      referred_type_id: number;
                    }) => (
                      <Option
                        key={data?.referred_type_id}
                        value={data.referred_type_id}
                      >
                        {data.referred_type}
                      </Option>
                    ),
                  )}
                </SelectRF>
              </Grid>
            )}
            {columns?.ddl_ref_by?.column_visibility && (
              <Grid xs={12} sm={advBookingData?.data?.length > 0 ? 3 : 1.5}>
                <SelectRF
                  name="ddl_ref_by_id"
                  label={columns?.ddl_ref_by?.column_display_name_1}
                  title={columns?.ddl_ref_by?.column_tool_tip}
                  isRequired={columns?.ddl_ref_by?.column_not_null}
                  rules={fieldValidations("REF_BY")}
                  disabled={isEdit}
                >
                  {primaryReferredByList?.data?.map(
                    (
                      data: {
                        referred_by_name: string;
                        referred_by_id: number;
                      },
                      index: number,
                    ) => (
                      <Option key={index} value={data.referred_by_id}>
                        {data.referred_by_name}
                      </Option>
                    ),
                  )}
                </SelectRF>
              </Grid>
            )}
            {columns?.txt_remarks?.column_visibility && (
              <Grid sm={12}>
                <TextAreaRF
                  name={"txt_remarks"}
                  label={columns?.txt_remarks?.column_display_name_1}
                  title={columns?.txt_remarks?.column_tool_tip ?? ""}
                  rules={fieldValidations("REMARKS")}
                  disabled={isEdit}
                ></TextAreaRF>
              </Grid>
            )}
          </Grid>
          {advBookingData?.data && advBookingData?.data?.length > 0 && (
            <Grid xs={12} sm={4}>
              <Sheet
                variant="soft"
                color="neutral"
                sx={{
                  height: "120px",
                  overflow: "auto",
                  width: "100%",
                  borderRadius: "sm",
                  backgroundColor: "#e8f9fd45",
                  background: "#f0f9fc",
                  borderColor: "rgb(177 207 237)",
                  borderWidth: ".66px",
                  borderStyle: "solid",
                  pt: "4px",
                }}
              >
                {advBookingData?.data &&
                  advBookingData?.data?.map(
                    (
                      x: {
                        advance_booking_number: string;
                        appointment_date: string;
                        doctor_name: string;
                        department_name: string;
                        advance_booking_id: number;
                        status: string;
                      },
                      index: number,
                    ) => (
                      <ListItemButton
                        onClick={() => {
                          setAdvBookingIds({
                            advance_booking_id: x?.advance_booking_id,

                            advance_booking_number: x.advance_booking_number,
                          });
                        }}
                        sx={{
                          marginLeft: "5px",
                          backgroundColor:
                            advBookingIds?.advance_booking_id ===
                            x?.advance_booking_id
                              ? x?.status === "Cancel"
                                ? "#e05555"
                                : "var(--Highlighter-Hover-Active-Background)"
                              : x?.status === "Cancel"
                                ? "#ff6666"
                                : "transparent",
                          "& .MuiTypography-root, & .MuiListItemDecorator-root":
                            {
                              color:
                                x?.status === "Cancel" ? "white" : "canvastext",
                            },
                          "&:hover": {
                            backgroundColor:
                              x?.status === "Cancel"
                                ? advBookingIds?.advance_booking_id ===
                                  x?.advance_booking_id
                                  ? "#cc4444 !important"
                                  : "#ff7b7b !important"
                                : "#E9EFF3 !important",
                            "&::before": { display: "none !important" },
                          },
                        }}
                      >
                        <ListItemDecorator
                          sx={{ "--ListItemDecorator-size": "20px" }}
                        >
                          <Typography level={"title-sm"}>
                            {index + 1}
                          </Typography>
                        </ListItemDecorator>
                        <ListItemContent>
                          <Typography level="title-sm">
                            {x?.advance_booking_number} |{" "}
                            {new Date(x?.appointment_date).toLocaleDateString(
                              "en-GB",
                            )}{" "}
                            {new Date(x?.appointment_date).toLocaleTimeString(
                              "en-GB",
                              {
                                hour: "2-digit",
                                minute: "2-digit",
                              },
                            )}
                          </Typography>
                          <Typography
                            level="body-sm"
                            noWrap
                            sx={{
                              display: "flex",
                              columnGap: "25px",
                              alignItems: "flex-end",
                            }}
                          >
                            <Typography
                              level="body-sm"
                              sx={{
                                display: "flex",

                                alignItems: "flex-end",
                              }}
                            >
                              {x?.doctor_name} | {x?.department_name}
                            </Typography>
                          </Typography>
                        </ListItemContent>
                      </ListItemButton>
                    ),
                  )}
              </Sheet>
            </Grid>
          )}
        </Grid>
      </LayoutSet1>
      <Modal onClose={handleClose} open={segmentProperties.isModelShow}>
        <ModalOverflow>
          <ModalDialog size="sm" sx={{ ...mobileModelCSS, padding: 0 }}>
            <DialogContent
              sx={{
                overflow: "auto",
                flex: 1,
              }}
            >
              <Box sx={{ width: { md: "60vw", padding: 0, margin: 0 } }}>
                <LayoutSet1
                  title={"Payment Details"}
                  sx={{
                    borderRadius: "16px",
                    margin: 0,
                    boxShadow: "none",
                    borderColor: "divider",
                  }}
                  subtitle={
                    <FormLabelAT>Total Amount : {totalAmount ?? 0}</FormLabelAT>
                  }
                  toolbar={
                    <Stack direction={"row"} sx={{ display: "flex" }}>
                      <IconButton
                        onClick={() => {
                          handleClose();
                        }}
                      >
                        <CloseIcon fontSize="small" />
                      </IconButton>
                    </Stack>
                  }
                >
                  <Grid container sx={containerSpacing2CSS}>
                    <Grid xs={6}>
                      <LayoutSet1 title={"Payment Mode 1"}>
                        <Grid container sx={containerSpacing2CSS}>
                          <Grid xs={6}>
                            <SelectRF name="ddl_payment_mode_id" label="Mode">
                              {" "}
                              {paymentModeData?.map(
                                (option: IPaymentMode, index: number) => (
                                  <Option
                                    key={option?.receipt_mode_id}
                                    value={option?.receipt_mode_id}
                                  >
                                    <ListItemDecorator>
                                      {option?.icon}
                                    </ListItemDecorator>
                                    {option?.display_name}
                                  </Option>
                                ),
                              )}
                            </SelectRF>
                          </Grid>
                          <Grid xs={6}>
                            <InputRF
                              label={"Amount"}
                              name={"txt_pay_amount"}
                            ></InputRF>
                          </Grid>
                        </Grid>
                        {selectedModeCode === "Credit Card" ||
                        selectedModeCode === "Debit Card" ? (
                          <Bms_payment_mode_credit_debit_card_segement
                            ref={debitCreditCardRef}
                            creditData={creditData}
                            // showSaveButton={false}
                            tab_payment_details={
                              segmentColValues?.tab_payment_details
                            }
                          ></Bms_payment_mode_credit_debit_card_segement>
                        ) : selectedModeCode === "Cheque" ? (
                          <Bms_payment_mode_cheque_segement
                            ref={chequeRef}
                            chequeData={chequeData}
                            tab_payment_details={
                              segmentColValues?.tab_payment_details
                            }
                          ></Bms_payment_mode_cheque_segement>
                        ) : selectedModeCode === "UPI" ||
                          selectedModeCode === "Net Banking" ? (
                          <Bms_payment_mode_upi_or_segement
                            ref={upiQrRef}
                            upiData={upiData}
                            selectedModeCode={selectedModeCode}
                            tab_payment_details={
                              segmentColValues?.tab_payment_details
                            }
                          ></Bms_payment_mode_upi_or_segement>
                        ) : selectedModeCode === "Demand Draft" ? (
                          <Bms_payment_mode_demand_draft
                            ref={demandDraftRef}
                            demandDraftData={demandDraftData}
                            tab_payment_details={
                              segmentColValues?.tab_payment_details
                            }
                          ></Bms_payment_mode_demand_draft>
                        ) : (
                          <React.Fragment></React.Fragment>
                        )}
                        {selectedModeCode != "" && (
                          <Bms_payment_mode_narration_segment
                            isReconcile={false}
                            handleOnSave={handleOnPayModeSaveClick}
                            selectedModeCode={selectedModeCode}
                            ref={narrationRef}
                            receiveDetail={priceDetails?.price_amount ?? 0}
                            tab_payment_details={
                              segmentColValues?.tab_payment_details
                            }
                            toggle={""}
                            narationData={narationData}
                          ></Bms_payment_mode_narration_segment>
                        )}
                      </LayoutSet1>
                    </Grid>
                    <Grid xs={6}>
                      <LayoutSet1 title={"Payment Mode 2"}>
                        <Grid container sx={containerSpacing2CSS}>
                          <Grid xs={6}>
                            <SelectRF name="ddl_payment_mode_id_2" label="Mode">
                              {" "}
                              {paymentModeData?.map(
                                (option: IPaymentMode, index: number) => (
                                  <Option
                                    key={option?.receipt_mode_id}
                                    value={option?.receipt_mode_id}
                                  >
                                    <ListItemDecorator>
                                      {option?.icon}
                                    </ListItemDecorator>
                                    {option?.display_name}
                                  </Option>
                                ),
                              )}
                            </SelectRF>
                          </Grid>
                          <Grid xs={6}>
                            <InputRF
                              label={"Amount"}
                              name={"txt_pay_amount_2"}
                            ></InputRF>
                          </Grid>
                        </Grid>
                        {selectedModeCode2 === "Credit Card" ||
                        selectedModeCode2 === "Debit Card" ? (
                          <Bms_payment_mode_credit_debit_card_segement
                            ref={debitCreditCardRef2}
                            creditData={creditData}
                            // showSaveButton={false}
                            tab_payment_details={
                              segmentColValues?.tab_payment_details
                            }
                          ></Bms_payment_mode_credit_debit_card_segement>
                        ) : selectedModeCode2 === "Cheque" ? (
                          <Bms_payment_mode_cheque_segement
                            ref={chequeRef2}
                            chequeData={chequeData}
                            tab_payment_details={
                              segmentColValues?.tab_payment_details
                            }
                          ></Bms_payment_mode_cheque_segement>
                        ) : selectedModeCode2 === "UPI" ||
                          selectedModeCode2 === "Net Banking" ? (
                          <Bms_payment_mode_upi_or_segement
                            ref={upiQrRef2}
                            selectedModeCode={selectedModeCode2}
                            upiData={upiData}
                            tab_payment_details={
                              segmentColValues?.tab_payment_details
                            }
                          ></Bms_payment_mode_upi_or_segement>
                        ) : selectedModeCode2 === "Demand Draft" ? (
                          <Bms_payment_mode_demand_draft
                            ref={demandDraftRef2}
                            demandDraftData={demandDraftData}
                            tab_payment_details={
                              segmentColValues?.tab_payment_details
                            }
                          ></Bms_payment_mode_demand_draft>
                        ) : (
                          <React.Fragment></React.Fragment>
                        )}
                        {selectedModeCode2 != "" && (
                          <Bms_payment_mode_narration_segment
                            isReconcile={false}
                            handleOnSave={handleOnPayModeSaveClick}
                            selectedModeCode={selectedModeCode2}
                            ref={narrationRef2}
                            receiveDetail={priceDetails?.price_amount ?? 0}
                            tab_payment_details={
                              segmentColValues?.tab_payment_details
                            }
                            toggle={""}
                            narationData={narationData}
                          ></Bms_payment_mode_narration_segment>
                        )}
                      </LayoutSet1>
                    </Grid>
                  </Grid>
                </LayoutSet1>
              </Box>
              <DialogActions
                sx={{
                  px: 2.5,
                  py: 1.25,
                  flexShrink: 0,
                  gap: 1,
                  display: "flex",
                  justifyContent: "center",
                }}
              >
                <Button
                  size="sm"
                  color="primary"
                  onClick={() => {
                    (handleOnPayModeSaveClick(), handleOnPayModeSaveClick2());
                  }}
                  // loading={isSaving}
                  startDecorator={<PaymentsIcon sx={{ fontSize: 16 }} />}
                >
                  {"Submit"}
                </Button>

                <Button
                  variant="outlined"
                  color="neutral"
                  size="sm"
                  onClick={() => handleClose()}
                  // disabled={isSaving}
                >
                  {"Cancel"}
                </Button>
              </DialogActions>
            </DialogContent>
          </ModalDialog>
        </ModalOverflow>
      </Modal>
    </FormProvider>
  );
};
export default React.memo(Fds_opd_advance_booking_seg);
Fds_opd_advance_booking_seg.displayName = "Fds_opd_advance_booking_seg";
