"use client";
import * as React from "react";
import {
  containerSpacing1CSS,
  containerSpacing2CSS,
  headerStackFluid1CSS,
} from "@acutech_appearance/customStyle";
import {
  Button,
  Card,
  CardActions,
  CardContent,
  Grid, Stack,
  Tooltip,
  Typography
} from "@mui/joy";
import Fds_patient_admitted_details_segment1, {
  IPatientTemplateRes1,
} from "@acutech_modules/FDS/fds_templates/fds_patient_admitted_details_segment1";
import ActionContainer from "@acutech_CONTAINTER/ActionContainer";
import ButtonContainer, {
  buttonCodes,
} from "@acutech_CONTAINTER/ButtonContainer";
import { useQuery } from "@tanstack/react-query";
import { v4 as uuidv4 } from "uuid";
import { IPatientRegDetailsTem1 } from "@acutech_modules/FDS/fds_templates/Ifds_patient_registration_details_segment";
import LayoutSet2 from "../../../../_Layouts/LayoutSet2";
import { SVG_Female_Icon, SVG_Male_Icon } from "../../../_Svgs/CustomSvg";
import Image from "next/image";
import { FormProvider, useForm, useWatch } from "react-hook-form";
import ToggleButtonGroupRF from "@acutech_lib/ToggleButtonGroupRF";
import Emr_patient_physical_activity_segment from "./emr_patient_physical_activity_segment";
import Emr_patient_general_assessment_segment from "./emr_patient_general_assessment_segment";
import Emr_patient_lifestyle_segment from "./emr_patient_lifestyle_segment";
import Emr_patient_women_health_segment from "./emr_patient_women_health_segment";
import { toast } from "react-toastify";
import {
  GetPatientWellnessDetailsEP,
  InsertUpdatePatientWellnessEP,
} from "@acutech_WEP_FORMS/EMR/emr_patient_physical_activityWEB/emr_patient_physical_activity";
import { GetPatientWellnessDetailEP } from "@acutech_WEP/Report/EMR/emr_patient_wellnessWEB/emr_patient_wellness";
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
import { IPermissionData } from "@acutech_WEP_GLOBAL/SYM/sym_user_permissionsWEB/Isym_user_permissionsWEB";
import { IABDMPushDataEP } from "@acutech_modules/SYM/sym_abdm_data_transfer/Isym_abdm_data_transfer";
import { ABDMPushDataEP } from "@acutech_WEP/Task/HIU/sym_abdm_data_upload_headerWEB/sym_abdm_data_upload_headerWEB";
import { GetProfileValuesEP } from "@acutech_WEP_GLOBAL/SYM/sym_profilesWEB/sym_profilesWEB";
import { IGetProfileValuesEP } from "@acutech_WEP_GLOBAL/SYM/sym_profilesWEB/Isym_profilesWEB";
import PatientSearchRF, { IRegistrationSearchReasult } from "@acutech_lib/PatientSearchRF";
import { ApiBaseAddress } from "../../../../../_app_config/acutech_system_config";
import { vGlobalAPIPath } from "@acutech_WEP/Base/baseEndPoints";
import { useRouter } from "next/navigation";
import Fds_patient_booking_deatils_segment from "@acutech_modules/FDS/fds_templates/fds_patient_booking_deatils_segment";
import { IGetBokingDetails } from "@acutech_WEP_GLOBAL/FDS/fds_patient_detailsWEB/Ifds_patient_detailsWEB";

const PROFILE_VALUE_KEYS = [
  "ABDM_DATA_LINK"
];
interface IProps {
  bill_type?: string;
  ref_number?: string;
  userPermission: IPermissionData | undefined;
  patient_encounter_id?: number,
  booking_id?: number,
}
interface IDefault {
  tgl_btn_bill_type: string;
  atc_search_result?: IRegistrationSearchReasult;
}
const defaultValue: IDefault = {
  tgl_btn_bill_type: "OPD",
  atc_search_result: {
    search_flag: "BOOKING_NUMBER",
    patient_details: null,
  },
};

export type IData = {
  isValidated?: boolean;
  param?: JSON;
};
export type IALLRef = {
  getData(): IData;
  clearAll(): boolean;
};
type RemoveServiceState = {
  isPopper: boolean;
  removeIndex: number | null;
};

