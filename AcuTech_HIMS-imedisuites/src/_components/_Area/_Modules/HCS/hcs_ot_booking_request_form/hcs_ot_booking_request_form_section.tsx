/*
 * @Author: Pradum Kumar
 * @Date: 2023-10-11 15:25:19
 * @Last Modified by: Pradum Kumar
 * @Last Modified time: 2024-04-11 15:26:06
 */

"use client";
import * as React from "react";
import {
  Box,
  Button,
  CircularProgress,
  Divider,
  Grid,
  Stack,
  Tooltip,
  Typography,
} from "@mui/joy";

import HCS_ot_booking_request_details_segment from "./hcs_ot_booking_request_details_segment";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import { FormProvider, useForm } from "react-hook-form";
import AddIcon from "@mui/icons-material/Add";
import SaveIcon from "@mui/icons-material/Save";
import ReplayIcon from "@mui/icons-material/Replay";
import {
  GetOTDetailsEP,
  InsertUpdateOTRequestEP,
} from "@acutech_WEP_FORMS/HCS/hcs_ot_requestWEB/hcs_ot_requestWEB";
import { iconSize_14px, iconSize_15px } from "@acutech_appearance/iconSize";
import {
  IOtBookingRequestDetails,
  IRegistrationFormTab,
} from "./IOtBookingRequestForm";
import PersonIcon from "@mui/icons-material/Person";
import { useQuery } from "@tanstack/react-query";
import { GetUserFormRuleEP } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/SYM_FormsRulesWEB";
import {
  containerSpacing1CSS,
  CSSListTextStyleTitle1,
  headerBoxFluid1CSS,
} from "@acutech_appearance/customStyle";
import LayoutSubHeader1 from "../../../../_Layouts/LayoutSubHeader1";
import GroupsIcon from "@mui/icons-material/Groups";
import ActionContainer from "@acutech_CONTAINTER/ActionContainer";
import ButtonContainer, {
  buttonCodes,
} from "@acutech_CONTAINTER/ButtonContainer";
import Loader1 from "../../../../_Layouts/Loader1";
import NavigatorContainer, {
  AppNavSample,
} from "@acutech_CONTAINTER/NavigatorContainer";
import BorderColorIcon from "@mui/icons-material/BorderColor";

import { ErrorBoundary } from "react-error-boundary";
import { v4 as uuidv4 } from "uuid";
import PatientSearchRF, {
  IPatientResult,
  IRegistrationSearchReasult,
} from "@acutech_lib/PatientSearchRF";
import Fds_patient_registration_details_segment1 from "@acutech_modules/FDS/fds_templates/fds_patient_registration_details_segment1";
import Fds_patient_registration_details_segment2 from "@acutech_modules/FDS/fds_templates/fds_patient_registration_details_segment2";
import Fds_patient_admitted_details_segment1 from "@acutech_modules/FDS/fds_templates/fds_patient_admitted_details_segment1";
import { toast } from "react-toastify";
import Hcs_ot_booking_request_navigator_segment from "./hcs_ot_booking_request_navigator_segment";
import { vGlobalAPIPath } from "@acutech_WEP/Base/baseEndPoints";
import { ApiBaseAddress } from "../../../../../_app_config/acutech_system_config";
import LayoutSet2 from "../../../../_Layouts/LayoutSet2";
import { checkIFNotNullANDNotEmpty } from "@acutech_utils/appConstants";
import SystemUpdateAltIcon from "@mui/icons-material/SystemUpdateAlt";
import Image from "next/image";
import { SVG_Female_Icon, SVG_Male_Icon } from "../../../_Svgs/CustomSvg";
import { IPatientTemplateRes1 } from "../hcs_templates/hcs_ot_details_template_segment";
import Hcs_ot_booking_confirmation_form_consultation_segment from "../hcs_ot_booking_confirmation_form/hcs_ot_booking_confirmation_form_consultation_segment";
import Hcs_ot_booking_confirmation_form_anesthesia_segment from "../hcs_ot_booking_confirmation_form/hcs_ot_booking_confirmation_form_anesthesia_segment";
import Hcs_ot_booking_confirmation_form_assistant_segment from "../hcs_ot_booking_confirmation_form/hcs_ot_booking_confirmation_form_assistant_segment";
import {
  IAnesthesiaDetails,
  IAssistantDetails,
  ISurgeonDetails,
} from "../hcs_ot_booking_confirmation_form/Ihcs_ot_booking_confirmation_form";
import Hcs_ot_booking_request_notes_segment from "./hcs_ot_booking_request_notes_segment";
import { OtwidgetIcon } from "./hcs_ot_custom_patient_details_segments";
import { GetUserPermissionEP } from "@acutech_WEP_GLOBAL/SYM/sym_user_permissionsWEB/sym_user_permissionsWEB";
import { IPermissionData } from "@acutech_WEP_GLOBAL/SYM/sym_user_permissionsWEB/Isym_user_permissionsWEB";

