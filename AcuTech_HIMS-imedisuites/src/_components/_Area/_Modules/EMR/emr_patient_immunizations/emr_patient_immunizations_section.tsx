"use client";
import { CustomPageLoadError } from "@acutech_utils/uErrors/CustomPageLoadError";
import { GetUserFormRuleEP } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/SYM_FormsRulesWEB";
import {
  Alert,
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  Grid,
  Stack,
  Tooltip,
  Typography,
} from "@mui/joy";
import { useQuery } from "@tanstack/react-query";
import * as React from "react";
import { FormProvider, useForm, useWatch } from "react-hook-form";
import ReplayIcon from "@mui/icons-material/Replay";
import { v4 as uuidv4 } from "uuid";
import { ErrorBoundary } from "react-error-boundary";
import ActionContainer from "@acutech_CONTAINTER/ActionContainer";
import {
  containerSpacing1CSS,
  containerSpacing2CSS,
  headerStackFluid1CSS,
} from "@acutech_appearance/customStyle";
import ButtonContainer from "@acutech_CONTAINTER/ButtonContainer";
import LayoutSet2 from "../../../../_Layouts/LayoutSet2";
import { SVG_Female_Icon, SVG_Male_Icon } from "../../../_Svgs/CustomSvg";
import Image from "next/image";
import Emr_patient_immunizations_entry_seg from "./emr_patient_immunizations_entry_seg";
import { AllCommunityModule, ModuleRegistry } from "ag-grid-community";
import ToggleButtonGroupRF from "@acutech_lib/ToggleButtonGroupRF";
import { SxProps } from "@mui/joy/styles/types";
import SystemUpdateAltIcon from "@mui/icons-material/SystemUpdateAlt";
import {
  GetPatientImmunizationRecordsEP,
  GetPatientsBookingDetailsEP,
  InsertUpdatePatientImmunizationRecordEP,
} from "@acutech_WEP_FORMS/EMR/emr_patient_immunizationsWEB/emr_patient_immunizationsWEB";
import { toast } from "react-toastify";
import { checkIFNotNullANDNotEmpty } from "@acutech_utils/appConstants";
import { iconSize_15px } from "@acutech_appearance/iconSize";
import { GetPatientImmuDetailReportEP } from "@acutech_WEP/Report/EMR/emr_immunization_record_printWEB/emr_immunization_record_printWEB";
import { IPatientReqDetailsTabs } from "./Iemr_patient_immunizations_section";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import CloseIcon from "@mui/icons-material/Close";
import DoneIcon from "@mui/icons-material/Done";
import InsertLinkIcon from "@mui/icons-material/InsertLink";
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
import { IPermissionData } from "@acutech_WEP_GLOBAL/SYM/sym_user_permissionsWEB/Isym_user_permissionsWEB";
import { IABDMPushDataEP } from "@acutech_modules/SYM/sym_abdm_data_transfer/Isym_abdm_data_transfer";
import { ABDMPushDataEP } from "@acutech_WEP/Task/HIU/sym_abdm_data_upload_headerWEB/sym_abdm_data_upload_headerWEB";
import { GetProfileValuesEP } from "@acutech_WEP_GLOBAL/SYM/sym_profilesWEB/sym_profilesWEB";
import { IGetProfileValuesEP } from "@acutech_WEP_GLOBAL/SYM/sym_profilesWEB/Isym_profilesWEB";
import PatientSearchRF, { IRegistrationSearchReasult } from "@acutech_lib/PatientSearchRF";
import { ApiBaseAddress } from "../../../../../_app_config/acutech_system_config";
import { vGlobalAPIPath } from "@acutech_WEP/Base/baseEndPoints";
import Fds_patient_booking_deatils_segment from "@acutech_modules/FDS/fds_templates/fds_patient_booking_deatils_segment";
import { IGetBokingDetails } from "@acutech_WEP_GLOBAL/FDS/fds_patient_detailsWEB/Ifds_patient_detailsWEB";
ModuleRegistry.registerModules([AllCommunityModule]);

const PROFILE_VALUE_KEYS = [
  "ABDM_DATA_LINK"
];

