"use client";
import {
  containerSpacing1CSS,
  containerSpacing2CSS,
  headerBoxFluid1CSS,
  headerStackFluid1CSS,
} from "@acutech_appearance/customStyle";
import ActionContainer from "@acutech_CONTAINTER/ActionContainer";
import ButtonContainer from "@acutech_CONTAINTER/ButtonContainer";
import NavigatorContainer from "@acutech_CONTAINTER/NavigatorContainer";

import StopIcon from "@mui/icons-material/Stop";
import {
  Avatar,
  Box,
  Button,
  Grid,
  ListItemDecorator,
  Option,
  Stack,
  Typography,
} from "@mui/joy";
import * as React from "react";
import { ErrorBoundary } from "react-error-boundary";
import { AV_flipUpMap } from "@acutech_utils/AnimationVariant";
import SelectRF from "@acutech_lib/SelectRF";
import { FormProvider, useForm } from "react-hook-form";
import { v4 as uuidv4 } from "uuid";
import ThumbUpIcon from "@mui/icons-material/ThumbUp";
import ThumbDownIcon from "@mui/icons-material/ThumbDown";
import { AnimatePresence, motion } from "framer-motion";
import Dms_radiology_test_result_navigator_seg from "./dms_radiology_test_result_navigator_seg";
import Dms_radiology_test_result_patient_details_seg from "./dms_radiology_test_result_patient_details_seg";
import Dms_radiology_test_result_investigation_list_seg from "./dms_radiology_test_result_investigation_list_seg";
import {
  IJsonMammogram,
  IMammogramTable,
  INavigatorItem,
  IRadiologyTestResultTabs,
} from "./Idms_radiology_test_result_entry_section";
import { useQuery } from "@tanstack/react-query";
import { GetUserFormRuleEP } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/SYM_FormsRulesWEB";
import { CustomPageLoadError } from "@acutech_utils/uErrors/CustomPageLoadError";
import Loader1 from "../../../../_Layouts/Loader1";
import ReplayIcon from "@mui/icons-material/Replay";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";
import { IUSGData } from "../dms_radiology_test_result_entry_usg/IDms_radiology_test_result_entry_usg_segment";
import { IXrayData } from "../dms_radiology_test_result_entry_xray/IDms_radiology_test_result_entry_xray_segment";
import { IMRIData } from "../dms_radiology_test_result_entry_mri/IDms_radiology_test_result_entry_mri_segment";
import { IEchoTest } from "./Idms_test_echo_seg";
import { IPatientAdmissionBillingDetails } from "@acutech_WEP_GLOBAL/FDS/fds_patient_detailsWEB/Ifds_patient_detailsWEB";
import { IPatientRegDetailsTem1 } from "@acutech_modules/FDS/fds_templates/Ifds_patient_registration_details_segment";
import { IPatientTemplateRes1 } from "@acutech_modules/FDS/fds_templates/fds_patient_admitted_details_segment1";
import { IPermissionData } from "@acutech_WEP_GLOBAL/SYM/sym_user_permissionsWEB/Isym_user_permissionsWEB";
import {
  GetIPDRadiologyTestItemDetailsEP,
  GetOPDRadiologyTestItemDetailsEP,
  InsertUpdatePatientRadiologyTestResultsEP,
  UpdateRadioPatientResultApprovalStatusEP,
} from "@acutech_WEP_FORMS/DMS/dms_radiology_resultsWEB/dms_radiology_resultsWEB";
import { toast } from "react-toastify";
import { truncate } from "node:fs";
import { ITextData } from "../dms_radiology_test_result_entry_text/IDms_radiology_test_result_entry_text_segment";
import { format } from "date-fns";
import { ICTScanData } from "../dms_radiology_test_result_entry_ct_scan/IDms_radiology_test_result_entry_ct_scan_segment";
import {
  IEchoData,
  IMeasureData,
  IValueData,
} from "../dms_radiology_test_result_entry_text/IDms_radiology_test_result_entry_text_segment";
import { GetDoctorsAgainstSpecializationEP } from "@acutech_WEP_GLOBAL/FDS/fds_doctors_specializationsWEB/fds_doctors_specializationsWEB";
import { GetStatusValueEP } from "@acutech_WEP_GLOBAL/SYM/SYM_StatusWEB/SYM_StatusWEB";

type ILoadings = {
  isNewLoading: boolean;
  isSavingLoading: boolean;
  sectionKey: string;
};

