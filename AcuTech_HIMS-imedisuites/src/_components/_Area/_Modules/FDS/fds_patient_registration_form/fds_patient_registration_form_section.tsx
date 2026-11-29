"use client";
import * as React from "react";
import Fds_patient_registration_form_patient_details_segment from "./fds_patient_registration_form_patient_details_segment";
import {
  Box,
  Button,
  Chip,
  Divider,
  Grid,
  IconButton,
  Option,
  Stack,
  Tooltip,
} from "@mui/joy";
import Fds_patient_registration_form_address_details_segment, {
  IDefaultField,
} from "./fds_patient_registration_form_address_details_segment";
import Fds_patient_registration_form_document_details_segment from "./fds_patient_registration_form_document_details_segment";
import { GetUserFormRuleEP } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/SYM_FormsRulesWEB";
import { useQuery } from "@tanstack/react-query";
import {
  IRegFilterOption,
  IRegistrationFormTabs,
} from "./IRegistrationFormRules";
import CommonSubheaderButton1, {
  buttonCodes,
} from "../../../../_Layouts/CommonSubheaderButton1";
import {
  IAdditionalDetailsRef,
  IAddressDetailsRef,
  IChargeDetailRef,
  IDocumentDetailsRef,
  IJSONPatient,
  INavRef,
  IPatientDetailsRef,
  IPatientIds,
  IRegistrationDocumentType,
  IRegistrationPermission,
} from "./IRegistrationForm";
import { iconSize_15px } from "@acutech_appearance/iconSize";
import FDS_patient_registration_form_additional_details_segment from "./fDS_patient_registration_form_additional_details_segment";
import { FormProvider, useForm } from "react-hook-form";
import Fds_patient_registration_charge_form_segment from "./fds_patient_registration_charge_form_segment";
import {
  containerSpacing2CSS,
  gridItemCenter1CSS,
  headerBoxFluid1CSS,
  headerStackFluid1CSS,
  headerStackFluid2CSS,
} from "@acutech_appearance/customStyle";
import { SxProps } from "@mui/joy/styles/types";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";
import HeaderContainer from "../../../_Containers/HeaderContainer";
import {
  containerSpacing1CSS,
  toggleButton1CSS,
} from "@acutech_appearance/customStyle";
import ActionContainer from "../../../_Containers/ActionContainer";
import ButtonContainer from "../../../_Containers/ButtonContainer";
import ToggleButtonGroupRF from "@acutech_lib/ToggleButtonGroupRF";
import { ErrorBoundary } from "react-error-boundary";
import Loader1 from "../../../../_Layouts/Loader1";

import { v4 as uuidv4 } from "uuid";
import ReplayIcon from "@mui/icons-material/Replay";
import NavigatorContainer, {
  AppNavSample,
} from "../../../_Containers/NavigatorContainer";
import { CustomPageLoadError } from "@acutech_utils/uErrors/CustomPageLoadError";
import {
  GetPatientListDetailsEP,
  InsertUpdateConsultationEP,
  InsertUpdateRegistrationEP,
} from "@acutech_WEP_FORMS/FDS/fds_patientsWEB/fds_patientsWEB";
import { toast } from "react-toastify";
import Fds_patient_registration_nav_sgm from "./fds_patient_registration_nav_sgm";
import Fds_patient_abha_details_seg from "./fds_patient_abha_details_seg";
import { IABDMForm } from "./fds_patient_abdm_details_form_seg";
import Fds_import_data_popup_seg from "./fds_import_data_popup_seg";
import InputRF from "@acutech_lib/InputRF";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import SelectRF from "@acutech_lib/SelectRF";
import { GetPriceDetailAgainstItemEP } from "@acutech_WEP_GLOBAL/BMS/bms_item_price_listWEB/bms_item_price_listWEB";
import { GetProfileValuesEP } from "@acutech_WEP_GLOBAL/SYM/sym_profilesWEB/sym_profilesWEB";
import { GetUserPermissionEP } from "@acutech_WEP_GLOBAL/SYM/sym_user_permissionsWEB/sym_user_permissionsWEB";
import { format } from "date-fns";
import { IPermissionData } from "@acutech_WEP_GLOBAL/SYM/sym_user_permissionsWEB/Isym_user_permissionsWEB";
import Fds_consultation_seg from "./fds_patient_registration_consultation_seg";
import { ICustomer } from "@acutech_WEP_GLOBAL/BMS/bms_customersWEB/Ibms_customersWEB";
import Fds_patient_admission_seg from "./fds_patient_admission_seg";
import { GetPatientRegistrationDetailReportEP } from "@acutech_WEP/Report/FDS/fds_patientsWEB/fds_patientsWEB";
import { Router } from "next/router";
import { useRouter } from "next/navigation";
import ReceiptLongIcon from "@mui/icons-material/ReceiptLong";
import { useBackdrop } from "@acutech_LAYOUTS/BackdropProvider";

import Fds_patient_registration_consultation_seg from "./fds_patient_registration_consultation_seg";
import { toSqlDateTime } from "@acutech_utils/appConstants";
import Fds_opd_advance_booking_seg from "./fds_opd_advance_booking_seg";
import { InsertUpdateAdvanceBookingEP } from "@acutech_WEP_FORMS/EMR/emr_employee_advance_bookingWEB/emr_employee_advance_bookingWEB";
import SwitchRF from "@acutech_lib/SwitchRF";

interface IProps {
  showPatientDetails?: boolean;
  showAddressDetails?: boolean;
  showAdditionalDetails?: boolean;
  showDocumentDetails?: boolean;
  showButtonBar?: boolean;
  patient_id?: number;
  registration_id?: string;

  userPermission: IPermissionData | undefined;
  type?: string;
  patient_encounter_id?: number;
}
export interface IConsultationRef {
  getData(): {
    params: any;
    chargeJSONData: any[];
    payment1jsons: any;
    payment2jsons: any;
    isValid: boolean;
  };
  refresh: () => Promise<void>;
  updateData(): {
    params: any;
    payment1jsons: any;
    payment2jsons: any;
    isValid: boolean;
  };
  crearAll(): boolean;
}
interface IAdvanceRef {
  crearAll(): boolean;
  getData(): {
    params: any;
    payment1jsons: any;
    payment2jsons: any;
    chargeJSONData: any[];
  };
}
interface IDefaultValue {
  swt_is_registration_charge?: boolean;
  swt_registration_with_addmission?: boolean;
  ddl_regis_type: string;
  ddl_additional_type: string;
  txt_abha_no: string;
}

const defaultValue: IDefaultValue = {
  swt_is_registration_charge: false,
  swt_registration_with_addmission: false,
  ddl_regis_type: "REGISTRATION",
  ddl_additional_type: "REGISTRATION_ONLY",
  txt_abha_no: "",
};