const billtype = [
  { value: "OPD", label: "OPD" },
  { value: "IPD", label: "IPD" },
];
const Emr_patient_wellness_record_section = ({
  ref,
  bill_type,
  patient_encounter_id,
  booking_id,
  ref_number,
  userPermission,
}: IProps & {
  ref?: React.RefObject<unknown>;
}) => {
  const prevEncounterIdRef = React.useRef<number | null | undefined>(null);
  const [removeService, setRemoveService] = React.useState<RemoveServiceState>({
    isPopper: false,
    removeIndex: null,
  });
  const [segmentProperties, setSegmentProperties] = React.useState({
    isFilterButtonLoading: false,
    refresToken: "",
    isSavingLoading: false,
    isNewLoading: false,
    isprintLoading: false,
    isconfirm: false,
  });
  const [searchParams, setSearchParams] = React.useState<{
    billType: string;
    admissionNo: string;
    bookingNo: string;
    patient_encounter_id: number | null;
    booking_id?: number | null;
  }>({
    billType: "",
    admissionNo: "",
    bookingNo: "",
    patient_encounter_id: null,
    booking_id: null
  });
  const router = useRouter();
  const [isEditable, setIsEditable] = React.useState<boolean>();
  const [patientDetails, setPatientDetails] = React.useState<
    IPatientTemplateRes1 | IPatientRegDetailsTem1 | null
  >();
  const PhysicalActivityRef = React.useRef<IALLRef>(null);
  const GenralssessmentRef = React.useRef<IALLRef>(null);
  const LifestyleRef = React.useRef<IALLRef>(null);
  const WomenHealthRef = React.useRef<IALLRef>(null);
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

  const billTypeWatch = useWatch({
    control: control,
    name: 'tgl_btn_bill_type'
  })

  const WatchPatient = watch("atc_search_result");

  const getPatientDetails = React.useMemo(() => {
    if (
      WatchPatient?.search_flag === "admission" ||
      WatchPatient?.search_flag === "BOOKING_NUMBER"
    ) {
      return WatchPatient?.patient_details;
    }
  }, [WatchPatient]);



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
  React.useEffect(() => {
    if (ref_number && ref_number != "" && bill_type && bill_type !== "") {

      // setTimeout(() => {
      reset({
        tgl_btn_bill_type: bill_type,
        atc_search_result: {
          search_flag:
            bill_type === "IPD"
              ? "admission"
              : "BOOKING_NUMBER",

          patient_details: {
            admission_number:
              bill_type === "IPD"
                ? ref_number
                : undefined,

            booking_number:
              bill_type === "OPD"
                ? ref_number
                : undefined,
          },
        },
      });
      // }, 90)
    }
    if (!ref_number && bill_type && bill_type !== "" && patientDetails) {
      const admission_no = patientDetails?.admission_number || ref_number;
      const booking_no = patientDetails?.booking_number || ref_number;
      // setTimeout(() => {
      reset({
        tgl_btn_bill_type: bill_type,
        atc_search_result: {
          search_flag:
            bill_type === "IPD"
              ? "admission"
              : "BOOKING_NUMBER",

          patient_details: {
            admission_number:
              bill_type === "IPD"
                ? admission_no
                : undefined,

            booking_number:
              bill_type === "OPD"
                ? booking_no
                : undefined,
          },
        },
      });
      // }, 90)
    }
  }, [ref_number, bill_type, patientDetails]);

  React.useEffect(() => {
    if (getPatientDetails) {
      onHandleFilterBn();
    }
  }, [getPatientDetails]);

  // console.log("WatchAdmi", bookingnowatch, admission_number)


  const onHandleFilterBn = async () => {
    const { tgl_btn_bill_type } = getValues();

    const admissionNo = getPatientDetails?.admission_number?.trim() || "";

    const bookingNo = getPatientDetails?.booking_number?.trim() || "";
    const patientEncounterId = getPatientDetails?.patient_encounter_id || null;
    const booking_id = getPatientDetails?.booking_id
    // if (!admissionNo && billTypeWatch === "IPD") {
    //   toast.error("Admission No cannot be blank");
    //   return;
    // }
    // if (!bookingNo && billTypeWatch === "OPD") {
    //   toast.error("Booking No cannot be blank");
    //   return;
    // }

    setSearchParams({
      billType: tgl_btn_bill_type || bill_type || "",
      admissionNo: admissionNo || ref_number as string,
      bookingNo: bookingNo || ref_number as string,
      patient_encounter_id: patientEncounterId || null,
      booking_id: Number(booking_id) || null
    });
    // setIsEditable(false);
    setSegmentProperties((prev) => ({
      ...prev,
      isFilterButtonLoading: true,
    }));
  };

  const handleGetpatientDetail = React.useCallback(
    (pData: any) => {
      setPatientDetails(pData);
    },
    [],
  );

  //   const {
  //     isLoading: isUserpremissionLoading,
  //     error: Userpremissionerror,
  //     data: UserPremissionDetails,
  //     isFetching: isUserPremissionFetching,
  //     isError: isUserPremissionError,
  //     refetch: Userpremissionref,
  //   } = useQuery({
  //     queryKey: ["UserPremissionDetailkey"],
  //     refetchOnWindowFocus: false,
  //     queryFn: async () => {
  //       return await GetUserPermissionEP(
  //         "EMR/emr_patient_wellness",
  //         true,
  //         5,
  //         1,
  //         "",
  //       );
  //     },
  //   });

  const {
    isLoading: isprofileValueLoading,
    error: profileValueerror,
    data: profileValueData,
    isFetching: isprofileValueFetching,
    isError: isprofileValueError,
    refetch: profileValueref,
  } = useQuery<IGetProfileValuesEP[]>({
    queryKey: ["wellness"],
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

  const {
    data: getphysicalDetails,
    refetch: refetchPhysical,
    isFetching: PhysicalFetching,
    isLoading: PhysicalLoading,
  } = useQuery({
    queryKey: ["getPhysicalDetailsKey", searchParams],
    enabled: false,
    queryFn: async () => {
      const vData = await GetPatientWellnessDetailsEP(
        "",
        searchParams?.billType,
        searchParams?.admissionNo,
        searchParams?.bookingNo,
        "",
        true,
        5,
        1,
        "",
      );

      return vData?.data && vData?.data[0];
    },
  });


  React.useEffect(() => {
    OnHandleNew()
  }, [billTypeWatch]);

  React.useEffect(() => {
    if (PhysicalLoading || PhysicalFetching || getphysicalDetails) {
      setSegmentProperties((prev) => ({
        ...prev,
        isFilterButtonLoading: false,
      }));
    }
    if (
      getphysicalDetails?.patient_physical_activity_id &&
      getphysicalDetails?.patient_physical_activity_id > 0
    ) {
      setIsEditable(false);
    }
  }, [PhysicalLoading, PhysicalFetching, getphysicalDetails]);
  React.useEffect(() => {
    if (searchParams.admissionNo || searchParams.bookingNo) {
      refetchPhysical();
    }
  }, [searchParams]);
  const handleOnSubheaderButtonClick = React.useCallback(
    async (
      flag: buttonCodes,
      value: string,
      anchor?: HTMLElement | null,
      isEditable?: boolean,
    ) => {
      if (flag === "SAVE" || flag === "UPDATE") {
        return await onHandleSaveButton();
      } else if (flag === "EDIT") {
        setIsEditable(isEditable ?? true);
      } else if (flag === "NEW") {
        await OnHandleNew();
        window.history.replaceState(null, "", window.location.pathname);
      } else if (flag === "PRINT") {
        await onHandlePrintClick();
      }
    },
    [billTypeWatch, getPatientDetails],
  );
  const OnHandleNew = async () => {
    reset({
      ...defaultValue,
      tgl_btn_bill_type: billTypeWatch,
      atc_search_result: {
        search_flag:
          billTypeWatch === "IPD"
            ? "admission"
            : "BOOKING_NUMBER",
        patient_details: null,
      },
    });

    setSegmentProperties((prevState) => ({
      ...prevState,
      isNewLoading: true,
    }));

    setIsEditable(true);
    setPatientDetails(null);
    await GenralssessmentRef.current?.clearAll();
    await LifestyleRef.current?.clearAll();
    await WomenHealthRef.current?.clearAll();
    await PhysicalActivityRef.current?.clearAll();

    setSearchParams({
      billType: "",
      admissionNo: "",
      bookingNo: "",
      patient_encounter_id: null
    });

    setSegmentProperties((prevState) => ({
      ...prevState,
      sectionKey: uuidv4(),
      isNewLoading: false,
      isFilterButtonLoading: false,
    }));
  };
  const handleonpoperClose = () => {
    setRemoveService((prev) => ({ ...prev, isPopper: false, removeIndex: 0 }));
  };
  const onHandleSaveButton = async (flagFor?: string) => {

    let isSuccess = false;

    const vValue = getValues();
    const Genralssessment = await GenralssessmentRef.current?.getData();
    const Lifestyle = await LifestyleRef.current?.getData();
    const WomenHealth = await WomenHealthRef.current?.getData();
    const PhysicalActivity = await PhysicalActivityRef.current?.getData();


    const admissionNumber =
      getPatientDetails?.admission_number?.trim() ||
      searchParams?.admissionNo ||
      null;

    const bookingNumber =
      getPatientDetails?.booking_number?.trim() ||
      searchParams?.bookingNo ||
      null;


    if (flagFor === "ABHA_LINK") {
      isSuccess = await handleOnAbhaLink(admissionNumber ?? "", bookingNumber ?? "");
      return;
    }

    const billtype = vValue?.tgl_btn_bill_type || billTypeWatch || "";
    const jsonObj = {
      json_physical_activity: PhysicalActivity?.param
        ? JSON.stringify([PhysicalActivity?.param])
        : null,
      json_general_assessment: Genralssessment?.param
        ? JSON.stringify([Genralssessment?.param])
        : null,
      json_patient_lifestyle: Lifestyle?.param
        ? JSON.stringify([Lifestyle?.param])
        : null,
      json_patient_women_health: WomenHealth?.param
        ? JSON.stringify([WomenHealth?.param])
        : null,
      bill_type: billtype,
      admission_number: admissionNumber,
      booking_number: bookingNumber,
      token_number: null,
      web_page_url: "",
      validate_user_id: 0,
      status: true,
      user_id: 0,
      session_id: "",
      language_id: 0,
      location_id: 0,
      installation_id: 1,
      org_id: 5,
      json_filter: flagFor ? JSON.stringify({ flag_for: flagFor }) : null,
    };
    // console.log("jsonOBject", jsonObj)
    try {
      setSegmentProperties((prev) => ({ ...prev, isSavingLoading: true }));
      const res = await InsertUpdatePatientWellnessEP(jsonObj);
      toast[res.action as "success"](res?.title);
      setSegmentProperties((prev) => ({ ...prev, isSavingLoading: false }));
      if (res.action === "success") {

        await refetchPhysical();
        await GenralssessmentRef.current?.getData();
        await LifestyleRef.current?.getData();
        await WomenHealthRef.current?.getData();
        await PhysicalActivityRef.current?.getData();
        setIsEditable(false);
        if (flagFor === "ABHA_LINK") {
          handleonpoperClose();
        }
        isSuccess = true;
      }
    } catch (error) {
      toast.error("something went wrong");
    } finally {
      setSegmentProperties((prev) => ({
        ...prev,
        isSavingLoading: false,
      }));
    }

    return isSuccess;
  };

  const handleOnAbhaLink = async (admissionNumber: string, bookingNumber: string) => {

    let isSuccess = false;

    const refNum = admissionNumber && admissionNumber !== "" ? admissionNumber : bookingNumber;

    const request: IABDMPushDataEP = {
      ref_id: 0,
      ref_number: refNum,
      hi_type: "WellnessRecord",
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
      setSegmentProperties((prev) => ({ ...prev, isSavingLoading: true }));

      let res = await ABDMPushDataEP(request);

      if (res && res[0]) {
        const data = res[0]
        toast[data.action as "success"](data?.title);
        setRemoveService({ ...removeService, isPopper: false, removeIndex: 0 });
        isSuccess = true;
      } else {
        toast.error("Something went wrong. Please try again");
      }

    } catch (error) {
      toast.error("Somethig went wrong. Please try Again");
    } finally {
      setSegmentProperties((prev) => ({ ...prev, isSavingLoading: false }));
    }
    return isSuccess;
  };

  const getUrl = async (physicalDetails: any) => {
    const json_filter = { print_for: "PATIENT_WELLNESS_PRINT" };
    let Pdfdata = await GetPatientWellnessDetailEP({
      web_page_url: "EMR/emr_patient_wellness",
      patient_id: physicalDetails?.patient_id ?? 0,
      patient_encounter_id: physicalDetails?.patient_encounter_id ?? 0,
      booking_id: physicalDetails?.booking_id ?? 0,
      prescription_detail_id: physicalDetails?.prescription_detail_id ?? 0,
      web_page_id: 0,
      report_code: "PATIENT_WELLNESS_PRINT",
      argument_one: "",
      flag: "",
      user_id: 0,
      status: true,
      org_id: 5,
      installation_id: 1,
      json_filter: JSON.stringify(json_filter),

      location_id: 0,
    });

    return URL.createObjectURL(Pdfdata.body as Blob);
  };

  const onHandlePrintClick = async () => {
    try {
      setSegmentProperties((prev) => ({ ...prev, isprintLoading: true }));
      const { data } = await refetchPhysical();

      if (!data) {
        toast.error("Physical details not found");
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
      setSegmentProperties((prev) => ({ ...prev, isprintLoading: false }));
    }
  };
  const onHandleLoading = React.useCallback(
    ({ isLoading }: { isLoading: boolean }) => {
      setSegmentProperties({
        ...segmentProperties,
        isFilterButtonLoading: isLoading,
      });
    },
    [],
  );
  const mPhysicalDetails = React.useMemo(() => {
    if (!getphysicalDetails) return null;
    const vValue = {
      patient_physical_activity_id:
        getphysicalDetails?.patient_physical_activity_id,
      txt_steps: getphysicalDetails?.txt_steps,
      txt_step_unit: getphysicalDetails?.txt_step_unit,
      txt_calories: getphysicalDetails?.txt_calories,
      txt_calories_unit: getphysicalDetails?.txt_calories_unit,
      txt_sleep_duration: getphysicalDetails?.txt_sleep_duration,
      txt_sleep_duration_unit: getphysicalDetails?.txt_sleep_duration_unit,
      booking_id: getphysicalDetails?.booking_id,
      prescription_detail_id: getphysicalDetails?.prescription_detail_id,
      patient_encounter_id: getphysicalDetails?.patient_encounter_id,
    };
    return vValue;
  }, [getphysicalDetails]);
  const mAssessmentDetails = React.useMemo(() => {
    if (!getphysicalDetails) return null;
    const vValue = {
      patient_general_assessment_id:
        getphysicalDetails?.patient_general_assessment_id ?? null,
      txt_body_fat_mass: getphysicalDetails?.txt_body_fat_mass ?? "",
      txt_body_fat_mass_unit:
        getphysicalDetails?.txt_body_fat_mass_unit ?? null,
      txt_glucose_in_blood: getphysicalDetails?.txt_glucose_in_blood ?? "",
      txt_glucose_in_blood_unit:
        getphysicalDetails?.txt_glucose_in_blood_unit ?? null,
      txt_calorie_intake_total:
        getphysicalDetails?.txt_calorie_intake_total ?? "",
      txt_calorie_intake_total_unit:
        getphysicalDetails?.txt_calorie_intake_total_unit ?? null,
      txt_fluid_intake: getphysicalDetails?.txt_fluid_intake ?? "",
      txt_fluid_intake_unit: getphysicalDetails?.txt_fluid_intake_unit ?? null,
      booking_id: getphysicalDetails?.booking_id ?? null,
      prescription_detail_id:
        getphysicalDetails?.prescription_detail_id ?? null,
      patient_encounter_id: getphysicalDetails?.patient_encounter_id ?? null,
    };
    return vValue;
  }, [getphysicalDetails]);
  const mLifestyleDetails = React.useMemo(() => {
    if (!getphysicalDetails) return null;
    const vValue = {
      patient_lifestyle_id: getphysicalDetails?.patient_lifestyle_id ?? null,
      txt_diet_type: getphysicalDetails?.txt_diet_type ?? "",
      booking_id: getphysicalDetails?.booking_id ?? null,
      prescription_detail_id:
        getphysicalDetails?.prescription_detail_id ?? null,
      patient_encounter_id: getphysicalDetails?.patient_encounter_id ?? null,
    };
    return vValue;
  }, [getphysicalDetails]);
  const mWomenDetails = React.useMemo(() => {
    if (!getphysicalDetails) return null;
    const vValue = {
      patient_women_health_id:
        getphysicalDetails?.patient_women_health_id ?? null,
      txt_menarche: getphysicalDetails?.txt_menarche ?? "",
      txt_menarche_unit: getphysicalDetails?.txt_menarche_unit ?? null,
      dt_last_menstrual: getphysicalDetails?.dt_last_menstrual ?? null,
      booking_id: getphysicalDetails?.booking_id ?? null,
      prescription_detail_id:
        getphysicalDetails?.prescription_detail_id ?? null,
      patient_encounter_id: getphysicalDetails?.patient_encounter_id ?? null,
    };
    return vValue;
  }, [getphysicalDetails]);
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
      getPatientDetails !== null &&
      getPatientDetails?.patient_encounter_id
    ) {
      router.push(
        `/EMR/emr_patient_wellness?patient_encounter_id=${getPatientDetails?.patient_encounter_id}&bill_type=${"IPD"}`,
      );
    }
    if (!getPatientDetails) {
      OnHandleNew()
      window.history.replaceState(null, "", window.location.pathname);
    }
  }, [getPatientDetails]);
  return (
    <FormProvider {...formMethods}>
      <React.Fragment>
        <Stack sx={{ flexDirection: "column", gap: "12px" }}>
          <ActionContainer renderFilters={undefined} renderMain={undefined}>
            <Stack about="actionstack" sx={headerStackFluid1CSS}>
              <Grid container sx={containerSpacing2CSS} xs={12}>
                <Grid xs={12} sm={2.3} md={2} lg={1.2} sx={{ minWidth: "105px" }}>
                  <ToggleButtonGroupRF
                    name="tgl_btn_bill_type"
                    label={"Bill Type"}
                    isRequired
                    variant={"soft"}
                    color="success"
                    togglesx={{
                      display: "flex",
                      flex: "1 1 auto",
                      "& .MuiButton-root": {
                        flexGrow: 1,
                      },
                    }}
                    size="sm"
                  >
                    {billtype?.map((x) => (
                      <Button key={x.label} value={x.label} size="sm">
                        {x.label}
                      </Button>
                    ))}
                  </ToggleButtonGroupRF>
                </Grid>

                {billTypeWatch === "IPD" && (
                  <Grid xs={12} sm={6} md={4}>
                    <PatientSearchRF
                      apiFn={() => {
                        return `${ApiBaseAddress}${vGlobalAPIPath}/v1/FDS/fds_patients/GetPatientQuickSearch?org_id=5&installation_id=1&top=10&reference_number=FOR_ADMISSION`;
                      }}
                      name="atc_search_result"
                      label="Admission No"
                      showmsg={"Admission Number"}
                      startdisabled={true}
                      top={10}
                      Flag="FOR_ADDMITTED_ADMISSION"
                    />
                  </Grid>
                )}

                {billTypeWatch === "OPD" && (
                  <Grid xs={12} sm={6} md={4}>
                    <PatientSearchRF
                      apiFn={() => {
                        return `${ApiBaseAddress}${vGlobalAPIPath}/v1/FDS/fds_patients/GetPatientQuickSearch?org_id=5&installation_id=1&reference_number=BOOKING_NUMBER`;
                      }}
                      sx={{ width: "100%" }}
                      name="atc_search_result"
                      showmsg={"UHID Number"}
                      label="Booking No"
                      Flag="BOOKING_NUMBER"
                      startdisabled={true}
                      show_booking_no_option={true}
                      top={10}
                    />
                  </Grid>
                )}
                {/* <Grid
                  xs={12}
                  sm={2.2}
                  md={2.2}
                  lg={2.2}
                  sx={{
                    display: "flex",
                    justifyContent: { xs: "center" },
                    alignItems: "flex-end",
                  }}
                >
                  <Stack
                    spacing={{ xs: 5, sm: 2 }}
                    direction={"row"}
                    sx={{
                      justifyContent: { xs: "center", sm: "left" },
                    }}
                  >
                    <Button
                      title="Search"
                      size="sm"
                      color="primary"
                      startDecorator={<SearchIcon></SearchIcon>}
                      sx={buttonSx}
                      loading={
                        segmentProperties?.isFilterButtonLoading ?? false
                      }
                      onClick={onHandleFilterBn}
                    >
                      SEARCH
                    </Button>

                    <IconButton
                      title="Clear All"
                      variant="soft"
                      color="danger"
                      sx={buttonSx}
                      onClick={() => {
                        OnHandleNew();
                      }}
                    >
                      <ClearAllIcon></ClearAllIcon>
                    </IconButton>
                  </Stack>
                </Grid> */}
              </Grid>

              {/* <Stack direction={"row"} rowGap={1}> */}
              <ButtonContainer
                // isUpdateMode={isEditable ?? false}
                actionMode={
                  getPermission.update_allowed &&
                    Number(getphysicalDetails?.patient_physical_activity_id) > 0
                    ? "EDIT"
                    : "SAVE"
                }
                P_ButtonSet={{
                  isPrintVisible:
                    (getPermission?.print_allowed_allowed ?? false) &&
                    Number(getphysicalDetails?.patient_physical_activity_id) >
                    0,
                  isNewVisible: true,
                  isNewLoading: segmentProperties?.isNewLoading,
                  isEditVisible: getPermission?.update_allowed ?? false,

                  isPrintLoading: segmentProperties?.isprintLoading,
                  isSaveLoading: segmentProperties?.isSavingLoading,
                  isUpdateLoading: segmentProperties?.isSavingLoading,
                  isSaveVisible:
                    Number(!getphysicalDetails?.patient_physical_activity_id) &&
                      getPermission?.add_allowed &&
                      (
                        Boolean(getPatientDetails?.booking_number) ||
                        Boolean(getPatientDetails?.admission_number)
                      )
                      ? true
                      : false,
                }}
                handleOnSubheaderButtonClick={handleOnSubheaderButtonClick}
              >
                {(getProfileValue.isShowAbhaLinkButon === true &&
                  Number(getphysicalDetails?.patient_physical_activity_id) > 0) && (
                    <Tooltip arrow title={"Link with ABHA"}>
                      <Button
                        ref={refs?.setReference}
                        // {...getReferenceProps()}
                        onClick={() =>
                          setRemoveService({ ...removeService, isPopper: true })
                        }
                        size="sm"
                        loading={Boolean(segmentProperties.isconfirm)}
                        startDecorator={
                          <InsertLinkIcon sx={{ ...iconSize_15px }} />
                        }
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
                            startDecorator={<CloseIcon sx={iconSize_15px} />}
                            size="sm"
                            onClick={handleonpoperClose}
                          >
                            No
                          </Button>

                          <Button
                            loading={segmentProperties?.isSavingLoading}
                            startDecorator={<DoneIcon sx={iconSize_15px} />}
                            size="sm"
                            onClick={() => {
                              const onHandleAbhaLinkClick = () => {
                                onHandleSaveButton("ABHA_LINK")
                              }
                              onHandleAbhaLinkClick()
                            }}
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

          <Grid container sx={containerSpacing1CSS}>
            <Grid xs={12}>
              {billTypeWatch === "IPD" ? (
                // <LayoutSet1 title={"Patient Details"}>
                <LayoutSet2
                  sx={{ height: "unset", margin: "unset" }}
                  title={
                    Number(patientDetails?.patient_id) > 0
                      ? patientDetails?.patient_name
                      : "Patients Details"
                  }
                  subtitle={
                    <>
                      <Typography>
                        {patientDetails?.admission_number && (
                          <Tooltip arrow title={"Admission Number"}>
                            <span>{patientDetails?.admission_number}</span>
                          </Tooltip>
                        )}
                        {patientDetails?.admission_date && (
                          <>
                            {" | "}
                            <Tooltip arrow title={"Admission Date"}>
                              <span>{patientDetails?.admission_date}</span>
                            </Tooltip>
                          </>
                        )}
                        {patientDetails?.billing_number && (
                          <>
                            {" | "}
                            <Tooltip arrow title={"Billing Number"}>
                              <span>{patientDetails?.billing_number}</span>
                            </Tooltip>
                          </>
                        )}
                      </Typography>
                    </>
                  }
                  widgetIcon={
                    patientDetails?.gender?.toUpperCase() == "MALE" ? (
                      <SVG_Male_Icon fontColor="#077263" />
                    ) : patientDetails?.gender?.toUpperCase() == "FEMALE" ? (
                      <SVG_Female_Icon fontColor="#077263" />
                    ) : !patientDetails?.gender ? (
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
                >
                  <Fds_patient_admitted_details_segment1
                    handleGetpatientDetail={handleGetpatientDetail}
                    admission_number={searchParams?.admissionNo || ref_number || ""}
                    onHandleLoading={onHandleLoading}
                    patient_encounter_id={Number(searchParams?.patient_encounter_id)}
                  // reafresToken={filterData?.uid ?? segmentProperties?.refresToken}
                  ></Fds_patient_admitted_details_segment1>
                </LayoutSet2>
              ) : (
                // <LayoutSet1 title="Patient Details">
                <LayoutSet2
                  sx={{ height: "unset", margin: "unset" }}
                  title={
                    Number(patientDetails?.patient_id) > 0
                      ? patientDetails?.patient_name
                      : "Patient Details"
                  }
                  subtitle={
                    <>
                      <Typography>
                        {patientDetails?.registration_number && (
                          <Tooltip arrow title={"Registration Number"}>
                            <span>{patientDetails?.registration_number}</span>
                          </Tooltip>
                        )}
                        {patientDetails?.registration_date && (
                          <>
                            {" | "}
                            <Tooltip arrow title={"Registration Date"}>
                              <span>{patientDetails?.registration_date}</span>
                            </Tooltip>
                          </>
                        )}
                        {patientDetails?.billing_number && (
                          <>
                            {" | "}
                            <Tooltip arrow title={"Billing Number"}>
                              <span>{patientDetails?.billing_number}</span>
                            </Tooltip>
                          </>
                        )}
                      </Typography>
                    </>
                  }
                  widgetIcon={
                    patientDetails?.gender?.toUpperCase() == "MALE" ? (
                      <SVG_Male_Icon fontColor="#077263" />
                    ) : patientDetails?.gender?.toUpperCase() == "FEMALE" ? (
                      <SVG_Female_Icon fontColor="#077263" />
                    ) : !patientDetails?.gender ? (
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
                >
                  {/* <Fds_patient_registration_details_segment2
                    // ssn={filterData?.txt_registration_number}
                    onHandleLoading={onHandleLoading}
                    booking_number={searchParams?.bookingNo || ref_number || ""}
                    // token_number={searchParams?.tokenNo ?? null}
                    // reafresToken={filterData?.uid}
                    booking_id={booking_id}
                    handleGetpatientDetail={handleGetpatientDetail}
                  ></Fds_patient_registration_details_segment2> */}
                  <Fds_patient_booking_deatils_segment service_booking_id={searchParams?.booking_id ?? booking_id}
                    // onHandleLoading={onHandleLoading}
                    handleGetpatientDetail={handleGetpatientDetail} />
                </LayoutSet2>
              )}
            </Grid>
            <Grid xs={12}>
              <Emr_patient_physical_activity_segment
                isEditable={isEditable ?? true}
                ref={PhysicalActivityRef}
                mPhysicalDetails={mPhysicalDetails}
              />
            </Grid>

            <Grid xs={12}>
              <Emr_patient_general_assessment_segment
                isEditable={isEditable ?? true}
                ref={GenralssessmentRef}
                mAssessmentDetails={mAssessmentDetails}
              />
            </Grid>
            <Grid xs={12}>
              <Emr_patient_lifestyle_segment
                ref={LifestyleRef}
                isEditable={isEditable ?? true}
                mLifestyleDetails={mLifestyleDetails}
              />
            </Grid>
            {patientDetails?.gender?.toUpperCase() == "FEMALE" && (
              <Grid xs={12}>
                <Emr_patient_women_health_segment
                  ref={WomenHealthRef}
                  isEditable={isEditable ?? true}
                  mWomenDetails={mWomenDetails}
                />
              </Grid>
            )}
          </Grid>
        </Stack>
      </React.Fragment>
    </FormProvider>
  );
};

export default React.memo(Emr_patient_wellness_record_section);
