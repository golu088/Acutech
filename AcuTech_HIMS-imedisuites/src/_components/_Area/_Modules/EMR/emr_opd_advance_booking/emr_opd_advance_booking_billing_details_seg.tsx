import { IMoneyReceiptFormTabs } from "@acutech_modules/BMS/bms_money_receipts/Ibms_money_receipts_segment";
import { ICustomer } from "@acutech_WEP_GLOBAL/BMS/bms_customersWEB/Ibms_customersWEB";
import { GetEmployeesAgainstEmpTypeEP } from "@acutech_WEP_GLOBAL/EMS/ems_employeesWEB/ems_employees";
import { IEmployees1 } from "@acutech_WEP_GLOBAL/EMS/ems_employeesWEB/Iems_employeesWEB";
import { GetDepartmentsEP } from "@acutech_WEP_GLOBAL/SYM/sym_departmentsWEB/sym_departmentsWEB";
import { GetUserFormRuleEP } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/SYM_FormsRulesWEB";
import { GetReferredByTypeEP } from "@acutech_WEP_MASTER/SYM/sym_referred_byWEB/sym_referred_byWEB";
import { useQuery } from "@tanstack/react-query";
import { format } from "date-fns";
import * as React from "react";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import { v4 as uuidv4 } from "uuid";

import { iconSize_15px } from "@acutech_appearance/iconSize";
import {
  AutocompleteOption,
  Avatar,
  Box,
  Button,
  Chip,
  DialogActions,
  DialogContent,
  Divider,
  Grid,
  IconButton,
  ListItemContent,
  ListItemDecorator,
  Modal,
  ModalDialog,
  ModalOverflow,
  Option,
  Stack,
  Tooltip,
  Typography,
} from "@mui/joy";
import LayoutSet1 from "@acutech_LAYOUTS/LayoutSet1";
import {
  containerSpacing2CSS,
  mobileModelCSS,
} from "@acutech_appearance/customStyle";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import SelectRF from "@acutech_lib/SelectRF";
import { deepOrange } from "@mui/material/colors";
import AutoCompleteRF from "@acutech_lib/AutoCompleteRF";
import { toast } from "react-toastify";
import { IGetDoctorVisitTimeEP } from "@acutech_WEP_GLOBAL/FDS/fds_doctor_visitWEB/Ifds_doctor_visitWEB";
import PaymentIcon from "@mui/icons-material/Payment";
import {
  applyDefault,
  applyDefaultObject,
  toSqlDate,
  toSqlDateTime,
} from "@acutech_utils/appConstants";
import { GetBillingPriceListDetailsEP } from "@acutech_WEP_GLOBAL/BMS/bms_item_price_listWEB/bms_item_price_listWEB";
import { IGetBillingPriceListDetailsEP } from "@acutech_WEP_GLOBAL/BMS/bms_item_price_listWEB/Ibms_item_price_listWEB";
import { GetDoctorVisitTimeEP } from "@acutech_WEP_GLOBAL/FDS/fds_doctor_visitWEB/fds_doctor_visitWEB";
import { GetCustomersEP } from "@acutech_WEP_GLOBAL/BMS/bms_customersWEB/bms_customersWEB";
import { IGetProfileValuesEP } from "@acutech_WEP_GLOBAL/SYM/sym_profilesWEB/Isym_profilesWEB";
import { GetProfileValuesEP } from "@acutech_WEP_GLOBAL/SYM/sym_profilesWEB/sym_profilesWEB";
import { GetReferredByEP } from "@acutech_WEP_GLOBAL/SYM/sym_referred_byWEB/sym_referred_byWEB";
import { GetCommonValueEP } from "@acutech_WEP_GLOBAL/BMS/bms_commonsWEB/bms_commons";
import { GetAllBillingItemsWithUomEP } from "@acutech_WEP_GLOBAL/IMS/ims_itemsWEB/ims_itemsWEB";
import { IBillingItemWithUom } from "@acutech_modules/BMS/bms_billing/Ibms_billing";
import { IDepartment } from "@acutech_WEP_GLOBAL/SYM/sym_departmentsWEB/Isym_departmentsWEB";
import { useBillingItems } from "@acutech_modules/BMS/bms_billing/dexie_hooks/useBillingItems";
import { IBMSCommonValue } from "@acutech_WEP_GLOBAL/BMS/bms_commonsWEB/Ibms_commonsWEB";
import { formatTime } from "@acutech_modules/BMS/bms_billing/bms_billing_item_entry_sgm";

