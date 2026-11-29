"use client";
import {
  Box,
  CircularProgress,
  Divider,
  Grid,
  Tooltip,
  Typography,
} from "@mui/joy";
import React from "react";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import {
  Button,
  Stack,
  Tab,
  TabList,
  TabPanel,
  Tabs,
  tabClasses,
} from "@mui/joy";

import Hcs_ot_schedule_form_messaging_segment from "./hcs_ot_process_day_messaging_segment";
import SaveIcon from "@mui/icons-material/Save";
import { useSearchParams } from "next/navigation";
import Hcs_ot_schedule_form_patient_ot_details_segment from "./hcs_ot_process_day_patient_booking_details_segment";
import Hcs_ot_booking_confirmation_form_anesthesia_segment from "../hcs_ot_booking_confirmation_form/hcs_ot_booking_confirmation_form_anesthesia_segment";
import Hcs_ot_booking_confirmation_form_assistant_segment from "../hcs_ot_booking_confirmation_form/hcs_ot_booking_confirmation_form_assistant_segment";
import Hcs_ot_booking_confirmation_form_consultation_segment from "../hcs_ot_booking_confirmation_form/hcs_ot_booking_confirmation_form_consultation_segment";
import { iconSize_15px } from "@acutech_appearance/iconSize";
import { GetOTDetailsEP } from "@acutech_WEP_FORMS/HCS/hcs_ot_requestWEB/hcs_ot_requestWEB";
import { GetOtConfirmationDetailsEP } from "@acutech_WEP_FORMS/HCS/hcs_ot_usesWEB/hcs_ot_usesWEB";
import { useQuery } from "@tanstack/react-query";
import LayoutSet2 from "../../../../_Layouts/LayoutSet2";
import ReplayIcon from "@mui/icons-material/Replay";
import PersonIcon from "@mui/icons-material/Person";

//import { Tooltip } from "@mui/material";
import { People } from "@mui/icons-material";
import EventIcon from "@mui/icons-material/Event";
import { iconSize_13px } from "@acutech_appearance/iconSize";
import Hcs_ot_schedule_form_patient_details_segment from "./hcs_ot_process_day_patient_details_segment";
import Hcs_ot_schedule_form_ot_details_segment from "./hcs_ot_process_day_ot_details_segment";
import { v4 as uuidv4 } from "uuid";
// import LayoutSet2 from '../../../../_Layouts/LayoutSet2';
import NumbersIcon from "@mui/icons-material/Numbers";

import Hcs_ot_process_day_pre_ot_segment from "./hcs_ot_process_day_pre_ot_segment";
import Hcs_ot_process_day_patient_history_segment from "./hcs_ot_process_day_patient_history_segment";
import Hcs_ot_process_day_post_ot_segment from "./hcs_ot_process_day_post_ot_segment";
import Hcs_ot_process_day_during_ot_segment from "./hcs_ot_process_day_during_ot_segment";
import Hcs_ot_process_day_billable_services_segment from "./hcs_ot_process_day_billable_services_segment";
import {
  GetOtProcessDayDetailsEP,
  InsertUpdateOtProcessDayEP,
} from "@acutech_WEP_FORMS/HCS/hcs_ot_process_dayWEB/hcs_ot_process_dayWEB";
import { toast } from "react-toastify";
import { GetUserFormRuleEP } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/SYM_FormsRulesWEB";
import {
  containerSpacing1CSS,
  CSSListTextStyleTitle1,
  CSSToolbarTextStyleTitle1,
  headerBoxFluid1CSS,
} from "@acutech_appearance/customStyle";
import { FormProvider, useForm } from "react-hook-form";

import ActionContainer from "@acutech_CONTAINTER/ActionContainer";
import ButtonContainer, {
  buttonCodes,
} from "@acutech_CONTAINTER/ButtonContainer";
import { ErrorBoundary } from "react-error-boundary";
import Fds_patient_admitted_details_segment1 from "@acutech_modules/FDS/fds_templates/fds_patient_admitted_details_segment1";
import Fds_patient_registration_details_segment2 from "@acutech_modules/FDS/fds_templates/fds_patient_registration_details_segment2";
import Hcs_ot_details_template_segment from "../hcs_templates/hcs_ot_details_template_segment";
import { checkIFNotNullANDNotEmpty } from "@acutech_utils/appConstants";
import Image from "next/image";
import { GetAllBillingItemsWithUomEP } from "@acutech_WEP_GLOBAL/IMS/ims_itemsWEB/ims_itemsWEB";

