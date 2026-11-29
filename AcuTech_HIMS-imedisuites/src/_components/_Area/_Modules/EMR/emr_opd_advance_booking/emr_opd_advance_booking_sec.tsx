import {
  containerSpacing1CSS,
  headerBoxFluid1CSS,
  headerStackFluid1CSS,
} from "@acutech_appearance/customStyle";
import ActionContainer from "@acutech_CONTAINTER/ActionContainer";
import ButtonContainer, {
  buttonCodes,
} from "@acutech_CONTAINTER/ButtonContainer";
import NavigatorContainer from "@acutech_CONTAINTER/NavigatorContainer";
import {
  AutocompleteOption,
  Box,
  Button,
  Card,
  Grid,
  Option,
  Stack,
  Tooltip,
} from "@mui/joy";
import * as React from "react";
import Emr_opd_advance_booking_billing_details_seg from "./emr_opd_advance_booking_billing_details_seg";
import Emr_opd_advance_booking_patient_entry_seg from "./emr_opd_advance_booking_patient_entry_seg";
import Emr_opd_advance_booking_patient_templete_seg from "./emr_opd_advance_booking_patient_templete_seg";
import Emr_opd_advance_booking_payment_details_seg from "./emr_opd_advance_booking_payment_details_seg";
import SelectRF from "@acutech_lib/SelectRF";
import { FormProvider, useForm } from "react-hook-form";

import DoneIcon from "@mui/icons-material/Done";
import PatientSearchRF, {
  IRegistrationSearchReasult,
} from "@acutech_lib/PatientSearchRF";
import { ApiBaseAddress } from "../../../../../_app_config/acutech_system_config";
import { vGlobalAPIPath } from "@acutech_WEP/Base/baseEndPoints";
import { v4 as uuidv4 } from "uuid";
import Fds_patient_registration_details_segment2 from "@acutech_modules/FDS/fds_templates/fds_patient_registration_details_segment2";
import { IPatientAdmissionBillingDetails } from "@acutech_WEP_GLOBAL/FDS/fds_patient_detailsWEB/Ifds_patient_detailsWEB";
import { IPatientRegDetailsTem1 } from "@acutech_modules/FDS/fds_templates/Ifds_patient_registration_details_segment";
import { IPatientTemplateRes1 } from "@acutech_modules/FDS/fds_templates/fds_patient_admitted_details_segment1";
import LayoutSet1 from "@acutech_LAYOUTS/LayoutSet1";
import {
  GetAdvanceBookingDetailsEP,
  InsertUpdateAdvanceBookingEP,
} from "@acutech_WEP_FORMS/EMR/emr_employee_advance_bookingWEB/emr_employee_advance_bookingWEB";
import { toast } from "react-toastify";
import Emr_opd_advance_booking_navigator_seg from "./emr_opd_advance_booking_navigator_seg";
import { useQuery } from "@tanstack/react-query";
import { format } from "date-fns";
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
import CancelIcon from "@mui/icons-material/Cancel";
import DateTimePickerRF from "@acutech_lib/DateTimePickerRF";
import AutoCompleteRF from "@acutech_lib/AutoCompleteRF";
import { IEmployees1 } from "@acutech_WEP_GLOBAL/EMS/ems_employeesWEB/Iems_employeesWEB";
import {
  vsCheckAutoComplete,
  vsCheckDiscription,
  vsCheckSelect,
} from "@acutech_utils/validationSchema";

import CloseIcon from "@mui/icons-material/Close";
import { GetEmployeesAgainstEmpTypeEP } from "@acutech_WEP_GLOBAL/EMS/ems_employeesWEB/ems_employees";
import { GetQuickCodesEP } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/sym_quick_codesWEB";
import { IQuickCode } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/Isym_quick_codesWEB";
import TextAreaRF from "@acutech_lib/TextAreaRF";
import { iconSize_15px } from "@acutech_appearance/iconSize";
import { IPermissionData } from "@acutech_WEP_GLOBAL/SYM/sym_user_permissionsWEB/Isym_user_permissionsWEB";
import Bms_advance_booking_template_segment from "@acutech_modules/BMS/bms_money_receipts/bms_advance_booking_template_segment";
import { GetUserFormRuleEP } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/SYM_FormsRulesWEB";
import { CustomPageLoadError } from "@acutech_utils/uErrors/CustomPageLoadError";
import { IOpdAdvFormTabs } from "./Iemr_opd_advance_booking_sec";
const regTypes = [
  {
    value: "WITH_REG",
    label: "With UHID",
  },
  {
    value: "WITHOUT_REG",
    label: "Without UHID",
  },
];
type IRegType = "WITH_REG" | "WITHOUT_REG" | "ADV_BOOKING";

interface IDefaultValue {
  ddl_reg_type: IRegType;

  atc_search_result?: IRegistrationSearchReasult;
  cancel_note: string;
  ddl_cancellation_reason_codes: string;
  cancel_date: Date | string;
  atc_approved_by: IEmployees1 | null;
}

