"use client";
import {
  containerSpacing1CSS,
  containerSpacing2CSS,
  headerBoxFluid1CSS,
  headerStackFluid1CSS,
} from "@acutech_appearance/customStyle";
import ActionContainer from "@acutech_CONTAINTER/ActionContainer";
import ButtonContainer from "@acutech_CONTAINTER/ButtonContainer";
import {
  Box,
  Button,
  Card,
  Grid,
  Option,
  Stack,
  Tooltip,
  Typography,
} from "@mui/joy";
import * as React from "react";
import { FormProvider, useForm } from "react-hook-form";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import Fds_patient_admitted_details_segment1, {
  IPatientTemplateRes1,
} from "@acutech_modules/FDS/fds_templates/fds_patient_admitted_details_segment1";
import NavigatorContainer from "@acutech_CONTAINTER/NavigatorContainer";
import Image from "next/image";
import Hcs_requition_internal_table_seg, {
  IList,
} from "./hcs_requition_internal_table_seg";
import DoneIcon from "@mui/icons-material/Done";
import Hcs_requisition_internal_navigator_segment from "./hcs_requisition_internal_navigator_segment";
import { IPatientReqDetailsTabs } from "./Ihcs_requisition_internal_section";
import { useQuery } from "@tanstack/react-query";
import { GetUserFormRuleEP } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/SYM_FormsRulesWEB";
import Fds_patient_registration_details_segment2 from "@acutech_modules/FDS/fds_templates/fds_patient_registration_details_segment2";
import { IBillingItemWithUom } from "@acutech_modules/BMS/bms_billing/Ibms_billing";
import { GetAllBillingItemsWithUomEP } from "@acutech_WEP_GLOBAL/IMS/ims_itemsWEB/ims_itemsWEB";
import { useReqItems } from "./dexie_req_hooks/useReqItems";
import { v4 as uuidv4 } from "uuid";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";
import Loader1 from "../../../../_Layouts/Loader1";
import ReplayIcon from "@mui/icons-material/Replay";
import { CustomPageLoadError } from "@acutech_utils/uErrors/CustomPageLoadError";
import { ErrorBoundary } from "react-error-boundary";
import { IPatientRegDetailsTem1 } from "@acutech_modules/FDS/fds_templates/Ifds_patient_registration_details_segment";
import { SVG_Female_Icon, SVG_Male_Icon } from "../../../_Svgs/CustomSvg";
import LayoutSet2 from "../../../../_Layouts/LayoutSet2";
import SelectRF from "@acutech_lib/SelectRF";
import PatientSearchRF, {
  IRegistrationSearchReasult,
} from "@acutech_lib/PatientSearchRF";
import { ApiBaseAddress } from "../../../../../_app_config/acutech_system_config";
import { vGlobalAPIPath } from "@acutech_WEP/Base/baseEndPoints";
import { GetUserPermissionEP } from "@acutech_WEP_GLOBAL/SYM/sym_user_permissionsWEB/sym_user_permissionsWEB";
import { AllCommunityModule, ModuleRegistry } from "ag-grid-community";
import CloseIcon from "@mui/icons-material/Close";
ModuleRegistry.registerModules([AllCommunityModule]);

export const customLayoutSet3Sx = {
  "& .ToolBarContainer": {
    height: "29px !important",
    paddingTop: "2px",
    minHeight: "unset !important",
  },
};

export const titleContainerSx = {
  padding: "5px 0px 1px 0px !important",
  "& .MuiTypography-root": {},
};

export const customLayoutSet2Sx = {
  "& .ToolBarContainer": {
    height: "29px !important",
    minHeight: "unset !important",
    "& .MuiBox-root": {
      height: "19px",
    },
  },
};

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
import Hcs_requisition_internal_medicine_return_seg from "./hcs_requisition_internal_medicine_return_seg";
import { toast } from "react-toastify";
import {
  GetBillDetailsForReturnRequisitionEP,
  GetIPDRequisitionDetailEP,
  GetReturnMedicineReqDetailEP,
  InsertUpdateIPDRequisitionEP,
  InsertUpdateReturnRequisitionEP,
  InsertUpdateStoreRequisitionEP,
  UpdateReturnRequisitionEP,
} from "@acutech_WEP_FORMS/HCS/hcs_requisition_headersWEB/hcs_requisition_headersWEB";
import Hcs_requisition_internal_medicine_return_details_seg from "./hcs_requisition_internal_medicine_return_details_seg";
import { iconSize_15px } from "@acutech_appearance/iconSize";
import TextAreaRF from "@acutech_lib/TextAreaRF";
import { useRouter } from "next/navigation";
import { GetQuickCodesEP } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/sym_quick_codesWEB";
import { IQuickCode } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/Isym_quick_codesWEB";
import Hcs_requition_internal_store_seg from "./hcs_requition_internal_store_seg";
import Hcs_requition_internal_store_department_details_seg from "./Hcs_requition_internal_store_department_details_seg";
import { IGetProfileValuesEP } from "@acutech_WEP_GLOBAL/SYM/sym_profilesWEB/Isym_profilesWEB";
import { GetProfileValuesEP } from "@acutech_WEP_GLOBAL/SYM/sym_profilesWEB/sym_profilesWEB";
export interface IEmployee {
  employee_id: number;
  employee_name: string;
  employee_code: string;
}
export type IRequisDataRef = {
  getData(): { data: IList[] };
  clearAll(): boolean;
};