import { IBillingItemWithUom } from "./dexie_ot_req_hooks/Iuse_ot_Reqitems";
import { SVG_Female_Icon, SVG_Male_Icon } from "../../../_Svgs/CustomSvg";
import Loader1 from "../../../../_Layouts/Loader1";
import { Use_ot_ReqItems } from "./dexie_ot_req_hooks/use_ot_ReqItems";
import { OtwidgetIcon } from "../hcs_ot_booking_request_form/hcs_ot_custom_patient_details_segments";
import { IPermissionData } from "@acutech_WEP_GLOBAL/SYM/sym_user_permissionsWEB/Isym_user_permissionsWEB";

type OtDetailsType = {
  ot_request_id: number;
  request_number: string;
};

type OtDetailsRefType = {
  bindData(data: JSON): boolean;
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
type IpreOt = {
  getData(): JSON;
  crearAll(): boolean;
};
type IduringOt = {
  getData(): JSON;
  crearAll(): boolean;
};
type IpostOt = {
  getData(): JSON;
  crearAll(): boolean;
};
type Ibill = {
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
export type ISegmentColumn = {
  txt_admission_number: ISegmentColumnValue;

  lbl_booking_details: ISegmentColumnValue;
  lbl_patient_details: ISegmentColumnValue;

  lib_doctor_details: ISegmentColumnValue;
  //tba_ot_assistant
  lib_assistant_details: ISegmentColumnValue;
  // tba_anesthesia
  lib_anesthesia_details: ISegmentColumnValue;
  // tba_ot_procedures
  // tba_pre_ot: ISegmentColumnValue,
  //tba_during_ot: ISegmentColumnValue,
  dt_checkin_date_time: ISegmentColumnValue;
  dt_checkin_time: ISegmentColumnValue;
  txt_pre_ot_patient_condition: ISegmentColumnValue;
  dt_start_date: ISegmentColumnValue;
  dt_start_time: ISegmentColumnValue;
  txt_delay_reason: ISegmentColumnValue;
  tba_post_ot: ISegmentColumnValue;
  dt_end_date: ISegmentColumnValue;
  dt_end_Time: ISegmentColumnValue;
  txt_post_ot_patient_condition: ISegmentColumnValue;
  //tba_pre_ot_Pathology: ISegmentColumnValue,
  // tba_pre_ot_radiology: ISegmentColumnValue,
  // tba_checklist: ISegmentColumnValue,
  tba_billable_services: ISegmentColumnValue;
  ddl_category: ISegmentColumnValue;
  ddl_department: ISegmentColumnValue;
  ddl_doctor: ISegmentColumnValue;
  atc_Item_name: ISegmentColumnValue;
  ddl_request_to: ISegmentColumnValue;
  ddl_qty: ISegmentColumnValue;
  txt_price: ISegmentColumnValue;
  txt_line_amt: ISegmentColumnValue;
  txt_notes: ISegmentColumnValue;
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
interface IsectionProperty {
  isSavingLoading: boolean;
  isSavingShow: boolean;
  isUpdateShow: boolean;
  isNewLoading: boolean;
  isEditShow: boolean;
  isNavigator: boolean;
  isconform: boolean;
  isDisabled: boolean;
  patientDetails: any;
  isOT_teamshow: boolean;
}
interface NoteItem {
  ot_use_check_list_id: number;
  sequence_no: number;
  checked_list_master_id: number;
  text: string;
  category_code: string;
}
interface IProps {
  userPermission: IPermissionData | undefined;
  otRequestDetails?: any;
}
const Hcs_ot_process_day_section = (props: IProps) => {
  const calenderRef = React.useRef(null);
  const otDetailsRef = React.useRef<OtDetailsRefType>(null);
  const patientRef = React.useRef<PatientDetailsRefType>(null);
  const searchParams = useSearchParams();
  const anesthesiaRef = React.useRef<IAssistant>(null);
  const surgeonRef = React.useRef<ISurgenRef>(null);
  const assistantRef = React.useRef<IAnesthesia>(null);
  const preOtRef = React.useRef<IpreOt>(null);
  const duringOtRef = React.useRef<IduringOt>(null);
  const postRef = React.useRef<IpostOt>(null);
  const bilRef = React.useRef<Ibill>(null);

  console.log("props121t", props);
  const [segmentProperties, setSegmentProperty] = React.useState({
    // patient_encounter_id: 0,
    // patient_id: 0,
    // admin_number: "",
    isloading: false,
    //isvisible: false,
    total_quantity: 0,
    total_count: 0,
  });

  const useOTReqItem = Use_ot_ReqItems();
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
    patientDetails: {},
    isOT_teamshow: false,
  });
  const [otRequestDetail, setotRequestDetail] = React.useState<
    OtDetailsType | any
  >();
  const [otRequestId, setotRequestId] = React.useState<OtDetailsType | any>();
  const [ssn, setSSN] = React.useState<OtDetailsType | any>();
  var search = searchParams.get("OtRequestDetails");

  console.log("search", search);

  // if (search == null) {
  //   const OtRequestDetails = JSON.stringify(props?.otRequestDetails);
  //   search = OtRequestDetails;
  //   console.log("search1", search);
  // }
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
  const {
    isLoading: isFormLoading,
    error: formError,
    data: formData,
    isFetching: isFormFetching,

    isRefetching: isFormRefetching,
    refetch: formref,
    isError: isFormError,
  } = useQuery({
    queryKey: ["process_day"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      let formName = "hcs_ot_process_day_form";

      const res = await GetUserFormRuleEP(formName);

      if (res.data) {
        return res.data[0];
      }
      return {};
    },
  });

  const segmentColValues: any = React.useMemo(() => {
    const segmentValues: any = {};
    if (!isFormError && formData) {
      for (const [key, value] of Object.entries(formData)) {
        if (Array.isArray(value)) {
          for (const f_tabs of value) {
            segmentValues[f_tabs.tab_internal_control_id] = f_tabs;

            for (const c_tabs of Object.entries(f_tabs)) {
              var ccl = new Map();
              if (Array.isArray(c_tabs[1])) {
                for (const f_ccl of c_tabs[1]) {
                  ccl.set(f_ccl.column_internal_control_id, f_ccl);
                }

                segmentValues[
                  f_tabs.tab_internal_control_id
                ].columns = Object.fromEntries(ccl);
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

  React.useEffect(() => {
    if (search) {
      let otRequestDetailParam: OtDetailsType = JSON.parse(search);

      if (otRequestDetailParam) {
        //setotRequestDetail(otRequestDetailParam);
        getOtDetails(otRequestDetailParam?.request_number);
        setotRequestId(otRequestDetailParam?.ot_request_id);
      }
    }
  }, [search]);
  const handleGetpatientDetail = React.useCallback(
    async (vPatientData: any) => {
      console.log("vPatientData", vPatientData);
      setSectionProperties((prev) => ({
        ...prev,
        patientDetails: vPatientData,
      }));
    },
    [sectionProperty],
  );
  const handleOnAddTeams = React.useCallback(
    async (isShow: boolean) => {
      //console.log("vPatientData", vPatientData)
      debugger;
      setSectionProperties((prev) => ({
        ...prev,
        isOT_teamshow: !prev.isOT_teamshow,
      }));
    },
    [sectionProperty],
  );

  const {
    isLoading: isBillingItemsLoading,
    error: error,
    data: RequisitionItemList,
    isFetching: isBillingItemsFetching,
    isError: isBillingItemsError,
  } = useQuery({
    queryKey: ["GetAllBillingItemsWithUom"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      //setSegmnetProperties({ ...segmentProperties, isItemLoading: true })
      return await GetAllBillingItemsWithUomEP(0, "", true, 5, 1);
    },
  });

  React.useEffect(() => {
    setItemToBillingItemDb();
  }, [RequisitionItemList]);

  const setItemToBillingItemDb = async () => {
    const itemCount = await useOTReqItem?.countOTReqItems();
    console.log("itemCount", itemCount);

    if (itemCount > 0) {
      await useOTReqItem?.clearOTReqItems();
    }

    if (RequisitionItemList?.data) {
      const res = await useOTReqItem?.addOTReqItems(
        RequisitionItemList?.data as IBillingItemWithUom[],
      );
      console.log("res", res);
    } else {
      useOTReqItem?.addOTReqItems([]);
    }

    // setSegmnetProperties({ ...segmentProperties, isItemLoading: false })
  };
  const getOtDetails = async (request_number: string) => {
    let otDetails = await GetOTDetailsEP(request_number);

    setotRequestDetail(otDetails);
    if (otDetails?.data?.ssn_number) {
      setSSN(otDetails?.data?.ssn_number);
    } else {
      var index = otDetails?.data?.admission_number?.indexOf("/");
      var end = otDetails?.data?.admission_number.length;
      var ssn_number = otDetails?.data?.admission_number.slice(0, index);
      setSSN(ssn_number);
    }
  };

  const {
    isLoading: isProcessDayDetailsLoading,
    error: OtProcessDayDetailsError,
    data: ProcessDayDetailsList,
    isFetching: isProcessDayDetailsFetching,
    isError: isProcessDayDetailsonError,
    refetch: ProcessDayDetailsref,
  } = useQuery({
    queryKey: ["ProcessDayDetails"],
    enabled: otRequestId != undefined || otRequestId != null,
    queryFn: async () => {
      return await GetOtProcessDayDetailsEP(otRequestId);
    },
  });

  console.log("ProcessDayDetailsList", ProcessDayDetailsList);

  const {
    isLoading: isConfirmationLoading,
    error: OtConfirmationError,
    data: ConfirmationList,
    isFetching: isConfirmationFetching,
    isError: isConfirmationError,
    refetch: ConfirmationListref,
  } = useQuery({
    queryKey: ["Confirmation"],
    enabled: otRequestId != undefined || otRequestId != null,
    queryFn: async () => {
      return await GetOtConfirmationDetailsEP(otRequestId);
    },
  });
  const [groupedCheckList, setGroupedCheckList] = React.useState<
    Record<string, NoteItem[]>
  >({});

  React.useEffect(() => {
    const notelist = otRequestDetail?.data?.NOTELIST;
    if (notelist && Array.isArray(notelist)) {
      const grouped = notelist.reduce((acc, note) => {
        const category = note.category_code;
        if (!acc[category]) {
          acc[category] = [];
        }
        acc[category].push(note);
        return acc;
      }, {} as Record<string, NoteItem[]>);

      setGroupedCheckList(grouped);
    }
  }, [otRequestDetail?.data?.NOTELIST]);
  const handleOnSubheaderButtonClick = (flag: buttonCodes, value: string) => {
    if (flag == "SAVE") {
      progressInfo();
    }

    if (flag === "NEW") {
      //clearAll("NEW")
    }
  };

  const progressInfo = async () => {
    debugger;

    var anesthesiarefDetails = await anesthesiaRef.current?.getData();
    var surgeonrefDetails = await surgeonRef.current?.getData();
    if (
      (surgeonrefDetails === undefined || surgeonrefDetails === null) &&
      sectionProperty?.isOT_teamshow === true
    ) {
      return;
    }

    var assistantrefDetails = await assistantRef.current?.getData();
    var preotrefDetails = await preOtRef.current?.getData();
    var duringrefDetails = await duringOtRef.current?.getData();
    var posttrefDetails = await postRef.current?.getData();
    debugger;
    var billrefDetails = await bilRef.current?.getData();
    console.log("billrefDetails", billrefDetails);
    console.log("billrefDetails", posttrefDetails);
    console.log("billrefDetails", duringrefDetails);
    console.log("billrefDetails", preotrefDetails);
    console.log("billrefDetails", anesthesiarefDetails);

    const json_ot_booking_surgeon: any = {
      ...(surgeonrefDetails ?? { consultationList: "[]" }),
    };
    const json_ot_booking_anesthesia: any = {
      ...(anesthesiarefDetails ?? { AnesthesiaList: "[]" }),
    };
    const json_ot_booking_assistant: any = {
      ...(assistantrefDetails ?? { assistantList: "[]" }),
      //  department_id: 1,
    };

    console.log("ConfirmationList", ConfirmationList);

    // if (json_ot_booking_surgeon?.consultationList[0] == undefined) {
    //     toast.warning(` Surgeon List   not blank`);
    //     return;
    // }
    // if (json_ot_booking_anesthesia?.AnesthesiaList[0] == undefined) {
    //     toast.warning(` Anesthesia List   not blank`);
    //     return;
    // }
    // if (json_ot_booking_assistant?.assistantList[0] == undefined) {
    //     toast.warning(`assistant List   not blank`);
    //     return;
    // }
    if (sectionProperty?.isOT_teamshow) {
      if (
        !json_ot_booking_anesthesia?.AnesthesiaList ||
        !Array.isArray(json_ot_booking_anesthesia?.AnesthesiaList) ||
        json_ot_booking_anesthesia?.AnesthesiaList === 0 ||
        json_ot_booking_anesthesia?.AnesthesiaList.every(
          (item: any) => item === undefined,
        )
      ) {
        toast.warning(`Anesthesia List is not blank`);
        return;
      }
      if (
        !json_ot_booking_assistant?.assistantList ||
        !Array.isArray(json_ot_booking_assistant?.assistantList) ||
        json_ot_booking_assistant?.assistantList === 0 ||
        json_ot_booking_assistant?.assistantList.every(
          (item: any) => item === undefined,
        )
      ) {
        toast.warning(`Assistant List is not blank`);
        return;
      }
    }
    console.log("otRequestDetail", otRequestDetail);
    const json_ot_process_day: any = [
      {
        ...(preotrefDetails ?? {}),
        ...(duringrefDetails ?? {}),
        ...(posttrefDetails ?? {}),
        ot_request_id: otRequestDetail.data?.ot_request_id,
        patient_id: otRequestDetail?.data?.patient_id,
        //  department_id: 1,
      },
    ];
    const json_ot_day_bill: any = {
      ...(billrefDetails ?? []),
    };
    // if (json_ot_day_bill?.billableLists[0] == undefined) {
    //     toast.warning(`billableLists List   not blank`);
    //     return;
    // }
    const Json_requisition_headers: any = {
      data: {
        patient_id: otRequestDetail?.data?.patient_id,
        patient_encounter_id: otRequestDetail?.data?.patient_encounter_id,
        billing_header_id: otRequestDetail?.data?.billing_header_id,
        ssn: otRequestDetail?.data?.ssn_number,
        admission_number: otRequestDetail?.data?.admission_number,
        requisition_header_id:
          ProcessDayDetailsList?.data?.requisition_header_id,
      },
    };
    console.log("json_ot_booking_surgeon", json_ot_booking_surgeon);
    console.log("json_ot_booking_anesthesia", json_ot_booking_anesthesia);
    console.log("json_ot_booking_assistant", json_ot_booking_assistant);
    console.log("json_ot_process_day", json_ot_process_day);
    console.log("json_ot_day_bill", json_ot_day_bill);

    const requesty = {
      json_ot_booking_surgeon: JSON.stringify(
        json_ot_booking_surgeon?.consultationList,
      ),
      json_ot_booking_assistant: JSON.stringify(
        json_ot_booking_assistant?.assistantList,
      ),
      json_ot_booking_anesthesia: JSON.stringify(
        json_ot_booking_anesthesia?.AnesthesiaList,
      ),
      json_ot_process_day: JSON.stringify(json_ot_process_day),
      json_ot_day_bill: JSON.stringify(json_ot_day_bill?.billableLists),
      Json_requisition_headers: JSON.stringify(Json_requisition_headers),

      status: true,
      user_id: 1,
      session_id: "1",
      language_id: 0,
      location_id: 0,
      installation_id: 0,
      org_id: 5,
    };

    try {
      setSegmentProperty((prev) => ({ ...prev, isloading: true }));

      await InsertUpdateOtProcessDayEP(requesty).then(async (res) => {
        if (res.action == "success") {
          let action = res.action;

          ProcessDayDetailsref();
          ConfirmationListref();
          setSegmentProperty((prev) => ({ ...prev, isloading: false }));
          toast[action as "success"](res?.title);
        } else {
          toast.error(
            //"Somethig went wrong. Please try Again.111",
            res.data.message,
          );
        }

        setSegmentProperty((prev) => ({ ...prev, isloading: false }));
      });
    } catch (error) {
      setSegmentProperty((prev) => ({ ...prev, isloading: false }));
      //setSegmentProperty({ ...segmentProperties, isSaving: false });
      toast.error("Somethig went wrong. Please try Again");
    }
  };
  const handleOnProcessDayDetailsref = React.useCallback(async (vData: any) => {
    ProcessDayDetailsref();
  }, []);
  const handleTotalQTY = React.useCallback(
    (vdata: { total_count: number; total_quantity: number }) => {
      setSegmentProperty({
        ...segmentProperties,
        total_count: vdata.total_count,
        total_quantity: vdata.total_quantity,
      });
    },
    [],
  );

  const getPermission = React.useMemo(() => {
    return {
      add_allowed: props?.userPermission?.add_allowed ?? false,
      update_allowed: props?.userPermission?.update_allowed ?? false,
      delete_allowed: props?.userPermission?.delete_allowed ?? false,
      print_allowed_allowed: props?.userPermission?.print_allowed ?? false,
    };
  }, [props?.userPermission]);

  ///setSegmentProperty((prev) => ({ ...prev, isloading: false }))

  // }
  if (isFormLoading === true && isFormError === false) {
    return (
      <Loader1
        msg={isFormLoading === true ? "Loading..." : "Checking.."}
      ></Loader1>
    );
  }

  // console.log("groupedCheckList", groupedCheckList);
  console.log("otRequestDetail", otRequestDetail);

  console.log("otSSN", otRequestDetail);
  console.log("groupedCheckList", groupedCheckList);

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
                  <Stack
                    sx={{
                      display: "flex",
                      flexDirection: "row",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    {ProcessDayDetailsList?.data?.ot_status && (
                      <Box
                        sx={{
                          display: "flex",
                          justifyContent: "flex-end",
                          alignItems: "flex-end",
                          width: "50%",
                        }}
                      >
                        <Typography sx={{ ...CSSListTextStyleTitle1 }} noWrap>
                          OT Status:{" "}
                        </Typography>
                        <Typography
                          sx={{
                            color:
                              ProcessDayDetailsList?.data?.ot_status ===
                              "STARTING"
                                ? "green"
                                : "red",
                            fontWeight: "bold",
                            fontSize: "12px",
                            ml: 1,
                          }}
                        >
                          {ProcessDayDetailsList?.data?.ot_status === "STARTING"
                            ? "STARTED"
                            : ProcessDayDetailsList?.data?.ot_status}
                        </Typography>
                      </Box>
                    )}

                    <Stack
                      sx={{
                        display: "flex",
                        flexDirection: "row",
                        justifyContent: "space-between",
                        alignItems: "flex-end",
                        width: "50%",
                        flexGrow: 1,
                      }}
                    >
                      <Box about="fluidbox" sx={headerBoxFluid1CSS}></Box>

                      <ButtonContainer
                        P_label={
                          segmentColValues?.tab_employee_master_form_sub_header
                            ?.tab_display_name_1
                        }
                        P_ButtonSet={{
                          isSaveandNewVisible: false,
                          isNewLoading: sectionProperty.isNewLoading,
                          isSaveVisible: getPermission?.add_allowed,
                          isSaveLoading: sectionProperty.isSavingLoading,
                        }}
                        handleOnSubheaderButtonClick={
                          handleOnSubheaderButtonClick
                        }
                      />
                    </Stack>
                  </Stack>
                </ActionContainer>
              </ErrorBoundary>

              <Grid container sx={containerSpacing1CSS}>
                {otRequestDetail?.data?.patient_encounter_id ? (
                  <Grid xs={12}>
                    <LayoutSet2
                      title={
                        Number(otRequestDetail?.data?.patient_id) > 0
                          ? otRequestDetail?.data?.full_name_salutation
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
                        patient_id={otRequestDetail?.data?.patient_id ?? 0}
                        patient_encounter_id={
                          otRequestDetail?.data?.patient_encounter_id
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
                                  noWrap
                                  startDecorator={
                                    otRequestDetail?.data?.gender_code ===
                                    "Male" ? (
                                      <SVG_Male_Icon fontColor="#077263" />
                                    ) : (
                                      <SVG_Female_Icon fontColor="#077263" />
                                    )
                                  }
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
                                    {` ${otRequestDetail?.data
                                      ?.full_name_salutation ?? ""} 
                                      `}
                                  </Typography>
                                </React.Fragment>
                              )}
                            </Stack>
                          </Grid>
                        </Grid>
                      }
                      subtitle={
                        <Grid container about="subgrid">
                          {/* {otRequestDetail?.data?.bill_category_code && ( */}
                          <Grid xs={12} sm={12} md={12}>
                            <Stack
                              direction="row"
                              alignItems="center"
                              gap={0.5}
                            >
                              <Typography sx={CSSListTextStyleTitle1}>
                                {`${otRequestDetail?.data?.bill_category_code ??
                                  "OPD"} | ${otRequestDetail?.data
                                  ?.ssn_number ?? ""}`}
                              </Typography>
                            </Stack>
                          </Grid>
                          {/* )} */}
                        </Grid>
                      }
                    >
                      <Fds_patient_registration_details_segment2
                        patient_id={otRequestDetail?.data?.patient_id ?? 0}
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
                              {otRequestDetail?.data?.request_number}
                            </Typography>
                          </Stack>
                        </Grid>

                        {/* <Grid xs={12} marginTop={"3px"}>
                                                <Divider></Divider>
                                            </Grid> */}
                      </Grid>
                    }
                    expanded={false}
                    subtitle={
                      <Grid
                        spacing={3}
                        container
                        sx={{
                          justifyContent: "space-between",
                        }}
                      >
                        <Grid xs={6} sm={5}>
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
                              {otRequestDetail?.data?.booking_date}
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
                      ot_request_id={otRequestId ?? ""}
                      isteamShow={false}
                      handleOnAddTeams={handleOnAddTeams}
                      request_number={
                        otRequestDetail?.data?.request_number ?? ""
                      }
                    ></Hcs_ot_details_template_segment>
                  </LayoutSet2>
                </Grid>

                {sectionProperty?.isOT_teamshow && (
                  <React.Fragment>
                    {segmentColValues?.tba_ot_surgeon?.tab_visibility && (
                      <Grid xs={12} sm={12} md={4}>
                        <Hcs_ot_booking_confirmation_form_consultation_segment
                          consultation={ConfirmationList?.data?.DOC ?? []}
                          ref={surgeonRef}
                          columnRules={segmentColValues?.tba_ot_surgeon}
                        ></Hcs_ot_booking_confirmation_form_consultation_segment>
                      </Grid>
                    )}
                    {segmentColValues?.tba_anesthesia?.tab_visibility && (
                      <Grid xs={12} sm={12} md={4}>
                        <Hcs_ot_booking_confirmation_form_anesthesia_segment
                          anesthesia={ConfirmationList?.data?.ANESTHE ?? []}
                          ref={anesthesiaRef}
                          columnRules={segmentColValues?.tba_anesthesia}
                        ></Hcs_ot_booking_confirmation_form_anesthesia_segment>
                      </Grid>
                    )}

                    {segmentColValues?.tba_ot_assistant?.tab_visibility && (
                      <Grid xs={12} sm={12} md={4}>
                        <Hcs_ot_booking_confirmation_form_assistant_segment
                          assistant={ConfirmationList?.data?.NUR ?? []}
                          ref={assistantRef}
                          columnRules={segmentColValues?.tba_ot_assistant}
                        ></Hcs_ot_booking_confirmation_form_assistant_segment>
                      </Grid>
                    )}
                  </React.Fragment>
                )}

                <Grid xs={12} sm={12} md={7.5}>
                  <LayoutSet1 title="OT Procedures">
                    <Tabs
                      variant="outlined"
                      aria-label="Pricing plan"
                      defaultValue={0}
                      sx={{
                        borderRadius: "lg",
                        boxShadow: "sm",
                      }}
                    >
                      <TabList
                        disableUnderline
                        tabFlex={1}
                        sx={{
                          [`& .${tabClasses.root}`]: {
                            fontSize: "sm",
                            fontWeight: "lg",
                            [`&[aria-selected="true"]`]: {
                              color: "primary.500",
                              bgcolor: "background.surface",
                            },
                            [`&.${tabClasses.focusVisible}`]: {
                              outlineOffset: "-4px",
                            },
                          },
                        }}
                      >
                        <Tab disableIndicator variant="soft">
                          {segmentColValues?.tba_pre_ot?.tab_display_name_1}
                        </Tab>
                        <Tab disableIndicator variant="soft">
                          {segmentColValues?.tba_during_ot?.tab_display_name_1}
                        </Tab>
                        <Tab disableIndicator variant="soft">
                          {segmentColValues?.tba_post_ot?.tab_display_name_1}
                        </Tab>
                        {/* <Tab disableIndicator variant="soft">Billable Services</Tab> */}
                      </TabList>
                      <TabPanel keepMounted sx={{ padding: "0px" }} value={0}>
                        <Hcs_ot_process_day_pre_ot_segment
                          ref={preOtRef}
                          pre_ot_patient_condition={
                            ProcessDayDetailsList?.data
                              ?.pre_ot_patient_condition
                          }
                          groupedCheckList={groupedCheckList?.Pre_OT}
                          checkin_date_time={
                            ProcessDayDetailsList?.data?.checkin_date_time
                          }
                          Pathology_result={
                            ProcessDayDetailsList?.data?.Pathology_result
                          }
                          columnRules={segmentColValues?.tba_pre_ot}
                          columnRules1={segmentColValues?.tba_pre_ot_Pathology}
                          columnRules2={segmentColValues?.tba_pre_ot_radiology}
                          columnRules3={segmentColValues?.tba_pre_ot_radiology}
                          otSSN={otRequestDetail?.data?.ssn_number}
                          ot_status={ProcessDayDetailsList?.data?.ot_status}
                          NOTELIST={otRequestDetail?.data?.NOTELIST ?? []}
                        ></Hcs_ot_process_day_pre_ot_segment>
                      </TabPanel>
                      <TabPanel keepMounted sx={{ padding: "0px" }} value={1}>
                        <Hcs_ot_process_day_during_ot_segment
                          otSSN={ssn}
                          handleOnProcessDayDetailsref={
                            handleOnProcessDayDetailsref
                          }
                          groupedCheckList={groupedCheckList?.During_OT}
                          ref={duringOtRef}
                          ot_start_date={
                            ProcessDayDetailsList?.data?.ot_start_date
                          }
                          columnRules={segmentColValues?.tba_during_ot}
                          ot_start_time={
                            ProcessDayDetailsList?.data?.ot_start_time
                          }
                          delay_reason={
                            ProcessDayDetailsList?.data?.delay_reason
                          }
                          ot_status={ProcessDayDetailsList?.data?.ot_status}
                          ot_use_id={ConfirmationList?.data?.ot_use_id}
                          NOTELIST={otRequestDetail?.data?.NOTELIST ?? []}
                        ></Hcs_ot_process_day_during_ot_segment>
                      </TabPanel>
                      <TabPanel keepMounted sx={{ padding: "0px" }} value={2}>
                        <Hcs_ot_process_day_post_ot_segment
                          otSSN={ssn}
                          ref={postRef}
                          ot_end_date={ProcessDayDetailsList?.data?.ot_end_date}
                          groupedCheckList={groupedCheckList?.Post_OT}
                          handleOnProcessDayDetailsref={
                            handleOnProcessDayDetailsref
                          }
                          ot_use_id={ConfirmationList?.data?.ot_use_id}
                          ot_end_time={ProcessDayDetailsList?.data?.ot_end_time}
                          columnRules={segmentColValues?.tba_post_ot}
                          post_ot_patient_condition={
                            ProcessDayDetailsList?.data
                              ?.post_ot_patient_condition
                          }
                          ot_status={ProcessDayDetailsList?.data?.ot_status}
                          NOTELIST={otRequestDetail?.data?.NOTELIST ?? []}
                        ></Hcs_ot_process_day_post_ot_segment>
                      </TabPanel>
                      {/* <TabPanel sx={{ padding: '0px' }} value={3}>
                                <Hcs_ot_process_day_billable_services_segment otSSN={ssn}></Hcs_ot_process_day_billable_services_segment>
                            </TabPanel> */}
                    </Tabs>
                  </LayoutSet1>
                </Grid>

                {/* <Grid xs={12} sm={12} md={4.5}>
                  <Hcs_ot_schedule_form_messaging_segment></Hcs_ot_schedule_form_messaging_segment>
                </Grid> */}

                <Grid xs={12} sm={12} md={12}>
                  <LayoutSet2
                    title="Billable Services"
                    toolbar={
                      <Stack
                        direction="row"
                        alignItems="center"
                        spacing={0.5}
                        sx={{ paddingTop: "5px" }}
                      >
                        <Typography sx={CSSListTextStyleTitle1}>
                          {`Total count : ${
                            segmentProperties?.total_count
                          } | Total QTY : ${
                            segmentProperties?.total_quantity
                          } ${
                            ProcessDayDetailsList?.data?.requisition_number
                              ? `| RequisitionNumber : ${ProcessDayDetailsList?.data?.requisition_number} `
                              : ""
                          } 
`}
                        </Typography>
                      </Stack>
                    }
                  >
                    <Hcs_ot_process_day_billable_services_segment
                      ref={bilRef}
                      handleTotalQTY={handleTotalQTY}
                      ProcessDayDetailsList={ProcessDayDetailsList?.data}
                      columnRules={
                        segmentColValues?.tba_billable_services ?? []
                      }
                    ></Hcs_ot_process_day_billable_services_segment>
                  </LayoutSet2>
                </Grid>
              </Grid>
            </Stack>
          </Stack>
        )}
      </FormProvider>
    </React.Fragment>
  );
};

export default React.memo(Hcs_ot_process_day_section);

Hcs_ot_process_day_section.displayName = "Hcs_ot_process_day_section";
