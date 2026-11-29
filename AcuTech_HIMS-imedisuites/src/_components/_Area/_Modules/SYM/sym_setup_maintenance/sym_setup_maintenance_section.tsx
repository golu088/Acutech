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
  IconButton,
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



import { useQuery } from "@tanstack/react-query";
import { GetUserFormRuleEP } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/SYM_FormsRulesWEB";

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

import { iconSize_15px } from "@acutech_appearance/iconSize";
import TextAreaRF from "@acutech_lib/TextAreaRF";
import { useRouter } from "next/navigation";
import { GetQuickCodesEP } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/sym_quick_codesWEB";
import { IQuickCode } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/Isym_quick_codesWEB";
import Sym_setup_maintenance_seg from "./sym_setup_maintenance_seg";
import { IPatientReqDetailsTabs } from "@acutech_modules/HCS/hcs_requisition_internal/Ihcs_requisition_internal_section";
import Sym_setup_maintenance_navigator_seg from "./sym_setup_maintenance_navigator_seg";
import { GetProfileFormEP } from "@acutech_WEP_FORMS/SYM/sym_setup_maintenance/sym_setup_maintenanceWEB";
import { SxProps } from "@mui/material";
import ClearAllIcon from "@mui/icons-material/ClearAll";
import SearchIcon from "@mui/icons-material/Search";
import InputRF from "@acutech_lib/InputRF";


