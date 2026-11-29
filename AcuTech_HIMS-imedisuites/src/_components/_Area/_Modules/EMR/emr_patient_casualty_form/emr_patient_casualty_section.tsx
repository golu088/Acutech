"use client";
import {
  containerSpacing1CSS,
  headerBoxFluid1CSS,
  headerStackFluid1CSS,
  inputStartDecorator1CSS,
} from "@acutech_appearance/customStyle";
import ActionContainer from "@acutech_CONTAINTER/ActionContainer";
import ButtonContainer from "@acutech_CONTAINTER/ButtonContainer";
import { vGlobalAPIPath } from "@acutech_WEP/Base/baseEndPoints";
import { ApiBaseAddress } from "../../../../../_app_config/acutech_system_config";
import NavigatorContainer, {
  AppNavSample,
} from "@acutech_CONTAINTER/NavigatorContainer";
import SelectRF from "@acutech_lib/SelectRF";
import ToggleButtonGroupRF from "@acutech_lib/ToggleButtonGroupRF";
import {
  Box,
  Button,
  CircularProgress,
  Grid,
  IconButton,
  Option,
  Stack,
  Tooltip,
  Typography,
} from "@mui/joy";
import * as React from "react";
import { FormProvider, useForm } from "react-hook-form";
import Emr_patient_casualty_template_segment from "./emr_patient_casualty_template_segment";
import InputRF from "@acutech_lib/InputRF";
import Emr_patient_casualty_attendant_detail_segment from "./emr_patient_casualty_attendant_detail_segment";
import Emr_patient_casualty_detail_segment from "./emr_patient_casualty_detail_segment";
import Emr_patient_casualty_address_detail_segment, {
  IDefaultField,
} from "./emr_patient_casualty_address_detail_segment";
import Emr_patient_casualty_complain_detail_segment from "./emr_patient_casualty_complain_detail_segment";
import { useQuery } from "@tanstack/react-query";
import { GetUserFormRuleEP } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/SYM_FormsRulesWEB";
import {
  ICasualtyFormTab,
  IDragSeqList,
  IDragSeqProperty,
} from "./Iemr_patient_casualty_section";
import SearchIcon from "@mui/icons-material/Search";
import { v4 as uuidv4 } from "uuid";
import Loader1 from "../../../../_Layouts/Loader1";
import { SxProps } from "@mui/joy/styles/types";
import ReplayIcon from "@mui/icons-material/Replay";
import update from "immutability-helper";
import { buttonCodes } from "../../../../_Layouts/CommonSubheaderButton1";
import { IMetaData } from "@acutech_WEP_GLOBAL/EMR/EMR_MetadataWEB/IEMR_MetadataWEB";
import { GetMetaDataEP } from "@acutech_WEP_GLOBAL/EMR/EMR_MetadataWEB/EMR_MetadataWEB";
import Emr_patient_vitals_segment from "../common/vital/emr_patient_vitals_segment";
import { IVitalRef } from "../Eprescription/IEprescription";
import { CustomPageLoadError } from "@acutech_utils/uErrors/CustomPageLoadError";
import { ErrorBoundary } from "react-error-boundary";
import ClearAllIcon from "@mui/icons-material/ClearAll";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";
import { AllCommunityModule, ModuleRegistry } from "ag-grid-community";
import { IVitalEprescriptionTab } from "../Eprescription/IEPrescriptionFormRule";
import Emr_patient_casualty_doctor_seg from "./emr_patient_casualty_doctor_seg";
import { GetPatientAdmissionDetailsEP } from "@acutech_WEP_FORMS/EMR/emr_patient_encountersWEB/emr_patient_encountersWEB";
import { IDoctorSpecilization } from "@acutech_WEP_GLOBAL/FDS/fds_doctors_specializationsWEB/Ifds_doctors_specializationsWEB";
import PatientSearchRF, {
  IRegistrationSearchReasult,
} from "@acutech_lib/PatientSearchRF";
import Emr_patient_casualty_requisition_seg, {
  IDefaultData,
} from "./emr_patient_casualty_requisition_seg";
import { IList } from "@acutech_modules/HCS/hcs_requisition_internal/hcs_requition_internal_table_seg";
import { toast } from "react-toastify";
import {
  GetPatientCasualtyDetailsEP,
  InsertUpdatePatientCasualtyEP,
} from "@acutech_WEP_FORMS/EMR/emr_casualty_patient_detailWEB/emr_casualty_patient_detailWEB";
import Emr_patient_casualty_nav_seg from "./emr_patient_casualty_nav_seg";
import { IPermissionData } from "@acutech_WEP_GLOBAL/SYM/sym_user_permissionsWEB/Isym_user_permissionsWEB";
import Fds_patient_registration_details_segment2 from "@acutech_modules/FDS/fds_templates/fds_patient_registration_details_segment2";
import LayoutSet2 from "@acutech_LAYOUTS/LayoutSet2";
import { SVG_Female_Icon, SVG_Male_Icon } from "../../../_Svgs/CustomSvg";
import Image from "next/image";
import { GetPatientListDetailsEP } from "@acutech_WEP_FORMS/FDS/fds_patientsWEB/fds_patientsWEB";
import { GetProfileValuesEP } from "@acutech_WEP_GLOBAL/SYM/sym_profilesWEB/sym_profilesWEB";
import { IGetProfileValuesEP } from "@acutech_WEP_GLOBAL/SYM/sym_profilesWEB/Isym_profilesWEB";
ModuleRegistry.registerModules([AllCommunityModule]);
export type IPData = {
  isValidated: boolean;
  params: JSON;
};
export type IAddress = {
  isValidated: boolean;
  params: Promise<IDefaultField[]>;
};
export interface IPatientDetailsRef {
  getData(): IPData;
  clearAll(): boolean;
}
interface ICasualtyPatientList {
  casualty_patient_detail_id: number;
  casual_number: string;
  casualty_date: string | null;
  patient_name: string;
  age: number | null;
  abha_num: string | null;
  patient_id: number;
}
export interface IAddressDetailsRef {
  getData(Vada?: boolean): IAddress;
  clearAll(): boolean;
}
export interface IAttendantDetailsRef {
  getData(): IPData;
  clearAll(): boolean;
}
export interface ICasualtyDetailsRef {
  getData(Vada?: boolean): IPData;
  clearAll(): boolean;
}
export const isAutoCompleteInputBoxNull = (
  jsonArray: IMetaData[] | null | undefined,
) => {
  let isEmpty: boolean = true;

  if (
    jsonArray &&
    jsonArray.length > 0 &&
    jsonArray[0].metadata &&
    jsonArray[0].metadata != ""
  ) {
    isEmpty = false;
  }
  return isEmpty;
};
export type IRequisDataRef = {
  getData(): { data: IDefaultData[] };
  clearData(): boolean;
};
interface INavRef {
  refresh(): Promise<ICasualtyPatientList>;
}
interface ItglButton {
  ddl_reg: string;
  txt_search: IRegistrationSearchReasult;
}
const initValues: ItglButton = {
  ddl_reg: "WITH_REG",
  txt_search: { search_flag: "uhid", patient_details: null },
};
interface IProps {
  casualty_patient_detail_id: number | string | null;
  userPermission: IPermissionData | undefined;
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

const Emr_patient_casualty_section = ({
  ref,
  casualty_patient_detail_id,
  userPermission,
}: IProps & {
  ref?: React.RefObject<unknown>;
}) => {
  const patientDetailsRef = React.useRef<IPatientDetailsRef>(null);
  const addressDetailsRef = React.useRef<IAddressDetailsRef>(null);
  const attendantDetailsRef = React.useRef<IAttendantDetailsRef>(null);
  const casualtyDetailsRef = React.useRef<ICasualtyDetailsRef>(null);
  const vitalRef = React.useRef<IVitalRef>(null);
  const complainRef = React.useRef<any>(null);
  const [sectionProperty, setSectionProperties] = React.useState({
    isNewLoading: false,
    isSavingLoading: false,
    sectionKey: uuidv4(),
    isReadyForReload: false,
  });
  const { SessionUser, isAuthLoading } = useCheckAuthentication();
  const [DragSeqList, setDragSeqList] = React.useState<IDragSeqList[]>([]);
  const [dragSeqProperty, setDragSeqProperty] =
    React.useState<IDragSeqProperty>({});
  const formMethods = useForm({
    mode: "onBlur",
    defaultValues: initValues,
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
  const toggle = watch("ddl_reg");
  const viewOptionList = [
    {
      id: 1,
      value: "WITH_REG",
      label: "With Reg",
    },
    {
      id: 2,
      value: "WITHOUT_REG",
      label: "Without Reg",
    },
  ];
  const {
    isLoading: isprofileValueLoading,
    error: profileValueerror,
    data: profileValueData,
    isFetching: isprofileValueFetching,
    isError: isprofileValueError,
    refetch: profileValueref,
  } = useQuery<IGetProfileValuesEP[]>({
    queryKey: ["casualty"],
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
  const [patientCasualtyId, setPatientCasualtyId] = React.useState(
    Number(casualty_patient_detail_id),
  );

  const navRef = React.useRef<INavRef>(null);

  const [depart, setDepart] = React.useState<Number>(0);
  const [specilization, setSpecilization] = React.useState<Number>(0);
  const [employe, setEmployee] = React.useState<IDoctorSpecilization>({});
  const RequisionDataRef = React.useRef<IRequisDataRef>(null);
  const [departmentId, setDepartmentId] = React.useState({
    deptId: "",
    docId: "",
  });
  const [patientId, setPatientId] = React.useState({
    patient_id: 0,
    encounter_id: 0,
    uhid: "",
  });
  const wtach = watch("txt_search");
  React.useEffect(() => {
    if (wtach.patient_details?.patient_id) {
      setPatientId({
        patient_id: wtach.patient_details?.patient_id,
        encounter_id: wtach?.patient_details?.patient_encounter_id,
        uhid: wtach?.patient_details?.registation_no,
      });
    }
  }, [wtach]);
  console.log("wtach", wtach);
  const [patientFlag, setPatientsFlag] = React.useState<string>(
    "FOR_ADDMITTED_ADMISSION",
  );
  const departmentCallback = React.useCallback(
    (department_id: string, docId: string) => {
      setDepartmentId({
        deptId: department_id,
        docId: docId,
      });
    },
    [],
  );
  React.useEffect(() => {
    if (casualty_patient_detail_id) {
      setPatientCasualtyId(Number(casualty_patient_detail_id));
    }
  }, [casualty_patient_detail_id]);
  const {
    isLoading: iscasualDetailsDataLoading,
    error: casualDetailserror,
    data: casualDetails,
    isFetching: iscasualDetailsFetching,
    isError: iscasualDetailsError,
    refetch: casualDetailsref,
  } = useQuery({
    queryKey: ["casualDetailskey", patientCasualtyId],
    enabled: Number(patientCasualtyId) > 0,
    refetchOnWindowFocus: false,
    queryFn: async () => {
      return await GetPatientCasualtyDetailsEP(
        Number(patientCasualtyId),
        "",
        "",
        true,
      );
    },
  });
  React.useEffect(() => {
    if (casualDetails) {
      setPatientId({
        patient_id: Number(casualDetails?.data[0]?.patient_id),
        encounter_id: Number(casualDetails?.data[0]?.encounter_id),
        uhid: casualDetails?.data?.[0]?.ssn ?? "",
      });
    }
  }, [casualDetails]);
  React.useEffect(() => {
    if (toggle === "WITH_REG") {
      setPatientsFlag("registration");
      setValue("txt_search", { search_flag: "uhid", patient_details: null });
    } else if (toggle === "WITHOUT_REG") {
      setPatientsFlag("FOR_ADDMITTED_ADMISSION");
      setValue("txt_search", { search_flag: "all", patient_details: null });
    }
  }, [toggle]);
  console.log("casualDetails--", patientId?.patient_id, wtach.patient_details);

  const {
    isLoading: isMetaDataLoading,
    error: metaDataError,
    data: metaDataList,
    isFetching: isMetaDataFetching,
    isError: isMetaDataError,
  } = useQuery({
    queryKey: ["DischargeMetaDataUQH"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      let res = await GetMetaDataEP("Disease", 5, 1);
      return (res?.data as []).slice(0, 1000);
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
    queryKey: ["Casualty Form"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      let res = await GetUserFormRuleEP("emr_patient_casualty_form");
      if (res) {
        return res.data[0];
      } else {
        return {};
      }
    },
  });
  const [refId, setRefId] = React.useState("");
  const referenceCallback = React.useCallback((ref_id: string) => {
    setRefId(ref_id);
  }, []);

  const segmentColValues: ICasualtyFormTab | undefined = React.useMemo(() => {
    const segmentValues: ICasualtyFormTab = {};
    if (!isFormError && formData) {
      for (const [key, value] of Object.entries(formData)) {
        if (Array.isArray(value)) {
          for (const f_tabs of value) {
            segmentValues[
              f_tabs.tab_internal_control_id as unknown as "tab_casualty_form_action"
            ] = f_tabs;
            for (const c_tabs of Object.entries(f_tabs)) {
              var ccl = new Map();
              if (Array.isArray(c_tabs[1])) {
                for (const f_ccl of c_tabs[1]) {
                  ccl.set(f_ccl.column_internal_control_id, f_ccl);
                }
                if (segmentValues) {
                  segmentValues[
                    f_tabs?.tab_internal_control_id as unknown as "tab_casualty_form_action"
                  ]!.columns = Object.fromEntries(ccl);
                }
              }
            }
          }
        }
      }
      return {
        ...(segmentValues as ICasualtyFormTab),
        column_form_rule_id: formData?.column_form_rule_id as Number,
        form_name: formData?.form_name as string,
        display_name: formData?.display_name as string,
      } as ICasualtyFormTab;
    }
  }, [formData]);
  if (isFormError) {
    throw new CustomPageLoadError(
      "SERVER_ERROR",
      "E0001",
      "CasualtyFormDataQuery",
      "emr_patient_casualty_section",
      null,
      "System error message",
      "Custom",
      "Oh no! Something went wrong.",
    );
  }
  const handleOnSubheaderButtonClick = (flag: buttonCodes, value: string) => {
    if (flag === "SAVE") {
      onHandleSaveButton();
    } else if (flag === "NEW") {
      clearAllSegementField();
    }
  };

  const clearAllSegementField = (): void => {
    patientDetailsRef.current?.clearAll();
    addressDetailsRef.current?.clearAll();
    attendantDetailsRef.current?.clearAll();
    casualtyDetailsRef.current?.clearAll();
    setPatientId({ patient_id: 0, encounter_id: 0, uhid: "" });
    setPatientCasualtyId(0);
    reset({ ...initValues });
    window.history.replaceState(null, "", window.location.pathname);
  };

  const getPermission = React.useMemo(() => {
    return {
      add_allowed: userPermission?.add_allowed ?? false,
      update_allowed: userPermission?.update_allowed ?? false,
      delete_allowed: userPermission?.delete_allowed ?? false,
      print_allowed_allowed: userPermission?.print_allowed ?? false,
    };
  }, [userPermission]);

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
      "emr_patient_casualty_details",
      patientId?.uhid,
      patientId?.patient_id,
    ],
    queryFn: async () => {
      const vValues = getValues();
      return await GetPatientListDetailsEP(
        null,
        "DETAILS",
        patientId.patient_id ?? 0,
        patientId?.uhid ?? "",
        "",
        "",
        "",
        true,
        "",
      );
    },
  });

  const onHandleSaveButton = async () => {
    setSectionProperties((prev) => ({
      ...prev,
      isSavingLoading: true,
    }));
    let PatientData;
    let addressData;
    debugger;
    const patientDetails = await patientDetailsRef.current?.getData();
    if (!patientDetails) {
      return;
    }
    PatientData = patientDetails?.params;
    const addressDetails = await addressDetailsRef.current?.getData(
      patientDetails?.isValidated,
    );
    // if (!addressDetails?.isValidated || !patientDetails?.isValidated) {
    //   return;
    // }
    addressData = addressDetails?.params;

    const attendantDetails = await attendantDetailsRef.current?.getData();
    if (!attendantDetails) {
      return;
    }

    const casualtyDetails = await casualtyDetailsRef.current?.getData(
      attendantDetails?.isValidated,
    );
    if (!casualtyDetails?.isValidated || !attendantDetails?.isValidated) {
      return;
    }
    const complainDetail = await complainRef.current?.getData();
    const notes = await complainRef.current?.getNotes();
    const vitalData = await vitalRef?.current?.getData();
    const requestDetails = {
      patientsDetails: JSON.stringify(PatientData),
      addressDetail: JSON.stringify(addressData),
      attendantDetails: JSON.stringify(attendantDetails?.params),
      casualtyDetails: JSON.stringify(casualtyDetails?.params),
    };
    const vitalHeaderData = {
      vital_header_id: vitalData?.vital_header_id,
      vital_setup_master_id: vitalData?.vital_setup_master_id,
      vital_department_doctors_id: vitalData?.vital_department_doctors_id,
      casualty_patient_detail_id: 0,
    };
    const reqData = await RequisionDataRef?.current?.getData();
    console.log("notes---", notes);
    const resq = {
      json_address_details: JSON.stringify(addressData),
      json_attendant_details: JSON.stringify([attendantDetails?.params]),
      json_casualty_details: JSON.stringify([casualtyDetails?.params]),
      json_patient_details: JSON.stringify([PatientData]),
      json_patient_disease: JSON.stringify([notes?.json_patient_disease]),
      json_chief_complaint: JSON.stringify([notes?.json_chief_complaint]),
      json_treatment_plan: JSON.stringify([notes?.json_treatment_plan]),
      json_doctor_notes: JSON.stringify([notes?.json_doctor_notes]),
      json_patient_condition: JSON.stringify([notes?.json_patients_details]),
      json_EmployeeList: "[]",
      json_vital_headers: "[]",
      json_vital_lines: "[]",
      // json_vital_headers: JSON.stringify([vitalHeaderData]),
      // json_vital_lines: JSON.stringify(vitalData?.results),
      json_requisition: JSON.stringify(reqData?.data),
      patient_id: patientId.patient_id,
      vital_header_id: vitalHeaderData?.vital_header_id,
      search_key: "",
      web_page_url: "emr/emr_patient_casuality_detail",
      flag: "",
      status: true,
      user_id: 1,
      session_id: "",
      language_id: 1,
      location_id: 1,
      installation_id: 1,
      org_id: 5,
      json_filter: "",
    };
    try {
      let res = await InsertUpdatePatientCasualtyEP(resq);
      if (res?.action == "success") {
        toast[res.action as "success"](res?.title);
        setPatientCasualtyId(Number(res?.data?.casualty_patient_detail_id));
        await navRef?.current?.refresh();
        casualDetailsref();
      } else if (res?.action == "error") {
        toast[res.action as "error"](res?.title);
      }
    } catch (error) {
      toast.error("something went wrong");
    } finally {
      setSectionProperties((prev) => ({
        ...prev,
        isSavingLoading: false,
      }));
    }

    console.log("requestDetails--", notes);
  };
  const gridItemCSS: SxProps = {
    display: "flex",
  };
  const handleOnSetDragSeqList = React.useCallback(
    (seqList: IDragSeqList[]) => {
      setDragSeqList((prev) => [...prev, ...seqList]);
    },
    [],
  );
  const moveCard = React.useCallback(
    (dragIndex: number, hoverIndex: number, handlerName: string) => {
      console.log("moveCard------vvvv", dragIndex, hoverIndex, handlerName);

      let aaa = update(DragSeqList, {
        $splice: [
          [dragIndex, 1],
          [hoverIndex, 0, DragSeqList[dragIndex]],
        ],
      });

      aaa = aaa.map((x, ind) => ({ ...x, sequence: ind }));
      setDragSeqList(aaa);
      var result = Object.fromEntries(
        aaa.map((item) => [item.key, item.sequence]),
      );
      console.log("drag-", aaa, DragSeqList, result);
      setDragSeqProperty(result);
    },
    [DragSeqList],
  );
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
    // <React.Fragment>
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
        <Stack sx={{ flexDirection: "row", gap: "12px", width: "100%" }}>
          <ErrorBoundary fallback={<div>Something went wrong...!</div>}>
            <Stack sx={{ flexDirection: "column", gap: "12px", width: "100%" }}>
              <ActionContainer renderFilters={undefined} renderMain={undefined}>
                <Stack about="actionstack" sx={headerStackFluid1CSS}>
                  <Box about="fluidbox" sx={headerBoxFluid1CSS}>
                    <Grid
                      container
                      sx={containerSpacing1CSS}
                      xs={12}
                      md={12}
                      lg={12}
                    >
                      {segmentColValues?.tab_casualty_form_action?.columns
                        ?.tgl_btn_reg?.column_visibility && (
                        <Grid
                          xs={12}
                          sm={12}
                          md={3}
                          // lg={5}
                          sx={{
                            order:
                              segmentColValues?.tab_casualty_form_action
                                ?.columns?.tgl_btn_reg?.column_sequence_no,
                          }}
                        >
                          <SelectRF
                            name="ddl_reg"
                            title={
                              segmentColValues?.tab_casualty_form_action
                                ?.columns?.tgl_btn_reg?.column_tool_tip ?? ""
                            }
                          >
                            {viewOptionList?.map((data, index) => (
                              <Option key={index} value={data?.value}>
                                {data?.label}
                              </Option>
                            ))}
                          </SelectRF>
                        </Grid>
                      )}
                      {segmentColValues?.tab_casualty_form_action?.columns
                        ?.txt_search?.column_visibility && (
                        <Grid
                          xs={8}
                          sm={8}
                          md={7}
                          // lg={4}
                          sx={{
                            order:
                              segmentColValues?.tab_casualty_form_action
                                ?.columns?.txt_search?.column_sequence_no,
                          }}
                        >
                          <PatientSearchRF
                            name="txt_search"
                            apiFn={() => {
                              return `${ApiBaseAddress}${vGlobalAPIPath}/v1/FDS/fds_patients/GetPatientQuickSearch?org_id=5&installation_id=1&Flag=ADMISSION`;
                            }}
                            // label={
                            //   segmentColValues?.tab_casualty_form_action
                            //     ?.columns?.txt_search?.column_display_name_1
                            // }
                            Flag={patientFlag}
                            startdisabled={toggle === "WITH_REG"}
                            show_uhid_option={toggle === "WITH_REG"}
                          ></PatientSearchRF>
                          {/* <SearchRF */}
                        </Grid>
                      )}
                      {segmentColValues?.tab_casualty_form_action?.columns
                        ?.btn_search?.column_visibility && (
                        <Grid
                          xs={4}
                          sm={4}
                          md={2}
                          // lg={3}
                          sx={{
                            order:
                              segmentColValues?.tab_casualty_form_action
                                ?.columns?.btn_search?.column_sequence_no,
                          }}
                        >
                          <Stack spacing={2} direction="row">
                            <Button
                              sx={{ padding: "5px 10px", height: "22px" }}
                              size="sm"
                              title="Search"
                              // loading={isListFetching}
                              variant="soft"
                              color="warning"
                              startDecorator={<SearchIcon fontSize="small" />}
                              // onClick={handleOnSearchClick}
                            >
                              Search
                            </Button>

                            <IconButton
                              sx={{ padding: "5px 10px", height: "22px" }}
                              variant="soft"
                              color="danger"
                              title="Clear"
                              // onClick={handleOnClearClick}
                              size="sm"
                            >
                              <ClearAllIcon fontSize="small"></ClearAllIcon>
                            </IconButton>
                          </Stack>
                        </Grid>
                      )}
                    </Grid>
                  </Box>
                  <ButtonContainer
                    P_ButtonSet={{
                      isNewVisible: true,
                      isSaveVisible: getPermission?.add_allowed,
                      isSaveandNewVisible: true,
                    }}
                    handleOnSubheaderButtonClick={handleOnSubheaderButtonClick}
                  ></ButtonContainer>
                </Stack>
              </ActionContainer>
              <Grid container sx={{ ...containerSpacing1CSS }}>
                {userPermission?.segment_list &&
                  userPermission?.segment_list?.find(
                    (x: { segment_code?: string }) =>
                      x?.segment_code === "tab_patient_details",
                  )?.segment_view_allowed &&
                  segmentColValues?.tab_patients_details?.tab_visibility && (
                    <Grid
                      xs={12}
                      sx={{
                        order:
                          segmentColValues?.tab_patients_details
                            ?.tab_sequence_no,
                      }}
                    >
                      <LayoutSet2
                        sx={{ height: "unset", margin: "unset" }}
                        title={
                          Number(patientId?.patient_id) > 0 &&
                          patientId.patient_id > 0
                            ? wtach.patient_details?.patient_name
                            : "Patients Details"
                        }
                        subtitle={
                          patientId?.patient_id > 0 && (
                            <Typography>
                              {wtach.patient_details?.registation_no && (
                                <Tooltip arrow title={"UHID"}>
                                  <span>
                                    {" "}
                                    {wtach.patient_details?.registation_no}
                                  </span>
                                </Tooltip>
                              )}
                            </Typography>
                          )
                        }
                        widgetIcon={
                          wtach.patient_details?.gender?.toUpperCase() ==
                          "MALE" ? (
                            <SVG_Male_Icon fontColor="#077263" />
                          ) : wtach.patient_details?.gender?.toUpperCase() ==
                            "FEMALE" ? (
                            <SVG_Female_Icon fontColor="#077263" />
                          ) : !wtach.patient_details?.gender ? (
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
                        }
                        expanded={patientId.patient_id === 0}
                        isEmpty={patientId.patient_id === 0}
                        emptyMessage={"please choose a patient"}
                      >
                        <Fds_patient_registration_details_segment2
                          patient_id={Number(patientId?.patient_id) ?? 0}
                        ></Fds_patient_registration_details_segment2>
                      </LayoutSet2>{" "}
                    </Grid>
                  )}
                {toggle === "without reg" &&
                  userPermission?.segment_list &&
                  userPermission?.segment_list?.find(
                    (x: { segment_code?: string }) =>
                      x?.segment_code === "tab_casualty_address",
                  )?.segment_view_allowed &&
                  segmentColValues?.tab_casualty_address_detail
                    ?.tab_visibility && (
                    <Grid
                      xs={12}
                      sx={{
                        order:
                          segmentColValues?.tab_casualty_address_detail
                            ?.tab_sequence_no,
                      }}
                    >
                      <Emr_patient_casualty_address_detail_segment
                        ref={addressDetailsRef}
                        tab_casualty_address_detail={
                          segmentColValues?.tab_casualty_address_detail
                        }
                      ></Emr_patient_casualty_address_detail_segment>
                    </Grid>
                  )}
                {userPermission?.segment_list &&
                  userPermission?.segment_list?.find(
                    (x: { segment_code?: string }) =>
                      x?.segment_code === "tab_attendant_details",
                  )?.segment_view_allowed &&
                  segmentColValues?.tab_casualty_attendant_detail
                    ?.tab_visibility &&
                  patientId.patient_id > 0 && (
                    <Grid
                      xs={12}
                      sx={{
                        order:
                          segmentColValues?.tab_casualty_attendant_detail
                            ?.tab_sequence_no,
                      }}
                    >
                      <Emr_patient_casualty_attendant_detail_segment
                        profileMap={profileMap}
                        ref={attendantDetailsRef}
                        tab_casualty_attendant_detail={
                          segmentColValues?.tab_casualty_attendant_detail
                        }
                        patientCasualtyId={patientCasualtyId}
                        attendentData={
                          casualDetails?.data[0].json_attendant_details
                        }
                        reference_id={refId}
                        patientDetailsData={patientDetailsData?.data}
                      ></Emr_patient_casualty_attendant_detail_segment>
                    </Grid>
                  )}
                {userPermission?.segment_list &&
                  userPermission?.segment_list?.find(
                    (x: { segment_code?: string }) =>
                      x?.segment_code === "tab_casualty_details",
                  )?.segment_view_allowed &&
                  segmentColValues?.tab_casualty_detail?.tab_visibility &&
                  patientId.patient_id > 0 && (
                    <Grid
                      xs={12}
                      sx={{
                        order:
                          segmentColValues?.tab_casualty_detail
                            ?.tab_sequence_no,
                      }}
                    >
                      <Emr_patient_casualty_detail_segment
                        ref={casualtyDetailsRef}
                        tab_casualty_detail={
                          segmentColValues?.tab_casualty_detail
                        }
                        profileMap={profileMap}
                        patientCasualtyId={patientCasualtyId}
                        referenceCallback={referenceCallback}
                        departmentCallback={departmentCallback}
                        casualData={casualDetails?.data}
                        patientId={patientId}
                        patient_details={wtach?.patient_details}
                      ></Emr_patient_casualty_detail_segment>
                    </Grid>
                  )}
                {userPermission?.segment_list &&
                  userPermission?.segment_list?.find(
                    (x: { segment_code?: string }) =>
                      x?.segment_code === "tab_select_multiple_doctor",
                  )?.segment_view_allowed &&
                  segmentColValues?.tab_select_multiple_doctor
                    ?.tab_visibility &&
                  patientId.patient_id > 0 && (
                    <Grid
                      xs={12}
                      sx={{
                        order:
                          segmentColValues?.tab_select_multiple_doctor
                            ?.tab_sequence_no,
                      }}
                    >
                      <Emr_patient_casualty_doctor_seg
                        doctorlist={casualDetails?.data[0]?.json_EmployeeList}
                        patientId={patientId.patient_id}
                        patient_detail={patientId.patient_id}
                        // handleOnUpadte={updateMultipleDoctor}
                        // ismultidoctor={sectionProperty?.ismultidoctorloading}
                        employe={employe ?? null}
                        specilization={Number(specilization) ?? 0}
                        depart={Number(depart) ?? 0}
                        tab_select_multiple_doctor={
                          segmentColValues?.tab_select_multiple_doctor?.columns
                        }
                      />
                    </Grid>
                  )}
                {(formData === undefined || isFormLoading) && <Loader></Loader>}
                {userPermission?.segment_list &&
                  userPermission?.segment_list?.find(
                    (x: { segment_code?: string }) =>
                      x?.segment_code === "tab_casualty_complain_details",
                  )?.segment_view_allowed &&
                  segmentColValues?.tab_casualty_complain_detail
                    ?.tab_visibility &&
                  patientId.patient_id > 0 && (
                    <Grid
                      xs={12}
                      sx={{
                        order:
                          segmentColValues?.tab_casualty_complain_detail
                            ?.tab_sequence_no,
                      }}
                    >
                      <Emr_patient_casualty_complain_detail_segment
                        dragSeqProperty={dragSeqProperty}
                        DragSeqList={DragSeqList}
                        metaDataList={metaDataList as []}
                        moveCard={moveCard}
                        handleOnSetDragSeqList={handleOnSetDragSeqList}
                        tab_casualty_complain_detail={
                          segmentColValues?.tab_casualty_complain_detail
                        }
                        ref={complainRef}
                        casualData={casualDetails?.data}
                        patientCasualtyId={patientCasualtyId}
                      ></Emr_patient_casualty_complain_detail_segment>
                    </Grid>
                  )}
                {userPermission?.segment_list &&
                  userPermission?.segment_list?.find(
                    (x: { segment_code?: string }) =>
                      x?.segment_code === "tab_vitals",
                  )?.segment_view_allowed &&
                  segmentColValues?.tab_vital?.tab_visibility === false &&
                  patientId.patient_id > 0 && (
                    <Grid
                      xs={12}
                      sx={{
                        order: segmentColValues?.tab_vital?.tab_sequence_no,
                      }}
                    >
                      <Emr_patient_vitals_segment
                        form_name={"emr_patient_casualty_form"}
                        patient_id={10224}
                        doctor_id={Number(departmentId?.docId)}
                        department_id={Number(departmentId?.deptId)}
                        tab_vital={
                          segmentColValues?.tab_vital as IVitalEprescriptionTab
                        }
                        ref={vitalRef}
                      ></Emr_patient_vitals_segment>
                    </Grid>
                  )}
                {userPermission?.segment_list &&
                  userPermission?.segment_list?.find(
                    (x: { segment_code?: string }) =>
                      x?.segment_code === "tab_requisition",
                  )?.segment_view_allowed &&
                  patientId.patient_id > 0 && (
                    <Grid xs={12} sx={{ order: 5 }}>
                      <Emr_patient_casualty_requisition_seg
                        ref={RequisionDataRef}
                        patientCasualtyId={patientCasualtyId}
                        casualData={casualDetails?.data[0]?.json_requisition}
                      />
                    </Grid>
                  )}
              </Grid>
            </Stack>
          </ErrorBoundary>
          {/* <ErrorBoundary fallback={<div>Something went wrong...!</div>}> */}
          <NavigatorContainer>
            <Emr_patient_casualty_nav_seg
              ref={navRef}
              sectionProperty={false}
              checkSelected={false}
              patientCasualtyId={patientCasualtyId}
            />
          </NavigatorContainer>
          {/* </ErrorBoundary> */}
        </Stack>
      )}
    </FormProvider>
    // {/* </React.Fragment > */ }
  );
};
export default React.memo(Emr_patient_casualty_section);
Emr_patient_casualty_section.displayName = "Emr_patient_casualty_section";
export const Loader = () => (
  <Box
    sx={{
      display: "flex",
      flexGrow: 1,
      height: "500px",
      width: "100%",
      justifyContent: "center",
      alignItems: "center",
    }}
  >
    <CircularProgress variant="plain" size="md"></CircularProgress>
  </Box>
);