import {
  IChequeDefaultValue,
  ICreditDebitDefaultValue,
  IDemandDraftDefaultValue,
  IUpiDefaultValue,
} from "@acutech_modules/BMS/bms_payment_mode/ibms_payment_mode";
import Bms_payment_mode_narration_segment, {
  INarrationDefaultValue,
} from "@acutech_modules/BMS/bms_payment_mode/bms_payment_mode_narration_segment";
import DateTimePickerRF from "@acutech_lib/DateTimePickerRF";
import InputRF from "@acutech_lib/InputRF";
import Bms_payment_mode_credit_debit_card_segement from "@acutech_modules/BMS/bms_payment_mode/bms_payment_mode_credit_debit_card_segement";
import Bms_payment_mode_cheque_segement from "@acutech_modules/BMS/bms_payment_mode/bms_payment_mode_cheque_segement";
import Bms_payment_mode_upi_or_segement from "@acutech_modules/BMS/bms_payment_mode/bms_payment_mode_upi_or_segement";
import Bms_payment_mode_demand_draft from "@acutech_modules/BMS/bms_payment_mode/bms_payment_mode_demand_draft";
import DatePickerRF from "@acutech_lib/DatePickerRF";
import TextAreaRF from "@acutech_lib/TextAreaRF";
import { IGetPriceListDetailsEP } from "@acutech_WEP_GLOBAL/BMS/bms_price_listsWEB/Ibms_price_listsWEB";
import { GetPriceListEP } from "@acutech_WEP_GLOBAL/BMS/bms_price_listsWEB/bms_price_listsWEB";
import CheckboxRF from "@acutech_lib/CheckboxRF";
import UpdateButtonContainer from "@acutech_CONTAINTER/UpdateButtonContainer";
import { buttonCodes } from "@acutech_LAYOUTS/CommonSubheaderButton1";
import { InsertUpdateAdvanceBookingEP } from "@acutech_WEP_FORMS/EMR/emr_employee_advance_bookingWEB/emr_employee_advance_bookingWEB";
import { IPermissionData } from "@acutech_WEP_GLOBAL/SYM/sym_user_permissionsWEB/Isym_user_permissionsWEB";
import { IOpdAdvBillingDetailsTabDetails } from "./Iemr_opd_advance_booking_sec";

interface IdefaultData {
  chk_is_billed: boolean;
  txt_pay_amount: string;
  txt_pay_amount_2: string;

  ddl_payment_mode_id_2: number;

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
  tab_billing_details?: IOpdAdvBillingDetailsTabDetails;
  patientIds: { patient_id: number; uhid: string };
  segmentPermission?: IPermissionData;
  advBookingDetailsData: any;
  billDetailsCallback: (show: boolean, amount: number) => void;
  isEdit: boolean;
  advBookingIds: {
    advance_booking_number: string;
    advance_booking_id: number;
  };
  handleOnConsultationUpdate: () => Promise<string>;
  conUpdating: boolean;
}
export interface IPaymentMode {
  receipt_mode_id: number;
  receipt_mode_code: string;
  display_name: string;
  name: string;
  icon: React.ReactNode | string;
}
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
];