export type IRequisStoreDataRef = {
  getData(): { data: IList[] };
  clearAll(): boolean;
};
export type IBillDataRef = {
  getData(): { data: any[] };
  clearAll(): boolean;
};
type ILoadings = {
  isNewLoading: boolean;
  isSavingLoading: boolean;
  sectionKey: string;
  isNavigator: boolean;
  isNewRegPopupOpen: boolean;
  isManualRegPopupOpen: boolean;
  isItemLoading: boolean;
  isloading: boolean;
  order_by: string;
  // isvisible?: boolean; // Uncomment if needed
  total_quantity: number;
  total_count: number;
  txt_search: string;
  ipdReqDetailItemList: any[];
  storeReqDetailItemList: any[];
  department_from_id: number;
  employee_name: IEmployee | null;
};
interface IDefault {
  atc_search_result?: IRegistrationSearchReasult;
  ddl_reference_type_code?: string;
  tgl_btn_patient_type: string;
  txt_casualty_reference_number?: string;
  cancel_by?: string | number;
  cancel_note?: string;
  cancel_date?: Date | null;
  ddl_cancel_reason?: string;
}
const defaultValue: IDefault = {
  atc_search_result: { search_flag: "admission", patient_details: null },
  ddl_reference_type_code: "DIRECT",
  tgl_btn_patient_type: "Return_To_Medicine", //"Select",
  txt_casualty_reference_number: "",
  cancel_by: "",
  cancel_note: "",
  cancel_date: null,
  ddl_cancel_reason: "",
};
interface Iprops {
  requisition_header_id: number | null;
  flag: string | null;
}
export type IPData = {
  isValidated: boolean;
  params: JSON;
};
type IstoreHeader = {
  //bindBookingData(data: JSON): boolean;
  getData(): IPData;
  clearAll: () => void;
};
const PROFILE_VALUE_KEYS = [
 
  "hcs_Requisition_Avl_Qty_Visibility",
  "hcs_IPD_Requisition_Only_Available_Qty",
  "hcs_Store_Req_Only_Available_Qty"
];
const Hcs_requisition_internal_section = (props: Iprops) => {
  const RequisionDataRef = React.useRef<IRequisDataRef>(null);
  const RequisionStoreDataRef = React.useRef<IRequisStoreDataRef>(null);
  const RequisionStoreHeaderDataRef = React.useRef<IstoreHeader>(null);

  const BillDataRef = React.useRef<IBillDataRef>(null);
  const router = useRouter();

  const [sectionProperty, setSectionProperties] = React.useState<ILoadings>({
    isNewLoading: false,
    isSavingLoading: false,
    sectionKey: uuidv4(),
    isNavigator: false,
    isNewRegPopupOpen: false,
    isManualRegPopupOpen: false,
    isItemLoading: true,
    isloading: false,
    //isvisible: false,
    order_by: "",
    total_quantity: 0,
    total_count: 0,
    txt_search: "",
    ipdReqDetailItemList: [],
    storeReqDetailItemList: [],

    department_from_id: 0,
    employee_name: null,
  });
  const { SessionUser, isAuthLoading } = useCheckAuthentication();

  const useReqItem = useReqItems();
  const formMethods = useForm({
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
  const tooglebtn = watch("tgl_btn_patient_type");
  const referenceTypeWatch = watch("ddl_reference_type_code");
  const atcresultsearch = watch("atc_search_result");
  const patient_detail = atcresultsearch?.patient_details;
  const [navClickShow, setNavClickShow] = React.useState<String>("");
  const [patientFlag, setPatientsFlag] = React.useState<string>("");
  const [patientStatus, setPatientsStatus] = React.useState<String>("");
  console.log("navClickShow", navClickShow);
  const [requisition_header_id, setrequisition_header_id] = React.useState<
    number
  >(props?.requisition_header_id ?? 0);
  console.log("requisition_header_id", props?.requisition_header_id);

  const navClickShowback = React.useCallback(
    (testType: string) => {
      //window.history.replaceState(null, "", window.location.pathname);
      if (props?.flag || testType) {
        console.log("call1", props?.flag);
        console.log("call2", testType);

        if (props?.flag) {
          setValue("tgl_btn_patient_type", props?.flag);
          setNavClickShow(props?.flag);
        } else {
          setValue("tgl_btn_patient_type", testType);
          setNavClickShow(testType);
        }
      }
    },
    [props?.flag, props?.requisition_header_id]
  );

    const {
      isLoading: isprofileValueLoading,
      error: profileValueerror,
      data: profileValueData,
      isFetching: isprofileValueFetching,
      isError: isprofileValueError,
      refetch: profileValueref,
    } = useQuery<IGetProfileValuesEP[]>({
      queryKey: ["REQUISITION"],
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
  const handleOnstoreReqData = React.useCallback(
    (storeReqDetailItemList: any) => {
      console.log("storeReqDetailItemList", storeReqDetailItemList);
      setSectionProperties((prev) => ({
        ...prev,

        storeReqDetailItemList: storeReqDetailItemList,
      }));
    },

    [sectionProperty, props?.requisition_header_id]
  );

  React.useEffect(() => {
    if (props?.flag) {
      setValue("tgl_btn_patient_type", props?.flag);
      setNavClickShow(props?.flag);
    }
  }, [props?.requisition_header_id]);

  const handleOnClickOrderBy = React.useCallback((order_by: string) => {
    setSectionProperties((prev) => ({
      ...prev,
      order_by: order_by,
    }));
  }, []);

  const handleOnIPDReqDetail = React.useCallback(
    (ipdReqDetailItemList: any) => {
      setSectionProperties((prev) => ({
        ...prev,
        ipdReqDetailItemList: ipdReqDetailItemList,
      }));
    },
    [sectionProperty]
  );

  console.log("ipdReqDetailItemList121", sectionProperty?.ipdReqDetailItemList);
  const handleOnClickSearch = React.useCallback((searchKey: string) => {
    setSectionProperties((prev) => ({
      ...prev,
      txt_search: searchKey,
    }));
  }, []);
  const [patientDetail, setPatientsDetail] = React.useState<
    IPatientTemplateRes1 | IPatientRegDetailsTem1
  >();
  const handleGetpatientDetail = React.useCallback(
    async (vPatientData: IPatientTemplateRes1 | IPatientRegDetailsTem1) => {
      await setPatientsDetail(vPatientData);
    },
    []
  );
  const onHandleItemClick = React.useCallback(async (employee_id: number) => {
    setSectionProperties((prev) => ({ ...prev, isNavigator: false }));
    //employeeRef()
  }, []);
  console.log("patientDetail", patientDetail);
  console.log("tooglebtn", tooglebtn);

  React.useEffect(() => {
    if (!tooglebtn) return;

    if (tooglebtn === "Medicine_Return") {
      setPatientsStatus("ADMISSION");
      setPatientsFlag("FOR_ADDMITTED_ADMISSION");
    } else {
      setPatientsStatus("ADMISSION");
      setPatientsFlag("FOR_ADDMITTED_ADMISSION");
    }
  }, [tooglebtn]);

  React.useEffect(() => {
    console.log("call121");

    if (props?.flag != null && props?.flag != "") {
      console.log("props?.flag", props?.flag);
      //setValue("tgl_btn_patient_type", props?.flag);
    }
  }, [requisition_header_id > 0]);

  // React.useEffect(() => {
  //   console.log("call", "call");
  //   if (props?.flag != null && props?.flag != "") {
  //     setValue("tgl_btn_patient_type", props?.flag);
  //   }
  // }, [requisition_header_id > 0]);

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
      setSectionProperties({ ...sectionProperty, isItemLoading: true });
      return await GetAllBillingItemsWithUomEP(0, "", true, 5, 1);
    },
  });

  const {
    isLoading: isMedicineReqDetailLoading,
    error: MedicineReqDetailerror,
    data: medicineReqDetailItemList,
    refetch: medicineReqDetails,
    isFetching: isMedicineReqDetailFetching,
    isError: isMedicineReqDetailError,
  } = useQuery({
    queryKey: ["MedicineReqDetail", props?.requisition_header_id],
    refetchOnWindowFocus: false,
    //enabled: props?.requisition_header_id == 0,
    queryFn: async () => {
      setSectionProperties({ ...sectionProperty, isItemLoading: true });
      return await GetReturnMedicineReqDetailEP(
        props?.requisition_header_id ?? requisition_header_id
      );
    },
  });

  const {
    isLoading: isIPDReqDetailLoading,
    error: ipdReqDetailerror,
    data: ipdReqDetailItemList,
    refetch: ipdReqDetails,
    isFetching: isIPDReqDetailFetching,
    isError: isIPDReqDetailError,
  } = useQuery({
    queryKey: ["IPDReqDetailhead", props?.requisition_header_id],
    refetchOnWindowFocus: false,
    // enabled: tooglebtn != "IPD_REQUISITION",
    queryFn: async () => {
      //setSectionProperties({ ...sectionProperty, isItemLoading: true });
      const id = props?.requisition_header_id;

      if (typeof id === "number" && id > 0) {
        return await GetIPDRequisitionDetailEP(id);
      }
    },
  });
  console.log("ipdReqDetailItemList", ipdReqDetailItemList);

  // console.log("itemCount", RequisitionItemList);
  React.useEffect(() => {
    setItemToBillingItemDb();
  }, [RequisitionItemList]);

  React.useEffect(() => {
    if (medicineReqDetailItemList !== null && medicineReqDetailItemList) {
      //setCheckSelected(false);
    }
  }, [medicineReqDetailItemList]);

  React.useEffect(() => {
    if (
      medicineReqDetailItemList?.data != undefined &&
      medicineReqDetailItemList?.data[0]?.ssn_number != ""
    ) {
      const vpatient_details = {
        avtar: medicineReqDetailItemList?.data[0]?.avtar ?? "",
        salutation: "",
        gender: medicineReqDetailItemList?.data[0]?.gender_code ?? "",
        age: medicineReqDetailItemList?.data[0]?.age ?? "",
        ssn: medicineReqDetailItemList?.data[0]?.admission_number ?? "",
        patient_name:
          medicineReqDetailItemList?.data[0]?.full_name_salutation ?? "",
        patient_id: medicineReqDetailItemList?.data[0]?.patient_id ?? 0,
        patient_encounter_id:
          Number(medicineReqDetailItemList?.data[0]?.patient_encounter_id) ?? 0,
        registation_no:
          medicineReqDetailItemList?.data[0]?.admission_number ?? "",
      };
      console.log("vpatient_details", vpatient_details);
      setValue("atc_search_result", {
        search_flag: "all",
        patient_details: vpatient_details ?? null,
      });
    }
  }, [medicineReqDetailItemList?.data?.length > 0]);

  React.useEffect(() => {
    if (
      ipdReqDetailItemList?.data != undefined &&
      ipdReqDetailItemList?.data[0]?.ssn_number != ""
    ) {
      const vpatient_details = {
        avtar: ipdReqDetailItemList?.data[0]?.avtar ?? "",
        salutation: "",
        gender: ipdReqDetailItemList?.data[0]?.gender_code ?? "",
        age: ipdReqDetailItemList?.data[0]?.age ?? "",
        ssn: ipdReqDetailItemList?.data[0]?.admission_number ?? "",
        patient_name: ipdReqDetailItemList?.data[0]?.full_name_salutation ?? "",
        patient_id: ipdReqDetailItemList?.data[0]?.patient_id ?? 0,
        patient_encounter_id:
          Number(ipdReqDetailItemList?.data[0]?.patient_encounter_id) ?? 0,
        registation_no: ipdReqDetailItemList?.data[0]?.admission_number ?? "",
      };
      console.log("vpatient_details", vpatient_details);
      setValue("atc_search_result", {
        search_flag: "all",
        patient_details: vpatient_details ?? null,
      });
    }
  }, [ipdReqDetailItemList?.data?.length > 0]);

  console.log("medicineReqDetailItemList", medicineReqDetailItemList);

  const setItemToBillingItemDb = async () => {
    const itemCount = await useReqItem?.countReqItems();
    console.log("itemCount", itemCount);

    if (itemCount > 0) {
      await useReqItem?.clearReqItems();
    }

    if (RequisitionItemList?.data) {
      const res = await useReqItem?.addReqItems(
        RequisitionItemList?.data as IBillingItemWithUom[]
      );
      console.log("res", res);
    } else {
      useReqItem?.addReqItems([]);
    }

    setSectionProperties({ ...sectionProperty, isItemLoading: false });
  };

  const handleOnSubheaderButtonClick = async (flag: string) => {
    if (flag == "SAVE") {
      if (tooglebtn === "Return_To_Medicine") {
        handleOnSave();
      }
      if (tooglebtn === "IPD_REQUISITION") {
        handleOnIPDReqSave();
      }

      if (tooglebtn === "STORE_REQUISITION") {
        handleOnStoreReqSave();
      }
    }
    if (flag == "NEW") {
      clearAllSegmentField("ALL");
    }
  };

  const clearAllSegmentField = async (flag: "ALL" | "NOT_ALL") => {
    setSectionProperties((prev) => ({
      ...prev,
      isNewLoading: true,
      isNavigator: false,
    }));
    setValue("atc_search_result", {
      search_flag: "admission",
      patient_details: null,
    });
    setSectionProperties((prev) => ({
      ...prev,
      isNewLoading: false,
      isNavigator: false,
      department_from_id: 0,
      employee_name: null,
      storeReqDetailItemList: [],
    }));
    window.history.replaceState(null, "", window.location.pathname);
    await Promise.all([
      BillDataRef.current?.clearAll(),
      RequisionDataRef.current?.clearAll(),
      RequisionStoreDataRef.current?.clearAll(),
      RequisionStoreHeaderDataRef.current?.clearAll(),
    ]);
  };

  console.log("sectionProperty ", sectionProperty);
  const {
    data: billDetailsList,
    refetch: refetchBillDetails,
    isLoading: isBillDetailsLoading,
    isFetching: isBillDetailsFetching,
  } = useQuery({
    queryKey: [
      "billDetailsKey",
      atcresultsearch?.patient_details?.patient_encounter_id,
      sectionProperty?.order_by,
      sectionProperty?.txt_search,
    ],
    // enabled: props.patient_encounter_id > 0,
    queryFn: async () => {
      return await GetBillDetailsForReturnRequisitionEP(
        atcresultsearch?.patient_details?.patient_encounter_id,
        // 22701,
        true,
        5,
        1,
        sectionProperty?.txt_search ?? "",
        "",
        sectionProperty?.order_by ?? ""
      );
    },
  });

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
        "HCS/hcs_requisition_internal",
        true,
        5,
        1,
        ""
      );
    },
  });

  console.log("UserPremissionDetails", UserPremissionDetails);

  /////////// IPD req
  const handleOnIPDReqSave = async () => {
    const jsonData = await RequisionDataRef.current?.getData();

    console.log("jsonData", JSON.stringify(jsonData));
    const json_requisition_bill: any = {
      ...(jsonData ?? []),
    };

    const Json_requisition_headers: any = {
      data: {
        patient_id: patientDetail?.patient_id,
        patient_encounter_id: patientDetail?.patient_encounter_id,
        billing_header_id: json_requisition_bill[0]?.billing_header_id,
        ssn: patientDetail?.registration_number,
        admission_number: patientDetail?.admission_number,
        requisition_header_id: props?.requisition_header_id,
        //ProcessDayDetailsList?.data?.requisition_header_id,
      },
    };
    const vvalue = getValues("atc_search_result");
    console.log("json_ot_day_bill", Json_requisition_headers);
    console.log("json_ot_day_bill1", json_requisition_bill);
    debugger;

    if (!vvalue?.patient_details || vvalue?.patient_details?.patient_id === 0) {
      toast.warning("Please select patient.");
      return;
    }

    const requesty = {
      json_requisition_bill: JSON.stringify(json_requisition_bill?.data),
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
      setSectionProperties((prev) => ({
        ...prev,
        isloading: true,
        isSavingLoading: true,
      }));

      await InsertUpdateIPDRequisitionEP(requesty).then(async (res) => {
        if (res.action == "success") {
          let action = res.action;

          setSectionProperties((prev) => ({
            ...prev,
            isloading: false,
            isNavigator: true,
          }));
          const requisitionId = res?.data?.requisition_header_id;
          if (requisitionId > 0) {
            router.push(
              `/HCS/hcs_requisition_internal?requisition_header_id=${requisitionId}`
            );
          }
          refetchBillDetails();
          toast[action as "success"](res?.title);
        } else {
          toast.error(
            //"Somethig went wrong. Please try Again.111",
            res.data.message
          );
        }

        setSectionProperties((prev) => ({
          ...prev,
          isloading: false,
          isSavingLoading: false,
        }));
      });
    } catch (error) {
      setSectionProperties((prev) => ({
        ...prev,
        isloading: false,
        isSavingLoading: false,
      }));
      //setSegmentProperty({ ...segmentProperties, isSaving: false });
      toast.error("Somethig went wrong. Please try Again");
    }
  };

  /////////// Store req
  const handleOnStoreReqSave = async () => {
    debugger;
    const requisionStoreHeaderDetails = await RequisionStoreHeaderDataRef.current?.getData();

    if (!requisionStoreHeaderDetails?.isValidated) {
      return;
    }
    const jsonData = await RequisionStoreDataRef.current?.getData();

    console.log("jsonData", JSON.stringify(jsonData));
    const json_requisition_bill: any = {
      ...(jsonData ?? []),
    };

    const Json_requisition_headers: any = {
      data: {
        // patient_id: patientDetail?.patient_id,
        // patient_encounter_id: patientDetail?.patient_encounter_id,
        // billing_header_id: json_requisition_bill[0]?.billing_header_id,
        // ssn: patientDetail?.registration_number,
        // admission_number: patientDetail?.admission_number,
        ...requisionStoreHeaderDetails?.params,
        requisition_header_id: props?.requisition_header_id,
        //ProcessDayDetailsList?.data?.requisition_header_id,
      },
    };

    console.log("json_ot_day_bill", Json_requisition_headers);
    console.log("json_ot_day_bill1", json_requisition_bill);

    const requesty = {
      json_requisition_bill: JSON.stringify(json_requisition_bill?.data),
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
      setSectionProperties((prev) => ({
        ...prev,
        isloading: true,
        isSavingLoading: true,
      }));

      await InsertUpdateStoreRequisitionEP(requesty).then(async (res) => {
        if (res.action == "success") {
          let action = res.action;

          setSectionProperties((prev) => ({
            ...prev,
            isloading: false,
            isNavigator: true,
          }));
          const requisitionId = res?.data?.requisition_header_id;
          if (requisitionId > 0) {
            router.push(
              `/HCS/hcs_requisition_internal?requisition_header_id=${requisitionId}`
            );
          }
          refetchBillDetails();
          toast[action as "success"](res?.title);
        } else {
          toast.error(
            //"Somethig went wrong. Please try Again.111",
            res.data.message
          );
        }

        setSectionProperties((prev) => ({
          ...prev,
          isloading: false,
          isSavingLoading: false,
        }));
      });
    } catch (error) {
      setSectionProperties((prev) => ({
        ...prev,
        isloading: false,
        isSavingLoading: false,
      }));
      //setSegmentProperty({ ...segmentProperties, isSaving: false });
      toast.error("Somethig went wrong. Please try Again");
    }
  };
  ///////////////

  const handleOnSave = async () => {
    const jsonData = await RequisionDataRef.current?.getData();
    const BillData = await BillDataRef.current?.getData();
    console.log("BillData", BillData);
    console.log("jsonData", JSON.stringify(jsonData));
    const json_return_requisition_bill: any = {
      ...(BillData ?? []),
    };

    const Json_requisition_headers: any = {
      data: {
        patient_id: patientDetail?.patient_id,
        patient_encounter_id: patientDetail?.patient_encounter_id,
        billing_header_id: json_return_requisition_bill[0]?.billing_header_id,
        ssn: patientDetail?.registration_number,
        admission_number: patientDetail?.admission_number,
        requisition_header_id: 0,
        //ProcessDayDetailsList?.data?.requisition_header_id,
      },
    };

    console.log("json_ot_day_bill", Json_requisition_headers);
    console.log("json_ot_day_bill1", json_return_requisition_bill);

    const requesty = {
      json_return_requisition_bill: JSON.stringify(
        json_return_requisition_bill
      ),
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
      setSectionProperties((prev) => ({
        ...prev,
        isloading: true,
        isSavingLoading: true,
      }));

      await InsertUpdateReturnRequisitionEP(requesty).then(async (res) => {
        if (res.action == "success") {
          let action = res.action;

          setSectionProperties((prev) => ({
            ...prev,
            isloading: false,
            isNavigator: true,
          }));
          const requisitionId = res?.data?.requisition_header_id;
          if (requisitionId > 0) {
            router.push(
              `/HCS/hcs_requisition_internal?requisition_header_id=${requisitionId}`
            );
          }
          refetchBillDetails();
          toast[action as "success"](res?.title);
        } else {
          toast.error(
            //"Somethig went wrong. Please try Again.111",
            res.data.message
          );
        }

        setSectionProperties((prev) => ({
          ...prev,
          isloading: false,
          isSavingLoading: false,
        }));
      });
    } catch (error) {
      setSectionProperties((prev) => ({
        ...prev,
        isloading: false,
        isSavingLoading: false,
      }));
      //setSegmentProperty({ ...segmentProperties, isSaving: false });
      toast.error("Somethig went wrong. Please try Again");
    }
  };
  const { data: requisitionRegionList } = useQuery({
    queryKey: ["REQUISITION_CANCEL_REASON"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      const res = await GetQuickCodesEP(
        "REQUISITION_CANCEL_REASON",
        true,
        5,
        1
      );
      return res?.data;
    },
  });
  const handleOnCancle = async () => {
    const jsonData = await RequisionDataRef.current?.getData();
    const BillData = await BillDataRef.current?.getData();
    console.log("BillData", BillData);
    console.log("jsonData", JSON.stringify(jsonData));
    const json_return_requisition_bill: any = {
      ...(BillData ?? []),
    };

    const Json_requisition_headers: any = {
      data: {
        patient_id: patientDetail?.patient_id,
        patient_encounter_id: patientDetail?.patient_encounter_id,
        billing_header_id: json_return_requisition_bill[0]?.billing_header_id,
        ssn: patientDetail?.registration_number,
        admission_number: patientDetail?.admission_number,
        requisition_header_id: props?.requisition_header_id,
        cancelled_remarks: getValues("cancel_note"),
        cancelled_reason: getValues("ddl_cancel_reason"),
        //ProcessDayDetailsList?.data?.requisition_header_id,
      },
    };

    console.log("json_ot_day_bill", Json_requisition_headers);
    console.log("json_ot_day_bill1", json_return_requisition_bill);

    const requesty = {
      // json_return_requisition_bill: JSON.stringify(
      //   json_return_requisition_bill
      // ),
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
      setSectionProperties((prev) => ({
        ...prev,
        isloading: true,
        isSavingLoading: true,
      }));

      await UpdateReturnRequisitionEP(requesty).then(async (res) => {
        if (res.action == "success") {
          let action = res.action;

          setSectionProperties((prev) => ({
            ...prev,
            isloading: false,
            isNavigator: true,
          }));
          const requisitionId = res?.data?.requisition_header_id;
          // if (requisitionId > 0) {
          //   router.push(
          //     `/HCS/hcs_requisition_internal?requisition_header_id=${requisitionId}`
          //   );
          // }
          setIsOpen(false);
          setValue("cancel_note", "");
          setValue("ddl_cancel_reason", "");

          medicineReqDetails();
          toast[action as "success"](res?.title);
        } else {
          toast.error(
            //"Somethig went wrong. Please try Again.111",
            res.data.message
          );
        }

        setSectionProperties((prev) => ({
          ...prev,
          isloading: false,
          isSavingLoading: false,
        }));
      });
    } catch (error) {
      setSectionProperties((prev) => ({
        ...prev,
        isloading: false,
        isSavingLoading: false,
      }));
      //setSegmentProperty({ ...segmentProperties, isSaving: false });
      toast.error("Somethig went wrong. Please try Again");
    }
  };

  const {
    isFetching: isFormFetching,
    isRefetching: isFormRefetching,
    isLoading: isFormLoading,
    error: formError,
    data: formData,
    isError: isFormError,
    refetch,
  } = useQuery({
    queryKey: ["Requisition", sectionProperty.sectionKey],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      let formName = "hcs_requisition_internal";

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
      "Oh no! Something went wrong."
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
  // console.log("formData", formData);
  const gettooglelist = React.useMemo(() => {
    const fValue =
      segmentColValues?.tab_common_subheader_button?.columns
        ?.tgl_btn_patient_type?.column_filter_values;
    const filterOption: [{ value: string; code: string }] =
      fValue && fValue !== "" ? JSON.parse(fValue) : undefined;
    return filterOption;
  }, [
    segmentColValues?.tab_common_subheader_button?.columns
      ?.tgl_btn_patient_type,
  ]);
  console.log("gettooglelist", segmentColValues);
  const [isOpen, setIsOpen] = React.useState(false);
  const arrowRef1 = React.useRef(null);
  const [
    referenceElement,
    setReferenceElement,
  ] = React.useState<HTMLButtonElement | null>(null);
  const [showConfirm, setShowConfirm] = React.useState(false);
  const [encounterIdToRedirect, setEncounterIdToRedirect] = React.useState<
    number | null
  >(null);
  const actionContColumns = segmentColValues?.tab_action_details?.columns;
  const arrowRef = React.useRef(null);
  const { refs, floatingStyles, context } = useFloating({
    open: isOpen,
    middleware: [
      offset(5),
      flip({
        fallbackAxisSideDirection: "end",
        padding: 5,
      }),
      shift({ padding: 5 }),
      arrow({
        element: arrowRef,
      }),
    ],
    whileElementsMounted: autoUpdate,
  });
  const {
    refs: refs1,
    floatingStyles: floatingStyles1,
    context: context1,
  } = useFloating({
    open: showConfirm,
    middleware: [
      offset(5),
      flip({
        fallbackAxisSideDirection: "end",
        padding: 5,
      }),
      shift({ padding: 5 }),
      arrow({
        element: arrowRef1,
      }),
    ],
    whileElementsMounted: autoUpdate,
  });
  console.log("segmentColValues121", segmentColValues);
  const click = useClick(context);
  const dismiss = useDismiss(context);
  const role = useRole(context);
  const { getReferenceProps, getFloatingProps } = useInteractions([
    click,
    dismiss,
    role,
  ]);
  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setIsOpen((prev) => !prev);
    setReferenceElement(event.currentTarget);
  };

  console.log(
    "UserPremissionDetails",
    UserPremissionDetails?.data?.add_allowed ? true : false
  );
  const handleClose = () => {
    setIsOpen(false);
  };

  console.log("patientDetail", patientDetail);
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
                    <Box about="fluidbox" sx={headerBoxFluid1CSS}>
                      <Grid
                        container
                        sx={containerSpacing2CSS}
                        xs={12}
                        sm={12}
                        md={12}
                        lg={12}
                      >
                        <Grid
                          xs={12}
                          sm={12}
                          md={4.5}
                          lg={4.5}
                          sx={{
                            display:
                              tooglebtn === "STORE_REQUISITION" ? "flex" : "",
                          }}
                        >
                          <SelectRF
                            name="tgl_btn_patient_type"
                            label={
                              segmentColValues?.tab_common_subheader_button
                                ?.columns?.tgl_btn_patient_type
                                ?.column_display_name_1
                            }
                            disabled={
                              props?.requisition_header_id &&
                              props?.requisition_header_id > 0
                                ? true
                                : false
                            }
                          >
                            {gettooglelist?.map(
                              (x: { value: string; code: string }) => (
                                <Option key={x?.code} value={x?.code}>
                                  {x?.value}
                                </Option>
                              )
                            )}
                          </SelectRF>
                        </Grid>

                        {segmentColValues?.tab_common_subheader_button?.columns
                          ?.atc_search_result?.column_visibility &&
                          tooglebtn != "STORE_REQUISITION" && (
                            <Grid
                              xs={12}
                              sm={8}
                              md={7.5}
                              lg={7.5}
                              ref={refs1.setReference}
                            >
                              <PatientSearchRF
                                apiFn={() => {
                                  return `${ApiBaseAddress}${vGlobalAPIPath}/v1/FDS/fds_patients/GetPatientQuickSearch?org_id=5&installation_id=1&Flag=${patientStatus}`;
                                }}
                                name="atc_search_result"
                                label={
                                  segmentColValues?.tab_common_subheader_button
                                    ?.columns?.atc_search_result
                                    ?.column_display_name_1
                                }
                                disabled={
                                  props?.requisition_header_id &&
                                  props?.requisition_header_id > 0
                                    ? true
                                    : false
                                }
                                Flag={patientFlag}
                                suggestionData={false}
                              ></PatientSearchRF>
                            </Grid>
                          )}
                      </Grid>
                    </Box>
                    <ButtonContainer
                      P_ButtonSet={{
                        isNewVisible:
                          actionContColumns?.btn_new?.column_visibility,
                        isSaveVisible:
                          actionContColumns?.btn_save?.column_visibility &&
                          UserPremissionDetails?.data?.add_allowed &&
                          (tooglebtn !== "Return_To_Medicine" ||
                            props?.requisition_header_id == null ||
                            props?.requisition_header_id == 0),

                        isSaveLoading: sectionProperty?.isSavingLoading,
                        isNewLoading: sectionProperty?.isNewLoading,
                        // isPrintVisible:
                        //   actionContColumns?.btn_print?.column_visibility,
                      }}
                      handleOnSubheaderButtonClick={
                        handleOnSubheaderButtonClick
                      }
                    >
                      {" "}
                      {Number(props?.requisition_header_id) > 0 &&
                        ((medicineReqDetailItemList?.data?.length > 0 &&
                          medicineReqDetailItemList?.data?.[0]?.value ===
                            "OPEN") ||
                          (sectionProperty?.ipdReqDetailItemList?.length > 0 &&
                            sectionProperty?.ipdReqDetailItemList?.[0]
                              ?.value === "OPEN") ||
                          (sectionProperty?.storeReqDetailItemList?.length >
                            0 &&
                            sectionProperty?.storeReqDetailItemList?.[0]
                              ?.value === "OPEN")) && (
                          <Grid
                            sx={{
                              display: "flex",
                              justifyContent: "center",
                              alignItems: "flex-end",
                            }}
                          >
                            {/* {UserPremissionDetails?.data?.cancel_allowed && ( */}
                            <Tooltip arrow title={"Cancel"}>
                              <Button
                                onClick={handleClick}
                                ref={refs.setReference}
                                variant="soft"
                                color="danger"
                                startDecorator={
                                  <CloseIcon style={{ fontSize: 15 }} />
                                }
                              >
                                {"Cancel"}
                              </Button>
                            </Tooltip>
                            {/* )} */}

                            {isOpen && (
                              <FloatingFocusManager
                                context={context}
                                modal={false}
                              >
                                <div
                                  style={{
                                    zIndex: 999,
                                    ...floatingStyles,
                                    width: "280px",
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
                                    color="primary"
                                    variant="soft"
                                    sx={{
                                      paddingLeft: "20px",
                                      paddingRight: "20px",
                                      paddingBottom: "5px",
                                      paddingTop: "30px",
                                      overflow: "hidden",
                                    }}
                                  >
                                    <Grid md={12}>
                                      <SelectRF
                                        name="ddl_cancel_reason"
                                        label={"Cancel Reason"}
                                      >
                                        {requisitionRegionList?.map(
                                          (data: IQuickCode) => (
                                            <Option
                                              key={data.value}
                                              value={data.value}
                                            >
                                              {data.description}
                                            </Option>
                                          )
                                        )}
                                      </SelectRF>
                                    </Grid>
                                    <Grid md={12}>
                                      <TextAreaRF
                                        name="cancel_note"
                                        label={"Remark"}
                                      ></TextAreaRF>
                                    </Grid>
                                    <Grid
                                      sm={12}
                                      sx={{
                                        display: "flex",
                                        justifyContent: "center",
                                        alignItems: "center",
                                        height: "75px",
                                      }}
                                      gap={0.5}
                                    >
                                      <Button
                                        size="sm"
                                        color="danger"
                                        variant="soft"
                                        onClick={handleClose}
                                        startDecorator={
                                          <CloseIcon sx={iconSize_15px} />
                                        }
                                      >
                                        {"Dismiss"}
                                      </Button>
                                      <Button
                                        startDecorator={
                                          <DoneIcon sx={iconSize_15px} />
                                        }
                                        onClick={handleOnCancle}
                                        loading={
                                          sectionProperty.isSavingLoading
                                        }
                                      >
                                        {"Ok"}
                                      </Button>
                                      {/* )} */}
                                    </Grid>

                                    <Grid></Grid>
                                  </Card>
                                </div>
                              </FloatingFocusManager>
                            )}
                          </Grid>
                        )}
                    </ButtonContainer>
                  </Stack>
                </ActionContainer>
                <Grid
                  key={sectionProperty.sectionKey}
                  container
                  sx={{ ...containerSpacing1CSS }}
                >
                  {segmentColValues?.tab_patient_details?.tab_visibility &&
                    tooglebtn != "STORE_REQUISITION" && (
                      <Grid xs={12}>
                        {/* <LayoutSet1 title={segmentColValues?.tab_patient_details?.tab_display_name_1 ?? ""}
                                                widgetIcon={<Image width={20} height={20} alt="Patient" src="/images/patient_img.svg"></Image>}> */}
                        <LayoutSet2
                          sx={{ height: "unset", margin: "unset" }}
                          title={
                            Number(patientDetail?.patient_id) > 0
                              ? patientDetail?.patient_name
                              : segmentColValues?.tab_patient_details
                                  ?.tab_display_name_1
                          }
                          subtitle={
                            <>
                              <Typography>
                                {patientDetail?.customer_code && (
                                  <>
                                    <Tooltip arrow title={"Sponsor Name"}>
                                      <span>
                                        {patientDetail?.customer_code}
                                      </span>
                                    </Tooltip>

                                    {" | "}
                                  </>
                                )}
                                {patientDetail?.admission_number && (
                                  <>
                                    <Tooltip arrow title={"Admission Number"}>
                                      <span>
                                        {patientDetail?.admission_number}
                                      </span>
                                    </Tooltip>
                                  </>
                                )}
                                {patientDetail?.admission_date && (
                                  <>
                                    {" | "}
                                    <Tooltip arrow title={"Admission Date"}>
                                      <span>
                                        {patientDetail?.admission_date}
                                      </span>
                                    </Tooltip>
                                  </>
                                )}
                                {patientDetail?.billing_number && (
                                  <>
                                    {" | "}
                                    <Tooltip arrow title={"Billing Number"}>
                                      <span>
                                        {patientDetail?.billing_number}
                                      </span>
                                    </Tooltip>
                                  </>
                                )}
                              </Typography>
                            </>
                          }
                          widgetIcon={
                            patientDetail?.gender?.toUpperCase() == "MALE" ? (
                              <SVG_Male_Icon fontColor="#077263" />
                            ) : patientDetail?.gender?.toUpperCase() ==
                              "FEMALE" ? (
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
                          {(navClickShow === "IPD_REQUISITION" ||
                            navClickShow === "Return_To_Medicine") && (
                            <Grid xs={12}>
                              <Fds_patient_admitted_details_segment1
                                patient_id={0}
                                patient_encounter_id={
                                  atcresultsearch?.patient_details
                                    ?.patient_encounter_id ?? 0
                                }
                                handleGetpatientDetail={handleGetpatientDetail}
                              />
                            </Grid>
                          )}

                          {navClickShow === "OPD" && (
                            <Grid xs={12}>
                              <Fds_patient_registration_details_segment2
                                patient_id={2101}
                                handleGetpatientDetail={handleGetpatientDetail}
                              />
                            </Grid>
                          )}
                        </LayoutSet2>
                      </Grid>
                    )}

                  {tooglebtn === "STORE_REQUISITION" && (
                    <Grid xs={12}>
                      <Hcs_requition_internal_store_department_details_seg
                        tab_department_details={
                          segmentColValues?.tab_department_details
                        }
                        headerDetails={{
                          ddl_from_department_id:
                            sectionProperty?.storeReqDetailItemList?.[0]
                              ?.ddl_from_department_id,
                          atc_req_by:
                            sectionProperty?.storeReqDetailItemList?.[0]
                              ?.atc_req_by,
                        }}
                        requisition_header_id={props?.requisition_header_id}
                        ref={RequisionStoreHeaderDataRef}
                      ></Hcs_requition_internal_store_department_details_seg>
                    </Grid>
                  )}

                  {tooglebtn === "STORE_REQUISITION" &&
                    segmentColValues?.tab_store_Requisition_details
                      ?.tab_visibility && (
                      <Grid xs={12}>
                        <Hcs_requition_internal_store_seg
                          requisition_header_id={props?.requisition_header_id}
                          ref={RequisionStoreDataRef}
                          tab_store_Requisition_details={
                            segmentColValues?.tab_store_Requisition_details
                          }
                          tab_store_requisition_list={
                            segmentColValues?.tab_store_requisition_list
                          }
                          tab_multiple_details_popup_tab={
                            segmentColValues?.tab_multiple_details_popup_tab
                          }
                          isItemLoading={sectionProperty.isItemLoading}
                          patientDetail={patientDetail}
                          handleOnstoreReqData={handleOnstoreReqData}
                           profileMap={profileMap}
                        ></Hcs_requition_internal_store_seg>
                      </Grid>
                    )}

                  {tooglebtn === "IPD_REQUISITION" &&
                    segmentColValues?.tab_Requisition_details
                      ?.tab_visibility && (
                      <Grid xs={12}>
                        <Hcs_requition_internal_table_seg
                          requisition_header_id={props?.requisition_header_id}
                          ref={RequisionDataRef}
                          tab_Requisition_details={
                            segmentColValues?.tab_Requisition_details
                          }
                          tab_requisition_list={
                            segmentColValues?.tab_requisition_list
                          }
                          tab_multiple_details_popup_tab={
                            segmentColValues?.tab_multiple_details_popup_tab
                          }
                          isItemLoading={sectionProperty.isItemLoading}
                          patientDetail={patientDetail}
                          handleOnIPDReqDetail={handleOnIPDReqDetail}
                          profileMap={profileMap}
                        ></Hcs_requition_internal_table_seg>
                      </Grid>
                    )}

                  {tooglebtn === "Return_To_Medicine" &&
                    (props?.requisition_header_id != null &&
                    props?.requisition_header_id > 0 ? (
                      <Grid xs={12}>
                        <Hcs_requisition_internal_medicine_return_details_seg
                          ref={RequisionDataRef}
                          billDetailsList={medicineReqDetailItemList}
                          tab_medicine_return_requisition={
                            segmentColValues?.tab_medicine_return_requisition
                          }
                        />
                      </Grid>
                    ) : (
                      <Grid xs={12}>
                        <Hcs_requisition_internal_medicine_return_seg
                          ref={BillDataRef}
                          tab_medicine_requisition={
                            segmentColValues?.tab_medicine_requisition
                          }
                          patient_encounter_id={
                            atcresultsearch?.patient_details
                              ?.patient_encounter_id ?? 0
                          }
                          isBillDetailsLoading={isBillDetailsLoading}
                          handleOnClickOrderBy={handleOnClickOrderBy}
                          handleOnClickSearch={handleOnClickSearch}
                          billDetailsList={billDetailsList}
                        />
                      </Grid>
                    ))}
                </Grid>
              </Stack>
            </ErrorBoundary>

            <NavigatorContainer>
              <ErrorBoundary fallback={<div>Something went wrong...!</div>}>
                {segmentColValues?.tab_nav_details_tab?.tab_visibility && (
                  <Hcs_requisition_internal_navigator_segment
                    navClickShowback={navClickShowback}
                    onHandleItemClick={onHandleItemClick}
                    tab_nav_details_tab={segmentColValues?.tab_nav_details_tab}
                    sectionProperty={sectionProperty.isNavigator}
                    requisition_header_id={props?.requisition_header_id ?? 0}
                    tooglebtn={tooglebtn}
                  />
                )}
              </ErrorBoundary>
            </NavigatorContainer>
          </Stack>
        )}
      </FormProvider>
    </React.Fragment>
  );
};
export default React.memo(Hcs_requisition_internal_section);
Hcs_requisition_internal_section.displayName =
  "Hcs_requisition_internal_section";
