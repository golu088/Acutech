/*
 * @Author: Raja Ray
 * @Date: 2024-04-17 14:30:58
 * @Last Modified by:   Raja Ray
 * @Last Modified time: 2024-04-17 14:30:58
 */
"use client";
import {
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  Chip,
  CircularProgress,
  Divider,
  IconButton,
  Stack,
} from "@mui/joy";
import * as React from "react";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import { Grid, Tooltip, Typography } from "@mui/joy";
import Hcs_ot_booking_confirmation_form_consultation_segment from "./hcs_ot_booking_confirmation_form_consultation_segment";
import Hcs_ot_booking_confirmation_form_assistant_segment from "./hcs_ot_booking_confirmation_form_assistant_segment";
import Hcs_ot_booking_confirmation_form_anesthesia_segment from "./hcs_ot_booking_confirmation_form_anesthesia_segment";
import Hcs_ot_booking_confirmation_form_patient_ot_details_segment from "./hcs_ot_booking_confirmation_form_patient_ot_details_segment";
import { FormProvider, useForm } from "react-hook-form";
import Hcs_ot_booking_confirmation_form__Schedule_segment from "./hcs_ot_booking_confirmation_form__Schedule_segment";
import SaveIcon from "@mui/icons-material/Save";
import { v4 as uuidv4 } from "uuid";
import { useQuery } from "@tanstack/react-query";
import {
  GetOtConfirmationDetailsEP,
  InsertUpdateConfirmationEP,
} from "@acutech_WEP_FORMS/HCS/hcs_ot_usesWEB/hcs_ot_usesWEB";
import ReplayIcon from "@mui/icons-material/Replay";
import { GetOTDetailsEP } from "@acutech_WEP_FORMS/HCS/hcs_ot_requestWEB/hcs_ot_requestWEB";
import { iconSize_15px, iconSize_13px } from "@acutech_appearance/iconSize";
import { GetUserFormRuleEP } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/SYM_FormsRulesWEB";
import Hcs_ot_booking_confirmation_form_ot_details_segment from "./hcs_ot_booking_confirmation_form_ot_details_segment";
import LayoutSet2 from "../../../../_Layouts/LayoutSet2";
import PersonIcon from "@mui/icons-material/Person";
import EventIcon from "@mui/icons-material/Event";
import Hcs_ot_booking_confirmation_form_patient_details_segment from "./hcs_ot_booking_confirmation_form_patient_details_segment";
import { toast } from "react-toastify";
import {
  containerSpacing1CSS,
  CSSListTextStyleTitle1,
  CSSToolbarTextStyleTitle1,
  headerBoxFluid1CSS,
} from "@acutech_appearance/customStyle";
import { ErrorBoundary } from "react-error-boundary";
import NumbersIcon from "@mui/icons-material/Numbers";
import ActionContainer from "@acutech_CONTAINTER/ActionContainer";
import ButtonContainer, {
  buttonCodes,
} from "@acutech_CONTAINTER/ButtonContainer";
import Fds_patient_admitted_details_segment1 from "@acutech_modules/FDS/fds_templates/fds_patient_admitted_details_segment1";
import Fds_patient_registration_details_segment2 from "@acutech_modules/FDS/fds_templates/fds_patient_registration_details_segment2";
import Hcs_ot_details_template_segment from "../hcs_templates/hcs_ot_details_template_segment";
import ThumbUpAltIcon from "@mui/icons-material/ThumbUpAlt";
import { checkIFNotNullANDNotEmpty } from "@acutech_utils/appConstants";
import BorderColorIcon from "@mui/icons-material/BorderColor";
import SystemUpdateAltIcon from "@mui/icons-material/SystemUpdateAlt";
import Image from "next/image";
import {
  arrow,
  autoUpdate,
  flip,
  FloatingArrow,
  FloatingFocusManager,
  offset,
  OpenChangeReason,
  shift,
  useClick,
  useDismiss,
  useFloating,
  useInteractions,
  useRole,
} from "@floating-ui/react";
import dayjs from "dayjs";
import { SVG_Female_Icon, SVG_Male_Icon } from "../../../_Svgs/CustomSvg";
import Loader1 from "../../../../_Layouts/Loader1";
import {
  IAnesthesiaDetails,
  IAssistantDetails,
  IPatients,
  IRegistrationFormTab,
  Ischedule,
  ISurgeonDetails,
} from "./Ihcs_ot_booking_confirmation_form";
import { IData } from "../hcs_patient_sponsor_details/hcs_patient_sponsor_details_section";
import { OtwidgetIcon } from "../hcs_ot_booking_request_form/hcs_ot_custom_patient_details_segments";
import { IPermissionData } from "@acutech_WEP_GLOBAL/SYM/sym_user_permissionsWEB/Isym_user_permissionsWEB";

