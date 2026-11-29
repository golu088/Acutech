"use cllient";
import {
  containerSpacing1CSS,
  containerSpacing2CSS,
  headerStackFluid1CSS,
  mobileModelCSS,
} from "@acutech_appearance/customStyle";
import ActionContainer from "@acutech_CONTAINTER/ActionContainer";
import ButtonContainer from "@acutech_CONTAINTER/ButtonContainer";
import ReplayIcon from "@mui/icons-material/Replay";
import Loader1 from "../../../../_Layouts/Loader1";
import SaveIcon from "@mui/icons-material/Save";
import {
  Alert,
  Button,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  Grid,
  Modal,
  ModalDialog,
  Stack,
  Tab,
  tabClasses,
  TabList,
  TabPanel,
  Tabs,
  Tooltip,
  Typography,
} from "@mui/joy";
import TaskIcon from "@mui/icons-material/Task";
import * as React from "react";
import Bms_patient_details_templete_seg from "./bms_patient_details_templete_seg";
import CloseIcon from "@mui/icons-material/Close";
import Bms_bill_amount_details_seg from "./bms_bill_amount_details_seg";
import Bms_bill_settlement_grid_seg from "./bms_bill_settlement_grid_seg";
import Bms_bill_settlement_list_seg from "./bms_bill_settlement_list_seg";
import Bms_billTemp_common_seg from "./bms_billTemp_common_seg";
import DoneIcon from "@mui/icons-material/Done";
import RestorePageIcon from "@mui/icons-material/RestorePage";
import MarkChatReadIcon from "@mui/icons-material/MarkChatRead";
import { Backdrop } from "@mui/material";
import Bms_over_all_discount_popup_seg from "./bms_over_all_discount_popup_seg";
import Bms_department_wise_discount_popup_seg from "./bms_department_wise_discount_popup_seg";
import Bms_discount_confirmation_popup_seg from "./bms_discount_confirmation_popup_seg";
import Bms_finalize_btn_floading_popup_seg from "./bms_finalize_btn_floading_popup_seg";
import Bms_freeze_btn_floading_popup_seg from "./bms_freeze_btn_floading_popup_seg";
import Bms_reset_btn_floading_popup_seg from "./bms_reset_btn_floading_popup_seg";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import Bms_temp_bill_list_seg from "./bms_temp_bill_list_seg";
import { useQuery } from "@tanstack/react-query";
import { CustomPageLoadError } from "@acutech_utils/uErrors/CustomPageLoadError";
import { GetUserFormRuleEP } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/SYM_FormsRulesWEB";
import { IFinalizeBillTabs, IFloadingRefs } from "./Ibms_finalize_bill_sec";
import { v4 as uuidv4 } from "uuid";
import { AllCommunityModule, ModuleRegistry } from "ag-grid-community";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";
import {
  GetBillAmountDetailEP,
  InsertUpdateFinalizeBillItemDiscountEP,
} from "@acutech_WEP_FORMS/BMS/bms_billing_linesWEB/bms_billing_linesWEB";
import { toast } from "react-toastify";
import PatientSearchRF, {
  IRegistrationSearchReasult,
} from "@acutech_lib/PatientSearchRF";
import { ApiBaseAddress } from "../../../../../_app_config/acutech_system_config";
import { vGlobalAPIPath } from "@acutech_WEP/Base/baseEndPoints";
import { FormProvider, useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { IPermissionData } from "@acutech_WEP_GLOBAL/SYM/sym_user_permissionsWEB/Isym_user_permissionsWEB";
import Bms_department_wise_discount_segment from "./bms_department_wise_discount_segment";
import LayoutSet1 from "@acutech_LAYOUTS/LayoutSet1";
import { IPatientTemplateRes1 } from "@acutech_modules/FDS/fds_templates/fds_patient_admitted_details_segment1";
import { RecalculateAutoBillingEP } from "@acutech_WEP_GLOBAL/BMS/bms_billingWEB/bms_billingWEB";
import { GetCommonValueEP } from "@acutech_WEP_GLOBAL/BMS/bms_commonsWEB/bms_commonsWEB";
import { GetProfileValuesEP } from "@acutech_WEP_GLOBAL/SYM/sym_profilesWEB/sym_profilesWEB";
import { IGetProfileValuesEP } from "@acutech_WEP_GLOBAL/SYM/sym_profilesWEB/Isym_profilesWEB";
import { format, parseISO } from "date-fns";
import { GlobalDateTimeFormat } from "@acutech_utils/appConstants";
import AutorenewIcon from "@mui/icons-material/Autorenew";
import Bms_department_wise_discount_new_segment from "./bms_department_wise_discount_new_segment";
import ATAlert, { IATAlertStatus, IATAlertStatusItem } from "@acutech_lib/ATAlert";

ModuleRegistry.registerModules([AllCommunityModule]);


const PROFILE_VALUE_KEYS = ["BMS_AUTO_BILLING"];

export type ILoadings = {
  isNewLoading: boolean;
  isSavingLoading: boolean;
  sectionKey: string;
};
interface IProps {
  patient_encounter_id?: number;
  billing_header_id?: number;
  admission_number?: string
  userPermission: IPermissionData | undefined;
  bill_type?: string
}

interface IFinalizeRef {
  finalizeRef(): IFloadingRefs;
}
interface IDepartmentWise {
  getData(): any;
  getReftech(): any;
}
interface IOverAllRef {
  getData(): any;
  getReftech(): any;
}
interface IDefaultValue {
  atc_search_result?: IRegistrationSearchReasult;
}
const defaultValues: IDefaultValue = {
  atc_search_result: { search_flag: "admission", patient_details: null },
};
const Bms_finalize_bill_sec = (props: IProps) => {
  const departmentWiseRef = React.useRef<IDepartmentWise>(null);
  const overAllRefData = React.useRef<IOverAllRef>(null);
  const [PatientEncounterId, setPatientEncounterId] = React.useState<number>(
    props.patient_encounter_id ?? 0,
  );
  const [TemDeatils, setTemDeatils] = React.useState<IPatientTemplateRes1 | null>(null);
  const [BillingHeaderId, setBillingHeaderId] = React.useState<number>(
    props.billing_header_id ?? 0,
  );
  const { SessionUser, isAuthLoading } = useCheckAuthentication();
  const router = useRouter();
  // console.log("paramID", SessionUser, isAuthLoading);
  const [selectedListTab, setSelectedListTab] = React.useState<number>(0);
  const [lastAutoBillUpdatedOn, setLastAutoBillUpdatedOn] = React.useState<string | null>(null);
  const [isReCalculatingAutoBill, setIsReCalculatingAutoBill] = React.useState(false);
  const [refreshKey, setRefreshKey] = React.useState(0);

  const handleTabChange = (
    event: React.SyntheticEvent<Element, Event> | null,
    value: string | number | null,
  ) => {
    if (typeof value === "number") {
      setSelectedListTab(value);
    }
  };
  const tabSx = {
    // overflowX: "auto",
    // overflowY: "hidden",
    scrollBehavior: "smooth",
    scrollbarWidth: "thin",
    overscrollBehavior: "contain auto",
    position: "relative",
    width: "100%",
  };

  const formMethods = useForm({
    mode: "onBlur",
    defaultValues: defaultValues,
  });
  const {
    getValues,
    reset,
    control,
    handleSubmit,
    watch,
    setValue,
  } = formMethods;

  const WatchPatient = watch("atc_search_result");
  const patient_detail = React.useMemo(
    () => WatchPatient?.patient_details,
    [WatchPatient?.patient_details]
  );

  const [sectionProperty, setSectionProperties] = React.useState<ILoadings>({
    isNewLoading: false,
    isSavingLoading: false,
    sectionKey: uuidv4(),
  });

  const {
    data: profileValueData,
  } = useQuery<IGetProfileValuesEP[]>({
    queryKey: ["billing"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      const res = await GetProfileValuesEP(PROFILE_VALUE_KEYS.join(","), true, 5, 1);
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

  const {
    data: hasServiceItemData,
    refetch: refetchHasServiceItem,
  } = useQuery({
    queryKey: ["CHECK_HAS_SERVICE_ITEM", BillingHeaderId, PatientEncounterId],
    enabled: Number(BillingHeaderId) > 0 || Number(PatientEncounterId ?? 0) > 0,
    refetchOnWindowFocus: false,
    queryFn: async () => {
      return await GetCommonValueEP(
        "CHECK_HAS_SERVICE_ITEM",
        true,
        5,
        1,
        JSON.stringify({ billing_header_id: BillingHeaderId, patient_encounter_id: PatientEncounterId })
      );
    },
  });

  const hasServiceItem = hasServiceItemData?.data?.has_service_item ?? false;

  const [finalizeRefData, setFinalizeRefData] = React.useState<IFloadingRefs>();
  const handleFinalizeRefCallback = React.useCallback(
    (refid: IFloadingRefs) => {
      setFinalizeRefData(refid);
    },
    [],
  );

  const [freezeRefData, setFreezeRefData] = React.useState<IFloadingRefs>();
  const handlefreezeCallback = React.useCallback((refid: IFloadingRefs) => {
    setFreezeRefData(refid);
  }, []);
  const [resetRefData, setResetRefData] = React.useState<IFloadingRefs>();
  const handleResetCallback = React.useCallback((refid: IFloadingRefs) => {
    setResetRefData(refid);
  }, []);
  const [showGrid, setShowGrid] = React.useState<boolean>(false);
  const [selectedListData, setSelectedListData] = React.useState<any>(null);
  const [selectedtempListData, setSelectedtempListData] = React.useState<any>(
    null,
  );
  const [isOverAllModelOpen, setOverAllModelOpen] = React.useState<boolean>(
    false,
  );
  const [isDeptWiseModelOpen, setDeptWiseModelOpen] = React.useState<boolean>(
    false,
  );
  const [isConfirmationModelOpen, setConfirmationModelOpen] = React.useState<
    boolean
  >(false);
  const [removeFinalizeService, setRemoveFinalizeService] = React.useState<{
    isPopper: boolean;
    removeIndex: number;
    referenceElement: (EventTarget & HTMLButtonElement) | null;
  }>({
    isPopper: false,
    removeIndex: 0,
    referenceElement: null,
  });

  const [removeFeezeService, setRemoveFeezeService] = React.useState<{
    isPopper: boolean;
    removeIndex: number;
    referenceElement: (EventTarget & HTMLButtonElement) | null;
  }>({
    isPopper: false,
    removeIndex: 0,
    referenceElement: null,
  });
  const [removeResetService, setRemoveResetService] = React.useState<{
    isPopper: boolean;
    removeIndex: number;
    referenceElement: (EventTarget & HTMLButtonElement) | null;
  }>({
    isPopper: false,
    removeIndex: 0,
    referenceElement: null,
  });
  const {
    isFetching: isFormFetching,
    isRefetching: isFormRefetching,
    isLoading: isFormLoading,
    error: formError,
    data: formData,
    isError: isFormError,
    refetch,
  } = useQuery({
    queryKey: ["item_price_list"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      let formName = "bms_finalize_bill";

      const res = await GetUserFormRuleEP(formName);

      if (res.data[0]) {
        return res.data[0];
      }
      return {};
    },
  });
  React.useEffect(() => {

    if (props?.patient_encounter_id && props?.patient_encounter_id > 0 && props?.admission_number) {
      const vPatient =
      {
        "patient_id": 0,
        "registation_no": "",
        "patient_name": "",
        "gender": "",
        "age": "",
        "avtar": "",
        "patient_encounter_id": props?.patient_encounter_id || 0,
        "admission_number": props?.admission_number || "",
        "patient_bed_id": 0,
        "billing_header_id": props?.billing_header_id || 0
      }


      setValue("atc_search_result", {
        search_flag: "admission",
        patient_details: vPatient as any,
      });
    }
    if (props?.patient_encounter_id && props?.patient_encounter_id > 0 && !props?.admission_number && props?.admission_number === '') {
      const vPatient =
      {
        "patient_id": TemDeatils?.patient_id ?? 0,
        "registation_no": "",
        "patient_name": "",
        "gender": "",
        "age": "",
        "avtar": "",
        "patient_encounter_id": props?.patient_encounter_id || TemDeatils?.patient_encounter_id || 0,
        "admission_number": TemDeatils?.admission_number || "",
        "patient_bed_id": 0,
        "billing_header_id": TemDeatils?.billing_header_id || 0
      }


      setValue("atc_search_result", {
        search_flag: "admission",
        patient_details: vPatient as any,
      });
      setBillingHeaderId(Number(TemDeatils?.billing_header_id));
    }
  }, [props?.patient_encounter_id, TemDeatils]);
  React.useEffect(() => {
    if (
      patient_detail !== null &&
      patient_detail?.patient_encounter_id &&
      patient_detail?.billing_header_id
    ) {
      router.push(
        `/BMS/bms_finalize_bill?patient_encounter_id=${patient_detail?.patient_encounter_id}&bill_type=${"IPD"}`,
      );
      setRefreshKey(prev => prev + 1);
    }

    // if (!patient_detail) {
    //   setSectionProperties((prev) => ({
    //     ...prev,
    //     isNewLoading: true,
    //     sectionKey: uuidv4(),
    //   }));
    //   setSelectedtempListData(null);
    //   setSelectedListData(null);
    //   setShowGrid(false);
    //   setPatientEncounterId(0);
    //   setBillingHeaderId(0);
    //   setSelectedListTab(0);
    //   setTemDeatils(null)
    //   window.history.replaceState(null, "", window.location.pathname);

    //   setSectionProperties((prevState) => ({
    //     ...prevState,
    //     sectionKey: uuidv4(),
    //     isNewLoading: false,
    //   }));
    // }
  }, [patient_detail]);

  React.useEffect(() => {
    if (props.patient_encounter_id && props.patient_encounter_id > 0) {
      setPatientEncounterId(props.patient_encounter_id);
    }
    if (props.billing_header_id && props.billing_header_id > 0) {
      setBillingHeaderId(props.billing_header_id);
    }
  }, [props.patient_encounter_id, props.billing_header_id]);
  const {
    isLoading: BillAmountLoading,
    error: BillAmountErrors,
    isFetching: BillAmountFetching,
    data: BillAmountData,
    refetch: BillAmountdataref,
  } = useQuery({
    queryKey: ["BillAmountData", patient_detail?.billing_header_id],
    enabled: Number(patient_detail?.billing_header_id) > 0,
    refetchOnWindowFocus: false,
    queryFn: async () => {
      return await GetBillAmountDetailEP(
        patient_detail?.patient_encounter_id,
        patient_detail?.billing_header_id,
        0,
        "",
        "",
        true,
        5,
        1,
      );
    },
  });
  if (isFormError) {
    throw new CustomPageLoadError(
      "SERVER_ERROR",
      "E0001",
      "ItemPriceListFormDataQuery",
      "bms_item_price_list_section",
      null,
      "System error message",
      "Custom",
      "Oh no! Something went wrong.",
    );
  }
  const segmentColValues: IFinalizeBillTabs | undefined = React.useMemo(() => {
    const segmentValues: IFinalizeBillTabs = {};
    if (!isFormError && formData) {
      for (const [key, value] of Object.entries(formData)) {
        if (Array.isArray(value)) {
          for (const f_tabs of value) {
            segmentValues[
              (f_tabs.tab_internal_control_id as unknown) as "tab_patient_detail"
            ] = f_tabs;

            for (const c_tabs of Object.entries(f_tabs)) {
              var ccl = new Map();
              if (Array.isArray(c_tabs[1])) {
                for (const f_ccl of c_tabs[1]) {
                  ccl.set(f_ccl.column_internal_control_id, f_ccl);
                }

                segmentValues[
                  (f_tabs.tab_internal_control_id as unknown) as "tab_patient_detail"
                ]!.columns = Object.fromEntries(ccl);
              }
            }
          }
        }
      }

      return {
        ...(segmentValues as IFinalizeBillTabs),
        ...(segmentValues as IFinalizeBillTabs),
        column_form_rule_id: formData?.column_form_rule_id,
        form_name: formData?.form_name,
        display_name: formData?.display_name,
      } as IFinalizeBillTabs;
    }
  }, [formData]);

  const getPermission = React.useMemo(() => {
    return {
      add_allowed: props?.userPermission?.add_allowed ?? false,
      update_allowed: props?.userPermission?.update_allowed ?? false,
      delete_allowed: props?.userPermission?.delete_allowed ?? false,
      print_allowed_allowed: props?.userPermission?.print_allowed ?? false,
    };
  }, [props?.userPermission]);
  const handleGetBillStatus = React.useCallback(async (patientDetail: IPatientTemplateRes1 | null) => {
    await setTemDeatils(patientDetail)
  }, [TemDeatils]);
  const handleOnFinalizeBtn = (event: React.MouseEvent<HTMLButtonElement>) => {
    setRemoveFinalizeService({
      ...removeFinalizeService,
      isPopper: true,
      removeIndex: 1,
      referenceElement: event.currentTarget,
    });
  };
  const handleOnFreezeBtn = (event: React.MouseEvent<HTMLButtonElement>) => {
    setRemoveFeezeService({
      isPopper: true,
      removeIndex: 1,
      referenceElement: event.currentTarget,
    });
  };
  const handleOnResetBtn = (event: React.MouseEvent<HTMLButtonElement>) => {
    setRemoveResetService({
      isPopper: true,
      removeIndex: 1,
      referenceElement: event.currentTarget,
    });
  };
  const handleOnFreezeClose = () => {
    setRemoveFeezeService({
      ...removeFeezeService,
      isPopper: false,
      removeIndex: 0,
      referenceElement: null,
    });
  };
  const handleOnFinalizeClose = () => {
    setRemoveFinalizeService({
      ...removeFinalizeService,
      isPopper: false,
      removeIndex: 0,
      referenceElement: null,
    });
  };
  const handleOnResetClose = () => {
    setRemoveResetService({
      ...removeResetService,
      isPopper: false,
      removeIndex: 0,
      referenceElement: null,
    });
  };
  const overAllPopup = (
    <React.Fragment>
      <Grid container sx={{ ...containerSpacing1CSS }}>
        {segmentColValues?.tab_patient_detail?.tab_visibility && (
          <Grid xs={12}>
            <Bms_patient_details_templete_seg
              PatientEncounterId={PatientEncounterId}
            ></Bms_patient_details_templete_seg>
          </Grid>
        )}
        {segmentColValues?.tab_overall_discount?.tab_visibility && (
          <Grid sm={12} xs={12} md={12}>
            <Bms_over_all_discount_popup_seg
              ref={overAllRefData}
              SessionUser={SessionUser}
              BillingHeaderId={BillingHeaderId}
              tab_overall_discount={
                segmentColValues?.tab_overall_discount?.columns
              }
              refreshKey={refreshKey}
            />
          </Grid>
        )}
      </Grid>
    </React.Fragment>
  );
  const deptWisePopup = (
    <React.Fragment>
      <Grid container sx={{ ...containerSpacing1CSS }}>
        {segmentColValues?.tab_patient_detail?.tab_visibility && (
          <Grid xs={12}>
            <Bms_patient_details_templete_seg
              PatientEncounterId={PatientEncounterId}
            ></Bms_patient_details_templete_seg>
          </Grid>
        )}
        {segmentColValues?.tab_department_wise_discount?.tab_visibility && (
          <Grid sm={12} xs={12} md={12}>
            <Bms_department_wise_discount_popup_seg
              ref={departmentWiseRef}
              BillingHeaderId={BillingHeaderId}
              tab_department_wise_discount={
                segmentColValues?.tab_department_wise_discount?.columns
              }
            />
          </Grid>
        )}
      </Grid>
    </React.Fragment>
  );
  const confirmationPopup = (
    <React.Fragment>
      <Grid container sx={{ ...containerSpacing1CSS }}>
        {segmentColValues?.tab_patient_detail?.tab_visibility && (
          <Grid xs={12}>
            <Bms_patient_details_templete_seg
              PatientEncounterId={PatientEncounterId}
            ></Bms_patient_details_templete_seg>
          </Grid>
        )}
        {segmentColValues?.tab_confirmation?.columns?.txt_msg
          .column_visibility &&
          segmentColValues?.tab_confirmation?.tab_visibility && (
            <Grid xs={12} justifyContent={"center"}>
              <Alert
                variant="soft"
                color="danger"
                size="sm"
                startDecorator={<WarningAmberIcon fontSize="small" />}
              >
                You are not allowed to give discount for these items that have
                been generated invoice.
              </Alert>
            </Grid>
          )}
        {segmentColValues?.tab_confirmation?.tab_visibility && (
          <Grid sm={12} xs={12} md={12}>
            <Bms_discount_confirmation_popup_seg
              BillingHeaderId={BillingHeaderId}
              tab_confirmation={segmentColValues?.tab_confirmation?.columns}
            />
          </Grid>
        )}
        <Grid xs={12} justifyContent={"center"}>
          <Typography level="body-sm">
            Click YES to discount other items.
          </Typography>
        </Grid>
        {segmentColValues?.tab_confirmation?.tab_visibility &&
          segmentColValues?.tab_confirmation?.columns?.btn_no
            ?.column_visibility && (
            <Grid xs={6}>
              <Stack>
                <Button
                  variant="soft"
                  color="danger"
                  onClick={() => setConfirmationModelOpen(false)}
                  startDecorator={<CloseIcon fontSize="small" />}
                  title={
                    segmentColValues?.tab_confirmation?.columns?.btn_no
                      .column_display_name_1
                  }
                >
                  {
                    segmentColValues?.tab_confirmation?.columns?.btn_no
                      .column_display_name_1
                  }
                </Button>
              </Stack>
            </Grid>
          )}
        {segmentColValues?.tab_confirmation?.tab_visibility &&
          segmentColValues?.tab_confirmation?.columns?.btn_yes
            .column_visibility && (
            <Grid xs={6}>
              <Stack>
                <Button
                  startDecorator={<DoneIcon fontSize="small" />}
                  title={
                    segmentColValues?.tab_confirmation?.columns?.btn_yes
                      .column_display_name_1
                  }
                >
                  {
                    segmentColValues?.tab_confirmation?.columns?.btn_yes
                      .column_display_name_1
                  }
                </Button>
              </Stack>
            </Grid>
          )}
      </Grid>
    </React.Fragment>
  );
  const showFinalizeBtnPopper = removeFinalizeService.isPopper && (
    <React.Fragment>
      <Backdrop
        // className={classes.backdrop}
        sx={{ zIndex: 999 }}
        open={removeFinalizeService.isPopper}
      ></Backdrop>
      {segmentColValues?.tab_finalize_btn?.tab_visibility && (
        <Bms_finalize_btn_floading_popup_seg
          SessionUser={SessionUser}
          BillingHeaderId={BillingHeaderId}
          //  ref={finalizeRef}
          setSectionProperties={setSectionProperties}
          tab_finalize_btn={segmentColValues?.tab_finalize_btn?.columns}
          removeFinalizeService={removeFinalizeService}
          handleOnFinalizeClose={handleOnFinalizeClose}
          handleRefCallback={handleFinalizeRefCallback}
        />
      )}
    </React.Fragment>
  );
  const showFreezePopper = removeFeezeService.isPopper && (
    <React.Fragment>
      <Backdrop
        // className={classes.backdrop}
        sx={{ zIndex: 999 }}
        open={removeFeezeService.isPopper}
      ></Backdrop>
      {segmentColValues?.tab_freeze_btn?.tab_visibility && (
        <Bms_freeze_btn_floading_popup_seg
          setSectionProperties={setSectionProperties}
          SessionUser={SessionUser}
          BillingHeaderId={BillingHeaderId}
          tab_freeze_btn={segmentColValues?.tab_freeze_btn?.columns}
          removeFeezeService={removeFeezeService}
          handleOnFreezeClose={handleOnFreezeClose}
          handlefreezeCallback={handlefreezeCallback}
        />
      )}
    </React.Fragment>
    // </Backdrop>
  );
  const showResetPoper = removeResetService.isPopper && (
    <React.Fragment>
      <Backdrop
        // className={classes.backdrop}
        sx={{ zIndex: 999 }}
        open={removeResetService.isPopper}
      >
        {" "}
      </Backdrop>
      {segmentColValues?.tab_reset_btn?.tab_visibility && (
        <Bms_reset_btn_floading_popup_seg
          setSectionProperties={setSectionProperties}
          SessionUser={SessionUser}
          BillingHeaderId={BillingHeaderId}
          tab_reset_btn={segmentColValues?.tab_reset_btn?.columns}
          removeResetService={removeResetService}
          handleOnResetClose={handleOnResetClose}
          handleResetCallback={handleResetCallback}
        />
      )}
    </React.Fragment>
  );

  // console.log("selectedListData", selectedListData);
  // const handleonListClick = (selectedData?: any) => {
  //   setSelectedListData(selectedData);
  //   setShowGrid(true);
  // };
  // const handleonTempListClick = (selectedtempData?: any) => {
  //   setSelectedtempListData(selectedtempData);
  //   setShowGrid(true);
  // };
  const handleonListClick = React.useCallback((selectedData?: any) => {
    setSelectedtempListData(null);
    setSelectedListData(selectedData);
    setShowGrid(true);
  }, []);

  const handleonTempListClick = React.useCallback((selectedtempData?: any) => {
    setSelectedtempListData(selectedtempData);
    setShowGrid(true);
  }, []);
  const deptWiseAbortControllerRef = React.useRef<AbortController | null>(null);
  const HandleOnDeptWiseClick = async () => {
    debugger;

    // Cancel previous request
    deptWiseAbortControllerRef.current?.abort();

    // Create new controller
    const controller = new AbortController();
    deptWiseAbortControllerRef.current = controller;

    // Cancel after 300 seconds
    const timeoutId = setTimeout(() => {
      controller.abort();
    }, 300_000);

    setSectionProperties((prev) => ({
      ...prev,
      isSavingLoading: true,
    }));

    try {
      const deptWiseData =
        await departmentWiseRef.current?.getData();

      if (
        !deptWiseData ||
        !deptWiseData.entryRows ||
        deptWiseData.entryRows.length === 0
      ) {
        return;
      }

      const filteredEntryRows = deptWiseData.entryRows.filter(
        (r: any) =>
          r?.ddl_discount_approved_by?.employee_id !== null &&
          r?.ddl_discount_approved_by?.employee_id !== undefined &&
          r?.ddl_discount_approved_by?.employee_id !== ""
      );

      const jsonobj = {
        billing_header_id: BillingHeaderId,
        patient_encounter_id: PatientEncounterId,
        billing_line_id: null,
        discount_header_id: null,
        discount_type: "Discount_persent",
        discount_value: null,
        discount_level: null,
        approved_by: null,
        discount_approval_notes: null,
        discount_approved_by: null,
        json_finalize_items: null,
        json_finalize_department_wise_items:
          JSON.stringify(filteredEntryRows ?? []),
        flag: "DEPARTMENT_WISE",
        status: true,
        user_id: null,
        session_id: null,
        language_id: null,
        location_id: null,
        org_id: 5,
        installation_id: 1,
        json_filter: null,
        web_page_url: "BMS/bms_reset_edit_bill",
        password: null,
        approved_by_username: null,
      };

      console.log("Calling API...");

      const res =
        await InsertUpdateFinalizeBillItemDiscountEP(
          jsonobj,
          controller.signal
        );

      console.log("API response:", res);

      // Check cancellation
      if (controller.signal.aborted) {
        return;
      }

      toast[res.action as "success"](res?.title);

      setSectionProperties((prev) => ({
        ...prev,
        isSavingLoading: false,
        isNavigator: true,
      }));

      if (res.action === "success") {
        await departmentWiseRef.current?.getReftech();
        await BillAmountdataref();

        setRefreshKey((prev) => prev + 1);
      }

    } catch (error: any) {

      if (
        error?.code === "ERR_CANCELED" ||
        error?.name === "CanceledError" ||
        controller.signal.aborted
      ) {
        console.log("Department wise request cancelled");
        return;
      }

      console.error("Department wise API error:", error);
      toast.error("Something went wrong");

    } finally {
      clearTimeout(timeoutId);

      if (!controller.signal.aborted) {
        setSectionProperties((prev) => ({
          ...prev,
          isSavingLoading: false,
        }));
      }
    }
  };
  // const HandleOnDeptWiseClick = async () => {
  //   React.startTransition(async () => {
  //     setSectionProperties((prev) => ({
  //       ...prev,
  //       isSavingLoading: true,
  //     }));
  //     const deptWiseData = await departmentWiseRef.current?.getData();
  //     const filteredListData =
  //       deptWiseData?.list_data?.map((dept: any) => {
  //         const filteredDeptDiscounts =
  //           dept.department_discounts?.filter((d: any) => {
  //             const amount = parseFloat(d.discount_amount);
  //             const percent = parseFloat(d.discount_rate_percent);
  //             return (
  //               !isNaN(amount) &&
  //               amount !== 0 &&
  //               !isNaN(percent) &&
  //               percent !== 0
  //             );
  //           }) ?? [];
  //         const { item_list_json, ...restDept } = dept;

  //         return {
  //           ...restDept,
  //           department_discounts: filteredDeptDiscounts,
  //         };
  //       }) ?? [];

  //     if (
  //       !deptWiseData || deptWiseData.length === 0
  //     ) {
  //       setSectionProperties((prev) => ({
  //         ...prev,
  //         isSavingLoading: false,
  //       }));
  //       return;
  //     }
  //     const jsonobj = {
  //       billing_header_id: BillingHeaderId,
  //       patient_encounter_id: PatientEncounterId,
  //       billing_line_id: null,
  //       discount_header_id: null,
  //       discount_type: "Discount_persent",
  //       discount_value: null,
  //       discount_level: null,
  //       approved_by: null,
  //       discount_approval_notes: null,
  //       discount_approved_by: null,
  //       json_finalize_items: null,
  //       json_finalize_department_wise_items: JSON.stringify(
  //         deptWiseData?.entryRows ?? [],
  //       ),
  //       flag: "DEPARTMENT_WISE",
  //       status: true,
  //       user_id: null,
  //       session_id: null,
  //       language_id: null,
  //       location_id: null,
  //       org_id: 5,
  //       installation_id: 1,
  //       json_filter: null,
  //       web_page_url: "BMS/bms_reset_edit_bill",
  //       password: null,
  //       approved_by_username: null,
  //     };
  //     // console.log("jsonobj", jsonobj, deptWiseData?.entryRows)
  //     try {
  //       setSectionProperties((prev) => ({ ...prev, isSavingLoading: true }));
  //       const res = await InsertUpdateFinalizeBillItemDiscountEP(jsonobj);
  //       toast[res.action as "success"](res?.title);
  //       setSectionProperties((prev) => ({
  //         ...prev,
  //         isSavingLoading: false,
  //         isNavigator: true,
  //       }));

  //       if (res.action === "success") {
  //         await departmentWiseRef.current?.getReftech()
  //         await BillAmountdataref();
  //         setRefreshKey(prev => prev + 1);
  //         // handleClosePopper()
  //         // handleOnSearch()
  //       }
  //     } catch (error) {
  //       toast.error("something went wrong");
  //     } finally {
  //       setSectionProperties((prev) => ({
  //         ...prev,
  //         isSavingLoading: false,
  //       }));
  //     }
  //   });
  // };
  // const handleOnOverAllSave = async () => {
  //   React.startTransition(async () => {
  //     setSectionProperties((prev) => ({
  //       ...prev,
  //       isSavingLoading: true,
  //     }));
  //     const OverAllData = await overAllRefData.current?.getData();
  //     const deptDiscount = OverAllData?.depDiscountWiswData;
  //     if (
  //       !deptDiscount || deptDiscount.length === 0
  //     ) {
  //       setSectionProperties((prev) => ({
  //         ...prev,
  //         isSavingLoading: false,
  //       }));
  //       return;
  //     }


  //     const jsonobj = {
  //       billing_header_id: BillingHeaderId,
  //       patient_encounter_id: PatientEncounterId,
  //       billing_line_id: null,
  //       discount_header_id: null,
  //       discount_type: "Discount_persent",
  //       discount_value: null,
  //       discount_level: null,
  //       approved_by: null,
  //       discount_approval_notes: null,
  //       discount_approved_by: null,
  //       json_finalize_items: JSON.stringify(deptDiscount?.entryRows ?? []),
  //       json_finalize_department_wise_items: null,
  //       flag: "OVERALL",
  //       status: true,
  //       user_id: null,
  //       session_id: null,
  //       language_id: null,
  //       location_id: null,
  //       org_id: 5,
  //       installation_id: 1,
  //       json_filter: null,
  //       web_page_url: "BMS/bms_reset_edit_bill",
  //       password: null,
  //       approved_by_username: null,
  //     };
  //     // console.log("JSONDATa", jsonobj)
  //     try {
  //       setSectionProperties((prev) => ({ ...prev, isSavingLoading: true }));
  //       const res = await InsertUpdateFinalizeBillItemDiscountEP(jsonobj);
  //       toast[res.action as "success"](res?.title);
  //       setSectionProperties((prev) => ({
  //         ...prev,
  //         isSavingLoading: false,
  //         isNavigator: true,
  //       }));

  //       if (res.action === "success") {
  //         await overAllRefData.current?.getReftech()
  //         await BillAmountdataref();
  //         setRefreshKey(prev => prev + 1);
  //         // handleClosePopper()
  //         // handleOnSearch()
  //       }
  //     } catch (error) {
  //       toast.error("something went wrong");
  //     } finally {
  //       setSectionProperties((prev) => ({
  //         ...prev,
  //         isSavingLoading: false,
  //       }));
  //     }
  //   });
  // };

  const abortControllerRef = React.useRef<AbortController | null>(null);

  const handleOnOverAllSave = async () => {
    setSectionProperties((prev) => ({
      ...prev,
      isSavingLoading: true,
    }));
    abortControllerRef.current?.abort();

    const controller = new AbortController();
    abortControllerRef.current = controller;

    controller.signal.throwIfAborted?.();
    const timeoutId = setTimeout(() => {
      controller.abort();
    }, 300_000);

    React.startTransition(async () => {


      try {
        const OverAllData = await overAllRefData.current?.getData();
        const deptDiscount = OverAllData?.depDiscountWiswData;

        if (!deptDiscount || deptDiscount.length === 0) {
          return;
        }
        const filteredEntryRows = deptDiscount?.entryRows.filter(
          (r: any) =>
            r?.ddl_discount_approved_by?.employee_id !== null &&
            r?.ddl_discount_approved_by?.employee_id !== undefined &&
            r?.ddl_discount_approved_by?.employee_id !== ""
        );
        const jsonobj = {
          billing_header_id: BillingHeaderId,
          patient_encounter_id: PatientEncounterId,
          billing_line_id: null,
          discount_header_id: null,
          discount_type: "Discount_persent",
          discount_value: null,
          discount_level: null,
          approved_by: null,
          discount_approval_notes: null,
          discount_approved_by: null,
          json_finalize_items: JSON.stringify(
            filteredEntryRows ?? []
          ),
          json_finalize_department_wise_items: null,
          flag: "OVERALL",
          status: true,
          user_id: null,
          session_id: null,
          language_id: null,
          location_id: null,
          org_id: 5,
          installation_id: 1,
          json_filter: null,
          web_page_url: "BMS/bms_reset_edit_bill",
          password: null,
          approved_by_username: null,
        };

        const res = await InsertUpdateFinalizeBillItemDiscountEP(
          jsonobj,
          controller.signal
        );

        toast[res.action as "success"](res?.title);

        if (res.action === "success") {
          setSectionProperties((prev) => ({
            ...prev,
            isSavingLoading: false,
            isNavigator: true,
          }));
          await overAllRefData.current?.getReftech();
          await BillAmountdataref();
          setRefreshKey((prev) => prev + 1);
        }

      } catch (error: any) {
        if (
          error?.code === "ERR_CANCELED" ||
          error?.name === "CanceledError"
        ) {
          toast.error("Request cancelled after 5 minutes");
          return;
        }

        console.error(error);
        toast.error("Something went wrong");

      } finally {
        clearTimeout(timeoutId);

        setSectionProperties((prev) => ({
          ...prev,
          isSavingLoading: false,
        }));
      }
    });
  };

  const handleReCalculateAutoBill = React.useCallback(async () => {
    if (!PatientEncounterId || PatientEncounterId <= 0) {
      toast.error("Please Select Admission Number");
      return;
    }

    try {
      setIsReCalculatingAutoBill(true);

      const res = await RecalculateAutoBillingEP(
        BillingHeaderId,
        props?.bill_type ?? "IPD",
        PatientEncounterId,
        "RECALCULATE_AUTO_BILL",
        true,
        5,
        1
      );

      const action = res?.action;

      if (action === "success") {
        toast.success("Auto bill items have been re-calculated successfully.");

        const executedOn = res?.data?.service_executed_on;
        if (executedOn) {
          setLastAutoBillUpdatedOn(
            format(parseISO(executedOn), GlobalDateTimeFormat())
          );
        }

        BillAmountdataref();
        refetchHasServiceItem();
        setRefreshKey(prev => prev + 1);
      } else if (action) {
        toast[action as "warning" | "error"](res?.title);
      }
    } catch (err) {
      toast.error("Unable to re-calculate auto bill.");
    } finally {
      setIsReCalculatingAutoBill(false);
    }
  }, [BillingHeaderId, PatientEncounterId, props?.bill_type]);


  const isFinalOrFreeze = React.useMemo(() => {
    return (
      TemDeatils?.bill_status === 'Final' ||
      TemDeatils?.bill_status === 'Freeze'
    );
  }, [TemDeatils?.bill_status]);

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
    <React.Fragment>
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
        <FormProvider {...formMethods}>
          <Stack sx={{ flexDirection: "row", gap: "12px" }}>
            <Stack sx={{ flexDirection: "column", gap: "12px" }}>
              <ActionContainer renderFilters={undefined} renderMain={undefined}>
                <Stack about="actionstack" sx={headerStackFluid1CSS}>
                  <Grid container sx={{ ...containerSpacing2CSS }} md={5}>
                    <Grid xs={12} sm={12} md={7} lg={7}>
                      <PatientSearchRF
                        apiFn={() => {
                          return `${ApiBaseAddress}${vGlobalAPIPath}/v1/FDS/fds_patients/GetPatientQuickSearch?org_id=5&installation_id=1&flag=SUGGEST&reference_number=FOR_ADMISSION`;
                        }}
                        name="atc_search_result"
                        label="Admission No"
                        showmsg={"Admisission Number"}
                        startdisabled={true}
                        Flag="FOR_ADDMITTED_ADMISSION"
                      ></PatientSearchRF>
                    </Grid>
                  </Grid>
                  <ButtonContainer
                    P_ButtonSet={{
                      isNewVisible: false,
                    }}
                  // handleOnSubheaderButtonClick={handleOnSubheaderButtonClick}
                  >
                    <Grid
                      container
                      spacing={1}
                      justifyContent={"center"}
                      alignItems={"center"}
                    >
                      <Grid
                        display={"flex"}
                        justifyContent={"center"}
                        alignItems={"center"}
                        columnGap={1}
                      >
                        {/* {segmentColValues?.tab_overall_discount
                        ?.tab_visibility && (
                          <Button
                            // sx={{ width: "100%" }}
                            size="sm"
                            onClick={() => setOverAllModelOpen(true)}
                            startDecorator={<DiscountIcon fontSize="small" />}
                            title={
                              segmentColValues?.tab_overall_discount?.columns
                                ?.btn_name?.column_tool_tip ?? ""
                            }
                            variant="soft"
                            color="primary"
                          >
                            {
                              segmentColValues?.tab_overall_discount?.columns
                                ?.btn_name.column_display_name_1
                            }
                          </Button>
                        )}
                      {segmentColValues?.tab_department_wise_discount
                        ?.tab_visibility && (
                          <Button
                            //  sx={{ width: "100%" }}
                            size="sm"
                            onClick={() => setDeptWiseModelOpen(true)}
                            startDecorator={<LocalOfferIcon fontSize="small" />}
                            title={
                              segmentColValues?.tab_department_wise_discount
                                ?.columns?.btn_name?.column_tool_tip ?? ""
                            }
                            variant="soft"
                            color="primary"
                          >
                            {
                              segmentColValues?.tab_department_wise_discount
                                ?.columns?.btn_name?.column_display_name_1
                            }
                          </Button>
                        )} */}

                        {((Number(PatientEncounterId ?? 0) > 0 ||
                          Number(BillingHeaderId ?? 0) > 0) &&
                          profileMap?.["BMS_AUTO_BILLING"] === "Yes" &&
                          hasServiceItem === true) && (
                            <Tooltip
                              arrow
                              title={
                                lastAutoBillUpdatedOn
                                  ? `Last auto bill updated on: ${lastAutoBillUpdatedOn}`
                                  : "Re-Calculate Auto Bill"
                              }
                            >
                              <Button
                                size="sm"
                                color="success"
                                variant="soft"
                                disabled={TemDeatils?.bill_status === 'Final' || TemDeatils?.bill_status === 'Freeze'}
                                loading={isReCalculatingAutoBill}
                                onClick={handleReCalculateAutoBill}
                                startDecorator={<AutorenewIcon fontSize="small" />}
                              >
                                Re-Calc Bill
                              </Button>
                            </Tooltip>
                          )}

                        {segmentColValues?.tab_finalize_btn?.tab_visibility && (
                          <Button
                            // sx={{ width: "100%" }}
                            disabled={TemDeatils?.bill_status === 'Final' || TemDeatils?.bill_status === 'Freeze'}
                            ref={
                              removeFinalizeService.removeIndex === 1
                                ? finalizeRefData?.setReference
                                : null
                            }
                            size="sm"
                            onClick={(
                              event: React.MouseEvent<HTMLButtonElement>,
                            ) => handleOnFinalizeBtn(event)}
                            startDecorator={<TaskIcon fontSize="small" />}
                            title={
                              segmentColValues?.tab_finalize_btn?.columns
                                ?.btn_name?.column_tool_tip ?? ""
                            }
                            variant="solid"
                            color="primary"
                          >
                            {
                              segmentColValues?.tab_finalize_btn?.columns
                                ?.btn_name?.column_display_name_1
                            }
                          </Button>
                        )}
                      </Grid>

                      <Grid
                        display={"flex"}
                        justifyContent={"center"}
                        alignItems={"center"}
                        columnGap={1}
                      >

                        {segmentColValues?.tab_reset_btn?.tab_visibility && TemDeatils?.bill_status === 'Final' && (
                          <Button
                            // sx={{ width: "100%" }}
                            disabled={TemDeatils?.bill_status !== 'Final' && TemDeatils?.bill_status === 'Freeze'}
                            ref={resetRefData?.setReference}
                            size="sm"
                            onClick={(
                              event: React.MouseEvent<HTMLButtonElement>,
                            ) => handleOnResetBtn(event)}
                            title={
                              segmentColValues?.tab_reset_btn?.columns?.btn_name
                                ?.column_tool_tip ?? ""
                            }
                            startDecorator={
                              <RestorePageIcon fontSize="small" />
                            }
                            variant="soft"
                            color="danger"
                          >
                            {
                              segmentColValues?.tab_reset_btn?.columns?.btn_name
                                ?.column_display_name_1
                            }
                          </Button>
                        )}

                        {segmentColValues?.tab_freeze_btn?.tab_visibility && TemDeatils?.bill_status === 'Final' && (
                          <Button
                            //sx={{ width: "100%" }}
                            // disabled={TemDeatils?.bill_status === 'Freeze'}
                            size="sm"
                            ref={
                              removeFeezeService.removeIndex === 1
                                ? freezeRefData?.setReference
                                : null
                            }
                            onClick={(
                              event: React.MouseEvent<HTMLButtonElement>,
                            ) => handleOnFreezeBtn(event)}
                            title={
                              segmentColValues?.tab_freeze_btn?.columns
                                ?.btn_name?.column_tool_tip ?? ""
                            }
                            variant="soft"
                            color="danger"
                            startDecorator={
                              <MarkChatReadIcon fontSize="small" />
                            }
                          >
                            {
                              segmentColValues?.tab_freeze_btn?.columns
                                ?.btn_name?.column_display_name_1
                            }
                          </Button>
                        )}



                        {/* <Button
                          //  sx={{ width: "100%" }}
                          size="sm"
                          onClick={() => setConfirmationModelOpen(true)}
                        >
                          Test
                        </Button> */}
                      </Grid>
                    </Grid>
                  </ButtonContainer>
                </Stack>
              </ActionContainer>
              <Grid container sx={{ ...containerSpacing1CSS }} key={sectionProperty.sectionKey}>
                {alertStatuses.length > 0 && (
                  <Grid xs={12}>
                    <ATAlert status={alertStatuses} />
                  </Grid>
                )}
                {segmentColValues?.tab_patient_detail?.tab_visibility && (
                  <Grid
                    xs={12}
                    sx={{
                      order:
                        segmentColValues?.tab_patient_detail?.tab_sequence_no,
                    }}
                  >
                    <Bms_patient_details_templete_seg
                      handleGetBillStatus={handleGetBillStatus}
                      PatientEncounterId={PatientEncounterId}
                    ></Bms_patient_details_templete_seg>
                  </Grid>
                )}
                <Grid xs={12}>
                  <Tabs
                    value={selectedListTab}
                    onChange={handleTabChange}
                    variant="outlined"
                    aria-label="Pricing plan"
                    sx={{
                      ...tabSx,
                      display: "flex",
                      justifyContent: "space-between",
                      "--Tabs-spacing": "0.2rem",
                    }}
                  >
                    <TabList
                      sx={{
                        borderRadius: 5,
                        p: 0,
                        mb: 0.3,
                        [`& .${tabClasses.root}`]: {
                          fontSize: "sm",
                          fontWeight: "lg",
                          [`&.${tabClasses.focusVisible}`]: {
                            outlineOffset: "-4px",
                          },
                          [`&.${tabClasses.selected}`]: {
                            color: "white",
                            bgcolor: "var(--Main-Header-Background)",
                          },
                          [`&:not(.${tabClasses.selected})`]: {
                            bgcolor:
                              "var(--variant-softBg, var(--joy-palette-neutral-softBg, var(--joy-palette-neutral-100, #F0F4F8)))",
                            color: "gray",
                          },
                        },
                      }}
                    >
                      {/* <Tab disableIndicator variant="soft" sx={{ flexGrow: 1 }}>
                            New Requistion
                        </Tab> */}

                      <Tab
                        disableIndicator
                        variant="soft"
                        sx={{ flexGrow: 1, py: 0.3 }}
                        disabled={sectionProperty.isSavingLoading ?? false}
                      >
                        Item Wise
                      </Tab>



                      <Tab
                        disableIndicator
                        variant="soft"
                        sx={{ flexGrow: 1, py: 0.3 }}
                        disabled={sectionProperty.isSavingLoading ?? false}
                      >
                        Department Wise Discount
                      </Tab>
                      <Tab
                        disableIndicator
                        variant="soft"
                        sx={{ flexGrow: 1, py: 0.3 }}
                        disabled={sectionProperty.isSavingLoading ?? false}
                      >
                        Over All Discount
                      </Tab>
                    </TabList>

                    <TabPanel value={0} sx={{ mt: 0, pt: 0.3 }}>
                      <Grid container sx={{ ...containerSpacing1CSS }} key={refreshKey}>
                        {segmentColValues?.tab_bill_sattlement
                          ?.tab_visibility && (
                            <Grid
                              xs={12}
                              sm={10.8}
                              sx={{
                                order:
                                  segmentColValues?.tab_bill_sattlement
                                    ?.tab_sequence_no,
                              }}
                            >
                              <Bms_bill_settlement_grid_seg
                                selectedListData={selectedListData}
                                selectedtempListData={selectedtempListData}
                                BillingHeaderId={BillingHeaderId}
                                PatientEncounterId={PatientEncounterId}
                                showGrid={showGrid}
                                tab_bill_sattlement={
                                  segmentColValues.tab_bill_sattlement
                                }
                                BillAmountdataref={BillAmountdataref}
                                refreshKey={refreshKey}
                                isFinalOrFreeze={isFinalOrFreeze}
                              ></Bms_bill_settlement_grid_seg>
                            </Grid>
                          )}
                        {segmentColValues?.tab_temp_bill?.tab_visibility &&
                          segmentColValues?.tab_bill_date?.tab_visibility && (
                            <Grid
                              xs={12}
                              sm={1.2}
                              sx={{
                                order:
                                  segmentColValues?.tab_bill_date
                                    ?.tab_sequence_no,
                              }}
                            >
                              <Bms_billTemp_common_seg>
                                <Bms_bill_settlement_list_seg
                                  BillingHeaderId={BillingHeaderId}
                                  tab_bill_date={segmentColValues.tab_bill_date}
                                  handleonListClick={handleonListClick}
                                />
                                <Bms_temp_bill_list_seg
                                  selectedListData={selectedListData}
                                  BillingHeaderId={BillingHeaderId}
                                  tab_temp_bill={segmentColValues.tab_temp_bill}
                                  handleonListClick={handleonTempListClick}
                                />
                              </Bms_billTemp_common_seg>
                            </Grid>
                          )}
                      </Grid>
                    </TabPanel>
                    <TabPanel value={2} sx={{ mt: 0, pt: 0.3 }}>
                      <Grid container sx={{ ...containerSpacing1CSS }} key={refreshKey}>
                        <Grid
                          xs={12}
                          sx={{
                            display: "flex",
                            alignItems: "flex-end",
                            justifyContent: "flex-end",
                          }}
                        >
                          {segmentColValues?.tab_overall_discount
                            ?.tab_visibility &&
                            segmentColValues?.tab_overall_discount?.columns
                              ?.btn_save?.column_visibility && !isFinalOrFreeze && (
                              <Button
                                loading={sectionProperty.isSavingLoading}
                                startDecorator={<SaveIcon fontSize="small" />}
                                onClick={() => handleOnOverAllSave()}
                                //SaveIcon
                                title={
                                  segmentColValues?.tab_overall_discount
                                    ?.columns?.btn_save?.column_tool_tip ?? ""
                                }
                              >
                                {
                                  segmentColValues?.tab_overall_discount
                                    ?.columns?.btn_save?.column_display_name_1
                                }
                              </Button>
                            )}
                        </Grid>
                        {segmentColValues?.tab_overall_discount
                          ?.tab_visibility && (
                            <Grid sm={12} xs={12} md={12}>
                              <Bms_over_all_discount_popup_seg
                                ref={overAllRefData}
                                SessionUser={SessionUser}
                                BillingHeaderId={BillingHeaderId}
                                tab_overall_discount={
                                  segmentColValues?.tab_overall_discount?.columns
                                }
                                refreshKey={refreshKey}
                                isFinalOrFreeze={isFinalOrFreeze}
                              />
                            </Grid>
                          )}
                      </Grid>
                    </TabPanel>
                    <TabPanel value={1} sx={{ mt: 0, pt: 0.3 }}>
                      <Grid container sx={{ ...containerSpacing1CSS }} key={refreshKey}>
                        <Grid
                          xs={12}
                          sx={{
                            display: "flex",
                            alignItems: "flex-end",
                            justifyContent: "flex-end",
                          }}
                        >
                          {segmentColValues?.tab_department_wise_discount
                            ?.tab_visibility &&
                            segmentColValues?.tab_department_wise_discount
                              ?.columns?.btn_save?.column_visibility && !isFinalOrFreeze && (
                              <Grid xs={6}>
                                <Stack>
                                  <Button
                                    loading={sectionProperty.isSavingLoading}
                                    startDecorator={
                                      <SaveIcon fontSize="small" />
                                    }
                                    onClick={() => HandleOnDeptWiseClick()}
                                    title={
                                      segmentColValues
                                        ?.tab_department_wise_discount?.columns
                                        ?.btn_save.column_tool_tip ?? ""
                                    }
                                  >
                                    {
                                      segmentColValues
                                        ?.tab_department_wise_discount?.columns
                                        ?.btn_save.column_display_name_1
                                    }
                                  </Button>
                                </Stack>
                              </Grid>
                            )}
                        </Grid>
                        {segmentColValues?.tab_department_wise_discount
                          ?.tab_visibility && (
                            <Grid sm={12} xs={12} md={12}>
                              {/* < Bms_department_wise_discount_segment ref={departmentWiseRef} SessionUser={SessionUser}
                                BillingHeaderId={BillingHeaderId} refreshKey={refreshKey} /> */}
                              < Bms_department_wise_discount_new_segment ref={departmentWiseRef} SessionUser={SessionUser}
                                BillingHeaderId={BillingHeaderId} refreshKey={refreshKey} isFinalOrFreeze={isFinalOrFreeze} />
                              {/* <Bms_department_wise_discount_popup_seg
                                ref={departmentWiseRef}
                                BillingHeaderId={BillingHeaderId}
                                tab_department_wise_discount={
                                  segmentColValues?.tab_department_wise_discount
                                    ?.columns
                                }
                              /> */}
                            </Grid>
                          )}
                      </Grid>
                    </TabPanel>
                  </Tabs>
                </Grid>

                {segmentColValues?.tab_bill_amount_detail?.tab_visibility && (
                  <Grid
                    xs={12}
                    sx={{
                      order:
                        segmentColValues?.tab_bill_amount_detail
                          ?.tab_sequence_no,
                    }}
                  >
                    <Bms_bill_amount_details_seg
                      billAmount={BillAmountData?.data[0]}
                      tab_bill_amount_detail={
                        segmentColValues.tab_bill_amount_detail
                      }
                    ></Bms_bill_amount_details_seg>
                  </Grid>
                )}
              </Grid>
            </Stack>
          </Stack>
        </FormProvider>
      )}
      <Modal
        open={isOverAllModelOpen}
        onClose={() => setOverAllModelOpen(false)}
      >
        <ModalDialog sx={{ ...mobileModelCSS, p: 1, overflow: "hidden" }}>
          <DialogTitle sx={{ color: "#20a6bb", fontSize: "1rem" }}>
            {segmentColValues?.tab_overall_discount?.tab_display_name_1}
          </DialogTitle>
          <Divider />
          <DialogContent
            sx={{
              width: { xs: "100vw", md: "90vw" },
              paddingLeft: 0.5,
              paddingRight: 1,
              paddingTop: "0px",
              paddingBottom: "0px",
            }}
          >
            {overAllPopup}
          </DialogContent>
          <DialogActions>
            {segmentColValues?.tab_overall_discount?.tab_visibility &&
              segmentColValues?.tab_overall_discount?.columns?.btn_save
                ?.column_visibility && (
                <Grid xs={6}>
                  <Stack>
                    <Button
                      loading={sectionProperty.isSavingLoading}
                      startDecorator={<SaveIcon fontSize="small" />}
                      onClick={() => handleOnOverAllSave()}
                      //SaveIcon
                      title={
                        segmentColValues?.tab_overall_discount?.columns
                          ?.btn_save?.column_tool_tip ?? ""
                      }
                    >
                      {
                        segmentColValues?.tab_overall_discount?.columns
                          ?.btn_save?.column_display_name_1
                      }
                    </Button>
                  </Stack>
                </Grid>
              )}
            {segmentColValues?.tab_overall_discount?.tab_visibility &&
              segmentColValues?.tab_overall_discount?.columns?.btn_close
                ?.column_visibility && (
                <Grid xs={6}>
                  <Stack>
                    <Button
                      variant="soft"
                      color="danger"
                      onClick={() => setOverAllModelOpen(false)}
                      startDecorator={<CloseIcon fontSize="small" />}
                      title={
                        segmentColValues?.tab_overall_discount?.columns
                          ?.btn_close?.column_tool_tip ?? ""
                      }
                    >
                      {
                        segmentColValues?.tab_overall_discount?.columns
                          ?.btn_close?.column_display_name_1
                      }
                    </Button>
                  </Stack>
                </Grid>
              )}
          </DialogActions>
        </ModalDialog>
      </Modal>
      <Modal
        open={isDeptWiseModelOpen}
        onClose={() => setDeptWiseModelOpen(false)}
      >
        <ModalDialog sx={{ ...mobileModelCSS, p: 1, overflow: "hidden" }}>
          <DialogTitle sx={{ color: "#20a6bb", fontSize: "1rem" }}>
            Additional Discount - Department Wise
          </DialogTitle>
          <Divider />
          <DialogContent
            sx={{
              width: { xs: "100vw", md: "90vw" },
              paddingLeft: 0.5,
              paddingRight: 1,
              paddingTop: "0px",
              paddingBottom: "0px",
            }}
          >
            {deptWisePopup}
          </DialogContent>
          <DialogActions>
            {segmentColValues?.tab_department_wise_discount?.tab_visibility &&
              segmentColValues?.tab_department_wise_discount?.columns?.btn_save
                ?.column_visibility && (
                <Grid xs={6}>
                  <Stack>
                    <Button
                      loading={sectionProperty.isSavingLoading}
                      startDecorator={<SaveIcon fontSize="small" />}
                      onClick={() => HandleOnDeptWiseClick()}
                      title={
                        segmentColValues?.tab_department_wise_discount?.columns
                          ?.btn_save.column_tool_tip ?? ""
                      }
                    >
                      {
                        segmentColValues?.tab_department_wise_discount?.columns
                          ?.btn_save.column_display_name_1
                      }
                    </Button>
                  </Stack>
                </Grid>
              )}
            {segmentColValues?.tab_department_wise_discount?.tab_visibility &&
              segmentColValues?.tab_department_wise_discount?.columns?.btn_close
                ?.column_visibility && (
                <Grid xs={6}>
                  <Stack>
                    <Button
                      variant="soft"
                      color="danger"
                      onClick={() => setDeptWiseModelOpen(false)}
                      startDecorator={<CloseIcon fontSize="small" />}
                      title={
                        segmentColValues?.tab_department_wise_discount?.columns
                          ?.btn_close.column_tool_tip ?? ""
                      }
                    >
                      {
                        segmentColValues?.tab_department_wise_discount?.columns
                          ?.btn_close.column_display_name_1
                      }
                    </Button>
                  </Stack>
                </Grid>
              )}
          </DialogActions>
        </ModalDialog>
      </Modal>
      <Modal
        open={isConfirmationModelOpen}
        onClose={() => setConfirmationModelOpen(false)}
      >
        <ModalDialog layout="center" sx={{
          maxWidth: 800, width: '100%', ":root": {
            "--Card-padding": "0px",
          }
        }}>
          {/* <DialogTitle sx={{ color: "#20a6bb", fontSize: "1rem" }}>
            Confirmation
          </DialogTitle>
          <Divider /> */}
          <LayoutSet1
            title=" Confirmation"

            sx={{
              borderRadius: "16px",
              margin: 0,
              boxShadow: "none",
              borderColor: "divider",
            }}
          >
            {/* <DialogContent> */}
            {confirmationPopup}</LayoutSet1>
          {/* </DialogContent> */}
        </ModalDialog>
      </Modal>
      {showFinalizeBtnPopper}
      {showFreezePopper}
      {showResetPoper}
    </React.Fragment>
  );
};
export default React.memo(Bms_finalize_bill_sec);
Bms_finalize_bill_sec.displayName = "Bms_finalize_bill_sec";
