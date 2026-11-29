"use client";
import * as React from "react";
import { FormProvider, useForm } from "react-hook-form";
import {
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  Grid,
  Option,
  Stack,
  Tooltip,
  Typography,
} from "@mui/joy";
import ActionContainer from "@acutech_CONTAINTER/ActionContainer";
import ButtonContainer from "@acutech_CONTAINTER/ButtonContainer";
import {
  containerSpacing1CSS,
  containerSpacing2CSS,
  headerStackFluid1CSS,
} from "@acutech_appearance/customStyle";
import Hcs_patient_discharge_ipd_tamplate_segment from "./hcs_patient_discharge_ipd_tamplate_segment";
import Hcs_patient_discharge_checkpoint_segment from "./hcs_patient_discharge_checkpoint_segment";
import Hcs_patient_discharge_bill_details_segment from "./hcs_patient_discharge_bill_details_segment";
import { useQuery } from "@tanstack/react-query";
import { GetUserFormRuleEP } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/SYM_FormsRulesWEB";
import { IPatientDischargeTabs } from "./Ihcs_patient_descharge_section";
import { CustomPageLoadError } from "@acutech_utils/uErrors/CustomPageLoadError";
import { ErrorBoundary } from "react-error-boundary";
import { v4 as uuidv4 } from "uuid";
import SelectRF from "@acutech_lib/SelectRF";
import PatientSearchRF, {
  IRegistrationSearchReasult,
} from "@acutech_lib/PatientSearchRF";
import { ApiBaseAddress } from "../../../../../_app_config/acutech_system_config";
import { vGlobalAPIPath } from "@acutech_WEP/Base/baseEndPoints";
import { GetMoneyReceiptDetailsEP } from "@acutech_WEP_FORMS/BMS/bms_receiptsWEB/bms_receiptsWEB";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";
import Loader1 from "../../../../_Layouts/Loader1";
import ReplayIcon from "@mui/icons-material/Replay";
import dynamic from "next/dynamic";
import Hcs_patient_discharge_pharmacy_bill_details_seg from "./hcs_patient_discharge_pharmacy_bill_details_seg";
import { GetUserPermissionEP } from "@acutech_WEP_GLOBAL/SYM/sym_user_permissionsWEB/sym_user_permissionsWEB";
import {
  GetPatientDischargeDetailEP,
  InsertUpdatePatientDischargeEP,
} from "@acutech_WEP_FORMS/HCS/hcs_patient_dischargeWEB/hcs_patient_dischargeWEB";
import { GetBillAmountDetailEP } from "@acutech_WEP_FORMS/BMS/bms_billing_linesWEB/bms_billing_linesWEB";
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
import InsertLinkIcon from "@mui/icons-material/InsertLink";
import CloseIcon from "@mui/icons-material/Close";
import DoneIcon from "@mui/icons-material/Done";
import { toast } from "react-toastify";
import { IPermissionData } from "@acutech_WEP_GLOBAL/SYM/sym_user_permissionsWEB/Isym_user_permissionsWEB";
import { IABDMPushDataEP } from "@acutech_modules/SYM/sym_abdm_data_transfer/Isym_abdm_data_transfer";
import { ABDMPushDataEP } from "@acutech_WEP/Task/HIU/sym_abdm_data_upload_headerWEB/sym_abdm_data_upload_headerWEB";
import { IGetProfileValuesEP } from "@acutech_WEP_GLOBAL/SYM/sym_profilesWEB/Isym_profilesWEB";
import { GetProfileValuesEP } from "@acutech_WEP_GLOBAL/SYM/sym_profilesWEB/sym_profilesWEB";
import { ICasulityTemp } from "@acutech_WEP_GLOBAL/EMR/emr_casualty_patient_detailWEB/Iemr_casualty_patient_detailWEB";
import { IPatientTemplateRes1 } from "@acutech_modules/FDS/fds_templates/fds_patient_admitted_details_segment1";
import { useRouter } from "next/navigation";
import ATAlert, { IATAlertStatusItem } from "@acutech_lib/ATAlert";
import { format } from "date-fns";
import { GlobalDateTimeFormat } from "@acutech_utils/appConstants";