type IPatientRef = {
  getData(): JSON;
  crearAll(): boolean;
};

type IBookingRef = {
  getData(): JSON;
  crearAll(data: boolean): boolean;
};
type ISurgenRef = {
  getData(): JSON;
  crearAll(): boolean;
};
type IAssistant = {
  getData(): JSON;
  crearAll(): boolean;
};

type IAnesthesia = {
  getData(): JSON;
  crearAll(): boolean;
};
type Inotes = {
  getData(): JSON;
  crearAll(): boolean;
};
export type ISegmentTabs = {
  tab_name: string;
  internal_tab_id: number;
  tab_internal_label_id: number;
  tab_internal_control_id: number;
  tab_column_rule_id: number;
  tab_table_name: string;
  tab_column_name: string;
  tab_display_name_1: string;
  tab_display_name_2: null | string;
  tab_display_name_3: null | string;
  tab_default_display_name_1: null | string;
  tab_default_display_name_2: null | string;
  tab_default_display_name_3: null | string;
  tab_column_not_null: boolean;
  tab_column_default_value: null | string;
  tab_column_default_id: number;
  tab_validation_schema_name: null | string;
  tab_place_holder: null | string;
  tab_tool_tip: null | string;
  tab_sequence_no: number;
  tab_is_header: boolean;
  tab_is_tab: boolean;
  columns?: ISegmentColumn;
  tab_visibility?: ISegmentColumn;
};
type ISegmentColumn = {
  txt_admission_number: ISegmentColumnValue;
  ddl_salutation: ISegmentColumnValue;
  txt_first_name: ISegmentColumnValue;
  txt_middle_name: ISegmentColumnValue;
  txt_last_name: ISegmentColumnValue;
  dt_age: ISegmentColumnValue;
  ddl_gender: ISegmentColumnValue;
  txt_cell_number: ISegmentColumnValue;
  txt_email_id: ISegmentColumnValue;
  txt_address1: ISegmentColumnValue;
  txt_address2: ISegmentColumnValue;
  ddl_country: ISegmentColumnValue;
  ddl_state: ISegmentColumnValue;
  ddl_district: ISegmentColumnValue;
  txt_city: ISegmentColumnValue;
  txt_pin_code: ISegmentColumnValue;
  txt_longitude: ISegmentColumnValue;
  txt_latitude: ISegmentColumnValue;

  ddl_procedure_department: ISegmentColumnValue;
  atc_procedure_name: ISegmentColumnValue;
  ddl_performing_method: ISegmentColumnValue;
  ddl_refer_by_type: ISegmentColumnValue;
  ddl_refer_department: ISegmentColumnValue;
  ddl_refer_doctor: ISegmentColumnValue;
  ddl_refer_type_code: ISegmentColumnValue;
  txt_refer_details: ISegmentColumnValue;
  txt_refer_name: ISegmentColumnValue;
  txt_refer_location: ISegmentColumnValue;
  dt_booking_date: ISegmentColumnValue;
  dt_booking_time: ISegmentColumnValue;
  txt_numeric: ISegmentColumnValue;
  txt_requested_by: ISegmentColumnValue;
  ddl_requested_relation: ISegmentColumnValue;
  txt_requested_mobile_number: ISegmentColumnValue;
  txt_requested_email: ISegmentColumnValue;
  swt_past_surgery_description: ISegmentColumnValue;
  swt_allergy_description: ISegmentColumnValue;
  swt_diabetes_description: ISegmentColumnValue;
  swt_covid_description: ISegmentColumnValue;
  txt_notes: ISegmentColumnValue;
  swt_billType: ISegmentColumnValue;
  lbl_requested_date: ISegmentColumnValue;
  swt_hiv_serum: ISegmentColumnValue;
  ddl_anesthesia: ISegmentColumnValue;
  lib_doctor_details: ISegmentColumnValue;
  lib_anesthesia_details: ISegmentColumnValue;

  lib_assistant_details: ISegmentColumnValue;
  swt_hypertension: ISegmentColumnValue;
  swt_viral_markers: ISegmentColumnValue;
  txt_viral_markers: ISegmentColumnValue;
  txt_check_list: ISegmentColumnValue;
};
interface ISegmentColumnValue {
  column_internal_label_id: number;
  column_internal_control_id: number;
  column_rule_id: number;
  column_table_name: string;
  column_name: string;
  column_display_name_1: string;
  column_display_name_2: null | string;
  column_display_name_3: null | string;
  column_visibility: boolean;
  column_default_display_name_1: null | string;
  column_default_display_name_2: null | string;
  column_default_display_name_3: null | string;
  column_not_null: boolean;
  column_default_value: null | string;
  column_default_id: number;
  column_validation_schema_name: null | string;
  column_place_holder: null | string;
  column_tool_tip: null | string;
  column_sequence_no: number;
  column_is_header: boolean;
  default_mode: null | string;
  column_not_null_alert_message: string;
  column_length_min_size: number;
  column_length_max_size: number;
}
interface IDefault {
  atc_search_result?: IRegistrationSearchReasult;
}
const defaultValue: IDefault = {
  atc_search_result: { search_flag: "all", patient_details: null },
};
export interface IPatient {
  patient_id: number;
  patient_encounter_id?: number;
  patient_address_id?: number;
  registration_number?: string;
  patient_name?: string;
  cell_phone?: string;
  gender?: string;
  age?: string;
  salutation_id?: number;
  First_name?: string;
  Middle_name?: string;
  last_name?: string;
  patient_address?: string;
  encounter_type?: string;
  ip_number?: string | null;
  ib_number?: string;
  avtar?: string;
  doctor_name?: string;
  doctor_id?: number;
  department_name?: string;
  admission_number?: string;
  admission_date?: string;
  registration_date?: string;
  bed_number?: string;
  facility_name?: string;
  room_name?: string;
  room_id?: number;
  bed_name?: string;
  floor_number?: string;
  abha_number?: string;
  email?: string;
  patient_relation_type?: string;
  patient_relative_name?: string;
  registration_date_with_time?: string;
}