interface ITabList {
  tab_name: string;
  address_details: [];
  additional_setails: [];
  document_details: [];
}
let count = 0;
const FDS_patient_registration_form_section = ({
  showPatientDetails = true,
  showAddressDetails = true,
  showAdditionalDetails = true,
  showDocumentDetails = true,
  showButtonBar = true,
  ...props
}: IProps) => {
  const router = useRouter();
  const backdrop = useBackdrop();

  const { SessionUser, isAuthLoading } = useCheckAuthentication();
  const patientDetailsRef = React.useRef<IPatientDetailsRef>(null);
  const addressDetailsRef = React.useRef<IAddressDetailsRef>(null);
  const additionalDetailsRef = React.useRef<IAdditionalDetailsRef>(null);
  const documentDetailsRef = React.useRef<IDocumentDetailsRef>(null);
  const chargeDetailsRef = React.useRef<IChargeDetailRef>(null);
  const consultationRef = React.useRef<IConsultationRef>(null);
  const advanceRef = React.useRef<IAdvanceRef>(null);
  const [sectionProperty, setSectionProperties] = React.useState({
    isNewLoading: false,
    isSavingLoading: false,
    sectionKey: uuidv4(),
  });

  const formMethods = useForm<IDefaultValue>({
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

  const isRegistrationChargeWatch = watch("swt_is_registration_charge");
  const [patientIds, setPatientIds] = React.useState<IPatientIds>({
    patient_id: props?.patient_id ?? 0,
    registration_id: props?.registration_id ?? "",
  });

  React.useEffect(() => {
    if (
      props?.patient_id &&
      props?.registration_id &&
      props?.patient_id !== 0 &&
      props?.registration_id !== ""
    ) {
      setPatientIds({
        patient_id: props?.patient_id,
        registration_id: props?.registration_id,
      });
    }
  }, [props?.patient_id, props?.registration_id]);

  const [abdmData, setAbdmData] = React.useState<IABDMForm>();
  const handleABDMData = React.useCallback((data: IABDMForm) => {
    setAbdmData(data);
  }, []);
  const {
    isLoading: isFormLoading,
    error: formError,
    data: formData,
    isFetching: isFormFetching,
    isError: isFormError,
    isRefetching: isFormRefetching,
    refetch,
  } = useQuery({
    queryKey: ["RegistrationFormDataQuery", sectionProperty.sectionKey],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      let res = await GetUserFormRuleEP("fds_patient_registration_form");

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
      "fds_patient_registration_form_section",
      null,
      "System error message",
      "Custom",
      "Oh no! Something went wrong.",
    );
  }

  const getPermission: IRegistrationPermission = React.useMemo(() => {
    return {
      add_allowed: props?.userPermission?.add_allowed ?? false,
      update_allowed: props?.userPermission?.update_allowed ?? false,
      delete_allowed: props?.userPermission?.delete_allowed ?? false,
      print_allowed_allowed: props?.userPermission?.print_allowed ?? false,
    };
  }, [props?.userPermission]);

  const segmentColValues: IRegistrationFormTabs | undefined =
    React.useMemo(() => {
      const segmentValues: IRegistrationFormTabs = {};

      if (!isFormError && formData) {
        for (const [key, value] of Object.entries(formData)) {
          if (Array.isArray(value)) {
            for (const f_tabs of value) {
              segmentValues[
                f_tabs.tab_internal_control_id as unknown as "tba_registration_form_patient_details"
              ] = f_tabs;

              for (const c_tabs of Object.entries(f_tabs)) {
                var ccl = new Map();
                if (Array.isArray(c_tabs[1])) {
                  for (const f_ccl of c_tabs[1]) {
                    ccl.set(f_ccl.column_internal_control_id, f_ccl);
                  }
                  if (segmentValues) {
                    segmentValues[
                      f_tabs?.tab_internal_control_id as unknown as "tba_registration_form_patient_details"
                    ]!.columns = Object.fromEntries(ccl);
                  }
                }
              }
            }
          }
        }

        return {
          ...(segmentValues as IRegistrationFormTabs),
          column_form_rule_id: formData?.column_form_rule_id as Number,
          form_name: formData?.form_name as string,
          display_name: formData?.display_name as string,
        } as IRegistrationFormTabs;
      }
    }, [formData]);
  const regTypeList = React.useMemo(() => {
    const fvalue =
      segmentColValues?.tab_registration_form_section?.columns
        ?.tgl_registration_type?.column_filter_values;
    console.log("fvalue---", fvalue);
    const filterOption: IRegFilterOption[] =
      fvalue && fvalue !== "" ? JSON.parse(fvalue) : undefined;
    return filterOption;
  }, [
    segmentColValues?.tab_registration_form_section?.columns
      ?.tgl_registration_type,
  ]);
  const addData = React.useMemo(() => {
    const fvalue =
      segmentColValues?.tab_registration_form_section?.columns
        ?.ddl_additional_type?.column_filter_values;
    console.log("fvalue", fvalue);
    const filterOption: { label: string; value: string }[] =
      fvalue && fvalue !== "" ? JSON.parse(fvalue) : undefined;
    return filterOption;
  }, [
    segmentColValues?.tab_registration_form_section?.columns
      ?.ddl_additional_type,
  ]);

  React.useEffect(() => {
    if (regTypeList && regTypeList?.length > 0) {
      setValue("ddl_regis_type", regTypeList[0]?.value);
    }
  }, [regTypeList]);

  const {
    isLoading: isPatientDataLoading,
    data: patientDetailsData,
    error: patientDataError,
    isFetching: ispatientDataFetching,
    isError: isPatientDataError,
    isRefetching: isPatientDataRefetching,
    refetch: refetchPatientData,
  } = useQuery({
    queryKey: [
      "fds_patients_registration_detailsKey",
      patientIds,
      props?.patient_id,
    ],
    queryFn: async () => {
      const vValues = getValues();
      return await GetPatientListDetailsEP(
        null,
        "DETAILS",
        patientIds.patient_id ?? 0,
        patientIds?.registration_id ?? "",
        "",
        "",
        "",
        true,
        "",
      );
    },
  });
  const getUrl = async () => {
    let Pdfdata = await GetPatientRegistrationDetailReportEP({
      web_page_url: window.location.pathname.substring(1),
      patient_id: patientIds?.patient_id ?? 0,
      web_page_id: 0,
      report_code: "REGISTRATION_PRINT",
      argument_one: "",
      flag: "",
      user_id: 0,
      status: true,
      session_id: "",
      language_id: 0,
      org_id: 5,
      installation_id: 1,
      json_filter: "",
      location_id: 0,
    });

    return URL.createObjectURL(Pdfdata.body as Blob);
  };
  // const {
  //   isLoading: ispatientReportDataLoading,
  //   data: patientReportData,
  //   error: patientReportDataError,
  //   isFetching: ispatientReportDataFetching,
  //   isError: ispatientReportDataError,
  //   isRefetching: isPatientReportDataRefetching,
  //   refetch: refetchPatientReportData,
  // } = useQuery({
  //   queryKey: [
  //     "GetPatientRegistrationDetailReport",
  //     patientIds,
  //     props?.patient_id,
  //   ],
  //   queryFn: async () => {
  //     const vValues = getValues();
  //     return await GetPatientRegistrationDetailReportEP(
  //       window.location.pathname.substring(1),
  //       patientIds?.patient_id,
  //       0,
  //       "REGISTRATION_PRINT",
  //       "",
  //       "",
  //       1,
  //       true,
  //       "",
  //       0,
  //       5,
  //       1,
  //       "",
  //       0,
  //     );
  //   },
  // });

  const [regDate, setRegDate] = React.useState("");
  console.log("regDate--1", regDate);
  const RegeDateCallback = React.useCallback((date: string) => {
    setRegDate(date);
  }, []);
  const {
    isLoading: isPriceDetailAgainstItemLoading,
    data: PriceDetailAgainstItemData,
    error: PriceDetailAgainstItemError,
    isFetching: isPriceDetailAgainstItemFetching,
    isError: isPriceDetailAgainstItemError,
    isRefetching: isPriceDetailAgainstItemRefetching,
    refetch: refetchPriceDetailAgainstItemData,
  } = useQuery({
    queryKey: [
      "fds_patients_registration_detailsPriceDetailAgainstItemKey",
      regDate,
    ],
    queryFn: async () => {
      return await GetPriceDetailAgainstItemEP("", "REG001", regDate, true);
    },
  });

  const {
    isLoading: isprofileValueLoading,
    error: profileValueerror,
    data: profileValueData,
    isFetching: isprofileValueFetching,
    isError: isprofileValueError,
    refetch: profileValueref,
  } = useQuery({
    queryKey: ["REG_REGISTRATION_CHARGE"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      return await GetProfileValuesEP("REG_REGISTRATION_CHARGE", true, 5, 1);
    },
  });

  const regiseWatch = watch("ddl_regis_type");
  const [spouseName, setSpouseName] = React.useState("");
  const spouseCallback = React.useCallback((spouse: string) => {
    setSpouseName(spouse);
  }, []);
  const [clearCheck, setClearCheck] = React.useState(false);
  const [abhaModelOpen, setAbhaModelOpen] = React.useState(false);
  React.useEffect(() => {
    if (
      regiseWatch === "WITH_ABHA" &&
      regTypeList &&
      regTypeList[0]?.value !== "WITH_ABHA"
    ) {
      setAbhaModelOpen(true);
    }
  }, [regiseWatch]);
  const handleAbhaOpen = () => {
    setAbhaModelOpen(true);
  };
  const handleAbhaClose = () => {
    setAbhaModelOpen(false);
  };
  const navRef = React.useRef<INavRef>(null);
  const refechNavigator = async () => {
    await navRef?.current?.refresh();
  };
  const [refId, setRefId] = React.useState("");
  const referenceCallback = React.useCallback((ref_id: string) => {
    setRefId(ref_id);
  }, []);
  const patientRefId = uuidv4();
  const [abhaNo, setAbhaNo] = React.useState("");
  React.useEffect(() => {
    if (abdmData && abdmData?.txt_abha_num) {
      setAbhaNo(abdmData?.txt_abha_num);
    }
  }, [abdmData]);

  const onHandleItemClick = React.useCallback(
    (patient_id: number, ssn: string) => {
      setPatientIds({ patient_id: patient_id, registration_id: ssn });
      refetchPatientData();
    },
    [],
  );
  React.useEffect(() => {
    if (abdmData?.patient_id && abdmData?.txt_reg_no) {
      setPatientIds({
        patient_id: abdmData?.patient_id,
        registration_id: abdmData?.txt_reg_no,
      });
    }
  }, [abdmData?.txt_reg_no, abdmData?.patient_id]);

  React.useEffect(() => {
    if (
      patientDetailsData &&
      patientDetailsData?.data &&
      patientDetailsData?.data[0]?.txt_abha_num
    ) {
      setValue("txt_abha_no", patientDetailsData?.data[0]?.txt_abha_num);
    }
  }, [patientDetailsData]);
  console.log("customer_code---1", patientIds, abdmData);
  React.useEffect(() => {
    if (patientDetailsData?.data) {
      setPatientAction("");
    }
  }, [patientDetailsData]);
  const addType = watch("ddl_additional_type");
  const onHandleSaveButton = async () => {
    let pId = 0;

    setSectionProperties((prev) => ({
      ...prev,
      isSavingLoading: true,
    }));
    const watchRegisterWith = watch("ddl_regis_type");

    const patientDetails1 = await patientDetailsRef.current?.getData();
    const consultaionData = await consultationRef?.current?.getData();

    const patientDetails = patientDetails1?.params;
    console.log("consultaionData----", consultaionData);
    if (patientDetails1?.isValid === true) {
      setSectionProperties((prev) => ({
        ...prev,
        isSavingLoading: false,
      }));
      return;
    }
    if (
      patientDetails?.txt_father_name === "" &&
      patientDetails?.txt_mother_name === "" &&
      patientDetails?.txt_spouse_name === ""
    ) {
      toast.error("Please enter Father's Name | Mother's Name | Spouse Name");
      setSectionProperties((prev) => ({
        ...prev,
        isSavingLoading: false,
      }));
      return;
    }
    if (patientDetails?.txt_middle_name) {
      const aName = patientDetails.txt_middle_name.trim();

      if (!/[a-zA-Z]/.test(aName)) {
        toast.error("Please enter a correct middle name.");
        setSectionProperties((prev) => ({
          ...prev,
          isSavingLoading: false,
        }));
        return;
      }
    }
    if (patientDetails?.txt_last_name) {
      const aName = patientDetails.txt_last_name.trim();

      if (!/[a-zA-Z]/.test(aName)) {
        toast.error("Please enter a correct last name.");
        setSectionProperties((prev) => ({
          ...prev,
          isSavingLoading: false,
        }));
        return;
      }
    }
    if (patientDetails?.txt_father_name) {
      const fatherName = patientDetails.txt_father_name.trim();

      if (!/[a-zA-Z]/.test(fatherName)) {
        toast.error("Please enter a correct father's name.");
        setSectionProperties((prev) => ({
          ...prev,
          isSavingLoading: false,
        }));
        return;
      }
    }
    if (patientDetails?.txt_mother_name) {
      const aName = patientDetails.txt_mother_name.trim();

      if (!/[a-zA-Z]/.test(aName)) {
        toast.error("Please enter a correct mother's name.");
        setSectionProperties((prev) => ({
          ...prev,
          isSavingLoading: false,
        }));
        return;
      }
    }
    if (patientDetails?.txt_spouse_name) {
      const aName = patientDetails.txt_spouse_name.trim();

      if (!/[a-zA-Z]/.test(aName)) {
        toast.error("Please enter a correct spouse's name.");
        setSectionProperties((prev) => ({
          ...prev,
          isSavingLoading: false,
        }));
        return;
      }
    }

    const tglKey = getValues();
    if (
      watchRegisterWith === "WITH_ABHA" &&
      patientDetails?.swt_is_abha_verified === false
    ) {
      toast.error("Please Verify With ABHA First Then Save!");
      setSectionProperties((prev) => ({
        ...prev,
        isSavingLoading: false,
      }));
      return;
    }
    const chargeDetailsdata = await chargeDetailsRef?.current?.getData();
    const chargeDetails = chargeDetailsdata?.params;
    console.log("chargeDetails====", chargeDetails);
    const chargeDetailsData = {
      reference_id: uuidv4(),
      is_registration_charge:
        chargeDetails?.is_registration_charge === true
          ? true
          : addType === "OPD_ADVANCE_BOOKING",
      item_id: chargeDetails?.item_id,
      item_code: chargeDetails?.item_code,
      item_name: chargeDetails?.item_name,
      price_amount: Number(chargeDetails?.price_amount) ?? 0,
      is_applicable: chargeDetails?.is_applicable ?? true,
      price_list_id: chargeDetails?.price_list_id,
      is_overwrite_allowed: chargeDetails?.is_overwrite_allowed,
      sequence_number: chargeDetails?.sequence_number,
      // item_display_name: "Registration Charge",
      bill_on_registration: true,

      patient_reference_id: patientRefId,
      status: chargeDetails?.status,
      receipt_mode_id: chargeDetails?.receipt_mode_id ?? 0,
      receipt_mode: chargeDetails?.receipt_mode ?? "",
      txt_transaction_number: chargeDetails?.txt_transaction_number ?? "",
      txt_card_number: chargeDetails?.txt_card_number,
      txt_cheque_number: chargeDetails?.txt_cheque_number ?? "",
      txt_demand_draft_number: "",
      dt_cheque_date: chargeDetails?.dt_cheque_date
        ? new Date(chargeDetails?.dt_cheque_date)
        : "",
      dt_demand_draft_date: "",
      txt_bank_name: chargeDetails?.txt_bank_name ?? "",
      txt_branch_name: chargeDetails?.txt_branch_name ?? "",
      txt_upi_id: chargeDetails?.txt_upi_id ?? "",
      dt_expiry_date: chargeDetails?.dt_expiry_date ?? "",
      ddl_deposite_to_id: chargeDetails?.ddl_deposite_to_id ?? 0,
    };

    const chargePay1 = {
      reference_id: uuidv4(),
      patient_reference_id: patientRefId,
      txt_price_amount_1: Number(
        chargeDetailsdata?.payment1jsons?.txt_price_amount_1 ?? 0,
      ),
      ...chargeDetailsdata?.payment1jsons,
    };
    const chargePay2 = {
      reference_id: uuidv4(),
      patient_reference_id: patientRefId,
      txt_price_amount_2: Number(
        chargeDetailsdata?.payment1jsons?.txt_price_amount_2 ?? 0,
      ),
      ...chargeDetailsdata?.payment2jsons,
    };

    const conchargeData = consultaionData?.chargeJSONData?.map((x) => {
      return {
        reference_id: uuidv4(),
        patient_reference_id: patientRefId,
        ...x,
        bill_on_registration: true,
      };
    });

    const conpayment1Data = {
      reference_id: uuidv4(),
      patient_reference_id: patientRefId,
      ...consultaionData?.payment1jsons,
    };

    const conpayment2Data = {
      reference_id: uuidv4(),
      patient_reference_id: patientRefId,
      ...consultaionData?.payment2jsons,
    };

    const checkRegData = conchargeData?.find(
      (x) => x?.item_code === "REG001",
    )?.is_registration_charge;
    const patJsondata = {
      is_registration_charge:
        addType === "CONSULTATION"
          ? checkRegData
          : addType === "OPD_ADVANCE_BOOKING"
            ? true
            : chargeDetails?.is_registration_charge,
      patient_id: patientDetails?.patient_id,
      reference_id: patientRefId,
      ddl_gender_code: patientDetails?.ddl_gender_code,
      ddl_salutation_id: patientDetails?.ddl_salutation_id,
      // dt_date_of_birth: patientDetails?.dt_date_of_birth,
      dt_date_of_birth: format(
        patientDetails?.dt_date_of_birth as Date,
        "yyyy-MM-dd HH:mm:ss",
      ),

      txt_abha_num: patientDetails?.txt_abha_num,
      txt_abha_address: patientDetails?.txt_abha_address,
      txt_father_name: patientDetails?.txt_father_name,
      txt_first_name: patientDetails?.txt_first_name,
      txt_last_name: patientDetails?.txt_last_name,
      txt_middle_name: patientDetails?.txt_middle_name,
      txt_patient_email: patientDetails?.txt_patient_email,
      swt_is_abha_verified: patientDetails?.swt_is_abha_verified,
      txt_spouse_name: patientDetails?.txt_spouse_name,
      img_profile_image: patientDetails?.img_profile_image,
      txt_phone_num: patientDetails?.txt_phone_num,
      txt_alternative_phone_num: patientDetails?.txt_alternative_phone_num,
      ddl_father_salutation_id: patientDetails?.ddl_father_salutation_id,

      txt_mother_name: patientDetails?.txt_mother_name ?? "",
      ddl_mother_salutation_id: patientDetails?.ddl_mother_salutation_id ?? 0,
      ddl_spouse_salutation_id: patientDetails?.ddl_spouse_salutation_id,
      // txt_emergency_contact_name: patientDetails?.txt_emergency_contact_name,
      // ddl_emergency_contact_name_salutation_id:
      //   patientDetails?.ddl_emergency_contact_name_salutation_id,
      // txt_emergency_contact_number:
      //   patientDetails?.txt_emergency_contact_number,
      dt_registration_date: patientDetails?.dt_registration_date,
      is_new: patientDetails?.is_new,
      tgl_btn_reg: tglKey?.ddl_regis_type,
    };
    const addressDetails1 = await addressDetailsRef.current?.getData();
    const addressDetails =
      addressDetails1?.params as unknown as IDefaultField[];

    if (addressDetails1?.isValid) {
      setSectionProperties((prev) => ({
        ...prev,
        isSavingLoading: false,
      }));
      return;
    }

    const additionalDetails1 = await additionalDetailsRef.current?.getData();
    const additionalDetails = additionalDetails1?.params;

    if (additionalDetails1?.isValid) {
      setSectionProperties((prev) => ({
        ...prev,
        isSavingLoading: false,
      }));
      return;
    }

    const documentDetails1 = await documentDetailsRef.current?.getData();
    const documentDetails =
      documentDetails1?.params as unknown as IRegistrationDocumentType[];

    if (documentDetails1?.isValid) {
      setSectionProperties((prev) => ({
        ...prev,
        isSavingLoading: false,
      }));
      return;
    }
    if (consultaionData?.isValid === true) {
      setSectionProperties((prev) => ({
        ...prev,
        isSavingLoading: false,
      }));
      return;
    }
    const addressDetailsJson = addressDetails?.map((x) => {
      return {
        reference_id: uuidv4(),
        patient_reference_id: patientRefId,
        ...x,
      };
    });

    const addtionalJson = {
      reference_id: uuidv4(),
      patient_reference_id: patientRefId,
      ...additionalDetails,
    };

    const consultationJson = {
      reference_id: uuidv4(),
      patient_reference_id: patientRefId,
      params: consultaionData?.params,
    };

    const documentJson = documentDetails?.map((x) => {
      return {
        reference_id: uuidv4(),
        patient_reference_id: patientRefId,
        ...x,
      };
    });

    const advanceDataJson = await advanceRef?.current?.getData();
    const advanceData = advanceDataJson?.params;

    const advBookingCharges = advanceDataJson?.chargeJSONData;

    const AdvanceJson = {
      is_billed: advanceData?.chk_is_billed, //

      item_name: advanceData?.item_name ?? "",
      patient_reference_id: patientRefId,
      cancelled_at: null, //
      advance_booking_id: advanceData?.advance_booking_id ?? null,
      booking_date: format(new Date(), "yyyy-MM-dd HH:mm:ss"),
      appointment_date: advanceData?.appointment_date ?? "",
      appointment_visit_type_id: advanceData?.appointment_visit_type_id ?? "",
      patient_id: patientIds?.patient_id,
      customer_id: advanceData?.atc_company_name?.customer_id,
      customer_location_id: advanceData?.atc_company_name?.customer_location_id,
      price_list_id: advanceData?.price_list_id ?? 0,
      item_price_list_id: advanceData?.item_price_list_id ?? 0,
      item_id: advanceData?.item_id ?? 0,
      uom_id: advanceData?.uom_id ?? 0,
      doctor_full_fee_flag: advanceData?.doctor_full_fee_flag ?? "",
      visitor_name: null,
      meeting_purpose: null,
      system_reference_number: null,
      organization: null,
      remarks: advanceData?.txt_remarks ?? "",
      //patient_visit_type: "Normal",
      ddl_ref_by_id: advanceData?.ddl_ref_by_id ?? 0,
      visit_against: "Patient",
      department_id: advanceData?.ddl_department_id,
      unit_price: advanceData?.item_amount ?? 0,
      employee_id: advanceData?.ddl_doctor_name_id,
      room_display_group_id: null,

      request_id: null,
      appointment_id: advanceData?.appointment_id,
    };
    const payment1 = advanceDataJson?.payment1jsons;
    const payment2 = advanceDataJson?.payment2jsons;
    const payment2Json = {
      reference_id: uuidv4(),
      patient_reference_id: patientRefId,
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
      patient_reference_id: patientRefId,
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
    console.log("patientDetails1----", AdvanceJson, payment1Json, payment2Json);

    let request = {
      flag: "",
      json_patientDetails: JSON.stringify([patJsondata]),
      json_addressDetails: JSON.stringify(addressDetailsJson),
      json_additionalDetails: JSON.stringify([addtionalJson]),
      json_documentDetails: JSON.stringify(documentJson),
      json_payment_1:
        addType === "CONSULTATION"
          ? JSON.stringify([conpayment1Data])
          : addType === "OPD_ADVANCE_BOOKING" && advanceData?.chk_is_billed
            ? JSON.stringify([payment1Json, chargePay1])
            : JSON.stringify([chargePay1]),
      json_payment_2:
        addType === "CONSULTATION"
          ? JSON.stringify([conpayment2Data])
          : addType === "OPD_ADVANCE_BOOKING" && advanceData?.chk_is_billed
            ? JSON.stringify([payment2Json, chargePay2])
            : JSON.stringify([chargePay2]),
      json_charge:
        addType === "CONSULTATION"
          ? JSON.stringify(conchargeData)
          : addType === "OPD_ADVANCE_BOOKING"
            ? JSON.stringify(advBookingCharges)
            : JSON.stringify([chargeDetailsData]),
      json_consultation:
        addType === "CONSULTATION" ? JSON.stringify([consultationJson]) : "[]",
      json_advance_booking:
        addType === "OPD_ADVANCE_BOOKING"
          ? JSON.stringify([AdvanceJson])
          : "[]",
      is_advance_booking: addType === "OPD_ADVANCE_BOOKING" ? true : false,
      web_page_url: window.location.pathname.substring(1),
      status: true,
      user_id: 0,
      session_id: "",
      language_id: 0,
      location_id: 1,
      installation_id: 0,
      org_id: 5,
      json_filter: "",
      patient_image: patientDetails?.is_new
        ? patientDetails?.img_profile_image
        : null,

      json_admission: "[]",
      is_admission: false,
      is_consultation: addType === "CONSULTATION" ? true : false,
    };
    try {
      await InsertUpdateRegistrationEP(request).then(async (res) => {
        setSectionProperties((prev) => ({
          ...prev,
          isSavingLoading: true,
        }));
        if (res.action == "warning") {
          toast.warning(res?.title);
          setSectionProperties((prev) => ({
            ...prev,
            isSavingLoading: false,
          }));
        }
        if (res.action == "success") {
          await consultationRef?.current?.refresh();
          let action = res.action;
          toast[action as "success"](res?.title);
          refechNavigator();
          setPatientIds({
            patient_id: res?.data?.patient_id,
            registration_id: res?.data?.ssn,
          });

          if (res?.data?.patient_id > 0) {
            const newUrl = `fds_patient_registration_form?patient_id=${res?.data?.patient_id}&registration_id=${res?.data?.ssn}`;
            window.history.replaceState(null, "", newUrl);
          }
          refetchPatientData();
          setSectionProperties((prev) => ({
            ...prev,
            isSavingLoading: false,
          }));
          pId = res?.data?.patient_id;
        } else if (res.action == "error") {
          toast[res.action as "error"](res?.title);
          // toast.error(res.data.message);
          setSectionProperties((prev) => ({
            ...prev,
            isSavingLoading: false,
          }));
        }
      });
    } catch (error) {
      toast.error("something went wrong");
      setSectionProperties((prev) => ({
        ...prev,
        isSavingLoading: false,
      }));
      pId = 0;
    } finally {
      setSectionProperties((prev) => ({
        ...prev,
        isSavingLoading: false,
      }));
      return pId;
    }

    setSectionProperties((prev) => ({
      ...prev,
      isSavingLoading: false,
    }));
  };

  const [consulSaving, setConsulSaving] = React.useState(false);
  const [billingLineId, setBillingLineId] = React.useState(0);
  const handleOnConsultationSave = async () => {
    setConsulSaving(true);

    const consultaionData = await consultationRef?.current?.updateData();
    if (consultaionData?.isValid === true) {
      setConsulSaving(false);
      return;
    }

    const jsonData = {
      reference_id: uuidv4(),
      patient_reference_id: patientRefId,
      params: {
        billing_date: toSqlDateTime(new Date()),
        ...consultaionData?.params,
      },
    };

    const payment1jsons = {
      reference_id: uuidv4(),
      patient_reference_id: patientRefId,

      ...consultaionData?.payment1jsons,
    };
    const payment2jsons = {
      reference_id: uuidv4(),
      patient_reference_id: patientRefId,

      ...consultaionData?.payment2jsons,
    };

    const res = {
      flag: "",
      json_consultation: JSON.stringify([jsonData]),
      json_payment_1: JSON?.stringify([payment1jsons]),
      json_payment_2: JSON?.stringify([payment2jsons]),
      billing_date: new Date(),
      status: true,
      user_id: 0,
      session_id: "",
      language_id: 0,
      location_id: 0,
      installation_id: 1,
      org_id: 5,
      json_filter: "",
      patient_image: "",
    };

    try {
      await InsertUpdateConsultationEP(res).then(async (req) => {
        if (req.action === "success") {
          await consultationRef?.current?.refresh();
          let action = req.action;
          toast[action as "success"](req?.title);
          console.log("req---", req?.data);
          const vData = req?.data;
          setBillingLineId(vData?.billing_line_id ?? 0);
          setConsulSaving(false);
        } else if (req.action === "error") {
          toast[req.action as "error"](req?.title);
          setConsulSaving(false);
        }
      });
    } catch (error) {
      toast.error("something went wrong");
      setConsulSaving(false);
    } finally {
      setConsulSaving(false);
    }
  };

  const [isOpdAdvLoading, setIsOpdAdvLoading] = React.useState(false);
  const handleONAdvBookingSaveUpdate = async () => {
    setIsOpdAdvLoading(true);

    const advanceDataJson = await advanceRef?.current?.getData();
    const jsonData = advanceDataJson?.params;

    const refId = uuidv4();
    const payment1 = advanceDataJson?.payment1jsons;
    const payment2 = advanceDataJson?.payment2jsons;
    const apiData: IJSONPatient = patientDetailsData?.data?.[0];
    const json = {
      is_billed: jsonData?.chk_is_billed, //
      item_name: jsonData?.item_name ?? "",
      reference_id: refId,
      cancelled_at: null, //
      advance_booking_id: jsonData?.advance_booking_id ?? null,
      booking_date: format(new Date(), "yyyy-MM-dd HH:mm:ss"),
      appointment_date: jsonData?.appointment_date ?? "",
      appointment_visit_type_id: jsonData?.appointment_visit_type_id ?? "",
      patient_id: patientIds?.patient_id,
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

      request_id: null,
      appointment_id: jsonData?.appointment_id,
    };
    const patientData = {
      main_reference_id: refId,
      patient_id: patientIds?.patient_id,
      Salutation: apiData?.ddl_salutation_id,
      First_name: apiData?.txt_first_name,
      Last_name: apiData?.txt_last_name,
      Middle_name: apiData?.txt_middle_name,
      date_of_birth: apiData?.dt_date_of_birth,
      gender: apiData?.ddl_gender_code,
      contact_number: apiData?.txt_Cell_phone,
      address_line: apiData?.patient_address_info?.[0]?.txt_address1,
      city: apiData?.patient_address_info?.[0]?.ddl_city?.city_name,
      district: apiData?.patient_address_info?.[0]?.ddl_district_id,
      state_id: apiData?.patient_address_info?.[0]?.ddl_state_id,
      country_id: apiData?.patient_address_info?.[0]?.ddl_country_id,
      zip_code: apiData?.patient_address_info?.[0]?.txt_zip_code,
      district_id: apiData?.patient_address_info?.[0]?.ddl_district_id,
      spouse_name: apiData?.txt_spouse_name,
      father_name: apiData?.txt_father_name,
      salutation_id: apiData?.ddl_salutation_id,
      father_salutation_id: apiData?.ddl_father_salutation_id,
      spouse_salutation_id: apiData?.ddl_spouse_salutation_id,
      txt_contact_number: {
        type: apiData?.txt_Cell_phone?.type,
        value: apiData?.txt_Cell_phone?.value,
        dialingCode: apiData?.txt_Cell_phone?.dialingCode,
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

    let request = {
      flag_for: "",
      json: JSON.stringify([json]),
      json_payment_1: JSON.stringify([payment1Json]),
      json_payment_2: JSON.stringify([payment2Json]),
      json_patient_details: JSON.stringify([patientData]),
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

          setIsOpdAdvLoading(false);
          toast[action as "success"](res?.title);
        } else if (res.action == "error") {
          setIsOpdAdvLoading(false);
          toast[res.action as "error"](res?.title);
        }
      });
    } catch (error) {
      setIsOpdAdvLoading(false);
      toast.error("something went wrong");
    } finally {
      setIsOpdAdvLoading(false);
    }
  };

  const [AddresssLoading, setAddresssLoading] = React.useState(false);
  const [AddtionalLoading, setAddtionalLoading] = React.useState(false);
  const [DocumentLoading, setDocumentLoading] = React.useState(false);
  const [PatientLoading, setPatientLLoading] = React.useState(false);
  const [PatientAction, setPatientAction] = React.useState("");
  const [DocumentAction, setDocumentAction] = React.useState("");
  const [AddresssAction, setAddresssAction] = React.useState("");
  const [AddtionalAction, setAddtionalAction] = React.useState("");
  const [printLoading, setPrintLoading] = React.useState(false);

  const OnHandleUpdatePatient = async () => {
    setPatientAction("");
    setPatientLLoading(true);
    const chargeDetails = await chargeDetailsRef?.current?.getData()?.params;
    const patientDetails1 = await patientDetailsRef.current?.getData();

    const patientDetails = patientDetails1?.params;

    if (patientDetails1?.isValid === true) {
      setPatientLLoading(false);
      return;
    }
    if (
      patientDetails?.swt_is_abha_verified === false &&
      patientDetails?.txt_father_name === "" &&
      patientDetails?.txt_mother_name === "" &&
      patientDetails?.txt_spouse_name === ""
    ) {
      toast.error("Please enter Father's Name | Mother's Name | Spouse Name");
      setPatientLLoading(false);
      return;
    }
    if (patientDetails?.txt_middle_name) {
      const aName = patientDetails.txt_middle_name.trim();

      if (!/[a-zA-Z]/.test(aName)) {
        toast.error("Please enter a correct middle name.");
        setPatientLLoading(false);
        return;
      }
    }
    if (patientDetails?.txt_last_name) {
      const aName = patientDetails.txt_last_name.trim();

      if (!/[a-zA-Z]/.test(aName)) {
        toast.error("Please enter a correct last name.");
        setPatientLLoading(false);
        return;
      }
    }
    if (patientDetails?.txt_father_name) {
      const fatherName = patientDetails.txt_father_name.trim();

      if (!/[a-zA-Z]/.test(fatherName)) {
        toast.error("Please enter a correct father's name.");
        setPatientLLoading(false);
        return;
      }
    }
    if (patientDetails?.txt_mother_name) {
      const aName = patientDetails.txt_mother_name.trim();

      if (!/[a-zA-Z]/.test(aName)) {
        toast.error("Please enter a correct mother's name.");
        setPatientLLoading(false);
        return;
      }
    }
    if (patientDetails?.txt_spouse_name) {
      const aName = patientDetails.txt_spouse_name.trim();

      if (!/[a-zA-Z]/.test(aName)) {
        toast.error("Please enter a correct spouse's name.");
        setPatientLLoading(false);
        return;
      }
    }
    const tglKey = getValues();
    const patJsondata = {
      patient_id: patientDetails?.patient_id,
      is_registration_charge: chargeDetails?.is_registration_charge,
      reference_id: patientRefId,
      ddl_gender_code: patientDetails?.ddl_gender_code,
      ddl_salutation_id: patientDetails?.ddl_salutation_id,
      // dt_date_of_birth: patientDetails?.dt_date_of_birth,
      dt_date_of_birth: new Date(patientDetails?.dt_date_of_birth as Date)
        .toISOString()
        .split("T")[0],
      txt_abha_num: patientDetails?.txt_abha_num,
      txt_abha_address: patientDetails?.txt_abha_address,
      txt_father_name: patientDetails?.txt_father_name,
      txt_first_name: patientDetails?.txt_first_name,
      txt_last_name: patientDetails?.txt_last_name,
      txt_middle_name: patientDetails?.txt_middle_name,
      txt_patient_email: patientDetails?.txt_patient_email,
      swt_is_abha_verified: patientDetails?.swt_is_abha_verified,
      txt_spouse_name: patientDetails?.txt_spouse_name,
      img_profile_image: patientDetails?.img_profile_image,
      txt_phone_num: patientDetails?.txt_phone_num,
      txt_alternative_phone_num: patientDetails?.txt_alternative_phone_num,
      ddl_father_salutation_id: patientDetails?.ddl_father_salutation_id,

      txt_mother_name: patientDetails?.txt_mother_name ?? "",
      ddl_mother_salutation_id: patientDetails?.ddl_mother_salutation_id ?? 0,
      ddl_spouse_salutation_id: patientDetails?.ddl_spouse_salutation_id,
      // txt_emergency_contact_name: patientDetails?.txt_emergency_contact_name,
      // ddl_emergency_contact_name_salutation_id:
      //   patientDetails?.ddl_emergency_contact_name_salutation_id,
      // txt_emergency_contact_number:
      //   patientDetails?.txt_emergency_contact_number,
      dt_registration_date: patientDetails?.dt_registration_date,
      is_new: patientDetails?.is_new,
      tgl_btn_reg: tglKey?.ddl_regis_type,
    };

    const additionalDetails1 = await additionalDetailsRef.current?.getData();
    const additionalDetails = additionalDetails1?.params;
    const addtionalJson = {
      reference_id: uuidv4(),
      patient_reference_id: patientRefId,
      ...additionalDetails,
    };
    let request = {
      flag: "",
      json_patientDetails: JSON.stringify([patJsondata]),
      json_addressDetails: JSON.stringify([]),
      json_additionalDetails: JSON.stringify([addtionalJson]),
      json_documentDetails: JSON.stringify([]),
      json_charge: "",
      web_page_url: window.location.pathname.substring(1),
      status: true,
      user_id: 0,
      session_id: "",
      language_id: 0,
      location_id: 1,
      installation_id: 0,
      org_id: 5,
      json_filter: "",
      patient_image: patientDetails?.is_new
        ? patientDetails?.img_profile_image
        : null,
    };
    try {
      await InsertUpdateRegistrationEP(request).then(async (res) => {
        setPatientLLoading(true);
        setPatientAction(res?.action);
        if (res.action == "success") {
          let action = res.action;
          toast[action as "success"](res?.title);
          refechNavigator();
          setPatientIds({
            patient_id: res?.data?.patient_id,
            registration_id: res?.data?.ssn,
          });
          if (res?.data?.patient_id > 0) {
            const newUrl = `fds_patient_registration_form?patient_id=${res?.data?.patient_id}&registration_id=${res?.data?.ssn}`;
            window.history.replaceState(null, "", newUrl);
          }
          refetchPatientData();
          setPatientLLoading(false);
        } else if (res.action == "error") {
          toast[res.action as "error"](res?.title);
          // toast.error(res.data.message);
          setPatientAction("");
          setPatientLLoading(false);
        }
      });
    } catch (error) {
      toast.error("something went wrong");
      setPatientLLoading(false);
    } finally {
      setPatientLLoading(false);
    }

    setPatientLLoading(false);
  };

  const OnHandleUpdateDocument = async () => {
    setDocumentLoading(true);

    const tglKey = getValues();
    const apiData: IJSONPatient[] = patientDetailsData?.data;
    const patJsondata = {
      is_registration_charge: apiData[0]?.is_registration_charge,
      patient_id: apiData[0]?.patient_id,
      reference_id: patientRefId,
      ddl_gender_code: apiData[0]?.ddl_gender_code,
      ddl_salutation_id: apiData[0]?.ddl_salutation_id,

      dt_date_of_birth: new Date(
        apiData[0]?.dt_date_of_birth as unknown as Date,
      )
        .toISOString()
        .split("T")[0],
      txt_abha_num: apiData[0]?.txt_abha_num,
      txt_abha_address: apiData[0]?.txt_abha_address,
      txt_father_name: apiData[0]?.txt_father_name,
      txt_first_name: apiData[0]?.txt_first_name,
      txt_last_name: apiData[0]?.txt_last_name,
      txt_middle_name: apiData[0]?.txt_middle_name,
      txt_patient_email: apiData[0]?.txt_patient_email,
      swt_is_abha_verified: apiData[0]?.swt_is_abha_verified,
      txt_spouse_name: apiData[0]?.txt_spouse_name,
      img_profile_image: "",
      txt_phone_num: apiData[0]?.txt_Cell_phone,
      txt_alternative_phone_num: apiData[0]?.txt_alternative_phone_num,
      ddl_father_salutation_id: apiData[0]?.ddl_father_salutation_id,

      txt_mother_name: apiData[0]?.txt_mother_name ?? "",
      ddl_mother_salutation_id: apiData[0]?.ddl_mother_salutation_id ?? 0,
      ddl_spouse_salutation_id: apiData[0]?.ddl_spouse_salutation_id,

      dt_registration_date: apiData[0]?.dt_registration_date,
      is_new: false,
      tgl_btn_reg: tglKey?.ddl_regis_type,
    };
    const documentDetails1 = await documentDetailsRef.current?.getData();
    const documentDetails =
      documentDetails1?.params as unknown as IRegistrationDocumentType[];

    if (documentDetails1?.isValid) {
      setDocumentLoading(false);
      return;
    }
    const documentJson = documentDetails?.map((x) => {
      return {
        reference_id: uuidv4(),
        patient_reference_id: patientRefId,
        ...x,
      };
    });

    const additionalDetails1 = await additionalDetailsRef.current?.getData();
    const additionalDetails = additionalDetails1?.params;
    const addtionalJson = {
      reference_id: uuidv4(),
      patient_reference_id: patientRefId,
      ...additionalDetails,
    };
    let request = {
      flag: "",
      json_patientDetails: JSON.stringify([patJsondata]),
      json_addressDetails: JSON.stringify([]),
      json_additionalDetails: JSON.stringify([addtionalJson]),
      json_documentDetails: JSON.stringify(documentJson),
      json_charge: "",
      web_page_url: window.location.pathname.substring(1),
      status: true,
      user_id: 0,
      session_id: "",
      language_id: 0,
      location_id: 1,
      installation_id: 0,
      org_id: 5,
      json_filter: "",
      patient_image: null,
    };
    try {
      await InsertUpdateRegistrationEP(request).then(async (res) => {
        setDocumentLoading(true);
        setDocumentAction(res.action);
        if (res.action == "success") {
          let action = res.action;
          toast[action as "success"](res?.title);
          refechNavigator();
          setPatientIds({
            patient_id: res?.data?.patient_id,
            registration_id: res?.data?.ssn,
          });
          if (res?.data?.patient_id > 0) {
            const newUrl = `fds_patient_registration_form?patient_id=${res?.data?.patient_id}&registration_id=${res?.data?.ssn}`;
            window.history.replaceState(null, "", newUrl);
          }
          refetchPatientData();
          setDocumentLoading(false);
        } else if (res.action == "error") {
          toast[res.action as "error"](res?.title);
          // toast.error(res.data.message);
          setDocumentLoading(false);
        }
      });
    } catch (error) {
      toast.error("something went wrong");
      setDocumentLoading(false);
    } finally {
      setDocumentLoading(false);
    }

    setDocumentLoading(false);
  };
  const OnHandleUpdateAddtional = async () => {
    setAddtionalLoading(true);

    const tglKey = getValues();
    const apiData: IJSONPatient[] = patientDetailsData?.data;
    const patJsondata = {
      is_registration_charge: apiData[0]?.is_registration_charge,
      patient_id: apiData[0]?.patient_id,
      reference_id: patientRefId,
      ddl_gender_code: apiData[0]?.ddl_gender_code,
      ddl_salutation_id: apiData[0]?.ddl_salutation_id,

      dt_date_of_birth: new Date(
        apiData[0]?.dt_date_of_birth as unknown as Date,
      )
        .toISOString()
        .split("T")[0],
      txt_abha_num: apiData[0]?.txt_abha_num,
      txt_abha_address: apiData[0]?.txt_abha_address,
      txt_father_name: apiData[0]?.txt_father_name,
      txt_first_name: apiData[0]?.txt_first_name,
      txt_last_name: apiData[0]?.txt_last_name,
      txt_middle_name: apiData[0]?.txt_middle_name,
      txt_patient_email: apiData[0]?.txt_patient_email,
      swt_is_abha_verified: apiData[0]?.swt_is_abha_verified,
      txt_spouse_name: apiData[0]?.txt_spouse_name,
      img_profile_image: "",
      txt_phone_num: apiData[0]?.txt_Cell_phone,
      txt_alternative_phone_num: apiData[0]?.txt_alternative_phone_num,
      ddl_father_salutation_id: apiData[0]?.ddl_father_salutation_id,

      txt_mother_name: apiData[0]?.txt_mother_name ?? "",
      ddl_mother_salutation_id: apiData[0]?.ddl_mother_salutation_id ?? 0,
      ddl_spouse_salutation_id: apiData[0]?.ddl_spouse_salutation_id,

      dt_registration_date: apiData[0]?.dt_registration_date,
      is_new: false,
      tgl_btn_reg: tglKey?.ddl_regis_type,
    };
    const additionalDetails1 = await additionalDetailsRef.current?.getData();
    const additionalDetails = additionalDetails1?.params;

    if (additionalDetails1?.isValid) {
      setAddtionalLoading(false);
      return;
    }

    const addtionalJson = {
      reference_id: uuidv4(),
      patient_reference_id: patientRefId,
      ...additionalDetails,
    };

    let request = {
      flag: "",
      json_patientDetails: JSON.stringify([patJsondata]),
      json_addressDetails: JSON.stringify([]),
      json_additionalDetails: JSON.stringify([addtionalJson]),
      json_documentDetails: JSON.stringify([]),
      json_charge: "",
      web_page_url: window.location.pathname.substring(1),
      status: true,
      user_id: 0,
      session_id: "",
      language_id: 0,
      location_id: 1,
      installation_id: 0,
      org_id: 5,
      json_filter: "",
      patient_image: null,
    };
    try {
      await InsertUpdateRegistrationEP(request).then(async (res) => {
        setAddtionalLoading(true);
        setAddtionalAction(res.action);
        if (res.action == "success") {
          let action = res.action;
          toast[action as "success"](res?.title);
          refechNavigator();
          setPatientIds({
            patient_id: res?.data?.patient_id,
            registration_id: res?.data?.ssn,
          });
          if (res?.data?.patient_id > 0) {
            const newUrl = `fds_patient_registration_form?patient_id=${res?.data?.patient_id}&registration_id=${res?.data?.ssn}`;
            window.history.replaceState(null, "", newUrl);
          }
          refetchPatientData();
          setAddtionalLoading(false);
        } else if (res.action == "error") {
          toast[res.action as "error"](res?.title);
          // toast.error(res.data.message);
          setAddtionalLoading(false);
        }
      });
    } catch (error) {
      toast.error("something went wrong");
      setAddtionalLoading(false);
    } finally {
      setAddtionalLoading(false);
    }

    setAddtionalLoading(false);
  };
  const OnHandleUpdateAddresss = async () => {
    setAddresssLoading(true);

    const tglKey = getValues();
    const apiData: IJSONPatient[] = patientDetailsData?.data;
    const patJsondata = {
      is_registration_charge: apiData[0]?.is_registration_charge,
      patient_id: apiData[0]?.patient_id,
      reference_id: patientRefId,
      ddl_gender_code: apiData[0]?.ddl_gender_code,
      ddl_salutation_id: apiData[0]?.ddl_salutation_id,

      dt_date_of_birth: new Date(
        apiData[0]?.dt_date_of_birth as unknown as Date,
      )
        .toISOString()
        .split("T")[0],
      txt_abha_num: apiData[0]?.txt_abha_num,
      txt_abha_address: apiData[0]?.txt_abha_address,
      txt_father_name: apiData[0]?.txt_father_name,
      txt_first_name: apiData[0]?.txt_first_name,
      txt_last_name: apiData[0]?.txt_last_name,
      txt_middle_name: apiData[0]?.txt_middle_name,
      txt_patient_email: apiData[0]?.txt_patient_email,
      swt_is_abha_verified: apiData[0]?.swt_is_abha_verified,
      txt_spouse_name: apiData[0]?.txt_spouse_name,
      img_profile_image: "",
      txt_phone_num: apiData[0]?.txt_Cell_phone,
      txt_alternative_phone_num: apiData[0]?.txt_alternative_phone_num,
      ddl_father_salutation_id: apiData[0]?.ddl_father_salutation_id,

      txt_mother_name: apiData[0]?.txt_mother_name ?? "",
      ddl_mother_salutation_id: apiData[0]?.ddl_mother_salutation_id ?? 0,
      ddl_spouse_salutation_id: apiData[0]?.ddl_spouse_salutation_id,

      dt_registration_date: apiData[0]?.dt_registration_date,
      is_new: false,
      tgl_btn_reg: tglKey?.ddl_regis_type,
    };
    const addressDetails1 = await addressDetailsRef.current?.getData();
    const addressDetails =
      addressDetails1?.params as unknown as IDefaultField[];

    if (addressDetails1?.isValid) {
      setAddresssLoading(false);
      return;
    }

    const addressDetailsJson = addressDetails?.map((x) => {
      return {
        reference_id: uuidv4(),
        patient_reference_id: patientRefId,
        ...x,
      };
    });

    const additionalDetails1 = await additionalDetailsRef.current?.getData();
    const additionalDetails = additionalDetails1?.params;
    const addtionalJson = {
      reference_id: uuidv4(),
      patient_reference_id: patientRefId,
      ...additionalDetails,
    };
    let request = {
      flag: "",
      json_patientDetails: JSON.stringify([patJsondata]),
      json_addressDetails: JSON.stringify(addressDetailsJson),
      json_additionalDetails: JSON.stringify([addtionalJson]),
      json_documentDetails: JSON.stringify([]),
      json_charge: "",
      web_page_url: window.location.pathname.substring(1),
      status: true,
      user_id: 0,
      session_id: "",
      language_id: 0,
      location_id: 1,
      installation_id: 0,
      org_id: 5,
      json_filter: "",
      patient_image: null,
    };
    try {
      await InsertUpdateRegistrationEP(request).then(async (res) => {
        setAddresssLoading(true);
        setAddresssAction(res?.action);
        if (res.action == "success") {
          let action = res.action;
          toast[action as "success"](res?.title);
          refechNavigator();
          setPatientIds({
            patient_id: res?.data?.patient_id,
            registration_id: res?.data?.ssn,
          });
          if (res?.data?.patient_id > 0) {
            const newUrl = `fds_patient_registration_form?patient_id=${res?.data?.patient_id}&registration_id=${res?.data?.ssn}`;
            window.history.replaceState(null, "", newUrl);
          }
          refetchPatientData();
          setAddresssLoading(false);
        } else if (res.action == "error") {
          toast[res.action as "error"](res?.title);
          // toast.error(res.data.message);
          setAddresssLoading(false);
        }
      });
    } catch (error) {
      toast.error("something went wrong");
      setAddresssLoading(false);
    } finally {
      setAddresssLoading(false);
    }

    setAddresssLoading(false);
  };

  const onHandlePrintClick = async () => {
    try {
      setPrintLoading(true);
      // const { data } = await refetchPatientReportData();

      // if (!data) {
      //   toast.error("Registration details not found");
      //   return;
      // }
      let url = await getUrl();

      const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
      if (isMobile) {
        window.open(url, "_blank");
      } else {
        const printJS = await import("print-js").then((mod) => mod.default);
        printJS({
          printable: url,
          type: "pdf",
          onLoadingStart: () => {
            backdrop.show("Printing...");
          },
          onLoadingEnd: () => {
            backdrop.update("Printing dialog opening...");
          },
          onPrintDialogClose: () => {
            backdrop.hide();
          },
        });
      }

      URL.revokeObjectURL(url);
    } catch (error) {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setPrintLoading(false);
    }
  };

  const clearAllSegementField = async () => {
    setSectionProperties((prev) => ({ ...prev, isNewLoading: true }));
    setPatientIds({
      patient_id: 0,
      registration_id: "",
    });
    setAbdmData(undefined);
    await patientDetailsRef.current?.crearAll();
    await addressDetailsRef.current?.crearAll();
    await additionalDetailsRef.current?.crearAll();
    await chargeDetailsRef?.current?.clearAll();
    await documentDetailsRef.current?.crearAll();
    await advanceRef?.current?.crearAll();
    await consultationRef?.current?.crearAll();
    window.history.replaceState(null, "", window.location.pathname);
    setSectionProperties((prev) => ({ ...prev, isNewLoading: false }));
  };

  const handleOPDSave = async () => {
    const patientId = await onHandleSaveButton();

    if (Number(patientId) > 0) {
      router?.push(`/BMS/bms_billing?bill_type=OPD&patient_id=${patientId}`);
    } else {
      toast.error("Please Select The Patient");
    }
  };

  const handleNewOPD = async () => {
    if (Number(patientIds?.patient_id) > 0) {
      router?.push(
        `/BMS/bms_billing?bill_type=OPD&patient_id=${patientIds?.patient_id}`,
      );
    } else {
      toast.error("Please Select The Patient");
    }
  };

  const handleOnSubheaderButtonClick = (flag: buttonCodes, value: string) => {
    if (flag === "SAVE") {
      onHandleSaveButton();
    } else if (flag === "NEW") {
      setSectionProperties((prev) => ({ ...prev, isNewLoading: true }));
      regiseWatch === "WITH_ABHA" && setAbhaModelOpen(true);
      clearAllSegementField();
      refetchPatientData();
      setClearCheck(true);
      setAbhaNo("");

      setSectionProperties((prev) => ({ ...prev, isNewLoading: false }));
      profileValueref();
    } else if (flag === "PRINT") {
      onHandlePrintClick();
    } else if (flag === "SAVEOPD") {
      handleOPDSave();
      // hh();
    }
  };
  const [openImport, setOpenImport] = React.useState(false);
  const handleImportClose = () => {
    setOpenImport(false);
  };
  console.log("ppppp", patientDetailsData?.data);
  const abhaSeg = (
    <Fds_patient_abha_details_seg
      patientDetailsData={patientDetailsData?.data}
      handleAbhaClose={handleAbhaClose}
      abhaModelOpen={abhaModelOpen}
      patientIds={patientIds}
      handleABDMData={handleABDMData}
    />
  );
  if (
    (isFormLoading === true && isFormError === false) ||
    isAuthLoading === true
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
          props?.userPermission &&
          props?.userPermission?.segment_list &&
          props?.userPermission?.segment_list?.length > 0 && (
            <Stack sx={{ flexDirection: "row", gap: "12px" }}>
              <Stack sx={{ flexDirection: "column", gap: "12px" }}>
                <ActionContainer
                  renderFilters={undefined}
                  renderMain={undefined}
                >
                  <Stack about="actionstack" sx={headerStackFluid1CSS}>
                    <Stack gap={2} direction={"row"}>
                      <Box about="fluidbox" sx={headerBoxFluid1CSS}>
                        {segmentColValues?.tab_registration_form_section
                          ?.columns?.tgl_registration_type
                          ?.column_visibility && (
                          <SelectRF
                            name={"ddl_regis_type"}
                            label={
                              segmentColValues?.tab_registration_form_section
                                ?.columns?.tgl_registration_type
                                ?.column_display_name_1
                            }
                            title={
                              segmentColValues?.tab_registration_form_section
                                ?.columns?.tgl_registration_type
                                ?.column_tool_tip ?? ""
                            }
                            disabled={
                              Number(patientIds.patient_id) > 0 ? true : false
                            }
                          >
                            {regTypeList?.map(
                              (x: IRegFilterOption, index: number) => (
                                <Option value={x.value} key={x?.value}>
                                  {x.registration_type}
                                </Option>
                              ),
                            )}
                          </SelectRF>
                        )}
                      </Box>

                      {segmentColValues?.tab_registration_form_section?.columns
                        ?.ddl_additional_type?.column_visibility && (
                        <SelectRF
                          name={"ddl_additional_type"}
                          label={
                            segmentColValues?.tab_registration_form_section
                              ?.columns?.ddl_additional_type
                              ?.column_display_name_1
                          }
                          title={
                            segmentColValues?.tab_registration_form_section
                              ?.columns?.ddl_additional_type?.column_tool_tip ??
                            ""
                          }
                        >
                          {addData?.map(
                            (
                              x: { label: string; value: string },
                              index: number,
                            ) => (
                              <Option value={x.value} key={x?.value}>
                                {x?.label}
                              </Option>
                            ),
                          )}
                        </SelectRF>
                      )}

                      {addType === "REGISTRATION_ONLY" && (
                        <Box width={"100%"}>
                          <Fds_patient_registration_charge_form_segment
                            profileValueData={profileValueData?.data}
                            PriceDetailAgainstItemData={
                              PriceDetailAgainstItemData?.data
                            }
                            tab_registration_charge={
                              segmentColValues?.tab_registration_charge
                            }
                            patient_id={Number(patientIds.patient_id)}
                            ref={chargeDetailsRef}
                            patientDetailsData={patientDetailsData?.data}
                          ></Fds_patient_registration_charge_form_segment>
                        </Box>
                      )}

                      {segmentColValues?.tba_registration_form_patient_details
                        ?.columns?.lbl_abha_no?.column_visibility &&
                        abhaNo &&
                        abhaNo !== "" && (
                          <></>
                          // <Tooltip
                          //   arrow
                          //   tittle={
                          //     segmentColValues
                          //       ?.tba_registration_form_patient_details?.columns
                          //       ?.lbl_abha_no?.column_display_name_1 ?? ""
                          //   }
                          // >
                          //   {" "}
                          //   <Stack
                          //     display={"flex"}
                          //     flexDirection={"row"}
                          //     justifyContent={"flex-end"}
                          //     alignItems={"flex-end"}
                          //     gap={1}
                          //   >
                          //     <FormLabelAT>{abhaNo}</FormLabelAT>
                          //   </Stack>{" "}
                          // </Tooltip>
                        )}
                    </Stack>
                    <ButtonContainer
                      P_ButtonSet={{
                        isNewVisible: true,
                        isSaveLoading: sectionProperty.isSavingLoading,
                        isNewLoading: sectionProperty.isNewLoading,
                        isSaveVisible:
                          ((Number(patientIds?.patient_id) > 0 && abdmData) ||
                            Number(patientIds.patient_id) === 0) &&
                          getPermission?.add_allowed,
                        isPrintVisible:
                          Number(patientIds.patient_id) > 0 &&
                          getPermission?.print_allowed_allowed
                            ? true
                            : false,
                        isAuditVisible: true,
                        isWhoVisible: true,
                        isPrintLoading: printLoading,

                        isSaveandOPDVisible: true,
                        isSaveandOPDLoading: sectionProperty.isSavingLoading,
                      }}
                      handleOnSubheaderButtonClick={
                        handleOnSubheaderButtonClick
                      }
                    >
                      {patientIds?.patient_id > 0 && (
                        <Tooltip arrow title={"Create New OPD Bill"}>
                          <IconButton
                            variant="soft"
                            color={"primary"}
                            onClick={() => handleNewOPD()}
                          >
                            <ReceiptLongIcon
                              sx={{ ...iconSize_15px }}
                            ></ReceiptLongIcon>
                          </IconButton>
                        </Tooltip>
                      )}
                    </ButtonContainer>
                  </Stack>
                </ActionContainer>

                <Grid
                  key={sectionProperty.sectionKey}
                  container
                  sx={{ ...containerSpacing1CSS }}
                >
                  {/* {segmentColValues?.tab_registration_charge?.tab_visibility &&
                  isRegistrationChargeWatch && ( */}
                  {/* <Grid
                  xs={12}
                  sx={{
                    order:
                      segmentColValues?.tab_registration_charge
                        ?.tab_sequence_no,
                  }}
                >
                  <Fds_patient_registration_charge_form_segment
                    tab_registration_charge={
                      segmentColValues?.tab_registration_charge
                    }
                  ></Fds_patient_registration_charge_form_segment>
                </Grid> */}
                  {/* )} */}
                  {segmentColValues?.tba_registration_form_patient_details
                    ?.tab_visibility &&
                    props?.userPermission &&
                    props?.userPermission?.segment_list &&
                    props?.userPermission?.segment_list?.find(
                      (x: { segment_code?: string }) =>
                        x?.segment_code ===
                        "tba_registration_form_patient_details",
                    )?.segment_view_allowed &&
                    showPatientDetails && (
                      <Grid
                        xs={12}
                        sx={{
                          order:
                            segmentColValues
                              ?.tba_registration_form_patient_details
                              ?.tab_sequence_no,
                        }}
                      >
                        {/* <ErrorBoundary fallback={<div>Something went wrong...!</div>}> */}
                        <Fds_patient_registration_form_patient_details_segment
                          ref={patientDetailsRef}
                          tba_patient_details={
                            segmentColValues?.tba_registration_form_patient_details
                          }
                          RegeDateCallback={RegeDateCallback}
                          abdmData={abdmData}
                          patientIds={patientIds}
                          spouseCallback={spouseCallback}
                          patientDetailsData={patientDetailsData?.data}
                          referenceCallback={referenceCallback}
                          onHandleSaveButton={OnHandleUpdatePatient}
                          updateLoading={PatientLoading}
                          PatientAction={PatientAction}
                          segmentPermission={props?.userPermission}
                          handleAbhaOpen={handleAbhaOpen}
                        ></Fds_patient_registration_form_patient_details_segment>
                        {/* </ErrorBoundary> */}
                      </Grid>
                    )}
                  {segmentColValues?.tba_registration_form_address_details
                    ?.tab_visibility &&
                    props?.userPermission?.segment_list?.find(
                      (x: { segment_code?: string }) =>
                        x?.segment_code ===
                        "tba_registration_form_address_details",
                    )?.segment_view_allowed &&
                    showAddressDetails && (
                      <Grid
                        xs={12}
                        sx={{
                          order:
                            segmentColValues
                              ?.tba_registration_form_address_details
                              ?.tab_sequence_no,
                        }}
                      >
                        <Fds_patient_registration_form_address_details_segment
                          ref={addressDetailsRef}
                          tba_address_details={
                            segmentColValues?.tba_registration_form_address_details
                          }
                          AddresssAction={AddresssAction}
                          onHandleSaveButton={OnHandleUpdateAddresss}
                          abdmData={abdmData}
                          updateLoading={AddresssLoading}
                          patientDetailsData={patientDetailsData?.data}
                          patientIds={patientIds}
                          segmentPermission={props?.userPermission}
                        ></Fds_patient_registration_form_address_details_segment>
                      </Grid>
                    )}
                  {segmentColValues?.tba_registration_form_additional_details
                    ?.tab_visibility &&
                    props?.userPermission?.segment_list?.find(
                      (x: { segment_code?: string }) =>
                        x?.segment_code ===
                        "tba_registration_form_additional_details",
                    )?.segment_view_allowed &&
                    showAdditionalDetails && (
                      <Grid
                        xs={12}
                        sx={{
                          order:
                            segmentColValues
                              ?.tba_registration_form_additional_details
                              ?.tab_sequence_no,
                        }}
                      >
                        <FDS_patient_registration_form_additional_details_segment
                          ref={additionalDetailsRef}
                          tba_additional_details={
                            segmentColValues?.tba_registration_form_additional_details
                          }
                          AddtionalAction={AddtionalAction}
                          spouseName={spouseName}
                          onHandleSaveButton={OnHandleUpdateAddtional}
                          patientIds={patientIds}
                          updateLoading={AddtionalLoading}
                          patientDetailsData={patientDetailsData?.data}
                          segmentPermission={props?.userPermission}
                          abhaNumber={abdmData?.txt_abha_num ?? ""}
                        ></FDS_patient_registration_form_additional_details_segment>
                      </Grid>
                    )}
                  {segmentColValues?.tba_registration_form_document_details
                    ?.tab_visibility &&
                    props?.userPermission?.segment_list?.find(
                      (x: { segment_code?: string }) =>
                        x?.segment_code ===
                        "tba_registration_form_document_details",
                    )?.segment_view_allowed &&
                    showDocumentDetails && (
                      <Grid
                        xs={12}
                        sx={{
                          order:
                            segmentColValues
                              ?.tba_registration_form_document_details
                              ?.tab_sequence_no,
                        }}
                      >
                        <Fds_patient_registration_form_document_details_segment
                          ref={documentDetailsRef}
                          tba_document_details={
                            segmentColValues?.tba_registration_form_document_details
                          }
                          DocumentAction={DocumentAction}
                          onHandleSaveButton={OnHandleUpdateDocument}
                          refId={refId}
                          abdmData={abdmData}
                          patientIds={patientIds}
                          updateLoading={DocumentLoading}
                          patientDetailsData={patientDetailsData?.data}
                          segmentPermission={props?.userPermission}
                        ></Fds_patient_registration_form_document_details_segment>
                      </Grid>
                    )}
                  {addType === "CONSULTATION" &&
                    props?.userPermission &&
                    props?.userPermission?.segment_list &&
                    props?.userPermission?.segment_list?.find(
                      (x: { segment_code?: string }) =>
                        x?.segment_code ===
                        "tab_registration_consultation_details",
                    )?.segment_view_allowed &&
                    segmentColValues?.tab_consultation_details
                      ?.tab_visibility && (
                      <Grid
                        xs={12}
                        sx={
                          Number(patientIds?.patient_id) > 0
                            ? {
                                order: 0,
                              }
                            : {
                                order: 999,
                              }
                        }
                      >
                        <Fds_consultation_seg
                          ref={consultationRef}
                          segmentPermission={props?.userPermission}
                          patientIds={patientIds}
                          addType={addType}
                          consulSaving={consulSaving}
                          billingLineId={billingLineId}
                          handleOnConsultationSave={handleOnConsultationSave}
                          tab_consultation_details={
                            segmentColValues?.tab_consultation_details
                          }
                        />
                      </Grid>
                    )}
                  {addType === "ADMISSION" && (
                    <Grid xs={12}>
                      <Fds_patient_admission_seg />
                    </Grid>
                  )}

                  {segmentColValues?.tab_opd_adv_booking?.tab_visibility &&
                    addType === "OPD_ADVANCE_BOOKING" && (
                      <Grid
                        xs={12}
                        sx={
                          Number(patientIds?.patient_id) > 0
                            ? {
                                order: 0,
                              }
                            : {
                                order: 999,
                              }
                        }
                      >
                        <Fds_opd_advance_booking_seg
                          patientIds={patientIds}
                          ref={advanceRef}
                          isOpdAdvLoading={isOpdAdvLoading}
                          handleONAdvBookingSaveUpdate={
                            handleONAdvBookingSaveUpdate
                          }
                          tab_opd_adv_booking={
                            segmentColValues?.tab_opd_adv_booking
                          }
                        />
                      </Grid>
                    )}
                </Grid>
              </Stack>
              {openImport && (
                <Fds_import_data_popup_seg
                  openImport={openImport}
                  handleImportClose={handleImportClose}
                />
              )}
              {abhaModelOpen && abhaSeg}
              <NavigatorContainer>
                <Fds_patient_registration_nav_sgm
                  ref={navRef}
                  onHandleItemClick={onHandleItemClick}
                  clearCheck={clearCheck}
                  patientIds={patientIds}
                />
              </NavigatorContainer>
            </Stack>
          )
        )}
      </FormProvider>
    </React.Fragment>
  );
};
export default FDS_patient_registration_form_section;
FDS_patient_registration_form_section.displayName =
  "FDS_patient_registration_form_section";