interface Iprops {
  patient_immunizations_id: number | null;
  flag: string | null;
  refrenceNumber: string | null;
  userPermission: IPermissionData | undefined;
}
type ILoadings = {
  isNewLoading: boolean;
  isSavingLoading: boolean;
  sectionKey: string;
  isNavigator: boolean;
  isNewRegPopupOpen: boolean;
  isManualRegPopupOpen: boolean;
  isItemLoading: boolean;
  isloading: boolean;
  isPrintLoading: boolean;
  patient_immu_record_id: number | null;
  isUpdateShow: boolean;
  isconform: boolean;
};
export interface IBookingDetailsResponse {
  data: IPatientBookingDetails;
}
export interface IPatientBookingDetails {
  patient_encounter_id: number;
  Patient_id: number;
  booking_number: string;
  in_time: Date | null;
  patient_admission_number: string;
  token_number: string;
  encounter_date: Date;
  patient_name: string;
  Doctor_name: string;
  visit_type: string;
}

export type IPData = {
  isValidated: boolean;
  params: JSON;
};

type IitemBasicDetails = {
  getData(): IPData;
  clearAll: () => void;
};

interface IDefault {
  tgl_btn_bill_type: string;
  atc_search_result?: IRegistrationSearchReasult;
}

const defaultValue: IDefault = {
  tgl_btn_bill_type: "BOOKING_NUMBER",
  atc_search_result: {
    search_flag: "BOOKING_NUMBER",
    patient_details: null,
  },
};
export interface IUserPermission {
  add_allowed: boolean;
  update_allowed: boolean;
  delete_allowed: boolean;
  print_allowed_allowed: boolean;
}
const Emr_patient_immunizations_section = (props: Iprops) => {
  const itemBasicDetailsRef = React.useRef<IitemBasicDetails>(null);
  const buttonSx: SxProps = {
    minHeight: "24.8px",
    height: "24.8px",
  };
  const [sectionProperty, setSectionProperties] = React.useState<ILoadings>({
    isNewLoading: false,
    isSavingLoading: false,
    sectionKey: uuidv4(),
    isNavigator: false,
    isNewRegPopupOpen: false,
    isManualRegPopupOpen: false,
    isItemLoading: true,
    isloading: false,
    patient_immu_record_id: null,
    isUpdateShow: false,
    isconform: false,
    isPrintLoading: false,
  });
  const formMethods = useForm({
    mode: "onBlur",
    defaultValues: defaultValue,
  });
  const [patientDetail, setPatientsDetail] = React.useState<
    IGetBokingDetails
  >();
  const [removeService, setRemoveService] = React.useState({
    isPopper: false,
    removeIndex: 0,
  });
  const handleGetpatientDetail = React.useCallback(
    async (vPatientData: IGetBokingDetails) => {
      await setPatientsDetail(vPatientData);
    },
    [],
  );
  console.log("parm", props?.flag, props?.refrenceNumber);
  const {
    getValues,
    reset,
    handleSubmit,
    setValue,
    control,
    register,
    formState: { isValid: fromIsValid },
  } = formMethods;

  const billTypeWatch = useWatch({
    control,
    name: "tgl_btn_bill_type",
  }); const WatchPatient = useWatch({
    control,
    name: "atc_search_result",
  });
  const getPatientDetails = React.useMemo(() => {
    if (WatchPatient?.search_flag === "BOOKING_NUMBER") {
      return WatchPatient?.patient_details;
    }
  }, [WatchPatient]);

  const {
    isFetching: isFormFetching,
    isRefetching: isFormRefetching,
    isLoading: isFormLoading,
    error: formError,
    data: formData,
    isError: isFormError,
    refetch,
  } = useQuery({
    queryKey: ["immunizations"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      let formName = "emr_patient_immunizations";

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
      "RequisitionFormDataQuery",
      "hcs_requisition_internal_section",
      null,
      "System error message",
      "Custom",
      "Oh no! Something went wrong.",
    );
  }

  const segmentColValues:
    | IPatientReqDetailsTabs
    | undefined = React.useMemo(() => {
      const segmentValues: IPatientReqDetailsTabs = {
        tab_action_details: undefined,
      };
      if (!isFormError && formData) {
        for (const [key, value] of Object.entries(formData)) {
          if (Array.isArray(value)) {
            for (const f_tabs of value) {
              segmentValues[
                (f_tabs.tab_internal_control_id as unknown) as "tab_action_details"
              ] = f_tabs;

              for (const c_tabs of Object.entries(f_tabs)) {
                var ccl = new Map();
                if (Array.isArray(c_tabs[1])) {
                  for (const f_ccl of c_tabs[1]) {
                    ccl.set(f_ccl.column_internal_control_id, f_ccl);
                  }

                  segmentValues[
                    (f_tabs.tab_internal_control_id as unknown) as "tab_action_details"
                  ]!.columns = Object.fromEntries(ccl);
                }
              }
            }
          }
        }

        return {
          ...(segmentValues as IPatientReqDetailsTabs),
          ...(segmentValues as IPatientReqDetailsTabs),
          column_form_rule_id: formData?.column_form_rule_id,
          form_name: formData?.form_name,
          display_name: formData?.display_name,
        } as IPatientReqDetailsTabs;
      }
    }, [formData]);
  const actionContColumns = segmentColValues?.tab_action_details?.columns;

  const getPermission: IUserPermission = React.useMemo(() => {
    return {
      add_allowed: props?.userPermission?.add_allowed ?? false,
      update_allowed: props?.userPermission?.update_allowed ?? false,
      delete_allowed: props?.userPermission?.delete_allowed ?? false,
      print_allowed_allowed: props?.userPermission?.print_allowed ?? false,
    };
  }, [props?.userPermission]);

  const {
    isLoading: isBookingDetailLoading,
    error: bookingDetailError,
    data: bookingDetailLists,
    isFetching: isBookingDetailFetching,
    refetch: bookingDetailref,
  } = useQuery<IBookingDetailsResponse>({
    queryKey: ["BookingDetails", props?.refrenceNumber, billTypeWatch, getPatientDetails?.booking_number],
    queryFn: () =>
      GetPatientsBookingDetailsEP(
        billTypeWatch,
        props?.refrenceNumber ??
        getPatientDetails?.booking_number ??
        "",
        true,
      ),
  });
  const {
    isLoading: isImmunizationRecordLoading,
    error: immunizationRecordError,
    data: immunizationRecordLists,
    isFetching: isImmunizationRecordFetching,
    refetch: ImmunizationRecordref,
  } = useQuery({
    queryKey: [
      "ImmunizationRecord",
      bookingDetailLists?.data?.patient_encounter_id, getPatientDetails?.booking_number
    ],
    queryFn: async () => {
      return await GetPatientImmunizationRecordsEP(
        Number(bookingDetailLists?.data?.patient_encounter_id),
        true,
      );
    },
  });

  const onHandleFilterClick = () => {

    const bookingNo =
      getPatientDetails?.booking_number || "";

    if (!bookingNo.trim()) {
      toast.error("Please Enter Booking No.");
      return;
    }

    bookingDetailref();

    setSectionProperties((prev) => ({
      ...prev,
      sectionKey: uuidv4(),
    }));
  };

  React.useEffect(() => {
    if (getPatientDetails?.booking_number) {
      onHandleFilterClick();
    }
  }, [getPatientDetails?.booking_number]);

  React.useEffect(() => {
    debugger;
    if (
      props.flag &&
      props.flag !== "" &&
      props.refrenceNumber &&
      props.refrenceNumber !== ""
    ) {

      setTimeout(() => {
        reset({
          ...defaultValue,
          tgl_btn_bill_type: props?.flag ?? "",
          atc_search_result: {
            search_flag: "BOOKING_NUMBER",
            patient_details: {
              booking_number: props?.refrenceNumber ?? "",
            },
          }

        })
      }, 90)

      if (getPatientDetails?.booking_number) {
        onHandleFilterClick();
      }

    }
  }, [props?.refrenceNumber, props?.flag, getPatientDetails?.booking_number]);

  const handleOnSubheaderButtonClick = async (flag: string) => {
    if (flag == "SAVE") {
      handleOnSave();
    }
    if (flag == "NEW") {
      clearAll();
    }
    if (flag == "PRINT") {
      onHandlePrintClick();
    }
    if (flag == "ABHA_LINK") {
      handleOnAbhaLink();
    }
  };
  const handleonCellClicked = React.useCallback(
    (patient_immu_record_id: number) => {
      setSectionProperties((prev) => ({
        ...prev,
        patient_immu_record_id: patient_immu_record_id,
        isUpdateShow: true,
      }));
    },
    [],
  );

  const getUrl = async () => {
    let Pdfdata = await GetPatientImmuDetailReportEP({
      web_page_url: "EMR/emr_patient_immunizations",
      patient_id: Number(bookingDetailLists?.data?.Patient_id),
      patient_encounter_id: Number(
        bookingDetailLists?.data?.patient_encounter_id,
      ),
      report_code: "IMMUNIZATION_RECORD_PRINT",
      flag: "OPD",
      status: true,
      org_id: 5,
      installation_id: 1,
      is_header: true,
    });

    return URL.createObjectURL(Pdfdata.body as Blob);
  };

  const onHandlePrintClick = async () => {
    try {
      setSectionProperties((prev) => ({ ...prev, isPrintLoading: true }));

      let url = await getUrl();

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
      setSectionProperties((prev) => ({ ...prev, isPrintLoading: true }));
    }
  };
  ////////////
  const handleonpoperClose = () => {
    debugger;

    setRemoveService((prev) => ({ ...prev, isPopper: false, removeIndex: 0 }));
  };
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
    queryKey: ["immunzation"],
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

  const clearAll = async () => {
    reset({
      ...defaultValue,
      atc_search_result: {
        search_flag: "BOOKING_NUMBER",
        patient_details: null,
      },
    }); bookingDetailref();
    ImmunizationRecordref();
    setSectionProperties((prev) => ({
      ...prev,
      isNewLoading: true,
      isNavigator: false,
      uom_group_id: 0,
      isQOH: false,
      uom_id: 0,
      product_family: "",
      patient_immu_record_id: null,
      isUpdateShow: false,
    }));

    itemBasicDetailsRef.current?.clearAll();

    window.history.replaceState(null, "", window.location.pathname);
    setSectionProperties((prev) => ({ ...prev, isNewLoading: false }));
  };
  const FclearAll = async () => {
    reset({
      ...defaultValue,
      atc_search_result: {
        search_flag: "BOOKING_NUMBER",
        patient_details: null,
      },
    });
    bookingDetailref();
    ImmunizationRecordref();
    setSectionProperties((prev) => ({
      ...prev,
      isNewLoading: false,
      isNavigator: false,
      uom_group_id: 0,
      isQOH: false,
      uom_id: 0,
      product_family: "",
      patient_immu_record_id: null,
      isUpdateShow: false,
    }));
  };

  const handleOnAbhaLink = async () => {

    setRemoveService({ ...removeService, isPopper: false, removeIndex: 0 });
    const bookingNumber =
      getPatientDetails?.booking_number || "";

    const request: IABDMPushDataEP = {
      ref_id: 0,
      ref_number: bookingNumber,
      hi_type: "ImmunizationRecord",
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
      setSectionProperties((prev) => ({ ...prev, isconform: true }));

      let res = await ABDMPushDataEP(request);

      if (res && res[0]) {
        const data = res[0]
        toast[data.action as "success"](data?.title);
      } else {
        toast.error("Something went wrong. Please try again");
      }

    } catch (error) {
      setSectionProperties((prev) => ({ ...prev, isconform: false }));
      //setSegmentProperty({ ...segmentProperties, isSaving: false });
      toast.error("Somethig went wrong. Please try Again");
    } finally {
      setSectionProperties((prev) => ({ ...prev, isconform: false }));
    }
  };

  const handleOnSave = async () => {
    setSectionProperties((prev) => ({ ...prev, isSavingLoading: false }));
    const itemBasicDetails = await itemBasicDetailsRef.current?.getData();
    debugger;
    // if (!itemBasicDetails?.isValidated) {
    //   return;
    // }
    if (
      itemBasicDetails === undefined ||
      itemBasicDetails === null ||
      itemBasicDetails?.isValidated === false
    ) {
      setSectionProperties((prev) => ({
        ...prev,
        isSavingLoading: false,
      }));
      return;
    }

    const vreference_id = uuidv4();
    const json_emr_immunization = [
      {
        ...itemBasicDetails?.params,
        patient_immu_record_id: sectionProperty?.patient_immu_record_id ?? null,
        reference_id: vreference_id,
        Patient_id: bookingDetailLists?.data?.Patient_id,
        patient_encounter_id: bookingDetailLists?.data?.patient_encounter_id,
      },
    ];

    const requesty = {
      json_emr_immunization: JSON.stringify(json_emr_immunization),
      web_page_url: "EMR/emr_patient_immunizations",
      status: true,
      user_id: 1,
      session_id: "1",
      language_id: 1,
      location_id: 1,
      installation_id: 1,
      org_id: 5,
      json_filter: "",
    };

    try {
      setSectionProperties((prev) => ({ ...prev, isSavingLoading: true }));

      await InsertUpdatePatientImmunizationRecordEP(requesty).then(
        async (res) => {
          debugger;
          if (res.action == "success") {
            let action = res.action;

            if (res?.data?.patient_immu_record_id != null) {
              ImmunizationRecordref();
              itemBasicDetailsRef.current?.clearAll();
            }
            setSectionProperties((prev) => ({
              ...prev,
              isSavingLoading: false,
              isNavigator: true,
            }));
            toast[action as "success"](res?.title);
          } else {
            toast.error(
              res?.response?.data?.title ??
              "Somethig went wrong. Please try Again.",
            );
            setSectionProperties((prev) => ({
              ...prev,
              isSavingLoading: false,
            }));
          }

          setSectionProperties((prev) => ({ ...prev, isSavingLoading: false }));
        },
      );
    } catch (error) {
      setSectionProperties((prev) => ({ ...prev, isSavingLoading: false }));
      //setSegmentProperty({ ...segmentProperties, isSaving: false });
      toast.error("Somethig went wrong. Please try Again");
    }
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
            <ErrorBoundary fallback={<div>Something went wrong...!</div>}>
              <Stack sx={{ flexDirection: "column", gap: "12px", flex: 1 }}>
                <ActionContainer
                  renderFilters={undefined}
                  renderMain={undefined}
                >
                  <Stack about="actionstack" sx={headerStackFluid1CSS}>
                    <Grid
                      container
                      sx={containerSpacing2CSS}
                      xs={12}
                      width={"100%"}
                    >
                      <Grid xs={12} sm={2.5} md={2.5} lg={0.8}>
                        <ToggleButtonGroupRF
                          name="tgl_btn_bill_type"
                          label={"Search For"}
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
                          <Button value="BOOKING_NUMBER" size="sm">
                            OPD
                          </Button>

                          {/* <Button value="TOKEN_NUMBER" size="sm">
                            Token
                          </Button> */}
                        </ToggleButtonGroupRF>
                      </Grid>

                      <Grid xs={12} sm={6} md={4} lg={4}>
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

                      {/* )} */}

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
                          spacing={{ xs: 5, sm: 1 }}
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
                            loading={isBookingDetailLoading ?? false}
                            onClick={onHandleFilterClick}
                          >
                            SEARCH
                          </Button>

                          <IconButton
                            title="Clear All"
                            variant="soft"
                            color="danger"
                            sx={buttonSx}
                            onClick={FclearAll}
                          >
                            <ClearAllIcon></ClearAllIcon>
                          </IconButton>
                        </Stack>
                      </Grid> */}
                    </Grid>

                    <ButtonContainer
                      P_ButtonSet={{
                        isNewVisible: true,
                        isSaveVisible:
                          !sectionProperty?.isUpdateShow &&
                          getPermission?.add_allowed,
                        isSaveLoading: sectionProperty?.isSavingLoading,
                        isNewLoading: sectionProperty?.isNewLoading,
                        isPrintLoading: sectionProperty?.isPrintLoading,
                        isPrintVisible:
                          getPermission && getPermission?.print_allowed_allowed,
                      }}
                      handleOnSubheaderButtonClick={
                        handleOnSubheaderButtonClick
                      }
                    >
                      {sectionProperty?.isUpdateShow && (
                        <Button
                          onClick={() => handleOnSave()}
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
                      {(getProfileValue.isShowAbhaLinkButon === true &&
                        immunizationRecordLists?.data?.length > 0) && (
                          <Button
                            onClick={() =>
                              setRemoveService({
                                ...removeService,
                                isPopper: true,
                              })
                            }
                            size="sm"
                            loading={Boolean(sectionProperty.isconform)}
                            startDecorator={
                              <InsertLinkIcon sx={{ ...iconSize_15px }} />
                            }
                          >
                            {"ABHA"}
                          </Button>
                        )}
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
                                  // onClick={() =>
                                  //   setRemoveService({ ...removeService, isPopper: false })
                                  // }
                                  onClick={handleonpoperClose}
                                  startDecorator={
                                    <CloseIcon sx={{ ...iconSize_15px }} />
                                  }
                                >
                                  No
                                </Button>

                                <Button
                                  size="sm"
                                  onClick={() =>
                                    handleOnSubheaderButtonClick("ABHA_LINK")
                                  }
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
                    </ButtonContainer>
                  </Stack>
                </ActionContainer>
                <Grid
                  key={sectionProperty.sectionKey}
                  container
                  sx={{ ...containerSpacing1CSS }}
                >
                  <Grid xs={12}>
                    {/* <LayoutSet1 title={segmentColValues?.tab_patient_details?.tab_display_name_1 ?? ""}
                                                                  widgetIcon={<Image width={20} height={20} alt="Patient" src="/images/patient_img.svg"></Image>}> */}
                    <LayoutSet2
                      sx={{ height: "unset", margin: "unset" }}
                      title={
                        Number(patientDetail?.patient_id) > 0
                          ? patientDetail?.patient_name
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
                            {/* {(sectionProperty?.patientDetails?.registration_number ?? sectionProperty?.patientDetails?.registration_number) && (
                                                              <React.Fragment>
                                                                <Tooltip arrow title={"UHID Number"}>
                                                                  <span>
                                                                    {sectionProperty?.patientDetails?.registration_number ?? sectionProperty?.patientDetails?.registration_number}
                                                                  </span>
                                                                </Tooltip>
                                                                {" "}
                                                                ( <Tooltip arrow title={"Registration Date"}>
                                                                  <span>
                                                                    {sectionProperty?.patientDetails?.registration_date_with_time?.split(" ")[0] ?? ""}
                                                                  </span>
                                                                </Tooltip> )
                                                              </React.Fragment>
                                                            )} */}

                            <React.Fragment>
                              {bookingDetailLists?.data
                                ?.patient_admission_number && (
                                  <React.Fragment>
                                    <Tooltip arrow title={"Admission Number"}>
                                      <span>
                                        {
                                          bookingDetailLists?.data
                                            ?.patient_admission_number
                                        }
                                      </span>
                                    </Tooltip>
                                  </React.Fragment>
                                )}
                              {bookingDetailLists?.data?.encounter_date && (
                                <>
                                  {" | "}
                                  <Tooltip arrow title="Visit Date">
                                    <span>
                                      {new Date(
                                        bookingDetailLists.data.encounter_date,
                                      ).toLocaleDateString()}
                                    </span>
                                  </Tooltip>
                                </>
                              )}

                              {bookingDetailLists?.data?.booking_number && (
                                <>
                                  {" | "}
                                  <Tooltip arrow title={"Booking Number"}>
                                    <span>
                                      {bookingDetailLists?.data?.booking_number}
                                    </span>
                                  </Tooltip>
                                </>
                              )}
                              {bookingDetailLists?.data?.token_number && (
                                <>
                                  {" | "}
                                  <Tooltip arrow title={"Token Number"}>
                                    <span>
                                      {bookingDetailLists?.data?.token_number}
                                    </span>
                                  </Tooltip>
                                </>
                              )}

                              {bookingDetailLists?.data?.Doctor_name && (
                                <>
                                  {" | "}
                                  <Tooltip arrow title={"Attending Doctor"}>
                                    <span>
                                      {checkIFNotNullANDNotEmpty(
                                        bookingDetailLists?.data?.Doctor_name ??
                                        "",
                                      )
                                        ? bookingDetailLists?.data?.Doctor_name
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
                        patientDetail?.gender?.toUpperCase() == "MALE" ? (
                          <SVG_Male_Icon fontColor="#077263" />
                        ) : patientDetail?.gender?.toUpperCase() == "FEMALE" ? (
                          <SVG_Female_Icon fontColor="#077263" />
                        ) : !patientDetail?.gender ? (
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

                      <Grid xs={12}>
                        {/* <Fds_patient_registration_details_segment2
                          patient_id={bookingDetailLists?.data?.Patient_id ?? 0}
                          handleGetpatientDetail={handleGetpatientDetail}
                        /> */}
                        <Fds_patient_booking_deatils_segment

                          service_booking_id={getPatientDetails?.booking_id}
                          // onHandleLoading={onHandleLoading}
                          handleGetpatientDetail={handleGetpatientDetail} />
                      </Grid>
                    </LayoutSet2>
                  </Grid>

                  <Grid xs={12} key={sectionProperty.sectionKey}>
                    <Emr_patient_immunizations_entry_seg
                      ref={itemBasicDetailsRef}
                      immunizationRecordLists={
                        immunizationRecordLists?.data ?? []
                      }
                      handleonCellClicked={handleonCellClicked}
                      tab_Immunizations_details={
                        segmentColValues?.tab_Immunizations_details
                      }
                      tab_Immunizations_list={
                        segmentColValues?.tab_Immunizations_list
                      }
                    ></Emr_patient_immunizations_entry_seg>
                  </Grid>
                </Grid>
              </Stack>
            </ErrorBoundary>
          </Stack>
        )}
      </FormProvider>
    </React.Fragment>
  );
};
export default React.memo(Emr_patient_immunizations_section);
Emr_patient_immunizations_section.displayName =
  "Emr_patient_immunizations_section";
