"use client";
import {
  containerSpacing1CSS,
  containerSpacing2CSS,
  headerBoxFluid1CSS,
  headerStackFluid1CSS,
  inputStartDecorator1CSS,
} from "@acutech_appearance/customStyle";
import ActionContainer from "@acutech_CONTAINTER/ActionContainer";
import ButtonContainer from "@acutech_CONTAINTER/ButtonContainer";
import NavigatorContainer from "@acutech_CONTAINTER/NavigatorContainer";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import ClickAwayListener from "react-click-away-listener";
import {
  Avatar,
  Box,
  Button,
  ButtonGroup,
  CircularProgress,
  Divider,
  Dropdown,
  Grid,
  ListItemDecorator,
  Menu,
  MenuButton,
  MenuItem,
  MenuList,
  Option,
  Sheet,
  Stack,
  Typography,
  Card,
  CardActions,
  CardContent,
} from "@mui/joy";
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
import * as React from "react";
import { ErrorBoundary } from "react-error-boundary";
import Dms_pathology_test_result_navigator_seg from "./dms_pathology_test_result_navigator_seg";
import Dms_pathology_test_result_patient_details_seg from "./dms_pathology_test_result_patient_details_seg";
import Dms_pathology_test_result_investigation_list_seg from "./dms_pathology_test_result_investigation_list_seg";
import { AV_flipUpMap } from "@acutech_utils/AnimationVariant";
import InputRF from "@acutech_lib/InputRF";
import SelectRF from "@acutech_lib/SelectRF";
import { FormProvider, useForm } from "react-hook-form";
import { v4 as uuidv4 } from "uuid";
import ThumbUpIcon from "@mui/icons-material/ThumbUp";
import SaveIcon from "@mui/icons-material/Save";
import EditIcon from "@mui/icons-material/Edit";
import StopIcon from "@mui/icons-material/Stop";
import ThumbDownIcon from "@mui/icons-material/ThumbDown";
import { GetUserFormRuleEP } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/SYM_FormsRulesWEB";
import { useQuery } from "@tanstack/react-query";

import {
  IAntibiotic,
  IBillingLine,
  IBillingLineClub,
  IBillingTest,
  ICultureBillingDetail,
  IFluidTest,
  IGroupBillingLine,
  IGroupTypeList,
  IGroupTypeSampleData,
  IHeaderData,
  INumClubSampleData,
  INumericTextBillingData,
  INumericTextLine,
  INumericTextLineData,
  INumGroupSampleData,
  IPathologyPermission,
  IPathologyTestResultTabs,
  ISampleNumData,
  ITabularDataDetails,
  ITabularLine,
  TextPathologyTest,
} from "./Idms_pathology_test_result_entry_sec";
import ReplayIcon from "@mui/icons-material/Replay";
import { CustomPageLoadError } from "@acutech_utils/uErrors/CustomPageLoadError";
import Loader1 from "../../../../_Layouts/Loader1";
import { AnimatePresence, motion } from "framer-motion";
import { toast } from "react-toastify";

import { IField } from "./dms_pathology_tabular_table_content_seg";
import { ICulture } from "../dms_test_components_culture_form/dms_test_components_culture_preview_segment";
import { ITabularTest } from "./dms_pathology_tabluar_seg";
import {
  GetPathologyTestResultEP,
  InsertUpdatePatientPathoTestResultsEP,
  UpdatePathoPatientResultApprovalStatusEP,
} from "@acutech_WEP_FORMS/DMS/dms_patient_test_resultWEB/dms_patient_test_resultWEB";
import { GetProfileValuesEP } from "@acutech_WEP_GLOBAL/SYM/sym_profilesWEB/sym_profilesWEB";
import { GetGetPathologistEP } from "@acutech_WEP_GLOBAL/EMS/ems_employeesWEB/ems_employeesWEB";
import { GetStatusValueEP } from "@acutech_WEP_GLOBAL/SYM/SYM_StatusWEB/SYM_StatusWEB";
import { GetDoctorsAgainstSpecializationEP } from "@acutech_WEP_GLOBAL/FDS/fds_doctors_specializationsWEB/fds_doctors_specializationsWEB";
import yearsToMonths from "date-fns/yearsToMonths";
import { IPatientAdmissionBillingDetails } from "@acutech_WEP_GLOBAL/FDS/fds_patient_detailsWEB/Ifds_patient_detailsWEB";
import { IPatientRegDetailsTem1 } from "@acutech_modules/FDS/fds_templates/Ifds_patient_registration_details_segment";
import { IPatientTemplateRes1 } from "@acutech_modules/FDS/fds_templates/fds_patient_admitted_details_segment1";
import { format } from "date-fns";
import { GetUserPermissionEP } from "@acutech_WEP_GLOBAL/SYM/sym_user_permissionsWEB/sym_user_permissionsWEB";
import {
  IPermissionData,
  ISegment,
} from "@acutech_WEP_GLOBAL/SYM/sym_user_permissionsWEB/Isym_user_permissionsWEB";
import { IABDMPushDataEP } from "@acutech_modules/SYM/sym_abdm_data_transfer/Isym_abdm_data_transfer";
import { ABDMPushDataEP } from "@acutech_WEP/Task/HIU/sym_abdm_data_upload_headerWEB/sym_abdm_data_upload_headerWEB";
import PathogyConfirmFloating from "./PathogyConfirmFloating";
import { IGetProfileValuesEP } from "@acutech_WEP_GLOBAL/SYM/sym_profilesWEB/Isym_profilesWEB";
import {
  GetIPDPatientTestResultPrintEP,
  GetOPDPatientTestResultPrintEP,
} from "@acutech_WEP/Report/DMS/dms_patient_test_result_exportWEB/dms_patient_test_result_exportWEB";
import { GetPatientTestResultLineReportEP } from "@acutech_WEP/Report/DMS/dms_patient_test_results_reportWEB/dms_patient_test_results_reportWEB";

import { useBackdrop } from "@acutech_LAYOUTS/BackdropProvider";
const PROFILE_VALUE_KEYS = ["ABDM_DATA_LINK", "SAMLE_COLLECTION_REQUIRED"];

type ILoadings = {
  isNewLoading: boolean;
  isSavingLoading: boolean;
  sectionKey: string;
  isPrinting?: boolean;
};
export interface IData {
  // tabular: IField[];
}
export type IInvestigationListDataRef = {
  getData(): {
    tabularJsonData: {
      tabular_data: ITabularDataDetails[];
    };

    numericJsonData: IBillingTest[];
    groupTypeJson: IGroupBillingLine[];
    numericGroupType: IBillingTest[];
    groupTypeList: IGroupBillingLine[];
    numericClub: IBillingTest[];
    numericText: {
      params: INumericTextBillingData[];
    };
    cultureData: ICultureBillingDetail[];
    textData: {
      params: TextPathologyTest[];
      upLoadId: {
        upload_document_id: number;
      }[];
    };
    fluidData: IFluidTest[];
  };
  printTemp(): { printTemplate: boolean };
  approveData(): IHeaderData[];
  refech: () => Promise<void>;
};
interface IActionFields {
  ddl_default_pathologist_1: string;
  ddl_default_pathologist_2: string;
  ddl_default_pathologist_3: string;
}
const initValues: IActionFields = {
  ddl_default_pathologist_1: "0",
  ddl_default_pathologist_2: "0",
  ddl_default_pathologist_3: "0",
};
let count1 = 0;
interface IProps {
  billing_number: number | string | null;
  bill_type: string | null;
  billing_date: string | null;
  billing_header_id: string | number | null;
  patient_test_result_id: string | null | number;
  userPermission: IPermissionData | undefined;
}
type MenuButtonClickType = "HOLD" | "APPROVE";
interface ICheck {
  isManual: boolean;
  template_header_id: number;
}
interface INavRef {
  refresh: () => Promise<void>;
}

const SplitButtonGroup = React.memo(
  ({
    handleOnClick,
    handleMenuItemClick,
    checkCodeType,
    saveBnLoading,
    about,
  }: {
    handleOnClick?: (isUpdate: boolean) => void;
    handleMenuItemClick?: (buttonType: MenuButtonClickType) => void;
    checkCodeType?: ICheck;
    saveBnLoading?: boolean;
    about: string;
  }) => {
    const [Buttonopen, setButtonOpen] = React.useState(false);

    const isManual = checkCodeType?.isManual;

    const handleOpenChange = React.useCallback(
      (event: React.SyntheticEvent | null, isOpen: boolean) => {
        setButtonOpen(isOpen);
      },
      [],
    );

    const handleClose = React.useCallback(() => {
      setButtonOpen(false);
    }, []);

    const template_header_id = checkCodeType?.template_header_id ?? 0;

    return (
      <ButtonGroup
        about={about}
        size="sm"
        variant="solid"
        color="primary"
        sx={{
          maxHeight: "24.8px",
        }}
        aria-label="split button"
      >
        {isManual === true && (
          <Button
            title={
              isManual == true &&
              (template_header_id && template_header_id > 0) === true
                ? "Update Template"
                : "Save Template"
            }
            loading={saveBnLoading ?? false}
            onClick={() =>
              handleOnClick &&
              handleOnClick(
                isManual &&
                  isManual === true &&
                  template_header_id &&
                  template_header_id > 0
                  ? true
                  : false,
              )
            }
          >
            {isManual == true &&
            (template_header_id && template_header_id > 0) === true
              ? "Update"
              : "Save"}
          </Button>
        )}

        {Number(template_header_id ?? 0) > 0 && (
          <Dropdown
            // about={about}
            open={Buttonopen}
            onOpenChange={handleOpenChange}
          >
            <MenuButton
              size="sm"
              data-last-child
              variant="solid"
              sx={{
                backgroundColor: "rgb(17 156 177)",
              }}
              color="primary"
            >
              <ArrowDropDownIcon fontSize="small" />
            </MenuButton>

            <Menu size="sm">
              <ClickAwayListener about={about} onClickAway={handleClose}>
                <MenuList
                  id="split-button-menu"
                  about={about}
                  size="sm"
                  sx={{
                    border: "none",
                    "& .MuiSvgIcon-root": {
                      fontSize: "18px",
                    },
                  }}
                >
                  <MenuItem
                    title="Approve"
                    about={about}
                    sx={{
                      height: "21px",
                    }}
                    onClick={(event) =>
                      handleMenuItemClick && handleMenuItemClick("APPROVE")
                    }
                  >
                    <ListItemDecorator
                      sx={{
                        "& .MuiSvgIcon-root": {
                          fontSize: "18px",
                        },
                      }}
                    >
                      {/* <ModeIcon></ModeIcon> */}
                    </ListItemDecorator>{" "}
                    Approve
                  </MenuItem>
                  <Divider></Divider>

                  <MenuItem
                    title="Hold"
                    about={about}
                    sx={{
                      height: "21px",
                    }}
                    onClick={(event) =>
                      handleMenuItemClick && handleMenuItemClick("HOLD")
                    }
                  >
                    <ListItemDecorator>
                      {/* <DoNotDisturbOnIcon></DoNotDisturbOnIcon> */}
                    </ListItemDecorator>{" "}
                    Hold
                  </MenuItem>
                </MenuList>
              </ClickAwayListener>
            </Menu>
          </Dropdown>
        )}
      </ButtonGroup>
    );
  },
);
SplitButtonGroup.displayName = "SplitButtonGroup";