//modify
export interface IOtDetailsType {
  request_number: string;
  ot_request_id: number;
  userPermission: IPermissionData | undefined;
}

type IBookingRef = {
  bindBookingData(data: JSON): boolean;
  getData(): JSON;
  crearAll(): boolean;
};

type PatientDetailsRefType = {
  bindData(data: JSON): boolean;
  getData(): JSON;
  crearAll(): boolean;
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
  lib_note: ISegmentColumnValue;
  lib_ot_name: ISegmentColumnValue;
  lib_performing_method: ISegmentColumnValue;
  lib_procedure_department: ISegmentColumnValue;
  lib_scheduel_end_time: ISegmentColumnValue;
  lib_scheduel_time: ISegmentColumnValue;
  lib_scheduel_date: ISegmentColumnValue;
  lib_procedure_name: ISegmentColumnValue;
  lib_doctor_details: ISegmentColumnValue;
  lib_anesthesia_details: ISegmentColumnValue;

  lib_assistant_details: ISegmentColumnValue;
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
interface IPatient {
  patient_id: number;
  patient_address_id: number;
  patient_name: string;
  cell_phone: string;
  gender: string;
  age: string;
  patient_address: string;
  avatar: string;
  registration_date: string;
  abha_number: string;
  abha_address: string;
  email: string;
  ssn: string;
  registration_number: string;
  first_name: string;
  middle_name: string;
  last_name: string;
  salutation_id: number;
  patient_relative_name: string;
  patient_relation_type: string;
}
interface IsectionProperty {
  isSavingLoading: boolean;
  isSavingShow: boolean;
  isUpdateShow: boolean;
  isNewLoading: boolean;
  isEditShow: boolean;
  isNavigator: boolean;
  isconform: boolean;
  isDisabled: boolean;
  patientDetails: IPatients | undefined;
}

interface CheckListItem {
  id: number;
  name: string;
  completed?: boolean;
}

interface JsonOtNotSurgeon {
  checkLists?: CheckListItem[];
}
const Hcs_ot_booking_confirmation_form_section = (props: IOtDetailsType) => {
  //const patientRef = React.useRef<PatientDetailsRefType>(null);
  const valueFontSize = "13px";
  const colunFontSize = "13px";
  const bookingRef = React.useRef<IBookingRef>(null);
  const assistantRef = React.useRef<IAssistant>(null);
  const surgeonRef = React.useRef<ISurgenRef>(null);
  const anesthesiaRef = React.useRef<IAnesthesia>(null);
  const [otRequestId, setOtRequestId] = React.useState(0);
  const [removeService, setRemoveService] = React.useState({
    isPopper: false,
    removeIndex: 0,
  });
  //const [abcde, setAbcde] = React.useState([]);

  const formMethods = useForm({});
  const {
    getValues,
    reset,
    handleSubmit,
    watch,
    setValue,
    formState: { isValid: fromIsValid },
  } = formMethods;
  type OtDetailsType = {
    ot_request_id: number;
    request_number: string;
  };

  // const [segmentProperties, setSegmentProperty] = React.useState({
  //   isDisable: false,
  //   isLoading: false,
  //   isSavingLoading: false,
  //   isconform: false,
  // });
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
    isconform: false,
    patientDetails: undefined,
  });
  const [otRequestDetail, setotRequestDetail] = React.useState<OtDetailsType>();

  //let otRequestDetails = JSON.parse(props?.otRequestDetails);

  const {
    isLoading: isConfirmationLoading,
    error: OtConfirmationError,
    data: ConfirmationList,
    isFetching: isConfirmationFetching,
    refetch: Confirmationre,
    isError: isConfirmationError,
  } = useQuery({
    queryKey: ["Confirmation"],

    queryFn: async () => {
      return await GetOtConfirmationDetailsEP(props?.ot_request_id);
    },
  });

  const {
    isLoading: isdetailsLoading,
    error: OtdetailsError,
    data: detailsList,
    isFetching: isdetailsFetching,
    refetch: dettailref,
    isError: isError,
  } = useQuery({
    queryKey: ["ot"],

    queryFn: async () => {
      return await GetOTDetailsEP(props?.request_number);
    },

    // enabled: !ConfirmationList?.data,
  });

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
      let formName = "hcs_ot_booking_confirmation_form";

      const res = await GetUserFormRuleEP(formName);

      if (res.data) {
        //return filteredData;
        return res.data[0];
      }
      return {};
    },
  });

  const segmentColValues:
    | IRegistrationFormTab
    | undefined = React.useMemo(() => {
    const segmentValues: IRegistrationFormTab = {};
    if (!isFormError && formData) {
      for (const [key, value] of Object.entries(formData)) {
        if (Array.isArray(value)) {
          for (const [key, value] of Object.entries(formData)) {
            if (Array.isArray(value)) {
              for (const f_tabs of value) {
                segmentValues[
                  (f_tabs.tab_internal_control_id as unknown) as "tba_ot_schedule"
                ] = f_tabs;

                for (const c_tabs of Object.entries(f_tabs)) {
                  var ccl = new Map();
                  if (Array.isArray(c_tabs[1])) {
                    for (const f_ccl of c_tabs[1]) {
                      ccl.set(f_ccl.column_internal_control_id, f_ccl);
                    }

                    segmentValues[
                      (f_tabs?.tab_internal_control_id as unknown) as "tba_ot_schedule"
                    ]!.columns = Object.fromEntries(ccl);
                  }
                }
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
  const handleGetpatientDetail = React.useCallback(
    async (vPatientData: IPatients) => {
      console.log("vPatientData", vPatientData);
      setSectionProperties((prev) => ({
        ...prev,
        patientDetails: vPatientData,
      }));
    },
    [sectionProperty],
  );
  const handleonpoperClose = () => {
    debugger;

    setRemoveService((prev) => ({ ...prev, isPopper: false, removeIndex: 0 }));
  };

  const handleOnSubheaderButtonClick = (flag: buttonCodes, value: string) => {
    if (flag == "SAVE") {
      validateInfo("SAVE");
    }

    if (flag === "NEW") {
      //clearAll("NEW")
    }
  };

  const validateInfo = async (btnName: string) => {
    //console.log("toast", showToast);

    //var patientDetails = await patientRef.current?.getData();
    setRemoveService({ ...removeService, isPopper: false, removeIndex: 0 });
    debugger;
    var bookingDetails: any = await bookingRef.current?.getData();

    var surgeonDetails = await surgeonRef.current?.getData();

    var assistantDetails = await assistantRef.current?.getData();
    var anesthesiaDetails = await anesthesiaRef.current?.getData();

    const json_ot_booking_schedule: any = {
      data: {
        patient_id: detailsList?.data.patient_id,
        patient_encounter_id: detailsList?.data?.patient_encounter_id,
        billing_header_id: detailsList?.data?.billing_header_id,
        operation_descriptions: "test",
        org_id: 4,
        ot_use_description: "test",
        installation_id: 1,
        user_id: 1,
        ot_use_id: ConfirmationList?.data?.ot_use_id ?? null,
        ot_request_id: props?.ot_request_id,
        approval_flag: btnName == "SAVE" ? "Pending" : "Approved",
        ...bookingDetails,
      },
    };

    //delete json_ot_booking_schedule.checkLists;
    delete json_ot_booking_schedule.add_point;
    delete json_ot_booking_schedule.item_id;

    const json_ot_not_surgeon: any = {
      checkLists: bookingDetails?.checkLists,
    };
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
    // if (json_ot_booking_surgeon?.consultationList[0] == undefined) {
    //   toast.warning(` Surgeon List   not blank`);
    //   return;
    // }
    // if (json_ot_booking_anesthesia?.AnesthesiaList[0] == undefined) {
    //   toast.warning(` Anesthesia List   not blank`);
    //   return;
    // }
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

    // let otRequestDetailss: = JSON.stringify(json_ot_booking_schedule);

    const requesty = {
      json_ot_booking_schedule: JSON.stringify(json_ot_booking_schedule),
      json_ot_booking_surgeon: JSON.stringify(
        json_ot_booking_surgeon?.consultationList,
      ),
      json_ot_booking_assistant: JSON.stringify(
        json_ot_booking_assistant?.assistantList,
      ),
      json_ot_booking_anesthesia: JSON.stringify(
        json_ot_booking_anesthesia?.AnesthesiaList,
      ),

      json_ot_booking_notes: JSON.stringify(json_ot_not_surgeon?.checkLists),

      status: true,
      user_id: 1,
      session_id: "kjgjgbjk",
      language_id: 2,
      location_id: 1,
      installation_id: 1,
      org_id: 5,
    };

    try {
      if (btnName == "SAVE") {
        setSectionProperties((prev) => ({ ...prev, isSavingLoading: true }));
      } else {
        setSectionProperties((prev) => ({ ...prev, isconform: true }));
      }

      await InsertUpdateConfirmationEP(requesty).then(async (res) => {
        if (res.action == "success") {
          let action = res.action;
          ///  let message = JSON.parse(res.message);
          Confirmationre();
          dettailref();
          setSectionProperties((prev) => ({
            ...prev,
            isSavingLoading: false,
            isSavingShow: false,
            isEditShow: true,
            isDisabled: true,
            isUpdateShow: false,
          }));
          toast[action as "success"](res.title);
        } else {
          toast.error(
            //"Somethig went wrong. Please try Again.111",
            res.title,
          );
        }

        // setSectionProperties((prev) => ({ ...prev, isSavingLoading: false, isSavingShow: true, isEditShow: true, isDisabled: true, isUpdateShow: false }))
        setSectionProperties((prev) => ({
          ...prev,
          isconform: false,
          isSavingLoading: false,
        }));
      });
    } catch (error) {
      setSectionProperties((prev) => ({ ...prev, isSavingLoading: false }));
      setSectionProperties((prev) => ({ ...prev, isconform: false }));
      toast.error("Somethig went wrong. Please try Again");
    }
  };

  React.useEffect(() => {
    if (ConfirmationList?.data?.ot_use_id > 0) {
      debugger;

      setSectionProperties((prev) => ({
        ...prev,
        isSavingShow: false,
        isEditShow:
          ConfirmationList?.data?.checkin_date_time == null ? true : false,
        isDisabled: true,
      }));
    } else {
      setSectionProperties((prev) => ({
        ...prev,
        isSavingShow: true,
        isEditShow: false,
        isDisabled: false,
      }));
    }
  }, [ConfirmationList?.data]);

  const handleEdit = () => {
    setSectionProperties((prev) => ({
      ...prev,
      isUpdateShow: true,
      isEditShow: false,
      isDisabled: false,
    }));
  };
  const getPermission = React.useMemo(() => {
    return {
      add_allowed: props?.userPermission?.add_allowed ?? false,
      update_allowed: props?.userPermission?.update_allowed ?? false,
      delete_allowed: props?.userPermission?.delete_allowed ?? false,
      print_allowed_allowed: props?.userPermission?.print_allowed ?? false,
    };
  }, [props?.userPermission]);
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

    //PLACEMENTS
  ]);

  console.log("removeService", removeService?.isPopper);
  console.log("detailsList", detailsList);
  // if (isFormLoading === true && isFormError === false) {
  //   return (
  //     <Loader1
  //       msg={isFormLoading === true ? "Loading..." : "Checking.."}
  //     ></Loader1>
  //   );
  // }
  console.log("ANESTHE1", detailsList?.data?.ANESTHE);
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
                      display: "flex",
                      flexDirection: "row",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    {/* {ProcessDayDetailsList?.data?.ot_status && ( */}
                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "flex-end",
                        alignItems: "flex-end",
                        width: "50%",
                      }}
                    >
                      <Typography sx={{ ...CSSListTextStyleTitle1 }} noWrap>
                        Status:{" "}
                      </Typography>
                      <Typography
                        sx={{
                          color:
                            ConfirmationList?.data?.status_flag === "Approved"
                              ? "green"
                              : "black",
                          fontWeight: "bold",
                          fontSize: "12px",
                          ml: 1,
                        }}
                      >
                        {ConfirmationList?.data?.status_flag === "Approved"
                          ? "APPROVED"
                          : "PENDING"}
                      </Typography>
                    </Box>
                    {/* )} */}

                    <Stack
                      sx={{
                        flexDirection: "row",
                        justifyContent: "space-between",
                        alignItems: "flex-end",
                      }}
                    >
                      <ButtonContainer
                        P_label={
                          segmentColValues?.tab_ot_confirmation_form_sub_header
                            ?.tab_display_name_1
                        }
                        P_ButtonSet={{
                          isSaveandNewVisible: false,
                          isNewLoading: sectionProperty.isNewLoading,
                          isSaveVisible:
                            sectionProperty?.isSavingShow &&
                            getPermission?.add_allowed,
                          isSaveLoading: sectionProperty?.isSavingLoading,
                        }}
                        handleOnSubheaderButtonClick={
                          handleOnSubheaderButtonClick
                        }
                      >
                        {sectionProperty?.isUpdateShow &&
                          getPermission?.update_allowed && (
                            <Button
                              onClick={() => validateInfo("SAVE")}
                              size="sm"
                              loading={Boolean(sectionProperty.isSavingLoading)}
                              //variant="soft"
                              //color="primary"
                              // startDecorator={<SaveIcon sx={{ ...iconSize_15px }} />}
                              startDecorator={
                                <SystemUpdateAltIcon
                                  sx={{ ...iconSize_15px }}
                                />
                              }
                            >
                              {"Update"}
                            </Button>
                          )}

                        {sectionProperty?.isEditShow && (
                          <Button
                            onClick={() => handleEdit()}
                            size="sm"
                            loading={Boolean(sectionProperty.isSavingLoading)}
                            //variant="soft"
                            //color="primary"
                            // startDecorator={<SaveIcon sx={{ ...iconSize_15px }} />}
                            startDecorator={
                              <BorderColorIcon sx={{ ...iconSize_15px }} />
                            }
                          >
                            {"Edit"}
                          </Button>
                        )}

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
                            <ThumbUpAltIcon sx={{ ...iconSize_15px }} />
                          }
                        >
                          {"Confirm"}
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
                                    left: "50%",
                                  }}
                                />
                                <CardContent orientation="vertical">
                                  <Typography level="body-sm">
                                    {"Are you sure to Conform ?"}
                                  </Typography>
                                </CardContent>
                                <CardActions
                                  sx={{
                                    display: "flex",
                                    justifyContent: "flex-end",
                                  }}
                                >
                                  <Button
                                    size="sm"
                                    // onClick={() =>
                                    //   setRemoveService({ ...removeService, isPopper: false })
                                    // }
                                    onClick={handleonpoperClose}
                                  >
                                    No
                                  </Button>

                                  <Button
                                    size="sm"
                                    onClick={() => validateInfo("Confirm")}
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
                  </Stack>
                </ActionContainer>
              </ErrorBoundary>

              <Grid
                container
                sx={{
                  ...containerSpacing1CSS,
                  visibility: isFormLoading ? "hidden" : "visible",
                }}
              >
                {/* <Grid xs={12} sm={12} md={12}>
                  <LayoutSet1
                    title={`Request Number # : ${props.request_number ?? ''}`}>
                    <Hcs_ot_booking_confirmation_form_patient_ot_details_segment
                      otRequestDetail={detailsList?.data}
                    ></Hcs_ot_booking_confirmation_form_patient_ot_details_segment>
                  </LayoutSet1>

                </Grid> */}

                {detailsList?.data?.patient_encounter_id ? (
                  <Grid xs={12}>
                    <LayoutSet2
                      title={
                        Number(sectionProperty?.patientDetails?.patient_id) > 0
                          ? detailsList?.data?.full_name_salutation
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
                              {sectionProperty?.patientDetails?.bed_number && (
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

                              {sectionProperty?.patientDetails?.doctor_name && (
                                <>
                                  {" | "}
                                  <Tooltip
                                    arrow
                                    title={"Primary Doctor Name ( Deparment )"}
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
                          gender={sectionProperty?.patientDetails?.gender ?? ""}
                        ></OtwidgetIcon>
                      }
                    >
                      <Fds_patient_admitted_details_segment1
                        patient_id={detailsList?.data?.patient_id ?? 0}
                        patient_encounter_id={
                          detailsList?.data?.patient_encounter_id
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
                                    detailsList?.data?.gender_code ===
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
                              {sectionProperty?.patientDetails && (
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
                                    {` ${detailsList?.data
                                      ?.full_name_salutation ?? ""}`}
                                  </Typography>
                                </React.Fragment>
                              )}
                            </Stack>
                          </Grid>
                        </Grid>
                      }
                      subtitle={
                        <Grid container about="subgrid">
                          {/* {detailsList?.data?.bill_category_code && ( */}
                          <Grid xs={12} sm={12} md={12}>
                            <Stack
                              direction="row"
                              alignItems="center"
                              gap={0.5}
                            >
                              <Typography sx={CSSListTextStyleTitle1}>
                                {`${detailsList?.data?.bill_category_code ??
                                  "OPD"} | ${detailsList?.data?.ssn_number ??
                                  ""}`}
                              </Typography>
                            </Stack>
                          </Grid>
                          {/* )} */}
                        </Grid>
                      }
                    >
                      <Fds_patient_registration_details_segment2
                        patient_id={detailsList?.data?.patient_id ?? 0}
                        handleGetpatientDetail={handleGetpatientDetail}
                      ></Fds_patient_registration_details_segment2>
                    </LayoutSet2>
                  </Grid>
                )}
                <Grid xs={12}>
                  <LayoutSet2
                    title={
                      <Grid container sx={{ display: "flex", flexGrow: 1 }}>
                        <Grid xs={12} sm={12} md={12}>
                          <Stack direction="row" alignItems="center" gap={0.5}>
                            <Tooltip title={""}>
                              <Typography>{"OT Details"}</Typography>
                            </Tooltip>
                            <Divider orientation="vertical"></Divider>

                            <Typography
                              sx={CSSListTextStyleTitle1}
                              startDecorator={
                                <NumbersIcon sx={{ ...iconSize_13px }} />
                              }
                              noWrap
                            >
                              {" "}
                              {"Request"}
                            </Typography>

                            <Typography sx={CSSListTextStyleTitle1}>
                              {":"}
                            </Typography>
                            <Typography sx={CSSListTextStyleTitle1}>
                              {detailsList?.data?.request_number}
                            </Typography>
                          </Stack>
                        </Grid>
                      </Grid>
                    }
                    subtitle={
                      <Grid
                        spacing={3}
                        container
                        sx={{
                          justifyContent: "space-between",
                        }}
                      >
                        <Grid xs={6} sm={5} sx={{ display: "flex" }}>
                          <Stack
                            direction="row"
                            alignItems="center"
                            spacing={0.5}
                          >
                            <Tooltip
                              title="Requested Date"
                              placement="top-start"
                            >
                              <Stack
                                direction="row"
                                alignItems="center"
                                spacing={0.5}
                              >
                                <Typography
                                  sx={CSSListTextStyleTitle1}
                                  startDecorator={
                                    <EventIcon
                                      sx={{
                                        ...iconSize_13px,
                                      }}
                                    />
                                  }
                                  noWrap
                                >
                                  {"Requested Date"}
                                </Typography>
                                <Typography
                                  fontWeight={"bold"}
                                  sx={CSSListTextStyleTitle1}
                                >
                                  :
                                </Typography>
                              </Stack>
                            </Tooltip>
                            <Typography noWrap sx={CSSListTextStyleTitle1}>
                              {detailsList?.data?.booking_date}
                            </Typography>
                          </Stack>
                        </Grid>

                        <Grid xs={6} sm={7} sx={{ display: "flex" }}>
                          {ConfirmationList?.data && (
                            <Stack
                              direction="row"
                              //alignItems="center"
                              spacing={0.5}
                            >
                              <Typography
                                sx={{ ...CSSToolbarTextStyleTitle1 }}
                                noWrap
                              >
                                {"Schedule OT Date"}
                              </Typography>
                              <Typography sx={{ ...CSSToolbarTextStyleTitle1 }}>
                                :
                              </Typography>
                              <Typography
                                sx={{ ...CSSToolbarTextStyleTitle1 }}
                                noWrap
                              >
                                {` ${ConfirmationList?.data?.use_data_from1}  |`}
                              </Typography>

                              <Typography
                                sx={{ ...CSSToolbarTextStyleTitle1 }}
                                noWrap
                              >
                                {"End Date"}
                              </Typography>
                              <Typography sx={{ ...CSSToolbarTextStyleTitle1 }}>
                                :
                              </Typography>
                              <Typography
                                sx={{ ...CSSToolbarTextStyleTitle1 }}
                                noWrap
                              >
                                {` ${ConfirmationList?.data?.use_data_to2}`}
                              </Typography>
                            </Stack>
                          )}
                        </Grid>
                      </Grid>
                    }
                  >
                    <Hcs_ot_details_template_segment
                      ot_request_id={props.ot_request_id ?? ""}
                      request_number={props.request_number ?? ""}
                      isConfirmationFetchingt={isConfirmationFetching}
                    ></Hcs_ot_details_template_segment>
                  </LayoutSet2>
                </Grid>

                <Grid xs={12}>
                  {segmentColValues?.tba_ot_schedule?.tab_visibility && (
                    <LayoutSet1
                      title={
                        segmentColValues?.tba_ot_schedule?.tab_display_name_1
                      }
                      sx={{ height: "auto" }}
                    >
                      <Grid
                        container
                        rowGap={1.5}
                        columnSpacing={0.5}
                        display={"flex"}
                        justifyContent={"space-between"}
                      >
                        <Grid
                          md={12}
                          xs={12}
                          sm={12}
                          sx={{
                            ...(sectionProperty?.isDisabled && {
                              //opacity: 0.5,
                              pointerEvents: "none",
                            }),
                          }}
                        >
                          <Hcs_ot_booking_confirmation_form__Schedule_segment
                            performing_method_ids={
                              ConfirmationList?.data == null
                                ? detailsList?.data?.performing_method_id
                                : ConfirmationList?.data?.performing_method_id
                            }
                            procedure_name={
                              ConfirmationList?.data == null
                                ? detailsList?.data?.procedure_name
                                  ? detailsList?.data?.procedure_name
                                  : null
                                : {
                                    item_id:
                                      ConfirmationList?.data?.Procedure_id,
                                    item_name:
                                      ConfirmationList?.data?.procedure_name,
                                  }
                            }
                            ot_ddl={ConfirmationList?.data?.ot_id}
                            // Procedure_id={detailsList?.data?.Procedure_id}
                            procedure_department_id={
                              ConfirmationList?.data == null
                                ? detailsList?.data?.procedure_department_id
                                : ConfirmationList?.data
                                    ?.procedure_department_id
                            }
                            dt_expected_date={
                              ConfirmationList?.data == null
                                ? detailsList?.data?.booking_date1
                                : ConfirmationList?.data?.use_date_from
                            }
                            dt_expected_end={
                              ConfirmationList?.data == null
                                ? detailsList?.data?.booking_date1
                                : ConfirmationList?.data?.use_date_to
                            }
                            expected_start_time={
                              ConfirmationList?.data == null
                                ? detailsList?.data?.booking_time
                                : ConfirmationList?.data?.use_time_from
                            }
                            expected_end_time={
                              ConfirmationList?.data == null
                                ? ""
                                : ConfirmationList?.data?.use_time_to
                            }
                            columnRules={segmentColValues?.tba_ot_schedule}
                            ref={bookingRef}
                          ></Hcs_ot_booking_confirmation_form__Schedule_segment>
                        </Grid>
                      </Grid>
                    </LayoutSet1>
                  )}
                  <Divider>
                    <Chip variant="soft" color="primary" size="sm">
                      {"OT Team"}{" "}
                    </Chip>
                  </Divider>
                </Grid>

                {segmentColValues?.tba_ot_surgeon?.tab_visibility && (
                  <Grid
                    md={4}
                    xs={12}
                    sm={12}
                    sx={{
                      ...(sectionProperty?.isDisabled && {
                        //opacity: 0.5,
                        pointerEvents: "none",
                      }),
                    }}
                  >
                    <Hcs_ot_booking_confirmation_form_consultation_segment
                      consultation={
                        ConfirmationList?.data?.DOC
                          ? ConfirmationList?.data?.DOC
                          : detailsList?.data?.DOC
                          ? detailsList.data.DOC
                          : []
                      }
                      ref={surgeonRef}
                      columnRules={segmentColValues?.tba_ot_surgeon}
                    ></Hcs_ot_booking_confirmation_form_consultation_segment>
                  </Grid>
                )}

                {segmentColValues?.tba_anesthesia?.tab_visibility && (
                  <Grid
                    md={4}
                    xs={12}
                    sm={12}
                    sx={{
                      ...(sectionProperty?.isDisabled && {
                        //opacity: 0.5,
                        pointerEvents: "none",
                      }),
                    }}
                  >
                    <Hcs_ot_booking_confirmation_form_anesthesia_segment
                      anesthesia={
                        ConfirmationList?.data?.ANESTHE
                          ? ConfirmationList?.data?.ANESTHE
                          : detailsList?.data?.ANESTHE
                          ? detailsList?.data?.ANESTHE
                          : []
                      }
                      ref={anesthesiaRef}
                      columnRules={segmentColValues?.tba_anesthesia}
                    ></Hcs_ot_booking_confirmation_form_anesthesia_segment>
                  </Grid>
                )}

                {segmentColValues?.tba_ot_assistant?.tab_visibility && (
                  <Grid
                    md={4}
                    xs={12}
                    sm={12}
                    sx={{
                      ...(sectionProperty?.isDisabled && {
                        //opacity: 0.5,
                        pointerEvents: "none",
                      }),
                    }}
                  >
                    <Hcs_ot_booking_confirmation_form_assistant_segment
                      assistant={
                        ConfirmationList?.data?.NUR
                          ? ConfirmationList?.data?.NUR
                          : detailsList?.data?.NUR
                          ? detailsList?.data?.NUR
                          : []
                      }
                      ref={assistantRef}
                      columnRules={segmentColValues?.tba_ot_assistant}
                    ></Hcs_ot_booking_confirmation_form_assistant_segment>
                  </Grid>
                )}
              </Grid>
              {isFormLoading && (
                <Loader1
                  msg={isFormLoading === true ? "Loading..." : "Checking.."}
                ></Loader1>
              )}
            </Stack>

            {/* <NavigatorContainer   >
    <ErrorBoundary fallback={<div>Something went wrong...!</div>}>
        <Hcs_ot_booking_request_navigator_segment onHandleItemClick={onHandleItemClick}
            sectionProperty={sectionProperty.isNavigator}
        >
        </Hcs_ot_booking_request_navigator_segment>
    </ErrorBoundary>
</NavigatorContainer> */}
          </Stack>
        )}
      </FormProvider>
    </React.Fragment>
  );
};
export default React.memo(Hcs_ot_booking_confirmation_form_section);
