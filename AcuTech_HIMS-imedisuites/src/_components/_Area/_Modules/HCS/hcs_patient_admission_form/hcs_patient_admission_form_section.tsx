"use client";
import * as React from "react";
import {
  AutocompleteOption,
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  Chip,
  Grid,
  Option,
  Stack,
  Tab,
  TabList,
  TabPanel,
  Tabs,
  Tooltip,
  Typography,
  tabClasses,
} from "@mui/joy";
import Hcs_patient_admission_details_segment from "./hcs_patient_admission_details_segment";
import Hcs_patient_admission_bed_attendant_history_segment from "./hcs_patient_admission_bed_attendant_history_segment";
import Hcs_patient_admission_attendant_segment from "./hcs_patient_admission_attendant_segment";
import {
  IMessageDefault,
} from "./hcs_patient_admission_message_segment";
import PatientSearchRF, {
  IRegistrationSearchReasult,
} from "@acutech_lib/PatientSearchRF";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import SelectRF from "@acutech_lib/SelectRF";
import { useQuery } from "@tanstack/react-query";
import { GetUserFormRuleEP } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/SYM_FormsRulesWEB";
import { IAdmissionFormTabs } from "./Ihcs_patient_admission_form";
import Fds_patient_registration_details_segment1 from "@acutech_modules/FDS/fds_templates/fds_patient_registration_details_segment1";
import {
  containerSpacing2CSS, headerStackFluid1CSS
} from "@acutech_appearance/customStyle";
import ButtonContainer, {
  buttonCodes,
} from "../../../_Containers/ButtonContainer";
import ActionContainer from "../../../_Containers/ActionContainer";
import Loader1 from "../../../../_Layouts/Loader1";
import { v4 as uuidv4 } from "uuid";
import ReplayIcon from "@mui/icons-material/Replay";
import { ErrorBoundary } from "react-error-boundary";
import { AllCommunityModule, ModuleRegistry } from "ag-grid-community";
import NavigatorContainer from "@acutech_CONTAINTER/NavigatorContainer";
import Hcs_patient_admission_navigator_segment from "./hcs_patient_admission_navigator_segment";
import Fds_patient_admitted_details_segment1, {
  IPatientTemplateRes1,
} from "@acutech_modules/FDS/fds_templates/fds_patient_admitted_details_segment1";
import Fds_patient_discharged_details_segment from "@acutech_modules/FDS/fds_templates/fds_patient_discharged_details_segment";
import { SVG_Female_Icon, SVG_Male_Icon } from "../../../_Svgs/CustomSvg";
import Image from "next/image";
import {
  GetPatientAdmissionDetailsEP,
  InsertUpdatePatientEncounterEP,
} from "@acutech_WEP_FORMS/EMR/emr_patient_encountersWEB/emr_patient_encountersWEB";
import { toast } from "react-toastify";
import { ApiBaseAddress } from "../../../../../_app_config/acutech_system_config";
import { vGlobalAPIPath } from "@acutech_WEP/Base/baseEndPoints";
import { IPatientAdmissionBillingDetails } from "@acutech_WEP_GLOBAL/FDS/fds_patient_detailsWEB/Ifds_patient_detailsWEB";
import { IDoctorSpecilization } from "@acutech_WEP_GLOBAL/FDS/fds_doctors_specializationsWEB/Ifds_doctors_specializationsWEB";
import Hcs_patient_admission_dues_notes_segment, {
  IDuesDefault,
} from "./hcs_patient_admission_dues_notes_segment";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";
import LayoutSet2 from "../../../../_Layouts/LayoutSet2";
import TextAreaRF from "@acutech_lib/TextAreaRF";
import { iconSize_13px, iconSize_15px } from "@acutech_appearance/iconSize";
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
import CloseIcon from "@mui/icons-material/Close";
import DoneIcon from "@mui/icons-material/Done";
import DateTimePickerRF from "@acutech_lib/DateTimePickerRF";
import { useRouter } from "next/navigation";
import LogoutIcon from "@mui/icons-material/Logout";
import {
  FormatDateTIME,
  GlobalDateTimeFormat,
  isParseDateFormatter,
} from "@acutech_utils/appConstants";
import Hcs_patient_multiple_doc_segment, {
  Idoctorlist,
} from "./hcs_patient_multiple_doc_segment";
import CancelIcon from "@mui/icons-material/Cancel";
import { IPermissionData } from "@acutech_WEP_GLOBAL/SYM/sym_user_permissionsWEB/Isym_user_permissionsWEB";
import { GetPatientAdmissionDetailReportEP } from "@acutech_WEP/Report/FDS/fds_patientsWEB/fds_patientsWEB";
import AutoCompleteRF from "@acutech_lib/AutoCompleteRF";
import { vsCheckAutoComplete, vsCheckDiscription, vsCheckSelect } from "@acutech_utils/validationSchema";
import { GetEmployeesAgainstEmpTypeEP } from "@acutech_WEP_GLOBAL/EMS/ems_employeesWEB/ems_employees";
import { GetQuickCodesEP } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/sym_quick_codesWEB";
import { IEmployees1 } from "@acutech_WEP_GLOBAL/EMS/ems_employeesWEB/Iems_employeesWEB";
import { IQuickCode } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/Isym_quick_codesWEB";
import Dms_casuality_detail_template from "@acutech_modules/DMS/dms_templates/dms_casuality_detail_template";
import { GetProfileValuesEP } from "@acutech_WEP_GLOBAL/SYM/sym_profilesWEB/sym_profilesWEB";
import { IGetProfileValuesEP } from "@acutech_WEP_GLOBAL/SYM/sym_profilesWEB/Isym_profilesWEB";
ModuleRegistry.registerModules([AllCommunityModule]);
export type IPData = {
  isValidated: boolean;
  params: JSON;
};
export interface IAdmissionDetailsRef {
  getData(): IPData;
  clearAll(): boolean;
}
export interface IAttendantDetailsRef {
  getData(isValid?: boolean): IPData;
  clearAll(): boolean;
}
export interface IAddtionalDetailsRef {
  getData(isValid?: boolean): IPData;
  clearAll(): boolean;
}
export interface IMultiDocDetailsRef {
  getData(): Idoctorlist[];
  clearAll(): boolean;
  getPrimaryData(): IPData;
}
export interface IMessageDetailsRef {
  MessageData(): IMessageDefault[];
  clearAll(): boolean;
}
export interface IDuesDetailsRef {
  DuesData(): IDuesDefault[];
  clearAll(): boolean;
}
export interface IhistoryRef {
  clearAll(): boolean;
  refetch(): Promise<void>;
}
const PROFILE_VALUE_KEYS = [
  "ADMISSION_BACK_DATE_RESTRICTION",
];
interface IDefault {
  atc_search_result?: IRegistrationSearchReasult;
  ddl_reference_type_code?: string;
  tgl_btn_patient_type: string;
  txt_casualty_reference_number?: string;
  cancel_admission_by?: string | number;
  cancel_admission_note?: string;
  cancel_admission_date?: Date | null;
  ddl_cancellation_reason_codes?: string;
  atc_approved_by?: IEmployees1 | null;
}

const defaultValue: IDefault = {
  atc_search_result: { search_flag: "registration", patient_details: null },
  ddl_reference_type_code: "DIRECT",
  tgl_btn_patient_type: "NEW_ADMISSION",
  txt_casualty_reference_number: "",
  cancel_admission_by: "",
  cancel_admission_note: "",
  cancel_admission_date: new Date(),
  ddl_cancellation_reason_codes: "",
  atc_approved_by: null,
};
interface Iprop {
  patient_encounter_id?: number;
  userPermission: IPermissionData | undefined;
}


const getSearchFlagValue = (
  patientType: string,
  referenceType?: string,
): "admission" | "registration" | "BOOKING_NUMBER" | "FOR_CASUALTY" => {
  if (referenceType === "OPD_CONSULTATION") {
    return "BOOKING_NUMBER";
  }
  if (referenceType === "CASUALTY") {
    return "FOR_CASUALTY";
  }
  if (patientType === "NEW_ADMISSION") {
    return "registration";
  }
  return "registration";
};