const defaultValue: IDefaultValue = {
  ddl_reg_type: "WITH_REG",
  atc_search_result: { search_flag: "registration", patient_details: null },
  cancel_note: "",
  ddl_cancellation_reason_codes: "",
  cancel_date: new Date(),
  atc_approved_by: null,
};
interface IBillRef {
  getData(): any;
  crearAll(): boolean;
}
interface IPaymentRef {
  getData(): any;
  crearAll(): boolean;
}
interface IPatientEntryRef {
  getData(): any;
  crearAll(): boolean;
}
interface INaveRef {
  refresh(): Promise<any>;
}
interface IProps {
  advance_booking_id: number;
  advance_booking_number: string;
  userPermission?: IPermissionData;
}
const Emr_opd_advance_booking_sec = (props: IProps) => {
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

  const [advBookingIds, setAdvBookingIds] = React.useState({
    advance_booking_number: "",
    advance_booking_id: 0,
  });

  const billRef = React.useRef<IBillRef>(null);
  const patientEntryRef = React.useRef<IPatientEntryRef>(null);
  const paymentRef = React.useRef<IPaymentRef>(null);
  const navRef = React.useRef<INaveRef>(null);
  const [patientIds, setPatientIds] = React.useState({
    patient_id: 0,
    uhid: "",
  });

  const searchResultWatch = watch().atc_search_result;
  const getSearchPatient = React.useMemo(
    () => searchResultWatch?.patient_details,
    [searchResultWatch?.patient_details],
  );
  const watchRegType = watch();
  const [patientDetail, setPatientsDetail] = React.useState<
    (IPatientAdmissionBillingDetails & IPatientRegDetailsTem1) | null
  >();
  const handleGetpatientDetail = React.useCallback(
    async (
      vPatientData:
        | IPatientAdmissionBillingDetails
        | IPatientRegDetailsTem1
        | IPatientTemplateRes1,
    ) => {
      setPatientsDetail(
        vPatientData as IPatientAdmissionBillingDetails &
        IPatientRegDetailsTem1,
      );
    },
    [],
  );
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
  React.useEffect(() => {
    if (props?.advance_booking_id) {
      setAdvBookingIds({
        advance_booking_number: props?.advance_booking_number ?? "",
        advance_booking_id: props?.advance_booking_id ?? 0,
      });
    }
  }, [props?.advance_booking_id, props?.advance_booking_number]);

  React.useEffect(() => {
    if (advBookingDetailsData?.data?.patient_id) {
      setPatientIds({
        patient_id: advBookingDetailsData?.data?.patient_id ?? 0,
        uhid: advBookingDetailsData?.data?.uhid ?? "",
      });
    }

    // if (getSearchPatient?.patient_id && getSearchPatient?.ssn) {
    //   setPatientIds({
    //     patient_id: getSearchPatient?.patient_id ?? 0,
    //     uhid: getSearchPatient?.ssn ?? "",
    //   });
    // }
  }, [
    getSearchPatient?.patient_id,
    getSearchPatient?.ssn,
    advBookingDetailsData?.data,
    advBookingDetailsData?.data?.patient_id,
    advBookingDetailsData?.data?.uhid,
  ]);
  const [isOpen, setIsOpen] = React.useState(false);

  const { data: reasonList } = useQuery({
    queryKey: ["HCS_ADMISSION_CANCELATION_REASON"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      const res = await GetQuickCodesEP(
        "HCS_ADMISSION_CANCELATION_REASON",
        true,
        5,
        1,
      );
      return res?.data;
    },
  });

  const { data: employeeList } = useQuery({
    queryKey: ["employeeList", "emr_opd_advance_content"],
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
        1,
      );
    },
  });
  const [referenceElement, setReferenceElement] =
    React.useState<HTMLButtonElement | null>(null);
  const arrowRef = React.useRef(null);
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
  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setIsOpen((prev) => !prev);
    setReferenceElement(event.currentTarget);
  };

  const handleClose = () => {
    setIsOpen(false);
  };
  React.useEffect(() => {
    if (
      advBookingDetailsData?.data &&
      Number(advBookingDetailsData?.data?.patient_id) > 0
    ) {
      setValue("ddl_reg_type", "WITH_REG");
    } else if (
      advBookingDetailsData?.data &&
      Number(advBookingDetailsData?.data?.patient_id) === 0
    ) {
      setValue("ddl_reg_type", "WITHOUT_REG");
    }
  }, [advBookingDetailsData?.data?.patient_id, advBookingDetailsData?.data]);

  const [showDetails, setShowDetails] = React.useState({
    isShow: false,
    totalAmout: 0,
  });
  const [isEdit, setIsEdit] = React.useState(false);

  const {
    isLoading: isFormLoading,
    error: formError,
    data: formData,
    isFetching: isFormFetching,
    isError: isFormError,
    isRefetching: isFormRefetching,
    refetch,
  } = useQuery({
    queryKey: ["OPDadvanceDataQuery"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      let res = await GetUserFormRuleEP("emr_opd_advance_booking");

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
      "RegistrationFormDataQuery",
      "emr_opd_advance_booking_sec",
      null,
      "System error message",
      "Custom",
      "Oh no! Something went wrong.",
    );
  }

  const segmentColValues: IOpdAdvFormTabs | undefined = React.useMemo(() => {
    const segmentValues: IOpdAdvFormTabs = {};

    if (!isFormError && formData) {
      for (const [key, value] of Object.entries(formData)) {
        if (Array.isArray(value)) {
          for (const f_tabs of value) {
            segmentValues[
              f_tabs.tab_internal_control_id as unknown as "tab_opd_advance_booking"
            ] = f_tabs;

            for (const c_tabs of Object.entries(f_tabs)) {
              var ccl = new Map();
              if (Array.isArray(c_tabs[1])) {
                for (const f_ccl of c_tabs[1]) {
                  ccl.set(f_ccl.column_internal_control_id, f_ccl);
                }
                if (segmentValues) {
                  segmentValues[
                    f_tabs?.tab_internal_control_id as unknown as "tab_opd_advance_booking"
                  ]!.columns = Object.fromEntries(ccl);
                }
              }
            }
          }
        }
      }

      return {
        ...(segmentValues as IOpdAdvFormTabs),
        column_form_rule_id: formData?.column_form_rule_id as Number,
        form_name: formData?.form_name as string,
        display_name: formData?.display_name as string,
      } as IOpdAdvFormTabs;
    }
  }, [formData]);

  const billDetailsCallback = React.useCallback(
    (show: boolean, amount: number) => {
      setShowDetails({
        isShow: show,
        totalAmout: amount || 0,
      });
    },
    [],
  );
  React.useEffect(() => {
    if (advBookingIds?.advance_booking_id > 0) {
      setIsEdit(true);
    }
  }, [advBookingIds?.advance_booking_id]);
  React.useEffect(() => {
    if (getSearchPatient) {
      setPatientIds({
        patient_id: getSearchPatient?.patient_id ?? 0,
        uhid: getSearchPatient?.ssn ?? "",
      });
    }
  }, [getSearchPatient]);
  // const onHandleSubmitClick = React.useCallback(async () => {
  //   await handleSubmit(
  //     (param: IDefault) => {
  //       handleOnCancel(param);
  //     },
  //     (param: FieldErrors<IDefault>) => {
  //       const fieldError = Object.keys(
  //         param,
  //       )[0] as unknown as keyof FieldErrors<IDefault>;
  //       toast.error(param[fieldError]?.message as string);
  //     },
  //   )();
  // }, [handleOnCancel]);

  const getPermission = React.useMemo(() => {
    return {
      add_allowed: props?.userPermission?.add_allowed ?? false,
      update_allowed: props?.userPermission?.update_allowed ?? false,
      delete_allowed: props?.userPermission?.delete_allowed ?? false,
      print_allowed_allowed: props?.userPermission?.print_allowed ?? false,
    };
  }, [props?.userPermission]);
  console.log("patient_id--", patientIds);

  const refetchNavigator = async () => {
    await navRef?.current?.refresh();
  };
  const [saving, setSaving] = React.useState(false);
  const [conUpdating, setConUpdaing] = React.useState(false);
  const [patUpdating, setPatUpdating] = React.useState(false);
  const [newLoading, setNewLoading] = React.useState(false);
  const handleONSave = async () => {
    setSaving(true);
    const jData = await billRef?.current?.getData();
    const payData = await paymentRef?.current?.getData();
    const entryPatientData = await patientEntryRef?.current?.getData();
    const jsonData = jData?.params;
    const refId = uuidv4();
    console.log("jsonData", entryPatientData);
    const payment1 = payData?.payment1jsons;
    const payment2 = payData?.payment2jsons;

    const json = {
      is_billed: jsonData?.chk_is_billed, //
      item_name: jsonData?.item_name ?? "",
      reference_id: refId,
      cancelled_at: null, //
      advance_booking_id: advBookingIds?.advance_booking_id ?? null,
      booking_date: format(new Date(), "yyyy-MM-dd HH:mm:ss"),
      appointment_date: jsonData?.appointment_date ?? "",
      appointment_visit_type_id: jsonData?.appointment_visit_type_id ?? "",
      patient_id: patientDetail?.patient_id,
      customer_id: jsonData?.atc_company_name?.customer_id,
      customer_location_id: jsonData?.atc_company_name?.customer_location_id,
      price_list_id: jsonData?.price_list_id ?? 0,
      item_price_list_id: jsonData?.item_price_list_id ?? 0,
      item_id: jsonData?.item_id ?? 0,
      uom_id: jsonData?.uom_id ?? 0,
      doctor_full_fee_flag: jsonData?.doctor_full_fee_flag ?? "",
      visitor_name: null,
      meeting_purpose: null,
      system_reference_number: null,
      organization: null,
      remarks: jsonData?.txt_remarks ?? "",
      //patient_visit_type: "Normal",
      ddl_ref_by_id: jsonData?.ddl_ref_by_id ?? 0,
      visit_against: "Patient",
      department_id: jsonData?.ddl_department_id,
      unit_price: jsonData?.item_amount ?? 0,
      employee_id: jsonData?.ddl_doctor_name_id,
      room_display_group_id: null,
      district_id: patientDetail?.district_id,
      request_id: null,
      appointment_id: jsonData?.appointment_id,
    };
    const patientData = {
      main_reference_id: refId,
      patient_id: getSearchPatient?.patient_id,
      Salutation: getSearchPatient?.salutation,
      First_name: patientDetail?.First_name,
      Last_name: patientDetail?.last_name,
      Middle_name: patientDetail?.Middle_name,
      date_of_birth: patientDetail?.date_of_birth,
      gender: patientDetail?.gender,
      contact_number: patientDetail?.cell_phone,
      address_line: patientDetail?.address1,
      city: patientDetail?.city,
      district: patientDetail?.district_id,
      state_id: patientDetail?.state_id,
      country_id: patientDetail?.country_id,
      zip_code: patientDetail?.txt_zip,
      district_id: patientDetail?.district_id,
      spouse_name: patientDetail?.spouse_name,
      father_name: patientDetail?.father_name,
      salutation_id: patientDetail?.salutation_id,
      father_salutation_id: patientDetail?.father_salutation_id,
      spouse_salutation_id: patientDetail?.spouse_salutation_id,
      txt_contact_number: {
        type: patientDetail?.cell_phone_dialing_code,
        value: patientDetail?.cell_phone,
        dialingCode: patientDetail?.cell_phone_dialing_code,
      },
    };
    const payment2Json = {
      reference_id: uuidv4(),
      main_reference_id: refId,
      txt_price_amount_2: payment2?.txt_price_amount_2
        ? Number(payment2?.txt_price_amount_2)
        : null,
      receipt_mode_id_2: payment2?.receipt_mode_id_2 ?? 0,
      receipt_mode_2: payment2?.receipt_mode_2 ?? "",
      txt_demand_draft_number_2: payment2?.txt_demand_draft_number_2 ?? "",
      swt_narration_2: payment2?.swt_narration_2 ?? false,
      txt_bank_name_2: payment2?.txt_bank_name_2 ?? "",
      txt_branch_name_2: payment2?.txt_branch_name_2 ?? "",
      ddl_deposite_to_id_2: payment2?.ddl_deposite_to_id_2 ?? 0,
      txt_narration_2: payment2?.txt_narration_2 ?? "",
      txt_transaction_number_2: payment2?.txt_transaction_number_2 ?? "",
      txt_card_number_2: payment2?.txt_card_number_2 ?? "",
      dt_expiry_date_2: payment2?.dt_expiry_date_2 ?? "",
      txt_cheque_number_2: payment2?.txt_cheque_number_2 ?? "",
      dt_cheque_date_2: payment2?.dt_cheque_date_2 ?? "",
      txt_upi_id_2: payment2?.txt_upi_id_2 ?? "",
    };
    const payment1Json = {
      reference_id: uuidv4(),
      main_reference_id: refId,
      txt_price_amount_1: payment1?.txt_price_amount_1 ?? null,
      receipt_mode_id_1: payment1?.receipt_mode_id_1 ?? null,
      receipt_mode_1: payment1?.receipt_mode_1 ?? "",
      txt_demand_draft_number_1: payment1?.txt_demand_draft_number_1 ?? "",
      swt_narration_1: payment1?.swt_narration_1 ?? false,
      txt_bank_name_1: payment1?.txt_bank_name_1 ?? "",
      txt_branch_name_1: payment1?.txt_branch_name_1 ?? "",
      ddl_deposite_to_id_1: payment1?.ddl_deposite_to_id_1 ?? 0,
      txt_narration_1: payment1?.txt_narration_1 ?? "",
      txt_transaction_number_1: payment1?.txt_transaction_number_1 ?? "",
      txt_card_number_1: payment1?.txt_card_number_1 ?? "",
      dt_expiry_date_1: payment1?.dt_expiry_date_1 ?? "",
      txt_cheque_number_1: payment1?.txt_cheque_number_1 ?? "",
      dt_cheque_date_1: payment1?.dt_cheque_date_1 ?? "",
      txt_upi_id_1: payment1?.txt_upi_id_1 ?? "",
    };
    const vData = entryPatientData?.params;
    const entryPatientDataJson = {
      main_reference_id: refId,
      patient_id: null,
      Salutation: vData?.ddl_saluation_id,
      First_name: vData?.txt_first_name,
      Last_name: vData?.txt_last_name,
      Middle_name: vData?.txt_middle_name,
      date_of_birth: vData?.dt_date_of_birth
        ? format(new Date(vData?.dt_date_of_birth), "yyyy-MM-dd HH:mm:ss")
        : "",
      gender: vData?.ddl_gender_code,
      contact_number: vData?.lib_mobile_no?.value ?? "",
      address_line: vData?.txt_address1,
      city: vData?.ddl_city_id?.city_name ?? "",
      district: vData?.ddl_district_id,
      state_id: vData?.ddl_state_id,
      country_id: vData?.ddl_country_id,
      zip_code: vData?.txt_zip_code,
      district_id: vData?.ddl_district_id,
      spouse_name: vData?.txt_spouse_name,
      father_name: vData?.txt_father_name,
      salutation_id: vData?.ddl_saluation_id,
      father_salutation_id: vData?.ddl_father_salutation_id,
      spouse_salutation_id: vData?.ddl_spouse_salutation_id,
      email: vData?.txt_patient_email,
      txt_contact_number: {
        type: vData?.lib_mobile_no?.dialingCode,
        value: vData?.lib_mobile_no?.value,
        dialingCode: vData?.lib_mobile_no?.dialingCode,
      },
    };
    let request = {
      flag_for: "",
      json: JSON.stringify([json]),
      json_payment_1: JSON.stringify([payment1Json]),
      json_payment_2: JSON.stringify([payment2Json]),
      json_patient_details:
        watchRegType?.ddl_reg_type === "WITH_REG"
          ? JSON.stringify([patientData])
          : JSON.stringify([entryPatientDataJson]),
      web_page_url: window.location.pathname.substring(1),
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
      await InsertUpdateAdvanceBookingEP(request).then(async (res) => {
        if (res.action == "success") {
          let action = res.action;
          const data = res?.data?.[0];

          setAdvBookingIds({
            advance_booking_number: data?.advance_booking_number,
            advance_booking_id: data?.advance_booking_id,
          });
          refetchNavigator();
          if (res?.data?.[0]?.advance_booking_id > 0) {
            const newUrl = `emr_opd_advance_booking?advance_booking_id=${res?.data?.[0]?.advance_booking_id}&advance_booking_number=${res?.data?.[0]?.advance_booking_number}`;
            window.history.replaceState(null, "", newUrl);
          }
          setSaving(false);
          toast[action as "success"](res?.title);
        } else if (res.action == "error") {
          setSaving(false);
          toast[res.action as "error"](res?.title);
        }
      });
    } catch (error) {
      setSaving(false);
      toast.error("something went wrong");
    } finally {
      setSaving(false);
    }
  };
  const [cencelLoading, setCencelLoading] = React.useState(false);
  const handleOnCancel = async () => {
    setCencelLoading(true);
    const jData = await billRef?.current?.getData();
    const entryPatientData = await patientEntryRef?.current?.getData();
    const jsonData = jData?.params;
    const refId = uuidv4();
    const vValues = getValues();
    const json = {
      cancel_remarks: vValues?.cancel_note,
      is_billed: false, //
      item_name: jsonData?.item_name ?? "",
      reference_id: refId,
      cancelled_at: null, //
      advance_booking_id: advBookingIds?.advance_booking_id ?? null,
      booking_date: format(new Date(), "yyyy-MM-dd HH:mm:ss"),
      appointment_date: jsonData?.appointment_date ?? "",
      appointment_visit_type_id: jsonData?.appointment_visit_type_id ?? "",
      patient_id: patientDetail?.patient_id,
      customer_id: jsonData?.atc_company_name?.customer_id,
      customer_location_id: jsonData?.atc_company_name?.customer_location_id,
      price_list_id: jsonData?.price_list_id ?? 0,
      item_price_list_id: jsonData?.item_price_list_id ?? 0,
      item_id: jsonData?.item_id ?? 0,
      uom_id: jsonData?.uom_id ?? 0,
      doctor_full_fee_flag: jsonData?.doctor_full_fee_flag ?? "",
      visitor_name: null,
      meeting_purpose: null,
      system_reference_number: null,
      organization: null,
      remarks: jsonData?.txt_remarks ?? "",
      ddl_ref_by_id: jsonData?.ddl_ref_by_id ?? 0,
      visit_against: "Patient",
      department_id: jsonData?.ddl_department_id,
      unit_price: jsonData?.item_amount ?? 0,
      employee_id: jsonData?.ddl_doctor_name_id,
      room_display_group_id: null,
      district_id: patientDetail?.district_id,
      request_id: null,
      appointment_id: jsonData?.appointment_id,
    };
    const patientData = {
      main_reference_id: refId,
      patient_id: getSearchPatient?.patient_id,
      Salutation: getSearchPatient?.salutation,
      First_name: patientDetail?.First_name,
      Last_name: patientDetail?.last_name,
      Middle_name: patientDetail?.Middle_name,
      date_of_birth: patientDetail?.date_of_birth,
      gender: patientDetail?.gender,
      contact_number: patientDetail?.cell_phone,
      address_line: patientDetail?.address1,
      city: patientDetail?.city,
      district: patientDetail?.district_id,
      state_id: patientDetail?.state_id,
      country_id: patientDetail?.country_id,
      zip_code: patientDetail?.txt_zip,
      district_id: patientDetail?.district_id,
      spouse_name: patientDetail?.spouse_name,
      father_name: patientDetail?.father_name,
      salutation_id: patientDetail?.salutation_id,
      father_salutation_id: patientDetail?.father_salutation_id,
      spouse_salutation_id: patientDetail?.spouse_salutation_id,
      txt_contact_number: {
        type: patientDetail?.cell_phone_dialing_code,
        value: patientDetail?.cell_phone,
        dialingCode: patientDetail?.cell_phone_dialing_code,
      },
    };

    const vData = entryPatientData?.params;
    const entryPatientDataJson = {
      main_reference_id: refId,
      patient_id: null,
      Salutation: vData?.ddl_saluation_id,
      First_name: vData?.txt_first_name,
      Last_name: vData?.txt_last_name,
      Middle_name: vData?.txt_middle_name,
      date_of_birth: vData?.dt_date_of_birth
        ? format(new Date(vData?.dt_date_of_birth), "yyyy-MM-dd HH:mm:ss")
        : "",
      gender: vData?.ddl_gender_code,
      contact_number: vData?.lib_mobile_no?.value ?? "",
      address_line: vData?.txt_address1,
      city: vData?.ddl_city_id?.city_name ?? "",
      district: vData?.ddl_district_id,
      state_id: vData?.ddl_state_id,
      country_id: vData?.ddl_country_id,
      zip_code: vData?.txt_zip_code,
      district_id: vData?.ddl_district_id,
      spouse_name: vData?.txt_spouse_name,
      father_name: vData?.txt_father_name,
      salutation_id: vData?.ddl_saluation_id,
      father_salutation_id: vData?.ddl_father_salutation_id,
      spouse_salutation_id: vData?.ddl_spouse_salutation_id,
      email: vData?.txt_patient_email,
      txt_contact_number: {
        type: vData?.lib_mobile_no?.dialingCode,
        value: vData?.lib_mobile_no?.value,
        dialingCode: vData?.lib_mobile_no?.dialingCode,
      },
    };
    let request = {
      flag_for: "CANCEL",
      json: JSON.stringify([json]),
      json_payment_1: JSON.stringify([]),
      json_payment_2: JSON.stringify([]),
      json_patient_details:
        watchRegType?.ddl_reg_type === "WITH_REG"
          ? JSON.stringify([patientData])
          : JSON.stringify([entryPatientDataJson]),
      web_page_url: window.location.pathname.substring(1),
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
      await InsertUpdateAdvanceBookingEP(request).then(async (res) => {
        if (res.action == "success") {
          let action = res.action;
          const data = res?.data?.[0];
          setCencelLoading(false);
          setAdvBookingIds({
            advance_booking_number: data?.advance_booking_number,
            advance_booking_id: data?.advance_booking_id,
          });
          refetchNavigator();

          toast[action as "success"](res?.title);
        } else if (res.action == "error") {
          setCencelLoading(false);
          toast[res.action as "error"](res?.title);
        }
      });
    } catch (error) {
      setCencelLoading(false);
      toast.error("something went wrong");
    } finally {
      setCencelLoading(false);
      handleClose();
      setValue("cancel_note", "");
    }
  };
  const handleOnConsultationUpdate = async () => {
    let action = "";
    setConUpdaing(true);
    const jData = await billRef?.current?.getData();
    const payData = await paymentRef?.current?.getData();
    const entryPatientData = await patientEntryRef?.current?.getData();
    const jsonData = jData?.params;
    const refId = uuidv4();
    console.log("jsonData", entryPatientData);
    const payment1 = payData?.payment1jsons;
    const payment2 = payData?.payment2jsons;

    const json = {
      is_billed: false, //
      item_name: jsonData?.item_name ?? "",
      reference_id: refId,
      cancelled_at: null, //
      advance_booking_id: advBookingIds?.advance_booking_id ?? null,
      booking_date: format(new Date(), "yyyy-MM-dd HH:mm:ss"),
      appointment_date: jsonData?.appointment_date ?? "",
      appointment_visit_type_id: jsonData?.appointment_visit_type_id ?? "",
      patient_id: patientDetail?.patient_id,
      customer_id: jsonData?.atc_company_name?.customer_id,
      customer_location_id: jsonData?.atc_company_name?.customer_location_id,
      price_list_id: jsonData?.price_list_id ?? 0,
      item_price_list_id: jsonData?.item_price_list_id ?? 0,
      item_id: jsonData?.item_id ?? 0,
      uom_id: jsonData?.uom_id ?? 0,
      doctor_full_fee_flag: jsonData?.doctor_full_fee_flag ?? "",
      visitor_name: null,
      meeting_purpose: null,
      system_reference_number: null,
      organization: null,
      remarks: jsonData?.txt_remarks ?? "",
      ddl_ref_by_id: jsonData?.ddl_ref_by_id ?? 0,
      visit_against: "Patient",
      department_id: jsonData?.ddl_department_id,
      unit_price: jsonData?.item_amount ?? 0,
      employee_id: jsonData?.ddl_doctor_name_id,
      room_display_group_id: null,
      district_id: patientDetail?.district_id,
      request_id: null,
      appointment_id: jsonData?.appointment_id,
    };
    const patientData = {
      main_reference_id: refId,
      patient_id: getSearchPatient?.patient_id,
      Salutation: getSearchPatient?.salutation,
      First_name: patientDetail?.First_name,
      Last_name: patientDetail?.last_name,
      Middle_name: patientDetail?.Middle_name,
      date_of_birth: patientDetail?.date_of_birth,
      gender: patientDetail?.gender,
      contact_number: patientDetail?.cell_phone,
      address_line: patientDetail?.address1,
      city: patientDetail?.city,
      district: patientDetail?.district_id,
      state_id: patientDetail?.state_id,
      country_id: patientDetail?.country_id,
      zip_code: patientDetail?.txt_zip,
      district_id: patientDetail?.district_id,
      spouse_name: patientDetail?.spouse_name,
      father_name: patientDetail?.father_name,
      salutation_id: patientDetail?.salutation_id,
      father_salutation_id: patientDetail?.father_salutation_id,
      spouse_salutation_id: patientDetail?.spouse_salutation_id,
      txt_contact_number: {
        type: patientDetail?.cell_phone_dialing_code,
        value: patientDetail?.cell_phone,
        dialingCode: patientDetail?.cell_phone_dialing_code,
      },
    };

    const vData = entryPatientData?.params;
    const entryPatientDataJson = {
      main_reference_id: refId,
      patient_id: null,
      Salutation: vData?.ddl_saluation_id,
      First_name: vData?.txt_first_name,
      Last_name: vData?.txt_last_name,
      Middle_name: vData?.txt_middle_name,
      date_of_birth: vData?.dt_date_of_birth
        ? format(new Date(vData?.dt_date_of_birth), "yyyy-MM-dd HH:mm:ss")
        : "",
      gender: vData?.ddl_gender_code,
      contact_number: vData?.lib_mobile_no?.value ?? "",
      address_line: vData?.txt_address1,
      city: vData?.ddl_city_id?.city_name ?? "",
      district: vData?.ddl_district_id,
      state_id: vData?.ddl_state_id,
      country_id: vData?.ddl_country_id,
      zip_code: vData?.txt_zip_code,
      district_id: vData?.ddl_district_id,
      spouse_name: vData?.txt_spouse_name,
      father_name: vData?.txt_father_name,
      salutation_id: vData?.ddl_saluation_id,
      father_salutation_id: vData?.ddl_father_salutation_id,
      spouse_salutation_id: vData?.ddl_spouse_salutation_id,
      email: vData?.txt_patient_email,
      txt_contact_number: {
        type: vData?.lib_mobile_no?.dialingCode,
        value: vData?.lib_mobile_no?.value,
        dialingCode: vData?.lib_mobile_no?.dialingCode,
      },
    };
    let request = {
      flag_for: "",
      json: JSON.stringify([json]),
      json_payment_1: JSON.stringify([]),
      json_payment_2: JSON.stringify([]),
      json_patient_details:
        watchRegType?.ddl_reg_type === "WITH_REG"
          ? JSON.stringify([patientData])
          : JSON.stringify([entryPatientDataJson]),
      web_page_url: window.location.pathname.substring(1),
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
      await InsertUpdateAdvanceBookingEP(request).then(async (res) => {
        if (res.action == "success") {
          let action = res.action;
          const data = res?.data?.[0];
          action = "success";
          setAdvBookingIds({
            advance_booking_number: data?.advance_booking_number,
            advance_booking_id: data?.advance_booking_id,
          });
          refetchNavigator();
          if (res?.data?.[0]?.advance_booking_id > 0) {
            const newUrl = `emr_opd_advance_booking?advance_booking_id=${res?.data?.[0]?.advance_booking_id}&advance_booking_number=${res?.data?.[0]?.advance_booking_number}`;
            window.history.replaceState(null, "", newUrl);
          }
          setConUpdaing(false);
          toast[action as "success"](res?.title);
        } else if (res.action == "error") {
          action = "";
          setConUpdaing(false);
          toast[res.action as "error"](res?.title);
        }
      });
    } catch (error) {
      setConUpdaing(false);
      toast.error("something went wrong");
    } finally {
      return action;
      setConUpdaing(false);
    }
  };
  const handleOnPatientUpdate = async () => {
    setPatUpdating(true);
    let action = "";
    const jData = await billRef?.current?.getData();
    const payData = await paymentRef?.current?.getData();
    const entryPatientData = await patientEntryRef?.current?.getData();
    const jsonData = jData?.params;
    const refId = uuidv4();
    console.log("jsonData", entryPatientData);
    const payment1 = payData?.payment1jsons;
    const payment2 = payData?.payment2jsons;

    const json = {
      is_billed: false, //
      item_name: jsonData?.item_name ?? "",
      reference_id: refId,
      cancelled_at: null, //
      advance_booking_id: advBookingIds?.advance_booking_id ?? null,
      booking_date: format(new Date(), "yyyy-MM-dd HH:mm:ss"),
      appointment_date: jsonData?.appointment_date ?? "",
      appointment_visit_type_id: jsonData?.appointment_visit_type_id ?? "",
      patient_id: patientDetail?.patient_id,
      customer_id: jsonData?.atc_company_name?.customer_id,
      customer_location_id: jsonData?.atc_company_name?.customer_location_id,
      price_list_id: jsonData?.price_list_id ?? 0,
      item_price_list_id: jsonData?.item_price_list_id ?? 0,
      item_id: jsonData?.item_id ?? 0,
      uom_id: jsonData?.uom_id ?? 0,
      doctor_full_fee_flag: jsonData?.doctor_full_fee_flag ?? "",
      visitor_name: null,
      meeting_purpose: null,
      system_reference_number: null,
      organization: null,
      remarks: jsonData?.txt_remarks ?? "",
      ddl_ref_by_id: jsonData?.ddl_ref_by_id ?? 0,
      visit_against: "Patient",
      department_id: jsonData?.ddl_department_id,
      unit_price: jsonData?.item_amount ?? 0,
      employee_id: jsonData?.ddl_doctor_name_id,
      room_display_group_id: null,
      district_id: patientDetail?.district_id,
      request_id: null,
      appointment_id: jsonData?.appointment_id,
    };
    const patientData = {
      main_reference_id: refId,
      patient_id: getSearchPatient?.patient_id,
      Salutation: getSearchPatient?.salutation,
      First_name: patientDetail?.First_name,
      Last_name: patientDetail?.last_name,
      Middle_name: patientDetail?.Middle_name,
      date_of_birth: patientDetail?.date_of_birth,
      gender: patientDetail?.gender,
      contact_number: patientDetail?.cell_phone,
      address_line: patientDetail?.address1,
      city: patientDetail?.city,
      district: patientDetail?.district_id,
      state_id: patientDetail?.state_id,
      country_id: patientDetail?.country_id,
      zip_code: patientDetail?.txt_zip,
      district_id: patientDetail?.district_id,
      spouse_name: patientDetail?.spouse_name,
      father_name: patientDetail?.father_name,
      salutation_id: patientDetail?.salutation_id,
      father_salutation_id: patientDetail?.father_salutation_id,
      spouse_salutation_id: patientDetail?.spouse_salutation_id,
      txt_contact_number: {
        type: patientDetail?.cell_phone_dialing_code,
        value: patientDetail?.cell_phone,
        dialingCode: patientDetail?.cell_phone_dialing_code,
      },
    };

    const vData = entryPatientData?.params;
    const entryPatientDataJson = {
      main_reference_id: refId,
      patient_id: null,
      Salutation: vData?.ddl_saluation_id,
      First_name: vData?.txt_first_name,
      Last_name: vData?.txt_last_name,
      Middle_name: vData?.txt_middle_name,
      date_of_birth: vData?.dt_date_of_birth
        ? format(new Date(vData?.dt_date_of_birth), "yyyy-MM-dd HH:mm:ss")
        : "",
      gender: vData?.ddl_gender_code,
      contact_number: vData?.lib_mobile_no?.value ?? "",
      address_line: vData?.txt_address1,
      city: vData?.ddl_city_id?.city_name ?? "",
      district: vData?.ddl_district_id,
      state_id: vData?.ddl_state_id,
      country_id: vData?.ddl_country_id,
      zip_code: vData?.txt_zip_code,
      district_id: vData?.ddl_district_id,
      spouse_name: vData?.txt_spouse_name,
      father_name: vData?.txt_father_name,
      salutation_id: vData?.ddl_saluation_id,
      father_salutation_id: vData?.ddl_father_salutation_id,
      spouse_salutation_id: vData?.ddl_spouse_salutation_id,
      email: vData?.txt_patient_email,
      txt_contact_number: {
        type: vData?.lib_mobile_no?.dialingCode,
        value: vData?.lib_mobile_no?.value,
        dialingCode: vData?.lib_mobile_no?.dialingCode,
      },
    };
    let request = {
      flag_for: "",
      json: JSON.stringify([json]),
      json_payment_1: JSON.stringify([]),
      json_payment_2: JSON.stringify([]),
      json_patient_details:
        watchRegType?.ddl_reg_type === "WITH_REG"
          ? JSON.stringify([patientData])
          : JSON.stringify([entryPatientDataJson]),
      web_page_url: window.location.pathname.substring(1),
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
      await InsertUpdateAdvanceBookingEP(request).then(async (res) => {
        if (res.action == "success") {
          let action = res.action;
          const data = res?.data?.[0];
          setAdvBookingIds({
            advance_booking_number: data?.advance_booking_number,
            advance_booking_id: data?.advance_booking_id,
          });
          refetchNavigator();
          if (res?.data?.[0]?.advance_booking_id > 0) {
            const newUrl = `emr_opd_advance_booking?advance_booking_id=${res?.data?.[0]?.advance_booking_id}&advance_booking_number=${res?.data?.[0]?.advance_booking_number}`;
            window.history.replaceState(null, "", newUrl);
          }
          action = "success";
          setPatUpdating(false);
          toast[action as "success"](res?.title);
        } else if (res.action == "error") {
          action = "";
          setPatUpdating(false);
          toast[res.action as "error"](res?.title);
        }
      });
    } catch (error) {
      action = "";
      toast.error("something went wrong");
    } finally {
      setPatUpdating(false);
      return action;
    }
  };
  const handleOnNew = async () => {
    setNewLoading(true);
    setShowDetails({
      isShow: false,
      totalAmout: 0,
    });
    setIsEdit(false);
    setAdvBookingIds({
      advance_booking_number: "",
      advance_booking_id: 0,
    });
    setPatientIds({
      patient_id: 0,
      uhid: "",
    });
    await billRef?.current?.crearAll();
    await paymentRef?.current?.crearAll();
    await patientEntryRef?.current?.crearAll();
    reset(defaultValue);
    window.history.replaceState(null, "", window.location.pathname);
    setNewLoading(false);
  };
  const handleOnSubheaderButtonClick = (flag: buttonCodes, value: string) => {
    if (flag === "SAVE") {
      handleONSave();
    } else if (flag === "NEW") {
      handleOnNew();
    }
  };
  const columns = segmentColValues?.tab_opd_advance_booking?.columns;
  return (
    <FormProvider {...formMethods}>
      {" "}
      <Stack sx={{ flexDirection: "row", gap: "12px" }}>
        <Stack sx={{ flexDirection: "column", gap: "12px" }}>
          <ActionContainer renderFilters={undefined} renderMain={undefined}>
            <Stack about="actionstack" sx={headerStackFluid1CSS}>
              <Stack gap={2} direction={"row"}>
                <Box about="fluidbox" sx={headerBoxFluid1CSS}>
                  <Grid container sx={containerSpacing1CSS}>
                    {columns?.ddl_registration_type?.column_visibility && (
                      <Grid
                        xs={12}
                        sm={watchRegType?.ddl_reg_type === "WITH_REG" ? 6 : 12}
                        md={watchRegType?.ddl_reg_type === "WITH_REG" ? 3 : 12}
                      >
                        <SelectRF
                          name="ddl_reg_type"
                          title={
                            columns?.ddl_registration_type?.column_tool_tip ??
                            ""
                          }
                        >
                          {regTypes?.map((data) => (
                            <Option key={data.value} value={data.value}>
                              {data.label}
                            </Option>
                          ))}
                        </SelectRF>
                      </Grid>
                    )}
                    {watchRegType?.ddl_reg_type === "WITH_REG" &&
                      columns?.atc_search_patient?.column_visibility && (
                        <Grid xs={12} sm={6} md={9}>
                          <PatientSearchRF
                            name="atc_search_result"
                            apiFn={() => {
                              return `${ApiBaseAddress}${vGlobalAPIPath}/v1/FDS/fds_patients/GetPatientQuickSearch?org_id=5&installation_id=1&reference_number=${"REGISTRATION"}`;
                            }}
                            label={""}
                            Flag={"REGISTRATION"}
                            suggestionData={true}
                            startdisabled={true}
                            show_all_option={false}
                            onChange={() => {
                              // clearAll(true, "SEARCH_RF_ON_CHANGE");
                            }}
                          //   show_adv_booking_no_option={
                          //     regTypeWatch === "ADV_BOOKING"
                          //   }
                          //   show_uhid_option={billTypeWatch !== "CR"}
                          ></PatientSearchRF>
                        </Grid>
                      )}
                  </Grid>
                </Box>
              </Stack>
              <ButtonContainer
                P_ButtonSet={{
                  isNewVisible: true,
                  isSaveLoading: saving,
                  isNewLoading: newLoading,
                  isSaveVisible:
                    advBookingIds?.advance_booking_id === 0 &&
                    getPermission?.add_allowed,
                }}
                handleOnSubheaderButtonClick={handleOnSubheaderButtonClick}
              >
                {advBookingIds?.advance_booking_id > 0 && (
                  <Tooltip arrow title={"Cancel"}>
                    <Button
                      onClick={handleClick}
                      ref={refs.setReference}
                      color="danger"
                      startDecorator={<CancelIcon />}
                    >
                      {"Cancel"}
                    </Button>
                  </Tooltip>
                )}
                {isOpen && (
                  <FloatingFocusManager context={context} modal={false}>
                    <div
                      style={{
                        zIndex: 999,
                        ...floatingStyles,
                        width: "250px",
                      }}
                      ref={refs.setFloating}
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
                          <Grid md={12}>
                            <TextAreaRF
                              name="cancel_note"
                              label={"Cancellation Notes"}
                            ></TextAreaRF>
                          </Grid>
                          <Grid
                            sm={12}
                            sx={{
                              display: "flex",
                              justifyContent: "center",
                              alignItems: "center",
                            }}
                            gap={1}
                          >
                            <Button
                              size="sm"
                              color="danger"
                              variant="soft"
                              onClick={handleClose}
                              startDecorator={<CloseIcon sx={iconSize_15px} />}
                            >
                              {"Dismiss"}
                            </Button>
                            <Button
                              startDecorator={<DoneIcon sx={iconSize_15px} />}
                              onClick={handleOnCancel}
                              loading={cencelLoading}
                            >
                              {"Ok"}
                            </Button>
                            {/* )} */}
                          </Grid>

                          <Grid></Grid>
                        </Grid>
                      </Card>
                    </div>
                  </FloatingFocusManager>
                )}
              </ButtonContainer>
            </Stack>
          </ActionContainer>

          <Grid container sx={{ ...containerSpacing1CSS }}>
            {watchRegType?.ddl_reg_type === "WITH_REG" &&
              props?.userPermission &&
              props?.userPermission?.segment_list &&
              props?.userPermission?.segment_list?.find(
                (x: { segment_code?: string }) =>
                  x?.segment_code === "tab_patient_template_details",
              )?.segment_view_allowed && (
                <Grid xs={12}>
                  <LayoutSet1 title={"Patient Details"}>
                    <Fds_patient_registration_details_segment2
                      handleGetpatientDetail={handleGetpatientDetail}
                      patient_id={patientIds?.patient_id}
                      ssn={getSearchPatient?.ssn ?? ""}
                      isSpouseSectionVisible={true}
                    />
                  </LayoutSet1>
                </Grid>
              )}
            {/* <Grid xs={12}>
              <Bms_advance_booking_template_segment
                patient_id={patientIds?.patient_id}
                patient_encounter_id={0}
              />
            </Grid> */}
            {watchRegType?.ddl_reg_type === "WITHOUT_REG" &&
              props?.userPermission &&
              props?.userPermission?.segment_list &&
              props?.userPermission?.segment_list?.find(
                (x: { segment_code?: string }) =>
                  x?.segment_code === "tab_patient_entry_details",
              )?.segment_view_allowed &&
              segmentColValues?.tab_patient_details_entry?.tab_visibility && (
                <Grid xs={12}>
                  <Emr_opd_advance_booking_patient_entry_seg
                    ref={patientEntryRef}
                    advBookingDetailsData={advBookingDetailsData?.data}
                    advBookingIds={advBookingIds}
                    isEdit={isEdit}
                    handleOnPatientUpdate={handleOnPatientUpdate}
                    patUpdating={patUpdating}
                    segmentPermission={props?.userPermission}
                    tab_patient_details_entry={
                      segmentColValues?.tab_patient_details_entry
                    }
                  />
                </Grid>
              )}
            {props?.userPermission &&
              props?.userPermission?.segment_list &&
              props?.userPermission?.segment_list?.find(
                (x: { segment_code?: string }) =>
                  x?.segment_code === "tab_consultation_details",
              )?.segment_view_allowed &&
              segmentColValues?.tab_billing_details?.tab_visibility && (
                <Grid xs={12}>
                  <Emr_opd_advance_booking_billing_details_seg
                    billDetailsCallback={billDetailsCallback}
                    patientIds={patientIds}
                    advBookingDetailsData={advBookingDetailsData?.data}
                    ref={billRef}
                    advBookingIds={advBookingIds}
                    isEdit={isEdit}
                    handleOnConsultationUpdate={handleOnConsultationUpdate}
                    conUpdating={conUpdating}
                    segmentPermission={props?.userPermission}
                    tab_billing_details={segmentColValues?.tab_billing_details}
                  />
                </Grid>
              )}
            {showDetails?.isShow &&
              props?.userPermission &&
              props?.userPermission?.segment_list &&
              props?.userPermission?.segment_list?.find(
                (x: { segment_code?: string }) =>
                  x?.segment_code === "tab_bill_details",
              )?.segment_view_allowed && (
                <Grid xs={12}>
                  <Emr_opd_advance_booking_payment_details_seg
                    ref={paymentRef}
                    showDetails={showDetails}
                    advBookingDetailsData={advBookingDetailsData?.data}
                    isEdit={isEdit}
                    segmentPermission={props?.userPermission}
                  />
                </Grid>
              )}
          </Grid>
        </Stack>

        <NavigatorContainer>
          <Emr_opd_advance_booking_navigator_seg
            advBookingIds={advBookingIds}
            ref={navRef}
          />
        </NavigatorContainer>
      </Stack>
    </FormProvider>
  );
};
export default React.memo(Emr_opd_advance_booking_sec);
Emr_opd_advance_booking_sec.displayName = "Emr_opd_advance_booking_sec";