interface IsectionProperty {
  isSavingLoading: boolean;
  isSavingShow: boolean;
  isUpdateShow: boolean;
  isNewLoading: boolean;
  isEditShow: boolean;
  isNavigator: boolean;
  isDisabled: boolean;
  patientDetails: IPatient | undefined;
}
interface Iprops {
  request_number: string | null;
  userPermission: IPermissionData | undefined;
}

const HCS_ot_booking_request_form_section = (props: Iprops) => {
  const [checkSelected, setCheckSelected] = React.useState<boolean>(false);
  const patientRef = React.useRef<IPatientRef>(null);
  const bookingRef = React.useRef<IBookingRef>(null);
  const assistantRef = React.useRef<IAssistant>(null);
  const surgeonRef = React.useRef<ISurgenRef>(null);
  const anesthesiaRef = React.useRef<IAnesthesia>(null);
  const noteRef = React.useRef<Inotes>(null);

  const [sectionProperty, setSectionProperties] = React.useState<
    IsectionProperty
  >({
    isSavingLoading: false,
    isNewLoading: false,
    isSavingShow: true,
    isUpdateShow: false,
    isEditShow: false,
    isNavigator: false,
    isDisabled: false,
    patientDetails: undefined,
  });
  const [otRequestDetails, setOtRequestDetails] = React.useState<
    IOtBookingRequestDetails | undefined
  >();

  const formMethods = useForm({
    defaultValues: defaultValue,
  });
  const {
    getValues,
    reset,
    handleSubmit,
    watch,
    setValue,
    formState: { isValid: fromIsValid },
  } = formMethods;

  const {
    isLoading: isFormLoading,
    error: formError,
    data: formData,
    isFetching: isFormFetching,

    isRefetching: isFormRefetching,
    refetch: formref,
    isError: isFormError,
  } = useQuery({
    queryKey: ["confirmation"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      let formName = "hcs_ot_booking_request_form";

      const res = await GetUserFormRuleEP(formName);

      if (res.data) {
        return res.data[0];
      }
      return {};
    },
  });
  // const {
  //   isLoading: isUserpremissionLoading,
  //   error: Userpremissionerror,
  //   data: UserPremissionDetails,
  //   isFetching: isUserPremissionFetching,
  //   isError: isUserPremissionError,
  //   refetch: Userpremissionref,
  // } = useQuery({
  //   queryKey: ["hcs_ot_booking_request_form"],
  //   // enabled: Number(patientId) > 0,
  //   refetchOnWindowFocus: false,
  //   queryFn: async () => {
  //     return await GetUserPermissionEP(
  //       "HCS/hcs_ot_booking_request_form",
  //       true,
  //       5,
  //       1,
  //       "",
  //     );
  //   },
  // });
  // console.log("UserPremissionDetailsOT", UserPremissionDetails);
  const getPermission = React.useMemo(() => {
    return {
      add_allowed: props?.userPermission?.add_allowed ?? false,
      update_allowed: props?.userPermission?.update_allowed ?? false,
      delete_allowed: props?.userPermission?.delete_allowed ?? false,
      print_allowed_allowed: props?.userPermission?.print_allowed ?? false,
    };
  }, [props?.userPermission]);
  const segmentColValues:
    | IRegistrationFormTab
    | undefined = React.useMemo(() => {
    const segmentValues: IRegistrationFormTab = {};
    if (!isFormError && formData) {
      for (const [key, value] of Object.entries(formData)) {
        if (Array.isArray(value)) {
          for (const f_tabs of value) {
            segmentValues[
              (f_tabs.tab_internal_control_id as unknown) as "tba_ot_req_patient_details"
            ] = f_tabs;

            for (const c_tabs of Object.entries(f_tabs)) {
              var ccl = new Map();
              if (Array.isArray(c_tabs[1])) {
                for (const f_ccl of c_tabs[1]) {
                  ccl.set(f_ccl.column_internal_control_id, f_ccl);
                }

                segmentValues[
                  (f_tabs?.tab_internal_control_id as unknown) as "tba_ot_req_patient_details"
                ]!.columns = Object.fromEntries(ccl);
              }
            }
          }
        }
      }

      return {
        ...segmentValues,
        // ...segmentValues, column_form_rule_id: formData?.column_form_rule_id, form_name: formData?.form_name
        // , display_name: formData?.display_name
      };
    }
  }, [formData]);

  console.log("formData", segmentColValues);

  React.useEffect(() => {
    if (props?.request_number || props?.request_number != "") {
      getOtDetails(props?.request_number ?? "");
      props?.request_number
        ? setSectionProperties((prev) => ({
            ...prev,
            isUpdateShow: false,
            isSavingShow: false,
            isDisabled: true,
            isEditShow: true,
          }))
        : setSectionProperties((prev) => ({
            ...prev,
            isUpdateShow: false,
            isSavingShow: true,
            isDisabled: false,
            isEditShow: false,
          }));
    } else {
      //setSectionProperties((prev) => ({ ...prev, isUpdateShow: false, isSavingShow: true }));
    }
  }, [props?.request_number]);

  const getOtDetails = async (request_number: string) => {
    let otDetails = await GetOTDetailsEP(request_number);
    if (otDetails.action == "success") {
      if (otDetails.data) {
        let json: IOtBookingRequestDetails = otDetails.data;
        if (json) {
          setOtRequestDetails(json);
        }
        // setCheckSelected(false)
      }
    }
  };
  React.useEffect(() => {
    if (otRequestDetails !== null && otRequestDetails) {
      setCheckSelected(false);
    }
  }, [otRequestDetails]);
  React.useEffect(() => {
    if (otRequestDetails != undefined && otRequestDetails?.ssn_number != "") {
      const vpatient_details = {
        avtar: otRequestDetails?.avtar ?? "",
        salutation: "",
        gender: otRequestDetails?.gender_code ?? "",
        age: otRequestDetails?.age ?? "",
        ssn: otRequestDetails?.ssn_number ?? "",
        patient_name: otRequestDetails?.full_name_salutation ?? "",
        patient_id: otRequestDetails?.patient_id ?? 0,
        patient_encounter_id:
          Number(otRequestDetails?.patient_encounter_id) ?? 0,
        registation_no: otRequestDetails?.ssn_number ?? "",
      };
      setValue("atc_search_result", {
        search_flag: "all",
        patient_details: vpatient_details ?? null,
      });
    }
  }, [otRequestDetails]);
  const onHandleItemClick = React.useCallback(async (employee_id: number) => {
    setSectionProperties((prev) => ({ ...prev, isNavigator: false }));
    //employeeRef()
  }, []);
  const handleOnSubheaderButtonClick = (flag: buttonCodes, value: string) => {
    if (flag == "SAVE") {
      validateInfo();
    }

    if (flag === "NEW") {
      clearAll(true);
      setCheckSelected(true);
    }
  };
  const Rfdata = watch("atc_search_result");
  // React.useEffect(() => {
  //     clearAll(true)
  // }, [Rfdata])
  console.log("Rfdata", Rfdata);
  const handleGetpatientDetail = React.useCallback(
    async (vPatientData: IPatient) => {
      console.log("vPatientData", vPatientData);
      setSectionProperties((prev) => ({
        ...prev,
        patientDetails: vPatientData,
      }));
    },
    [sectionProperty],
  );
  console.log("patientDetails", sectionProperty.patientDetails);

  const validateInfo = async (showToast: boolean = true) => {
    debugger;
    var patientDetails = sectionProperty.patientDetails;

    var bookingDetails = await bookingRef.current?.getData();

    var json = {
      bill_category_code: patientDetails,
      ...patientDetails,
      ...bookingDetails,
      ...{
        created_by: 1,
        org_id: 1,
        installation_id: 1,
        session_id: 1,
        approval_flag: "Pending",
        status: 1,
        ot_request_id: otRequestDetails?.ot_request_id,
      },
    };
    // Object.keys(json).map(function(key, index) {
    //   if (json[key] == "") {
    //     json[key] = null;
    //   }
    // });
    debugger;

    var surgeonDetails = await surgeonRef.current?.getData();

    var assistantDetails = await assistantRef.current?.getData();
    var anesthesiaDetails = await anesthesiaRef.current?.getData();
    var notesDetails: any = await noteRef.current?.getData();
    console.log("notesDetails", notesDetails?.notes);
    const json_ot_booking_notes: any = {
      ...notesDetails,
    };
    console.log("json_ot_booking_notes", json_ot_booking_notes.notes);
    const json_ot_booking_surgeon: ISurgeonDetails = {
      consultationList: [],
      ...surgeonDetails,
    };
    const json_ot_booking_anesthesia: IAnesthesiaDetails = {
      AnesthesiaList: [],
      ...anesthesiaDetails,
    };
    const json_ot_booking_assistant: IAssistantDetails = {
      assistantList: [],
      ...assistantDetails,
      department_id: 1,
    };
    console.log("json_ot_booking_surgeon", json_ot_booking_surgeon);
    console.log("json_ot_booking_assistant", json_ot_booking_assistant);

    console.log("json_ot_booking_anesthesia", json_ot_booking_anesthesia);
    if (
      segmentColValues?.tab_ot_team?.tab_visibility &&
      segmentColValues?.tab_ot_team?.tab_column_not_null
    ) {
      debugger;
      if (
        !json_ot_booking_surgeon?.consultationList ||
        !Array.isArray(json_ot_booking_surgeon.consultationList) ||
        json_ot_booking_surgeon.consultationList.length === 0 ||
        json_ot_booking_surgeon.consultationList.every(
          (item) => item === undefined,
        )
      ) {
        toast.warning("Surgeon List is not valid or blank");
        return;
      }

      if (
        !json_ot_booking_anesthesia?.AnesthesiaList ||
        !Array.isArray(json_ot_booking_anesthesia?.AnesthesiaList) ||
        json_ot_booking_anesthesia?.AnesthesiaList?.length === 0 ||
        json_ot_booking_anesthesia?.AnesthesiaList.every(
          (item) => item === undefined,
        )
      ) {
        toast.warning(`Anesthesia List is not blank`);
        return;
      }
      if (
        !json_ot_booking_assistant?.assistantList ||
        !Array.isArray(json_ot_booking_assistant?.assistantList) ||
        json_ot_booking_assistant?.assistantList?.length === 0 ||
        json_ot_booking_assistant?.assistantList.every(
          (item) => item === undefined,
        )
      ) {
        toast.warning(`Assistant List is not blank`);
        return;
      }
    }
    let request = {
      ot_request_id: otRequestDetails?.ot_request_id,
      json_ot_request: JSON.stringify(json),
      json_ot_booking_surgeon: JSON.stringify(
        json_ot_booking_surgeon?.consultationList,
      ),
      json_ot_booking_assistant: JSON.stringify(
        json_ot_booking_assistant?.assistantList,
      ),
      json_ot_booking_anesthesia: JSON.stringify(
        json_ot_booking_anesthesia?.AnesthesiaList,
      ),
      json_ot_booking_notes: JSON.stringify(json_ot_booking_notes?.notes),

      status: true,
      user_id: 1,
      session_id: null,
      language_id: 0,
      location_id: 0,
      installation_id: 1,
      org_id: 5,
      json_filter: null,
    };

    if (patientDetails != null && bookingDetails != null) {
      try {
        setSectionProperties((prev) => ({ ...prev, isSavingLoading: true }));
        let res = await InsertUpdateOTRequestEP(request);

        let data = res?.data;
        let action = res?.action;
        if (action === "success") {
          if (data) {
            let request_number = data?.ot_request_number;
            if (request_number != null) {
              //clearAll(true);
              getOtDetails(request_number);
            }
          }
          setSectionProperties((prev) => ({
            ...prev,
            isSavingLoading: false,
            isNavigator: true,
            isSavingShow: false,
            isUpdateShow: false,
            isEditShow: true,
            isDisabled: true,
          }));
          toast.success(
            <p>{res?.title}</p>,
            //<p>{res?.message?.description}</p>
          );
        } else {
          setSectionProperties((prev) => ({
            ...prev,
            isSavingLoading: false,
            isNavigator: true,
            //isSavingShow: false,
            // isUpdateShow: false,
            //  isEditShow: true,
            // isDisabled: true,
          }));

          toast.error(
            <p>{res?.title}</p>,
            //<p>{res?.message?.description}</p>
          );
        }
      } catch (error) {
        // setSectionProperties({ ...sectionProperty, isSavingLoading: false });
        setSectionProperties((prev) => ({ ...prev, isSavingLoading: false }));
        toast.error("Somethig went wrong. Please try Again.");
      }
    }
    return fromIsValid;
  };

  const clearAll = async (isClearAll: boolean) => {
    await patientRef.current?.crearAll();
    await bookingRef.current?.crearAll(isClearAll);
    reset(defaultValue);
    window.history.replaceState(null, "", window.location.pathname);
    setOtRequestDetails(undefined);
    setSectionProperties((prev) => ({
      ...prev,
      isUpdateShow: false,
      isSavingShow: true,
      isDisabled: false,
      isEditShow: false,
    }));
  };
  if (isFormLoading === true && isFormError === false) {
    return (
      <Loader1
        msg={isFormLoading === true ? "Loading..." : "Checking.."}
      ></Loader1>
    );
  }

  const handleEdit = () => {
    setSectionProperties((prev) => ({
      ...prev,
      isUpdateShow: true,
      isEditShow: false,
      isDisabled: false,
    }));
  };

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
            <Stack sx={{ flexDirection: "column", gap: "12px" }}>
              <ErrorBoundary fallback={<div>Something went wrong...!</div>}>
                <ActionContainer
                  renderFilters={undefined}
                  renderMain={undefined}
                >
                  {/* <Divider></Divider> */}

                  <Stack
                    sx={{
                      flexDirection: "row",
                      justifyContent: "space-between",
                      alignItems: "flex-end",
                    }}
                  >
                    <Box about="fluidbox" sx={headerBoxFluid1CSS}>
                      <Stack
                        sx={{
                          width: "350px !important",
                        }}
                      >
                        <PatientSearchRF
                          apiFn={() => {
                            return `${ApiBaseAddress}${vGlobalAPIPath}/v1/FDS/fds_patients/GetPatientQuickSearch?org_id=5&installation_id=1`;
                          }}
                          sx={{ display: "flex" }}
                          name="atc_search_result"
                          label="Search Patient"
                        ></PatientSearchRF>
                      </Stack>
                    </Box>
                    <ButtonContainer
                      P_label={
                        segmentColValues?.tab_ot_req_form_sub_header
                          ?.tab_display_name_1
                      }
                      P_ButtonSet={{
                        isNewVisible: true,
                        isNewLoading: sectionProperty.isNewLoading,
                        isSaveVisible:
                          sectionProperty?.isSavingShow &&
                          getPermission?.add_allowed,
                        isSaveLoading: sectionProperty.isSavingLoading,
                      }}
                      handleOnSubheaderButtonClick={
                        handleOnSubheaderButtonClick
                      }
                    >
                      {sectionProperty?.isUpdateShow && (
                        <Button
                          onClick={() => validateInfo()}
                          size="sm"
                          loading={Boolean(sectionProperty.isSavingLoading)}
                          //variant="soft"
                          //color="primary"
                          // startDecorator={<SaveIcon sx={{ ...iconSize_15px }} />}
                          startDecorator={
                            <SystemUpdateAltIcon sx={{ ...iconSize_15px }} />
                          }
                        >
                          {"Update"}
                        </Button>
                      )}

                      {sectionProperty?.isEditShow &&
                        getPermission?.update_allowed &&
                        otRequestDetails?.approval_flag !== "Approved" && (
                          <Button
                            onClick={() => handleEdit()}
                            size="sm"
                            loading={Boolean(sectionProperty.isSavingLoading)}
                            startDecorator={
                              <BorderColorIcon sx={{ ...iconSize_15px }} />
                            }
                          >
                            {"Edit"}
                          </Button>
                        )}
                    </ButtonContainer>
                  </Stack>
                </ActionContainer>
              </ErrorBoundary>

              <Grid container sx={containerSpacing1CSS}>
                {segmentColValues?.tba_ot_req_patient_details
                  ?.tab_visibility && {
                  ////OPD //   </Grid> //  <Fds_patient_registration_details_segment1 patient_id={Rfdata?.patient_details?.patient_id ?? 0} ssn_number={Rfdata?.patient_details?.ssn ?? ''}></Fds_patient_registration_details_segment1> //      <Grid xs={12}>
                  ...(Rfdata?.patient_details?.patient_encounter_id ? (
                    <Grid xs={12}>
                      <LayoutSet2
                        title={
                          Number(sectionProperty?.patientDetails?.patient_id) >
                          0
                            ? Rfdata?.patient_details?.patient_name
                            : "Patients Detail"
                        }
                        subtitle={
                          <Stack
                            direction={"row"}
                            sx={{
                              marginLeft: "5px",
                            }}
                          >
                            <Typography>
                              {(sectionProperty?.patientDetails
                                ?.registration_number ??
                                sectionProperty?.patientDetails
                                  ?.registration_number) && (
                                <React.Fragment>
                                  <Tooltip arrow title={"UHID Number"}>
                                    <span>
                                      {sectionProperty?.patientDetails
                                        ?.registration_number ??
                                        sectionProperty?.patientDetails
                                          ?.registration_number}
                                    </span>
                                  </Tooltip>{" "}
                                  ({" "}
                                  <Tooltip arrow title={"Registration Date"}>
                                    <span>
                                      {sectionProperty?.patientDetails?.registration_date_with_time?.split(
                                        " ",
                                      )[0] ?? ""}
                                    </span>
                                  </Tooltip>{" "}
                                  )
                                </React.Fragment>
                              )}

                              <React.Fragment>
                                {sectionProperty?.patientDetails
                                  ?.admission_number && (
                                  <React.Fragment>
                                    {" | "}
                                    <Tooltip arrow title={"Admission Number"}>
                                      <span>
                                        {
                                          sectionProperty?.patientDetails
                                            ?.admission_number
                                        }
                                      </span>
                                    </Tooltip>
                                  </React.Fragment>
                                )}
                                {sectionProperty?.patientDetails
                                  ?.admission_date && (
                                  <>
                                    {" | "}
                                    <Tooltip arrow title={"Admission Date"}>
                                      <span>
                                        {
                                          sectionProperty?.patientDetails
                                            ?.admission_date
                                        }
                                      </span>
                                    </Tooltip>
                                  </>
                                )}
                                {sectionProperty?.patientDetails
                                  ?.bed_number && (
                                  <>
                                    {" | "}
                                    <Tooltip arrow title={"Bed Number"}>
                                      <span>
                                        {
                                          sectionProperty?.patientDetails
                                            ?.bed_number
                                        }
                                      </span>
                                    </Tooltip>
                                  </>
                                )}

                                {sectionProperty?.patientDetails
                                  ?.doctor_name && (
                                  <>
                                    {" | "}
                                    <Tooltip
                                      arrow
                                      title={
                                        "Primary Doctor Name ( Deparment )"
                                      }
                                    >
                                      <span>
                                        {checkIFNotNullANDNotEmpty(
                                          sectionProperty?.patientDetails
                                            ?.doctor_name ?? "",
                                        )
                                          ? sectionProperty?.patientDetails
                                              ?.doctor_name +
                                            (sectionProperty?.patientDetails
                                              ?.department_name &&
                                            sectionProperty?.patientDetails
                                              ?.department_name !== ""
                                              ? " ( " +
                                                (sectionProperty?.patientDetails
                                                  ?.department_name ?? "") +
                                                " )"
                                              : "")
                                          : ""}
                                      </span>
                                    </Tooltip>
                                  </>
                                )}
                              </React.Fragment>
                            </Typography>
                          </Stack>
                        }
                        widgetIcon={
                          <OtwidgetIcon
                            gender={
                              sectionProperty?.patientDetails?.gender ?? ""
                            }
                          ></OtwidgetIcon>
                        }
                      >
                        <Fds_patient_admitted_details_segment1
                          patient_id={Rfdata?.patient_details?.patient_id ?? 0}
                          patient_encounter_id={
                            Rfdata?.patient_details?.patient_encounter_id
                          }
                          isAddressSectionVisible={true}
                          handleGetpatientDetail={handleGetpatientDetail}
                        ></Fds_patient_admitted_details_segment1>
                      </LayoutSet2>
                    </Grid>
                  ) : (
                    <Grid xs={12}>
                      <LayoutSet2
                        title={
                          <Grid container>
                            <Grid xs={12} sm={6} md={12}>
                              <Stack
                                direction="row"
                                alignItems="center"
                                gap={0.5}
                              >
                                <Tooltip title={""}>
                                  <Typography
                                    startDecorator={
                                      Rfdata?.patient_details?.gender !==
                                      "Male" ? (
                                        <SVG_Male_Icon fontColor="#077263" />
                                      ) : (
                                        <SVG_Female_Icon fontColor="#077263" />
                                      )
                                    }
                                    noWrap
                                  >
                                    {"Patient Details"}
                                  </Typography>
                                </Tooltip>
                                {Rfdata?.patient_details && (
                                  <React.Fragment>
                                    <Divider orientation="vertical"></Divider>

                                    <Typography
                                      sx={CSSListTextStyleTitle1}
                                      noWrap
                                    >
                                      {" "}
                                      {"Name"}
                                    </Typography>

                                    <Typography sx={CSSListTextStyleTitle1}>
                                      {":"}
                                    </Typography>
                                    <Typography
                                      sx={CSSListTextStyleTitle1}
                                      noWrap
                                    >
                                      {` ${Rfdata?.patient_details?.patient_name} `}
                                    </Typography>
                                  </React.Fragment>
                                )}
                              </Stack>
                            </Grid>
                          </Grid>
                        }
                        subtitle={
                          Rfdata?.patient_details && (
                            <Grid container about="subgrid">
                              <Grid xs={12} sm={12} md={12}>
                                <Stack
                                  direction="row"
                                  alignItems="flex-start"
                                  gap={0.5}
                                >
                                  <Typography sx={CSSListTextStyleTitle1}>
                                    {`${"      " + "OPD" + " "}   | ${Rfdata
                                      ?.patient_details?.registation_no ?? ""}`}
                                  </Typography>
                                </Stack>
                              </Grid>
                            </Grid>
                          )
                        }
                      >
                        <Fds_patient_registration_details_segment2
                          patient_id={Rfdata?.patient_details?.patient_id ?? 0}
                          handleGetpatientDetail={handleGetpatientDetail}
                        ></Fds_patient_registration_details_segment2>
                      </LayoutSet2>
                    </Grid>
                  )),
                }}

                {segmentColValues?.tba_ot_req_booking_details
                  ?.tab_visibility && (
                  <Grid
                    xs={12}
                    sx={{
                      ...(sectionProperty?.isDisabled && {
                        //opacity: 0.5,
                        pointerEvents: "none",
                      }),
                    }}
                  >
                    <HCS_ot_booking_request_details_segment
                      otBookingRequestDetails={otRequestDetails ?? undefined}
                      columnRules={segmentColValues?.tba_ot_req_booking_details}
                      patient_details={Rfdata?.patient_details ?? undefined}
                      patientDetailAll={sectionProperty.patientDetails}
                      ref={bookingRef}
                    ></HCS_ot_booking_request_details_segment>
                  </Grid>
                )}
              </Grid>
              {segmentColValues?.tab_ot_team?.tab_visibility && (
                <LayoutSet2
                  title={
                    <Typography
                      startDecorator={<GroupsIcon sx={{ fontSize: "20px" }} />}
                    >
                      {" "}
                      {segmentColValues?.tab_ot_team?.tab_display_name_1}{" "}
                    </Typography>
                  }
                  expanded={
                    segmentColValues?.tab_ot_team?.tab_display_name_2 ===
                    "EXPANDED"
                      ? true
                      : false
                  }
                >
                  <Grid container sx={containerSpacing1CSS}>
                    {segmentColValues?.tba_ot_surgeon?.tab_visibility && (
                      <Grid xs={12} sm={12} md={6}>
                        <Hcs_ot_booking_confirmation_form_consultation_segment
                          consultation={otRequestDetails?.DOC ?? []}
                          ref={surgeonRef}
                          columnRules={segmentColValues?.tba_ot_surgeon}
                        ></Hcs_ot_booking_confirmation_form_consultation_segment>
                      </Grid>
                    )}
                    {segmentColValues?.tba_anesthesia?.tab_visibility && (
                      <Grid xs={12} sm={12} md={6}>
                        <Hcs_ot_booking_confirmation_form_anesthesia_segment
                          anesthesia={otRequestDetails?.ANESTHE ?? []}
                          ref={anesthesiaRef}
                          columnRules={segmentColValues?.tba_anesthesia}
                        ></Hcs_ot_booking_confirmation_form_anesthesia_segment>
                      </Grid>
                    )}

                    {segmentColValues?.tba_ot_assistant?.tab_visibility && (
                      <Grid xs={12} sm={12} md={6}>
                        <Hcs_ot_booking_confirmation_form_assistant_segment
                          assistant={otRequestDetails?.NUR ?? []}
                          ref={assistantRef}
                          columnRules={segmentColValues?.tba_ot_assistant}
                        ></Hcs_ot_booking_confirmation_form_assistant_segment>
                      </Grid>
                    )}
                  </Grid>
                </LayoutSet2>
              )}
              {segmentColValues?.tab_ot_check_list?.tab_visibility && (
                <Grid xs={12}>
                  <LayoutSet2
                    title={
                      <Typography
                        startDecorator={
                          <GroupsIcon sx={{ fontSize: "20px" }} />
                        }
                      >
                        {
                          segmentColValues?.tab_ot_check_list
                            ?.tab_display_name_1
                        }{" "}
                      </Typography>
                    }
                    expanded={
                      segmentColValues?.tab_ot_check_list
                        ?.tab_display_name_2 === "EXPANDED"
                        ? true
                        : false
                    }
                  >
                    <Grid xs={12} sm={12} md={12}>
                      <Hcs_ot_booking_request_notes_segment
                        ref={noteRef}
                        columnRules={segmentColValues?.tab_ot_check_list}
                        NOTELIST={otRequestDetails?.NOTELIST ?? []}
                      ></Hcs_ot_booking_request_notes_segment>
                    </Grid>
                  </LayoutSet2>
                </Grid>
              )}
            </Stack>

            <NavigatorContainer>
              <ErrorBoundary fallback={<div>Something went wrong...!</div>}>
                <Hcs_ot_booking_request_navigator_segment
                  onHandleItemClick={onHandleItemClick}
                  sectionProperty={sectionProperty.isNavigator}
                  checkSelected={checkSelected}
                ></Hcs_ot_booking_request_navigator_segment>
              </ErrorBoundary>
            </NavigatorContainer>
          </Stack>
        )}
      </FormProvider>
    </React.Fragment>
  );
};

export default React.memo(HCS_ot_booking_request_form_section);
HCS_ot_booking_request_form_section.displayName =
  "HCS_ot_booking_request_form_section";