interface IActionFields {
  ddl_default_radiologist_1: string;
  ddl_default_radiologist_2: string;
  ddl_default_radiologist_3: string;
}
const initValues: IActionFields = {
  ddl_default_radiologist_1: "",
  ddl_default_radiologist_2: "",
  ddl_default_radiologist_3: "",
};
export type IInvestigationListDataRef = {
  getData(): {
    MammoJsonData: {
      mammogram_data: IJsonMammogram[];
      mammogram_tabel: IMammogramTable[];
    };
    USGList: { params: ICTScanData[] };
    ctScanData: { params: ICTScanData[] };
    textData: { params: ITextData[] };
    xRayData: { params: ICTScanData[] };
    mriData: { params: ICTScanData[] };
    echoData: { echo_data: IEchoData[] };
  };
};
interface IProps {
  billing_number: number | string | null;
  bill_type: string | null;
  billing_date: string | null;
  billing_header_id: string | number | null;
  patient_test_result_id: string | null | number;
  userPermission: IPermissionData | undefined;
}
const Dms_radiology_test_result_entry_sec = (props: IProps) => {
  const InvestigationListData = React.useRef<IInvestigationListDataRef>(null);
  const [sectionProperty, setSectionProperties] = React.useState<ILoadings>({
    isNewLoading: false,
    isSavingLoading: false,
    sectionKey: uuidv4(),
  });
  const [saveTab, setSaveTab] = React.useState<string>("");
  const [patientIds, setPatientIds] = React.useState<{
    patient_id: number;
    encounter_id: number;
    temp_bill: string;
    billing_header_id: number;
    patient_test_result_id: number;
  }>({
    patient_id: 0,
    encounter_id: 0,
    temp_bill: "",
    billing_header_id: 0,
    patient_test_result_id: 0,
  });
  const { SessionUser, isAuthLoading } = useCheckAuthentication();
  const formMethods = useForm({
    mode: "onBlur",
    defaultValues: initValues,
  });
  const {
    handleSubmit,
    watch,
    setValue,
    clearErrors,
    reset,
    getValues,
    formState: { isValid: fromIsValid },
    setFocus,
  } = formMethods;
  const [saveIds, setSaveIds] = React.useState<
    {
      action: string;
      billing_line_id: number;
      display: string;
      patient_test_result_id: number;
      test_type: string;

      approval_status_code?: string;

      id?: number;
    }[]
  >([]);
  const {
    isFetching: isFormFetching,
    isRefetching: isFormRefetching,
    isLoading: isFormLoading,
    error: formError,
    data: formData,
    isError: isFormError,
    refetch,
  } = useQuery({
    queryKey: ["radiology_test_result_entry"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      let formName = "dms_radiology_test_result_entry";

      const res = await GetUserFormRuleEP(formName);

      if (res.data[0]) {
        return res.data[0];
      }
      return {};
    },
  });
  if (isFormError) {
    throw new CustomPageLoadError(
      "SERVER_ERROR",
      "E0001",
      "RadiologyTestResultEntryDataQuery",
      "dms_radiology_test_result_entry_sec",
      null,
      "System error message",
      "Custom",
      "Oh no! Something went wrong.",
    );
  }
  const segmentColValues: IRadiologyTestResultTabs | undefined =
    React.useMemo(() => {
      const segmentValues: IRadiologyTestResultTabs = {
        tab_radiology_test_result_entry: undefined,
      };
      if (!isFormError && formData) {
        for (const [key, value] of Object.entries(formData)) {
          if (Array.isArray(value)) {
            for (const f_tabs of value) {
              segmentValues[
                f_tabs.tab_internal_control_id as unknown as "tab_radiology_test_result_entry"
              ] = f_tabs;

              for (const c_tabs of Object.entries(f_tabs)) {
                var ccl = new Map();
                if (Array.isArray(c_tabs[1])) {
                  for (const f_ccl of c_tabs[1]) {
                    ccl.set(f_ccl.column_internal_control_id, f_ccl);
                  }

                  segmentValues[
                    f_tabs.tab_internal_control_id as unknown as "tab_radiology_test_result_entry"
                  ]!.columns = Object.fromEntries(ccl);
                }
              }
            }
          }
        }

        return {
          ...(segmentValues as IRadiologyTestResultTabs),
          ...(segmentValues as IRadiologyTestResultTabs),
          column_form_rule_id: formData?.column_form_rule_id,
          form_name: formData?.form_name,
          display_name: formData?.display_name,
        } as IRadiologyTestResultTabs;
      }
    }, [formData]);
  console.log(
    "formData",
    segmentColValues?.tab_investigation_list_filter_tabs,
    formData,
  );
  const [patientDetail, setPatientsDetail] = React.useState<
    (IPatientAdmissionBillingDetails & IPatientRegDetailsTem1) | null
  >();

  const {
    isLoading: isDoctorsLoading,
    error: Doctorserror,
    data: doctorsData,
    isFetching: isDoctorsFetching,
    isError: isDoctorsError,
    refetch: Doctorsref,
  } = useQuery({
    queryKey: ["doctorsAganistRRadiology"],

    refetchOnWindowFocus: false,
    queryFn: async () => {
      const filData = { specialization_code: "RADIO" };
      return await GetDoctorsAgainstSpecializationEP(
        "DOC",
        0,
        JSON.stringify(filData),
      );
    },
  });

  const {
    isLoading: isSamplePathoDataIPDLoading,
    error: SamplePathoDataIPDerror,
    data: SamplePathoDataIPD,
    isFetching: isSamplePathoDataIPDFetching,
    isError: isSamplePathoDataIPDError,
    refetch: SamplePathoDataIPDref,
  } = useQuery({
    queryKey: [
      "Radiology_SamplePatho_IPD_Data",
      props?.billing_header_id,
      props?.billing_number,
    ],

    refetchOnWindowFocus: false,
    queryFn: async () => {
      return await GetIPDRadiologyTestItemDetailsEP(
        "",
        Number(props?.billing_header_id) ?? 0,
        props?.billing_number?.toString() ?? "",
        // props?.profileValue?.profile_defind_value ??
        "",
        0,
        0,
        true,
        1,
        5,
      );
    },
  });
  const {
    isLoading: isSamplePathoDataOPDLoading,
    error: SamplePathoDataOPDerror,
    data: SamplePathoDataOPD,
    isFetching: isSamplePathoDataOPDFetching,
    isError: isSamplePathoDataOPDError,
    refetch: SamplePathoDataOPDref,
  } = useQuery({
    queryKey: [
      "Radiology_SamplePatho_OPD_Data",
      props?.billing_header_id,
      // props?.profileValue?.profile_defind_value,
    ],
    enabled: Number(props?.billing_header_id) > 0,
    refetchOnWindowFocus: false,
    queryFn: async () => {
      return await GetOPDRadiologyTestItemDetailsEP(
        "",
        Number(props?.billing_header_id) ?? 0,
        "",
        0,
        5,
        true,
        1,
        5,
      );
    },
  });

  const handleGetpatientDetail = React.useCallback(
    async (
      vPatientData:
        | IPatientAdmissionBillingDetails
        | IPatientRegDetailsTem1
        | IPatientTemplateRes1,
    ) => {
      console.log("patientDetail-", vPatientData);

      setPatientsDetail(
        vPatientData as IPatientAdmissionBillingDetails &
          IPatientRegDetailsTem1,
      );
    },
    [],
  );
  React.useEffect(() => {
    setPatientIds({
      patient_id: patientDetail?.patient_id ?? 0,
      encounter_id: patientDetail?.patient_encounter_id ?? 0,
      temp_bill: props?.billing_number?.toString() ?? "",
      billing_header_id: Number(props?.billing_header_id) ?? 0,
      patient_test_result_id:
        props?.patient_test_result_id === "null"
          ? 0
          : Number(props?.patient_test_result_id),
    });
  }, [patientDetail]);

  const [isSaving, setIsSaving] = React.useState(false);
  const getPermission = React.useMemo(() => {
    return {
      add_allowed: props?.userPermission?.add_allowed ?? false,
      update_allowed: props?.userPermission?.update_allowed ?? false,
      delete_allowed: props?.userPermission?.delete_allowed ?? false,
      print_allowed_allowed: props?.userPermission?.print_allowed ?? false,
    };
  }, [props?.userPermission]);

  const [billingNo, setBillingNo] = React.useState({
    billing_num: props?.billing_number,
    bill_type: props?.bill_type,
    billing_header_no: props?.billing_header_id,
    billing_date: props?.billing_date,
    patient_test_result_id:
      props?.patient_test_result_id === "null"
        ? 0
        : Number(props?.patient_test_result_id),
  });
  const pathologist1Watch = watch("ddl_default_radiologist_1");
  const [header_ref_id, setheader_ref_id] = React.useState(uuidv4());

  const [checkUpdate, setCheckUpdate] = React.useState(true);
  React.useEffect(() => {
    if (
      props?.billing_number &&
      props?.bill_type &&
      props?.billing_date &&
      props?.billing_header_id &&
      props?.patient_test_result_id
    ) {
      setBillingNo({
        billing_num: props?.billing_number,
        bill_type: props?.bill_type,
        billing_header_no: props?.billing_header_id,
        billing_date: props?.billing_date,
        patient_test_result_id:
          props?.patient_test_result_id === "null"
            ? 0
            : Number(props?.patient_test_result_id),
      });
      setSaveTab("");
    }
  }, [
    props?.billing_number,
    props?.bill_type,
    props?.billing_date,
    props?.billing_header_id,
    props?.patient_test_result_id,
  ]);
  const { data: getApprovalStatusValue } = useQuery({
    queryKey: ["DMS_TEST_APPROVAL_STATUS", "RADIOLOGY"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      return await GetStatusValueEP("DMS_TEST_APPROVAL_STATUS");
    },
  });
  const [edit, setEdit] = React.useState(false);
  React.useEffect(() => {
    if (
      patientIds?.patient_test_result_id !== null &&
      Number(patientIds?.patient_test_result_id) > 0
    ) {
      setEdit(true);
    } else if (Number(patientIds?.patient_test_result_id) === 0) {
      setEdit(false);
    } else {
      setEdit(false);
    }
  }, [patientIds?.patient_test_result_id]);
  // newpr
  const handleOnSave = async () => {
    setIsSaving(true);
    setCheckUpdate(false);
    const headerData = {
      header_ref_no: header_ref_id,
      patient_id: patientIds?.patient_id,
      billing_header_id: patientIds?.billing_header_id,
      tested_date: new Date(),
      bill_creation_date: new Date(),
      billing_number: patientIds?.temp_bill,

      Additional_info_field20: "dms_patient_test_result",
      patient_test_result_id: patientIds?.patient_test_result_id,
    };
    const jsonData = await InvestigationListData.current?.getData();
    const textTypeData = jsonData?.textData?.params?.map((x) => {
      return {
        test_component_id: x?.test_component_id,
        result_type: x?.result_type,
        analyzer_machine_id: null,
        patient_id: patientIds?.patient_id ?? 0,
        billing_line_id: x?.billing_line_id,
        billing_header_id: x?.billing_header_id,
        line_number: x?.line_number,
        item_name: x?.item_name,
        item_id: x?.item_id,
        service_department_id: x?.service_department_id,
        patho_test_type: x?.patho_test_type,
        save_status: x?.save_status,
        pending_status: x?.pending_status,
        sample_required: x?.sample_required,
        status: x?.status,
        house_type: x?.house_type,
        package_name: x?.package_name,
        ddl_radiologist: x?.ddl_radiologist,
        remarks_label: x?.remarks_label,
        special_instruction_label_abnormal:
          x?.special_instruction_label_abnormal,
        special_instruction_label_normal: x?.special_instruction_label_normal,
        note_type: x?.note_type,
        note_type_remarks: x?.note_type_remarks,
        special_instruction_normal: x?.special_instruction_normal,
        special_instruction_abnormal: x?.special_instruction_abnormal,
        remarks: x?.remarks,
        sample_type: x?.sample_type,
        sample_collection_date: x?.sample_collection_date
          ? format(new Date(x?.sample_collection_date), "yyyy-MM-dd HH:mm:ss")
          : null,
        sample_collected_by: x?.sample_collected_by,
        report_date: x?.report_date
          ? format(new Date(x?.report_date), "yyyy-MM-dd HH:mm:ss")
          : null,
        report_time: x?.report_time
          ? format(new Date(x?.report_time), "yyyy-MM-dd HH:mm:ss")
          : null,
        is_show_remarks: x?.is_show_remarks,
        is_special_instruction: x?.is_special_instruction,
        details: x?.details,
        chk_checkbox: x?.chk_checkbox,
        header_ref_no: header_ref_id,
        file_details: x?.file_details,
      };
    });

    const ctScanData = jsonData?.ctScanData?.params?.map((x) => {
      return {
        test_component_id: x?.test_component_id,
        result_type: x?.result_type,
        ddl_direction: x?.ddl_direction,
        ddl_templete: x?.ddl_templete,
        ddl_entered_by: x?.ddl_entered_by,
        analyzer_machine_id: null,
        patient_id: patientIds?.patient_id ?? 0,
        billing_line_id: x?.billing_line_id,
        billing_header_id: x?.billing_header_id,
        line_number: x?.line_number,
        item_name: x?.item_name,
        item_id: x?.item_id,
        service_department_id: x?.service_department_id,
        patho_test_type: x?.patho_test_type,
        save_status: x?.save_status,
        pending_status: x?.pending_status,
        sample_required: x?.sample_required,
        status: x?.status,
        house_type: x?.house_type,
        package_name: x?.package_name,
        ddl_radiologist: x?.ddl_radiologist,
        remarks_label: x?.remarks_label,
        special_instruction_label_abnormal:
          x?.special_instruction_label_abnormal,
        special_instruction_label_normal: x?.special_instruction_label_normal,
        note_type: x?.note_type,
        note_type_remarks: x?.note_type_remarks,
        special_instruction_normal: x?.special_instruction_normal,
        special_instruction_abnormal: x?.special_instruction_abnormal,
        remarks: x?.remarks,
        sample_type: x?.sample_type,
        sample_collection_date: x?.sample_collection_date
          ? format(new Date(x?.sample_collection_date), "yyyy-MM-dd HH:mm:ss")
          : null,
        sample_collected_by: x?.sample_collected_by,
        report_date: x?.report_date
          ? format(new Date(x?.report_date), "yyyy-MM-dd HH:mm:ss")
          : null,
        report_time: x?.report_time
          ? format(new Date(x?.report_time), "yyyy-MM-dd HH:mm:ss")
          : null,
        is_show_remarks: x?.is_show_remarks,
        is_special_instruction: x?.is_special_instruction,
        details: x?.details,
        chk_checkbox: x?.chk_checkbox,
        header_ref_no: header_ref_id,
        file_details: x?.file_details,
      };
    });
    const mriData = jsonData?.mriData?.params?.map((x) => {
      return {
        test_component_id: x?.test_component_id,
        result_type: x?.result_type,
        analyzer_machine_id: null,
        patient_id: patientIds?.patient_id ?? 0,
        billing_line_id: x?.billing_line_id,
        billing_header_id: x?.billing_header_id,
        line_number: x?.line_number,
        item_name: x?.item_name,
        item_id: x?.item_id,
        service_department_id: x?.service_department_id,
        patho_test_type: x?.patho_test_type,
        save_status: x?.save_status,
        pending_status: x?.pending_status,
        sample_required: x?.sample_required,
        status: x?.status,
        house_type: x?.house_type,
        package_name: x?.package_name,
        ddl_radiologist: x?.ddl_radiologist,
        remarks_label: x?.remarks_label,
        special_instruction_label_abnormal:
          x?.special_instruction_label_abnormal,
        special_instruction_label_normal: x?.special_instruction_label_normal,
        note_type: x?.note_type,
        note_type_remarks: x?.note_type_remarks,
        special_instruction_normal: x?.special_instruction_normal,
        special_instruction_abnormal: x?.special_instruction_abnormal,
        remarks: x?.remarks,
        sample_type: x?.sample_type,
        sample_collection_date: x?.sample_collection_date
          ? format(new Date(x?.sample_collection_date), "yyyy-MM-dd HH:mm:ss")
          : null,
        sample_collected_by: x?.sample_collected_by,
        report_date: x?.report_date
          ? format(new Date(x?.report_date), "yyyy-MM-dd HH:mm:ss")
          : null,
        report_time: x?.report_time
          ? format(new Date(x?.report_time), "yyyy-MM-dd HH:mm:ss")
          : null,
        is_show_remarks: x?.is_show_remarks,
        is_special_instruction: x?.is_special_instruction,
        details: x?.details,
        chk_checkbox: x?.chk_checkbox,
        header_ref_no: header_ref_id,
        file_details: x?.file_details,
      };
    });

    const usgData = jsonData?.USGList?.params?.map((x) => {
      return {
        test_component_id: x?.test_component_id,
        result_type: x?.result_type,
        analyzer_machine_id: null,
        patient_id: patientIds?.patient_id ?? 0,
        billing_line_id: x?.billing_line_id,
        billing_header_id: x?.billing_header_id,
        line_number: x?.line_number,
        item_name: x?.item_name,
        item_id: x?.item_id,
        service_department_id: x?.service_department_id,
        patho_test_type: x?.patho_test_type,
        save_status: x?.save_status,
        pending_status: x?.pending_status,
        sample_required: x?.sample_required,
        status: x?.status,
        house_type: x?.house_type,
        package_name: x?.package_name,
        ddl_radiologist: x?.ddl_radiologist,
        remarks_label: x?.remarks_label,
        special_instruction_label_abnormal:
          x?.special_instruction_label_abnormal,
        special_instruction_label_normal: x?.special_instruction_label_normal,
        note_type: x?.note_type,
        note_type_remarks: x?.note_type_remarks,
        special_instruction_normal: x?.special_instruction_normal,
        special_instruction_abnormal: x?.special_instruction_abnormal,
        remarks: x?.remarks,
        sample_type: x?.sample_type,
        sample_collection_date: x?.sample_collection_date
          ? format(new Date(x?.sample_collection_date), "yyyy-MM-dd HH:mm:ss")
          : null,
        sample_collected_by: x?.sample_collected_by,
        report_date: x?.report_date
          ? format(new Date(x?.report_date), "yyyy-MM-dd HH:mm:ss")
          : null,
        report_time: x?.report_time
          ? format(new Date(x?.report_time), "yyyy-MM-dd HH:mm:ss")
          : null,
        is_show_remarks: x?.is_show_remarks,
        is_special_instruction: x?.is_special_instruction,
        details: x?.details,
        chk_checkbox: x?.chk_checkbox,
        header_ref_no: header_ref_id,
        file_details: x?.file_details,
      };
    });
    const xRayData = jsonData?.xRayData?.params?.map((x) => {
      return {
        test_component_id: x?.test_component_id,
        result_type: x?.result_type,
        analyzer_machine_id: null,
        patient_id: patientIds?.patient_id ?? 0,
        billing_line_id: x?.billing_line_id,
        billing_header_id: x?.billing_header_id,
        line_number: x?.line_number,
        item_name: x?.item_name,
        item_id: x?.item_id,
        service_department_id: x?.service_department_id,
        patho_test_type: x?.patho_test_type,
        save_status: x?.save_status,
        pending_status: x?.pending_status,
        sample_required: x?.sample_required,
        status: x?.status,
        house_type: x?.house_type,
        package_name: x?.package_name,
        ddl_radiologist: x?.ddl_radiologist,
        remarks_label: x?.remarks_label,
        special_instruction_label_abnormal:
          x?.special_instruction_label_abnormal,
        special_instruction_label_normal: x?.special_instruction_label_normal,
        note_type: x?.note_type,
        note_type_remarks: x?.note_type_remarks,
        special_instruction_normal: x?.special_instruction_normal,
        special_instruction_abnormal: x?.special_instruction_abnormal,
        remarks: x?.remarks,
        sample_type: x?.sample_type,
        sample_collection_date: x?.sample_collection_date
          ? format(new Date(x?.sample_collection_date), "yyyy-MM-dd HH:mm:ss")
          : null,
        sample_collected_by: x?.sample_collected_by,
        report_date: x?.report_date
          ? format(new Date(x?.report_date), "yyyy-MM-dd HH:mm:ss")
          : null,
        report_time: x?.report_time
          ? format(new Date(x?.report_time), "yyyy-MM-dd HH:mm:ss")
          : null,
        is_show_remarks: x?.is_show_remarks,
        is_special_instruction: x?.is_special_instruction,
        details: x?.details,
        chk_checkbox: x?.chk_checkbox,
        header_ref_no: header_ref_id,
        file_details: x?.file_details,
      };
    });
    const echoData = jsonData?.echoData?.echo_data?.map((x) => {
      return {
        dms_echocardiography_result_id: x?.dms_echocardiography_result_id,
        comments: x?.comments,
        dms_echocardiography_id: x?.dms_echocardiography_id,
        conclusion: x?.conclusion,
        billing_line_id: x?.billing_line_id,
        billing_header_id: x?.billing_header_id,
        line_number: x?.line_number,
        item_name: x?.item_name,
        item_id: x?.item_id,
        service_department_id: x?.service_department_id,
        patho_test_type: x?.patho_test_type,
        save_status: x?.save_status,
        save_status_value: x?.save_status_value,
        pending_status: x?.pending_status,
        pending_status_value: x?.pending_status_value,
        sample_required: x?.sample_required,
        status: x?.status,
        test_category_code: x?.test_category_code,
        test_category_name: x?.test_category_name,
        test_category_id: x?.test_category_id,
        package_name: x?.package_name,
        id: x?.id,
        ddl_radiologist: x?.ddl_radiologist,
        remarks_label: x?.remarks_label,
        special_instruction_label_abnormal:
          x?.special_instruction_label_abnormal,
        special_instruction_label_normal: x?.special_instruction_label_normal,
        test_component_id: x?.test_component_id,
        note_type: x?.note_type,
        note_type_remarks: x?.note_type_remarks,
        special_instruction_normal: x?.special_instruction_normal,
        special_instruction_abnormal: x?.special_instruction_abnormal,
        remarks: x?.remarks,
        sample_type: x?.sample_type,
        sample_collection_date: x?.sample_collection_date
          ? format(new Date(x?.sample_collection_date), "yyyy-MM-dd HH:mm:ss")
          : null,
        sample_collected_by: x?.sample_collected_by,
        report_date: x?.report_date
          ? format(new Date(x?.report_date), "yyyy-MM-dd HH:mm:ss")
          : null,
        report_time: x?.report_time
          ? format(new Date(x?.report_time), "yyyy-MM-dd HH:mm:ss")
          : null,

        is_show_remarks: x?.is_show_remarks,
        is_special_instruction: x?.is_special_instruction,
        tr_vel: x?.tr_vel,
        rsvp: x?.rsvp,
        measurements_details: x?.measurements_details?.map((y) => {
          return {
            measurements: y?.measurements,
            pt_value: y?.pt_value,
            normal_value: y?.normal_value,
            echo_color_doppler__id: y?.echo_color_doppler__id,
            echo_color_doppler_result__id: y?.echo_color_doppler_result__id,
          };
        }),
        value_details: x?.value_details?.map((z) => {
          return {
            value: z?.value ?? "",
            regurgitation_sufix: z?.regurgitation_sufix ?? "",
            echo_doppler_study_id: z?.echo_doppler_study_id ?? "",
            velocity_peak: z?.velocity_peak ?? "",
            velocity_mean: z?.velocity_mean ?? "",
            velocity_edg: z?.velocity_edg ?? "",
            gradient_peak: z?.gradient_peak ?? "",
            gradient_mean: z?.gradient_mean ?? "",
            gradient_edg: z?.gradient_edg ?? "",
            valve_area_pht: z?.valve_area_pht ?? "",
            regurgitation: z?.regurgitation ?? "",
            vmax: z?.vmax,
            pg: z?.pg ?? "",
            mg: z?.mg ?? "",
            edg: z?.edg ?? "",
            orifice_area: z?.orifice_area ?? "",
            echo_doppler_stydy_result_id: z?.echo_doppler_stydy_result_id ?? "",
          };
        }),
        comment_details: x?.comment_details?.map((a) => {
          return {
            comment_name: a?.comment_name,
            comment_value: a?.comment_value,
            echo_comment_id: a?.echo_comment_id,
            echo_comment_result_id: a?.echo_comment_result_id,
          };
        }),
        format_details: {
          format_id: x?.format_details?.format_id,
          format_name: x?.format_details?.format_name,
          Value: x?.format_details?.Value,
          vmax: x?.format_details?.vmax,
          pg: x?.format_details?.pg,
          mg: x?.format_details?.mg,
          edg: x?.format_details?.edg,
          "Orifice area(cm^2)": x?.format_details?.["Orifice area(cm^2)"],
          Regurgitation: x?.format_details?.Regurgitation,
          velocity_peak: x?.format_details?.velocity_peak,
          velocity_mean: x?.format_details?.velocity_mean,
          velocity_edg: x?.format_details?.velocity_edg,
          gradient_peak: x?.format_details?.gradient_peak,
          gradient_mean: x?.format_details?.gradient_mean,
          gradient_edg: x?.format_details?.gradient_edg,
          valve_area_pht: x?.format_details?.valve_area_pht,
        },
        header_ref_no: header_ref_id,
      };
    });

    const checkData = [
      ...(textTypeData ?? []),
      ...(ctScanData ?? []),
      ...(mriData ?? []),
      ...(usgData ?? []),
      ...(xRayData ?? []),
      ...(echoData ?? []),
    ];
    if (checkData?.length === 0) {
      toast.error("Please select atleast 1 item!");
      setIsSaving(false);
      return;
    }

    console.log("datadata---", jsonData);
    let request = {
      flag: "",
      json_header: JSON.stringify([headerData]),
      text_type_json: JSON.stringify(textTypeData),
      ct_scan_type_json: JSON.stringify(ctScanData),
      mri_type_json: JSON.stringify(mriData),
      usg_type_json: JSON.stringify(usgData),
      x_ray_type_json: JSON.stringify(xRayData),
      echo_type_json: JSON.stringify(echoData),
      memogram_type_json: "",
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
      let res = await InsertUpdatePatientRadiologyTestResultsEP(request);
      toast[res.action as "success"](res?.title);
      if (res?.action == "success") {
        setCheckUpdate(true);
      }
      SamplePathoDataOPDref();
      SamplePathoDataIPDref();
      setSaveIds((prev) => [...res?.data]);
      if (res?.data[0]?.patient_test_result_id > 0) {
        const newUrl = `dms_radiology_test_result_entry?billing_number=${billingNo?.billing_num}&bill_type=${billingNo?.bill_type}&billing_header_id=${billingNo?.billing_header_no}&billing_date=${billingNo?.billing_date}&patient_test_result_id=${res?.data[0]?.patient_test_result_id}`;
        window.history.replaceState(null, "", newUrl);
      }
      setPatientIds({
        patient_id: patientIds?.patient_id,
        encounter_id: patientIds?.encounter_id,
        temp_bill: patientIds?.temp_bill,
        billing_header_id: patientIds?.billing_header_id,
        patient_test_result_id: res?.data[0]?.patient_test_result_id,
      });
      setIsSaving(false);
    } catch (error) {
      toast.error("something went wrong");
      setIsSaving(false);
    } finally {
      setSectionProperties((prev) => ({
        ...prev,
        isSavingLoading: false,
      }));

      setIsSaving(false);
    }

    // InsertUpdatePatientRadiologyTestResultsEP
  };
  const [isApproving, setIsApproving] = React.useState(false);

  const [isDisApproving, setIsDisApproving] = React.useState(false);

  const [isHolding, setIsHolding] = React.useState(false);
  const approveId = getApprovalStatusValue?.data?.find(
    (x: { code: string }) => x?.code === "APPROVED",
  );
  const handleOnApprove = async () => {
    setIsApproving(true);
    const sData = await InvestigationListData.current?.getData();
    console.log("qw---1", sData);
    const ctData = sData?.ctScanData?.params?.map((x) => {
      return {
        chk_checkbox: x?.chk_checkbox,
        billing_line_id: x?.billing_line_id,
        patho_test_type: x?.patho_test_type,
      };
    });
    const textData = sData?.textData?.params
      ? sData?.textData?.params?.map((x) => {
          return {
            chk_checkbox: x?.chk_checkbox,
            billing_line_id: x?.billing_line_id,
            patho_test_type: x?.patho_test_type,
          };
        })
      : [];
    const usgData = sData?.USGList?.params?.map((x) => {
      return {
        chk_checkbox: x?.chk_checkbox,
        billing_line_id: x?.billing_line_id,
        patho_test_type: x?.patho_test_type,
      };
    });
    const mriData = sData?.mriData?.params?.map((x) => {
      return {
        chk_checkbox: x?.chk_checkbox,
        billing_line_id: x?.billing_line_id,
        patho_test_type: x?.patho_test_type,
      };
    });
    const xrayData = sData?.xRayData?.params?.map((x) => {
      return {
        chk_checkbox: x?.chk_checkbox,
        billing_line_id: x?.billing_line_id,
        patho_test_type: x?.patho_test_type,
      };
    });
    const echoData = sData?.echoData?.echo_data?.map((x) => {
      return {
        chk_checkbox: x?.chk_checkbox,
        billing_line_id: x?.billing_line_id,
        patho_test_type: x?.patho_test_type,
      };
    });

    const abData = ctData?.concat(
      usgData ?? [],
      mriData ?? [],
      xrayData ?? [],
      echoData ?? [],
      textData ?? [],
    );

    const data = abData
      ?.filter((x) => x?.chk_checkbox === true)
      ?.map((x, index) => {
        return {
          billing_line_id: x?.billing_line_id,
          patho_test_type: x?.patho_test_type,
          seq_no: index,
          approval_status_id: approveId?.id,
          approval_status_code: approveId?.code,
          hold_remarks: null,
        };
      });
    if (data?.length === 0) {
      toast.error("Please select atleast 1 item!");
      setIsApproving(false);
      return;
    }

    if (
      patientIds?.patient_test_result_id === null ||
      Number(patientIds?.patient_test_result_id) == 0
    ) {
      toast.error("Please save the result before approving!");
      setIsApproving(false);
      return;
    }

    let request = {
      flag_for: "",
      patient_test_result_id: Number(billingNo?.patient_test_result_id),
      result_json: JSON.stringify(data ?? []),
      web_page_url: window.location.pathname.substring(1),
      status: true,
      user_id: 0,
      session_id: "",
      language_id: 0,
      location_id: 0,
      installation_id: 0,
      org_id: 0,
      json_filter: "",
    };
    try {
      console.log("sddsd", request);
      let res = await UpdateRadioPatientResultApprovalStatusEP(request);
      toast[res.action as "success"](res?.title);
      SamplePathoDataIPDref();
      SamplePathoDataOPDref();
      if (res?.action == "success") {
        setSaveTab("APPROVED");
      }
      setSaveIds((prev) => [...res?.data]);
      if (res?.data[0]?.patient_test_result_id > 0) {
        const newUrl = `dms_radiology_test_result_entry?billing_number=${billingNo?.billing_num}&bill_type=${billingNo?.bill_type}&billing_header_id=${billingNo?.billing_header_no}&billing_date=${billingNo?.billing_date}&patient_test_result_id=${billingNo?.patient_test_result_id}`;
        window.history.replaceState(null, "", newUrl);
      }
      setIsApproving(false);
    } catch (error) {
      toast.error("something went wrong");
      setIsApproving(false);
    } finally {
      setIsApproving(false);
    }
  };
  const disApproveId = getApprovalStatusValue?.data?.find(
    (x: { code: string }) => x?.code === "DIS_APPROVED",
  );

  const handleOnDisApprove = async () => {
    setIsDisApproving(true);
    const sData = await InvestigationListData.current?.getData();
    console.log("qw---1", sData);
    const ctData = sData?.ctScanData?.params?.map((x) => {
      return {
        chk_checkbox: x?.chk_checkbox,
        billing_line_id: x?.billing_line_id,
        patho_test_type: x?.patho_test_type,
      };
    });
    const textData = sData?.textData?.params
      ? sData?.textData?.params?.map((x) => {
          return {
            chk_checkbox: x?.chk_checkbox,
            billing_line_id: x?.billing_line_id,
            patho_test_type: x?.patho_test_type,
          };
        })
      : [];
    const usgData = sData?.USGList?.params?.map((x) => {
      return {
        chk_checkbox: x?.chk_checkbox,
        billing_line_id: x?.billing_line_id,
        patho_test_type: x?.patho_test_type,
      };
    });
    const mriData = sData?.mriData?.params?.map((x) => {
      return {
        chk_checkbox: x?.chk_checkbox,
        billing_line_id: x?.billing_line_id,
        patho_test_type: x?.patho_test_type,
      };
    });
    const xrayData = sData?.xRayData?.params?.map((x) => {
      return {
        chk_checkbox: x?.chk_checkbox,
        billing_line_id: x?.billing_line_id,
        patho_test_type: x?.patho_test_type,
      };
    });
    const echoData = sData?.echoData?.echo_data?.map((x) => {
      return {
        chk_checkbox: x?.chk_checkbox,
        billing_line_id: x?.billing_line_id,
        patho_test_type: x?.patho_test_type,
      };
    });

    const abData = ctData?.concat(
      usgData ?? [],
      mriData ?? [],
      xrayData ?? [],
      echoData ?? [],
      textData ?? [],
    );
    const data = abData
      ?.filter((x) => x?.chk_checkbox === true)
      ?.map((x, index) => {
        return {
          billing_line_id: x?.billing_line_id,
          patho_test_type: x?.patho_test_type,
          seq_no: index,
          approval_status_id: disApproveId?.id,
          approval_status_code: disApproveId?.code,
          hold_remarks: null,
        };
      });
    if (data?.length === 0) {
      toast.error("Please select atleast 1 item!");
      setIsDisApproving(false);
      return;
    }
    if (
      patientIds?.patient_test_result_id === null ||
      Number(patientIds?.patient_test_result_id) == 0
    ) {
      toast.error("Please save the result before dis-approving!");
      setIsDisApproving(false);
      return;
    }
    let request = {
      flag_for: "",
      patient_test_result_id: Number(billingNo?.patient_test_result_id),
      result_json: JSON.stringify(data ?? []),
      web_page_url: window.location.pathname.substring(1),
      status: true,
      user_id: 0,
      session_id: "",
      language_id: 0,
      location_id: 0,
      installation_id: 0,
      org_id: 0,
      json_filter: "",
    };
    try {
      console.log("sddsd", request);
      let res = await UpdateRadioPatientResultApprovalStatusEP(request);
      toast[res.action as "success"](res?.title);
      SamplePathoDataIPDref();
      SamplePathoDataOPDref();
      if (res?.action == "success") {
        setSaveTab("DIS_APPROVED");
      }
      if (res?.data[0]?.patient_test_result_id > 0) {
        const newUrl = `dms_radiology_test_result_entry?billing_number=${billingNo?.billing_num}&bill_type=${billingNo?.bill_type}&billing_header_id=${billingNo?.billing_header_no}&billing_date=${billingNo?.billing_date}&patient_test_result_id=${billingNo?.patient_test_result_id}`;
        window.history.replaceState(null, "", newUrl);
      }
      // refechApi();
      setSaveIds((prev) => [...res?.data]);
      setIsDisApproving(false);
    } catch (error) {
      toast.error("something went wrong");
      setIsDisApproving(false);
    } finally {
      setIsDisApproving(false);
    }
  };

  const holdId = getApprovalStatusValue?.data?.find(
    (x: { code: string }) => x?.code === "HOLD",
  );

  const handleOnHold = async () => {
    setIsHolding(true);
    const sData = await InvestigationListData.current?.getData();
    console.log("qw---1", sData);
    const ctData = sData?.ctScanData?.params?.map((x) => {
      return {
        chk_checkbox: x?.chk_checkbox,
        billing_line_id: x?.billing_line_id,
        patho_test_type: x?.patho_test_type,
      };
    });
    const textData = sData?.textData?.params
      ? sData?.textData?.params?.map((x) => {
          return {
            chk_checkbox: x?.chk_checkbox,
            billing_line_id: x?.billing_line_id,
            patho_test_type: x?.patho_test_type,
          };
        })
      : [];
    const usgData = sData?.USGList?.params?.map((x) => {
      return {
        chk_checkbox: x?.chk_checkbox,
        billing_line_id: x?.billing_line_id,
        patho_test_type: x?.patho_test_type,
      };
    });
    const mriData = sData?.mriData?.params?.map((x) => {
      return {
        chk_checkbox: x?.chk_checkbox,
        billing_line_id: x?.billing_line_id,
        patho_test_type: x?.patho_test_type,
      };
    });
    const xrayData = sData?.xRayData?.params?.map((x) => {
      return {
        chk_checkbox: x?.chk_checkbox,
        billing_line_id: x?.billing_line_id,
        patho_test_type: x?.patho_test_type,
      };
    });
    const echoData = sData?.echoData?.echo_data?.map((x) => {
      return {
        chk_checkbox: x?.chk_checkbox,
        billing_line_id: x?.billing_line_id,
        patho_test_type: x?.patho_test_type,
      };
    });

    const abData = ctData?.concat(
      usgData ?? [],
      mriData ?? [],
      xrayData ?? [],
      echoData ?? [],
      textData ?? [],
    );
    const data = abData
      ?.filter((x) => x?.chk_checkbox === true)
      ?.map((x, index) => {
        return {
          billing_line_id: x?.billing_line_id,
          patho_test_type: x?.patho_test_type,
          seq_no: index,
          approval_status_id: holdId?.id,
          approval_status_code: holdId?.code,
          hold_remarks: null,
        };
      });
    if (data?.length === 0) {
      toast.error("Please select atleast 1 item!");
      setIsHolding(false);
      return;
    }

    let request = {
      flag_for: "",
      patient_test_result_id: Number(billingNo?.patient_test_result_id),
      result_json: JSON.stringify(data ?? []),
      web_page_url: window.location.pathname.substring(1),
      status: true,
      user_id: 0,
      session_id: "",
      language_id: 0,
      location_id: 0,
      installation_id: 0,
      org_id: 0,
      json_filter: "",
    };
    try {
      console.log("sddsd", request);
      let res = await UpdateRadioPatientResultApprovalStatusEP(request);
      toast[res.action as "success"](res?.title);
      if (res?.action == "success") {
        setSaveTab("HOLD");
      }
      SamplePathoDataIPDref();
      SamplePathoDataOPDref();
      // seIsNavLoad(true);
      // refechNavigator();
      if (res?.data[0]?.patient_test_result_id > 0) {
        const newUrl = `dms_radiology_test_result_entry?billing_number=${billingNo?.billing_num}&bill_type=${billingNo?.bill_type}&billing_header_id=${billingNo?.billing_header_no}&billing_date=${billingNo?.billing_date}&patient_test_result_id=${billingNo?.patient_test_result_id}`;
        window.history.replaceState(null, "", newUrl);
      }
      // refechApi();
      setSaveIds((prev) => [...res?.data]);
      setIsHolding(false);
    } catch (error) {
      toast.error("something went wrong");
      setIsHolding(false);
    } finally {
      setIsHolding(false);
    }
  };
  const handleOnSubheaderButtonClick = async (flag: string) => {
    if (flag == "SAVE") {
      handleOnSave();
    } else if (flag === "EDIT") {
      (setEdit(!edit), setCheckUpdate(false));
    } else if (flag === "UPDATE") {
      (handleOnSave(), checkUpdate && setEdit(!edit));
    } else if (flag === "CANCEL_EDIT") {
      setEdit(!edit);
    }
  };
  console.log("SamplePathoDataOPD--1", SamplePathoDataOPD);
  const actionContColumns =
    segmentColValues?.tab_radiology_test_result_entry?.columns;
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
            setSectionProperties((prev) => ({
              ...prev,
              sectionKey: uuidv4(),
            }));
          }}
        >
          Reload
        </Button>
      ) : (
        <Stack sx={{ flexDirection: "row", gap: "10px" }}>
          <ErrorBoundary fallback={<div>Something went wrong...!</div>}>
            <Stack sx={{ flexDirection: "column", gap: "12px" }}>
              <ActionContainer renderFilters={undefined} renderMain={undefined}>
                <Stack
                  about="actionstack"
                  sx={{ ...headerStackFluid1CSS, gap: 1 }}
                >
                  <Box
                    about="fluidbox"
                    sx={{ ...headerBoxFluid1CSS, width: "100%" }}
                  >
                    <Grid container sx={containerSpacing2CSS}>
                      {actionContColumns?.ddl_default_radiologist_1
                        .column_visibility && (
                        <Grid xs={12} sm={6} md={6} lg={4}>
                          <SelectRF
                            name="ddl_default_radiologist_1"
                            label={
                              actionContColumns.ddl_default_radiologist_1
                                .column_display_name_1
                            }
                            placeholder={
                              actionContColumns.ddl_default_radiologist_1
                                .column_place_holder ?? ""
                            }
                            title={
                              actionContColumns.ddl_default_radiologist_1
                                .column_tool_tip ?? ""
                            }
                          >
                            {doctorsData?.data?.map(
                              (
                                data: {
                                  doctor_id: number;
                                  Name: string;
                                },
                                index: number,
                              ) => (
                                <Option
                                  key={data?.doctor_id}
                                  value={data.doctor_id}
                                >
                                  {data.Name}
                                </Option>
                              ),
                            )}
                          </SelectRF>
                        </Grid>
                      )}
                    </Grid>
                  </Box>
                  <ButtonContainer
                    actionMode={
                      Number(billingNo?.patient_test_result_id ?? 0) > 0
                        ? "EDIT"
                        : "SAVE"
                    }
                    // action={
                    //   Number(billingNo?.patient_test_result_id ?? 0) > 0
                    //     ? checkUpdate
                    //       ? "EDIT"
                    //       : "UPDATE"
                    //     : "SAVE"
                    // }
                    P_ButtonSet={{
                      isSaveVisible:
                        actionContColumns?.btn_save?.column_visibility &&
                        getPermission?.add_allowed &&
                        Number(billingNo?.patient_test_result_id) === 0,
                      isSaveLoading: isSaving,
                      isEditVisible:
                        getPermission?.update_allowed &&
                        Number(billingNo?.patient_test_result_id) > 0,
                    }}
                    handleOnSubheaderButtonClick={handleOnSubheaderButtonClick}
                  >
                    {actionContColumns?.btn_approve.column_visibility && (
                      <Button
                        startDecorator={<ThumbUpIcon fontSize="small" />}
                        title={
                          actionContColumns.btn_approve.column_tool_tip ?? ""
                        }
                        onClick={handleOnApprove}
                        loading={isApproving}
                        disabled={!edit}
                      >
                        {actionContColumns.btn_approve.column_display_name_1}
                      </Button>
                    )}
                    {actionContColumns?.btn_disapprove.column_visibility && (
                      <Button
                        startDecorator={<ThumbDownIcon fontSize="small" />}
                        title={
                          actionContColumns.btn_disapprove.column_tool_tip ?? ""
                        }
                        onClick={handleOnDisApprove}
                        loading={isDisApproving}
                        disabled={!edit}
                      >
                        {actionContColumns.btn_disapprove.column_display_name_1}
                      </Button>
                    )}
                    <Button
                      loading={isHolding}
                      onClick={() => handleOnHold()}
                      startDecorator={<StopIcon fontSize="small" />}
                      variant="soft"
                      color="warning"
                      disabled={!edit}
                    >
                      Hold
                    </Button>
                  </ButtonContainer>
                </Stack>
              </ActionContainer>
              <Grid container sx={{ ...containerSpacing1CSS }}>
                {segmentColValues?.tab_radiology_test_type_details_template
                  ?.tab_visibility && (
                  <Grid xs={12}>
                    <Dms_radiology_test_result_patient_details_seg
                      handleGetpatientDetail={handleGetpatientDetail}
                      patientIds={patientIds}
                      billingNo={billingNo}
                    />
                  </Grid>
                )}
                {segmentColValues?.tab_radiology_investigation_list
                  ?.tab_visibility && (
                  <Grid xs={12}>
                    <Dms_radiology_test_result_investigation_list_seg
                      ref={InvestigationListData}
                      tab_investigation_list={
                        segmentColValues?.tab_radiology_investigation_list
                      }
                      billingNo={billingNo}
                      patientIds={patientIds}
                      tab_investigation_filter_tabs={
                        segmentColValues?.tab_investigation_list_filter_tabs
                      }
                      SamplePathoDataOPD={
                        billingNo?.bill_type === "OPD"
                          ? SamplePathoDataOPD?.data
                          : billingNo?.bill_type === "IPD"
                            ? SamplePathoDataIPD?.data?.item_details
                            : []
                      }
                      patientDetail={patientDetail}
                      edit={edit}
                      header_ref_id={header_ref_id}
                      saveTab={saveTab}
                    />
                  </Grid>
                )}
              </Grid>
            </Stack>
          </ErrorBoundary>

          <NavigatorContainer
            formControlSx={{ minWidth: "350px" }}
            drawerSize="350px"
          >
            <ErrorBoundary fallback={<div>Something went wrong...!</div>}>
              <Dms_radiology_test_result_navigator_seg
                tab_radiology_navigator_list={
                  segmentColValues?.tab_radiology_navigator_list
                }
                billingNo={billingNo}
              />
            </ErrorBoundary>
          </NavigatorContainer>
        </Stack>
      )}
    </FormProvider>
  );
};
export default React.memo(Dms_radiology_test_result_entry_sec);
Dms_radiology_test_result_entry_sec.displayName =
  "Dms_radiology_test_result_entry_sec";
