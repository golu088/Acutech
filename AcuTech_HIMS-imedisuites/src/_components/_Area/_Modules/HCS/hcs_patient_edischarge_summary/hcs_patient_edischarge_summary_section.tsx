/*
 * @Author: Pradum Kumar
 * @Date: 2024-01-11 15:25:19
 * @Last Modified by: Pradum Kumar
 * @Last Modified time: 2026-04-29 13:34:24
 */
"use client";
import { Alert, Box, Button, Card, CardActions, CardContent, CircularProgress, Grid, Option, Stack, Tooltip, Typography } from "@mui/joy";
import React from "react";
import VitalListEditBox from "@acutech_modules/FDS/vital_list_edit_box";
import { FormProvider, useFieldArray, useForm } from "react-hook-form";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import CloseIcon from "@mui/icons-material/Close";
import DoneIcon from "@mui/icons-material/Done";
import InsertLinkIcon from "@mui/icons-material/InsertLink";
import Emr_patient_vitals_segment from "@acutech_modules/EMR/common/vital/emr_patient_vitals_segment";
import {
  IAdditionalColumnVal,
  IEDishchargeAdditionalField,
  IFormColumns,
  IFormTabs,
} from "../../../../../_webEndPoints/Global/SYM/SYM_FormsRulesWEB/ISYM_FormsRulesWEB";
import { useQuery } from "@tanstack/react-query";
import { GetUserFormRuleEP } from "../../../../../_webEndPoints/Global/SYM/SYM_FormsRulesWEB/SYM_FormsRulesWEB";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import {
  GetEdischargeSetupEP,
  GetEdischargeSummaryDetailEP,
  InsertUpdateEdischargeSummaryEP,
} from "@acutech_WEP_FORMS/HCS/hcs_Edischarge_summaryWEB/hcs_Edischarge_summaryWEB";
import update from "immutability-helper";
import { GetMetaDataEP } from "@acutech_WEP_GLOBAL/EMR/EMR_MetadataWEB/EMR_MetadataWEB";
import { v4 as uuidv4 } from "uuid";
import {
  IDefaultValue,
  IVitalRef,
  IPatientRef,
  IAdditional10,
  IAdditional1,
  IAdditional2,
  IAdditional3,
  IAdditional4,
  IAdditional5,
  IAdditional6,
  IAdditional7,
  IAdditional8,
  IAdditional9,
  IDragSeqProperty,
  IDragSeqList,
  IDisease,
  IDiseases,
  IMedicineRef,
  IMedicineData,
} from "@acutech_WEP_FORMS/HCS/hcs_Edischarge_summaryWEB/Ihcs_Edischarge_summaryWEB";
import { ISegmentColValue } from "@acutech_WEP_FORMS/HCS/hcs_Edischarge_summaryWEB/Ihcs_EdischargeFormRulesWEB";
import { IMetaData } from "@acutech_WEP_GLOBAL/EMR/EMR_MetadataWEB/IEMR_MetadataWEB";
import Hcs_patient_edischarge_complaint_segment from "./hcs_patient_edischarge_complaint_segment";
import Hcs_patient_edischarge_follow_up_segment from "./hcs_patient_edischarge_follow_up_segment";
import Hcs_patient_edischarge_investigation_segment from "./hcs_patient_edischarge_investigation_segment";
import { useCheckAuthentication } from "../../../../../_hooks/useAuthentication";
import CommonSubheaderButton1, {
  buttonCodes,
} from "../../../../_Layouts/CommonSubheaderButton1";
import { GetEdischargePatientHeaderdataEP, GetEdischargeSummaryPrintEP } from "@acutech_WEP/Report/HCS/hcs_patient_edischarge_summaryWEB";
import { InsertUserActivityEP } from "@acutech_WEP_GLOBAL/SYM/sym_user_login_web_page_activityWEB/sym_user_login_web_page_activityWEB";
import Fds_patient_admitted_details_segment1, {
  IPatientDetails,
  IPatientTemplateRes1,
} from "@acutech_modules/FDS/fds_templates/fds_patient_admitted_details_segment1";
import { containerSpacing1CSS, containerSpacing2CSS, headerStackFluid1CSS } from "@acutech_appearance/customStyle";
import Loader1 from "../../../../_Layouts/Loader1";
import ActionContainer from "../../../_Containers/ActionContainer";
import ButtonContainer from "../../../_Containers/ButtonContainer";
import { AllCommunityModule, ModuleRegistry } from "ag-grid-community";
import Hcs_medication_segment from "./medication/hcs_medication_segment";
import { IMedicationList } from "./ihcs_patient_edischarge_summary";
import { toast } from "react-toastify";
import { BillingwidgetIcon } from "@acutech_modules/BMS/bms_billing/CustomComponent";
import LayoutSet2 from "../../../../_Layouts/LayoutSet2";
import { GetUserPermissionEP } from "@acutech_WEP_GLOBAL/SYM/sym_user_permissionsWEB/sym_user_permissionsWEB";
import { IPermissionData, ISegment } from "@acutech_WEP_GLOBAL/SYM/sym_user_permissionsWEB/Isym_user_permissionsWEB";
import { IEPrescriptionPermission } from "@acutech_modules/EMR/Eprescription/IEprescription";
import { flushSync } from "react-dom";
import PatientSearchRF from "@acutech_lib/PatientSearchRF";
import { ApiBaseAddress } from "../../../../../_app_config/acutech_system_config";
import { vGlobalAPIPath } from "@acutech_WEP/Base/baseEndPoints";
import SelectRF from "@acutech_lib/SelectRF";
import { useRouter } from "next/navigation";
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
import { iconSize_15px } from "@acutech_appearance/iconSize";
import { IABDMPushDataEP } from "@acutech_modules/SYM/sym_abdm_data_transfer/Isym_abdm_data_transfer";
import { ABDMPushDataEP } from "@acutech_WEP/Task/HIU/sym_abdm_data_upload_headerWEB/sym_abdm_data_upload_headerWEB";
import { el } from "date-fns/locale";
import { IGetProfileValuesEP } from "@acutech_WEP_GLOBAL/SYM/sym_profilesWEB/Isym_profilesWEB";
import { GetProfileValuesEP } from "@acutech_WEP_GLOBAL/SYM/sym_profilesWEB/sym_profilesWEB";
import { toastAT } from "@acutech_lib/ToastAT";
import Hcs_patient_edischarge_advice_segment from "./hcs_patient_edischarge_advice_segment";
import ATAlert, { IATAlertStatusItem } from "@acutech_lib/ATAlert";
import { format } from "date-fns";
import { GlobalDateTimeFormat } from "@acutech_utils/appConstants";
ModuleRegistry.registerModules([AllCommunityModule]);

const PROFILE_VALUE_KEYS = [
  "ABDM_DATA_LINK"
];


const getTransTypeList = [{ "code": "IPD", "value": "IPD" }]
export const Loader = () => (
  <Box
    sx={{
      display: "flex",
      flexGrow: 1,
      height: "80px",
      width: "100%",
      justifyContent: "center",
      alignItems: "center",
    }}
  >
    <CircularProgress variant="plain" size="sm"></CircularProgress>
  </Box>
);

interface IDischargeSetup {
  hcs_discharge_summary_detail_id?: number;
  segment_name?: string;
  segment_code?: string;
}

export interface IPatientProps {
  patient_id: number;
  patient_encounter_id: number;
  billing_header_id?: string;
  doctor_id?: number;
  admission_number?: string;
  patient_name: string;
  ib_number: string;
}

export const getBoxData = (data: any) => {
  return data?.value?.length > 0 ? data?.value : [{}];
};
export const lengthCheck = (
  label: string | null | undefined,
  metadata: IMetaData[] | null | undefined,
  length: number | null | undefined
) => {
  let isValid: boolean = true;
  let filteredValue: string = "";

  metadata?.map((item: IMetaData) => {
    filteredValue += item.metadata;
  });

  if (filteredValue?.length > (length ?? 9999999999)) {
    toast.warning(`${label ?? ""} Box. Value Up To ${length} characters`);
    isValid = false;
  }

  return isValid;
};

const PatientSubtitle = React.memo(({ patientDetails }: { patientDetails: IPatientTemplateRes1 | undefined }) => {
  return <Stack
    direction={"row"}
    sx={{
      marginLeft: "5px",
    }}
  >
    <Typography>
      {(patientDetails?.registration_number ?? patientDetails?.registration_number) && (
        <React.Fragment>
          {/* <Tooltip arrow title={"UHID Number"}>
            <span>
              {patientDetails?.registration_number ?? patientDetails?.registration_number}
            </span>
          </Tooltip>
          {" "}
          ( <Tooltip arrow title={"Registration Date"}>
            <span>
              {patientDetails?.registration_date_with_time?.split(" ")[0] ?? ""}
            </span>
          </Tooltip> )
        </React.Fragment>
      )}


      <React.Fragment>
        {patientDetails?.admission_number && (
          <React.Fragment>
            {" | "}
            <Tooltip arrow title={"Admission Number"}>
              <span>{patientDetails?.admission_number}</span>
            </Tooltip>
          </React.Fragment>
        )}
        {patientDetails?.admission_date && (
          <>
            {" | "}
            <Tooltip arrow title={"Admission Date"}>
              <span>{patientDetails?.admission_date}</span>
            </Tooltip>
          </>
        )}
        {patientDetails?.bed_number && (
          <>
            {" | "}
            <Tooltip arrow title={"Bed Number"}>
              <span>{patientDetails?.bed_number}</span>
            </Tooltip>
          </>
        )} */}
          {patientDetails?.admission_number && (
            <React.Fragment>
              <Tooltip arrow title={"Admission Number"}>
                <span style={{ fontWeight: "bold" }}>{patientDetails?.admission_number}</span>
              </Tooltip>
              {" "}
              ( <Tooltip arrow title={"Admission Date"}>
                <span style={{ fontWeight: "bold" }}>{patientDetails?.admission_date}</span>
              </Tooltip>)
            </React.Fragment>
          )}

          {patientDetails?.customer_number && (
            <>
              {" | "}
              <Tooltip arrow title={"Company Name"}>
                <Typography>
                  <span style={{ fontWeight: "bold" }}>{patientDetails?.customer_name}</span>
                  {" "}
                  (<span style={{ fontWeight: "bold" }}>{patientDetails?.customer_number}</span>)
                </Typography>
              </Tooltip>

            </>
          )}

          {patientDetails?.bed_number && (
            <>
              {" | "}
              <Tooltip arrow title={"Bed Number ( Category )"}>
                <Typography>
                  <span style={{ fontWeight: "bold" }}>{patientDetails?.bed_number}</span>
                  {" "}
                  (<span style={{ fontWeight: "bold" }}>{patientDetails?.facility_name}</span>)
                </Typography>

              </Tooltip>

            </>
          )}

        </React.Fragment>
      )}
    </Typography>
  </Stack>
})