const PROFILE_VALUE_KEYS = [
  "ABDM_DATA_LINK"
];

const Type = [
  { code: "IPD", value: "IPD" },
  { code: "CASUALTY", value: "CASUALTY" },
];

const Hcs_patient_discharge_popup_sgm = dynamic(
  () => import("./hcs_patient_discharge_popup_sgm"),
  { ssr: false },
);
interface IProps {
  layout?: string | null;
  billing_header_id?: number;
  patient_encounter_id?: number;
  type?: string;
  userPermission: IPermissionData | undefined;
}
export type IData = {
  isValidated?: boolean;
  data?: JSON;
};
export type IDischrageCheckpontRef = {
  getData(): IData;
  clearAll(): boolean;
};
export interface IPatientDischage {
  ddl_type?: string;
  atc_search_result?: IRegistrationSearchReasult;
  billing_header_id?: number | null;
  patient_encounter_id?: number | null;
  patient_id: number | null;
  type?: string;
  casualty_patient_detail_id?: number | null;
}
const initValues: IPatientDischage = {
  ddl_type: "IPD",
  atc_search_result: { search_flag: "admission", patient_details: null },
  billing_header_id: null,
  patient_encounter_id: null,
  patient_id: null,
  type: "",
  casualty_patient_detail_id: null,
};
type RemoveServiceState = {
  isPopper: boolean;
  removeIndex: number | null;
};
const Hcs_patient_discharge_section = ({
  layout,
  type,
  billing_header_id,
  patient_encounter_id,
  userPermission,
}: IProps) => {
  const DischrageCheckpontRef = React.useRef<IDischrageCheckpontRef>(null);
  const { SessionUser, isAuthLoading } = useCheckAuthentication();
  const [open, setOpen] = React.useState<boolean>(false);
  const [removeService, setRemoveService] = React.useState<RemoveServiceState>({
    isPopper: false,
    removeIndex: null,
  });
  const formMethods = useForm<IPatientDischage>({
    defaultValues: initValues,
  });
  // console.log("layout", layout);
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
  const TypeWatch = watch("ddl_type");
  const WatchPatient = watch("atc_search_result");
  const patient_detail = WatchPatient?.patient_details;
  const BillingHeaderId = watch("billing_header_id");
  const PatientEncounterId = watch("patient_encounter_id");
  const PatientId = watch("patient_id");
  const CasualtyId = watch("casualty_patient_detail_id");
  const [TemDeatils, setTemDeatils] = React.useState<IPatientTemplateRes1 | null>(null);
  // console.log("patient_detail", patient_detail);
  const router = useRouter();
  const [sectionProperty, setSectionProperties] = React.useState({
    isNewLoading: false,
    isSavingLoading: false,
    sectionKey: uuidv4(),
  });


  const [segmentProperties, setSegmentProperty] = React.useState({
    isLinking: false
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
      setValue("atc_search_result", {
        search_flag: "admission",
        patient_details: null,
      });
    } else {
      setValue("atc_search_result", {
        search_flag: "all",
        patient_details: null,
      });
    }
  }, [TypeWatch]);
  React.useEffect(() => {
    if (patient_detail !== null) {
      setValue("billing_header_id", patient_detail?.billing_header_id ?? null);
      setValue(
        "patient_encounter_id",
        patient_detail?.patient_encounter_id ?? null,
      );
      setValue("patient_id", Number(patient_detail?.patient_id));
      setValue(
        "casualty_patient_detail_id",
        patient_detail?.casualty_patient_detail_id
          ? patient_detail?.casualty_patient_detail_id
          : null,
      );
    } else {
      setValue("billing_header_id", null);
      setValue("patient_encounter_id", null);
      setValue("patient_id", null);
      setValue("casualty_patient_detail_id", null);
    }
  }, [patient_detail]);
  const handleTempDetail = React.useCallback(async (patientDetail: IPatientTemplateRes1 | null) => {
    await setTemDeatils(patientDetail)
  }, [TemDeatils]);
  React.useEffect(() => {


    if (patient_encounter_id && patient_encounter_id > 0) {
      const vPatient =
      {
        "patient_id": TemDeatils?.patient_id ?? 0,
        "registation_no": "",
        "patient_name": "",
        "gender": "",
        "age": "",
        "avtar": "",
        "patient_encounter_id": patient_encounter_id || TemDeatils?.patient_encounter_id || 0,
        "admission_number": TemDeatils?.admission_number ?? "",
        "patient_bed_id": 0,
        "billing_header_id": TemDeatils?.billing_header_id ?? 0
      }


      setValue("atc_search_result", {
        search_flag: "admission",
        patient_details: vPatient as any,
      });
      setValue("billing_header_id", TemDeatils?.billing_header_id ?? null);
      setValue(
        "patient_encounter_id",
        patient_encounter_id || TemDeatils?.patient_encounter_id || null,
      );
      setValue("patient_id", Number(TemDeatils?.patient_id));
    }
  }, [patient_encounter_id, TemDeatils]);
  const getPermission = React.useMemo(() => {
    return {
      add_allowed: userPermission?.add_allowed ?? false,
      update_allowed: userPermission?.update_allowed ?? false,
      delete_allowed: userPermission?.delete_allowed ?? false,
      print_allowed_allowed: userPermission?.print_allowed ?? false,
    };
  }, [userPermission]);
  React.useEffect(() => {
    if (
      type !== "" &&
      billing_header_id &&
      billing_header_id > 0 &&
      patient_encounter_id &&
      patient_encounter_id > 0
    ) {
      setValue("ddl_type", type);
      setValue("billing_header_id", billing_header_id);
      setValue("patient_encounter_id", patient_encounter_id);
    } else {
      setValue("ddl_type", "IPD");
      setValue("billing_header_id", 0);
      setValue("patient_encounter_id", 0);
    }
  }, [billing_header_id, type, patient_encounter_id]);

  const onHandlePopupOpenClose = React.useCallback((isOpen: boolean) => {
    React.startTransition(() => {
      setOpen(isOpen);
    });
  }, []);
  const handleOnSubheaderButtonClick = async (
    flag: string,
    value: string,
  ): Promise<void> => {
    if (flag === "NEW") {
      setSectionProperties((prevState) => ({
        ...prevState,
        isNewLoading: true,
      }));
      setTemDeatils(null)
      reset(initValues);
      await DischrageCheckpontRef.current?.clearAll();

      window.history.replaceState(null, "", window.location.pathname);
      setSectionProperties((prevState) => ({
        ...prevState,
        sectionKey: uuidv4(),
        isNewLoading: false,
      }));
    }
  };
  React.useEffect(() => {
    if (
      patient_detail !== null &&
      patient_detail?.patient_encounter_id &&
      patient_detail?.billing_header_id
    ) {
      router.push(
        `/HCS/hcs_patient_discharge?patient_encounter_id=${patient_detail?.patient_encounter_id}&type=${"IPD"}`,
      );
    }
    if (!patient_detail) {
      setSectionProperties((prev) => ({
        ...prev,
        isNewLoading: true,
        sectionKey: uuidv4(),
      }));
      setTemDeatils(null)
      reset(initValues);
      DischrageCheckpontRef.current?.clearAll();

      window.history.replaceState(null, "", window.location.pathname);
      setSectionProperties((prevState) => ({
        ...prevState,
        sectionKey: uuidv4(),
        isNewLoading: false,
      }));
    }
  }, [patient_detail]);
  const {
    isLoading: isUserpremissionLoading,
    error: Userpremissionerror,
    data: UserPremissionDetails,
    isFetching: isUserPremissionFetching,
    isError: isUserPremissionError,
    refetch: Userpremissionref,
  } = useQuery({
    queryKey: ["UserPremissionDetailkey"],
    // enabled: Number(patientId) > 0,
    refetchOnWindowFocus: false,
    queryFn: async () => {
      return await GetUserPermissionEP(
        "HCS/hcs_patient_discharge",
        true,
        5,
        1,
        "",
      );
    },
  });

  const {
    data: getDischargeDetails,
    refetch: refetchDischarge,
    isFetching: DischargeFetching,
    isLoading: DischargeLoading,
  } = useQuery({
    queryKey: ["getDischargeDetailsKey", PatientEncounterId],
    enabled: Number(PatientEncounterId) > 0,
    queryFn: async () => {
      const vData = await GetPatientDischargeDetailEP(
        Number(PatientEncounterId),
        true,
        5,
        1,
        "",
      );
      return vData?.data && vData?.data[0];
    },
  });

  const {
    data: getBillDetails,
    refetch: refetchBill,
    isFetching: receiptFetching,
    isLoading: receiptLoading,
  } = useQuery({
    queryKey: [
      "getBillDetailsKey",
      BillingHeaderId,
      Number(PatientEncounterId),
    ],
    enabled: Number(BillingHeaderId) > 0 || Number(PatientEncounterId) > 0,
    queryFn: async () => {
      const vData = await GetBillAmountDetailEP(
        Number(PatientEncounterId) ? Number(PatientEncounterId) : 0,
        Number(BillingHeaderId) ? Number(BillingHeaderId) : 0,
        0,
        "",
        "",
        true,
        5,
        1,
      );
      return vData?.data && vData?.data[0];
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
    queryKey: ["patientDischarge"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      let res = await GetUserFormRuleEP("hcs_patient_discharge");

      if (res) {
        return res.data[0];
      } else {
        return {};
      }
    },
  });

  const {
    tabPatientDeatilsAllowed,
    tabcheckpointViewAllowed,
    tabbillViewAllowed,
    DischargeAddAllow,
  } = React.useMemo(() => {
    const segmentList = UserPremissionDetails?.data?.segment_list || [];

    const getViewAllowed = (code: string) =>
      segmentList.find(
        (segment: { segment_code: string }) => segment.segment_code === code,
      )?.segment_view_allowed ?? false;
    const getAddAllowed = (code: string) =>
      segmentList.find(
        (segment: { segment_code: string }) => segment.segment_code === code,
      )?.segment_add_allowed ?? false;

    return {
      tabPatientDeatilsAllowed: getViewAllowed(
        "tab_patient_discharge_ipd_tamplate",
      ),
      tabcheckpointViewAllowed: getViewAllowed(
        "tab_patient_discharge_checkpoint",
      ),
      tabbillViewAllowed: getViewAllowed("tab_patient_discharge_bill_details"),
      DischargeAddAllow: getAddAllowed("tab_patient_discharge_checkpoint"),
    };
  }, [UserPremissionDetails]);

  if (isFormError) {
    throw new CustomPageLoadError(
      "SERVER_ERROR",
      "E0001",
      "patientDischarge",
      "Hcs_patient_discharge_section",
      null,
      "System error message",
      "Custom",
      "Oh no! Something went wrong.",
    );
  }
  const segmentColValues:
    | IPatientDischargeTabs
    | undefined = React.useMemo(() => {
      const segmentValues: IPatientDischargeTabs = {};

      if (!isFormError && formData) {
        for (const [key, value] of Object.entries(formData)) {
          if (Array.isArray(value)) {
            for (const f_tabs of value) {
              segmentValues[
                (f_tabs.tab_internal_control_id as unknown) as "tab_patient_discharge_action_container"
              ] = f_tabs;

              for (const c_tabs of Object.entries(f_tabs)) {
                var ccl = new Map();
                if (Array.isArray(c_tabs[1])) {
                  for (const f_ccl of c_tabs[1]) {
                    ccl.set(f_ccl.column_internal_control_id, f_ccl);
                  }
                  if (segmentValues) {
                    segmentValues[
                      (f_tabs?.tab_internal_control_id as unknown) as "tab_patient_discharge_action_container"
                    ]!.columns = Object.fromEntries(ccl);
                  }
                }
              }
            }
          }
        }

        return {
          ...(segmentValues as IPatientDischargeTabs),
          column_form_rule_id: formData?.column_form_rule_id as Number,
          form_name: formData?.form_name as string,
          display_name: formData?.display_name as string,
        } as IPatientDischargeTabs;
      }
    }, [formData]);
  const Action_Columns =
    segmentColValues?.tab_patient_discharge_action_container?.columns;
  const getTransTypeList = React.useMemo(() => {
    const fValue = Action_Columns?.ddl_type?.column_filter_values;
    const filterOption: [{ value: string; code: string }] =
      fValue && fValue !== "" ? JSON.parse(fValue) : undefined;
    return filterOption;
  }, [Action_Columns?.ddl_type?.column_filter_values]);
  const mDischargeDetails = React.useMemo(() => {
    if (!getDischargeDetails) return null;
    const vValue = {
      dt_release_date: new Date(getDischargeDetails?.release_date) ?? null,
      dt_release_time: new Date(getDischargeDetails?.out_time) ?? null,
      ddl_discharge_reason: getDischargeDetails?.discharge_reason ?? null,
      txt_internal_remark: getDischargeDetails?.discharge_internal_remark ?? "",
      status: getDischargeDetails?.status ?? "Released",
      patient_encounter_id: getDischargeDetails?.patient_encounter_id ?? null,
      txt_remark: getDischargeDetails?.discharge_remarks ?? "",
    };

    return getDischargeDetails.status === "Released" ? vValue : null;
  }, [getDischargeDetails]);
  const handleonpoperClose = () => {
    setRemoveService((prev) => ({ ...prev, isPopper: false, removeIndex: 0 }));
  };
  const onHandleSaveButton = async (flagFor?: string) => {
    const jsonobj = {
      flag: "",
      billing_header_id: patient_detail?.billing_header_id ?? null,
      patient_encounter_id: patient_detail?.patient_encounter_id ?? null,
      admission_number: patient_detail?.admission_number ?? "",
      release_date: "",
      release_time: "",
      release_reason: "",
      internal_remarks: "",
      remarks: "",
      discharge_approved_by: null,
      web_page_url: "",
      status: true,
      user_id: SessionUser?.user_id ?? 0,
      session_id: "",
      language_id: 0,
      location_id: 0,
      installation_id: 1,
      org_id: 5,
      json_filter: flagFor ? JSON.stringify({ flag_for: flagFor }) : "",
    };
    // console.log("jsonOBject", jsonObj)
    try {
      setSectionProperties((prev) => ({ ...prev, isSavingLoading: true }));
      const res = await InsertUpdatePatientDischargeEP(jsonobj);
      toast[res.action as "success"](res?.title);
      setSectionProperties((prev) => ({ ...prev, isSavingLoading: false }));
      if (res.action === "success") {
        await refetchDischarge();
        await DischrageCheckpontRef.current?.getData();
        if (flagFor === "ABHA_LINK") {
          handleonpoperClose();
        }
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

  const onhandleLinkAbdm = async () => {

    setRemoveService({ ...removeService, isPopper: false, removeIndex: 0 });

    const admissionNum = patient_detail?.admission_number ?? "";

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
  const alertStatuses = React.useMemo<IATAlertStatusItem[]>(() => {
    const statuses: IATAlertStatusItem[] = [];
    if (TemDeatils?.discharge_date) {
      statuses.push({
        status: "Released",
        tooltip: (
          <Stack sx={{ gap: 0.5, p: 0.5 }}>
            <Typography level="body-xs" sx={{ fontWeight: "bold" }}>
              Patient Discharged
            </Typography>

            {TemDeatils?.discharge_date && (
              <Typography level="body-xs">
                <b>Discharge Date :</b>{" "}
                {format(new Date(TemDeatils.discharge_date), GlobalDateTimeFormat())}
              </Typography>
            )}

            {TemDeatils?.discharge_number && (
              <Typography level="body-xs">
                <b>Discharge Number :</b> {TemDeatils.discharge_number}
              </Typography>
            )}

            {TemDeatils?.discharge_reason && (
              <Typography level="body-xs">
                <b>Discharge Reason :</b> {TemDeatils.discharge_reason}
              </Typography>
            )}

            {TemDeatils?.discharge_by && (
              <Typography level="body-xs">
                <b>Discharged By :</b> {TemDeatils.discharge_by}
              </Typography>
            )}

            {TemDeatils?.discharge_remarks && (
              <Typography level="body-xs">
                <b>Remarks :</b> {TemDeatils?.discharge_remarks}
              </Typography>
            )}

            {TemDeatils?.discharge_internal_remark && (
              <Typography level="body-xs">
                <b>Internal Remark :</b> {TemDeatils?.discharge_internal_remark}
              </Typography>
            )}
          </Stack>
        ),
      });
    }

    if (TemDeatils?.bill_status === "Final") {
      statuses.push({
        status: "Final",
        tooltip: (
          <Stack sx={{ gap: 0.5, p: 0.5 }}>
            <Typography level="body-xs" sx={{ fontWeight: "bold" }}>
              Bill Finalised
            </Typography>

            {TemDeatils?.finalised_by && (
              <Typography level="body-xs">
                <b>Finalised By :</b> {TemDeatils.finalised_by}
              </Typography>
            )}

            {TemDeatils?.bill_finalised_date && (
              <Typography level="body-xs">
                <b>Finalised Date :</b>{" "}
                {format(new Date(TemDeatils.bill_finalised_date), GlobalDateTimeFormat())}
              </Typography>
            )}

            {TemDeatils?.bill_finalized_remarks && (
              <Typography level="body-xs">
                <b>Remarks :</b> {TemDeatils.bill_finalized_remarks}
              </Typography>
            )}
          </Stack>
        ),
      });
    }

    if (TemDeatils?.bill_status === "Freeze") {
      statuses.push({
        status: "Freeze",
        tooltip: (
          <Stack sx={{ gap: 0.5, p: 0.5 }}>
            <Typography level="body-xs" sx={{ fontWeight: "bold" }}>
              Bill Frozzen
            </Typography>

            {TemDeatils?.finalised_by && (
              <Typography level="body-xs">
                <b>Finalised By :</b> {TemDeatils.finalised_by}
              </Typography>
            )}

            {TemDeatils?.bill_finalised_date && (
              <Typography level="body-xs">
                <b>Finalised Date :</b>{" "}
                {format(new Date(TemDeatils.bill_finalised_date), GlobalDateTimeFormat())}
              </Typography>
            )}

            {TemDeatils?.bill_finalized_remarks && (
              <Typography level="body-xs">
                <b>Remarks :</b> {TemDeatils.bill_finalized_remarks}
              </Typography>
            )}
          </Stack>
        ),
      });
    }

    if (TemDeatils?.bill_status === "Cancel") {
      statuses.push({ status: TemDeatils.bill_status });
    }

    if (TemDeatils?.bill_status === "CANCELLED" || TemDeatils?.bill_status === "REJECTED" || TemDeatils?.bill_status === "BILLED") {
      statuses.push({ status: TemDeatils.bill_status });
    }

    return statuses;
  }, [TemDeatils]);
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
        <Stack sx={{ flexDirection: "row", gap: "12px" }}>
          <ErrorBoundary fallback={<div>Something went wrong...!</div>}>
            <Stack sx={{ flexDirection: "column", gap: "12px" }}>
              {layout !== "IFRAME" && (
                <ActionContainer
                  renderFilters={undefined}
                  renderMain={undefined}
                >
                  <Stack about="actionstack" sx={headerStackFluid1CSS}>
                    <Grid container sx={{ ...containerSpacing2CSS }} md={7} >

                      {Action_Columns?.ddl_type?.column_visibility && (
                        <Grid xs={4} sm={4} md={2}>
                          <SelectRF
                            name="ddl_type"
                            label={
                              Action_Columns?.ddl_type?.column_display_name_1 ||
                              "Type"
                            }
                          >
                            <Option value={""}>--Select--</Option>
                            {getTransTypeList?.map((option) => (
                              <Option key={option.code} value={option.code}>
                                {option.value}
                              </Option>
                            ))}
                          </SelectRF>
                        </Grid>
                      )}
                      {TypeWatch === "IPD" && (
                        <Grid sm={8} xs={12} md={6}>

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

                        </Grid>
                      )}
                      {Action_Columns?.txt_casualty_no?.column_visibility &&
                        TypeWatch === "CASUALTY" && (
                          <Grid sm={8} xs={12} md={8}>
                            <Box about="fluidbox">
                              <Stack
                                sx={{
                                  width: {
                                    xs: "auto",
                                    md: "340px !important",
                                  },
                                  // width: "290px !important",
                                }}
                              >
                                <PatientSearchRF
                                  apiFn={() => {
                                    return `${ApiBaseAddress}${vGlobalAPIPath}/v1/FDS/fds_patients/GetPatientQuickSearch?org_id=5&installation_id=1&top=10&flag=SUGGEST&reference_number=FOR_CASUALTY`;
                                  }}
                                  name="atc_search_result"
                                  label={
                                    Action_Columns?.txt_casualty_no
                                      ?.column_display_name_1
                                  }
                                  showmsg={"CASUALTY Number"}
                                  // label=""
                                  Flag="FOR_CASUALTY"
                                // disabled={Number(paymentId) ? true : false}
                                />
                              </Stack>
                            </Box>
                          </Grid>
                        )}
                    </Grid>
                    <ButtonContainer
                      P_ButtonSet={{
                        isSaveVisible: getPermission?.add_allowed ?? false,
                        isNewVisible: true,
                        isNewLoading: sectionProperty.isNewLoading,
                      }}
                      handleOnSubheaderButtonClick={
                        handleOnSubheaderButtonClick
                      }
                    >
                      {(getProfileValue.isShowAbhaLinkButon === true &&
                        mDischargeDetails?.status === "Released") && (
                          <Tooltip arrow title={"Link with ABHA"}>
                            <Button
                              ref={refs?.setReference}
                              // {...getReferenceProps()}
                              onClick={() =>
                                setRemoveService({
                                  ...removeService,
                                  isPopper: true,
                                })
                              }
                              size="sm"
                              startDecorator={
                                <InsertLinkIcon sx={{ ...iconSize_15px }} />
                              }
                              loading={segmentProperties.isLinking}
                            >
                              {"ABHA"}
                            </Button>
                          </Tooltip>
                        )}
                      {removeService.isPopper && (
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
                              variant="soft"
                              color="primary"
                              // invertedColors
                              sx={{
                                zIndex: 1,
                                display: "flex",
                                justifyContent: "center",
                              }}
                            >
                              <CardContent orientation="vertical">
                                <Typography level="body-sm">
                                  {
                                    "Are you sure? Once you link it, you cannot undo it."
                                  }
                                </Typography>
                              </CardContent>
                              <CardActions
                                sx={{
                                  display: "flex",
                                  justifyContent: "space-between",
                                  alignItems: "center",
                                }}
                              >
                                <Button
                                  color="danger"
                                  variant="soft"
                                  startDecorator={
                                    <CloseIcon sx={iconSize_15px} />
                                  }
                                  size="sm"
                                  onClick={handleonpoperClose}
                                >
                                  No
                                </Button>

                                <Button
                                  loading={sectionProperty?.isSavingLoading}
                                  startDecorator={
                                    <DoneIcon sx={iconSize_15px} />
                                  }
                                  size="sm"
                                  onClick={() => { onhandleLinkAbdm(); }}
                                >
                                  Yes
                                </Button>
                              </CardActions>
                            </Card>
                          </div>
                        </FloatingFocusManager>
                      )}
                    </ButtonContainer>
                  </Stack>
                </ActionContainer>
              )}
              <Grid
                key={sectionProperty.sectionKey}
                container
                sx={{ ...containerSpacing1CSS }}
              >
                {alertStatuses.length > 0 && (
                  <Grid xs={12}>
                    <ATAlert status={alertStatuses} />
                  </Grid>
                )}
                {segmentColValues?.tab_patient_discharge_ipd_tamplate
                  ?.tab_visibility &&
                  tabPatientDeatilsAllowed && (
                    <Grid sm={12} xs={12} md={12}>
                      <Hcs_patient_discharge_ipd_tamplate_segment
                        tab_patient_tamplate={
                          segmentColValues?.tab_patient_discharge_ipd_tamplate
                        }
                        patient_detail={patient_detail}
                        PatientId={PatientId}
                        BillingHeaderId={BillingHeaderId}
                        PatientEncounterId={PatientEncounterId}
                        TypeWatch={TypeWatch}
                        CasualtyId={CasualtyId}
                        handleTempDetail={handleTempDetail}
                      ></Hcs_patient_discharge_ipd_tamplate_segment>
                    </Grid>
                  )}
                {segmentColValues?.tab_patient_discharge_checkpoint
                  ?.tab_visibility &&
                  tabcheckpointViewAllowed && (
                    <Grid sm={6} xs={12} md={6}>
                      <Hcs_patient_discharge_checkpoint_segment
                        ref={DischrageCheckpontRef}
                        patient_detail={patient_detail}
                        hcs_patient_discharge_advance_mode={false}
                        tab_patient_discharge_checkpoint={
                          segmentColValues?.tab_patient_discharge_checkpoint
                        }
                        mDischargeDetails={mDischargeDetails}
                        DischargeAddAllow={DischargeAddAllow}
                        refetchDischarge={refetchDischarge}
                      ></Hcs_patient_discharge_checkpoint_segment>
                    </Grid>
                  )}
                {segmentColValues?.tab_patient_discharge_bill_details
                  ?.tab_visibility &&
                  tabbillViewAllowed && (
                    <Grid sm={6} xs={12} md={6}>
                      <Hcs_patient_discharge_bill_details_segment
                        tab_patient_discharge_bill_details={
                          segmentColValues?.tab_patient_discharge_bill_details
                        }
                        getBillDetails={getBillDetails}
                      ></Hcs_patient_discharge_bill_details_segment>
                    </Grid>
                  )}
                {/* <Grid sm={4} xs={12} md={4}>
                                    <Hcs_patient_discharge_pharmacy_bill_details_seg
                                        tab_patient_discharge_bill_details={segmentColValues?.tab_patient_discharge_bill_details}
                                        getBillDetails={getBillDetails}
                                    ></Hcs_patient_discharge_pharmacy_bill_details_seg>
                                </Grid> */}
              </Grid>
              {open && (
                <Hcs_patient_discharge_popup_sgm
                  open={open}
                  type={TypeWatch ?? ""}
                  onHandlePopupOpenClose={onHandlePopupOpenClose}
                  patient_encounter_id={Number(PatientEncounterId)}
                  billing_header_id={Number(BillingHeaderId)}
                  billing_category_id={0}
                />
              )}
            </Stack>
          </ErrorBoundary>
        </Stack>
      )}
    </FormProvider>
  );
};

export default React.memo(Hcs_patient_discharge_section);
Hcs_patient_discharge_section.displayName = "Hcs_patient_discharge_section";