const Dms_pathology_test_result_entry_sec = (props: IProps) => {
  console.log("count==1", count1++);
  const InvestigationListData = React.useRef<IInvestigationListDataRef>(null);
  const navigatorRef = React.useRef<INavRef>(null);
  const abdmLinkButtonRef = React.useRef<HTMLButtonElement | null>(null);

  const [sectionProperty, setSectionProperties] = React.useState<ILoadings>({
    isNewLoading: false,
    isSavingLoading: false,
    sectionKey: uuidv4(),
    isPrinting: false,
  });

  const formMethods = useForm({
    mode: "onBlur",
    defaultValues: initValues,
  });
  const [removeService, setRemoveService] = React.useState({
    isPopper: false,
    removeIndex: 0,
  });
  const [abdmLinkBnAnchor, setABDMLinkBnAnchor] =
    React.useState<HTMLElement | null>(null);
  const [abdmRefNumber, setABDMRefNumber] = React.useState<
    string | undefined
  >();
  const backdrop = useBackdrop();
  const [openABDMLinkBnPopup, setOpenABDMLinkBnPopup] = React.useState(false);

  const [abhaLinkPopper, setAbhaLinkPopper] = React.useState({
    isLinking: false,
  });
  const {
    isLoading: isPathologistLoading,
    error: Pathologistserror,
    data: PathologistLists,
    isFetching: isPathologistFetching,
    isError: isPathologistError,
    refetch: Pathologistref,
  } = useQuery({
    queryKey: ["pathology_test_result_entry_CategoryLists_pathologists"],

    refetchOnWindowFocus: false,
    queryFn: async () => {
      return await GetGetPathologistEP("", 4, true);
    },
  });

  const {
    isLoading: isprofileValueLoading,
    error: profileValueerror,
    data: profileValueData,
    isFetching: isprofileValueFetching,
    isError: isprofileValueError,
    refetch: profileValueref,
  } = useQuery<IGetProfileValuesEP[]>({
    queryKey: ["pathology", "GetProfileValuesEP"],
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

  const sampleRequriedProfile = profileValueData?.find(
    (x) => x.profile_code === "SAMLE_COLLECTION_REQUIRED",
  );

  const profileMap = React.useMemo(() => {
    return (
      profileValueData?.reduce<Record<string, string>>((acc, cur) => {
        acc[cur.profile_code] = cur.profile_defind_value ?? "";
        return acc;
      }, {}) ?? {}
    );
  }, [profileValueData]);

  const getProfileValue = React.useMemo(() => {
    const isShowAbhaLinkButon = profileMap?.["ABDM_DATA_LINK"];
    return {
      isShowAbhaLinkButon: isShowAbhaLinkButon?.toLowerCase() === "yes",
    };
  }, [profileMap]);

  const {
    handleSubmit,
    watch,
    setValue,
    clearErrors,
    reset,
    getValues,
    formState: { isValid: fromIsValid },
    setFocus,
  } = formMethods;
  const { data: getApprovalStatusValue } = useQuery({
    queryKey: ["DMS_TEST_APPROVAL_STATUS"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      return await GetStatusValueEP("DMS_TEST_APPROVAL_STATUS");
    },
  });
  const { data: getStatusValue } = useQuery({
    queryKey: ["statusValueKey"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      return await GetStatusValueEP("DMS_TEST_STATUS");
    },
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
    queryKey: ["pathology_test_result_entry"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      let formName = "dms_pathology_test_result_entry";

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
      "PathologyTestResultEntryDataQuery",
      "dms_pathology_test_result_entry_sec",
      null,
      "System error message",
      "Custom",
      "Oh no! Something went wrong.",
    );
  }
  const segmentColValues: IPathologyTestResultTabs | undefined =
    React.useMemo(() => {
      const segmentValues: IPathologyTestResultTabs = {
        tab_pathology_test_result_entry: undefined,
      };
      if (!isFormError && formData) {
        for (const [key, value] of Object.entries(formData)) {
          if (Array.isArray(value)) {
            for (const f_tabs of value) {
              segmentValues[
                f_tabs.tab_internal_control_id as unknown as "tab_pathology_test_result_entry"
              ] = f_tabs;

              for (const c_tabs of Object.entries(f_tabs)) {
                var ccl = new Map();
                if (Array.isArray(c_tabs[1])) {
                  for (const f_ccl of c_tabs[1]) {
                    ccl.set(f_ccl.column_internal_control_id, f_ccl);
                  }

                  segmentValues[
                    f_tabs.tab_internal_control_id as unknown as "tab_pathology_test_result_entry"
                  ]!.columns = Object.fromEntries(ccl);
                }
              }
            }
          }
        }

        return {
          ...(segmentValues as IPathologyTestResultTabs),
          ...(segmentValues as IPathologyTestResultTabs),
          column_form_rule_id: formData?.column_form_rule_id,
          form_name: formData?.form_name,
          display_name: formData?.display_name,
        } as IPathologyTestResultTabs;
      }
    }, [formData]);

  const [billingNo, setBillingNo] = React.useState({
    billing_num: props?.billing_number,
    bill_type: props?.bill_type,
    billing_header_no: props?.billing_header_id,
    billing_date: props?.billing_date,
    patient_test_result_id:
      props?.patient_test_result_id === "null"
        ? 0
        : Number(props?.patient_test_result_id),
  });
  const [saveTab, setSaveTab] = React.useState<string>("");
  React.useEffect(() => {
    if (
      props?.billing_number &&
      props?.bill_type &&
      props?.billing_date &&
      props?.billing_header_id &&
      props?.patient_test_result_id
    ) {
      setBillingNo({
        billing_num: props?.billing_number,
        bill_type: props?.bill_type,
        billing_header_no: props?.billing_header_id,
        billing_date: props?.billing_date,
        patient_test_result_id:
          props?.patient_test_result_id === "null"
            ? 0
            : Number(props?.patient_test_result_id),
      });
      setSaveTab("");
    }
  }, [
    props?.billing_number,
    props?.bill_type,
    props?.billing_date,
    props?.billing_header_id,
    props?.patient_test_result_id,
  ]);
  console.log("billingNo---2", billingNo);
  const [collpe, setCollpe] = React.useState(false);
  const handleClickInCollpe = () => {
    setCollpe(!collpe);
  };
  const [isNavLoad, seIsNavLoad] = React.useState(false);

  const {
    isLoading: isDoctorsLoading,
    error: Doctorserror,
    data: doctorsData,
    isFetching: isDoctorsFetching,
    isError: isDoctorsError,
    refetch: Doctorsref,
  } = useQuery({
    queryKey: ["doctorsAganistPathology"],

    refetchOnWindowFocus: false,
    queryFn: async () => {
      const filData = { specialization_code: "PATHO" };
      return await GetDoctorsAgainstSpecializationEP(
        "DOC",
        0,
        JSON.stringify(filData),
      );
    },
  });

  const pathologist1 = watch("ddl_default_pathologist_1");
  const pathologist1Watch = React.useMemo(() => {
    const padata = doctorsData?.data?.find(
      (x: { doctor_id: string | number }) => x?.doctor_id === pathologist1,
    )?.employee_id;
    return padata;
  }, [pathologist1]);
  const [navClickShow, setNavClickShow] = React.useState({
    testType: "",
    age: "",
    gender: "",
    patient_name: "",
    temp_bill: "",
    bill_date: "",
    bill_no: "",
  });

  const navClickShowback = React.useCallback(
    (
      testType: string,
      age: string,
      gender: string,
      patient_name: string,
      temp_bill: string,
      bill_date: string,
      bill_no: string,
      patient_admission_number: string,
    ) => {
      setABDMRefNumber(
        patient_admission_number && patient_admission_number !== ""
          ? (patient_admission_number ?? "")
          : (temp_bill ?? ""),
      );

      setNavClickShow({
        testType: testType,
        age: age,
        gender: gender,
        patient_name: patient_name,
        temp_bill: temp_bill,
        bill_date: bill_date,
        bill_no: bill_no,
      });
    },
    [],
  );

  const [patientIds, setPatientIds] = React.useState<{
    patient_id: number;
    encounter_id: number;
    temp_bill: string;
    billing_header_id: number;
    patient_test_result_id: number;
  }>({
    patient_id: 0,
    encounter_id: 0,
    temp_bill: "",
    billing_header_id: 0,
    patient_test_result_id: 0,
  });
  const [saveIds, setSaveIds] = React.useState<
    {
      action: string;
      billing_line_id: number;
      display: string;
      patient_test_result_id: number;
      test_type: string;

      approval_status_code?: string;

      id?: number;
    }[]
  >([]);
  // const patientsIdsCallback = React.useCallback(
  //   (
  //     patientId: number,
  //     encounterId: number,
  //     tempBill: string,
  //     billing_header_id: number,
  //     patient_test_result_id: number
  //   ) => {
  //     setPatientIds({
  //       patient_id: patientId,
  //       encounter_id: encounterId,
  //       temp_bill: tempBill,
  //       billing_header_id: billing_header_id,
  //       patient_test_result_id: patient_test_result_id,
  //     });
  //   },
  //   []
  // );
  const [patientDetail, setPatientsDetail] = React.useState<
    (IPatientAdmissionBillingDetails & IPatientRegDetailsTem1) | null
  >();
  React.useEffect(() => {
    setPatientIds({
      patient_id: patientDetail?.patient_id ?? 0,
      encounter_id: patientDetail?.patient_encounter_id ?? 0,
      temp_bill: props?.billing_number?.toString() ?? "",
      billing_header_id: Number(props?.billing_header_id) ?? 0,
      patient_test_result_id:
        props?.patient_test_result_id === "null"
          ? 0
          : Number(props?.patient_test_result_id),
    });
  }, [patientDetail]);
  const [pathologist, setPathologist] = React.useState<{
    tested_by: string;
    tested_by_2: string;
    tested_by_3: string;
    newOld: boolean;
  }>({ tested_by: "", tested_by_2: "", tested_by_3: "", newOld: true });

  const pathologistCallback = React.useCallback(
    (
      tested_by: string,
      tested_by_2: string,
      tested_by_3: string,
      newOld: boolean,
    ) => {
      setPathologist({
        tested_by: tested_by,
        tested_by_2: tested_by_2,
        tested_by_3: tested_by_3,
        newOld: newOld,
      });
    },
    [],
  );
  React.useEffect(() => {
    reset({
      ddl_default_pathologist_1: pathologist?.tested_by ?? "",
      ddl_default_pathologist_2: pathologist?.tested_by_2 ?? "",
      ddl_default_pathologist_3: pathologist?.tested_by_3 ?? "",
    });
  }, [pathologist]);

  const [edit, setEdit] = React.useState(false);

  const actionContColumns =
    segmentColValues?.tab_pathology_test_result_entry?.columns;
  const [refId, setRefId] = React.useState(uuidv4());
  const [header_ref_id, setheader_ref_id] = React.useState(uuidv4());

  const getPermission: IPathologyPermission = React.useMemo(() => {
    return {
      add_allowed: props?.userPermission?.add_allowed ?? false,
      update_allowed: props?.userPermission?.update_allowed ?? false,
      delete_allowed: props?.userPermission?.delete_allowed ?? false,
      print_allowed_allowed: props?.userPermission?.print_allowed ?? false,
    };
  }, [props?.userPermission]);

  React.useEffect(() => {
    if (
      patientIds?.patient_test_result_id !== null &&
      Number(patientIds?.patient_test_result_id) > 0
    ) {
      setEdit(true);
    } else if (Number(patientIds?.patient_test_result_id) === 0) {
      setEdit(false);
    } else {
      setEdit(false);
    }
  }, [patientIds?.patient_test_result_id]);
  const [isSaving, setIsSaving] = React.useState(false);

  const handleGetpatientDetail = React.useCallback(
    async (
      vPatientData:
        | IPatientAdmissionBillingDetails
        | IPatientRegDetailsTem1
        | IPatientTemplateRes1,
    ) => {
      console.log("patientDetail-", vPatientData);

      setPatientsDetail(
        vPatientData as IPatientAdmissionBillingDetails &
          IPatientRegDetailsTem1,
      );
    },
    [],
  );
  console.log("getPermission--", getPermission?.add_allowed);
  const [isApproving, setIsApproving] = React.useState(false);

  const [isDisApproving, setIsDisApproving] = React.useState(false);

  const [showSave, setShowSave] = React.useState(false);
  const handleOnCheckSave = React.useCallback((check: boolean) => {
    setShowSave(check);
  }, []);

  const [isHolding, setIsHolding] = React.useState(false);
  const refechApi = async () => {
    await InvestigationListData?.current?.refech();
  };
  const refechNavigator = async () => {
    await navigatorRef?.current?.refresh();
  };
  // const reFechData=InvestigationListData
  const [checkUpdate, setCheckUpdate] = React.useState(true);
  const handleOnSave = async () => {
    setCheckUpdate(false);
    setIsSaving(true);
    const vValues = getValues();
    const headerData = [
      {
        header_ref_no: header_ref_id,
        patient_id: patientIds?.patient_id,
        billing_header_id: patientIds?.billing_header_id,
        tested_date: new Date(),
        bill_creation_date: new Date(),
        billing_number: patientIds?.temp_bill,
        tested_by: vValues?.ddl_default_pathologist_1,
        tested_by_2: vValues?.ddl_default_pathologist_2,
        tested_by_3: vValues?.ddl_default_pathologist_3,
        Additional_info_field20: "dms_patient_test_result_pathology",
        patient_test_result_id:
          patientIds?.patient_test_result_id &&
          patientIds?.patient_test_result_id > 0
            ? patientIds?.patient_test_result_id
            : saveIds && saveIds[0]?.patient_test_result_id > 0
              ? saveIds[0]?.patient_test_result_id
              : 0,
      },
    ];
    const jsonData = await InvestigationListData.current?.getData();
    console.log("jsonData--1", jsonData);
    const data = jsonData?.tabularJsonData;
    const numData = jsonData?.numericJsonData?.filter(
      (x) => x?.chk_checkbox === true,
    );
    const numericData = numData?.map((x) => {
      return {
        patient_test_result_line_id:
          x?.details[0]?.patient_test_result_line_id ?? 0,
        result_value: x?.details[0]?.result,
        uom_code: x?.details ? x?.details[0]?.uom : "",
        normal_low_value: x?.details ? x?.details[0]?.low : "",
        normal_high_value: x?.details ? x?.details[0]?.high : "",
        billing_header_id: x?.details ? x?.billing_header_id : "",
        patient_id: patientIds?.patient_id,
        test_name: x?.details ? x?.details[0]?.test_name : "",
        item_id: x?.item_id,
        sl_num: x?.details ? x?.details[0]?.sl_no : "",
        group_id: x?.details ? x?.details[0]?.group_id : 0,
        comm_itm_id: x?.item_id,
        grp_name: x?.details ? x?.details[0]?.group_name : "",
        comp_name: x?.item_name,
        billing_line_id: x?.billing_line_id,
        club_name: x?.details ? x?.details[0]?.club_name : "",
        report_date: x?.report_date
          ? format(new Date(x?.report_date), "yyyy-MM-dd HH:mm:ss")
          : null,
        test_method: x?.details?.[0]?.test_method,
        ddl_pathologist: x?.ddl_pathologist,
        chk_checkbox: x?.chk_checkbox,
        test_category_id: x?.test_category_id,
        note_type: x?.note_type,
        note_type_remarks: x?.note_type_remarks,
        special_instruction_normal: x?.special_instruction_normal,
        special_instruction_abnormal: x?.special_instruction_abnormal,
        remarks: x?.remarks,
        sample_type: x?.sample_type,
        sample_collection_date: x?.sample_collection_date,
        sample_collected_by: x?.sample_collected_by,
        conclusion: x?.conclusion ?? "",
        report_time: x?.report_time
          ? format(new Date(x?.report_time), "yyyy-MM-dd HH:mm:ss")
          : null,

        is_show_remarks: x?.is_show_remarks,
        is_special_instruction: x?.is_special_instruction,
        remarks_label: x?.remarks_label,
        special_instruction_label_abnormal:
          x?.special_instruction_label_abnormal,
        special_instruction_label_normal: x?.special_instruction_label_normal,

        header_ref_no: header_ref_id,
        test_component_id: x?.test_component_id,

        result_approved: "",

        status_id: 1471,
        approval_status_id: null,

        machine_id: null,
        numeric_normal_high_value_end_operator: "",
        numeric_normal_high_value_start_operator: "",
        numeric_normal_low_value_end_operator: "",
        numeric_normal_low_value_start_operator: "",

        critical_low_value: x?.details ? x?.details[0]?.critical_low_value : "",
        critical_high_value: x?.details
          ? x?.details[0]?.critical_high_value
          : "",

        critical_value_list: x?.details
          ? x?.details[0]?.critical_value_list
          : "",
      };
    });
    const numClubData = jsonData?.numericClub?.filter(
      (x) => x?.chk_checkbox === true,
    );
    if (numClubData) {
      let hasError = false;

      numClubData.forEach((club) => {
        const grouped: Record<string, any[]> = {};

        club?.details?.forEach((item) => {
          if (!item?.max_sum) return;

          const key = item.max_sum;

          if (!grouped[key]) {
            grouped[key] = [];
          }

          grouped[key].push(item);
        });

        Object.entries(grouped).forEach(([maxSum, items]) => {
          if (items.length > 1) {
            const total = items.reduce(
              (sum, item) => sum + Number(item.result || 0),
              0,
            );

            const testName = items?.[0]?.group_name;
            if (total !== Number(maxSum)) {
              hasError = true;

              toast.error(
                `Wrong values (${total}) : The Total of ${testName} test should be equal to Max Sum (${maxSum})`,
              );
            }
          }
        });
      });

      if (hasError) {
        setIsSaving(false);
        return;
      }
    }
    const clubData =
      numClubData?.flatMap((x) =>
        x?.details?.map((y) => ({
          patient_test_result_line_id: y?.patient_test_result_line_id ?? 0,
          header_ref_no: header_ref_id,
          conclusion: x?.conclusion ?? "",
          result_value: y?.result,
          uom_code: y?.uom,
          normal_low_value: y?.low,
          test_method: y?.test_method,
          normal_high_value: y?.high,
          patient_id: patientIds?.patient_id,
          sl_num: y?.sl_no,
          club_id: y?.club_id,
          comp_id: y?.comp_id,
          test_name: y?.test_name,
          group_id: y?.group_id,
          group_name: y?.group_name,
          created_by: y?.created_by,
          last_result: y?.last_result,
          test_component_id: y?.test_component_id ?? 0,
          club_name: y?.club_name,
          test_category_id: x?.test_category_id,
          chk_checkbox: x?.chk_checkbox,
          ddl_pathologist: x?.ddl_pathologist,
          billing_line_id: x?.billing_line_id,
          billing_header_id: x?.billing_header_id,
          line_number: x?.line_number,
          comp_name: x?.item_name,
          comm_itm_id: x?.item_id,
          service_department_id: x?.service_department_id,
          patho_test_type: x?.patho_test_type,
          save_status: x?.save_status,
          pending_status: x?.pending_status,
          sample_required: x?.sample_required,
          status: x?.status,
          house_type: x?.house_type,
          package_name: x?.package_name,

          note_type: x?.note_type,
          note_type_remarks: x?.note_type_remarks,
          special_instruction_normal: x?.special_instruction_normal,
          special_instruction_abnormal: x?.special_instruction_abnormal,
          remarks: x?.remarks,
          sample_type: x?.sample_type,
          sample_collection_date: x?.sample_collection_date,
          sample_collected_by: x?.sample_collected_by,
          is_show_remarks: x?.is_show_remarks,
          is_special_instruction: x?.is_special_instruction,
          remarks_label: x?.remarks_label,
          special_instruction_label_abnormal:
            x?.special_instruction_label_abnormal,
          special_instruction_label_normal: x?.special_instruction_label_normal,

          report_date: x?.report_date
            ? format(new Date(x?.report_date), "yyyy-MM-dd HH:mm:ss")
            : null,
          report_time: x?.report_time
            ? format(new Date(x?.report_time), "yyyy-MM-dd HH:mm:ss")
            : null,
          status_id: 1471,
          approval_status_id: null,
          critical_low_value: y?.critical_low_value ?? "",
          critical_high_value: y?.critical_high_value ?? "",

          critical_value_list: y?.critical_value_list ?? "",
        })),
      ) || [];
    const numGroupData = jsonData?.numericGroupType?.filter(
      (x) => x?.chk_checkbox === true,
    );

    const numGrpData =
      numGroupData?.flatMap((x) =>
        x?.details?.map((y) => ({
          patient_test_result_line_id: y?.patient_test_result_line_id ?? 0,
          header_ref_no: header_ref_id,
          conclusion: x?.conclusion ?? "",
          result_value: y?.result,
          uom_code: y?.uom,
          normal_low_value: y?.low,
          normal_high_value: y?.high,
          patient_id: patientIds?.patient_id,
          sl_num: y?.sl_no,
          club_id: y?.club_id,
          comp_id: y?.comp_id,
          test_name: y?.test_name,
          group_id: y?.group_id,
          group_name: y?.group_name,
          created_by: y?.created_by,
          last_result: y?.last_result,
          test_method: y?.test_method,
          club_name: y?.club_name,
          test_component_id: y?.test_component_id ?? 0,
          chk_checkbox: x?.chk_checkbox,
          ddl_pathologist: x?.ddl_pathologist,
          billing_line_id: x?.billing_line_id,
          billing_header_id: x?.billing_header_id,
          line_number: x?.line_number,
          comp_name: x?.item_name,
          comm_itm_id: x?.item_id,
          service_department_id: x?.service_department_id,
          patho_test_type: x?.patho_test_type,
          save_status: x?.save_status,
          pending_status: x?.pending_status,
          sample_required: x?.sample_required,
          status: x?.status,
          house_type: x?.house_type,
          package_name: x?.package_name,
          test_category_id: x?.test_category_id,
          note_type: x?.note_type,
          note_type_remarks: x?.note_type_remarks,
          special_instruction_normal: x?.special_instruction_normal,
          special_instruction_abnormal: x?.special_instruction_abnormal,
          remarks: x?.remarks,
          sample_type: x?.sample_type,
          sample_collection_date: x?.sample_collection_date,
          sample_collected_by: x?.sample_collected_by,
          is_show_remarks: x?.is_show_remarks,
          is_special_instruction: x?.is_special_instruction,
          remarks_label: x?.remarks_label,
          special_instruction_label_abnormal:
            x?.special_instruction_label_abnormal,
          special_instruction_label_normal: x?.special_instruction_label_normal,

          report_date: x?.report_date
            ? format(new Date(x?.report_date), "yyyy-MM-dd HH:mm:ss")
            : null,
          report_time: x?.report_time
            ? format(new Date(x?.report_time), "yyyy-MM-dd HH:mm:ss")
            : null,
          status_id: 1471,
          approval_status_id: null,
          critical_low_value: y?.critical_low_value ?? "",
          critical_high_value: y?.critical_high_value ?? "",

          critical_value_list: y?.critical_value_list ?? "",
        })),
      ) || [];
    const groupData = jsonData?.groupTypeJson?.filter(
      (x) => x?.chk_checkbox === true,
    );

    const grouptypeData =
      groupData?.flatMap((x) =>
        x?.details?.map((y) => ({
          header_ref_no: header_ref_id,
          conclusion: x?.conclusion ?? "",
          billing_line_id: x?.billing_line_id,
          billing_header_id: x?.billing_header_id,
          line_number: x?.line_number,
          item_name: x?.item_name,
          comm_itm_id: x?.item_id,
          service_department_id: x?.service_department_id,
          patho_test_type: x?.patho_test_type,
          save_status: x?.save_status,
          pending_status: x?.pending_status,
          sample_required: x?.sample_required,
          status: x?.status,
          house_type: x?.house_type,
          package_name: x?.package_name,
          test_component_id: x?.test_component_id,
          ddl_pathologist: x?.ddl_pathologist,
          remarks_label: x?.remarks_label,
          special_instruction_label_abnormal:
            x?.special_instruction_label_abnormal,
          special_instruction_label_normal: x?.special_instruction_label_normal,
          // test_component_id: y?.test_component_id ?? 0,
          note_type: x?.note_type,
          test_method: y?.test_method,
          note_type_remarks: x?.note_type_remarks,
          special_instruction_normal: x?.special_instruction_normal,
          special_instruction_abnormal: x?.special_instruction_abnormal,
          remarks: x?.remarks,
          sample_type: x?.sample_type,
          sample_collection_date: x?.sample_collection_date,
          sample_collected_by: x?.sample_collected_by,
          uom_id: y?.uom_id ?? "",
          report_date: x?.report_date
            ? format(new Date(x?.report_date), "yyyy-MM-dd HH:mm:ss")
            : null,
          test_category_id: x?.test_category_id,
          report_time: x?.report_time
            ? format(new Date(x?.report_time), "yyyy-MM-dd HH:mm:ss")
            : null,
          is_show_remarks: x?.is_show_remarks,
          is_special_instruction: x?.is_special_instruction,
          group_type_name: y?.group_type_name,
          group_type_header_id: y?.group_type_header_id,
          created_by: y?.created_by,
          sl_no: y?.sl_no,
          group_type_line_id: y?.group_type_line_id ?? 0,

          line_name:
            y?.lines?.find(
              (x) => x?.group_type_line_id === y?.group_type_line_id,
            )?.line_name ?? "",
          group_type_result_id: y?.group_type_result_id,
          status_id: 1471,
          approval_status_id: null,
        })),
      ) || [];
    const multiGroupData = jsonData?.groupTypeList?.filter(
      (x) => x?.chk_checkbox === true,
    );
    const multigrouptypeData =
      multiGroupData?.flatMap((x) =>
        x?.details?.map((y) => ({
          header_ref_no: header_ref_id,
          conclusion: x?.conclusion ?? "",
          billing_line_id: x?.billing_line_id,
          billing_header_id: x?.billing_header_id,
          line_number: x?.line_number,
          item_name: x?.item_name,
          comm_itm_id: x?.item_id,
          service_department_id: x?.service_department_id,
          patho_test_type: x?.patho_test_type,
          save_status: x?.save_status,
          test_method: y?.test_method,
          pending_status: x?.pending_status,
          sample_required: x?.sample_required,
          status: x?.status,
          house_type: x?.house_type,
          package_name: x?.package_name,
          test_category_id: x?.test_category_id,
          ddl_pathologist: x?.ddl_pathologist,
          remarks_label: x?.remarks_label,
          special_instruction_label_abnormal:
            x?.special_instruction_label_abnormal,
          special_instruction_label_normal: x?.special_instruction_label_normal,
          test_component_id: x?.test_component_id,
          note_type: x?.note_type,
          note_type_remarks: x?.note_type_remarks,
          special_instruction_normal: x?.special_instruction_normal,
          special_instruction_abnormal: x?.special_instruction_abnormal,
          remarks: x?.remarks,
          sample_type: x?.sample_type,
          sample_collection_date: x?.sample_collection_date,
          sample_collected_by: x?.sample_collected_by,
          report_date: x?.report_date
            ? format(new Date(x?.report_date), "yyyy-MM-dd HH:mm:ss")
            : null,
          report_time: x?.report_time
            ? format(new Date(x?.report_time), "yyyy-MM-dd HH:mm:ss")
            : null,
          is_show_remarks: x?.is_show_remarks,
          is_special_instruction: x?.is_special_instruction,
          group_type_name: y?.group_type_name,
          group_type_header_id: y?.group_type_header_id,
          created_by: y?.created_by,
          sl_no: y?.sl_no,
          group_type_line_id: y?.group_type_line_id,
          line_name: y?.line_name,
          group_type_result_id: y?.group_type_result_id,
          status_id: 1471,
          approval_status_id: null,
        })),
      ) || [];
    const tabData = jsonData?.tabularJsonData?.tabular_data?.filter(
      (x) => x?.chk_checkbox === true,
    );
    const tabularData =
      tabData?.flatMap((x) =>
        x?.details?.flatMap((y) =>
          y?.lines?.map((z) => ({
            header_ref_no: header_ref_id,
            conclusion: x?.conclusion ?? "",
            tabular_line_id: z?.tabular_line_id,
            tabular_header_id: y?.tabular_header_id,
            column_name: z?.column_name,
            column_value: z?.column_value,
            row_position: z?.row_position,
            column_position: z?.column_position,
            font_style: z?.font_style,
            test_component_id: x?.test_component_id,
            billing_line_id: x?.billing_line_id,
            test_method: y?.test_method,
            result_value: z?.column_value,
            table_caption: y?.table_caption,
            no_of_rows: y?.no_of_rows,
            no_of_columns: y?.no_of_columns,
            report_date: x?.report_date
              ? format(new Date(x?.report_date), "yyyy-MM-dd HH:mm:ss")
              : null,
            report_time: x?.report_time
              ? format(new Date(x?.report_time), "yyyy-MM-dd HH:mm:ss")
              : null,
            sample_type: x?.sample_type,
            description: "",
            is_editable: z?.is_editable,
            result_approved: "Y",
            billing_header_id: x?.billing_header_id,
            test_category_id: x?.test_category_id,
            set_of: y?.set_of,
            approved_by: null,
            approved_date: null,
            dis_approved_by: null,
            dis_approved_date: null,
            ddl_pathologist: x?.ddl_pathologist,
            patient_test_tabular_id: y?.patient_test_tabular_id ?? 0,
            approval_status_id: null,
            status_id: 1471,
          })),
        ),
      ) || [];

    const numericTextData = jsonData?.numericText?.params?.filter(
      (x) => x?.chk_checkbox === true,
    );
    const refId = uuidv4();
    const numTextData = numericTextData?.flatMap((x) =>
      x?.details?.map((y) => ({
        reference_id: `${refId}${x?.billing_line_id}`,
        conclusion: x?.conclusion ?? "",
        numerictext_header_id: y?.numerictext_header_id,
        patient_test_result_id: billingNo?.patient_test_result_id ?? 0,

        billing_header_id: x?.billing_header_id,
        patient_id: patientIds?.patient_id ?? 0,
        billing_line_id: x?.billing_line_id,
        report_date: x?.report_date
          ? format(new Date(x?.report_date), "yyyy-MM-dd HH:mm:ss")
          : null,
        report_time: x?.report_time
          ? format(new Date(x?.report_time), "yyyy-MM-dd HH:mm:ss")
          : null,
        ddl_pathologist: x?.ddl_pathologist,
        remarks: x?.remarks,
        swt_instruction: x?.is_special_instruction,
        test_method: y?.test_method,
        test_category_id: x?.test_category_id,
        swt_print_on_report_normal: false,
        swt_print_special_instruction_normal: true,
        swt_view_on_test_result_entry_normal: true,
        tgl_btn_note_type: x?.note_type,
        txt_description_normal: x?.special_instruction_normal,
        txt_special_instruction_label_normal:
          x?.special_instruction_label_normal,
        swt_show_remarks: x?.is_show_remarks,
        test_component_id: x?.test_component_id,
        tgl_button_numeric_text: y?.numeric_text_orientation,
        v_patient_test_numerictext_result_id: 0,
        columnsData: [
          {
            id: 1,
            label: y?.header_label,
            swt_name: "swt_header",
            width: y?.header_width_size,
            name: y?.header_column_name,
            swt_value: y?.is_header_label,
          },
          {
            id: 2,
            label: y?.sl_label,
            swt_name: "swt_sl",
            width: y?.sl_width_size,
            name: y?.sl_column_name,
            swt_value: y?.is_sl_label,
          },
          {
            id: 3,
            label: "Invetigation",
            swt_name: "swt_investigation",
            width: 200,
            name: "txt_investigation",
            swt_value: true,
          },
          {
            id: 4,
            label: y?.result_label,
            swt_name: "swt_result",
            width: y?.result_width_size,
            name: y?.result_column_name,
            swt_value: y?.is_result_label,
          },
          {
            id: 5,
            label: y?.postfix_label,
            swt_name: "swt_postfix",
            width: y?.postfix_width_size,
            name: y?.postfix_column_name,
            swt_value: y?.is_postfix_label,
          },
          {
            id: 6,
            label: y?.uom_label,
            swt_name: "swt_uom",
            width: y?.uom_width_size,
            name: y?.uom_column_name,
            swt_value: y?.is_uom_label,
          },
          {
            id: 7,
            label: y?.isnumeric_label,
            swt_name: "swt_is_numeric",
            width: y?.isnumeric_width_size,
            name: y?.isnumeric_column_name,
            swt_value: y?.is_isnumeric_label,
          },
          {
            id: 8,
            label: y?.methodology_label,
            swt_name: "swt_methodology",
            width: y?.methodology_width_size,
            name: y?.methodology_column_name,
            swt_value: y?.is_methodology_label,
          },
          {
            id: 9,
            label: y?.is_reference_label,
            swt_name: "swt_ref_range",
            width: y?.reference_range_width_size,
            name: y?.reference_range_column_name,
            swt_value: y?.is_reference_label,
          },
        ],
        horizontal_data:
          y?.horizontal_lines && y?.horizontal_lines.length > 0
            ? y?.horizontal_lines?.map((dat) => {
                return {
                  header_reference_id: `${refId}${x?.billing_line_id}`,
                  dms_patient_test_numerictext_result_id:
                    dat?.dms_patient_test_numerictext_result_id ?? null,
                  numerictext_line_id: 0,
                  swt_header: dat?.is_heading ?? false,
                  swt_investigation: dat?.test_name ?? "",
                  swt_is_numeric: dat?.is_numeric ?? false,
                  swt_methodology: dat?.methodology ?? "",
                  swt_postfix: dat?.postfix ?? "",
                  swt_ref_range: dat?.reference_range ?? "",
                  swt_result: dat?.result_value ?? "",
                  swt_sl: dat?.sequence_no ?? 0,
                  swt_status: true,
                  swt_uom: dat?.uom ?? "",
                };
              })
            : [],
      })),
    );
    console.log("log--1", jsonData);
    const cultureData = jsonData?.cultureData?.filter(
      (x) => x?.chk_checkbox === true,
    );
    const culData = cultureData?.flatMap((x) =>
      x?.details?.map((y, index) => {
        return {
          reference_no: refId,
          conclusion: x?.conclusion ?? "",
          header_ref_no: header_ref_id,
          colony_count: y?.colony_count_default_value,
          billing_header_id: x?.billing_header_id,
          patient_id: patientIds?.patient_id ?? 0,
          test_component_id: x?.test_component_id,
          test_category_id: x?.test_category_id,
          comm_itm_id: x?.item_id,
          billing_line_id: x?.billing_line_id ?? 0,
          report_date: x?.report_date
            ? format(new Date(x?.report_date), "yyyy-MM-dd HH:mm:ss")
            : null,
          test_method: y?.test_method,
          report_time: x?.report_time
            ? format(new Date(x?.report_time), "yyyy-MM-dd HH:mm:ss")
            : null,
          max_result_count: y?.max_result_count ?? 0,
          culture_type: y?.culture_type,
          result: y?.result_value,
          result_date_time: "2024-10-16T21:20:37.537",
          report_type: y?.report_type_default_value,
          result_seq: index,
          gram_strain_id: y?.gram_strain_default_value,
          cultured_iso_organism_id: y?.organism_isolated_default_value,
          description: "",
          ddl_pathologist: x?.ddl_pathologist,
          patient_test_result_id: patientIds?.patient_test_result_id ?? 0,
          patient_test_result_line_id: y?.patient_test_result_line_id ?? 0,
          antibiotic_list: y?.lines?.map((z) => {
            return {
              culture_reference_no: refId,
              culture_result_seq: index,
              patient_test_culture_line_result_id:
                z?.patient_test_culture_line_result_id ?? 0,
              patient_test_result_line_id: y?.patient_test_result_line_id ?? 0,
              result_seq: z?.sequence_no,
              strain_id: z?.gram_strain_id,
              anti_medicine_list_id: z?.anti_medicine_list_id,
              result_value: z?.result_value,
              result: "0",
              status: true,
            };
          }),
        };
      }),
    );
    const textJsonData = jsonData?.textData?.params?.filter(
      (x) => x?.chk_checkbox === true,
    );
    const textData = textJsonData?.map((x) => {
      return {
        billing_line_id: x?.billing_line_id,
        billing_header_id: x?.billing_header_id,
        line_number: x?.line_number,
        item_name: x?.item_name,
        conclusion: x?.conclusion ?? "",
        test_category_id: x?.test_category_id,
        item_id: x?.item_id,
        service_department_id: x?.service_department_id,
        patho_test_type: x?.patho_test_type,
        save_status: x?.save_status,
        pending_status: x?.pending_status,
        sample_required: x?.sample_required,
        status: x?.status,
        house_type: x?.house_type,
        package_name: x?.package_name,
        // id: number;
        ddl_pathologist: x?.ddl_pathologist,
        remarks_label: x?.remarks_label,
        special_instruction_label_abnormal:
          x?.special_instruction_label_abnormal,
        special_instruction_label_normal: x?.special_instruction_label_normal,
        test_component_id: x?.test_component_id,
        note_type: x?.note_type,
        note_type_remarks: x?.note_type_remarks,
        special_instruction_normal: x?.special_instruction_normal,
        special_instruction_abnormal: x?.special_instruction_abnormal,
        remarks: x?.remarks,
        sample_type: x?.sample_type,
        sample_collection_date: x?.sample_collection_date,
        sample_collected_by: x?.sample_collected_by,
        report_date: x?.report_date
          ? format(new Date(x?.report_date), "yyyy-MM-dd HH:mm:ss")
          : null,
        report_time: x?.report_time
          ? format(new Date(x?.report_time), "yyyy-MM-dd HH:mm:ss")
          : null,
        is_show_remarks: x?.is_show_remarks,
        is_special_instruction: x?.is_special_instruction,
        details: x?.details,
        chk_checkbox: x?.chk_checkbox,
        header_ref_no: header_ref_id,
        file_details: jsonData?.textData?.upLoadId,
      };
    });
    const fluidJsonData = jsonData?.fluidData?.filter(
      (x) => x?.chk_checkbox === true,
    );
    const fluidData = fluidJsonData?.map((x) => {
      return {
        chk_checkbox: x?.chk_checkbox,
        billing_line_id: x?.billing_line_id,
        billing_header_id: x?.billing_header_id,
        line_number: x?.line_number,
        conclusion: x?.conclusion ?? "",
        item_name: x?.item_name,
        item_id: x?.item_id,
        service_department_id: x?.service_department_id,
        patho_test_type: x?.patho_test_type,
        save_status: x?.save_status,
        test_category_id: x?.test_category_id,
        pending_status: x?.pending_status,
        sample_required: x?.sample_required,
        status: x?.status,
        house_type: x?.house_type,
        package_name: x?.package_name,
        // id: number;
        ddl_pathologist: x?.ddl_pathologist,
        remarks_label: x?.remarks_label,
        special_instruction_label_abnormal:
          x?.special_instruction_label_abnormal,
        special_instruction_label_normal: x?.special_instruction_label_normal,
        test_component_id: x?.test_component_id,
        note_type: x?.note_type,
        note_type_remarks: x?.note_type_remarks,
        special_instruction_normal: x?.special_instruction_normal,
        special_instruction_abnormal: x?.special_instruction_abnormal,
        remarks: x?.remarks,
        sample_type: x?.sample_type,
        sample_collection_date: x?.sample_collection_date,
        sample_collected_by: x?.sample_collected_by,
        report_date: x?.report_date
          ? format(new Date(x?.report_date), "yyyy-MM-dd HH:mm:ss")
          : null,
        report_time: x?.report_time
          ? format(new Date(x?.report_time), "yyyy-MM-dd HH:mm:ss")
          : null,
        is_show_remarks: x?.is_show_remarks,
        is_special_instruction: x?.is_special_instruction,
        details: x?.details,
        header_ref_no: header_ref_id,
      };
    });
    const checkData = [
      ...(numericData ?? []),
      ...(textData ?? []),
      ...(clubData ?? []),
      ...(numGrpData ?? []),
      ...(multigrouptypeData ?? []),
      ...(grouptypeData ?? []),
      ...(numTextData ?? []),
      ...(culData ?? []),
      ...(tabularData ?? []),
      ...(fluidData ?? []),
    ];
    if (checkData?.length === 0) {
      toast.error("Please select atleast 1 item!");
      setIsSaving(false);
      return;
    }
    let request = {
      flag: "",
      json_header: JSON.stringify(headerData),
      numeric_json: JSON.stringify(numericData ?? []),
      numeric_club_json: JSON.stringify(clubData ?? []),
      numeric_group_json: JSON.stringify(numGrpData ?? []),
      multiple_group_type_json: JSON.stringify(multigrouptypeData ?? []),
      group_type_json: JSON.stringify(grouptypeData),
      numeric_text_json: JSON.stringify(numTextData ?? []),
      text_type_json: JSON.stringify(textData ?? []),
      culture_test_json: JSON.stringify(culData ?? []),
      tabular_test_json: JSON.stringify(tabularData ?? []),
      fluid_test_json: JSON.stringify(fluidData ?? []),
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
      console.log("res1---", 1, request);
      let res = await InsertUpdatePatientPathoTestResultsEP(request);
      toast[res.action as "success"](res?.title);
      if (res?.action == "success") {
        setCheckUpdate(true);
        setEdit(true);
      }
      seIsNavLoad(true);
      refechNavigator();
      refechApi();

      if (res?.data[0]?.patient_test_result_id > 0) {
        const newUrl = `dms_patient_test_result_pathology?billing_number=${billingNo?.billing_num}&bill_type=${billingNo?.bill_type}&billing_header_id=${billingNo?.billing_header_no}&billing_date=${billingNo?.billing_date}&patient_test_result_id=${res?.data[0]?.patient_test_result_id}`;
        window.history.replaceState(null, "", newUrl);
      }
      setPatientIds({
        patient_id: patientIds?.patient_id,
        encounter_id: patientIds?.encounter_id,
        temp_bill: patientIds?.temp_bill,
        billing_header_id: patientIds?.billing_header_id,
        patient_test_result_id: res?.data?.[0]?.patient_test_result_id ?? 0,
      });
      setIsSaving(false);
    } catch (error) {
      toast.error("something went wrong");
      setIsSaving(false);
    } finally {
      setSectionProperties((prev) => ({
        ...prev,
        isSavingLoading: false,
      }));

      setIsSaving(false);
      // return action;
    }
  };

  const approveId = getApprovalStatusValue?.data?.find(
    (x: { code: string }) => x?.code === "APPROVED",
  );

  const handleOnApprove = async () => {
    setIsApproving(true);
    const sData = await InvestigationListData?.current?.getData();
    console.log("qw---1", sData);
    const culData = sData?.cultureData?.map((x) => {
      return {
        chk_checkbox: x?.chk_checkbox,
        billing_line_id: x?.billing_line_id,
        patho_test_type: x?.patho_test_type,
      };
    });
    const numData = sData?.numericJsonData
      ? sData?.numericJsonData?.map((x) => {
          return {
            chk_checkbox: x?.chk_checkbox,
            billing_line_id: x?.billing_line_id,
            patho_test_type: x?.patho_test_type,
          };
        })
      : [];
    const numClubData = sData?.numericClub?.map((x) => {
      return {
        chk_checkbox: x?.chk_checkbox,
        billing_line_id: x?.billing_line_id,
        patho_test_type: x?.patho_test_type,
      };
    });
    const numGrpData = sData?.numericGroupType?.map((x) => {
      return {
        chk_checkbox: x?.chk_checkbox,
        billing_line_id: x?.billing_line_id,
        patho_test_type: x?.patho_test_type,
      };
    });
    const GrpTypeData = sData?.groupTypeJson?.map((x) => {
      return {
        chk_checkbox: x?.chk_checkbox,
        billing_line_id: x?.billing_line_id,
        patho_test_type: x?.patho_test_type,
      };
    });
    const mulGrpTypeData = sData?.groupTypeList?.map((x) => {
      return {
        chk_checkbox: x?.chk_checkbox,
        billing_line_id: x?.billing_line_id,
        patho_test_type: x?.patho_test_type,
      };
    });
    const tabData = sData?.tabularJsonData?.tabular_data?.map((x) => {
      return {
        chk_checkbox: x?.chk_checkbox,
        billing_line_id: x?.billing_line_id,
        patho_test_type: x?.patho_test_type,
      };
    });
    const numTextData = sData?.numericText?.params?.map((x) => {
      return {
        chk_checkbox: x?.chk_checkbox,
        billing_line_id: x?.billing_line_id,
        patho_test_type: x?.patho_test_type,
      };
    });
    const textData = sData?.textData?.params?.map((x) => {
      return {
        chk_checkbox: x?.chk_checkbox,
        billing_line_id: x?.billing_line_id,
        patho_test_type: x?.patho_test_type,
      };
    });
    const fluidData = sData?.fluidData?.map((x) => {
      return {
        chk_checkbox: x?.chk_checkbox,
        billing_line_id: x?.billing_line_id,
        patho_test_type: x?.patho_test_type,
      };
    });
    const abData = numData?.concat(
      numClubData ?? [],
      culData ?? [],
      numGrpData ?? [],
      GrpTypeData ?? [],
      mulGrpTypeData ?? [],
      tabData ?? [],
      numTextData ?? [],
      textData ?? [],
      fluidData ?? [],
    );
    const data = abData
      ?.filter((x) => x?.chk_checkbox === true)
      ?.map((x, index) => {
        return {
          billing_line_id: x?.billing_line_id,
          patho_test_type: x?.patho_test_type,
          seq_no: index,
          approval_status_id: approveId?.id,
          approval_status_code: approveId?.code,
          hold_remarks: null,
        };
      });
    if (data?.length === 0) {
      toast.error("Please select atleast 1 item!");
      setIsApproving(false);
      return;
    }

    if (
      patientIds?.patient_test_result_id === null ||
      Number(patientIds?.patient_test_result_id) == 0
    ) {
      toast.error("Please save the result before approving!");
      setIsApproving(false);
      return;
    }

    let request = {
      flag_for: "",
      patient_test_result_id: Number(billingNo?.patient_test_result_id),
      result_json: JSON.stringify(data ?? []),
      web_page_url: window.location.pathname.substring(1),
      status: true,
      user_id: 0,
      session_id: "",
      language_id: 0,
      location_id: 0,
      installation_id: 0,
      org_id: 0,
      json_filter: "",
    };
    try {
      console.log("sddsd", request);
      let res = await UpdatePathoPatientResultApprovalStatusEP(request);
      toast[res.action as "success"](res?.title);
      if (res?.action == "success") {
        setSaveTab("APPROVED");
      }
      seIsNavLoad(true);
      refechNavigator();
      refechApi();
      setSaveIds((prev) => [...res?.data]);
      if (res?.data[0]?.patient_test_result_id > 0) {
        const newUrl = `dms_pathology_test_result_entry?billing_number=${billingNo?.billing_num}&bill_type=${billingNo?.bill_type}&billing_header_id=${billingNo?.billing_header_no}&billing_date=${billingNo?.billing_date}&patient_test_result_id=${billingNo?.patient_test_result_id}`;
        window.history.replaceState(null, "", newUrl);
      }
      setIsApproving(false);
    } catch (error) {
      toast.error("something went wrong");
      setIsApproving(false);
    } finally {
      setIsApproving(false);
    }
  };
  const disApproveId = getApprovalStatusValue?.data?.find(
    (x: { code: string }) => x?.code === "DIS_APPROVED",
  );

  const handleOnDisApprove = async () => {
    setIsDisApproving(true);
    const sData = await InvestigationListData?.current?.getData();

    const culData = sData?.cultureData?.map((x) => {
      return {
        chk_checkbox: x?.chk_checkbox,
        billing_line_id: x?.billing_line_id,
        patho_test_type: x?.patho_test_type,
      };
    });
    const numData = sData?.numericJsonData
      ? sData?.numericJsonData?.map((x) => {
          return {
            chk_checkbox: x?.chk_checkbox,
            billing_line_id: x?.billing_line_id,
            patho_test_type: x?.patho_test_type,
          };
        })
      : [];
    const numClubData = sData?.numericClub?.map((x) => {
      return {
        chk_checkbox: x?.chk_checkbox,
        billing_line_id: x?.billing_line_id,
        patho_test_type: x?.patho_test_type,
      };
    });
    const numGrpData = sData?.numericGroupType?.map((x) => {
      return {
        chk_checkbox: x?.chk_checkbox,
        billing_line_id: x?.billing_line_id,
        patho_test_type: x?.patho_test_type,
      };
    });
    const GrpTypeData = sData?.groupTypeJson?.map((x) => {
      return {
        chk_checkbox: x?.chk_checkbox,
        billing_line_id: x?.billing_line_id,
        patho_test_type: x?.patho_test_type,
      };
    });
    const mulGrpTypeData = sData?.groupTypeList?.map((x) => {
      return {
        chk_checkbox: x?.chk_checkbox,
        billing_line_id: x?.billing_line_id,
        patho_test_type: x?.patho_test_type,
      };
    });
    const tabData = sData?.tabularJsonData?.tabular_data?.map((x) => {
      return {
        chk_checkbox: x?.chk_checkbox,
        billing_line_id: x?.billing_line_id,
        patho_test_type: x?.patho_test_type,
      };
    });
    const numTextData = sData?.numericText?.params?.map((x) => {
      return {
        chk_checkbox: x?.chk_checkbox,
        billing_line_id: x?.billing_line_id,
        patho_test_type: x?.patho_test_type,
      };
    });
    const textData = sData?.textData?.params?.map((x) => {
      return {
        chk_checkbox: x?.chk_checkbox,
        billing_line_id: x?.billing_line_id,
        patho_test_type: x?.patho_test_type,
      };
    });
    const fluidData = sData?.fluidData?.map((x) => {
      return {
        chk_checkbox: x?.chk_checkbox,
        billing_line_id: x?.billing_line_id,
        patho_test_type: x?.patho_test_type,
      };
    });
    const abData = numData?.concat(
      numClubData ?? [],
      culData ?? [],
      numGrpData ?? [],
      GrpTypeData ?? [],
      mulGrpTypeData ?? [],
      tabData ?? [],
      numTextData ?? [],
      textData ?? [],
      fluidData ?? [],
    );
    const data = abData
      ?.filter((x) => x?.chk_checkbox === true)
      ?.map((x, index) => {
        return {
          billing_line_id: x?.billing_line_id,
          patho_test_type: x?.patho_test_type,
          seq_no: index,
          approval_status_id: disApproveId?.id,
          approval_status_code: disApproveId?.code,
          hold_remarks: null,
        };
      });
    if (data?.length === 0) {
      toast.error("Please select atleast 1 item!");
      setIsDisApproving(false);
      return;
    }
    if (
      patientIds?.patient_test_result_id === null ||
      Number(patientIds?.patient_test_result_id) == 0
    ) {
      toast.error("Please save the result before dis-approving!");
      setIsDisApproving(false);
      return;
    }
    let request = {
      flag_for: "",
      patient_test_result_id: Number(billingNo?.patient_test_result_id),
      result_json: JSON.stringify(data ?? []),
      web_page_url: window.location.pathname.substring(1),
      status: true,
      user_id: 0,
      session_id: "",
      language_id: 0,
      location_id: 0,
      installation_id: 0,
      org_id: 0,
      json_filter: "",
    };
    try {
      console.log("sddsd", request);
      let res = await UpdatePathoPatientResultApprovalStatusEP(request);
      toast[res.action as "success"](res?.title);
      if (res?.action == "success") {
        setSaveTab("DIS_APPROVED");
      }
      seIsNavLoad(true);
      refechNavigator();
      if (res?.data[0]?.patient_test_result_id > 0) {
        const newUrl = `dms_pathology_test_result_entry?billing_number=${billingNo?.billing_num}&bill_type=${billingNo?.bill_type}&billing_header_id=${billingNo?.billing_header_no}&billing_date=${billingNo?.billing_date}&patient_test_result_id=${billingNo?.patient_test_result_id}`;
        window.history.replaceState(null, "", newUrl);
      }
      refechApi();
      setSaveIds((prev) => [...res?.data]);
      setIsDisApproving(false);
    } catch (error) {
      toast.error("something went wrong");
      setIsDisApproving(false);
    } finally {
      setIsDisApproving(false);
    }
  };

  const holdId = getApprovalStatusValue?.data?.find(
    (x: { code: string }) => x?.code === "HOLD",
  );

  const handleOnHold = async () => {
    setIsHolding(true);
    const sData = await InvestigationListData?.current?.getData();

    const culData = sData?.cultureData?.map((x) => {
      return {
        chk_checkbox: x?.chk_checkbox,
        billing_line_id: x?.billing_line_id,
        patho_test_type: x?.patho_test_type,
      };
    });
    const numData = sData?.numericJsonData
      ? sData?.numericJsonData?.map((x) => {
          return {
            chk_checkbox: x?.chk_checkbox,
            billing_line_id: x?.billing_line_id,
            patho_test_type: x?.patho_test_type,
          };
        })
      : [];
    const numClubData = sData?.numericClub?.map((x) => {
      return {
        chk_checkbox: x?.chk_checkbox,
        billing_line_id: x?.billing_line_id,
        patho_test_type: x?.patho_test_type,
      };
    });
    const numGrpData = sData?.numericGroupType?.map((x) => {
      return {
        chk_checkbox: x?.chk_checkbox,
        billing_line_id: x?.billing_line_id,
        patho_test_type: x?.patho_test_type,
      };
    });
    const GrpTypeData = sData?.groupTypeJson?.map((x) => {
      return {
        chk_checkbox: x?.chk_checkbox,
        billing_line_id: x?.billing_line_id,
        patho_test_type: x?.patho_test_type,
      };
    });
    const mulGrpTypeData = sData?.groupTypeList?.map((x) => {
      return {
        chk_checkbox: x?.chk_checkbox,
        billing_line_id: x?.billing_line_id,
        patho_test_type: x?.patho_test_type,
      };
    });
    const tabData = sData?.tabularJsonData?.tabular_data?.map((x) => {
      return {
        chk_checkbox: x?.chk_checkbox,
        billing_line_id: x?.billing_line_id,
        patho_test_type: x?.patho_test_type,
      };
    });
    const numTextData = sData?.numericText?.params?.map((x) => {
      return {
        chk_checkbox: x?.chk_checkbox,
        billing_line_id: x?.billing_line_id,
        patho_test_type: x?.patho_test_type,
      };
    });
    const textData = sData?.textData?.params?.map((x) => {
      return {
        chk_checkbox: x?.chk_checkbox,
        billing_line_id: x?.billing_line_id,
        patho_test_type: x?.patho_test_type,
      };
    });
    const fluidData = sData?.fluidData?.map((x) => {
      return {
        chk_checkbox: x?.chk_checkbox,
        billing_line_id: x?.billing_line_id,
        patho_test_type: x?.patho_test_type,
      };
    });
    const abData = numData?.concat(
      numClubData ?? [],
      culData ?? [],
      numGrpData ?? [],
      GrpTypeData ?? [],
      mulGrpTypeData ?? [],
      tabData ?? [],
      numTextData ?? [],
      textData ?? [],
      fluidData ?? [],
    );
    const data = abData
      ?.filter((x) => x?.chk_checkbox === true)
      ?.map((x, index) => {
        return {
          billing_line_id: x?.billing_line_id,
          patho_test_type: x?.patho_test_type,
          seq_no: index,
          approval_status_id: holdId?.id,
          approval_status_code: holdId?.code,
          hold_remarks: null,
        };
      });
    if (data?.length === 0) {
      toast.error("Please select atleast 1 item!");
      setIsHolding(false);
      return;
    }

    let request = {
      flag_for: "",
      patient_test_result_id: Number(billingNo?.patient_test_result_id),
      result_json: JSON.stringify(data ?? []),
      web_page_url: window.location.pathname.substring(1),
      status: true,
      user_id: 0,
      session_id: "",
      language_id: 0,
      location_id: 0,
      installation_id: 0,
      org_id: 0,
      json_filter: "",
    };
    try {
      console.log("sddsd", request);
      let res = await UpdatePathoPatientResultApprovalStatusEP(request);
      toast[res.action as "success"](res?.title);
      if (res?.action == "success") {
        setSaveTab("HOLD");
      }
      seIsNavLoad(true);
      refechNavigator();
      if (res?.data[0]?.patient_test_result_id > 0) {
        const newUrl = `dms_pathology_test_result_entry?billing_number=${billingNo?.billing_num}&bill_type=${billingNo?.bill_type}&billing_header_id=${billingNo?.billing_header_no}&billing_date=${billingNo?.billing_date}&patient_test_result_id=${billingNo?.patient_test_result_id}`;
        window.history.replaceState(null, "", newUrl);
      }
      refechApi();
      setSaveIds((prev) => [...res?.data]);
      setIsHolding(false);
    } catch (error) {
      toast.error("something went wrong");
      setIsHolding(false);
    } finally {
      setIsHolding(false);
    }
  };

  const callPathologyPrintAPI = async (): Promise<string | null> => {
    const { billing_header_no, bill_type } = billingNo;

    if (!billing_header_no) {
      toast.error("Billing Header Id missing");
      return null;
    }

    const LineIDs = await getApprovedLineIds();
    if (!LineIDs) return null;

    let Pdfdata;

    if (bill_type === "OPD") {
      Pdfdata = await GetOPDPatientTestResultPrintEP({
        HeadId: Number(billing_header_no),
        LineIDs: LineIDs,
        TempBillNo: "",
        InstallId: 1,
        OrgId: 5,
        CompanyName: "",
        Email: "",
        isHeader: "Y",
      });
    } else {
      Pdfdata = await GetIPDPatientTestResultPrintEP({
        HeadId: Number(billing_header_no),
        LineIDs: LineIDs,
        TempBillNo: "",
        InstallId: 1,
        OrgId: 5,
        CompanyName: "",
        Email: "",
        isHeader: "",
      });
    }

    return URL.createObjectURL(Pdfdata.body as Blob);
  };

  const getApprovedLineIds = async (): Promise<string> => {
    const sData = await InvestigationListData?.current?.getData();

    const collect = (arr: any[] = []) =>
      arr.map((x) => ({
        chk_checkbox: x?.chk_checkbox,
        billing_line_id: x?.billing_line_id,
      }));

    const allData = [
      ...collect(sData?.numericJsonData),
      ...collect(sData?.numericClub),
      ...collect(sData?.cultureData),
      ...collect(sData?.numericGroupType),
      ...collect(sData?.groupTypeJson),
      ...collect(sData?.groupTypeList),
      ...collect(sData?.tabularJsonData?.tabular_data),
      ...collect(sData?.numericText?.params),
      ...collect(sData?.textData?.params),
      ...collect(sData?.fluidData),
    ];

    const approvedIds = allData
      .filter((x) => x?.chk_checkbox === true)
      .map((x) => x?.billing_line_id)
      .filter(Boolean);

    if (approvedIds.length === 0) {
      toast.error("Please select approved test(s)");
      return "";
    }

    return approvedIds.join(",");
  };
  const getUrl = async () => {
    const sData = await InvestigationListData?.current?.getData();
    const IsPageBreakRequired =
      await InvestigationListData?.current?.printTemp();
    const collect = (arr: any[] = []) =>
      arr.map((x) => ({
        chk_checkbox: x?.chk_checkbox,
        billing_line_id: x?.billing_line_id,
        pending_status: x?.pending_status,
      }));

    const allData = [
      ...collect(sData?.numericJsonData),
      ...collect(sData?.numericClub),
      ...collect(sData?.cultureData),
      ...collect(sData?.numericGroupType),
      ...collect(sData?.groupTypeJson),
      ...collect(sData?.groupTypeList),
      ...collect(sData?.tabularJsonData?.tabular_data),
      ...collect(sData?.numericText?.params),
      ...collect(sData?.textData?.params),
      ...collect(sData?.fluidData),
    ];

    if (
      allData?.filter((y) => y?.pending_status?.toUpperCase() === "APPROVED")
        ?.length === 0
    ) {
      toast.error("Please select approved test(s)");
      return "";
    }
    const billingIds = allData
      ?.filter((y) => y?.pending_status?.toUpperCase() === "APPROVED")
      .map((x) => x?.billing_line_id)
      ?.join(",");
    console.log("allData--", allData, billingIds);
    let Pdfdata = await GetPatientTestResultLineReportEP({
      web_page_url: window.location.pathname.substring(1),
      patient_test_result_id: billingNo?.patient_test_result_id,
      billing_header_id: Number(billingNo?.billing_header_no),
      billing_line_id: `${billingIds}`,
      web_page_id: 0,
      report_code: "PATHOLOGY_PRINT",
      argument_one: "",
      flag: "",
      user_id: 0,
      status: true,
      org_id: 5,
      installation_id: 1,
      json_filter: "",
      location_id: 0,

      IsPageBreakRequired: IsPageBreakRequired?.printTemplate ?? false,
      temp_bill_no:
        billingNo?.bill_type === "IPD"
          ? billingNo?.billing_num?.toString()
          : "",
      testCategoryName: "",
    });

    return URL.createObjectURL(Pdfdata.body as Blob);
  };
  const onHandlePrint = async () => {
    try {
      setSectionProperties((prev) => ({ ...prev, isPrinting: true }));
      const url = await getUrl();
      if (!url) return;

      const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
      if (isMobile) {
        window.open(url, "_blank");
      } else {
        const printJS = await import("print-js").then((mod) => mod.default);
        printJS({
          printable: url,
          type: "pdf",
          onLoadingStart: () => {
            backdrop.show("Printing...");
          },
          onLoadingEnd: () => {
            backdrop.update("Printing dialog opening...");
          },
          onPrintDialogClose: () => {
            backdrop.hide();
          },
        });
      }

      URL.revokeObjectURL(url);
    } catch (error) {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setSectionProperties((prev) => ({ ...prev, isPrinting: false }));
    }
  };

  const handleOnSubheaderButtonClick = async (flag: string) => {
    if (flag == "SAVE") {
      handleOnSave();
    } else if (flag === "EDIT") {
      (setEdit(!edit), setCheckUpdate(false));
    } else if (flag === "UPDATE") {
      handleOnSave();
    } else if (flag === "PRINT") {
      onHandlePrint();
    } else if (flag === "CANCEL_EDIT") {
      setEdit(!edit);
    }
  };
  console.log("edit---", edit);
  const handleAbhaPopperClose = () => {
    setAbhaLinkPopper((prev) => ({ ...prev, isOpen: false }));
  };

  const onHandleAbdmLinkBnClick = (anchor?: HTMLElement | null) => {
    if (event) {
      setABDMLinkBnAnchor(anchor as HTMLElement);
      setOpenABDMLinkBnPopup(true);
    }
  };

  const handleHandleAbhaLink = async () => {
    if (
      patientIds?.patient_test_result_id === null ||
      Number(patientIds?.patient_test_result_id) == 0
    ) {
      toast.warning("Please save the result before linking with ABHA.!");
      return;
    }

    if (!abdmRefNumber || abdmRefNumber === "") {
      toast.warning(
        "Unable to find reference number for ABHA link. Please try again later.!",
      );
      return;
    }

    const request: IABDMPushDataEP = {
      ref_id: 0,
      ref_number: abdmRefNumber ?? "",
      hi_type: "DiagnosticReport",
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
      setAbhaLinkPopper((prev) => ({ ...prev, isLinking: true }));

      let res = await ABDMPushDataEP(request);

      if (res && res[0]) {
        const data = res[0];
        toast[data.action as "success"](data?.title);
      } else {
        toast.error("Something went wrong. Please try again");
      }
    } catch (error) {
      toast.error("Somethig went wrong. Please try Again");
    } finally {
      setAbhaLinkPopper((prev) => ({ ...prev, isLinking: false }));
    }
  };

  console.log("checkUpdate--", showSave);
  if (isFormLoading === true && isFormError === false) {
    return (
      <Loader1
        msg={isFormLoading === true ? "Loading..." : "Checking.."}
      ></Loader1>
    );
  }
  return (
    <FormProvider {...formMethods}>
      <React.Fragment>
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
          props?.userPermission &&
          props?.userPermission?.segment_list &&
          props?.userPermission?.segment_list?.length > 0 && (
            <Stack sx={{ flexDirection: "row", gap: "12px" }}>
              <ErrorBoundary fallback={<div>Something went wrong...!</div>}>
                <Stack sx={{ flexDirection: "column", gap: "12px", flex: 1 }}>
                  <ActionContainer
                    renderFilters={undefined}
                    renderMain={undefined}
                  >
                    <Stack
                      about="actionstack"
                      sx={{ ...headerStackFluid1CSS, gap: 1 }}
                    >
                      <Box
                        about="fluidbox"
                        sx={{ ...headerBoxFluid1CSS, width: "100%" }}
                      >
                        <Grid container sx={{ ...containerSpacing2CSS }}>
                          {actionContColumns?.ddl_default_pathologist_1
                            .column_visibility && (
                            <Grid
                              xs={12}
                              sm={6}
                              md={6}
                              lg={4}
                              sx={{
                                order:
                                  actionContColumns.ddl_default_pathologist_1
                                    .column_sequence_no,
                              }}
                            >
                              <SelectRF
                                name="ddl_default_pathologist_1"
                                label={
                                  actionContColumns.ddl_default_pathologist_1
                                    .column_display_name_1
                                }
                                placeholder={
                                  actionContColumns.ddl_default_pathologist_1
                                    .column_place_holder ?? ""
                                }
                                title={
                                  actionContColumns.ddl_default_pathologist_1
                                    .column_tool_tip ?? ""
                                }
                              >
                                {doctorsData?.data?.map(
                                  (
                                    data: {
                                      doctor_id: number;
                                      Name: string;
                                    },
                                    index: number,
                                  ) => (
                                    <Option
                                      key={data?.doctor_id}
                                      value={data.doctor_id}
                                    >
                                      {data.Name}
                                    </Option>
                                  ),
                                )}
                              </SelectRF>
                            </Grid>
                          )}
                          {actionContColumns?.ddl_default_pathologist_2
                            ?.column_visibility &&
                            !pathologist?.newOld && (
                              <Grid
                                xs={12}
                                sm={6}
                                md={6}
                                lg={4}
                                sx={{
                                  order:
                                    actionContColumns.ddl_default_pathologist_2
                                      .column_sequence_no,
                                }}
                              >
                                <SelectRF
                                  name="ddl_default_pathologist_2"
                                  label={
                                    actionContColumns.ddl_default_pathologist_2
                                      .column_display_name_1
                                  }
                                  placeholder={
                                    actionContColumns.ddl_default_pathologist_2
                                      ?.column_place_holder ?? ""
                                  }
                                  title={
                                    actionContColumns?.ddl_default_pathologist_2
                                      ?.column_tool_tip ?? ""
                                  }
                                >
                                  {doctorsData?.data?.map(
                                    (
                                      data: {
                                        doctor_id: number;
                                        Name: string;
                                      },
                                      index: number,
                                    ) => (
                                      <Option
                                        key={data?.doctor_id}
                                        value={data?.doctor_id}
                                        label={data.Name}
                                      >
                                        {data.Name}
                                      </Option>
                                    ),
                                  )}
                                </SelectRF>
                              </Grid>
                            )}
                          {actionContColumns?.ddl_default_pathologist_3
                            ?.column_visibility &&
                            !pathologist?.newOld && (
                              <Grid
                                xs={12}
                                sm={12}
                                md={12}
                                lg={4}
                                sx={{
                                  order:
                                    actionContColumns?.ddl_default_pathologist_3
                                      ?.column_sequence_no,
                                }}
                              >
                                <SelectRF
                                  name="ddl_default_pathologist_3"
                                  label={
                                    actionContColumns?.ddl_default_pathologist_3
                                      ?.column_display_name_1
                                  }
                                  placeholder={
                                    actionContColumns?.ddl_default_pathologist_3
                                      ?.column_place_holder ?? ""
                                  }
                                  title={
                                    actionContColumns?.ddl_default_pathologist_3
                                      ?.column_tool_tip ?? ""
                                  }
                                >
                                  {doctorsData?.data?.map(
                                    (
                                      data: {
                                        doctor_id: number;
                                        Name: string;
                                      },
                                      index: number,
                                    ) => (
                                      <Option
                                        key={data?.doctor_id}
                                        value={data.doctor_id}
                                      >
                                        {data.Name}
                                      </Option>
                                    ),
                                  )}
                                </SelectRF>
                              </Grid>
                            )}
                        </Grid>
                      </Box>
                      <ButtonContainer
                        actionMode={
                          Number(billingNo?.patient_test_result_id ?? 0) > 0
                            ? "EDIT"
                            : "SAVE"
                        }
                        // action={
                        //   Number(billingNo?.patient_test_result_id ?? 0) > 0
                        //     ? checkUpdate
                        //       ? "EDIT"
                        //       : "UPDATE"
                        //     : "SAVE"
                        // }
                        P_ButtonSet={{
                          isEditVisible:
                            ((getPermission?.update_allowed ?? false) &&
                              Number(billingNo?.patient_test_result_id) > 0) ||
                            edit,
                          isSaveVisible:
                            (getPermission?.add_allowed ?? false) &&
                            actionContColumns?.btn_save?.column_visibility &&
                            Number(billingNo?.patient_test_result_id) === 0,

                          isSaveLoading: isSaving,
                          isPrintVisible:
                            getPermission?.print_allowed_allowed ??
                            (false &&
                              Number(billingNo?.patient_test_result_id) > 0),
                          isPrintLoading: sectionProperty.isPrinting,
                        }}
                        handleOnSubheaderButtonClick={
                          handleOnSubheaderButtonClick
                        }
                      >
                        {Number(billingNo?.patient_test_result_id) > 0 &&
                          showSave && (
                            <Button
                              loading={isSaving}
                              onClick={() => handleOnSave()}
                              startDecorator={<SaveIcon fontSize="small" />}
                            >
                              Save
                            </Button>
                          )}
                        <SplitButtonGroup about={"approve"} />
                        {props?.userPermission?.segment_list?.find(
                          (x: { segment_code?: string }) =>
                            x?.segment_code === "btn_approve",
                        )?.segment_view_allowed && (
                          <Button
                            loading={isApproving}
                            onClick={() => handleOnApprove()}
                            startDecorator={<ThumbUpIcon fontSize="small" />}
                            disabled={!edit}
                          >
                            Approve
                          </Button>
                        )}
                        {actionContColumns?.btn_disapprove?.column_visibility &&
                          props?.userPermission?.segment_list?.find(
                            (x: { segment_code?: string }) =>
                              x?.segment_code === "btn_disapprove",
                          )?.segment_view_allowed && (
                            <Button
                              startDecorator={
                                <ThumbDownIcon fontSize="small" />
                              }
                              loading={isDisApproving}
                              title={
                                actionContColumns?.btn_disapprove
                                  ?.column_tool_tip ?? ""
                              }
                              onClick={() => handleOnDisApprove()}
                              disabled={!edit}
                            >
                              {
                                actionContColumns?.btn_disapprove
                                  ?.column_display_name_1
                              }
                            </Button>
                          )}
                        {props?.userPermission?.segment_list?.find(
                          (x: { segment_code?: string }) =>
                            x?.segment_code === "btn_hold",
                        )?.segment_view_allowed && (
                          <Button
                            loading={isHolding}
                            onClick={() => handleOnHold()}
                            startDecorator={<StopIcon fontSize="small" />}
                            variant="soft"
                            color="warning"
                            disabled={!edit}
                          >
                            Hold
                          </Button>
                        )}

                        {getProfileValue.isShowAbhaLinkButon === true &&
                          Number(props?.billing_header_id ?? 0) > 0 && (
                            <React.Fragment>
                              <Button
                                ref={abdmLinkButtonRef}
                                onClick={() =>
                                  //setAbhaLinkPopper((prev) => ({ ...prev, isOpen: true }))
                                  onHandleAbdmLinkBnClick(
                                    abdmLinkButtonRef.current,
                                  )
                                }
                                size="sm"
                                loading={Boolean(abhaLinkPopper.isLinking)}
                                startDecorator={
                                  <InsertLinkIcon sx={{ ...iconSize_15px }} />
                                }
                              >
                                {"ABHA"}
                              </Button>

                              <PathogyConfirmFloating
                                open={openABDMLinkBnPopup}
                                anchorEl={abdmLinkBnAnchor}
                                onClose={() => setOpenABDMLinkBnPopup(false)}
                                onHandleConfirmYes={handleHandleAbhaLink}
                              ></PathogyConfirmFloating>

                              {/* <PathogyConfirmFloating
                              open={abhaLinkPopper.isOpen}
                              onClose={handleAbhaPopperClose}
                              onConfirm={() => { handleHandleAbhaLink(); }}
                              message="Are you sure? Once you link it, you cannot undo"
                            >
                              

                            </PathogyConfirmFloating> */}
                            </React.Fragment>
                          )}
                      </ButtonContainer>
                    </Stack>
                  </ActionContainer>

                  <Grid
                    container
                    sx={{ ...containerSpacing1CSS }}
                    key={sectionProperty.sectionKey}
                  >
                    {segmentColValues?.tab_pathology_test_type_details_template
                      ?.tab_visibility && (
                      <Grid
                        xs={12}
                        sx={{
                          order:
                            segmentColValues
                              ?.tab_pathology_test_type_details_template
                              ?.tab_sequence_no,
                        }}
                      >
                        <Dms_pathology_test_result_patient_details_seg
                          // navClickShow={navClickShow}
                          patientIds={patientIds}
                          billingNo={billingNo}
                          handleGetpatientDetail={handleGetpatientDetail}
                        />
                      </Grid>
                    )}

                    {segmentColValues?.tab_pathology_investigation_list
                      ?.tab_visibility && (
                      <Grid
                        xs={12}
                        sx={{
                          order:
                            segmentColValues?.tab_pathology_investigation_list
                              ?.tab_sequence_no,
                        }}
                      >
                        <Dms_pathology_test_result_investigation_list_seg
                          handleOnCheckSave={handleOnCheckSave}
                          tab_investigation_list={
                            segmentColValues?.tab_pathology_investigation_list
                          }
                          tab_investigation_filter_tabs={
                            segmentColValues?.tab_investigation_list_filter_tabs
                          }
                          saveTab={saveTab}
                          profileValue={sampleRequriedProfile}
                          ref={InvestigationListData}
                          handleClickInCollpe={handleClickInCollpe}
                          pathologistCallback={pathologistCallback}
                          // patientIds={patientIds}
                          saveIds={saveIds}
                          header_ref_no={header_ref_id}
                          edit={edit}
                          // LoadingAp={LoadingAp}
                          // isLoading={isLoading}
                          isNavLoad={isNavLoad}
                          billingNo={billingNo}
                          patientDetail={patientDetail}
                          pathologist1Watch={pathologist1Watch}
                        />
                      </Grid>
                    )}
                  </Grid>
                </Stack>
              </ErrorBoundary>

              <NavigatorContainer
                formControlSx={{ minWidth: "350px" }}
                drawerSize="350px"
              >
                <ErrorBoundary fallback={<div>Something went wrong...!</div>}>
                  <Dms_pathology_test_result_navigator_seg
                    tab_pathology_navigator_list={
                      segmentColValues?.tab_pathology_navigator_list
                    }
                    navClickShowback={navClickShowback}
                    profileValue={sampleRequriedProfile}
                    // patientsIdsCallback={patientsIdsCallback}

                    isNavLoad={isNavLoad}
                    billingNo={billingNo}
                    ref={navigatorRef}
                  />
                </ErrorBoundary>
              </NavigatorContainer>
            </Stack>
          )
        )}
      </React.Fragment>
    </FormProvider>
  );
};
export default React.memo(Dms_pathology_test_result_entry_sec);
Dms_pathology_test_result_entry_sec.displayName =
  "Dms_pathology_test_result_entry_sec";