PatientSubtitle.displayName = "Subtitle"
interface IUserActivityAuditRef {
  userActivityAudit: (
    web_page_id: number,
    web_page_name: string | null | undefined,
    module_name: string,
    activity_type: buttonCodes,
    argument1: string,
    argument2: string,
    argument3: string,
    argument4: string,
    referrer_url: string
  ) => JSON;
}

interface IComplaintRef {
  getComplaintData: () => JSON;
  clearAll: () => void;
}

interface IIFollowUpRef {
  json_patient_pathology?: any;
  json_patient_radiology?: any;
  [key: string]: any;
}

interface IFollowUpRef {
  getFollowData: () => IIFollowUpRef | undefined;
  clearAll: () => void;
}

interface IAdviceResponse {
  json_patient_pathology?: any;
  json_patient_radiology?: any;
  [key: string]: any;
}

interface IInvestigationRef {
  getAdviceData: () => IAdviceResponse | undefined;
  clearAll: () => void;
}

interface IAdviceSegmentResponse {
  json_discharge_advice?: any;
  [key: string]: any;
}

interface IAdviceSegmentRef {
  getData: () => IAdviceSegmentResponse | undefined;
  clearAll: () => void;
}

export const isAutoCompleteInputBoxNull = (
  jsonArray: IMetaData[] | null | undefined
) => {
  let isEmpty: boolean = true;

  if (
    jsonArray &&
    jsonArray.length > 0 &&
    jsonArray[0] &&
    Object.keys(jsonArray[0]).length > 0 &&
    jsonArray[0].metadata &&
    jsonArray[0].metadata.toString().trim() !== ""
  ) {
    isEmpty = false;
  }



  return isEmpty;
};

const defaultValues: IDefaultValue = {
  additionalFieldList: [],
  ddl_type: 'IPD',
  atc_search_result: { search_flag: "all", patient_details: null },
};
const dischargeBackupMap = new WeakMap<object, any>();

const ARROW_WIDTH = 15;
const ARROW_HEIGHT = 10;


interface IProps {
  patientEncounterId: number;
  doctorId: number;
  userPermission: IPermissionData | undefined;
  billType: string
}