export interface IEmployee {
  employee_id: number;
  employee_name: string;
  employee_code: string;
}
  const buttonSx: SxProps = {
    minHeight: "24.8px",
    height: "24.8px",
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
  
  txt_search?:string
}
const defaultValue: IDefault = {

  txt_search: "",
};
interface Iprops {
  job_profile_master_id: number | null;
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

export type IBillDataRef = {
  getData(): { data: any[] };
  clearAll(): boolean;
};
const Sym_setup_maintenance_section = (props: Iprops) => {
  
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


  const [navClickShow, setNavClickShow] = React.useState<String>("");
  const [patientFlag, setPatientsFlag] = React.useState<string>("");
  const [patientStatus, setPatientsStatus] = React.useState<String>("");
  console.log("navClickShow", navClickShow);
  const [job_profile_master_id, setjob_profile_master_id] = React.useState<
    number
  >(props?.job_profile_master_id ?? 0);
  console.log("job_profile_master_id", props?.job_profile_master_id);

  const navClickShowback = React.useCallback(
    (testType: string) => {
      //window.history.replaceState(null, "", window.location.pathname);
      setValue("txt_search","")
       console.log("call1", props?.flag);
      if (props?.flag || testType) {
        console.log("call1", props?.flag);
        console.log("call2", testType);

        if (props?.flag) {
        //   setValue("tgl_btn_patient_type", props?.flag);
        //   setNavClickShow(props?.flag);
        } else {
         
        }
      }
    },
    [props?.flag, props?.job_profile_master_id]
  );

  const handleOnstoreReqData = React.useCallback(
    (storeReqDetailItemList: any) => {
      console.log("storeReqDetailItemList", storeReqDetailItemList);
      setSectionProperties((prev) => ({
        ...prev,

        storeReqDetailItemList: storeReqDetailItemList,
      }));
    },

    [sectionProperty, props?.job_profile_master_id]
  );

  React.useEffect(() => {
    if (props?.flag) {
      
      setNavClickShow(props?.flag);
    }
  }, [props?.job_profile_master_id]);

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



  React.useEffect(() => {
    console.log("call121");

    if (props?.flag != null && props?.flag != "") {
      console.log("props?.flag", props?.flag);
      //setValue("tgl_btn_patient_type", props?.flag);
    }
  }, [job_profile_master_id > 0]);

  // React.useEffect(() => {
  //   console.log("call", "call");
  //   if (props?.flag != null && props?.flag != "") {
  //     setValue("tgl_btn_patient_type", props?.flag);
  //   }
  // }, [job_profile_master_id > 0]);












  

  const clearAllSegmentField = async (flag: "ALL" | "NOT_ALL") => {
    setSectionProperties((prev) => ({
      ...prev,
      isNewLoading: true,
      isNavigator: false,
    }));
  
    setSectionProperties((prev) => ({
      ...prev,
      isNewLoading: false,
      isNavigator: false,
      department_from_id: 0,
      employee_name: null,
      storeReqDetailItemList: [],
    }));
    window.history.replaceState(null, "", window.location.pathname);
    
  };  const search=watch("txt_search")
    const onHandleFilterClick=()=>{
       window.history.replaceState(null, "", window.location.pathname);
     // if(search!=""){
 refetchGlobalFrom();
     // }

  }

  const handleOnClearClick = () => {
      window.history.replaceState(null, "", window.location.pathname);
    setValue("txt_search","")
    refetchGlobalFrom();

  };
    const {
    data: globalFromList,
    refetch: refetchGlobalFrom,
    isLoading: isGlobalFromLoading,
    isFetching: isglobalFromFetching,
    
  } = useQuery({
    queryKey: [
      "ProfileFormGlobal",
      
    ],
     enabled: !!search?.trim(), 
    queryFn: async () => {
      return await GetProfileFormEP(
     0,
      'GLOBAL',
      search

        
      );
    },
  });
console.log("globalFromList",globalFromList)

  console.log("sectionProperty ", sectionProperty);
  const {
    data: billDetailsList,
    refetch: refetchBillDetails,
    isLoading: isBillDetailsLoading,
    isFetching: isBillDetailsFetching,
  } = useQuery({
    queryKey: [
      "ProfileForm",
      props?.job_profile_master_id
    ],
   enabled: !!props?.job_profile_master_id,
    queryFn: async () => {
      return await GetProfileFormEP(
      Number(props?.job_profile_master_id) ?? null,
      '',
      ''

        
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
      "Sym_setup_maintenance_section",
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
                            <Grid xs={12} sm={6} md={8} lg={8}>
                                            <InputRF
                                              name="txt_search"
                                              label={"Search"}
                                              //isRequired
                                            // rules={{ ...vsTextFielderequired("Admission No.") }}
                                            ></InputRF>
                                          </Grid>
                       <Grid
                                     xs={12}
                    sm={2.2}
                    md={2.2}
                    lg={2.2}
                    sx={{
                      display: "flex",
                     // justifyContent: { xs: "center" },
                      alignItems: 'flex-end'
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
                                            //loading={isBookingDetailLoading ?? false}
                                          onClick={onHandleFilterClick}
                                          >
                                            SEARCH
                                          </Button>
                    
                                          <IconButton
                                            title="Clear All"
                                            variant="soft"
                                            color="danger"
                                            sx={buttonSx}
                                            onClick={handleOnClearClick}
                                          >
                                            <ClearAllIcon></ClearAllIcon>
                                          </IconButton>
                                        </Stack>
                                      </Grid>
                      </Grid>
                    </Box>
             
                  </Stack>
                </ActionContainer>
                <Grid
                  key={sectionProperty.sectionKey}
                  container
                  sx={{ ...containerSpacing1CSS }}
                >
                  {/* {segmentColValues?.tab_patient_details?.tab_visibility &&
                    tooglebtn != "STORE_REQUISITION" && (
                      <Grid xs={12}>
                     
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
                    )} */}

                      <Grid xs={12}>
                        <Sym_setup_maintenance_seg
                          ref={BillDataRef}
                          tab_medicine_requisition={
                            segmentColValues?.tab_medicine_requisition
                          }
                          patient_encounter_id={
                             0
                          }
                          isBillDetailsLoading={isBillDetailsLoading}
                          handleOnClickOrderBy={handleOnClickOrderBy}
                          handleOnClickSearch={handleOnClickSearch}
                          billDetailsList={ Number(props?.job_profile_master_id) > 0 ? billDetailsList : globalFromList}
                        />
                      </Grid>
                  
                </Grid>
              </Stack>
            </ErrorBoundary>

            <NavigatorContainer>
              <ErrorBoundary fallback={<div>Something went wrong...!</div>}>
                {segmentColValues?.tab_nav_details_tab?.tab_visibility && (
                  <Sym_setup_maintenance_navigator_seg
                    navClickShowback={navClickShowback}
                    onHandleItemClick={onHandleItemClick}
                    tab_nav_details_tab={segmentColValues?.tab_nav_details_tab}
                    sectionProperty={sectionProperty.isNavigator}
                    job_profile_master_id={props?.job_profile_master_id ?? 0}
                    tooglebtn={''}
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
export default React.memo(Sym_setup_maintenance_section);
Sym_setup_maintenance_section.displayName =
  "Sym_setup_maintenance_section";