export type INarrationRef = {
  getData(): INarrationDefaultValue;
  crearAll(): void;
};
const Emr_opd_advance_booking_billing_details_seg = ({
  ref,
  ...props
}: IProps & {
  ref: React.RefObject<unknown>;
}) => {
  const initValues: IdefaultData = {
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
  const { data: departmentList = [] } = useQuery({
    queryKey: ["departments", "APPOINTMENT_DOCTOR"],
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
  const departmentId = watch("ddl_department_id");
  const employeeIdWatch = watch("ddl_doctor_name_id");
  const itemWatch = watch("ddl_item_name");

  const refTypeWatch = watch("ddl_ref_type_id");
  const { data: doctorList = [] } = useQuery<IEmployees1[]>({
    queryKey: ["doctors", departmentId],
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

  const getSelectedDoctor = React.useMemo(() => {
    return doctorList?.find(
      (x: IEmployees1) => x?.employee_id === employeeIdWatch,
    );
  }, [employeeIdWatch, doctorList]);

  const { data: reftypeData } = useQuery({
    queryKey: ["GetReferredByTypeEP"],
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
  const [forceReset, setForceReset] = React.useState<string>(uuidv4());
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

  const { data: sponserTypeList } = useQuery({
    queryKey: ["registration", "CustomerTypeKey"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      return await GetCommonValueEP("CUSTOMER_TYPE", true, 5, 1);
    },
  });
  const locationWatch = watch("atc_company_name");

  const {
    isLoading: isBillingItemsLoading,
    error: error,
    data: billingItemList,
    isFetching: isBillingItemsFetching,
    isError: isBillingItemsError,
  } = useQuery({
    queryKey: [
      "GetAllBillingItemsWithUom",
      "registration_consultation",
      departmentId,
    ],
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
  const {
    isLoading: iscustomerTypeLoading,
    error: customerTypeerror,
    data: customerType,
    isFetching: iscustomerTypeFetching,
    isError: iscustomerTypeError,
    refetch: customerTyperef,
  } = useQuery({
    queryKey: [
      "customer_religion",
      "ORG_DEFAULT_PRIMARY_CUSTOMER_TYPE_CODE",
      "GetProfileValuesEP",
    ],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      const res = await GetProfileValuesEP(
        "ORG_DEFAULT_PRIMARY_CUSTOMER_TYPE_CODE",
        true,
        5,
        1,
      );
      return res?.data;
    },
  });

  const sponserTypeIdWatch = watch("ddl_company_type_id");

  const { data: customerList } = useQuery({
    queryKey: [
      "fds_registration_consultation_details_sgm",
      "CustomerList",
      sponserTypeIdWatch,
    ],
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
  const [billingLineId, setBillingLineId] = React.useState<number>(0);
  const {
    isLoading: isprofileValueLoading,
    error: profileValueerror,
    data: profileValueData,
    isFetching: isprofileValueFetching,
    isError: isprofileValueError,
    refetch: profileValueref,
  } = useQuery<IGetProfileValuesEP[]>({
    queryKey: ["registartion"],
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

  const getPermission = React.useMemo(() => {
    const segmentList =
      (props?.segmentPermission && props?.segmentPermission.segment_list) || [];

    const permission = segmentList.find(
      (segment: { segment_code?: string }) =>
        segment?.segment_code === "tab_consultation_details",
    );
    return {
      add_allowed: permission?.segment_add_allowed ?? false,
      update_allowed: permission?.segment_update_allowed ?? false,
      delete_allowed: permission?.segment_delete_allowed ?? false,
      print_allowed_allowed: permission?.segment_print_allowed ?? false,
      cancel_allowed: permission?.segment_cancel_allowed ?? false,
    };
  }, [props?.segmentPermission]);

  const selectedItem = React.useMemo(() => {
    return billingItemList?.data?.find(
      (x: IBillingItemWithUom) => x?.item_id === Number(itemWatch),
    );
  }, [itemWatch, billingItemList?.data]);

  const filteredBillingItems = React.useMemo(() => {
    if (!getSelectedDoctor || !billingItemList?.data) return [];

    debugger;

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

  const departmentWatch = watch("ddl_department_id");
  const department: IDepartment = departmentList?.find(
    (x: IDepartment) => x.department_id === departmentWatch,
  );
  const useBillingItem = useBillingItems();
  const [suggestions, setSuggestions] = React.useState<IBillingItemWithUom[]>(
    [],
  );
  const itemData = React.useMemo(() => {
    return useBillingItem?.getBillingItems;
  }, [useBillingItem?.getBillingItems]);

  const [inputValue, setInputValue] = React.useState<string>("");

  const vSponserType: IBMSCommonValue =
    sponserTypeList?.data &&
    sponserTypeList?.data.find(
      (x: IBMSCommonValue) => x.id === sponserTypeIdWatch,
    );

  const { data: tpaList } = useQuery({
    queryKey: [
      "tpa_registration",
      "tpaList",
      sponserTypeIdWatch,
      vSponserType?.code,
    ],
    enabled: vSponserType?.code === "TPA",
    refetchOnWindowFocus: false,
    queryFn: async () => {
      const res = await GetCustomersEP(0, 0, "", "TPA", "", "", true, 5, 1);

      const data = res?.data;
      if (
        data &&
        data?.length === 1
        // && Number(billingHeaderId < 1)
      ) {
        const deptObj = data[0];
        // setValue("atc_tpa", deptObj);
      }

      return res;
    },
  });
  const vValues = watch();

  const [validProperties, setValidProperties] = React.useState({
    isAction: "",
    isValid: true,
  });
  const [segmentProperties, setSegmentProperty] = React.useState({
    isModelShow: false,
  });
  const [isEdit, setIsEdit] = React.useState(false);

  const onHandlePayModeClick = () => {
    setSegmentProperty({ ...segmentProperties, isModelShow: true });
  };
  const handleClose = React.useCallback(() => {
    setSegmentProperty({ ...segmentProperties, isModelShow: false });
  }, []);
  const [editable, setEditable] = React.useState(props?.isEdit);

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

  React.useEffect(() => {
    if (props?.patientIds?.patient_id > 0) {
      setIsEdit(true);
    }
  }, [props?.patientIds?.patient_id]);
  React.useEffect(() => {
    if (Number(billingLineId) > 0) {
      setIsEdit(true);
    }
  }, [billingLineId]);
  console.log("advBookingDetailsData", props?.advBookingDetailsData);
  const apiDataBind = React.useCallback(() => {
    const apiData = props?.advBookingDetailsData;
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
    props?.advBookingDetailsData,
    reset,
    customerList?.data,
    primaryReferredByList?.data,
    customerList?.data,
  ]);
  React.useEffect(() => {
    apiDataBind();
  }, [props?.advBookingDetailsData, customerList?.data]);
  React.useEffect(() => {
    if (props?.isEdit) {
      setEditable(props?.isEdit);
    }
  }, [props?.isEdit]);
  React.useEffect(() => {
    if (Number(billingLineId) > 0) {
      setupdateProperties((prev) => ({
        ...prev,
        isDisable: true,
        isEditing: false,
      }));
    }
    // setFocus("dt_admission_date_time")
  }, [Number(billingLineId)]);
  const vValue = getValues();
  const docId = doctorList?.find(
    (x) => x?.employee_id === vValue?.ddl_doctor_name_id,
  );
  const [slotDetailsRaw, setSlotDetailsRaw] = React.useState<{
    message: { description: string };
  }>();
  const doctorVisitIdWatch = watch("doctor_visit_id");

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
  const appointemntDateWatch = watch("dt_appointment_date");
  const companyWatch = watch("atc_company_name");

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

  console.log("priceDetails--", priceDetails);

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
  const [saving, setSaving] = React.useState(false);
  React.useEffect(() => {
    if (Number(billingLineId) < 1) {
      setValue("dt_appointment_date", new Date());
    }
  }, [billingLineId]);
  React.useEffect(() => {
    if (Number(billingLineId ?? 0) < 1) {
      const defCode = profileMap?.["ORG_DEFAULT_PRIMARY_CUSTOMER_TYPE_CODE"];

      applyDefault(
        sponserTypeList?.data,
        defCode,
        "code",
        "id",
        "ddl_company_type_id",
        setValue,
      );
    }
  }, [sponserTypeList?.data, profileMap, forceReset, billingLineId]);

  React.useEffect(() => {
    if (Number(billingLineId) < 1) {
      const defCode = profileMap?.["ORG_DEFAULT_PRIMARY_CUSTOMER_CODE"];

      applyDefaultObject(
        customerList?.data,
        defCode,
        "customer_code",
        "atc_company_name",
        setValue,
      );
    }
  }, [customerList?.data, profileMap, forceReset, billingLineId]);
  React.useEffect(() => {
    if (Number(billingLineId) < 1) {
      const defCode = profileMap?.["ORG_DEFAULT_PRIMARY_REFERED_BY_TYPE_CODE"];

      applyDefault(
        reftypeData?.data,
        defCode,
        "referred_type",
        "referred_type_id",
        "ddl_ref_type_id",
        setValue,
      );
    }
  }, [reftypeData?.data, profileMap, forceReset, billingLineId]);

  React.useEffect(() => {
    if (Number(billingLineId) < 1) {
      const defCode = profileMap?.["ORG_DEFAULT_PRIMARY_REFERED_BY_CODE"];

      applyDefault(
        primaryReferredByList?.data,
        defCode,
        "referred_by_code",
        "referred_by_id",
        "ddl_ref_by_id",
        setValue,
      );
    }
  }, [primaryReferredByList?.data, profileMap, forceReset, billingLineId]);
  const handleOnNew = () => {
    setIsEdit(false);
    reset({ ...initValues });
    setForceReset(uuidv4());
    setBillingLineId(0);
  };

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

  const [printBillLoading, setPrintBillLoading] = React.useState(false);

  const [isTokenPrint, setIsTokenPrint] = React.useState(false);
  console.log("itemData", filteredBillingItems);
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
        };
      })();
      return { params };
    },

    crearAll: async () => {
      reset({ ...initValues });
      setForceReset(uuidv4());
      setEditable(false);
    },
  }));

  const handleOnUpdateClick = async () => {
    let valid = true;
    await handleSubmit(
      (param1: IdefaultData) => {
        valid = true;
      },
      (param: FieldErrors<IdefaultData>) => {
        setShouldFocusError(true);
        valid = false;
        const fieldError = Object.keys(param)[0] as unknown as IdefaultData;
        const eProperty =
          fieldError as unknown as keyof FieldErrors<IdefaultData>;
        toast.error(param[eProperty]?.message);
      },
    )();
    if (valid) {
      let action = await props?.handleOnConsultationUpdate();
      setupdateProperties((prev) => ({
        ...prev,
        isDisable: true,
        isEditing: false,
      }));
      setValidProperties((x) => ({
        ...x,
        isValid: true,
        isAction: action === "success" ? "success" : "",
        // isAction: (action)?.toString() ?? ""
      }));
    } else {
      setValidProperties((x) => ({
        ...x,
        isValid: false,
        isAction: "",
      }));
    }
  };

  React.useEffect(() => {
    if (vValues?.chk_is_billed || priceDetails?.price_amount) {
      props?.billDetailsCallback(
        vValues?.chk_is_billed === true ? true : false,
        priceDetails?.price_amount ?? 0,
      );
    }
  }, [
    vValues?.chk_is_billed,
    priceDetails?.price_amount,
    props?.billDetailsCallback,
  ]);
  const [isUpdating, setUpdating] = React.useState(false);

  const handleOnSubheaderButtonClick = (flag: buttonCodes, value: string) => {
    if (flag === "UPDATE") {
      handleOnUpdateClick();
    } else if (flag === "CANCEL") {
      apiDataBind();
      setEditable(true);
    } else if (flag === "EDIT") {
      setEditable(false);
    }
  };
  const columns = props?.tab_billing_details?.columns;
  return (
    <FormProvider {...formMethods}>
      <LayoutSet1
        title={props?.tab_billing_details?.tab_display_name_1}
        toolbar={
          <Stack
            direction={"row"}
            sx={{
              display: "flex",
            }}
            gap={1}
          >
            {columns?.is_billed?.column_visibility && (
              <CheckboxRF
                name={"chk_is_billed"}
                label={columns?.is_billed?.column_display_name_1}
                disabled={
                  editable &&
                  Number(props?.advBookingIds?.advance_booking_id) > 0
                }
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
                disabled={
                  editable && props?.advBookingIds?.advance_booking_id > 0
                }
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

            {columns?.ddl_sponsor_name?.column_visibility && (
              <FormLabelAT>
                {" "}
                {columns?.ddl_sponsor_name?.column_display_name_1}
              </FormLabelAT>
            )}
            {columns?.ddl_sponsor_type?.column_visibility && (
              <AutoCompleteRF<ICustomer>
                disabled={
                  editable && props?.advBookingIds?.advance_booking_id > 0
                }
                filterSelectedOptions={true}
                name="atc_company_name"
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

            <UpdateButtonContainer
              handleOnSubheaderButtonClick={handleOnSubheaderButtonClick}
              id={props?.advBookingIds?.advance_booking_id}
              P_ButtonSet={{
                isUpdateVisible: getPermission?.update_allowed,
                isEditVisible: getPermission?.add_allowed,
                isCancelVisible: getPermission?.cancel_allowed,
                isUpdateLoading: isUpdating,
              }}
              is_Disable={segmentDisable}
              is_Valid={{
                valid: validProperties?.isValid,
                action: validProperties?.isAction,
              }}
              ref={UpdateButtonRef}
            />
          </Stack>
          // </Grid>
        }
      >
        <Grid container sx={containerSpacing2CSS}>
          <Grid xs={12} container sx={containerSpacing2CSS}>
            {columns?.ddl_department?.column_visibility && (
              <Grid xs={12} md={1.5}>
                <SelectRF
                  name="ddl_department_id"
                  label={columns?.ddl_department?.column_display_name_1}
                  disabled={
                    editable && props?.advBookingIds?.advance_booking_id > 0
                  }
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
              <Grid xs={12} md={1.5}>
                <SelectRF
                  name="ddl_doctor_name_id"
                  label={columns?.ddl_doctor?.column_display_name_1}
                  disabled={
                    editable && props?.advBookingIds?.advance_booking_id > 0
                  }
                >
                  {doctorList.map((d) => (
                    <Option key={d.employee_id} value={d.employee_id}>
                      {d.employee_name}
                    </Option>
                  ))}
                </SelectRF>
              </Grid>
            )}
            {columns?.ddl_item_name?.column_visibility && (
              <Grid xs={12} md={2}>
                <SelectRF
                  name="ddl_item_name"
                  label={columns?.ddl_item_name?.column_display_name_1}
                  title={columns?.ddl_item_name?.column_tool_tip ?? ""}
                  disabled={
                    editable && props?.advBookingIds?.advance_booking_id > 0
                  }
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
              <Grid xs={12} md={2}>
                <DatePickerRF
                  name="dt_appointment_date"
                  label={columns?.dt_appointment_date?.column_display_name_1}
                  disabled={
                    editable && props?.advBookingIds?.advance_booking_id > 0
                  }
                  minDate={new Date()}
                ></DatePickerRF>
              </Grid>
            )}
            {columns?.ddl_appointment_type?.column_visibility && (
              <Grid xs={12} md={2}>
                <SelectRF
                  name="doctor_visit_id"
                  label={columns?.ddl_appointment_type?.column_display_name_1}
                  title={columns?.ddl_appointment_type?.column_tool_tip ?? ""}
                  disabled={
                    editable && props?.advBookingIds?.advance_booking_id > 0
                  }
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
              <Grid xs={12} md={1.5}>
                <SelectRF
                  name="ddl_ref_type_id"
                  label={columns?.ddl_ref_type?.column_display_name_1}
                  disabled={editable}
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
              <Grid xs={12} md={1.5}>
                <SelectRF
                  name="ddl_ref_by_id"
                  label={columns?.ddl_ref_by?.column_display_name_1}
                  disabled={editable}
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
                  disabled={editable}
                ></TextAreaRF>
              </Grid>
            )}
          </Grid>
          {/* {props?.patientIds?.patient_id > 0 &&
            consulList?.data?.length > 0 && (
              <Grid xs={4} sx={{ height: "80px" }}>
                <Sheet
                  variant="soft"
                  color="neutral"
                  sx={{
                    height: "75px",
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
                  {consulList?.data &&
                    consulList?.data?.map(
                      (
                        x: {
                          bill_number: string;
                          billing_date: string;
                          doctor_name: string;
                          department_name: string;
                          billing_line_id: number;
                          status: string;
                        },
                        index: number,
                      ) => (
                        <ListItemButton
                          onClick={() => {
                            setBillingLineId(x?.billing_line_id);
                          }}
                          sx={{
                            marginLeft: "5px",
                            backgroundColor:
                              billingLineId === x?.billing_line_id
                                ? x?.status === "Cancel"
                                  ? "#e05555"
                                  : "var(--Highlighter-Hover-Active-Background)"
                                : x?.status === "Cancel"
                                  ? "#ff6666"
                                  : "transparent",
                            "& .MuiTypography-root, & .MuiListItemDecorator-root":
                              {
                                color:
                                  x?.status === "Cancel"
                                    ? "white"
                                    : "canvastext",
                              },
                            "&:hover": {
                              backgroundColor:
                                x?.status === "Cancel"
                                  ? billingLineId === x?.billing_line_id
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
                              {x?.bill_number} |{" "}
                              {new Date(x?.billing_date).toLocaleDateString(
                                "en-GB",
                              )}{" "}
                              {new Date(x?.billing_date).toLocaleTimeString(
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
            )} */}
        </Grid>
      </LayoutSet1>
    </FormProvider>
  );
};
export default React.memo(Emr_opd_advance_booking_billing_details_seg);
Emr_opd_advance_booking_billing_details_seg.displayName =
  "Emr_opd_advance_booking_billing_details_seg";