const HCS_patient_edischarge_summary_section = ({
  patientEncounterId,
  doctorId,
  userPermission,
  billType
}: IProps) => {
  const { SessionUser, isAuthLoading } = useCheckAuthentication();

  const router = useRouter();
  const vitalRef = React.useRef<IVitalRef>(null);
  const patientRef = React.useRef<IPatientRef>(null);
  const medicineListRef = React.useRef<IMedicineRef>(null);
  const complaintRef = React.useRef<IComplaintRef>(null);
  const investigationRef = React.useRef<IInvestigationRef>(null);
  const dischargeAdviceRef = React.useRef<IAdviceSegmentRef>(null);
  const followUpRef = React.useRef<IFollowUpRef>(null);
  const commonSubheaderRef = React.useRef<IUserActivityAuditRef>(null);

  const formMethods = useForm({
    mode: "onBlur",
    defaultValues: defaultValues,
  });

  const [segmentProperties, setSegmentProperty] = React.useState({
    isDisable: false,
    isLoading: false,
    isSaving: false,
    isUpdate: false,
    isLinking: false,
    isprintLoading: false,
  });

  const [removeService, setRemoveService] = React.useState({
    isPopper: false,
    removeIndex: 0,
  });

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


  const [defaultData, setDefaultData] = React.useState<IMedicationList[]>([]);

  const {
    getValues,
    reset,
    control,
    handleSubmit,
    watch,
    setValue,
  } = formMethods;

  const TypeWatch = watch("ddl_type");
  const WatchPatient = watch("atc_search_result");
  const patient_detail = WatchPatient?.patient_details;
  const {
    fields: additionalFieldList,
    append: addAdditionalField,
    remove: removeAdditionalField,
    update: updateAdditionalField,
  } = useFieldArray({
    control,
    name: "additionalFieldList",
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
        1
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

  const getProfileValue = React.useMemo(() => {
    const isShowAbhaLinkButon = profileMap?.["ABDM_DATA_LINK"]
    return {
      isShowAbhaLinkButon: isShowAbhaLinkButon?.toLowerCase() === "yes"
    }

  }, [profileMap])

  React.useEffect(() => {
    if (TypeWatch === "IPD") {
      setValue("atc_search_result", { search_flag: "admission", patient_details: null });
    } else {
      setValue("atc_search_result", { search_flag: "all", patient_details: null });
    }

  }, [TypeWatch]);

  const addColValue: IAdditionalColumnVal = React.useMemo(() => {
    const addValues: IAdditionalColumnVal = {};
    for (const [key, value] of Object.entries(additionalFieldList)) {
      addValues[
        (value.add_internal_control_id as unknown) as "lib_additional_1"
      ] = value;
    }

    return addValues;
  }, [additionalFieldList]);

  const [segmentColumnRuleIdList, setSegmentColumnRuleIdList] = React.useState<
    string[]
  >([]);
  const [patientDetails, setPatientDetails] = React.useState<
    IPatientTemplateRes1
  >();

  const {
    isLoading: isDishchargeSetupLoading,
    error: dishchargeSetupError,
    data: dishchargeSetup,
    isFetching: isDishchargeSetupFetching,
    isError: isDishchargeSetupError,
  } = useQuery({
    queryKey: ["dishchargeSetupQuery", patientEncounterId],
    refetchOnWindowFocus: false,
    enabled: patientEncounterId > 0,
    queryFn: async () => {
      const res = await GetEdischargeSetupEP(0, 0, 0, 0, 5, 1);
      if (res?.data) {
        return res.data;
      }
      return {};
    },
  });

  React.useEffect(() => {
    if (dishchargeSetup) {
      setSegmentColumnRuleIdList(
        dishchargeSetup?.details?.map((x: IDischargeSetup) => x.segment_code)
      );
    }
  }, [dishchargeSetup]);

  const [dischargeDetailRaw, setDischargeDetailRaw] = React.useState({});
  const [editBackupKey, setEditBackupKey] = React.useState<object | null>(null);
  const [formData, setFormData] = React.useState<ISegmentColValue>();


  const handleonpoperClose = () => {
    debugger;

    setRemoveService((prev) => ({ ...prev, isPopper: false, removeIndex: 0 }));
  };



  const {
    isLoading: isDischargeLoading,
    error: formError,
    data: tempFormData,
    isFetching: isdetailsFetching,
    isError: isFormError,
    refetch,
  } = useQuery<ISegmentColValue, Error>({
    queryKey: ["eDishchargeFormDataQuery", patientEncounterId],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      let formName = "hcs_patient_edischarge_summary";
      setDishchargeDetails({
        ...dischargeDetails,
        dischargeNumber: "",
        dischargeSummaryHeader_id: 0,
      });

      let data;
      const dischargeRes = await GetEdischargeSummaryDetailEP(
        Number(patientEncounterId),
        5,
        1
      );

      if (dischargeRes.data) {
        data = dischargeRes.data;

        let dischargeHeaderId = data.hcs_edischarge_summary_header_id;

        if (dischargeHeaderId && dischargeHeaderId > 0) {
          setDishchargeDetails({
            ...dischargeDetails,
            dischargeSummaryHeader_id: dischargeHeaderId,
          });
        } else {
          setDishchargeDetails({
            ...dischargeDetails,
            dischargeNumber: "",
            dischargeSummaryHeader_id: 0,
          });
        }
      } else {
        const ruleRes = await GetUserFormRuleEP(formName);
        data = ruleRes.data[0];
        console.log("GetUser", data)
        setIsEditable(true);
      }

      if (data) {
        var filteredData = {
          column_form_rule_id: data?.column_form_rule_id,
          form_name: data?.form_name,
          display_name: data?.display_name,
          tabs: data?.tabs?.map((element: IFormTabs) => {
            return {
              ...element,
              columns: element?.columns?.filter((subElement: IFormColumns) =>
                segmentColumnRuleIdList.includes(
                  subElement?.column_internal_control_id as string
                )
              ),
            };
          }),
        };

        let additionalFields: IEDishchargeAdditionalField[] = data?.additionals?.filter(
          (element: IEDishchargeAdditionalField) =>
            segmentColumnRuleIdList.includes(
              element.add_internal_control_id as string
            )
        );

        setDischargeDetailRaw({
          additionalFields: additionalFields,
          dischargeData: filteredData
        });

        setValue("additionalFieldList", additionalFields);
        return filteredData;
      }
      return {};
    },

    enabled: segmentColumnRuleIdList?.length > 0 && patientEncounterId > 0,
  });
  console.log("dischargeDetailRaw", dischargeDetailRaw, segmentColumnRuleIdList)
  const {
    isLoading: isFormLoading,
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

  React.useEffect(() => {
    if (tempFormData) {
      setFormData(tempFormData);
    }
  }, [tempFormData])

  // React.useEffect(() => {

  //   if (patient_detail !== null && patient_detail?.patient_encounter_id) {
  //     router.push(
  //       `/HCS/hcs_patient_edischarge_summary?patient_encounter_id=${patient_detail?.patient_encounter_id}`
  //     );
  //   }
  //   if (!patient_detail) {
  //     setFormData({});
  //     setPatientDetails(undefined);
  //     window.history.replaceState(
  //       null,
  //       "",
  //       window.location.pathname
  //     );
  //     setRrefreshKey(uuidv4());
  //   }
  // }, [patient_detail]);

  React.useEffect(() => {

    if (patient_detail?.patient_encounter_id) {
      router.push(
        `/HCS/hcs_patient_edischarge_summary?bill_type=IPD&patient_encounter_id=${patient_detail.patient_encounter_id}`
      );
      return;
    }

    if (!patient_detail && Number(patientEncounterId) <= 0) {
      setFormData({});
      setPatientDetails(undefined);

      window.history.replaceState(
        null,
        "",
        window.location.pathname
      );

      setRrefreshKey(uuidv4());
    }

  }, [patient_detail, patientEncounterId]);


  React.useEffect(() => {
    if (
      patientEncounterId > 0 &&
      patientDetails
    ) {
      setValue("atc_search_result", {
        search_flag: "admission",
        patient_details: {
          admission_number: patientDetails?.admission_number,
          avtar: "",
          salutation: "",
          gender: "",
          age: "",
          registation_no: "",
          ssn: "",
          patient_name: "",
          patient_id: 0,
          patient_encounter_id: 0
        },
      });
    }
  }, [patientEncounterId, patientDetails]);

  const segmentColValues: ISegmentColValue | undefined = React.useMemo(() => {
    console.log("formData111", formData);
    const segmentValues: ISegmentColValue = {};
    if (!isFormError && formData) {
      for (const [key, value] of Object.entries(formData)) {
        if (Array.isArray(value)) {
          for (const f_tabs of value) {
            segmentValues[
              (f_tabs.tab_internal_control_id as unknown) as "tba_complain"
            ] = f_tabs;

            for (const c_tabs of Object.entries(f_tabs)) {
              var ccl = new Map();
              if (Array.isArray(c_tabs[1])) {
                for (const f_ccl of c_tabs[1]) {
                  ccl.set(f_ccl.column_internal_control_id, f_ccl);
                }

                segmentValues[
                  (f_tabs?.tab_internal_control_id as unknown) as "tba_complain"
                ]!.columns = Object.fromEntries(ccl);
              }
            }
          }
        }
      }

      return {
        ...segmentValues,
        column_form_rule_id: formData?.column_form_rule_id,
        form_name: formData?.form_name,
        display_name: formData?.display_name,
      } as ISegmentColValue;
    }
  }, [formData]);

  // Added By Vishal On 07 May 2024
  React.useEffect(() => {
    if (segmentColValues) {
      userActivityVisit();
    }
  }, [segmentColValues]);

  // Added By Vishal On 07 May 2024
  const userActivityVisit = async () => {
    var userActivityJson = {
      json_user_activity: JSON.stringify([
        {
          web_page_id: 0,
          web_page_name: window.location.pathname.substring(1),
          activity_type: "VISIT",
          module_name: window.location.pathname.substring(1, 4),
          argument_1: "",
          argument_2: "",
          argument_3: "",
          argument_4: "",
          referrer_url: document.referrer,
        },
      ]),
    };
    let res = await InsertUserActivityEP(userActivityJson);
    return res;
  };

  const [dischargeDetails, setDishchargeDetails] = React.useState({
    dischargeNumber: "",
    dischargeSummaryHeader_id: 0,
  });

  // For Additional Field
  const [json_additional_1, setJson_additional_1] = React.useState<
    IAdditional1
  >();
  const [json_additional_2, setJson_additional_2] = React.useState<
    IAdditional2
  >();
  const [json_additional_3, setJson_additional_3] = React.useState<
    IAdditional3
  >();
  const [json_additional_4, setJson_additional_4] = React.useState<
    IAdditional4
  >();
  const [json_additional_5, setJson_additional_5] = React.useState<
    IAdditional5
  >();
  const [json_additional_6, setJson_additional_6] = React.useState<
    IAdditional6
  >();
  const [json_additional_7, setJson_additional_7] = React.useState<
    IAdditional7
  >();
  const [json_additional_8, setJson_additional_8] = React.useState<
    IAdditional8
  >();
  const [json_additional_9, setJson_additional_9] = React.useState<
    IAdditional9
  >();
  const [json_additional_10, setJson_additional_10] = React.useState<
    IAdditional10
  >();
  const [isEditable, setIsEditable] = React.useState<boolean>(false);
  //For Drag
  const [DragSeqList, setDragSeqList] = React.useState<IDragSeqList[]>([]);
  const [dragSeqProperty, setDragSeqProperty] = React.useState<
    IDragSeqProperty
  >({});

  React.useEffect(() => {
    if (segmentColValues) {
      React.startTransition(() => {
        const vDragListDefaultSeq: IDragSeqList[] = [];
        // Additional Field

        setJson_additional_1({
          ...json_additional_1,
          additional_1: addColValue?.lib_additional_1?.add_result ?? [{}],
          mode: addColValue?.lib_additional_1?.add_default_mode,
          display_name_1: addColValue?.lib_additional_1?.add_display_name_1,
          display_name_2: addColValue?.lib_additional_1?.add_display_name_2,
          display_name_3: addColValue?.lib_additional_1?.add_display_name_3,
          tab_name: addColValue?.lib_additional_1?.add_tab_name,
          internal_tab_id: addColValue?.lib_additional_1?.add_internal_tab_id,
          tab_internal_control_id:
            addColValue?.lib_additional_1?.add_internal_control_id,
          tab_column_rule_id: null,
          column_rule_id: null,
          column_internal_label_id:
            addColValue?.lib_additional_1?.add_internal_label_id,
          column_internal_control_id:
            addColValue?.lib_additional_1?.add_internal_control_id,
          column_sequence_no: addColValue?.lib_additional_1?.add_sequence_no,
          hcs_edischarge_summary_detail_id:
            addColValue?.lib_additional_1?.add_hcs_edischarge_summary_detail_id,
          column_visibility:
            addColValue?.lib_additional_1?.add_column_visibility,
          rule_code: addColValue?.lib_additional_1?.add_column_rule_code,
        });

        setJson_additional_2({
          ...json_additional_2,
          additional_2: addColValue?.lib_additional_2?.add_result ?? [{}],
          mode: addColValue?.lib_additional_2?.add_default_mode,
          display_name_1: addColValue?.lib_additional_2?.add_display_name_1,
          display_name_2: addColValue?.lib_additional_2?.add_display_name_2,
          display_name_3: addColValue?.lib_additional_2?.add_display_name_3,
          tab_name: addColValue?.lib_additional_2?.add_tab_name,
          internal_tab_id: addColValue?.lib_additional_2?.add_internal_tab_id,
          tab_internal_control_id:
            addColValue?.lib_additional_2?.add_internal_control_id,
          tab_column_rule_id: null,
          column_rule_id: null,
          column_internal_label_id:
            addColValue?.lib_additional_2?.add_internal_label_id,
          column_internal_control_id:
            addColValue?.lib_additional_2?.add_internal_control_id,
          column_sequence_no: addColValue?.lib_additional_2?.add_sequence_no,
          hcs_edischarge_summary_detail_id:
            addColValue?.lib_additional_2?.add_hcs_edischarge_summary_detail_id,
          column_visibility:
            addColValue?.lib_additional_2?.add_column_visibility,
          rule_code: addColValue?.lib_additional_2?.add_column_rule_code,
        });

        setJson_additional_3({
          ...json_additional_3,
          additional_3: addColValue?.lib_additional_3?.add_result ?? [{}],
          mode: addColValue?.lib_additional_3?.add_default_mode,
          display_name_1: addColValue?.lib_additional_3?.add_display_name_1,
          display_name_2: addColValue?.lib_additional_3?.add_display_name_2,
          display_name_3: addColValue?.lib_additional_3?.add_display_name_3,
          tab_name: addColValue?.lib_additional_3?.add_tab_name,
          internal_tab_id: addColValue?.lib_additional_3?.add_internal_tab_id,
          tab_internal_control_id:
            addColValue?.lib_additional_3?.add_internal_control_id,
          tab_column_rule_id: null,
          column_rule_id: null,
          column_internal_label_id:
            addColValue?.lib_additional_3?.add_internal_label_id,
          column_internal_control_id:
            addColValue?.lib_additional_3?.add_internal_control_id,
          column_sequence_no: addColValue?.lib_additional_3?.add_sequence_no,
          hcs_edischarge_summary_detail_id:
            addColValue?.lib_additional_3?.add_hcs_edischarge_summary_detail_id,
          column_visibility:
            addColValue?.lib_additional_3?.add_column_visibility,
          rule_code: addColValue?.lib_additional_3?.add_column_rule_code,
        });

        setJson_additional_4({
          ...json_additional_4,
          additional_4: addColValue?.lib_additional_4?.add_result ?? [{}],
          mode: addColValue?.lib_additional_4?.add_default_mode,
          display_name_1: addColValue?.lib_additional_4?.add_display_name_1,
          display_name_2: addColValue?.lib_additional_4?.add_display_name_2,
          display_name_3: addColValue?.lib_additional_4?.add_display_name_3,
          tab_name: addColValue?.lib_additional_4?.add_tab_name,
          internal_tab_id: addColValue?.lib_additional_4?.add_internal_tab_id,
          tab_internal_control_id:
            addColValue?.lib_additional_4?.add_internal_control_id,
          tab_column_rule_id: null,
          column_rule_id: null,
          column_internal_label_id:
            addColValue?.lib_additional_4?.add_internal_label_id,
          column_internal_control_id:
            addColValue?.lib_additional_4?.add_internal_control_id,
          column_sequence_no: addColValue?.lib_additional_4?.add_sequence_no,
          hcs_edischarge_summary_detail_id:
            addColValue?.lib_additional_4?.add_hcs_edischarge_summary_detail_id,
          column_visibility:
            addColValue?.lib_additional_4?.add_column_visibility,
          rule_code: addColValue?.lib_additional_4?.add_column_rule_code,
        });

        setJson_additional_5({
          ...json_additional_5,
          additional_5: addColValue?.lib_additional_5?.add_result ?? [{}],
          mode: addColValue?.lib_additional_5?.add_default_mode,
          display_name_1: addColValue?.lib_additional_5?.add_display_name_1,
          display_name_2: addColValue?.lib_additional_5?.add_display_name_2,
          display_name_3: addColValue?.lib_additional_5?.add_display_name_3,
          tab_name: addColValue?.lib_additional_5?.add_tab_name,
          internal_tab_id: addColValue?.lib_additional_5?.add_internal_tab_id,
          tab_internal_control_id:
            addColValue?.lib_additional_5?.add_internal_control_id,
          tab_column_rule_id: null,
          column_rule_id: null,
          column_internal_label_id:
            addColValue?.lib_additional_5?.add_internal_label_id,
          column_internal_control_id:
            addColValue?.lib_additional_5?.add_internal_control_id,
          column_sequence_no: addColValue?.lib_additional_5?.add_sequence_no,
          hcs_edischarge_summary_detail_id:
            addColValue?.lib_additional_5?.add_hcs_edischarge_summary_detail_id,
          column_visibility:
            addColValue?.lib_additional_5?.add_column_visibility,
          rule_code: addColValue?.lib_additional_5?.add_column_rule_code,
        });

        setJson_additional_6({
          ...json_additional_6,
          additional_6: addColValue?.lib_additional_6?.add_result ?? [{}],
          mode: addColValue?.lib_additional_6?.add_default_mode,
          display_name_1: addColValue?.lib_additional_6?.add_display_name_1,
          display_name_2: addColValue?.lib_additional_6?.add_display_name_2,
          display_name_3: addColValue?.lib_additional_6?.add_display_name_3,
          tab_name: addColValue?.lib_additional_6?.add_tab_name,
          internal_tab_id: addColValue?.lib_additional_6?.add_internal_tab_id,
          tab_internal_control_id:
            addColValue?.lib_additional_6?.add_internal_control_id,
          tab_column_rule_id: null,
          column_rule_id: null,
          column_internal_label_id:
            addColValue?.lib_additional_6?.add_internal_label_id,
          column_internal_control_id:
            addColValue?.lib_additional_6?.add_internal_control_id,
          column_sequence_no: addColValue?.lib_additional_6?.add_sequence_no,
          hcs_edischarge_summary_detail_id:
            addColValue?.lib_additional_6?.add_hcs_edischarge_summary_detail_id,
          column_visibility:
            addColValue?.lib_additional_6?.add_column_visibility,
          rule_code: addColValue?.lib_additional_6?.add_column_rule_code,
        });

        setJson_additional_7({
          ...json_additional_7,
          additional_7: addColValue?.lib_additional_7?.add_result ?? [{}],
          mode: addColValue?.lib_additional_7?.add_default_mode,
          display_name_1: addColValue?.lib_additional_7?.add_display_name_1,
          display_name_2: addColValue?.lib_additional_7?.add_display_name_2,
          display_name_3: addColValue?.lib_additional_7?.add_display_name_3,
          tab_name: addColValue?.lib_additional_7?.add_tab_name,
          internal_tab_id: addColValue?.lib_additional_7?.add_internal_tab_id,
          tab_internal_control_id:
            addColValue?.lib_additional_7?.add_internal_control_id,
          tab_column_rule_id: null,
          column_rule_id: null,
          column_internal_label_id:
            addColValue?.lib_additional_7?.add_internal_label_id,
          column_internal_control_id:
            addColValue?.lib_additional_7?.add_internal_control_id,
          column_sequence_no: addColValue?.lib_additional_7?.add_sequence_no,
          hcs_edischarge_summary_detail_id:
            addColValue?.lib_additional_7?.add_hcs_edischarge_summary_detail_id,
          column_visibility:
            addColValue?.lib_additional_7?.add_column_visibility,
          rule_code: addColValue?.lib_additional_7?.add_column_rule_code,
        });

        setJson_additional_8({
          ...json_additional_8,
          additional_8: addColValue?.lib_additional_8?.add_result ?? [{}],
          mode: addColValue?.lib_additional_8?.add_default_mode,
          display_name_1: addColValue?.lib_additional_8?.add_display_name_1,
          display_name_2: addColValue?.lib_additional_8?.add_display_name_2,
          display_name_3: addColValue?.lib_additional_8?.add_display_name_3,
          tab_name: addColValue?.lib_additional_8?.add_tab_name,
          internal_tab_id: addColValue?.lib_additional_8?.add_internal_tab_id,
          tab_internal_control_id:
            addColValue?.lib_additional_8?.add_internal_control_id,
          tab_column_rule_id: null,
          column_rule_id: null,
          column_internal_label_id:
            addColValue?.lib_additional_8?.add_internal_label_id,
          column_internal_control_id:
            addColValue?.lib_additional_8?.add_internal_control_id,
          column_sequence_no: addColValue?.lib_additional_8?.add_sequence_no,
          hcs_edischarge_summary_detail_id:
            addColValue?.lib_additional_8?.add_hcs_edischarge_summary_detail_id,
          column_visibility:
            addColValue?.lib_additional_8?.add_column_visibility,
          rule_code: addColValue?.lib_additional_8?.add_column_rule_code,
        });

        setJson_additional_9({
          ...json_additional_9,
          additional_9: addColValue?.lib_additional_9?.add_result ?? [{}],
          mode: addColValue?.lib_additional_9?.add_default_mode,
          display_name_1: addColValue?.lib_additional_9?.add_display_name_1,
          display_name_2: addColValue?.lib_additional_9?.add_display_name_2,
          display_name_3: addColValue?.lib_additional_9?.add_display_name_3,
          tab_name: addColValue?.lib_additional_9?.add_tab_name,
          internal_tab_id: addColValue?.lib_additional_9?.add_internal_tab_id,
          tab_internal_control_id:
            addColValue?.lib_additional_9?.add_internal_control_id,
          tab_column_rule_id: null,
          column_rule_id: null,
          column_internal_label_id:
            addColValue?.lib_additional_9?.add_internal_label_id,
          column_internal_control_id:
            addColValue?.lib_additional_9?.add_internal_control_id,
          column_sequence_no: addColValue?.lib_additional_9?.add_sequence_no,
          hcs_edischarge_summary_detail_id:
            addColValue?.lib_additional_9?.add_hcs_edischarge_summary_detail_id,
          column_visibility:
            addColValue?.lib_additional_9?.add_column_visibility,
          rule_code: addColValue?.lib_additional_9?.add_column_rule_code,
        });

        setJson_additional_10({
          ...json_additional_10,
          additional_10: addColValue?.lib_additional_10?.add_result ?? [{}],
          mode: addColValue?.lib_additional_10?.add_default_mode,
          display_name_1: addColValue?.lib_additional_10?.add_display_name_1,
          display_name_2: addColValue?.lib_additional_10?.add_display_name_2,
          display_name_3: addColValue?.lib_additional_10?.add_display_name_3,
          tab_name: addColValue?.lib_additional_10?.add_tab_name,
          internal_tab_id: addColValue?.lib_additional_10?.add_internal_tab_id,
          tab_internal_control_id:
            addColValue?.lib_additional_10?.add_internal_control_id,
          tab_column_rule_id: null,
          column_rule_id: null,
          column_internal_label_id:
            addColValue?.lib_additional_10?.add_internal_label_id,
          column_internal_control_id:
            addColValue?.lib_additional_10?.add_internal_control_id,
          column_sequence_no: addColValue?.lib_additional_10?.add_sequence_no,
          hcs_edischarge_summary_detail_id:
            addColValue?.lib_additional_10
              ?.add_hcs_edischarge_summary_detail_id,
          column_visibility:
            addColValue?.lib_additional_10?.add_column_visibility,
          rule_code: addColValue?.lib_additional_10?.add_column_rule_code,
        });

        vDragListDefaultSeq.push({
          key: "json_additional_1",
          sequence: addColValue?.lib_additional_1?.add_sequence_no,
        });
        vDragListDefaultSeq.push({
          key: "json_additional_2",
          sequence: addColValue?.lib_additional_2?.add_sequence_no,
        });
        vDragListDefaultSeq.push({
          key: "json_additional_3",
          sequence: addColValue?.lib_additional_3?.add_sequence_no,
        });
        vDragListDefaultSeq.push({
          key: "json_additional_4",
          sequence: addColValue?.lib_additional_4?.add_sequence_no,
        });
        vDragListDefaultSeq.push({
          key: "json_additional_5",
          sequence: addColValue?.lib_additional_5?.add_sequence_no,
        });
        vDragListDefaultSeq.push({
          key: "json_additional_6",
          sequence: addColValue?.lib_additional_6?.add_sequence_no,
        });
        vDragListDefaultSeq.push({
          key: "json_additional_7",
          sequence: addColValue?.lib_additional_7?.add_sequence_no,
        });
        vDragListDefaultSeq.push({
          key: "json_additional_8",
          sequence: addColValue?.lib_additional_8?.add_sequence_no,
        });
        vDragListDefaultSeq.push({
          key: "json_additional_9",
          sequence: addColValue?.lib_additional_9?.add_sequence_no,
        });
        vDragListDefaultSeq.push({
          key: "json_additional_10",
          sequence: addColValue?.lib_additional_10?.add_sequence_no,
        });

        setDragSeqList((prev) => [...prev, ...vDragListDefaultSeq]);
      });
    }
  }, [segmentColValues, additionalFieldList]);

  const getPermission: IEPrescriptionPermission = React.useMemo(() => {
    return {
      add_allowed: userPermission?.add_allowed ?? false,
      update_allowed: userPermission?.update_allowed ?? false,
      delete_allowed: userPermission?.delete_allowed ?? false,
      print_allowed_allowed: userPermission?.print_allowed ?? false,
    }
  }, [userPermission])

  console.log('userPermission-', userPermission);


  const handleOnSetDragSeqList = React.useCallback(
    (seqList: IDragSeqList[]) => {
      setDragSeqList((prev) => [...prev, ...seqList]);
    },
    []
  );

  const handleOnUpdateAdditionalList = React.useCallback(
    (column_visibility: boolean, tab_name: string) => {
      const visibleLength: number = additionalFieldList?.filter(
        (x: any) => x.add_column_visibility === true
      ).length;

      if (visibleLength < additionalFieldList?.length) {
        let isFieldUpdated = false;

        additionalFieldList?.map((item, index: number) => {
          if (!isFieldUpdated) {
            const id = `lib_additional_${index + 1}`;
            const filterData = additionalFieldList?.find(
              (item) => item.add_internal_control_id === id
            );
            const ind = additionalFieldList?.findIndex(
              (x: any) => x.add_internal_control_id === id
            );

            if (filterData?.add_column_visibility === false) {
              updateAdditionalField(ind, {
                ...filterData,
                add_tab_name: tab_name,
                add_column_visibility: column_visibility,
              });
              isFieldUpdated = true;
            }
          }
        });
      }
    },
    [additionalFieldList]
  );

  const onEPrescriptionInputBoxChange = React.useCallback(
    (data: any) => {
      // For Additional Field
      if (data.For === "json_additional_1") {
        setJson_additional_1({
          ...json_additional_1,
          additional_1: getBoxData(data),
          ...additionalFieldJson(data),
        });
      } else if (data.For === "json_additional_2") {
        setJson_additional_2({
          ...json_additional_2,
          additional_2: getBoxData(data),
          ...additionalFieldJson(data),
        });
      } else if (data.For === "json_additional_3") {
        setJson_additional_3({
          ...json_additional_3,
          additional_3: getBoxData(data),
          ...additionalFieldJson(data),
        });
      } else if (data.For === "json_additional_4") {
        setJson_additional_4({
          ...json_additional_4,
          additional_4: getBoxData(data),
          ...additionalFieldJson(data),
        });
      } else if (data.For === "json_additional_5") {
        setJson_additional_5({
          ...json_additional_5,
          additional_5: getBoxData(data),
          ...additionalFieldJson(data),
        });
      } else if (data.For === "json_additional_6") {
        setJson_additional_6({
          ...json_additional_6,
          additional_6: getBoxData(data),
          ...additionalFieldJson(data),
        });
      } else if (data.For === "json_additional_7") {
        setJson_additional_7({
          ...json_additional_7,
          additional_7: getBoxData(data),
          ...additionalFieldJson(data),
        });
      } else if (data.For === "json_additional_8") {
        setJson_additional_8({
          ...json_additional_8,
          additional_8: getBoxData(data),
          ...additionalFieldJson(data),
        });
      } else if (data.For === "json_additional_9") {
        setJson_additional_9({
          ...json_additional_9,
          additional_9: getBoxData(data),
          ...additionalFieldJson(data),
        });
      } else if (data.For === "json_additional_10") {
        setJson_additional_10({
          ...json_additional_10,
          additional_10: getBoxData(data),
          ...additionalFieldJson(data),
        });
      }
    },
    [
      json_additional_1,
      json_additional_2,
      json_additional_3,
      json_additional_4,
      json_additional_5,
      json_additional_6,
      json_additional_7,
      json_additional_8,
      json_additional_9,
      json_additional_10,
      segmentColValues,
    ]
  );

  const additionalFieldJson = (data: any) => {
    let fieldItem: IEDishchargeAdditionalField = data?.fieldItem;
    return {
      mode: data.mode,
      display_name_1: data?.labelName,
      display_name_2: "",
      display_name_3: "",
      tab_name: fieldItem?.add_tab_name,
      internal_tab_id: fieldItem?.add_internal_tab_id,
      tab_internal_control_id: fieldItem?.add_internal_control_id,
      tab_column_rule_id: null,
      column_rule_id: null,
      column_internal_label_id: fieldItem?.add_internal_label_id,
      column_internal_control_id: fieldItem?.add_internal_control_id,
      column_sequence_no: fieldItem?.add_sequence_no,
      hcs_edischarge_summary_detail_id:
        fieldItem?.add_hcs_edischarge_summary_detail_id,
      column_visibility: fieldItem?.add_column_visibility,
    };
  };

  const saveData = async (isFinal?: boolean, isVisited?: boolean) => {

    let isSuccess = true;

    let vPatientDetails = {
      patient_id: patientDetails?.patient_id ?? 0,
      patient_encounter_id: patientDetails?.patient_encounter_id ?? 0,
      doctor_id: patientDetails?.doctor_id ?? 0,
      admission_number: patientDetails?.admission_number ?? 0,
    };

    debugger;

    const complaintData = await complaintRef.current?.getComplaintData();
    if (!complaintData) {
      isSuccess = false;
      return;
    }

    const adviceData = await investigationRef.current?.getAdviceData();

    const dischargeAdviceData = await dischargeAdviceRef.current?.getData();

    const followUpData = await followUpRef.current?.getFollowData();

    // if (!followUpData) {
    //   return;
    // }

    let isAdditionalBoxValid = validateAutoCompleteInputBox();

    // if (!isAdditionalBoxValid) {
    //   return;
    // }


    let medicineRes = await medicineListRef.current?.getData();

    // if (!medicineRes?.data || medicineRes.data.length === 0) {
    //   toast.warning("Please add at least one medication.");
    //   isSuccess = false;
    //   return;
    // }

    if (medicineRes && medicineRes?.is_validated !== true) {
      isSuccess = false;
      return;
    }
    const vMedicineList: IMedicineData[] = medicineRes?.data as IMedicineData[];

    const medTab = segmentColValues?.tab_medication;
    //const medColumns = medTab?.columns;

    const medicineObj = {
      medication: vMedicineList ? vMedicineList : [{}],
      tab_name: medTab?.tab_name,
      internal_tab_id: medTab?.internal_tab_id,
      tab_internal_control_id: medTab?.tab_internal_control_id,
      tab_column_rule_id: medTab?.tab_column_rule_id,
      column_sequence_no: medTab?.tab_sequence_no,
      mode: "TRIBUTE",
      display_name_1: medTab?.tab_display_name_1,
      display_name_2: medTab?.tab_display_name_2,
      display_name_3: medTab?.tab_display_name_3,
      hcs_edischarge_summary_detail_id:
        medTab?.columns?.atc_medicine_name?.hcs_edischarge_summary_detail_id,
      column_visibility: medTab?.tab_visibility,
      rule_code: medTab?.tab_rule_code,
    };

    const vitalData = await vitalRef.current?.getData();

    if (vitalRef.current && vitalData?.isValidated !== true) {
      return false;
    }

    const jsonFilter = JSON.stringify({
      json_vital: vitalData?.results,
    });

    var eDischargeJson = {
      json_filter: jsonFilter,
      json_form_rules_details: JSON.stringify([
        {
          column_form_rule_id: segmentColValues?.column_form_rule_id,
          form_name: segmentColValues?.form_name,
          display_name: segmentColValues?.display_name,
          hcs_discharge_summary_id: dishchargeSetup?.hcs_discharge_summary_id,
          is_doctor_signature_1: dishchargeSetup?.is_doctor_signature_1,
          doctor_signature_1: dishchargeSetup?.doctor_signature_1,
          is_doctor_signature_2: dishchargeSetup?.is_doctor_signature_2,
          doctor_signature_2: dishchargeSetup?.doctor_signature_2,
          is_doctor_signature_3: dishchargeSetup?.is_doctor_signature_3,
          doctor_signature_3: dishchargeSetup?.doctor_signature_3,
          footer_content: dishchargeSetup?.footer_content,
          header_content: dishchargeSetup?.header_content,
          is_print_with_heading: dishchargeSetup?.is_print_with_heading,
          hcs_edischarge_summary_header_id:
            dischargeDetails?.dischargeSummaryHeader_id,

          vital_department_doctors_id: vitalData?.vital_department_doctors_id,
          vital_setup_master_id: vitalData?.vital_setup_master_id,
          vital_header_id: vitalData?.vital_header_id ?? 0,
        },
      ]),

      json_patientDetails: JSON.stringify([vPatientDetails]),
      ...complaintData,
      ...adviceData,
      ...dischargeAdviceData,
      ...followUpData,
      json_patient_pathology: adviceData?.json_patient_pathology ? adviceData?.json_patient_pathology : JSON.stringify([{}]),
      json_patient_radiology: adviceData?.json_patient_radiology ? adviceData?.json_patient_radiology : JSON.stringify([{}]),
      json_doctor_notes: adviceData?.json_doctor_notes ? adviceData?.json_doctor_notes : JSON.stringify([{}]),
      json_follow_up_detail: followUpData?.json_follow_up_detail ? followUpData?.json_follow_up_detail : JSON.stringify([{}]),
      json_follow_notes: followUpData?.json_follow_notes ? followUpData?.json_follow_notes : JSON.stringify([{}]),
      json_medication: JSON.stringify([medicineObj]),
      json_hospital_course: adviceData?.json_hospital_course ? adviceData?.json_hospital_course : JSON.stringify([{}]),
      json_discharge_advice: dischargeAdviceData?.json_discharge_advice ? dischargeAdviceData?.json_discharge_advice : JSON.stringify([{}]),
      json_additional_1: JSON.stringify([
        {
          ...json_additional_1,
          column_sequence_no:
            dragSeqProperty?.json_additional_1 ??
            json_additional_1?.column_sequence_no,
        },
      ]),
      json_additional_2: JSON.stringify([
        {
          ...json_additional_2,
          column_sequence_no:
            dragSeqProperty?.json_additional_2 ??
            json_additional_2?.column_sequence_no,
        },
      ]),
      json_additional_3: JSON.stringify([
        {
          ...json_additional_3,
          column_sequence_no:
            dragSeqProperty?.json_additional_3 ??
            json_additional_3?.column_sequence_no,
        },
      ]),
      json_additional_4: JSON.stringify([
        {
          ...json_additional_4,
          column_sequence_no:
            dragSeqProperty?.json_additional_4 ??
            json_additional_4?.column_sequence_no,
        },
      ]),
      json_additional_5: JSON.stringify([
        {
          ...json_additional_5,
          column_sequence_no:
            dragSeqProperty?.json_additional_5 ??
            json_additional_5?.column_sequence_no,
        },
      ]),
      json_additional_6: JSON.stringify([
        {
          ...json_additional_6,
          column_sequence_no:
            dragSeqProperty?.json_additional_6 ??
            json_additional_6?.column_sequence_no,
        },
      ]),
      json_additional_7: JSON.stringify([
        {
          ...json_additional_7,
          column_sequence_no:
            dragSeqProperty?.json_additional_7 ??
            json_additional_7?.column_sequence_no,
        },
      ]),
      json_additional_8: JSON.stringify([
        {
          ...json_additional_8,
          column_sequence_no:
            dragSeqProperty?.json_additional_8 ??
            json_additional_8?.column_sequence_no,
        },
      ]),
      json_additional_9: JSON.stringify([
        {
          ...json_additional_9,
          column_sequence_no:
            dragSeqProperty?.json_additional_9 ??
            json_additional_9?.column_sequence_no,
        },
      ]),
      json_additional_10: JSON.stringify([
        {
          ...json_additional_10,
          column_sequence_no:
            dragSeqProperty?.json_additional_10 ??
            json_additional_10?.column_sequence_no,
        },
      ]),
      status: true,
      user_id: 1,
      session_id: null,
      language_id: 0,
      location_id: 0,
      installation_id: 1,
      org_id: 5
    };

    try {
      setSegmentProperty({ ...segmentProperties, isSaving: true });
      let res = await InsertUpdateEdischargeSummaryEP(eDischargeJson);
      let data = res?.data;
      let action = res?.action;
      if (action === "success") {
        if (data) {
          let dishchargeNum = data?.edischarge_number;
          let dishchargeSummmeryId = data?.hcs_edischarge_summary_header_id;

          if (Number(dishchargeSummmeryId) > 0) {
            clearAllBox();
            refetch();
            setDishchargeDetails({
              ...dischargeDetails,
              dischargeNumber: dishchargeNum,
              dischargeSummaryHeader_id: dishchargeSummmeryId,
            });
            setIsEditable(false);
            isSuccess = true;
          }
        }
      }



      toastAT[action as "success"]({
        title: res?.title,
        description: res?.message?.description,
      });
    } catch (error) {
      console.log("Dishcharge Saving-error", error);
      setSegmentProperty({ ...segmentProperties, isSaving: false });
      toast.error("Somethig went wrong. Please try Again.");
      isSuccess = false;
    } finally {
      setSegmentProperty({ ...segmentProperties, isSaving: false });
    }

    return isSuccess;

  };

  const validateAutoCompleteInputBox = (): boolean => {
    let isValid: boolean = true;

    if (
      addColValue?.lib_additional_1?.add_column_visibility &&
      addColValue?.lib_additional_1?.add_column_not_null &&
      isAutoCompleteInputBoxNull(json_additional_1?.additional_1)
    ) {
      showInfoToast(addColValue?.lib_additional_1?.add_display_name_1);
      isValid = false;
    } else if (
      addColValue?.lib_additional_2?.add_column_visibility &&
      addColValue?.lib_additional_2?.add_column_not_null &&
      isAutoCompleteInputBoxNull(json_additional_2?.additional_2)
    ) {
      showInfoToast(addColValue?.lib_additional_2?.add_display_name_1);
      isValid = false;
    } else if (
      addColValue?.lib_additional_3?.add_column_visibility &&
      addColValue?.lib_additional_3?.add_column_not_null &&
      isAutoCompleteInputBoxNull(json_additional_2?.additional_2)
    ) {
      showInfoToast(addColValue?.lib_additional_3?.add_display_name_1);
      isValid = false;
    } else if (
      addColValue?.lib_additional_4?.add_column_visibility &&
      addColValue?.lib_additional_4?.add_column_not_null &&
      isAutoCompleteInputBoxNull(json_additional_4?.additional_4)
    ) {
      showInfoToast(addColValue?.lib_additional_4?.add_display_name_1);
      isValid = false;
    } else if (
      addColValue?.lib_additional_5?.add_column_visibility &&
      addColValue?.lib_additional_5?.add_column_not_null &&
      isAutoCompleteInputBoxNull(json_additional_5?.additional_5)
    ) {
      showInfoToast(addColValue?.lib_additional_5?.add_display_name_1);
      isValid = false;
    } else if (
      addColValue?.lib_additional_6?.add_column_visibility &&
      addColValue?.lib_additional_6?.add_column_not_null &&
      isAutoCompleteInputBoxNull(json_additional_6?.additional_6)
    ) {
      showInfoToast(addColValue?.lib_additional_6?.add_display_name_1);
      isValid = false;
    } else if (
      addColValue?.lib_additional_7?.add_column_visibility &&
      addColValue?.lib_additional_7?.add_column_not_null &&
      isAutoCompleteInputBoxNull(json_additional_7?.additional_7)
    ) {
      showInfoToast(addColValue?.lib_additional_7?.add_display_name_1);
      isValid = false;
    } else if (
      addColValue?.lib_additional_8?.add_column_visibility &&
      addColValue?.lib_additional_8?.add_column_not_null &&
      isAutoCompleteInputBoxNull(json_additional_8?.additional_8)
    ) {
      showInfoToast(addColValue?.lib_additional_8?.add_display_name_1);
      isValid = false;
    } else if (
      addColValue?.lib_additional_9?.add_column_visibility &&
      addColValue?.lib_additional_9?.add_column_not_null &&
      isAutoCompleteInputBoxNull(json_additional_9?.additional_9)
    ) {
      showInfoToast(addColValue?.lib_additional_9?.add_display_name_1);
      isValid = false;
    } else if (
      addColValue?.lib_additional_10?.add_column_visibility &&
      addColValue?.lib_additional_10?.add_column_not_null &&
      isAutoCompleteInputBoxNull(json_additional_10?.additional_10)
    ) {
      showInfoToast(addColValue?.lib_additional_10?.add_display_name_1);
      isValid = false;
    }

    return isValid;
  };

  const showInfoToast = (label: string | null | undefined) => {
    toast.info(`Please fill ${label ?? ""} Box.`);
  };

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
        aaa.map((item) => [item.key, item.sequence])
      );
      console.log("drag-", aaa, DragSeqList, result);
      setDragSeqProperty(result);
    },
    [DragSeqList]
  );

  const [refreshKey, setRrefreshKey] = React.useState<string>();

  const onHandleEditClick = React.useCallback((isEditable: boolean) => {

    if (isEditable) {
      const key = { id: crypto.randomUUID() };
      dischargeBackupMap.set(key, dischargeDetailRaw);
      setEditBackupKey(key);
      setIsEditable(true);
      console.log('dischargeBackupMap-set-', editBackupKey, '--', dischargeBackupMap);

    } else {
      const backUpData = dischargeBackupMap.get(editBackupKey as object);

      const additionalFields = backUpData?.additionalFields;
      const discDetails = backUpData?.dischargeData;
      //   clearAllBox();
      if (additionalFields) {
        setValue("additionalFieldList", additionalFields);
      }
      if (discDetails) {
        console.log('discDetails--', discDetails);
        setFormData(discDetails);
        setRrefreshKey(uuidv4());
      } else {
        toast.error("An error occurred while cancelling the edit. Please try again.");
      }

      setIsEditable(false);
    }
  }, [dischargeBackupMap, dischargeDetailRaw, setValue, editBackupKey, setFormData])

  const OnHandleDischargePrint = async () => {
    try {
      setSegmentProperty((prev) => ({ ...prev, isprintLoading: true }));

      const res = await GetEdischargeSummaryPrintEP({
        web_page_url: "HCS/hcs_patient_edischarge_summary",
        report_code: "EDISCHARGE_SUMMARY_PRINT",
        patient_encounter_id: Number(patientDetails?.patient_encounter_id ?? 0),
        flag: "Discharge",
        user_id: SessionUser?.user_id ?? 1,
        status: true,
        org_id: 5,
        installation_id: 1,
        is_header: true
      });

      if (res?.body) {

        let url = URL.createObjectURL(res.body as Blob);

        const printJS = await import("print-js").then((mod) => mod.default);

        const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);

        if (isMobile) {
          window.open(url, "_blank");
        } else {
          printJS({ printable: url, type: "pdf" });
        }

        URL.revokeObjectURL(url);

        // optional cleanup
        setTimeout(() => URL.revokeObjectURL(url), 5000);
      }

    } catch (error) {
      console.error("Discharge Print Error:", error);
    } finally {
      setSegmentProperty((prev) => ({ ...prev, isprintLoading: false }));
    }
  };

  const handleOnSubheaderButtonClick = async (flag: buttonCodes, value: string, anchor?: HTMLElement | null, isEditable?: boolean) => {
    if (flag === "SAVE" || flag === "UPDATE") {
      const isSuccess = await saveData(true, true);

      return isSuccess as boolean;;
    } else if (flag === "EDIT") {
      onHandleEditClick(isEditable ?? false);
    } else if (flag === "PRINT") {
      OnHandleDischargePrint();
    } else if (flag === "NEW") {
      reset({ ...defaultValues });
      window.history.replaceState(
        null,
        "",
        window.location.pathname
      );
      clearAllBox();
    }
  };

  // Added By Vishal On 07 May 2024
  const printData = async (
    isFinal?: boolean,
    isVisited?: boolean,
    flag?: buttonCodes
  ) => {
    let patientDetails: IPatientProps = (await patientRef.current?.getData()) as IPatientProps;
    const ss = commonSubheaderRef.current?.userActivityAudit(
      0,
      window.location.pathname.substring(1),
      window.location.pathname.substring(1, 4),
      flag as buttonCodes,
      patientDetails?.patient_name +
      " ( " +
      patientDetails?.admission_number +
      " )",
      patientDetails?.ib_number,
      "",
      "",
      document.referrer
    );

    let res = await GetEdischargePatientHeaderdataEP(
      patientDetails?.patient_encounter_id
    );
    console.log(res);
  };

  const clearAllBox = () => {
    complaintRef.current?.clearAll();
    investigationRef.current?.clearAll();
    followUpRef.current?.clearAll();
    medicineListRef.current?.reset();
    setDefaultData([]);
    // Additional Field

    setJson_additional_1({
      ...json_additional_1,
      additional_1: [{}],
    });

    setJson_additional_2({
      ...json_additional_2,
      additional_2: [{}],
    });

    setJson_additional_3({
      ...json_additional_3,
      additional_3: [{}],
    });

    setJson_additional_4({
      ...json_additional_4,
      additional_4: [{}],
    });

    setJson_additional_5({
      ...json_additional_5,
      additional_5: [{}],
    });

    setJson_additional_6({
      ...json_additional_6,
      additional_6: [{}],
    });

    setJson_additional_7({
      ...json_additional_7,
      additional_7: [{}],
    });

    setJson_additional_8({
      ...json_additional_8,
      additional_8: [{}],
    });

    setJson_additional_9({
      ...json_additional_9,
      additional_9: addColValue?.lib_additional_9?.add_result ?? [{}],
    });

    setJson_additional_10({
      ...json_additional_10,
      additional_10: [{}],
    });
  };

  const addState = {
    json_additional_1,
    json_additional_2,
    json_additional_3,
    json_additional_4,
    json_additional_5,
    json_additional_6,
    json_additional_7,
    json_additional_8,
    json_additional_9,
    json_additional_10,
  };

  React.useEffect(() => {

    const metadataString =
      segmentColValues?.tab_medication?.columns?.atc_medicine_name?.result?.[0]
        ?.metadata;
    if (metadataString) {
      try {
        const ss = JSON.parse(metadataString);
        setDefaultData(ss);
      } catch (error) {
        setDefaultData([]);
      }
    } else {
      setDefaultData([]);
    }


  }, [segmentColValues?.tab_medication?.columns?.atc_medicine_name?.result]);


  const handleGetpatientDetail = React.useCallback(
    (pData: IPatientTemplateRes1) => {
      setPatientDetails(pData);

      console.log('handleGetpatientDetail--', pData);

    },
    []
  );

  console.log('patientDetails--', patientDetails);

  const isDisabled = React.useMemo(() => !isEditable, [isEditable])

  const isButtonVisible = React.useMemo(() => (!isFormLoading && !isDischargeLoading), [isFormLoading, isDischargeLoading]);

  const onhandleLinkAbdm = async () => {

    if ((dischargeDetails?.dischargeSummaryHeader_id ?? 0) < 1) {
      toast.warning("Please save the discharge summary before linking with ABHA.");
    }

    setRemoveService({ ...removeService, isPopper: false, removeIndex: 0 });

    const admissionNum = patientDetails?.admission_number ?? "";

    const requestDschargeSummary: IABDMPushDataEP = {
      ref_id: 0,
      ref_number: admissionNum,
      hi_type: "DischargeSummary",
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

    const requestPrescription: IABDMPushDataEP = {
      ref_id: 0,
      ref_number: admissionNum,
      hi_type: "Prescription",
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
      setSegmentProperty((prev) => ({ ...prev, isLinking: true }));

      let res = await ABDMPushDataEP(requestDschargeSummary);

      await ABDMPushDataEP(requestPrescription);

      if (res && res[0]) {
        const data = res[0]
        toast[data.action as "success"](data?.title);
      } else {
        toast.error("Something went wrong. Please try again");
      }

    } catch (error) {
      toast.error("Somethig went wrong. Please try Again");
    } finally {
      setSegmentProperty((prev) => ({ ...prev, isLinking: false }));
    }

  }

  console.log('segmentColValues?.tab_vital-', segmentColValues, formData);

  const alertStatuses = React.useMemo<IATAlertStatusItem[]>(() => {
    const statuses: IATAlertStatusItem[] = [];
    if (patientDetails?.discharge_date) {
      statuses.push({
        status: "Released",
        tooltip: (
          <Stack sx={{ gap: 0.5, p: 0.5 }}>
            <Typography level="body-xs" sx={{ fontWeight: "bold" }}>
              Patient Discharged
            </Typography>

            {patientDetails?.discharge_date && (
              <Typography level="body-xs">
                <b>Discharge Date :</b>{" "}
                {format(new Date(patientDetails.discharge_date), GlobalDateTimeFormat())}
              </Typography>
            )}

            {patientDetails?.discharge_number && (
              <Typography level="body-xs">
                <b>Discharge Number :</b> {patientDetails.discharge_number}
              </Typography>
            )}

            {patientDetails?.discharge_reason && (
              <Typography level="body-xs">
                <b>Discharge Reason :</b> {patientDetails.discharge_reason}
              </Typography>
            )}

            {patientDetails?.discharge_by && (
              <Typography level="body-xs">
                <b>Discharged By :</b> {patientDetails.discharge_by}
              </Typography>
            )}

            {patientDetails?.discharge_remarks && (
              <Typography level="body-xs">
                <b>Remarks :</b> {patientDetails?.discharge_remarks}
              </Typography>
            )}

            {patientDetails?.discharge_internal_remark && (
              <Typography level="body-xs">
                <b>Internal Remark :</b> {patientDetails?.discharge_internal_remark}
              </Typography>
            )}
          </Stack>
        ),
      });
    }

    if (patientDetails?.bill_status === "Final") {
      statuses.push({
        status: "Final",
        tooltip: (
          <Stack sx={{ gap: 0.5, p: 0.5 }}>
            <Typography level="body-xs" sx={{ fontWeight: "bold" }}>
              Bill Finalised
            </Typography>

            {patientDetails?.finalised_by && (
              <Typography level="body-xs">
                <b>Finalised By :</b> {patientDetails.finalised_by}
              </Typography>
            )}

            {patientDetails?.bill_finalised_date && (
              <Typography level="body-xs">
                <b>Finalised Date :</b>{" "}
                {format(new Date(patientDetails.bill_finalised_date), GlobalDateTimeFormat())}
              </Typography>
            )}

            {patientDetails?.bill_finalized_remarks && (
              <Typography level="body-xs">
                <b>Remarks :</b> {patientDetails.bill_finalized_remarks}
              </Typography>
            )}
          </Stack>
        ),
      });
    }

    if (patientDetails?.bill_status === "Freeze") {
      statuses.push({
        status: "Freeze",
        tooltip: (
          <Stack sx={{ gap: 0.5, p: 0.5 }}>
            <Typography level="body-xs" sx={{ fontWeight: "bold" }}>
              Bill Frozzen
            </Typography>

            {patientDetails?.finalised_by && (
              <Typography level="body-xs">
                <b>Finalised By :</b> {patientDetails.finalised_by}
              </Typography>
            )}

            {patientDetails?.bill_finalised_date && (
              <Typography level="body-xs">
                <b>Finalised Date :</b>{" "}
                {format(new Date(patientDetails.bill_finalised_date), GlobalDateTimeFormat())}
              </Typography>
            )}

            {patientDetails?.bill_finalized_remarks && (
              <Typography level="body-xs">
                <b>Remarks :</b> {patientDetails.bill_finalized_remarks}
              </Typography>
            )}
          </Stack>
        ),
      });
    }

    if (patientDetails?.bill_status === "Cancel") {
      statuses.push({ status: patientDetails.bill_status });
    }

    if (patientDetails?.bill_status === "CANCELLED" || patientDetails?.bill_status === "REJECTED" || patientDetails?.bill_status === "BILLED") {
      statuses.push({ status: patientDetails.bill_status });
    }

    return statuses;
  }, [patientDetails]);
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
        <Stack sx={{ flexDirection: "row", gap: "12px", display: "flex" }}>
          <Stack sx={{ flexDirection: "column", gap: "12px", flexGrow: 1 }}>
            <ActionContainer renderFilters={undefined} renderMain={undefined}>
              <Stack about="actionstack" sx={headerStackFluid1CSS}>
                <Grid container sx={{ ...containerSpacing2CSS }} xs={12}>
                  <Grid xs={4} sm={3} md={1}>
                    <SelectRF name='ddl_type' label={"Type"}>
                      <Option value={""}>--Select--</Option>
                      {getTransTypeList?.map((option) => (<Option key={option.code} value={option.code}>{option.value}</Option>))}
                    </SelectRF>
                  </Grid>
                  {TypeWatch === "IPD" && (
                    <Grid sm={8} xs={12} md={8}>
                      <Box about="fluidbox">
                        <Stack
                          sx={{
                            width: {
                              xs: 'auto',
                              md: "350px !important",
                            },
                            // width: "290px !important",
                          }}
                        >
                          <PatientSearchRF
                            apiFn={() => {
                              return `${ApiBaseAddress}${vGlobalAPIPath}/v1/FDS/fds_patients/GetPatientQuickSearch?org_id=5&installation_id=1&top=10&reference_number=FOR_ADMISSION`;
                            }}
                            name="atc_search_result"
                            label="Admission No"
                            showmsg={"Admisission Number"}
                            startdisabled={true}
                            Flag="FOR_ADDMITTED_ADMISSION"


                          // disabled={Number(paymentId) ? true : false}
                          />
                        </Stack>
                      </Box>
                    </Grid>)}


                </Grid>
                <ButtonContainer
                  handleOnSubheaderButtonClick={handleOnSubheaderButtonClick}
                  actionMode={Number(dischargeDetails?.dischargeSummaryHeader_id ?? 0) > 0 ? "EDIT" : "SAVE"}
                  P_ButtonSet={{
                    isEditVisible: (getPermission?.update_allowed ?? false) && isButtonVisible,
                    isSaveVisible: (getPermission?.add_allowed ?? false) && isButtonVisible,
                    isNewVisible: true,
                    isSaveLoading: segmentProperties.isSaving,
                    isPrintLoading: segmentProperties.isprintLoading,
                    isPrintVisible: (((dischargeDetails?.dischargeSummaryHeader_id ?? 0) > 0) && getPermission?.print_allowed_allowed === true)
                  }}
                >{(getProfileValue.isShowAbhaLinkButon === true &&
                  (dischargeDetails?.dischargeSummaryHeader_id ?? 0) > 0) && (
                    <React.Fragment>
                      <Button
                        onClick={() =>
                          setRemoveService({
                            ...removeService,
                            isPopper: true,
                          })
                        }
                        size="sm"
                        loading={Boolean(segmentProperties.isLinking)}
                        startDecorator={
                          <InsertLinkIcon sx={{ ...iconSize_15px }} />
                        }
                      >
                        {"ABHA"}
                      </Button>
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
                                  onClick={handleonpoperClose}
                                  startDecorator={
                                    <CloseIcon sx={{ ...iconSize_15px }} />
                                  }
                                >
                                  No
                                </Button>

                                <Button
                                  size="sm"
                                  onClick={() => {
                                    onhandleLinkAbdm();
                                  }}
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
                    </React.Fragment>


                  )}</ButtonContainer>
              </Stack>
            </ActionContainer>

            <Grid container sx={containerSpacing1CSS}>

              {alertStatuses.length > 0 && (
                <Grid xs={12}>
                  <ATAlert status={alertStatuses} />
                </Grid>
              )}
              <Grid xs={12}
              // sx={{
              //   position: "sticky",
              //   top: 0,
              //   zIndex: 1200,
              //   backgroundColor: "background.body",
              // }}
              >
                <LayoutSet2
                  expanded={
                    false
                  }
                  sx={{ height: "unset", margin: "unset" }}
                  title={
                    Number(patientDetails?.patient_id) > 0
                      ? patientDetails?.patient_name
                      : "Patient Details"
                  }
                  subtitle={
                    <PatientSubtitle patientDetails={patientDetails} />
                  }
                  widgetIcon={
                    <BillingwidgetIcon
                      gender={patientDetails?.gender ?? ""}
                    ></BillingwidgetIcon>
                  }

                >
                  <Fds_patient_admitted_details_segment1
                    patient_id={0}
                    handleGetpatientDetail={handleGetpatientDetail}
                    patient_encounter_id={patientEncounterId ?? 0}
                    doctor_id={0}
                  ></Fds_patient_admitted_details_segment1>
                </LayoutSet2>
              </Grid>

              {segmentColValues?.tab_vital?.tab_visibility && (
                <Grid
                  xs={12}
                  sx={{ order: segmentColValues?.tab_vital?.tab_sequence_no }}
                >
                  <Emr_patient_vitals_segment
                    tab_vital={segmentColValues?.tab_vital}
                    form_name="hcs_patient_edischarge_summary"
                    patient_id={patientDetails?.patient_id ?? 0}
                    doctor_id={patientDetails?.doctor_id ?? doctorId ?? 0}
                    booking_id={0}
                    prescription_detail_id={0}
                    department_id={patientDetails?.department_id}
                    ref={vitalRef}
                    disabled={isDisabled}
                    patient_encounter_id={patientEncounterId ?? 0}
                  ></Emr_patient_vitals_segment>
                </Grid>
              )}

              {segmentColValues?.tba_complain?.tab_visibility && (
                <Grid
                  xs={12}
                  order={segmentColValues?.tba_complain?.tab_sequence_no}
                >
                  <Hcs_patient_edischarge_complaint_segment
                    tba_complain={segmentColValues?.tba_complain}
                    metaDataList={metaDataList as []}
                    ref={complaintRef}
                    additionalFieldList={additionalFieldList}
                    addState={addState}
                    moveCard={moveCard}
                    dragSeqProperty={dragSeqProperty}
                    DragSeqList={DragSeqList}
                    handleOnSetDragSeqList={handleOnSetDragSeqList}
                    onEPrescriptionInputBoxChange={
                      onEPrescriptionInputBoxChange
                    }
                    handleOnUpdateAdditionalList={handleOnUpdateAdditionalList}
                    isDisabled={isDisabled}
                    refreshKey={refreshKey}
                  ></Hcs_patient_edischarge_complaint_segment>
                </Grid>
              )}

              {segmentColValues?.tba_investigation?.tab_visibility && (
                <Grid
                  xs={12}
                  order={segmentColValues?.tba_investigation?.tab_sequence_no}
                >
                  <Hcs_patient_edischarge_investigation_segment
                    tba_investigation={segmentColValues?.tba_investigation}
                    metaDataList={metaDataList as []}
                    ref={investigationRef}
                    additionalFieldList={additionalFieldList}
                    addState={addState}
                    moveCard={moveCard}
                    dragSeqProperty={dragSeqProperty}
                    DragSeqList={DragSeqList}
                    handleOnSetDragSeqList={handleOnSetDragSeqList}
                    onEPrescriptionInputBoxChange={
                      onEPrescriptionInputBoxChange
                    }
                    patientEncounterId={patientEncounterId}
                    handleOnUpdateAdditionalList={handleOnUpdateAdditionalList}
                    isDisabled={isDisabled}
                    refreshKey={refreshKey}
                  ></Hcs_patient_edischarge_investigation_segment>
                </Grid>
              )}

              {segmentColValues?.tba_advice?.tab_visibility && (
                <Grid
                  xs={12}
                  order={segmentColValues?.tba_advice?.tab_sequence_no}
                >
                  <Hcs_patient_edischarge_advice_segment
                    tba_advice={segmentColValues?.tba_advice}
                    metaDataList={metaDataList as []}
                    ref={dischargeAdviceRef}
                    additionalFieldList={additionalFieldList}
                    addState={addState}
                    moveCard={moveCard}
                    dragSeqProperty={dragSeqProperty}
                    DragSeqList={DragSeqList}
                    handleOnSetDragSeqList={handleOnSetDragSeqList}
                    onEPrescriptionInputBoxChange={onEPrescriptionInputBoxChange}
                    handleOnUpdateAdditionalList={handleOnUpdateAdditionalList}
                    isDisabled={isDisabled}
                    refreshKey={refreshKey}
                  ></Hcs_patient_edischarge_advice_segment>
                </Grid>
              )}


              {segmentColValues?.tab_medication?.tab_visibility && (
                <Grid
                  xs={12}
                  order={segmentColValues?.tab_medication?.tab_sequence_no}
                >
                  <Hcs_medication_segment
                    ref={medicineListRef}
                    defaultData={defaultData}
                    tab_medication={segmentColValues?.tab_medication}
                    patientId={patientDetails?.patient_id ?? 0}
                    admission_date={patientDetails?.encounter_date as ""}
                    isDisabled={isDisabled}
                    isLoading={isFormLoading || isDischargeLoading}
                    refreshKey={refreshKey}
                  ></Hcs_medication_segment>
                </Grid>
              )}

              {segmentColValues?.tba_follow?.tab_visibility && (
                <Grid
                  xs={12}
                  order={segmentColValues?.tba_follow?.tab_sequence_no}
                >
                  <Hcs_patient_edischarge_follow_up_segment
                    tba_follow={segmentColValues?.tba_follow}
                    metaDataList={metaDataList as []}
                    ref={followUpRef}
                    isDisabled={isDisabled}
                    refreshKey={refreshKey}
                  ></Hcs_patient_edischarge_follow_up_segment>
                </Grid>
              )}
            </Grid>
          </Stack>
        </Stack>
      </FormProvider>
    </React.Fragment>
  );
};
export default React.memo(HCS_patient_edischarge_summary_section);
HCS_patient_edischarge_summary_section.displayName =
  "HCS_patient_edischarge_summary_section";