const HCS_patient_admission_form_section = (props: Iprop) => {
  const { SessionUser, isAuthLoading } = useCheckAuthentication();
  const AdmissionDetailsRef = React.useRef<IAdmissionDetailsRef>(null);
  const AttendantDetailsRef = React.useRef<IAttendantDetailsRef>(null);
  const AddtionalDetailsRef = React.useRef<IAddtionalDetailsRef>(null);
  const multipleDoctorRef = React.useRef<IMultiDocDetailsRef>(null);
  const messageRefData = React.useRef<IMessageDetailsRef>(null);
  const duesRefData = React.useRef<IDuesDetailsRef>(null);
  const historyRef = React.useRef<IhistoryRef>(null);
  const [checkSelected, setCheckSelected] = React.useState<boolean>(false);
  const [patientId, setPatientId] = React.useState(
    props?.patient_encounter_id ?? 0,
  );
  const [patientStatus, setPatientsStatus] = React.useState<String>("");
  const [patientFlag, setPatientsFlag] = React.useState<string>("");
  const [patientsdetail, setPatientsDetail] = React.useState<any
  // IPatientAdmissionBillingDetails | IPatientTemplateRes1
  >({} as IPatientAdmissionBillingDetails | IPatientTemplateRes1);
  console.log("patientsdetail", patientsdetail);

  const navigatedRef = React.useRef(false);
  const router = useRouter();

  const formMethods = useForm<IDefault>({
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
    formState: { isValid: fromIsValid },
  } = formMethods;
  const tooglebtn = watch("tgl_btn_patient_type");
  const referenceTypeWatch = watch("ddl_reference_type_code");
  const atcresultsearch = watch("atc_search_result");
  const patient_detail = atcresultsearch?.patient_details;

  // console.log("patient_detail", atcresultsearch);
  const arrowRef1 = React.useRef(null);
  // !--cancel FLOATING UI--------------------
  const [isOpen, setIsOpen] = React.useState(false);
  const [
    referenceElement,
    setReferenceElement,
  ] = React.useState<HTMLButtonElement | null>(null);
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
  // !-------------------------------------------------------
  const [sectionProperty, setSectionProperties] = React.useState({
    isNewLoading: false,
    isSavingLoading: false,
    isNavigator: false,
    sectionKey: uuidv4(),
    isAdmissionLoading: false,
    isAdditionalloading: false,
    isattendantloading: false,
    ismultidoctorloading: false,
    isloading: false,
    isprintLoading: false
  });
  const [depart, setDepart] = React.useState<Number>(0);
  const [specilization, setSpecilization] = React.useState<Number>(0);
  const [employe, setEmployee] = React.useState<IDoctorSpecilization>({});
  const [selectedListTab, setSelectedListTab] = React.useState<number>(0);
  const handleTabChange = (
    event: React.SyntheticEvent<Element, Event> | null,
    value: string | number | null,
  ) => {
    if (typeof value === "number") {
      setSelectedListTab(value);
    }
  };
  const tabSx = {
    // overflowX: "auto",
    // overflowY: "hidden",
    scrollBehavior: "smooth",
    scrollbarWidth: "thin",
    overscrollBehavior: "contain auto",
    position: "relative",
    width: "100%",
  };
  const HandleSpecilization = React.useCallback(
    (
      specialization_id: number,
      employeelist: IDoctorSpecilization,
      department_id: number,
    ) => {
      setDepart(department_id);
      setSpecilization(Number(specialization_id));
      setEmployee(employeelist);
    },
    [],
  );
  const {
    isLoading: isAdmissionDataLoading,
    error: error,
    data: AdmissionDetails,
    isFetching: isAdmissionFetching,
    isError: isAdmissionError,
    refetch: Admissiondataref,
  } = useQuery({
    queryKey: ["AdmissionDetailkey", patientId],
    enabled: Number(patientId) > 0,
    refetchOnWindowFocus: false,
    queryFn: async () => {
      return await GetPatientAdmissionDetailsEP(
        "",
        Number(patientId),
        "",
        true,
        5,
        1,
      );
    },
  });

  React.useEffect(() => {
    if (!tooglebtn) return;

    if (tooglebtn === "NEW_ADMISSION") {
      setPatientsStatus("REGISTRATION");
      setPatientsFlag("FOR_NEW_ADMISSION");
    } else if (tooglebtn === "ADMITTED_PATIENT") {
      setPatientsStatus("ADMISSION");
      setPatientsFlag("FOR_ADDMITTED_ADMISSION");
    } else {
      setPatientsStatus("DISCHARGE");
      setPatientsFlag("FOR_DISCHARGE_ADMISSION");
    }
    setValue("ddl_reference_type_code", "DIRECT")
  }, [tooglebtn]);

  const atcSearchResultPatientId =
    atcresultsearch?.patient_details?.patient_id ??
    atcresultsearch?.patient_details?.patient_encounter_id ??
    null;

  React.useEffect(() => {
    if (!atcresultsearch) return;
    const expectedFlag = getSearchFlagValue(tooglebtn, referenceTypeWatch);
    if (atcresultsearch.search_flag !== expectedFlag) {
      setValue(
        "atc_search_result",
        {
          ...atcresultsearch,
          search_flag: expectedFlag,
        },
        { shouldValidate: false, shouldDirty: false },
      );
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [atcSearchResultPatientId, referenceTypeWatch, tooglebtn]);
  // !--------------------------------------------
  // !-----------------------ADMITTED FLOATING UI------------------
  const [showConfirm, setShowConfirm] = React.useState(false);
  const [encounterIdToRedirect, setEncounterIdToRedirect] = React.useState<
    number | null
  >(null);
  const {
    refs: refs1,
    floatingStyles: floatingStyles1,
    context: context1,
  } = useFloating({
    open: showConfirm,
    middleware: [
      offset(5),
      flip({
        fallbackAxisSideDirection: "end",
        padding: 5,
      }),
      shift({ padding: 5 }),
      arrow({
        element: arrowRef1,
      }),
    ],
    whileElementsMounted: autoUpdate,
  });
  const {
    getReferenceProps: getReferenceProps1,
    getFloatingProps: getFloatingProps1,
  } = useInteractions([
    useClick(context1),
    useDismiss(context1),
    useRole(context1),
  ]);
  React.useEffect(() => {
    if (
      (tooglebtn === "NEW_ADMISSION" || tooglebtn === "DISCHARGED_PATIENT") &&
      // && AdmissionDetails?.data === null
      patient_detail &&
      patient_detail.patient_encounter_id > 0 &&
      patientId !== patient_detail.patient_encounter_id
    ) {
      setSectionProperties((prev) => ({
        ...prev,
        isloading: true,
      }));
      setEncounterIdToRedirect(patient_detail.patient_encounter_id);
      setShowConfirm(true);
    }

    if (
      patientId === 0 &&
      tooglebtn === "ADMITTED_PATIENT" &&
      // || tooglebtn === "DISCHARGED_PATIENT"
      patient_detail &&
      patient_detail.patient_encounter_id > 0
    ) {
      setSectionProperties((prev) => ({
        ...prev,
        isloading: true,
      }));

      router.push(
        `/HCS/hcs_patient_admission?patient_encounter_id=${patient_detail.patient_encounter_id}`,
      );
    }
  }, [patient_detail, tooglebtn, patientId]);

  const handleDismiss = () => {
    setSectionProperties((prev) => ({
      ...prev,
      isloading: false,
    }));
    setShowConfirm(false);
    setEncounterIdToRedirect(null);
    clearAllSegmentField("ALL");
  };
  const handleConfirm = () => {
    if (encounterIdToRedirect) {
      router.push(
        `/HCS/hcs_patient_admission?patient_encounter_id=${encounterIdToRedirect}`,
      );
      setShowConfirm(false);
      setEncounterIdToRedirect(null);
    }
  };
  // !--------------------------------------------
  // const {
  //   isLoading: isUserpremissionLoading,
  //   error: Userpremissionerror,
  //   data: UserPremissionDetails,
  //   isFetching: isUserPremissionFetching,
  //   isError: isUserPremissionError,
  //   refetch: Userpremissionref,
  // } = useQuery({
  //   queryKey: ["UserPremissionDetailkey"],
  //   // enabled: Number(patientId) > 0,
  //   refetchOnWindowFocus: false,
  //   queryFn: async () => {
  //     return await GetUserPermissionEP(
  //       "HCS/hcs_patient_admission",
  //       true,
  //       5,
  //       1,
  //       "",
  //     );
  //   },
  // });
  // console.log("UserPremissionDetails", UserPremissionDetails?.data)
  const {
    isLoading: isprofileValueLoading,
    error: profileValueerror,
    data: profileValueData,
    isFetching: isprofileValueFetching,
    isError: isprofileValueError,
    refetch: profileValueref,
  } = useQuery<IGetProfileValuesEP[]>({
    queryKey: ["AdmissionKey"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      const res = await GetProfileValuesEP(PROFILE_VALUE_KEYS.join(","), true, 5, 1);
      return res?.data;
    },
  });
  const {
    isLoading: isFormLoading,
    error: formError,
    data: formData,
    isFetching: isFormFetching,
    isError: isFormError,
    isRefetching: isFormRefetching,
    refetch,
  } = useQuery({
    queryKey: ["RegistrationFormDataQuery"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      let res = await GetUserFormRuleEP("hcs_patient_admission_form");

      if (res) {
        return res.data[0];
      } else {
        return {};
      }
    },
  });

  React.useEffect(() => {
    if (AdmissionDetails?.data !== null && AdmissionDetails?.data) {
      setCheckSelected(false);

      setSectionProperties((prev) => ({
        ...prev,
        isloading: false,
      }));
    }
  }, [AdmissionDetails?.data]);

  const handleGetpatientDetail = React.useCallback(
    async (
      // vPatientData: IPatientAdmissionBillingDetails | IPatientTemplateRes1,
      vPatientData: any,
    ) => {
      await setPatientsDetail(vPatientData);
    },
    [patientsdetail],
  );
  const profileMap = React.useMemo(() => {
    return (
      profileValueData?.reduce<Record<string, string>>((acc, cur) => {
        acc[cur.profile_code] = cur.profile_defind_value ?? "";
        return acc;
      }, {}) ?? {}
    );
  }, [profileValueData]);
  React.useEffect(() => {
    const status = AdmissionDetails?.data?.status;

    if (status === "Admitted") {
      setValue("tgl_btn_patient_type", "ADMITTED_PATIENT");
      setPatientsStatus("ADMISSION");
      setPatientsFlag("FOR_ADDMITTED_ADMISSION");
    } else if (status === "Released") {
      setValue("tgl_btn_patient_type", "DISCHARGED_PATIENT");
      setPatientsStatus("DISCHARGE");
      setPatientsFlag("FOR_DISCHARGE_ADMISSION");
    } else if (status === "Cancelled") {
      setValue("tgl_btn_patient_type", "");
      setPatientsStatus("DISCHARGE");
      setPatientsFlag("FOR_DISCHARGE_ADMISSION");
    } else {
      setValue("tgl_btn_patient_type", "NEW_ADMISSION");
      setPatientsStatus("REGISTRATION");
      setPatientsFlag("FOR_NEW_ADMISSION");
    }

    const vpatient_details = {
      avtar: AdmissionDetails?.data?.avtar ?? "",
      salutation: "",
      gender: AdmissionDetails?.data?.gender_code ?? "",
      age: AdmissionDetails?.data?.age ?? "",
      ssn: AdmissionDetails?.data?.SSN ?? "",
      patient_name: AdmissionDetails?.data?.full_name ?? "",
      patient_id: AdmissionDetails?.data?.patient_id ?? 0,
      patient_encounter_id:
        Number(AdmissionDetails?.data?.patient_encounter_id) ?? 0,
      registation_no: AdmissionDetails?.data?.SSN ?? "",
      admission_number: AdmissionDetails?.data?.patient_admission_number ?? "",
    };

    // NOTE: pehle yaha hardcoded "admission"/"registration" set ho raha tha,
    // jo reference-type-based search_flag (BOOKING_NUMBER / FOR_CASUALTY) ko
    // overwrite kar deta tha jab bhi AdmissionDetails?.data refetch hota tha.
    // Ab getSearchFlagValue se dono (toggle + reference type) consider karte hain.
    const currentReferenceType = getValues("ddl_reference_type_code");
    const currentPatientType = getValues("tgl_btn_patient_type");

    setValue("atc_search_result", {
      search_flag:
        vpatient_details.patient_id > 0
          ? getSearchFlagValue(currentPatientType, currentReferenceType)
          : "registration",
      patient_details: vpatient_details,
    });
    setSectionProperties((prev) => ({
      ...prev,
      isloading: false,
    }));
  }, [AdmissionDetails?.data]);

  React.useEffect(() => {
    const myEffectFun2 = async () => {
      if (Number(props?.patient_encounter_id) > 0) {
        setPatientId(props?.patient_encounter_id ?? 0);
        await Admissiondataref();
      }
    };
    myEffectFun2();
  }, [props?.patient_encounter_id]);
  const { data: reasonList } = useQuery({
    queryKey: ["HCS_ADMISSION_CANCELATION_REASON"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      const res = await GetQuickCodesEP(
        "HCS_ADMISSION_CANCELATION_REASON",
        true,
        5,
        1
      );
      return res?.data;
    },
  });

  const { data: employeeList } = useQuery({
    queryKey: ["employeeList", "Bms_admission_cancellation_content"],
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
    tabAdmissionViewAllowed,
    tabMultipleDoctorViewAllowed,
    tabAttendantViewAllowed,
    tabbedHistoryViewAllowed,
    tabMessageViewAllowed,
    tabDuesViewAllowed,
  } = React.useMemo(() => {
    const segmentList = props?.userPermission?.segment_list || [];

    const getViewAllowed = (code: string) =>
      segmentList?.find(
        (segment: { segment_code?: string }) => segment?.segment_code === code,
      )?.segment_view_allowed ?? false;

    return {
      tabAdmissionViewAllowed: getViewAllowed("tab_addmission_details"),
      tabMultipleDoctorViewAllowed: getViewAllowed("tab_multiple_doctor"),
      tabAttendantViewAllowed: getViewAllowed("tab_attendant_details"),
      tabbedHistoryViewAllowed: getViewAllowed("tab_bed_history"),
      tabMessageViewAllowed: getViewAllowed("tab_message"),
      tabDuesViewAllowed: getViewAllowed("tab_dues"),
    };
  }, [props?.userPermission]);

  const mAdmissionDetails = React.useMemo(() => {
    if (AdmissionDetails && AdmissionDetails?.data) {
      const vAdmission = AdmissionDetails?.data;
      // ! additional Data
      const tgl_btn_case = [];

      if (vAdmission.accidental_case === "Y") {
        tgl_btn_case.push("ACCIDENTAL_CASE");
      }
      if (vAdmission.delivery_case === "Y") {
        tgl_btn_case.push("DELIVERY_CASE");
      }
      if (vAdmission.emergency_case === "Y") {
        tgl_btn_case.push("EMERGENCY_CASE");
      }
      if (vAdmission.legal_case === "Y") {
        tgl_btn_case.push("POLICE_CASE");
      }
      return {
        bedDetails: vAdmission?.bedDetails,
        ddl_company_name_id: vAdmission?.customer_id,
        ddl_primary_consultant_department_id: vAdmission?.specialization_id,
        ddl_primary_consultant_id: vAdmission?.employee_id,
        ddl_primary_refer_type_by_id: vAdmission?.primary_referred_by_type_id,
        ddl_secondary_refer_type_by_id:
          vAdmission?.secondary_referred_by_type_id ?? null,
        ddl_sponsor_type_name_id: vAdmission?.customer_type_id,
        ddl_sponsor_type_id: vAdmission?.customer_type,
        ddl_tpa_name_id: vAdmission?.customer_group_detail_id,
        dt_admission_date_time: new Date(vAdmission?.in_time),
        secondary_referred_by_id: vAdmission?.secondary_referred_by_id,
        referred_by_id: vAdmission?.referred_by_id,
        status: vAdmission?.status,
        // ! additional Data
        ddl_dependent_relation_type_id:
          vAdmission?.dependent_relation_type_code,
        tgl_btn_case: tgl_btn_case,
        txt_dependent_name: vAdmission?.dependent_on_name,
        ddl_dependant_saluation_id: vAdmission?.dependent_on_salutation_id,
        employee_name: vAdmission?.employee_name,
        specialization_name: vAdmission?.specialization_name,
        // status: vAddtional?.status,
        patient_bed_id: vAdmission?.bedDetails?.patient_bed_id,
      };
    }
  }, [AdmissionDetails?.data]);
  const mAttendantDetails = React.useMemo(() => {
    if (AdmissionDetails && AdmissionDetails?.data) {
      const vAttendant = AdmissionDetails?.data;
      return {
        ddl_city_id: vAttendant?.pt_attd_address_city_id,
        atc_city_2: vAttendant?.atc_city_2,
        ddl_country_id: vAttendant?.pt_attd_address_country_id,
        ddl_district_id: vAttendant?.pt_attd_address_district_id,
        ddl_relation_type_id: vAttendant?.pt_attd_relation,
        ddl_state_id: vAttendant?.pt_attd_address_state_id,
        txt_attendant_address_Line_1: vAttendant?.pt_attd_address,
        txt_attendant_address_Line_2: vAttendant?.pt_attd_address_2,
        txt_attendant_address_Line_3: vAttendant?.pt_attd_address_3,
        txt_attendant_name: vAttendant?.pt_attd_name,
        txt_attendant_phone_number: {
          dialingCode: "+91",
          type: vAttendant?.pt_attd_contact_no_type ?? "PHONE",
          value: vAttendant?.pt_attd_contact_no,
        },
        txt_zip: vAttendant?.pt_attd_address_zip_code,
        ddl_attendant_saluation: vAttendant?.pt_attd_salutation_id,
        status: vAttendant?.status,
      };
    }
  }, [AdmissionDetails?.data]);

  const segmentColValues: IAdmissionFormTabs | undefined = React.useMemo(() => {
    const segmentValues: IAdmissionFormTabs = {};

    if (!isFormError && formData) {
      for (const [key, value] of Object.entries(formData)) {
        if (Array.isArray(value)) {
          for (const f_tabs of value) {
            segmentValues[
              (f_tabs.tab_internal_control_id as unknown) as "tab_addmission_details"
            ] = f_tabs;

            for (const c_tabs of Object.entries(f_tabs)) {
              var ccl = new Map();
              if (Array.isArray(c_tabs[1])) {
                for (const f_ccl of c_tabs[1]) {
                  ccl.set(f_ccl.column_internal_control_id, f_ccl);
                }
                if (segmentValues) {
                  segmentValues[
                    (f_tabs?.tab_internal_control_id as unknown) as "tab_addmission_details"
                  ]!.columns = Object.fromEntries(ccl);
                }
              }
            }
          }
        }
      }

      return {
        ...(segmentValues as IAdmissionFormTabs),
        column_form_rule_id: formData?.column_form_rule_id as Number,
        form_name: formData?.form_name as string,
        display_name: formData?.display_name as string,
      } as IAdmissionFormTabs;
    }
  }, [formData]);

  const getRefTypeList = React.useMemo(() => {
    const fValue =
      segmentColValues?.tab_common_subheader_button1?.columns
        ?.ddl_reference_type_code?.column_filter_values;
    const filterOption: [{ value: string; code: string }] =
      fValue && fValue !== "" ? JSON.parse(fValue) : undefined;
    return filterOption;
  }, [
    segmentColValues?.tab_common_subheader_button1?.columns
      ?.ddl_reference_type_code,
  ]);

  const gettooglelist = React.useMemo(() => {
    const fValue =
      segmentColValues?.tab_common_subheader_button1?.columns
        ?.tgl_btn_patient_type?.column_filter_values;
    const filterOption: [{ value: string; code: string }] =
      fValue && fValue !== "" ? JSON.parse(fValue) : undefined;
    return filterOption;
  }, [
    segmentColValues?.tab_common_subheader_button1?.columns
      ?.tgl_btn_patient_type,
  ]);

  /**
   * flag: "ALL" ya "NOT_ALL"
   * overrideReferenceType: jab reference-type select ka onChange isko call kare,
   *   to naya (abhi-abhi select hua) reference type yaha se explicitly pass karo.
   *   Isse getValues()-based race condition avoid hoti hai (RHF state usi tick
   *   me commit nahi hua hota).
   */
  const clearAllSegmentField = async (
    flag: "ALL" | "NOT_ALL",
    overrideReferenceType?: string,
  ) => {
    setSectionProperties((prev) => ({
      ...prev,
      isNewLoading: true,
      isNavigator: false,
    }));
    setPatientId(0);

    if (flag === "ALL") {
      reset({ ...defaultValue });
    } else {
      const vValues = getValues();
      const refType = overrideReferenceType ?? vValues?.ddl_reference_type_code;

      setValue("atc_search_result", {
        search_flag: getSearchFlagValue(vValues?.tgl_btn_patient_type, refType),
        patient_details: null,
      });
    }

    window.history.replaceState(null, "", window.location.pathname);
    await Promise.all([
      AddtionalDetailsRef.current?.clearAll(),
      AttendantDetailsRef.current?.clearAll(),
      AdmissionDetailsRef.current?.clearAll(),
      multipleDoctorRef.current?.clearAll(),
      duesRefData?.current?.clearAll(),
      messageRefData?.current?.clearAll(),
      historyRef?.current?.clearAll(),
    ]);
    setPatientsStatus("REGISTRATION");
    setPatientsFlag("FOR_NEW_ADMISSION");
    setPatientsDetail({} as IPatientAdmissionBillingDetails);
    setCheckSelected(true);
    await Admissiondataref();

    setSectionProperties((prev) => ({
      ...prev,
      isNewLoading: false,
      isNavigator: false,
    }));
  };
  const handleOnSubheaderButtonClick = (flag: buttonCodes, value: string) => {
    if (flag === "SAVE") {
      onHandleSaveButton();
    } else if (flag === "NEW") {
      clearAllSegmentField("ALL");
    } else if (flag === "PRINT") {
      onHandlePrintClick();
    }
  };
  const getUrl = async (patientDetails: any) => {
    let Pdfdata = await GetPatientAdmissionDetailReportEP({
      web_page_url: "HCS/hcs_patient_admission",
      patient_encounter_id: patientDetails?.patient_encounter_id || patientId || patient_detail?.patient_encounter_id || 0,
      web_page_id: 0,
      report_code: "ADMISSION_FORM_PRINT",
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
      const { data } = await Admissiondataref();

      if (!data) {
        toast.error("Admission details not found");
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
  const updateAdmissionDetail = async () => {
    let action: string = "";
    const admissionDetails = await AdmissionDetailsRef.current?.getData();
    if (
      admissionDetails === undefined ||
      admissionDetails === null ||
      admissionDetails.isValidated === false
    ) {
      return;
    }
    const multipledoctorDetails = await multipleDoctorRef.current?.getData();
    const multipleData = multipledoctorDetails?.map((x: Idoctorlist) => ({
      ...x,
      patient_encounter_id: patientId,
    }));

    const patientsDetail = {
      ssn: patient_detail?.registation_no,
      patient_id: patient_detail?.patient_id,
      encounter_type: "IPD",
      patient_encounter_id: patientId,
      ...(admissionDetails?.params ?? null),
      ddl_primary_consultant_id: AdmissionDetails?.data?.employee_id,
      ddl_primary_refer_type_by_id:
        AdmissionDetails?.data?.primary_referred_by_type_id,
      atc_city_2: AdmissionDetails?.data?.atc_city_2,
      ddl_city_id: AdmissionDetails?.data?.pt_attd_address_city_id,
      ddl_country_id: AdmissionDetails?.data?.pt_attd_address_country_id,
      ddl_district_id: AdmissionDetails?.data?.pt_attd_address_district_id,
      ddl_relation_type_id: AdmissionDetails?.data?.pt_attd_relation,
      ddl_state_id: AdmissionDetails?.data?.pt_attd_address_state_id,
      txt_attendant_address_Line_1: AdmissionDetails?.data?.pt_attd_address,
      txt_attendant_address_Line_2: AdmissionDetails?.data?.pt_attd_address_2,
      txt_attendant_address_Line_3: AdmissionDetails?.data?.pt_attd_address_3,
      txt_attendant_name: AdmissionDetails?.data?.pt_attd_name,
      txt_attendant_phone_number: {
        dialingCode: "+91",
        type: AdmissionDetails?.data?.pt_attd_contact_no_type,
        value: AdmissionDetails?.data?.pt_attd_contact_no ?? "Phone",
      },
      txt_zip: AdmissionDetails?.data?.pt_attd_address_zip_code,
      ddl_attendant_saluation: AdmissionDetails?.data?.pt_attd_salutation_id,
      encounter_billed_to_id:
        AdmissionDetails?.data?.encounter_billed_to_id ?? null,
      admission_refer_by_type: AdmissionDetails?.data?.admission_refer_by_type ?? null,
      admission_refer_by_id: AdmissionDetails?.data?.admission_refer_by_id ?? null,
    };
    const jsonobj = {
      flag: "UPDATE_ADMINISSION",
      json_Admission: JSON.stringify([{ ...(patientsDetail ?? null) }]),
      json_EmployeeList: JSON.stringify(multipleData),
      json_message: JSON.stringify([]),
      json_dues_notes: JSON.stringify([]),
      patient_encounter_id: Number(patientId),
      patient_id: Number(patient_detail?.patient_id ?? 0),
      web_page_url: window.location.pathname.substring(1),
      validate_user_id: 1,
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
      setSectionProperties((prev) => ({ ...prev, isAdmissionLoading: true }));
      const res = await InsertUpdatePatientEncounterEP(jsonobj);
      toast[res.action as "success"](res?.title);
      if (res?.action === "success") {
        action = "success";
        historyRef.current?.refetch();
        setSectionProperties((prev) => ({
          ...prev,
          isAdmissionLoading: false,
          isNavigator: true,
        }));

        if (res?.data?.patient_encounter_id > 0) {
          Admissiondataref();
        }
      }

    } catch (error) {
      toast.error("something went wrong");
    } finally {
      setSectionProperties((prev) => ({
        ...prev,
        isAdmissionLoading: false,
      }));
    }
    return action;
  };

  const getPermission = React.useMemo(() => {
    return {
      add_allowed: props?.userPermission?.add_allowed ?? false,
      update_allowed: props?.userPermission?.update_allowed ?? false,
      delete_allowed: props?.userPermission?.delete_allowed ?? false,
      print_allowed_allowed: props?.userPermission?.print_allowed ?? false,
      cancel_allowed: props?.userPermission?.cancel_allowed ?? false,
    };
  }, [props?.userPermission]);

  const updateMultipleDoctor = async () => {
    let action: string = "";
    const multipledoctorDetails = await multipleDoctorRef.current?.getData();
    const primaryData = await multipleDoctorRef.current?.getPrimaryData();
    if (
      primaryData === undefined ||
      primaryData === null ||
      primaryData.isValidated === false
    ) {
      return;
    }
    const multipleData = multipledoctorDetails?.map((x: Idoctorlist) => ({
      ...x,
      patient_encounter_id: patientId,
    }));

    const patientsDetail = {
      ssn: patient_detail?.registation_no,
      patient_id: patient_detail?.patient_id,
      encounter_type: "IPD",
      ...(primaryData?.params ?? null),
      patient_encounter_id: patientId,
      bedDetails: AdmissionDetails?.data?.bedDetails,
      ddl_company_name_id: AdmissionDetails?.data?.customer_id,
      ddl_primary_refer_type_by_id:
        AdmissionDetails?.data?.primary_referred_by_type_id,
      ddl_secondary_refer_type_by_id:
        AdmissionDetails?.data?.secondary_referred_by_type_id,
      ddl_sponsor_type_name_id: AdmissionDetails?.data?.customer_type_id,
      ddl_sponsor_type_id: AdmissionDetails?.data?.customer_type,
      ddl_tpa_name_id: AdmissionDetails?.data?.customer_group_detail_id,
      dt_admission_date_time: new Date(AdmissionDetails?.data?.encounter_date),
      atc_city_2: AdmissionDetails?.data?.atc_city_2,
      ddl_city_id: AdmissionDetails?.data?.pt_attd_address_city_id,
      ddl_country_id: AdmissionDetails?.data?.pt_attd_address_country_id,
      ddl_district_id: AdmissionDetails?.data?.pt_attd_address_district_id,
      ddl_relation_type_id: AdmissionDetails?.data?.pt_attd_relation,
      ddl_state_id: AdmissionDetails?.data?.pt_attd_address_state_id,
      txt_attendant_address_Line_1: AdmissionDetails?.data?.pt_attd_address,
      txt_attendant_address_Line_2: AdmissionDetails?.data?.pt_attd_address_2,
      txt_attendant_address_Line_3: AdmissionDetails?.data?.pt_attd_address_3,
      txt_attendant_name: AdmissionDetails?.data?.pt_attd_name,
      txt_attendant_phone_number: {
        dialingCode: "+91",
        type: AdmissionDetails?.data?.pt_attd_contact_no_type,
        value: AdmissionDetails?.data?.pt_attd_contact_no ?? "Phone",
      },
      txt_zip: AdmissionDetails?.data?.pt_attd_address_zip_code,
      ddl_attendant_saluation: AdmissionDetails?.data?.pt_attd_salutation_id,
      ddl_dependent_relation_type_id:
        AdmissionDetails?.data?.dependent_relation_type_code,
      txt_dependent_name: AdmissionDetails?.data?.dependent_on_name,
      ddl_dependant_saluation_id:
        AdmissionDetails?.data?.dependent_on_salutation_id,
      delivery_case: AdmissionDetails?.data?.delivery_case,
      legal_case: AdmissionDetails?.data?.legal_case,
      accidental_case: AdmissionDetails?.data?.accidental_case,
      emergency_case: AdmissionDetails?.data?.emergency_case,
      encounter_billed_to_id:
        AdmissionDetails?.data?.encounter_billed_to_id ?? null,
      admission_refer_by_type: AdmissionDetails?.data?.admission_refer_by_type ?? null,
      admission_refer_by_id: AdmissionDetails?.data?.admission_refer_by_id ?? null,
    };
    const jsonobj = {
      flag: "UPDATE_ADMINISSION_EMPLOYEE_LIST",
      json_Admission: JSON.stringify([{ ...(patientsDetail ?? null) }]),
      json_EmployeeList: JSON.stringify(multipleData),
      json_message: JSON.stringify([]),
      json_dues_notes: JSON.stringify([]),
      patient_encounter_id: Number(patientId),
      patient_id: Number(patient_detail?.patient_id ?? 0),
      web_page_url: window.location.pathname.substring(1),
      validate_user_id: 1,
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
      setSectionProperties((prev) => ({ ...prev, ismultidoctorloading: true }));
      const res = await InsertUpdatePatientEncounterEP(jsonobj);
      toast[res.action as "success"](res?.title);
      if (res?.action === "success") {
        action = "success";
      }
      setSectionProperties((prev) => ({
        ...prev,
        ismultidoctorloading: false,
        isNavigator: true,
      }));

      if (res?.data?.patient_encounter_id > 0) {
        const newUrl = `/HCS/hcs_patient_admission?patient_encounter_id=${res?.data?.patient_encounter_id}`;
        window.history.replaceState(null, "", newUrl);
      }
    } catch (error) {
      toast.error("something went wrong");
    } finally {
      setSectionProperties((prev) => ({
        ...prev,
        ismultidoctorloading: false,
      }));
    }
    return action;
  };
  const updateattendant = async () => {
    let action: string = "";
    const attendantDetails = await AttendantDetailsRef.current?.getData();
    if (
      attendantDetails === undefined ||
      attendantDetails === null ||
      attendantDetails.isValidated === false
    ) {
      return;
    }
    const multipledoctorDetails = await multipleDoctorRef.current?.getData();
    const multipleData = multipledoctorDetails?.map((x: Idoctorlist) => ({
      ...x,
      patient_encounter_id: patientId,
    }));

    const patientsDetail = {
      ssn: patient_detail?.registation_no,
      patient_id: patient_detail?.patient_id,
      encounter_type: "IPD",
      patient_encounter_id: patientId,
      bedDetails: AdmissionDetails?.data?.bedDetails,
      ddl_company_name_id: AdmissionDetails?.data?.customer_id,
      ddl_primary_consultant_department_id:
        AdmissionDetails?.data?.specialization_id,
      ddl_primary_consultant_id: AdmissionDetails?.data?.employee_id,
      ddl_primary_refer_type_by_id:
        AdmissionDetails?.data?.primary_referred_by_type_id,
      ddl_secondary_refer_type_by_id:
        AdmissionDetails?.data?.secondary_referred_by_type_id,
      ddl_sponsor_type_name_id: AdmissionDetails?.data?.customer_type_id,
      ddl_sponsor_type_id: AdmissionDetails?.data?.customer_type,
      ddl_tpa_name_id: AdmissionDetails?.data?.customer_group_detail_id,
      dt_admission_date_time: new Date(AdmissionDetails?.data?.encounter_date),
      ...(attendantDetails?.params ?? null),
      ddl_dependent_relation_type_id:
        AdmissionDetails?.data?.dependent_relation_type_code,
      txt_dependent_name: AdmissionDetails?.data?.dependent_on_name,
      ddl_dependant_saluation_id:
        AdmissionDetails?.data?.dependent_on_salutation_id,
      delivery_case: AdmissionDetails?.data?.delivery_case,
      legal_case: AdmissionDetails?.data?.legal_case,
      accidental_case: AdmissionDetails?.data?.accidental_case,
      emergency_case: AdmissionDetails?.data?.emergency_case,

      encounter_billed_to_id:
        AdmissionDetails?.data?.encounter_billed_to_id ?? null,
      admission_refer_by_type: AdmissionDetails?.data?.admission_refer_by_type ?? null,
      admission_refer_by_id: AdmissionDetails?.data?.admission_refer_by_id ?? null,
    };
    const jsonobj = {
      flag: "UPDATE_ADMINISSION",
      json_Admission: JSON.stringify([{ ...(patientsDetail ?? null) }]),
      json_EmployeeList: JSON.stringify(multipleData),
      json_message: JSON.stringify([]),
      json_dues_notes: JSON.stringify([]),
      patient_encounter_id: Number(patientId),
      patient_id: Number(patient_detail?.patient_id ?? 0),
      web_page_url: window.location.pathname.substring(1),
      validate_user_id: 1,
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
      setSectionProperties((prev) => ({ ...prev, isattendantloading: true }));
      const res = await InsertUpdatePatientEncounterEP(jsonobj);
      toast[res.action as "success"](res?.title);
      if (res?.action === "success") {
        action = "success";
      }
      setSectionProperties((prev) => ({
        ...prev,
        isattendantloading: false,
        isNavigator: true,
      }));

      if (res?.data?.patient_encounter_id > 0) {
        Admissiondataref();
      }
    } catch (error) {
      toast.error("something went wrong");
    } finally {
      setSectionProperties((prev) => ({
        ...prev,
        isattendantloading: false,
      }));
    }
    return action;
  };
  const onHandleSaveButton = async () => {
    debugger;
    setSectionProperties((prev) => ({
      ...prev,
      isSavingLoading: true,
    }));
    const admissionDetails = await AdmissionDetailsRef.current?.getData();
    if (
      admissionDetails === undefined ||
      admissionDetails === null ||
      admissionDetails.isValidated === false
    ) {
      setSectionProperties((prev) => ({
        ...prev,
        isSavingLoading: false,
      }));
      return;
    }

    const multipledoctorDetails = await multipleDoctorRef.current?.getData();
    const multipleData = multipledoctorDetails?.map((x: Idoctorlist) => ({
      ...x,
      patient_encounter_id: patientId,
    }));
    const primaryData = await multipleDoctorRef.current?.getPrimaryData();
    if (
      primaryData === undefined ||
      primaryData === null ||
      primaryData.isValidated === false
    ) {
      setSectionProperties((prev) => ({
        ...prev,
        isSavingLoading: false,
      }));
      return;
    }
    const attendantDetails = await AttendantDetailsRef.current?.getData(
      admissionDetails?.isValidated,
    );
    if (
      attendantDetails === undefined ||
      attendantDetails === null ||
      attendantDetails.isValidated === false
    ) {
      setSectionProperties((prev) => ({
        ...prev,
        isSavingLoading: false,
      }));
      return;
    }
    const vValue = getValues();
    const patientsDetail = {
      ssn: patient_detail?.registation_no,
      patient_id: patient_detail?.patient_id,
      encounter_type: "IPD",
      patient_encounter_id: patientId,
      ...(admissionDetails?.params ?? null),
      ...(attendantDetails?.params ?? null),
      ...(primaryData?.params ?? null),
      encounter_billed_to_id:
        AdmissionDetails?.data?.encounter_billed_to_id ?? null,
      ddl_reference_type_code: vValue?.ddl_reference_type_code,
      admission_refer_by_type: vValue?.ddl_reference_type_code ?? null,
      admission_refer_by_id:
        vValue?.ddl_reference_type_code === "DIRECT"
          ? patient_detail?.patient_id
          : vValue?.ddl_reference_type_code === "CASUALTY"
            ? patient_detail?.casualty_patient_detail_id
            : null,
    };
    const jsonobj = {
      flag:
        tooglebtn === "NEW_ADMISSION"
          ? "INSERT_ADMINISSION"
          : "UPDATE_ADMINISSION",
      json_Admission: JSON.stringify([{ ...(patientsDetail ?? null) }]),
      json_EmployeeList: JSON.stringify(multipleData),
      json_message: JSON.stringify([]),
      json_dues_notes: JSON.stringify([]),
      patient_encounter_id: Number(patientId),
      patient_id: Number(patient_detail?.patient_id ?? 0),
      web_page_url: window.location.pathname.substring(1),
      validate_user_id: 1,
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
      const res = await InsertUpdatePatientEncounterEP(jsonobj);
      toast[res.action as "success"](res?.title);
      setSectionProperties((prev) => ({
        ...prev,
        isSavingLoading: false,
        isNavigator: true,
      }));

      if (res?.data?.patient_encounter_id > 0) {
        const newUrl = `/HCS/hcs_patient_admission?patient_encounter_id=${res?.data?.patient_encounter_id}`;
        window.history.replaceState(null, "", newUrl);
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
  const handleOnCancel = React.useCallback(
    async (vValue: IDefault) => {
      const admissionDetails = await AdmissionDetailsRef.current?.getData();
      const addtionalDetails = await AddtionalDetailsRef.current?.getData();
      const attendantDetails = await AttendantDetailsRef.current?.getData();
      const vJson = {
        patient_encounter_id: patientId,
        cancel_admission_by: 1,
        cancel_admission_note: vValue?.cancel_admission_note,
        cancel_admission_date: FormatDateTIME(vValue?.cancel_admission_date),
        ddl_approved_by_id: vValue?.atc_approved_by?.employee_id,
        cancelation_reason_codes: vValue?.ddl_cancellation_reason_codes,
        ssn: patient_detail?.registation_no,
        patient_id: patient_detail?.patient_id,
        encounter_type: "IPD",
        ...(admissionDetails?.params ?? null),
        ...(attendantDetails?.params ?? null),
        ...(addtionalDetails?.params ?? null),
        encounter_billed_to_id:
          AdmissionDetails?.data?.encounter_billed_to_id ?? null,
        ddl_reference_type_code: vValue?.ddl_reference_type_code,
        billing_header_id: AdmissionDetails?.data?.billing_header_id ?? null,
        admission_refer_by_type: AdmissionDetails?.data?.admission_refer_by_type ?? null,
        admission_refer_by_id: AdmissionDetails?.data?.admission_refer_by_id ?? null,
      };
      const jsonobj = {
        flag: "ADMINISSION_CANCEL",
        json_Admission: JSON.stringify([{ ...(vJson ?? null) }]),
        json_EmployeeList: JSON.stringify([]),
        json_message: JSON.stringify([]),
        json_dues_notes: JSON.stringify([]),
        patient_encounter_id: Number(patientId),
        patient_id: Number(patient_detail?.patient_id ?? 0),
        web_page_url: window.location.pathname.substring(1),
        validate_user_id: 1,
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
        const res = await InsertUpdatePatientEncounterEP(jsonobj);
        toast[res.action as "success"](res?.title);
        setSectionProperties((prev) => ({
          ...prev,
          isSavingLoading: false,
          isNavigator: true,
        }));

        if (res.action === "success") {
          handleClose();
        }
      } catch (error) {
        toast.error("something went wrong");
      } finally {
        setSectionProperties((prev) => ({
          ...prev,
          isSavingLoading: false,
        }));
      }
    }, [patientId, AttendantDetailsRef, AddtionalDetailsRef, AdmissionDetailsRef, AdmissionDetails, SessionUser, patient_detail]);
  const onHandleSubmitClick = React.useCallback(async () => {
    await handleSubmit(
      (param: IDefault) => {
        handleOnCancel(param);
      },
      (param: FieldErrors<IDefault>) => {
        const fieldError = (Object.keys(
          param
        )[0] as unknown) as keyof FieldErrors<IDefault>;
        toast.error(param[fieldError]?.message as string);
      }
    )();
  }, [handleOnCancel]);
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
        <Box>
          <Stack sx={{ flexDirection: "row", gap: "6px", width: "100%" }}>
            <ErrorBoundary fallback={<div>Something went wrong...!</div>}>
              <Stack
                sx={{
                  flexDirection: "column",
                  gap: { xs: "0px", sm: "12px" },
                  flex: 1,
                }}
              >
                <ActionContainer
                  renderFilters={undefined}
                  renderMain={undefined}
                >
                  <Stack about="actionstack" sx={headerStackFluid1CSS}>
                    <Stack sx={{ width: "100%" }}>
                      <Grid container spacing={0.5}>
                        {segmentColValues?.tab_common_subheader_button1?.columns
                          ?.tgl_btn_patient_type?.column_visibility && (
                            <Grid
                              xs={6}
                              sm={6}
                              md={2.5}
                              sx={{ mt: 1.65 }}
                            >
                              <SelectRF
                                name="tgl_btn_patient_type"
                                label={null}
                                onChange={async (newValue: string) => {
                                  await clearAllSegmentField("NOT_ALL");
                                }}
                              >
                                {gettooglelist?.map(
                                  (x: { value: string; code: string }) => (
                                    <Option key={x?.code} value={x?.code}>
                                      {x?.value}
                                    </Option>
                                  ),
                                )}
                              </SelectRF>
                            </Grid>
                          )}
                        {segmentColValues?.tab_common_subheader_button1?.columns
                          ?.ddl_reference_type_code?.column_visibility &&
                          tooglebtn === "NEW_ADMISSION" && (
                            <Grid
                              xs={6}
                              sm={6}
                              md={2.5}
                            >
                              <SelectRF
                                name="ddl_reference_type_code"
                                disabled={
                                  AdmissionDetails?.data?.status ===
                                    "Cancelled" &&
                                    AdmissionDetails?.data?.status === "Released"
                                    ? true
                                    : false
                                }
                                label={
                                  segmentColValues?.tab_common_subheader_button1
                                    ?.columns?.ddl_reference_type_code
                                    ?.column_display_name_1
                                }
                                onChange={async (newValue: string) => {
                                  // newValue explicitly pass — RHF ka getValues()
                                  // isi tick me stale ho sakta hai
                                  await clearAllSegmentField("NOT_ALL", newValue);
                                }}
                              >
                                {getRefTypeList.map(
                                  (x: { value: string; code: string }) => (
                                    <Option key={x?.value} value={x?.code}>
                                      {x?.value}
                                    </Option>
                                  ),
                                )}
                              </SelectRF>
                            </Grid>
                          )}
                        {referenceTypeWatch === "DIRECT" &&
                          segmentColValues?.tab_common_subheader_button1
                            ?.columns?.atc_search_result?.column_visibility && (
                            <Grid
                              xs={12}
                              sm={8}
                              md={tooglebtn !== "NEW_ADMISSION" ? 7.9 : 6.5}
                              lg={tooglebtn !== "NEW_ADMISSION" ? 7.9 : 6.5}
                              ref={refs1.setReference}
                            >
                              <PatientSearchRF
                                apiFn={() => {
                                  return `${ApiBaseAddress}${vGlobalAPIPath}/v1/FDS/fds_patients/GetPatientQuickSearch?org_id=5&installation_id=1&Flag=${patientStatus}`;
                                }}
                                name="atc_search_result"
                                label={
                                  segmentColValues?.tab_common_subheader_button1
                                    ?.columns?.atc_search_result
                                    ?.column_display_name_1
                                }
                                Flag={patientFlag}
                                suggestionData={true}
                                startdisabled={
                                  tooglebtn === "NEW_ADMISSION" ? true : false
                                }
                                disabled={
                                  AdmissionDetails?.data?.status ===
                                    "Cancelled" &&
                                    AdmissionDetails?.data?.status === "Released"
                                    ? true
                                    : false
                                }
                              ></PatientSearchRF>
                            </Grid>
                          )}
                        {referenceTypeWatch === "OPD_CONSULTATION" && (
                          <Grid xs={12}
                            sm={8}
                            md={tooglebtn !== "NEW_ADMISSION" ? 7.9 : 6.5}
                            lg={tooglebtn !== "NEW_ADMISSION" ? 7.9 : 6.5}>
                            <PatientSearchRF
                              apiFn={() => {
                                return `${ApiBaseAddress}${vGlobalAPIPath}/v1/FDS/fds_patients/GetPatientQuickSearch?org_id=5&installation_id=1&reference_number=BOOKING_NUMBER`;
                              }}
                              sx={{ width: "100%" }}
                              name="atc_search_result"
                              label="Booking No"
                              Flag="BOOKING_NUMBER"
                              startdisabled={true}
                              show_booking_no_option={true}
                              top={10}
                              groupingConfig={{
                                is_grouping: false,
                                group_key: "gender",
                                group_name_key: "gender",
                                option_label_key: "patient_name",
                                option_value_key: "patient_id"
                              }}
                            />
                          </Grid>)}
                        {referenceTypeWatch === "CASUALTY" &&
                          segmentColValues?.tab_common_subheader_button1
                            ?.columns?.txt_casualty_reference_number
                            ?.column_display_name_1 && (
                            <Grid
                              xs={12}
                              sm={8}
                              md={tooglebtn !== "NEW_ADMISSION" ? 7.9 : 6.5}
                              lg={tooglebtn !== "NEW_ADMISSION" ? 7.9 : 6.5}
                            >
                              <PatientSearchRF
                                apiFn={() => {
                                  return `${ApiBaseAddress}${vGlobalAPIPath}/v1/FDS/fds_patients/GetPatientQuickSearch?org_id=5&installation_id=1&flag=SUGGEST&reference_number=FOR_CASUALTY`;
                                }}
                                sx={{ width: "100%" }}
                                name="atc_search_result"
                                label={
                                  segmentColValues?.tab_common_subheader_button1
                                    ?.columns?.txt_casualty_reference_number
                                    ?.column_display_name_1
                                }
                                show_casualty={true}
                                Flag="FOR_CASUALTY"
                                startdisabled={true}
                                top={10}

                              />
                            </Grid>
                          )}
                      </Grid>
                    </Stack>

                    {/* isPrintVisible:true to false Changed By Pradum On 13 Jan 2026 due to abdm wasa */}
                    <ButtonContainer
                      P_ButtonSet={{
                        isNewVisible: true,
                        isSaveVisible:
                          patient_detail?.patient_id &&
                            patientId === 0 &&
                            getPermission?.add_allowed
                            ? true
                            : false,
                        isPrintVisible:
                          patientId > 0 && getPermission?.print_allowed_allowed
                            ? true
                            : false,
                        isPrintLoading: sectionProperty?.isprintLoading,
                        isSaveandNewVisible: false,
                        isWhoVisible: patientId > 0 ? true : false,
                        isAuditVisible: patientId > 0 ? true : false,
                        isNewLoading: sectionProperty.isNewLoading,
                        isSaveLoading: sectionProperty.isSavingLoading,
                      }}
                      handleOnSubheaderButtonClick={
                        handleOnSubheaderButtonClick
                      }
                    >
                      {Number(patient_detail?.patient_encounter_id) > 0 && (
                        <Grid
                          sx={{
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "flex-end",
                          }}
                        >
                          {AdmissionDetails?.data?.status &&
                            AdmissionDetails?.data?.status !== "Cancelled" &&
                            AdmissionDetails?.data?.status !== "Released" &&
                            getPermission?.cancel_allowed && (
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
                          {AdmissionDetails?.data?.status === "Cancelled" && (
                            <Tooltip
                              arrow
                              title={AdmissionDetails?.data?.status}
                            >
                              <Chip
                                variant={"soft"}
                                color={
                                  AdmissionDetails?.data?.status === "Cancelled"
                                    ? "danger"
                                    : "warning"
                                }
                                startDecorator={
                                  AdmissionDetails?.data?.status ===
                                    "Cancelled" ? (
                                    <CloseIcon sx={iconSize_13px} />
                                  ) : (
                                    <LogoutIcon
                                      sx={iconSize_13px}
                                      color="info"
                                    />
                                  )
                                }
                              >
                                {AdmissionDetails?.data?.status}
                              </Chip>
                            </Tooltip>
                          )}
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
                                      <DateTimePickerRF
                                        formControlSx={{ "& .MuiInput-root": { width: "100%", }, }}
                                        name="cancel_admission_date"
                                        label={"Cancellation  Addmission Date"}
                                      ></DateTimePickerRF>
                                    </Grid>
                                    <Grid xs={12}>
                                      <AutoCompleteRF<IEmployees1>
                                        name="atc_approved_by"
                                        label={"Approved By"}
                                        rules={{ ...vsCheckAutoComplete("Approved By", true) }}
                                        isRequired={true}
                                        optionList={employeeList?.data ?? []}
                                        getOptionLabel={(option: IEmployees1) => `${option.employee_name}`}
                                        isOptionEqualToValue={(option: IEmployees1, value: IEmployees1) =>
                                          option.employee_name === value.employee_name &&
                                          option?.department_id === value?.department_id
                                        }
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
                                    <Grid md={12}>
                                      <TextAreaRF
                                        name="cancel_admission_note"
                                        label={"Cancellation Admission Notes"}
                                        rules={{ ...vsCheckDiscription("Cancellation Admission Notes") }}
                                        isRequired={true}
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
                                        startDecorator={
                                          <CloseIcon sx={iconSize_15px} />
                                        }
                                      >
                                        {"Dismiss"}
                                      </Button>
                                      <Button
                                        startDecorator={
                                          <DoneIcon sx={iconSize_15px} />
                                        }
                                        onClick={onHandleSubmitClick}
                                        loading={
                                          sectionProperty.isSavingLoading
                                        }
                                      >
                                        {"Ok"}
                                      </Button>
                                    </Grid>

                                    <Grid></Grid>
                                  </Grid>
                                </Card>
                              </div>
                            </FloatingFocusManager>
                          )}
                        </Grid>
                      )}
                    </ButtonContainer>
                  </Stack>
                </ActionContainer>

                <Grid container sx={containerSpacing2CSS}>
                  {sectionProperty.isloading === true ? (
                    <Loader1 msg={"Loading..."}></Loader1>
                  ) : (
                    <>
                      <Grid xs={12}>
                        <LayoutSet2
                          sx={{ height: "unset", margin: "unset" }}
                          expanded={Number(patientId) > 0 ? false : true}
                          title={
                            Number(patient_detail?.patient_id) > 0
                              ? patientsdetail?.patient_name
                              : "Patients Detail"
                          }
                          subtitle={
                            <>
                              {tooglebtn === "ADMITTED_PATIENT" && (
                                <>
                                  {patientsdetail?.admission_number && (
                                    <React.Fragment>
                                      <Tooltip arrow title={"Admission Number"}>
                                        <span style={{ fontWeight: "bold" }}>{patientsdetail?.admission_number}</span>
                                      </Tooltip>
                                      {" "}
                                      ( <Tooltip arrow title={"Admission Date"}>
                                        <span style={{ fontWeight: "bold" }}>{patientsdetail?.admission_date}</span>
                                      </Tooltip>)
                                    </React.Fragment>
                                  )}

                                  {patientsdetail?.customer_number && (
                                    <>
                                      {" | "}
                                      <Tooltip arrow title={"Company Name"}>
                                        <Typography>
                                          <span style={{ fontWeight: "bold" }}>{patientsdetail?.customer_name}</span>
                                          {" "}
                                          (<span style={{ fontWeight: "bold" }}>{patientsdetail?.customer_number}</span>)
                                        </Typography>
                                      </Tooltip>

                                    </>
                                  )}

                                  {patientsdetail?.bed_number && (
                                    <>
                                      {" | "}
                                      <Tooltip arrow title={"Bed Number ( Category )"}>
                                        <Typography>
                                          <span style={{ fontWeight: "bold" }}>{patientsdetail?.bed_number}</span>
                                          {" "}
                                          (<span style={{ fontWeight: "bold" }}>{patientsdetail?.facility_name}</span>)
                                        </Typography>

                                      </Tooltip>

                                    </>
                                  )}

                                </>
                              )}

                              {tooglebtn === "NEW_ADMISSION" && referenceTypeWatch === "CASUALTY" && (
                                <Typography>
                                  {patientsdetail?.registration_number && (
                                    <Tooltip
                                      arrow
                                      title={"Registration Number"}
                                    >
                                      <span>
                                        {patientsdetail?.registration_number}
                                      </span>
                                    </Tooltip>
                                  )}
                                  {patientsdetail?.registration_date_with_time && (
                                    <>
                                      {" | "}
                                      <Tooltip
                                        arrow
                                        title={"Registration Date"}
                                      >
                                        <span>
                                          {
                                            patientsdetail?.registration_date_with_time
                                          }
                                        </span>
                                      </Tooltip>
                                    </>
                                  )}
                                </Typography>
                              )}
                              {tooglebtn === "NEW_ADMISSION" && referenceTypeWatch === "CASUALTY" && (
                                <Typography>
                                  {patientsdetail?.casual_number && (
                                    <Tooltip
                                      arrow
                                      title={"Casualty Number"}
                                    >
                                      <span>
                                        {patientsdetail?.casual_number}
                                      </span>
                                    </Tooltip>
                                  )}
                                  {patientsdetail?.dt_casualty_date && (
                                    <>
                                      {" | "}
                                      <Tooltip
                                        arrow
                                        title={"Casualty Date"}
                                      >
                                        <span>
                                          {patientsdetail?.dt_casualty_date ? isParseDateFormatter(new Date(patientsdetail?.dt_casualty_date), GlobalDateTimeFormat()) : ""}
                                        </span>
                                      </Tooltip>
                                    </>
                                  )}
                                </Typography>
                              )}
                              {(tooglebtn === "DISCHARGED_PATIENT" ||
                                AdmissionDetails?.data?.status ===
                                "Cancelled") && (
                                  <Typography>
                                    {patientsdetail?.admission_number && (
                                      <Tooltip arrow title={"Admission Number"}>
                                        <span>
                                          {patientsdetail?.admission_number}
                                        </span>
                                      </Tooltip>
                                    )}
                                    {patientsdetail?.customer_type && (
                                      <>
                                        {" | "}
                                        <Tooltip arrow title={"Sponsor Name"}>
                                          <span>
                                            {patientsdetail?.customer_type}
                                          </span>
                                        </Tooltip>
                                      </>
                                    )}

                                    {patientsdetail?.in_time && (
                                      <>
                                        {" | "}
                                        <Tooltip arrow title={"Admission Date"}>
                                          <span>
                                            {isParseDateFormatter(
                                              (patientsdetail?.in_time as unknown) as Date,
                                              GlobalDateTimeFormat(),
                                            )}
                                          </span>
                                        </Tooltip>
                                      </>
                                    )}
                                    {patientsdetail?.billing_number && (
                                      <>
                                        {" | "}
                                        <Tooltip arrow title={"Billing Number"}>
                                          <span>
                                            {patientsdetail?.billing_number}
                                          </span>
                                        </Tooltip>
                                      </>
                                    )}

                                    {patientsdetail && (
                                      <div>
                                        {""}
                                        {patientsdetail.customer_code && (
                                          <Tooltip arrow title="Sponsor Code">
                                            <span>
                                              {patientsdetail.customer_code}
                                            </span>
                                          </Tooltip>
                                        )}
                                        {patientsdetail.out_time && (
                                          <>
                                            {" | "}
                                            <Tooltip arrow title="Discharge Date">
                                              <span>
                                                {isParseDateFormatter(
                                                  (patientsdetail?.out_time as unknown) as Date,
                                                  GlobalDateTimeFormat(),
                                                )}
                                              </span>
                                            </Tooltip>
                                          </>
                                        )}
                                        {patientsdetail.ip_number && (
                                          <>
                                            {" | "}
                                            <Tooltip arrow title="IP Number">
                                              <span>
                                                {patientsdetail.ip_number}
                                              </span>
                                            </Tooltip>
                                          </>
                                        )}
                                      </div>
                                    )}
                                  </Typography>
                                )}
                            </>
                          }
                          widgetIcon={
                            patientsdetail ? (
                              patient_detail?.gender?.toUpperCase() ===
                                "MALE" ||
                                patientsdetail?.gender?.toUpperCase() ==
                                "MALE" ? (
                                <SVG_Male_Icon fontColor="#077263" />
                              ) : patient_detail?.gender.toUpperCase() ===
                                "FEMALE" ||
                                patientsdetail?.gender?.toUpperCase() ==
                                "FEMALE" ? (
                                <SVG_Female_Icon fontColor="#077263" />
                              ) : !patient_detail?.gender ||
                                !patientsdetail?.gender ? (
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
                            ) : null
                          }
                        >
                          {tooglebtn === "ADMITTED_PATIENT" && (
                            <Fds_patient_admitted_details_segment1
                              patient_id={
                                Number(patient_detail?.patient_id) ?? 0
                              }
                              patient_encounter_id={Number(
                                patient_detail?.patient_encounter_id,
                              )}
                              handleGetpatientDetail={handleGetpatientDetail}
                            ></Fds_patient_admitted_details_segment1>
                          )}
                          {tooglebtn === "NEW_ADMISSION" && referenceTypeWatch === "DIRECT" && (
                            <Fds_patient_registration_details_segment1
                              patient_id={Number(patient_detail?.patient_id)}
                              ssn_number=""
                              handleGetpatientDetail={handleGetpatientDetail}
                            ></Fds_patient_registration_details_segment1>
                          )}
                          {tooglebtn === "NEW_ADMISSION" && referenceTypeWatch === "CASUALTY" && (
                            <Dms_casuality_detail_template
                              casualty_patient_detail_id={Number(patient_detail?.casualty_patient_detail_id)}

                              handleGetpatientDetail={handleGetpatientDetail}
                            ></Dms_casuality_detail_template>
                          )}
                          {(tooglebtn === "DISCHARGED_PATIENT" ||
                            AdmissionDetails?.data?.status === "Cancelled") && (
                              <Fds_patient_discharged_details_segment
                                patient_id={Number(patient_detail?.patient_id)}
                                patient_encounter_id={Number(
                                  patient_detail?.patient_encounter_id,
                                )}
                                handleGetpatientDetail={handleGetpatientDetail}
                              ></Fds_patient_discharged_details_segment>
                            )}
                        </LayoutSet2>
                      </Grid>
                      {segmentColValues?.tab_addmission_details
                        ?.tab_visibility &&
                        Number(patient_detail?.patient_id) > 0 &&
                        tabAdmissionViewAllowed && (
                          <Grid xs={12}>
                            <Hcs_patient_admission_details_segment
                              tab_addmission_details={
                                segmentColValues?.tab_addmission_details
                              }
                              tab_additional_details={
                                segmentColValues?.tab_additional_details
                              }
                              ref={AdmissionDetailsRef}
                              mAdmissionDetails={mAdmissionDetails}
                              handleOnUpadte={updateAdmissionDetail}
                              patient_encounter_id={patientId}
                              admissionloading={
                                sectionProperty?.isAdmissionLoading
                              }
                              tooglebtn={tooglebtn}
                              HandleSpecilization={HandleSpecilization}
                              patient_detail={patient_detail}
                              segment_permission={props?.userPermission}
                              patientsdetail={
                                patientsdetail as IPatientAdmissionBillingDetails
                              }
                              profileMap={profileMap}
                            ></Hcs_patient_admission_details_segment>
                          </Grid>
                        )}
                      {segmentColValues?.tab_multiple_doctor?.tab_visibility &&
                        Number(patient_detail?.patient_id) > 0 &&
                        tabMultipleDoctorViewAllowed && (
                          <Grid xs={12}>
                            <Hcs_patient_multiple_doc_segment
                              tab_multiple_doctor={
                                segmentColValues?.tab_multiple_doctor
                              }
                              tab_addmission_details={
                                segmentColValues?.tab_addmission_details
                              }
                              ref={multipleDoctorRef}
                              doctorlist={AdmissionDetails?.data?.employeeList}
                              status={AdmissionDetails?.data?.status ?? ""}
                              patientId={patientId}
                              handleOnUpadte={updateMultipleDoctor}
                              ismultidoctor={
                                sectionProperty?.ismultidoctorloading
                              }
                              mAdmissionDetails={mAdmissionDetails}
                              segment_permission={props?.userPermission}
                            ></Hcs_patient_multiple_doc_segment>
                          </Grid>
                        )}
                      {segmentColValues?.tab_attendant_details
                        ?.tab_visibility &&
                        Number(patient_detail?.patient_id) > 0 &&
                        tabAttendantViewAllowed && (
                          <Grid xs={12}>
                            <Hcs_patient_admission_attendant_segment
                              tab_attendant_details={
                                segmentColValues?.tab_attendant_details
                              }
                              ref={AttendantDetailsRef}
                              mAttendantDetails={mAttendantDetails}
                              patientsdetail={
                                patientsdetail as IPatientAdmissionBillingDetails
                              }
                              patientId={patientId}
                              handleOnUpadte={updateattendant}
                              attendantloading={
                                sectionProperty?.isattendantloading
                              }
                              segment_permission={props?.userPermission}
                            ></Hcs_patient_admission_attendant_segment>
                          </Grid>
                        )}
                      {Number(patient_detail?.patient_id) > 0 && (
                        <Grid xs={12}>
                          <Tabs
                            value={selectedListTab}
                            onChange={handleTabChange}
                            variant="outlined"
                            aria-label="Pricing plan"
                            sx={{
                              ...tabSx,
                              display: "flex",
                              justifyContent: "space-between",
                              "--Tabs-spacing": "0.2rem",
                            }}
                          >
                            <TabList
                              sx={{
                                borderRadius: 5,
                                p: 0,
                                mb: 0.3,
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
                              }}
                            >

                              {segmentColValues?.tab_bed_history
                                ?.tab_visibility &&
                                tabbedHistoryViewAllowed && (
                                  <Tab
                                    disableIndicator
                                    variant="soft"
                                    sx={{ flexGrow: 1 }}
                                    disabled={
                                      AdmissionDetails?.data?.status ===
                                      "Cancelled" &&
                                      AdmissionDetails?.data?.status ===
                                      "Released"
                                    }
                                  >
                                    {
                                      segmentColValues?.tab_bed_history
                                        ?.tab_display_name_1
                                    }
                                  </Tab>
                                )}
                              {segmentColValues?.tab_dues?.tab_visibility && tabDuesViewAllowed && patientId > 0 && (
                                <Tab
                                  disableIndicator
                                  variant="soft"
                                  sx={{ flexGrow: 1 }}
                                  disabled={
                                    AdmissionDetails?.data?.status === "Cancelled" &&
                                    AdmissionDetails?.data?.status === "Released"
                                  }
                                >
                                  {"Dues Notes"}
                                </Tab>)}
                            </TabList>
                            {segmentColValues?.tab_bed_history
                              ?.tab_visibility &&
                              tabbedHistoryViewAllowed && (
                                <TabPanel value={0} sx={{ p: 0 }}>
                                  <Grid xs={12}>
                                    <Hcs_patient_admission_bed_attendant_history_segment
                                      ref={historyRef}
                                      tab_bed_history={
                                        segmentColValues?.tab_bed_history
                                      }
                                      patientId={Number(patientId)}
                                    />
                                  </Grid>
                                </TabPanel>
                              )}
                            {segmentColValues?.tab_dues?.tab_visibility && tabDuesViewAllowed && patientId > 0 && (
                              <TabPanel value={1} sx={{ p: 0, }}>

                                <Grid xs={12}>
                                  <Hcs_patient_admission_dues_notes_segment
                                    tab_dues={segmentColValues?.tab_dues}
                                    patientId={patientId}
                                    patient_id={Number(patient_detail?.patient_id ?? 0)}
                                    billing_header_id={Number(AdmissionDetails?.data?.billing_header_id ?? 0)}
                                    SessionUser={SessionUser}
                                    ref={duesRefData}
                                  />
                                </Grid>

                              </TabPanel>
                            )}
                          </Tabs>
                        </Grid>
                      )}
                    </>
                  )}
                </Grid>
                {showConfirm && (
                  <FloatingFocusManager context={context1} modal={false}>
                    <div
                      style={{
                        zIndex: 999,
                        ...floatingStyles1,
                        width: "250px",
                      }}
                      ref={refs1.setFloating}
                      {...getFloatingProps1()}
                    >
                      <Card
                        variant="soft"
                        color="primary"
                        sx={{
                          zIndex: 1,
                          display: "flex",
                          justifyContent: "center",
                        }}
                      >
                        <FloatingArrow
                          fill="#c7dff7"
                          ref={arrowRef1}
                          context={context1}
                        />
                        <CardContent orientation="vertical">
                          <CardContent>
                            <Typography level="title-sm">
                              This patients is Already admitted, Would you like
                              to show this Admitted patients Detail?
                            </Typography>
                          </CardContent>
                        </CardContent>
                        <CardActions
                          sx={{
                            display: "flex",
                            justifyContent: "space-between",
                          }}
                        >
                          <Button
                            size="sm"
                            onClick={() => {
                              handleDismiss();
                            }}
                            variant="soft"
                            color="danger"
                            startDecorator={<CloseIcon fontSize="small" />}
                            title={"No"}
                          >
                            No{" "}
                          </Button>

                          <Button
                            size="sm"
                            startDecorator={<DoneIcon fontSize="small" />}
                            title={"Yes"}
                            onClick={() => {
                              handleConfirm();
                            }}
                          >
                            {" "}
                            Yes{" "}
                          </Button>
                        </CardActions>
                      </Card>
                    </div>
                  </FloatingFocusManager>
                )}
              </Stack>
            </ErrorBoundary >
            <NavigatorContainer>
              <ErrorBoundary fallback={<div>Something went wrong...!</div>}>
                <Hcs_patient_admission_navigator_segment
                  sectionProperty={sectionProperty.isNavigator}
                  checkSelected={checkSelected}
                  patientId={Number(patientId)}

                ></Hcs_patient_admission_navigator_segment>
              </ErrorBoundary>
            </NavigatorContainer>
          </Stack >
        </Box >
      )
      }
    </FormProvider >
  );
};

export default React.memo(HCS_patient_admission_form_section);
HCS_patient_admission_form_section.displayName =
  "HCS_patient_admission_form_section";