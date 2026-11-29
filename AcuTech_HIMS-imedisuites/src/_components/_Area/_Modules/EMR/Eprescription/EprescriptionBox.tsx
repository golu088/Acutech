import * as React from "react";
import { differenceInDays, format, isLeapYear } from "date-fns";
import DownloadIcon from "@mui/icons-material/Download";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import { AllCommunityModule, ModuleRegistry } from "ag-grid-community";
import SearchIcon from "@mui/icons-material/Search";

ModuleRegistry.registerModules([AllCommunityModule]);

import {
  Button,
  Stack,
  ToggleButtonGroup,
  Typography,
  Grid,
  Tooltip,
  Box,
  Alert,
  CircularProgress,
  CardContent,
  Card,
  CardActions,
  ButtonGroup,
  Divider,
  Dropdown,
  ListItemDecorator,
  Menu,
  MenuButton,
  MenuItem,
  MenuList,
  Option,
  AutocompleteRenderGroupParams,
  AutocompleteOption,
  styled,
  IconButton,
} from "@mui/joy";
import _uniqueId from "lodash/uniqueId";
import dynamic from "next/dynamic";
import {
  IPhysicalExamination,
  IUserInputMethod,
} from "./IEPrescriptionInputBox";
import SaveIcon from "@mui/icons-material/Save";
import InfoIcon from "@mui/icons-material/Info";
import { toast } from "react-toastify";
import addDays from "date-fns/addDays";
import addWeeks from "date-fns/addWeeks";
import addMonths from "date-fns/addMonths";
import { v4 as uuidv4 } from "uuid";
import { GetMetaDataEP } from "@acutech_WEP_GLOBAL/EMR/EMR_MetadataWEB/EMR_MetadataWEB";
import LayoutSet2 from "../../../../_Layouts/LayoutSet2";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import InputRF from "@acutech_lib/InputRF";
import { useQuery } from "@tanstack/react-query";
import {
  colorTealCss,
  containerSpacing1CSS,
  removeInputSpinner,
} from "@acutech_appearance/customStyle";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import {
  CheckBookingAgainstDoctorEP,
  GetBookingDetailsEP,
} from "@acutech_WEP_FORMS/FDS/fds_appointment_bookingWEB/fds_appointment_bookingWEB";
import { GetItemsAgainstDepartmentEP } from "@acutech_WEP_GLOBAL/EMR/emr_investigationWEB/emr_investigationWEB";
import {
  GetPrescriptionDetail_EP,
  GetPrescriptionHistoryAgainstRefEP,
  GetPrescriptionSetupEP,
  SaveUpdateEPrescriptionEP,
} from "@acutech_WEP_FORMS/EMR/emr_prescriptionWEB/emr_prescriptionWEB";
import {
  IInvestigationRef,
  IMedicineData,
  IMedicineRef,
} from "@acutech_WEP_FORMS/HCS/hcs_Edischarge_summaryWEB/Ihcs_Edischarge_summaryWEB";
import { Print } from "@mui/icons-material";
import { GetUserFormRuleEP } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/SYM_FormsRulesWEB";
import {
  IEprescriptionFormTab,
  IPlaneDevColumnDetails,
} from "./IEPrescriptionFormRule";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import {
  IAddedVisualAcuityRef,
  IBookingStatus,
  IDiseasePra,
  IdiseasepRef,
  IDoctor,
  IDocumentRef,
  IEprescriptionComplaint,
  IEprescriptionComplaintDescription,
  IEprescriptionInputData,
  IEprescriptionParam,
  IEprescriptionPatientAllergy,
  IEprescriptionPatientDiagnosis,
  IEprescriptionPatientDiet,
  IEprescriptionPatientDisease,
  IEprescriptionPatientExercise,
  IEprescriptionPatientInvestigation,
  IEprescriptionPatientMedicalHistory,
  IEprescriptionPatientPrecaution,
  IEprescriptionPatientsurgicallHistory,
  IEPrescriptionPermission,
  IEprescriptionSaveUpdate,
  IFundusExamination,
  IGlassPower,
  IGynoHisRes,
  IGynoRes,
  INavigatorRef,
  IOcluarKey,
  IOcularDeatils,
  IOralExamnationField,
  IOralExamnationRef,
  IOralKey,
  IPatientDisease,
  IPhyRef,
  IPrescriptionSetupDetails,
  IPrintSplitButton,
  IProcedureServiceData,
  IRawPrescriptionPayload,
  IServicePrescriRef,
  IUnaddedRef,
  IUnaidedFieldData,
  IVitalRef,
  TROOT,
} from "./IEprescription";
import { IMetaData } from "@acutech_WEP_GLOBAL/EMR/EMR_MetadataWEB/IEMR_MetadataWEB";
import { IDataResponseGeneric } from "@acutech_WEP/IGlobal/ICommon_WEP";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import Emr_epresc_oral_examnation_segment from "./emr_epresc_oral_examnation_segment";
import Emr_epresc_aided_visual_acuity_segment from "./emr_epresc_aided_visual_acuity_segment";
import Emr_epresc_unaided_visual_acuity_segment from "./emr_epresc_unaided_visual_acuity_segment";
import Emr_epresc_unaided_old_glass_segment from "./emr_epresc_unaided_old_glass_segment";
import Emr_epresc_unaided_pin_hole_segment from "./emr_epresc_unaided_pin_hole_segment";
import {
  IFormColumns,
  IFormTabs,
} from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/ISYM_FormsRulesWEB";
import Emr_patient_vitals_segment from "../common/vital/emr_patient_vitals_segment";
import { GetEPrescriptionPrintEP } from "@acutech_WEP/Report/EMR/emr_eprescription_printWEB/emr_eprescription_printWEB";
import ActionContainer from "../../../_Containers/ActionContainer";
import ButtonContainer, {
  buttonCodes,
  IButtonContainerActionMode,
} from "../../../_Containers/ButtonContainer";
import Loader1 from "../../../../_Layouts/Loader1";
import { GetDiseaseListEP } from "@acutech_WEP_MASTER/HCS/hcs_diseasesWEB/hcs_diseaseWEB";
import Fds_patient_admitted_details_segment1, {
  IPatientTemplateRes1,
} from "@acutech_modules/FDS/fds_templates/fds_patient_admitted_details_segment1";
import NavigatorContainer from "@acutech_CONTAINTER/NavigatorContainer";
import { IMrdList } from "@acutech_WEP_FORMS/EMR/emr_patient_mrdWEB/iemr_patient_mrdWEB";
import Eprescription_navigator_sgm from "./eprescription_navigator_sgm";
import { iconSize_15px, iconSize_17px } from "@acutech_appearance/iconSize";
import { GetQuickCodesEP } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/sym_quick_codesWEB";
import {
  DiagnosisIcon,
  ProvisionalDiagnosisIcon,
  SVG_Advice_Icon,
  SVG_Complain_Icon,
  SVG_Female_Icon,
  SVG_Investigation_Icon,
  SVG_Male_Icon,
  SVG_Neuro,
  SVG_Visit_Icon,
} from "../../../_Svgs/CustomSvg";
import { useMetaData } from "../dexie_hooks/useMetaData";
import Emr_medication_segment from "../common/medication/emr_medication_segment";
import { IMedicationList } from "../common/medication/iemr_medication_segment";
import {
  arrow,
  autoUpdate,
  flip,
  FloatingArrow,
  FloatingFocusManager,
  FloatingPortal,
  offset,
  shift,
  useClick,
  useDismiss,
  useFloating,
  useInteractions,
  useRole,
} from "@floating-ui/react";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import CloseIcon from "@mui/icons-material/Close";
import DoneIcon from "@mui/icons-material/Done";
import EPrescriptionPhyExamBox from "./EPrescriptionPhyExamBox";
import Emr_epresc_precautions_segment from "./emr_epresc_precautions_segment";
import ClickAwayListener from "react-click-away-listener";
import { checkIFNotNullANDNotEmpty, downloadPdf, emptyStringsToNull, GlobalDateTimeFormat, toSqlDateTime } from "@acutech_utils/appConstants";
import SelectRF from "@acutech_lib/SelectRF";
import { IDepartment } from "@acutech_WEP_GLOBAL/SYM/sym_departmentsWEB/Isym_departmentsWEB";
import { GetDepartmentsEP } from "@acutech_WEP_GLOBAL/SYM/sym_departmentsWEB/sym_departmentsWEB";
import { GetEmployeesAgainstEmpTypeEP } from "@acutech_WEP_GLOBAL/EMS/ems_employeesWEB/ems_employees";
import { IEmployees1 } from "@acutech_WEP_GLOBAL/EMS/ems_employeesWEB/Iems_employeesWEB";
import Emr_epresc_procedure_service_sgm, {
  IItemList,
} from "./emr_epresc_procedure_service_sgm";
import Emr_epresc_document_file_sgm, {
  IDocumentList,
} from "./emr_epresc_document_file_sgm";
import AutoCompleteRF from "@acutech_lib/AutoCompleteRF";
import { GetDoctorsByOrgLocEP } from "@acutech_WEP_GLOBAL/FDS/fds_doctorsWEB/fds_doctorsWEB";
import Emr_patient_prescription_history from "./emr_patient_prescription_history";
import {
  IPrescriptionHistory,
  IPrescHistoryList,
} from "./IEmr_patient_prescription_history";
import Emr_epresc_faq_sgm from "./emr_epresc_faq_sgm";
import Emr_epresc_gyno_history_sgm from "./emr_epresc_gyno_history_sgm";
import Emr_epresc_plan_development, {
  IUnit,
} from "./emr_epresc_plan_development";
import { IGetSpouseDetailsAgainstRegEP } from "@acutech_WEP_FORMS/FDS/fds_patientsWEB/Ifds_patientsWEB";
import EPrescriptionInvestigationBox from "./EPrescriptionInvestigationBox";
import { IARTHistoryRow } from "./gyno_history/Emr_presc_art_history";
import { ObstetricHistoryRow } from "./gyno_history/emr_presc_obstetric_history";
import ToggleButtonGroupRF from "@acutech_lib/ToggleButtonGroupRF";
import DateTimePickerRF from "@acutech_lib/DateTimePickerRF";
import { BillingwidgetIcon } from "@acutech_modules/BMS/bms_billing/CustomComponent";
import { GetUserPermissionEP } from "@acutech_WEP_GLOBAL/SYM/sym_user_permissionsWEB/sym_user_permissionsWEB";
import { IPermissionData, ISegment } from "@acutech_WEP_GLOBAL/SYM/sym_user_permissionsWEB/Isym_user_permissionsWEB";
import { vsTextFielderequired } from "@acutech_utils/validationSchema";
import { SxProps } from "@mui/joy/styles/types";
import { fontSize_08rem } from "@acutech_appearance/fontSize";
import { IGetProfileValuesEP } from "@acutech_WEP_GLOBAL/SYM/sym_profilesWEB/Isym_profilesWEB";
import { GetProfileValuesEP } from "@acutech_WEP_GLOBAL/SYM/sym_profilesWEB/sym_profilesWEB";
import InsertLinkIcon from '@mui/icons-material/InsertLink';
import { AbdmLinkAllEP } from "@acutech_WEP_GLOBAL/SYM/sym_abdmWEB/sym_abdmWEB";
import { ABDMPushDataEP } from "@acutech_WEP/Task/HIU/sym_abdm_data_upload_headerWEB/sym_abdm_data_upload_headerWEB";
import { IABDMPushDataEP } from "@acutech_modules/SYM/sym_abdm_data_transfer/Isym_abdm_data_transfer";
import { log } from "node:console";
import Fds_patient_booking_deatils_segment from "@acutech_modules/FDS/fds_templates/fds_patient_booking_deatils_segment";
import Image from "next/image";
import PersonIcon from "@mui/icons-material/Person";
const PatientBookingDetailsBox = dynamic(() =>
  import("./PatientBookingDetailsBox")
);
const GroupItems = styled("ul")({
  padding: 0,
});

const DynLoader = React.memo(() => (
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
));

export const isDataExists = (
  value: any,
  prescription_detail_id: number,
  hideBlank: boolean
): boolean => {

  const hasPrescriptionId =
    Number(prescription_detail_id ?? 0) > 0;

  if (!hideBlank) return true;
  if (!hasPrescriptionId) return true;
  if (!value) return false;

  if (typeof value === "string") {
    const isEmpty = !value || value === "";
    return !isEmpty;
  }

  if (Array.isArray(value)) {
    if (value.length < 1) return false;

    const first = value[0];

    if (typeof first === "object" && first !== null) {
      if ("metadata" in first) {
        return first.metadata != null && String(first.metadata).trim() !== "";
      }
    }

    return true;
  }

  if (typeof value === "object") {
    return Object.keys(value).length > 0;
  }

  return true;
};

interface IGynoDetailsRef {
  getData: () => Promise<IGynoRes>;
}
const buttonSx: SxProps = {
  minHeight: "22.8px",
  height: "22.8px",
};
interface IProps {
  isSaving: boolean;
  isPrinting: boolean;
  isPrintButtonVisible: boolean;
  validateEPrescrtionData: (isFreeze: boolean, isVisited: boolean) => Promise<boolean>;
  isBottom?: boolean,
  onHandleNewCick: () => void;
  onHandleEditClick?: (isEditable: boolean) => void;
  isNewVisible: boolean;
  prescriptionDetailsId: number
  handleOnAbhaLink: () => void;
  onhandlePopperClose?: (isClose: boolean) => void;
  isPopperClose?: boolean;
  isAbha: boolean

}

const SplitButtonGroup = React.memo(
  ({
    bookingId,
    patient_encounter_id,
    prescription_detail_id,
    report_code,
    prescription_code,
    flag,
    fileName,
  }: IPrintSplitButton) => {
    const [segmentProperty, setSegmentProperties] = React.useState({
      isPrintPopupOpen: false,
      isLoading: false,
    });

    const handleOpenChange = React.useCallback(
      (event: React.SyntheticEvent | null, isOpen: boolean) => {
        setSegmentProperties((prev) => ({
          ...prev,
          isPrintPopupOpen: isOpen,
        }));
      },
      []
    );

    const handleClose = React.useCallback(() => {
      setSegmentProperties((prev) => ({ ...prev, isPrintPopupOpen: false }));
    }, []);

    const getUrl = async () => {
      let Pdfdata = await GetEPrescriptionPrintEP({
        booking_id: bookingId ?? 0,
        flag: flag,
        prescription_detail_id: prescription_detail_id ?? 0,
        patient_encounter_id: patient_encounter_id ?? 0,
        installation_id: 1,
        org_id: 5,
        web_page_url: window.location.pathname.substring(1),
        report_code: report_code as string,
        prescription_id: 0,
        argument_one: prescription_code as string,
        casualty_id: 0,
        status: true,
        emp_id: 0,
        json_filter: "",
        user_id: 0,
        location_id: 0,
      });

      return URL.createObjectURL(Pdfdata.body as Blob);
    };

    const onHandlePrintClick = async () => {
      try {
        setSegmentProperties((prev) => ({ ...prev, isLoading: true }));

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
        hideLoading();
      }
    };

    const onHandleDownloadClick = async () => {
      try {
        setSegmentProperties((prev) => ({ ...prev, isLoading: true }));
        let url = await getUrl();
        downloadPdf({ pdfUrl: url, fileName: fileName ?? "eprescription" });
      } catch (error) {
        toast.error("Something went wrong. Please try again.");
      } finally {
        hideLoading();
      }
    };

    const hideLoading = () => {
      setTimeout(() => {
        setSegmentProperties((prev) => ({
          ...prev,
          isLoading: false,
          isPrintPopupOpen: false,
        }));
      }, 100);
    };
    return (
      <ButtonGroup
        size="sm"
        variant="solid"
        color="primary"
        sx={{
          maxHeight: "24.8px",
          display: "flex",
          justifyContent: "center",

        }}
        aria-label="split button"
      >
        <Button
          title="Print Prescription"
          loading={segmentProperty?.isLoading ?? false}
          onClick={() => {
            onHandlePrintClick();
          }}
          startDecorator={<Print fontSize="small" />}
        >
          PRINT
        </Button>

        <Dropdown
          open={segmentProperty?.isPrintPopupOpen}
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
            <ClickAwayListener onClickAway={handleClose}>
              <MenuList
                id="split-button-menu"
                size="sm"
                sx={{
                  border: "none",
                  "& .MuiSvgIcon-root": {
                    fontSize: "18px",
                  },
                }}
              >
                <MenuItem
                  title="Print Prescription"
                  sx={{
                    height: "21px",
                  }}
                  onClick={() => {
                    onHandlePrintClick();
                  }}
                >
                  <ListItemDecorator
                    sx={{
                      "& .MuiSvgIcon-root": {
                        fontSize: "18px",
                      },
                    }}
                  >
                    <Print fontSize="small" />
                  </ListItemDecorator>{" "}
                  PRINT
                </MenuItem>

                <Divider></Divider>

                <MenuItem
                  title="Download Prescription"
                  sx={{
                    height: "21px",
                  }}
                  onClick={(event) => {
                    onHandleDownloadClick();
                  }}
                >
                  <ListItemDecorator>
                    <DownloadIcon></DownloadIcon>
                  </ListItemDecorator>{" "}
                  Download
                </MenuItem>
              </MenuList>
            </ClickAwayListener>
          </Menu>
        </Dropdown>
      </ButtonGroup>
    );
  }
);

SplitButtonGroup.displayName = "SplitButtonGroup";

const CustomButtonSet = React.memo(
  ({
    isSaving,
    isPrinting,
    isPrintButtonVisible,
    validateEPrescrtionData,
    bookingId,
    patient_encounter_id,
    prescription_detail_id,
    report_code,
    prescription_code,
    flag,
    fileName,
    isFinal,
    isFinalize,
    isBottom,
    onHandleNewCick,
    isNewVisible = false,
    onHandleEditClick,
    prescriptionDetailsId = 0,
    permission,
    refType,
    handleOnAbhaLink,
    onhandlePopperClose,
    isPopperClose,
    isAbha,
    isShowAbhaLinkButon,
    action
  }: IProps & IPrintSplitButton) => {

    const handleOnSubheaderButtonClick = (flag: buttonCodes, value: string, anchor?: HTMLElement | null, isEditable?: boolean) => {

      if (flag === "SAVE" || flag === "UPDATE") {
        return validateEPrescrtionData(false, true) ?? false;
      } else if (flag === "EDIT") {
        onHandleEditClick && onHandleEditClick(isEditable ?? false);
      } else if (flag === "NEW") {
        onHandleNewCick();
      }

    };
    const [removeService, setRemoveService] = React.useState({
      isPopper: false,
      removeIndex: 0,
    });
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


    React.useEffect(() => {
      if (isPopperClose === true) {
        handleonpoperClose();
      }
    }, [isPopperClose])




    return (
      <Stack
        sx={{
          flexDirection: { xs: isFinal ? "column" : "row", sm: "row" },
          width: "100%",
          justifyContent: isBottom ? "center" : "flex-end"
        }}
      >
        {isFinalize === true && (
          <Typography
            color="danger"
            textAlign={"end"}
            marginRight={1}
            sx={{
              textAlign: { xs: "center" },
              alignSelf: { xs: "center", sm: 'flex-end' },
              marginRight: "10px",
              marginBottom: { xs: '10px', sm: 0 }
            }}
          >
            E-Prescription has been freezed.
          </Typography>
        )}

        <React.Fragment>
          {/*             <FreezeButton
              isSaving={isSaving}
              onHandleClickFreezeButton={() => {
                validateEPrescrtionData(true, true);
              }}
            ></FreezeButton> */}

          <ButtonContainer
            handleOnSubheaderButtonClick={handleOnSubheaderButtonClick}
            actionMode={action}
            P_ButtonSet={{
              isNewVisible: isNewVisible === true,
              isEditVisible: permission?.update_allowed === true && !isFinalize,
              isSaveVisible: permission?.add_allowed === true && !isFinalize,
              isSaveandNewVisible: false,
              isSaveandOPDVisible: false,
              isSaveandPrintVisible: false,
              isPrintVisible: false,
              isPrintLoading: isPrinting,
              isSaveLoading: isSaving,
            }}
          >
            {(isPrintButtonVisible && permission?.print_allowed_allowed) && (
              <Box
                sx={{
                  '& .MuiMenuButton-root': {
                    padding: 0
                  }
                }}
              >
                <SplitButtonGroup
                  bookingId={bookingId}
                  patient_encounter_id={patient_encounter_id}
                  prescription_detail_id={prescription_detail_id}
                  report_code={report_code}
                  prescription_code={prescription_code}
                  flag={flag}
                  fileName={fileName}
                  isFinal={isFinal}
                  permission={permission}
                  isShowAbhaLinkButon={isShowAbhaLinkButon}
                  action={action}
                ></SplitButtonGroup>
              </Box>
            )}

            {(isShowAbhaLinkButon === true && isPrintButtonVisible && refType !== "PRS") && (
              <Button
                onClick={() => {
                  setRemoveService({ ...removeService, isPopper: true });
                  onhandlePopperClose && onhandlePopperClose(false);
                }}
                size="sm"
                loading={Boolean(isAbha)}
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
                        Are you sure? Once you link it, you cannot undo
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
                          <CloseIcon
                            sx={{ ...iconSize_15px }}
                          />
                        }
                      >
                        No
                      </Button>

                      <Button
                        size="sm"
                        onClick={() => handleOnAbhaLink()}
                        startDecorator={
                          <DoneIcon
                            sx={{ ...iconSize_15px }}
                          />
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


        </React.Fragment>


      </Stack>
    );
  }
);

CustomButtonSet.displayName = "CustomButtonSet";

const ARROW_WIDTH = 15;
const ARROW_HEIGHT = 10;

const FreezeButton = React.memo(
  ({
    isSaving,
    onHandleClickFreezeButton,
  }: {
    isSaving: boolean;
    onHandleClickFreezeButton: () => void;
  }) => {
    const [segmentProperty, setSegmentProperties] = React.useState({
      isDeletePopoverVisible: false,
      removeIndex: 0,
    });

    const arrowRef = React.useRef(null);

    const { refs, floatingStyles, context, middlewareData } = useFloating({
      open: segmentProperty?.isDeletePopoverVisible,
      middleware: [
        offset(5),
        flip({ fallbackAxisSideDirection: "end", crossAxis: true }),
        shift(),
        arrow({
          element: arrowRef,
        }),
      ],
      whileElementsMounted: autoUpdate,
    });

    const org_popover_click = useClick(context);
    const org_popover_dismiss = useDismiss(context);
    const org_popover_role = useRole(context);

    const { getReferenceProps, getFloatingProps } = useInteractions([
      org_popover_click,
      org_popover_dismiss,
      org_popover_role,
    ]);

    const onHandleClosePopup = () => {
      setSegmentProperties((prev) => ({
        ...prev,
        isDeletePopoverVisible: false,
        removeIndex: 0,
      }));
    };

    return (
      <React.Fragment>
        <Button
          ref={segmentProperty.removeIndex === 0 ? refs.setReference : null}
          loading={isSaving}
          size="sm"
          color="danger"
          loadingPosition="center"
          onClick={() => {
            setSegmentProperties((prev) => ({
              ...prev,
              isDeletePopoverVisible: true,
              removeIndex: 0,
            }));
          }}
          startDecorator={<SaveIcon fontSize="small" />}
          variant="solid"
        >
          Save & Freeze
        </Button>

        {segmentProperty?.isDeletePopoverVisible === true && (
          <FloatingFocusManager context={context} modal={false}>
            <FloatingPortal>
              <div
                style={{ zIndex: 999, ...floatingStyles }}
                ref={refs.setFloating}
                {...getFloatingProps()}
              >
                <Card
                  variant="soft"
                  color="primary"
                  sx={{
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
                  />
                  <CardContent orientation="vertical">
                    <CardContent>
                      <Alert
                        size="sm"
                        startDecorator={<WarningAmberIcon fontSize="small" />}
                      >
                        Are you sure to Freeze?
                      </Alert>
                    </CardContent>
                  </CardContent>

                  <CardActions
                    sx={{ display: "flex", justifyContent: "flex-end" }}
                  >
                    <Button
                      size="sm"
                      color="danger"
                      variant="soft"
                      onClick={() => {
                        onHandleClosePopup && onHandleClosePopup();
                      }}
                      startDecorator={<CloseIcon sx={{ ...iconSize_15px }} />}
                    >
                      No
                    </Button>
                    <Button
                      size="sm"
                      onClick={() => {
                        onHandleClickFreezeButton &&
                          onHandleClickFreezeButton();
                        onHandleClosePopup && onHandleClosePopup();
                      }}
                      startDecorator={<DoneIcon sx={{ ...iconSize_15px }} />}
                    >
                      Yes
                    </Button>
                  </CardActions>
                </Card>
              </div>
            </FloatingPortal>
          </FloatingFocusManager>
        )}
      </React.Fragment>
    );
  }
);
FreezeButton.displayName = "FreezeButton";
DynLoader.displayName = "DynLoader";

const AutoCompleteInputBox = dynamic(
  () => import("@acutech_lib/AutoCompleteInputBox"),
  {
    loading: () => <DynLoader></DynLoader>,
    ssr: false,
  }
);

export interface IMedicineRow {
  medicine?:
  | {
    medicine_id: number;
    item_id: number;
    medicine_type_id: number;
    medicine_name: string;
    medicine_types: null;
    primary_uom_id: number;
    secondary_uom_id: number;
  }
  | {};
  drug_route_id?: number | string;
  drugRouteLabel?: number | string;
  dose_qty?: number | null;
  dose_qty_unit?: number | null;
  dose_qty_unit_label?: string | null;
  doseFrequencyLabel?: number | string;
  dose_frequency_code?: number;
  dose_duration?: number;
  dose_duration_unit?: number;
  dose_duration_unit_label?: string;
  doseSummary?: string;
  remarks?: string;
  lastUpdate?: number;
  medicineItemUOMList?: [];
  patient_medication_id?: number;
  isDeleted?: boolean;
}
export interface IPrescriptionDetail {
  prescription_number?: string;
  Follow_Up_date?: Date | string;
  Follow_Up_value?: string;
  Follow_Up_unit?: string;
  isFinal?: number;
  Finalized_by?: number;
  status?: number;
  Additional_info_field1_label?: string | undefined;
  Additional_info_field1_mode?: string | undefined;
  Additional_info_field1_data?: IMetaData[];
  Additional_info_field2_label?: string | undefined;
  Additional_info_field2_mode?: string | undefined;
  Additional_info_field2_data?: IMetaData[];
  Additional_info_field3_label?: string;
  Additional_info_field3_mode?: string;
  Additional_info_field3_data?: IMetaData[];
  Additional_info_field9_data?: IMetaData[];
  Additional_info_field9_mode?: string;
  Additional_info_field4_label?: string;
  Additional_info_field4_mode?: string;
  Additional_info_field4_data?: IMetaData[];
  isVisited?: boolean | number;
  prescription_detail_id?: number;
  last_updated_date?: Date | string;
  Additional_info_field1?: string;

  Additional_info_field5_mode?: string;
  Additional_info_field5_data?: string;

  Additional_info_field6_mode?: string;
  Additional_info_field6_data?: string;

  Additional_info_field7_mode?: string;
  Additional_info_field7_data?: IMetaData[];
  prescription_date?: string;
  prescription_file_name?: string;
  treatment_by_employee_id?: number;
  treatment_by_department_id?: number;
}
interface IinitValues {
  followUpValue: string;
  previous_surgical_history: string;
  additionalFieldList: any[];
  ddl_referral_department_id: number;
  ddl_advice_department_id: number;
  ddl_referral_doctor_id: number;
  txt_referral_notes: string;
  atc_doctor: IDoctor | null;
  treatment_type: string;
  dt_prescription_datetime: Date;
  tgl_btn_bill_type: string;
  txt_admission_number: string;
}

const defaultValues: IinitValues = {
  followUpValue: "",
  previous_surgical_history: "",
  additionalFieldList: [],
  ddl_referral_department_id: 0,
  ddl_referral_doctor_id: 0,
  txt_referral_notes: "",
  atc_doctor: null,
  treatment_type: "",
  dt_prescription_datetime: new Date(),
  tgl_btn_bill_type: "IPD",
  txt_admission_number: "",
  ddl_advice_department_id: 0
};

const prescriptionBackupMap = new WeakMap<object, any>();

const PROFILE_VALUE_KEYS = [
  "EMR_HIDE_BLANK_SECTION_ON_EPRESCRIPTION",
  "EMR_HIDE_BLANK_SECTION_ON_EPRESCRIPTION",
  "ABDM_DATA_LINK"
];

export const EPrescriptionBox: React.FC<IEprescriptionParam> = ({
  booking_id,
  doctor_id,
  patient_encounter_id,
  prescription_detail_id,
  department_id = 0,
  flag,
  is_final_global,
  gFlag,
  ref,
  userPermission
}) => {
  const [isSaving, setIsSaving] = React.useState<boolean>(false);
  const [isAbha, setIsAbha] = React.useState<boolean>(false);
  const [isPopperClose, setIsPopperClose] = React.useState(true);
  const router = useRouter();
  const [patientDrawerProperty, setPatientDrawerProperty] = React.useState({
    isVisible: false,
  });

  console.log("gFlag-", gFlag);

  const useMetaDataL = useMetaData();
  const servicePrescribedRef = React.useRef<IServicePrescriRef>(null);
  const documetRef = React.useRef<IDocumentRef>(null);

  const medicineListRef = React.useRef<IMedicineRef>(null);
  const investigationListRef = React.useRef<IInvestigationRef>(null);
  const diseasePreListRef = React.useRef<IdiseasepRef>(null);

  const faqHisRef = React.useRef<IGynoDetailsRef>(null);
  const gynoHisRef = React.useRef<IGynoDetailsRef>(null);
  const planHisRef = React.useRef<IGynoDetailsRef>(null);

  const phyExamRef = React.useRef<IPhyRef>(null);

  const unAidedVisualAcuityRef = React.useRef<IUnaddedRef>(null);
  const unAidedOldGlassRef = React.useRef<IUnaddedRef>(null);
  const unAidedPinWithHoleRef = React.useRef<IUnaddedRef>(null);
  const aidedVisualAcuityRef = React.useRef<IAddedVisualAcuityRef>(null);
  const oralExamnationRef = React.useRef<IOralExamnationRef>(null);
  const vitalRef = React.useRef<IVitalRef>(null);
  const navigatorRef = React.useRef<INavigatorRef>(null);
  const [patientDetails, setPatientDetails] = React.useState<any>();

  const [medicineRows, setMedicineRows] = React.useState<IMedicationList[]>([]);
  const [action, setAction] = React.useState<IButtonContainerActionMode>("SAVE");
  const [isEditable, setIsEditable] = React.useState<boolean>(false);

  console.log('isEditable-patientDetails-', patientDetails);


  const [
    json_prescription_details,
    setJson_prescription_details,
  ] = React.useState<IPrescriptionDetail>({
    Additional_info_field1_data: [],
    Additional_info_field1_label: "",
    Additional_info_field1_mode: "",
    Additional_info_field2_data: [],
    Additional_info_field2_label: "",
    Additional_info_field2_mode: "",
    Additional_info_field3_data: [],
    Additional_info_field3_label: "",
    Additional_info_field3_mode: "",
    Additional_info_field4_data: [],
    Additional_info_field4_label: "",
    Additional_info_field4_mode: "TRIBUTE",
    Finalized_by: 0,
    Follow_Up_date: "",
    Follow_Up_unit: "Days",
    Follow_Up_value: "10",
    isFinal: 0,
    prescription_number: "",
    status: 1,
    isVisited: false,
    prescription_detail_id: 0,
    last_updated_date: "",
    prescription_date: "",
    prescription_file_name: "",
  });

  const [json_chief_complaint, setJson_chief_complaint] = React.useState<
    IEprescriptionComplaint
  >({
    mode: IUserInputMethod.TRIBUTE,
  });

  const [
    json_disease_health_measures,
    setjson_disease_health_measures,
  ] = React.useState<IDiseasePra[]>([]);
  const [
    json_medi_health_measures,
    setjson_medi_health_measures,
  ] = React.useState<any[]>([]);

  const [
    json_json_service_prescribed,
    setJson_json_service_prescribed,
  ] = React.useState<IItemList[]>([]);

  const [json_document, setJsonDocument] = React.useState<IDocumentList[]>([]);

  const [
    json_chief_complaint_desc,
    setJson_chief_complaint_desc,
  ] = React.useState<IEprescriptionComplaintDescription>({
    mode: IUserInputMethod.TRIBUTE,
  });

  const [json_fundus_examination, setJson_fundus_examination] = React.useState<
    IFundusExamination
  >({
    mode: IUserInputMethod.AUTOCOMPLETE,
    fundus_examination: [],
  });

  const [json_glass_power, setJson_glass_power] = React.useState<IGlassPower>({
    mode: IUserInputMethod.AUTOCOMPLETE,
    glass_power: [],
  });

  const [json_patient_diagnosis, setJson_patient_diagnosis] = React.useState<
    IEprescriptionPatientDiagnosis
  >({});
  const [
    json_patient_medical_history,
    setJson_patient_medical_history,
  ] = React.useState<IEprescriptionPatientMedicalHistory>({});
  const [
    json_patient_surgical_history,
    setjson_patient_surgical_history,
  ] = React.useState<IEprescriptionPatientsurgicallHistory>({});
  const [
    json_patient_investigation,
    setJson_patient_investigation,
  ] = React.useState<IEprescriptionPatientInvestigation>({});
  //vishal
  const [json_patient_disease, setJson_patient_disease] = React.useState<
    IEprescriptionPatientDisease
  >({});
  const [json_patient_allergy, setJson_patient_allergy] = React.useState<
    IEprescriptionPatientAllergy
  >({});

  const [json_patient_precaution, setJson_patient_precaution] = React.useState<
    IEprescriptionPatientPrecaution
  >({});

  const [json_patient_diet, setJson_patient_diet] = React.useState<
    IEprescriptionPatientDiet
  >({});

  const [json_provisional_diagnosis, setJson_provisional_diagnosis] = React.useState<string>("");
  const [json_follow_notes, setJson_follow_notes] = React.useState<string>("");
  const [json_patient_diagnosis_new, setJson_json_patient_diagnosisNew] = React.useState<string>("");

  const [json_patient_exercise, setJson_patient_exercise] = React.useState<
    IEprescriptionPatientExercise
  >({});

  const [
    json_patient_investigation_result,
    setJson_patient_investigation_result,
  ] = React.useState<object>([]);
  const [
    json_patient_physical_examination,
    setJson_patient_physical_examination,
  ] = React.useState<IPhysicalExamination>();

  const [isPrinting, setIsPrinting] = React.useState(false);

  const [refresToken, setRefreshToken] = React.useState(uuidv4());
  const [spouseData, setSpouseData] = React.useState<
    IGetSpouseDetailsAgainstRegEP
  >();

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
  const traementTypeWatch = watch("treatment_type");
  const billTypeTypeWatch = watch("tgl_btn_bill_type");
  const adviceDepartmentIdWatch = watch("ddl_advice_department_id");

  const [segmentCodeList, setSegmentCodeList] = React.useState<string[]>([]);
  const [ocularDetails, setOcularDetails] = React.useState<IOcularDeatils | null>();

  const [oralSelectedDetails, setOralSelectedDetails] = React.useState<
    IOralKey | null
  >();

  const [gynoHisData, setGynoHisData] = React.useState<IGynoHisRes | null>();


  const [obstetricHistory, setObstetricHistory] = React.useState<
    ObstetricHistoryRow[] | []
  >([]);
  const [artHistory, setArtHistory] = React.useState<IARTHistoryRow[]>();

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

  const getPermission: IEPrescriptionPermission = React.useMemo(() => {
    return {
      add_allowed: userPermission?.add_allowed ?? false,
      update_allowed: userPermission?.update_allowed ?? false,
      delete_allowed: userPermission?.delete_allowed ?? false,
      print_allowed_allowed: userPermission?.print_allowed ?? false,
    }
  }, [userPermission])






  const {
    isLoading: isPrescriptionSetupLoading,
    error: prescriptionSetupError,
    data: prescriptionSetupList,
    isFetching: isPrescriptionSetupFetching,
    isError: isPrescriptionSetupError,
  } = useQuery({
    queryKey: [
      "GetPrescriptionSetupEP",
      doctor_id,
      booking_id,
      prescription_detail_id,
      flag && flag !== "" ? flag : billTypeTypeWatch,
      patient_encounter_id,
      department_id,
    ],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      const res = await GetPrescriptionSetupEP(
        Number(booking_id ?? 0),
        Number(doctor_id ?? 0),
        Number(department_id),
        true,
        5,
        1
      );
      if (res?.data) {
        return res.data;
      }
      return {};
    },
  });

  React.useEffect(() => {
    if (prescriptionSetupList) {
      setSegmentCodeList(
        prescriptionSetupList?.details?.map(
          (x: IPrescriptionSetupDetails) => x.segment_code
        )
      );
    }
  }, [prescriptionSetupList]);

  console.log("prescriptionSetupList", prescriptionSetupList);
  const {
    isLoading: isFormLoading,
    error: formError,
    data: formData,
    isFetching: isdetailsFetching,
    isError: isFormError,
    refetch,
  } = useQuery({
    queryKey: ["EPrescriptionFormDataQuery", segmentCodeList, gFlag],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      let res = await GetUserFormRuleEP("emr_eprescription");

      if (res && res.data[0]) {
        let data = res?.data[0];

        var filteredTabData = {
          column_form_rule_id: data?.column_form_rule_id,
          form_name: data?.form_name,
          display_name: data?.display_name,
          tabs: data?.tabs
            ?.filter((subElement: IFormTabs) =>
              segmentCodeList.includes(
                subElement?.tab_internal_control_id as string
              )
            )
            .map((element: IFormTabs) => {
              return {
                ...element,
                columns: element?.columns?.filter((subElement: IFormColumns) =>
                  segmentCodeList.includes(
                    subElement?.column_internal_control_id
                  )
                ),
              };
            }),
        };

        return filteredTabData;
      } else {
        return {};
      }
    },
  });

  const segmentColValues:
    | IEprescriptionFormTab
    | undefined = React.useMemo(() => {
      const segmentValues: IEprescriptionFormTab = {};

      if (!isFormError && formData) {
        for (const [key, value] of Object.entries(formData)) {
          if (Array.isArray(value)) {
            for (const f_tabs of value) {
              segmentValues[
                (f_tabs.tab_internal_control_id as unknown) as "tba_eprescription_complain"
              ] = f_tabs;

              for (const c_tabs of Object.entries(f_tabs)) {
                var ccl = new Map();
                if (Array.isArray(c_tabs[1])) {
                  for (const f_ccl of c_tabs[1]) {
                    ccl.set(f_ccl.column_internal_control_id, f_ccl);
                  }
                  if (segmentValues) {
                    segmentValues[
                      (f_tabs?.tab_internal_control_id as unknown) as "tba_eprescription_complain"
                    ]!.columns = Object.fromEntries(ccl);
                  }
                }
              }
            }
          }
        }

        return {
          ...(segmentValues as IEprescriptionFormTab),
          // column_form_rule_id: formData?.column_form_rule_id as Number,
          // form_name: formData?.form_name as string,
          // display_name: formData?.display_name as string
        } as IEprescriptionFormTab;
      }
    }, [formData]);
  console.log("segmentColValues121", segmentColValues?.tba_eprescription_complain)

  const getDepartmentId = React.useMemo(() => {
    return (Number(patientDetails?.department_id ?? 0) > 0 ? patientDetails?.department_id : department_id) ?? 0;
  }, [patientDetails?.department_id, department_id])

  React.useEffect(() => {
    if ((getDepartmentId ?? 0) > 0 && Number(json_prescription_details?.prescription_detail_id ?? 0) < 1) {
      setValue("ddl_advice_department_id", getDepartmentId)
    }
  }, [getDepartmentId, json_prescription_details?.prescription_detail_id]);

  const {
    isLoading: isMetaDataLoading,
    error: metaDataError,
    data: vMetaDataList,
    isFetching: isMetaDataFetching,
    isError: isMetaDataError,
  } = useQuery({
    queryKey: ["vMetaDataList"],
    queryFn: async () => {
      let res = await GetMetaDataEP("Disease", 5, 1);
      return res?.data as [];
    },
  });

  const {
    data: conditionAllergyList,
  } = useQuery({
    queryKey: ["vMetaDataList", "CONDITION,ALLERGY", "EPRESC"],
    queryFn: async () => {
      let res = await GetMetaDataEP("CONDITION,ALLERGY", 5, 1);
      return res?.data as [];
    },
  });

  const getConditionList = React.useMemo(() => {
    return conditionAllergyList?.filter((x: IMetaData) => x?.metadata_group_code === "CONDITION")
  }, [conditionAllergyList])

  const getAllergyList = React.useMemo(() => {
    return conditionAllergyList?.filter((x: IMetaData) => x?.metadata_group_code === "ALLERGY")
  }, [conditionAllergyList])

  React.useEffect(() => {
    setMetaData();
  }, [vMetaDataList]);

  const setMetaData = async () => {
    const itemCount = await useMetaDataL?.countMetaData();

    if ((vMetaDataList?.length ?? 0) !== itemCount) {
      if ((vMetaDataList ?? []).length > 0) {
        if (itemCount > 0) {
          await useMetaDataL?.clearMetaData();
        }

        const res = await useMetaDataL?.addMetaData(
          vMetaDataList as IMetaData[]
        );
        console.log("Eprescription-startTime-inserted", res);
        console.timeEnd("Eprescription-startTime");
      } else {
        console.log("Eprescription-startTime-not-inserted");
        console.timeEnd("Eprescription-startTime");
      }
    }
  };

  const getMetaDataList: IMetaData[] = React.useMemo(() => {
    return useMetaDataL?.getMetaDataList;
  }, [useMetaDataL.countMetaData]);

  console.log("Eprescription-startTime-", getMetaDataList?.length);

  //added by vishal on 01 aug 24
  const { data: diseaseList } = useQuery({
    queryKey: ["EprescDiseaseListKey"],
    queryFn: async () => {
      return await GetDiseaseListEP("", true, 5, 1);
    },
  });

  const GetDiseaseList = React.useMemo(() => {
    const vData = diseaseList?.data;

    if (vData) {
      const vDiseaseList = vData?.map((x: IPatientDisease) => ({
        ...x,
        patient_disease_id: 0,
      }));

      return vDiseaseList;
    } else {
      return [];
    }
  }, [diseaseList?.data]);

  console.log("diseaseList-nnn", GetDiseaseList);

  const { data: FollowUpTypeList } = useQuery({
    queryKey: ["follow_up_key"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      return await GetQuickCodesEP("FOLLOW_UP_VISIT_CODE", true, 5, 1);
    },
  });

  const {
    isLoading: isBookingStatusLoading,
    error: bookingStatusError,
    data: bookingStatus,
    isFetching: isBookingStatusFetching,
    isError: isBookingStatusError,
    refetch: bookingStatusRefetch,
  } = useQuery({
    queryKey: [
      "bookingePrecStatusUK",
      prescription_detail_id,
      booking_id,
      doctor_id,
    ],
    refetchOnWindowFocus: false,
    enabled: Number(booking_id) > 0 && flag === "OPD",
    queryFn: async () => {
      let bookingDetailStatus = await CheckBookingAgainstDoctorEP(
        Number(doctor_id),
        Number(booking_id),
        Number(prescription_detail_id ?? 0)
      );

      let value: IBookingStatus = { isLoading: false };

      if (bookingDetailStatus) {
        value = { ...bookingDetailStatus };
      } else {
        value = { isLoading: false };
        return {};
      }

      return value;
    },
  });

  const {
    data: doctorLists,
  } = useQuery({
    queryKey: ["AppoiointmentListUQ", adviceDepartmentIdWatch,],
    refetchOnWindowFocus: false,
    queryFn: async () => {

      const jsonFilter = JSON.stringify({
        flag: "OPD_DOC",
        department_id: String(adviceDepartmentIdWatch),
      });

      let res = await GetDoctorsByOrgLocEP(0, true, 5, 1, jsonFilter);

      if (res?.data) {
        return res.data;
      } else {
        return [];
      }
    },
  });

  React.useEffect(() => {
    setAction((json_prescription_details?.prescription_detail_id ?? 0) > 0 ? "EDIT" : "SAVE")
  }, [json_prescription_details?.prescription_detail_id ?? 0])



  React.useEffect(() => {
    const initOnLoad = async () => {
      clear_reset(true);
      getPrescriptionDetail();
    };
    let timerOut = setTimeout(() => {
      initOnLoad();
    }, 1);

    return () => {
      clearTimeout(timerOut);
    };
  }, [
    booking_id,
    prescription_detail_id,
    flag,
    billTypeTypeWatch,
    patient_encounter_id,
    doctor_id,
    segmentColValues,
  ]);

  const followUpUnitWatch = watch("followUpValue");
  const departmentIdWatch = watch("ddl_referral_department_id");

  React.useEffect(() => {
    React.startTransition(() => {
      try {
        let calcDate: Date = new Date();

        let expectedDate: Date | string = "";

        if (
          json_prescription_details.last_updated_date &&
          json_prescription_details.last_updated_date !== ""
        ) {
          calcDate = new Date(json_prescription_details.last_updated_date);
        }

        if (
          json_prescription_details &&
          FollowUpTypeList?.data?.length > 0 &&
          json_prescription_details.Follow_Up_unit === "Days"
        ) {
          expectedDate = addDays(calcDate, Number(followUpUnitWatch));
        } else if (
          json_prescription_details &&
          FollowUpTypeList?.data?.length > 0 &&
          json_prescription_details.Follow_Up_unit === "Weeks"
        ) {
          expectedDate = addWeeks(calcDate, Number(followUpUnitWatch));
        } else if (
          json_prescription_details &&
          FollowUpTypeList?.data?.length > 0 &&
          json_prescription_details.Follow_Up_unit === "Months"
        ) {
          expectedDate = addMonths(calcDate, Number(followUpUnitWatch));
        } else {
          expectedDate = "";
        }

        if (json_prescription_details?.Follow_Up_value !== followUpUnitWatch) {
          setJson_prescription_details((prev) => ({
            ...prev,
            Follow_Up_value: followUpUnitWatch,
          }));
        }

        if (expectedDate) {
          setJson_prescription_details((prev) => ({
            ...prev,
            Follow_Up_date: expectedDate,
          }));
        }

        const maxFollowUpDays = 500;

        const days =
          differenceInDays(expectedDate as Date, new Date()) +
          (isLeapYear(new Date()) ? 1 : 0);

        if (days > 500) {
          setValue("followUpValue", "7");
          toast.warn(`Max Follow Up Days Is ${maxFollowUpDays}`, {
            toastId: "1",
          });
        }
      } catch (error) { }
    });
  }, [
    followUpUnitWatch,
    json_prescription_details?.Follow_Up_unit,
    refresToken,
  ]);

  const { data: historyList } = useQuery<IPrescriptionHistory>({
    queryKey: [
      "emr_patient_prescription_history",
      bookingStatus?.patient_id ?? 0,
    ],
    queryFn: async () => {
      const res = await GetPrescriptionHistoryAgainstRefEP(
        "BOOKING",
        booking_id,
        bookingStatus?.patient_id ?? 0,
        true,
        1,
        5,
        prescription_detail_id ?? 0,
        gFlag ?? ""
      );

      let data: IPrescriptionHistory = res?.data;

      if (data) {
        const historyList =
          data &&
          data?.history_list?.map((x: IPrescHistoryList) => {
            const complainData =
              x?.json_complaint && x?.json_complaint !== ""
                ? JSON.parse(x?.json_complaint as string)
                : undefined;
            const jsonDiagnosis =
              x?.json_diagnosis && x?.json_diagnosis !== ""
                ? JSON.parse(x?.json_diagnosis as string)
                : undefined;
            const jsonInvestigationPrescribed =
              x?.json_investigation_prescribed &&
                x?.json_investigation_prescribed !== ""
                ? JSON.parse(x?.json_investigation_prescribed as string)
                : undefined;
            const jsonPatientPrecaution =
              x?.json_patient_precaution && x?.json_patient_precaution !== ""
                ? JSON.parse(x?.json_patient_precaution as string)
                : undefined;
            const patientOralDetails =
              x?.patient_oral_details && x?.patient_oral_details !== ""
                ? JSON.parse(x?.patient_oral_details as string)
                : undefined;
            const jsonServicePrescribed =
              x?.json_service_prescribed && x?.json_service_prescribed !== ""
                ? JSON.parse(x?.json_service_prescribed as string)
                : undefined;
            const jsonDocuments =
              x?.json_documents && x?.json_documents !== ""
                ? JSON.parse(x?.json_documents as string)
                : undefined;
            const prescriptionDetails =
              x?.json_prescription_details &&
                x?.json_prescription_details !== ""
                ? JSON.parse(x?.json_prescription_details as string)
                : undefined;

            const medications =
              x?.json_medication_prescribed &&
                x?.json_medication_prescribed !== ""
                ? JSON.parse(x?.json_medication_prescribed as string)
                : undefined;

            let res: IPrescHistoryList = {
              booking_id: x?.booking_id,
              prescription_detail_id: x?.prescription_detail_id,
              json_complaint: complainData,
              json_diagnosis: jsonDiagnosis,
              json_investigation_prescribed: jsonInvestigationPrescribed,
              json_patient_precaution: jsonPatientPrecaution,
              patient_oral_details: patientOralDetails,
              json_service_prescribed: jsonServicePrescribed,
              json_documents: jsonDocuments,
              json_prescription_details: prescriptionDetails,
              json_medication_prescribed: medications,
            };

            return res;
          });

        data = {
          ...data,
          history_list: historyList,
        };
      }

      return (data as IPrescriptionHistory) ?? null;
    },
  });

  const { data: adviceDepartmentList } = useQuery({
    queryKey: ["EPRESCRIPTION_ADVICE_DEPARTMENT", "department"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      const jsonFilter = {
        flag: "EPRESCRIPTION_ADVICE_DEPARTMENT",
      };
      return await GetDepartmentsEP(
        0,
        0,
        true,
        5,
        1,
        JSON.stringify(jsonFilter)
      );
    },
  });

  const { data: departmentList } = useQuery({
    queryKey: ["Eprescription", "GetDepartmentsEP"],
    queryFn: async () => {
      const jsonFilter = {
        flag: "REFERRAL_DOCTOR",
        bill_type: "CAT120,CAT130",
      };
      return await GetDepartmentsEP(
        0,
        0,
        true,
        5,
        1,
        JSON.stringify(jsonFilter)
      );
    },
  });

  const { data: doctorList } = useQuery({
    queryKey: ["employeeList", "Eprescription", departmentIdWatch],
    enabled: Number(departmentIdWatch ?? 0) > 0,
    refetchOnWindowFocus: false,
    queryFn: async () => {
      return await GetEmployeesAgainstEmpTypeEP(
        0,
        "",
        0,
        "DOC",
        Number(departmentIdWatch ?? 0),
        "",
        "",
        true,
        5,
        1
      );
    },
  });

  const {
    isLoading: isBookingDetailsLoading,
    error: bookingDetailsError,
    data: bookingDetails,
    isFetching: isBookingDetailsFetching,
    isError: isBookingDetailsError,
  } = useQuery({
    queryKey: ["getBookingDetailsUK", prescription_detail_id, booking_id],
    enabled: Number(booking_id) > 0 && flag === "OPD",
    queryFn: async () => {
      let bookingDetailRes = await GetBookingDetailsEP(
        0,
        0,
        0,
        Number(booking_id),
        1,
        5,
        Number(prescription_detail_id ?? 0)
      );
      let value = null;

      if (bookingDetailRes) {
        if (bookingDetailRes.length > 0) {
          value = {
            ...bookingDetailRes[0],
            isLoading: false,
            info_msg: "",
          };
        } else {
          value = {
            info_msg: "No Booking Info found",
            isLoading: false,
          };
        }
      } else {
        value = {
          info_msg: "Something wrong happened",
          isLoading: false,
        };
      }

      return value;
    },
  });

  console.log('bookingDetailsppp---', bookingDetails);


  React.useEffect(() => {


    if (doctorLists && doctorLists?.length > 0) {
      const savedTreamentEmpId =
        json_prescription_details?.treatment_by_employee_id ?? 0;

      const empId = (savedTreamentEmpId && savedTreamentEmpId > 0 ? savedTreamentEmpId : Number(bookingDetails?.doctor_id ?? 0) > 0 ? Number(bookingDetails?.doctor_id ?? 0) : patientDetails?.employee_id);
      const found = doctorLists?.find((doc: IDoctor) => doc.employee_id === empId);

      console.log('treatment_by_employee_id-', {
        patientEmployeeId: patientDetails?.employee_id,
        doctorCount: doctorLists?.length,
        doctorIds: doctorLists,
        treatment_by_employee_id: json_prescription_details?.treatment_by_employee_id,
        emp: found

      });

      setTimeout(() => {
        setValue("atc_doctor", found);
      }, 120);

    }
  }, [
    patientDetails?.employee_id,
    doctorLists,
    json_prescription_details?.treatment_by_employee_id,
    bookingDetails
  ]);

  const [isLoading, setIsLoading] = React.useState<boolean>(false);
  const [prescriptionDetailRaw, setPrescriptionDetailRaw] = React.useState();
  const [editBackupKey, setEditBackupKey] = React.useState<object | null>(null);

  const getPrescriptionDetail = async () => {
    try {
      navigatorRef?.current?.refreshList();
      setIsLoading(true);
      let prescriptionDetail = await GetPrescriptionDetail_EP(
        booking_id,
        0,
        0,
        true,
        Number(prescription_detail_id ?? 0),
        Number(patient_encounter_id ?? 0),
        0
      );
      if (prescriptionDetail) {
        setPrescriptionDetailRaw(prescriptionDetail);
        setPrescriptionDetails(prescriptionDetail);
      }

    } catch (error) {
    } finally {
      setRefreshToken(uuidv4());
      setTimeout(() => {
        setIsLoading(false);
      }, 200)
    }
  };

  const setPrescriptionDetails = (prescriptionDetail: IRawPrescriptionPayload[]) => {

    const tempOcularDetails: IOcluarKey =
      prescriptionDetail[0] &&
      JSON.parse(prescriptionDetail[0]?.patient_ocular_details ?? "");

    // add By Raja Ray

    if (
      prescriptionDetail[0] &&
      prescriptionDetail[0].json_disease_health_measures
    ) {
      let vjson_disease_health_measures = JSON.parse(
        prescriptionDetail[0].json_disease_health_measures
      );
      setjson_disease_health_measures(vjson_disease_health_measures);
    } else {
      setjson_disease_health_measures([]);
    }

    if (
      prescriptionDetail[0] &&
      prescriptionDetail[0].json_gynecologist_history
    ) {
      let vjson_gynecologist_history = JSON.parse(
        prescriptionDetail[0].json_gynecologist_history
      );
      setGynoHisData(vjson_gynecologist_history);
    } else {
      setGynoHisData(null);
    }

    if (
      prescriptionDetail[0] &&
      prescriptionDetail[0].json_obstetric_history
    ) {
      let vjson_obstetric_history = JSON.parse(
        prescriptionDetail[0].json_obstetric_history
      );
      setObstetricHistory(vjson_obstetric_history);
    } else {
      setObstetricHistory([]);
    }

    if (prescriptionDetail[0] && prescriptionDetail[0].json_art_history) {
      let vjson_art_history = JSON.parse(
        prescriptionDetail[0].json_art_history
      );
      setArtHistory(vjson_art_history);
    } else {
      setArtHistory([]);
    }

    if (
      prescriptionDetail[0] &&
      prescriptionDetail[0].json_patient_medication_adverse_effects
    ) {
      let vjson_medi_health_measures = JSON.parse(
        prescriptionDetail[0].json_patient_medication_adverse_effects
      );

      setjson_medi_health_measures(vjson_medi_health_measures);
    } else {
      setjson_medi_health_measures([]);
    }

    if (
      prescriptionDetail[0] &&
      prescriptionDetail[0].json_service_prescribed &&
      prescriptionDetail[0] &&
      prescriptionDetail[0].json_service_prescribed !== ""
    ) {
      let vjson_json_service_prescribed = JSON.parse(
        prescriptionDetail[0].json_service_prescribed ?? ""
      );

      if (vjson_json_service_prescribed) {
        setJson_json_service_prescribed(
          vjson_json_service_prescribed as IItemList[] ?? []
        );
      }
    } else {
      setJson_json_service_prescribed([]);
    }
    ///
    if (
      prescriptionDetail[0] &&
      prescriptionDetail[0].json_documents &&
      prescriptionDetail[0] &&
      prescriptionDetail[0].json_documents !== ""
    ) {
      let vJsonDocument = JSON.parse(
        prescriptionDetail[0].json_documents ?? ""
      );

      if (vJsonDocument) {
        setJsonDocument(vJsonDocument as IDocumentList[]);
      }
    } else {
      setJsonDocument([]);
    }
    //



    const tempOralDetails: IOralKey =
      prescriptionDetail[0] &&
      JSON.parse(prescriptionDetail[0]?.patient_oral_details ?? "");

    if (prescriptionDetail && tempOcularDetails) {
      setOcularDetails({
        ...ocularDetails,
        unaided_pin_with_hole: {
          tgl_btn_pin_hole_left:
            tempOcularDetails?.left_unaided_pin_hole?.ocular_examination ??
            "",
          tgl_btn_pin_hole_right:
            tempOcularDetails?.right_unaided_pin_hole?.ocular_examination ??
            "",
          left_prescribed_ocular_id:
            tempOcularDetails?.left_unaided_pin_hole
              ?.patient_prescribed_ocular_id,
          right_prescribed_ocular_id:
            tempOcularDetails?.right_unaided_pin_hole
              ?.patient_prescribed_ocular_id,
        },
        unaided_old_glass: {
          tgl_btn_old_glass_left:
            tempOcularDetails?.left_unaided_old_glass?.ocular_examination ??
            "",
          tgl_btn_old_glass_right:
            tempOcularDetails?.right_unaided_old_glass?.ocular_examination ??
            "",
          left_prescribed_ocular_id:
            tempOcularDetails?.left_unaided_old_glass
              ?.patient_prescribed_ocular_id,
          right_prescribed_ocular_id:
            tempOcularDetails?.right_unaided_old_glass
              ?.patient_prescribed_ocular_id,
        },
        unaided_visual_acuity: {
          tgl_btn_visual_acutity_left:
            tempOcularDetails?.left_unaided_visual_acuity
              ?.ocular_examination ?? "",
          tgl_btn_visual_acutity_right:
            tempOcularDetails?.right_unaided_visual_acuity
              ?.ocular_examination ?? "",
          left_prescribed_ocular_id:
            tempOcularDetails?.left_unaided_visual_acuity
              ?.patient_prescribed_ocular_id,
          right_prescribed_ocular_id:
            tempOcularDetails?.right_unaided_visual_acuity
              ?.patient_prescribed_ocular_id,
        },

        adied_visual_acuity: {
          right_sph: {
            prescribed_ocular_id:
              tempOcularDetails?.right_sph?.patient_prescribed_ocular_id,
            value: tempOcularDetails?.right_sph?.ocular_examination,
            quick_code_value_id:
              tempOcularDetails?.right_sph?.quick_code_value_id,
            description: tempOcularDetails?.right_sph?.description,
          },
          left_sph: {
            prescribed_ocular_id:
              tempOcularDetails?.left_sph?.patient_prescribed_ocular_id,
            value: tempOcularDetails?.left_sph?.ocular_examination,
            quick_code_value_id:
              tempOcularDetails?.left_sph?.quick_code_value_id,
            description: tempOcularDetails?.left_sph?.description,
          },

          right_cyl: {
            prescribed_ocular_id:
              tempOcularDetails?.right_cylinder?.patient_prescribed_ocular_id,
            value: tempOcularDetails?.right_cylinder?.ocular_examination,
            quick_code_value_id:
              tempOcularDetails?.right_cylinder?.quick_code_value_id,
            description: tempOcularDetails?.right_cylinder?.description,
          },
          left_cyl: {
            prescribed_ocular_id:
              tempOcularDetails?.left_cylinder?.patient_prescribed_ocular_id,
            value: tempOcularDetails?.left_cylinder?.ocular_examination,
            quick_code_value_id:
              tempOcularDetails?.left_cylinder?.quick_code_value_id,
            description: tempOcularDetails?.left_cylinder?.description,
          },

          right_axis: {
            prescribed_ocular_id:
              tempOcularDetails?.right_axis?.patient_prescribed_ocular_id,
            value: tempOcularDetails?.right_axis?.ocular_examination,
            quick_code_value_id:
              tempOcularDetails?.right_axis?.quick_code_value_id,
            description: tempOcularDetails?.right_axis?.description,
          },
          left_axis: {
            prescribed_ocular_id:
              tempOcularDetails?.left_axis?.patient_prescribed_ocular_id,
            value: tempOcularDetails?.left_axis?.ocular_examination,
            quick_code_value_id:
              tempOcularDetails?.left_axis?.quick_code_value_id,
            description: tempOcularDetails?.left_axis?.description,
          },

          right_va: {
            prescribed_ocular_id:
              tempOcularDetails?.right_va?.patient_prescribed_ocular_id,
            value: tempOcularDetails?.right_va?.ocular_examination,
            quick_code_value_id:
              tempOcularDetails?.right_va?.quick_code_value_id,
            description: tempOcularDetails?.right_va?.description,
          },
          left_va: {
            prescribed_ocular_id:
              tempOcularDetails?.left_added_va?.patient_prescribed_ocular_id,
            value: tempOcularDetails?.left_added_va?.ocular_examination,
            quick_code_value_id:
              tempOcularDetails?.left_added_va?.quick_code_value_id,
            description: tempOcularDetails?.left_added_va?.description,
          },

          right_add: {
            prescribed_ocular_id:
              tempOcularDetails?.right_near_add?.patient_prescribed_ocular_id,
            value: tempOcularDetails?.right_near_add?.ocular_examination,
            quick_code_value_id:
              tempOcularDetails?.right_near_add?.quick_code_value_id,
            description: tempOcularDetails?.right_near_add?.description,
          },
          left_add: {
            prescribed_ocular_id:
              tempOcularDetails?.left_near_add?.patient_prescribed_ocular_id,
            value: tempOcularDetails?.left_near_add?.ocular_examination,
            quick_code_value_id:
              tempOcularDetails?.left_near_add?.quick_code_value_id,
            description: tempOcularDetails?.left_near_add?.description,
          },

          right_nv: {
            prescribed_ocular_id:
              tempOcularDetails?.right_near_vision
                ?.patient_prescribed_ocular_id,
            value: tempOcularDetails.right_near_vision?.ocular_examination,
            quick_code_value_id:
              tempOcularDetails?.right_near_vision?.quick_code_value_id,
            description: tempOcularDetails?.right_near_vision?.description,
          },
          left_nv: {
            prescribed_ocular_id:
              tempOcularDetails?.left_near_vison
                ?.patient_prescribed_ocular_id,
            value: tempOcularDetails?.left_near_vison?.ocular_examination,
            quick_code_value_id:
              tempOcularDetails?.left_near_vison?.quick_code_value_id,
            description: tempOcularDetails?.left_near_vison?.description,
          },
        },
      });
    } else {
      setOcularDetails(null);
    }

    if (prescriptionDetail && tempOralDetails) {
      setOralSelectedDetails(tempOralDetails);
    } else {
      setOralSelectedDetails(null);
    }

    const tempPatientDisease: IPatientDisease[] =
      prescriptionDetail[0] &&
      prescriptionDetail[0]?.json_patient_disease &&
      JSON.parse(prescriptionDetail[0]?.json_patient_disease ?? "");

    setJson_patient_disease({
      ...json_patient_disease,
      disease: tempPatientDisease ?? [],
      mode: "AUTOCOMPLETE",
    });

    if (prescriptionDetail && prescriptionDetail.length > 0) {
      let temp_json_comp = JSON.parse(prescriptionDetail[0].json_complaint);
      let temp_json_diag = JSON.parse(prescriptionDetail[0].json_diagnosis);
      let temp_json_medHistory = JSON.parse(
        prescriptionDetail[0].json_patient_history
      );
      let temp_json_surgical_medHistory = JSON.parse(
        prescriptionDetail[0].json_patient_surgical_history
      );
      let temp_json_investigation = JSON.parse(
        prescriptionDetail[0].json_investigation_prescribed
      );
      let temp_json_Allergies = JSON.parse(
        prescriptionDetail[0].json_patient_allergy
      );
      let temp_json_medication_prescribed = JSON.parse(
        prescriptionDetail[0].json_medication_prescribed
      );
      let temp_json_prescription_details = JSON.parse(
        prescriptionDetail[0].json_prescription_details
      );
      let temp_json_patient_precaution = JSON.parse(
        prescriptionDetail[0].json_patient_precaution
      );
      let temp_json_patient_exercise = JSON.parse(
        prescriptionDetail[0].json_patient_exercise
      );
      let temp_json_patient_diet = JSON.parse(
        prescriptionDetail[0].json_patient_diet
      );
      let temp_json_physical_exam = JSON.parse(
        prescriptionDetail[0].json_physical_examination
      );
      let temp_json_patient_investigation_result: TROOT = JSON.parse(
        prescriptionDetail[0].json_patient_investigation_result
      );

      if (
        temp_json_comp !== undefined &&
        temp_json_comp !== null &&
        temp_json_comp != ""
      ) {
        setJson_chief_complaint({
          ...json_chief_complaint,
          complaint_details:
            IUserInputMethod[temp_json_comp.entry_mode as "AUTOCOMPLETE"] ===
              IUserInputMethod.AUTOCOMPLETE
              ? JSON.parse(temp_json_comp.complaint_detail)
              : [{ metadata: temp_json_comp.complaint_detail }],
          mode: temp_json_comp.entry_mode,
          patient_complaint_id: temp_json_comp.patient_complaint_id,
          complaint_date: temp_json_comp.complaint_date,
          status: temp_json_comp.status,
        });
      }
      if (
        temp_json_diag !== undefined &&
        temp_json_diag !== null &&
        temp_json_diag != ""
      ) {

        setJson_patient_diagnosis({
          ...json_patient_diagnosis,
          mode: temp_json_diag.entry_mode,
          doctor_notes:
            IUserInputMethod[temp_json_diag.entry_mode as "AUTOCOMPLETE"] ===
              IUserInputMethod.AUTOCOMPLETE
              ? JSON.parse(temp_json_diag.doctor_note)
              : [{ metadata: temp_json_diag.doctor_note }],
          patient_diagnosis_id: temp_json_diag.patient_diagnosis_id,
          diagnosis_date: temp_json_diag.diagnosis_date,
          status: temp_json_diag.status,
        });
      }

      if (
        temp_json_medHistory !== undefined &&
        temp_json_medHistory !== null &&
        temp_json_medHistory != ""
      ) {
        setJson_patient_medical_history({
          ...json_patient_medical_history,
          mode: temp_json_medHistory.entry_mode,

          Past_medical_history:
            IUserInputMethod[
              temp_json_medHistory.entry_mode as "AUTOCOMPLETE"
            ] === IUserInputMethod.AUTOCOMPLETE
              ? JSON.parse(temp_json_medHistory.Past_medical_history)
              : [{ metadata: temp_json_medHistory.Past_medical_history }],

          patient_history_id: temp_json_medHistory.patient_history_id,
          history_as_on: temp_json_medHistory.history_as_on,
          status: temp_json_medHistory.status,
        });
      }

      if (
        temp_json_surgical_medHistory !== undefined &&
        temp_json_surgical_medHistory !== null &&
        temp_json_surgical_medHistory != ""
      ) {
        setjson_patient_surgical_history({
          ...json_patient_surgical_history,
          mode: temp_json_surgical_medHistory.entry_mode,

          Past_surgical_history:
            IUserInputMethod[
              temp_json_surgical_medHistory.entry_mode as "AUTOCOMPLETE"
            ] === IUserInputMethod.AUTOCOMPLETE
              ? JSON.parse(temp_json_surgical_medHistory.Past_surgical_history)
              : [{ metadata: temp_json_surgical_medHistory.Past_surgical_history }],

          patient_history_id: temp_json_surgical_medHistory.patient_history_id,
          history_as_on: temp_json_surgical_medHistory.history_as_on,
          status: temp_json_surgical_medHistory.status,
        });
      }
      /* Added By Sandeep On 14 Oct 2022 */
      if (
        temp_json_patient_precaution !== undefined &&
        temp_json_patient_precaution !== null &&
        temp_json_patient_precaution != ""
      ) {
        setJson_patient_precaution({
          ...json_patient_precaution,
          // mode: temp_json_patient_precaution.entry_mode,

          Precaution:
            IUserInputMethod[
              temp_json_patient_precaution.entry_mode as "AUTOCOMPLETE"
            ] === IUserInputMethod.AUTOCOMPLETE
              ? JSON.parse(temp_json_patient_precaution.Precaution)
              : [{ metadata: temp_json_patient_precaution.Precaution }],
          patient_prescribed_prescaution_id:
            temp_json_patient_precaution.patient_prescribed_prescaution_id,
          prescribed_date: temp_json_patient_precaution.prescribed_date,
          status: temp_json_patient_precaution.status,
        });
      }

      /* Added By Sandeep On 14 Oct 2022 */
      if (
        temp_json_patient_exercise !== undefined &&
        temp_json_patient_exercise !== null &&
        temp_json_patient_exercise != ""
      ) {
        setJson_patient_exercise({
          ...json_patient_exercise,
          // mode: temp_json_patient_exercise.entry_mode,

          prescribed_exercises:
            IUserInputMethod[
              temp_json_patient_exercise.entry_mode as "AUTOCOMPLETE"
            ] === IUserInputMethod.AUTOCOMPLETE
              ? JSON.parse(temp_json_patient_exercise.prescribed_exercises)
              : [
                {
                  metadata: temp_json_patient_exercise.prescribed_exercises,
                },
              ],
          patient_prescribed_exercise_id:
            temp_json_patient_exercise.patient_prescribed_exercise_id,
          prescribed_date: temp_json_patient_exercise.prescribed_date,
          status: temp_json_patient_exercise.status,
        });
      }

      /* Added By Sandeep On 14 Oct 2022 */
      if (
        temp_json_patient_diet !== undefined &&
        temp_json_patient_diet !== null &&
        temp_json_patient_diet != ""
      ) {
        setJson_patient_diet({
          ...json_patient_diet,
          // mode: temp_json_patient_diet.entry_mode,

          prescribed_diet:
            IUserInputMethod[
              temp_json_patient_diet.entry_mode as "AUTOCOMPLETE"
            ] === IUserInputMethod.AUTOCOMPLETE
              ? JSON.parse(temp_json_patient_diet.prescribed_diet)
              : [{ metadata: temp_json_patient_diet.prescribed_diet }],
          patient_prescribed_diet_id:
            temp_json_patient_diet.patient_prescribed_diet_id,
          prescribed_date: temp_json_patient_diet.prescribed_date,
          status: temp_json_patient_diet.status,
        });
      }

      if (
        temp_json_investigation !== undefined &&
        temp_json_investigation !== null &&
        temp_json_investigation != ""
      ) {
        setJson_patient_investigation({
          ...json_patient_investigation,
          mode: temp_json_investigation.entry_mode,
          prescribed_date: temp_json_investigation.prescribed_date,
          status: temp_json_investigation.status,
          patient_investigation_id:
            temp_json_investigation.patient_investigation_id,

          investigations:
            IUserInputMethod[
              temp_json_investigation.entry_mode as "AUTOCOMPLETE"
            ] === IUserInputMethod.AUTOCOMPLETE
              ? temp_json_investigation.investigations
              : temp_json_investigation.investigations,
        });
      }

      if (
        temp_json_Allergies !== undefined &&
        temp_json_Allergies !== null &&
        temp_json_Allergies != ""
      ) {
        setJson_patient_allergy({
          ...json_patient_allergy,
          mode: temp_json_Allergies.entry_mode,
          prescribed_date: temp_json_Allergies.allergy_as_on,
          status: temp_json_Allergies.status,
          patient_allergy_id: temp_json_Allergies.patient_allergy_id,

          Allergies:
            IUserInputMethod[
              temp_json_Allergies.entry_mode as "AUTOCOMPLETE"
            ] === IUserInputMethod.AUTOCOMPLETE
              ? JSON.parse(temp_json_Allergies.Allergies)
              : [{ metadata: temp_json_Allergies.Allergies }],
        });
      }

      if (
        temp_json_physical_exam !== undefined &&
        temp_json_physical_exam !== null &&
        temp_json_physical_exam != ""
      ) {
        setJson_patient_physical_examination({
          patient_physical_examination: temp_json_physical_exam,
        } as IPhysicalExamination);
      }
      if (temp_json_patient_investigation_result) {
        setJson_patient_investigation_result(
          temp_json_patient_investigation_result
        );
      }

      if (
        temp_json_medication_prescribed &&
        temp_json_medication_prescribed != ""
      ) {
        setMedicineRows(temp_json_medication_prescribed ?? []);
      }
      if (
        temp_json_prescription_details &&
        temp_json_prescription_details.Follow_Up_value &&
        temp_json_prescription_details.Follow_Up_value > 0
      ) {
        setValue(
          "followUpValue",
          temp_json_prescription_details.Follow_Up_value
        );
      } else {
        setValue("followUpValue", "7");
      }

      if (
        temp_json_prescription_details !== undefined &&
        temp_json_prescription_details !== null &&
        temp_json_prescription_details != ""
      ) {


        if (temp_json_prescription_details?.provisional_diagnosis) {
          setJson_provisional_diagnosis(
            temp_json_prescription_details?.provisional_diagnosis
          );
        }

        if (temp_json_prescription_details?.follow_notes) {
          setJson_follow_notes(
            temp_json_prescription_details?.follow_notes
          );
        }

        if (temp_json_prescription_details?.diagnosis) {
          setJson_json_patient_diagnosisNew(
            temp_json_prescription_details?.diagnosis
          );
        }

        setJson_chief_complaint_desc({
          complaint_details: [
            {
              metadata:
                temp_json_prescription_details?.Additional_info_field8_data,
            },
          ],
          mode: temp_json_prescription_details?.Additional_info_field8_mode,
        });

        setJson_prescription_details({
          ...json_prescription_details,
          Additional_info_field1_data:
            temp_json_prescription_details.Additional_info_field1_data,
          Additional_info_field1_mode:
            temp_json_prescription_details.Additional_info_field1_mode,
          Additional_info_field1_label:
            temp_json_prescription_details.Additional_info_field1_label,
          Additional_info_field2_data:
            temp_json_prescription_details.Additional_info_field2_data,
          Additional_info_field2_mode:
            temp_json_prescription_details.Additional_info_field2_mode,
          Additional_info_field2_label:
            temp_json_prescription_details.Additional_info_field2_label,

          Additional_info_field3_data:
            temp_json_prescription_details.Additional_info_field3_data,
          Additional_info_field3_mode:
            temp_json_prescription_details.Additional_info_field3_mode,

          Additional_info_field9_data:
            temp_json_prescription_details.Additional_info_field9_data,
          Additional_info_field9_mode:
            temp_json_prescription_details.Additional_info_field9_mode,

          Additional_info_field3_label:
            temp_json_prescription_details.Additional_info_field3_label,

          Additional_info_field4_data:
            temp_json_prescription_details.Additional_info_field4_data,
          Additional_info_field4_mode:
            temp_json_prescription_details.Additional_info_field4_mode,
          Additional_info_field4_label:
            temp_json_prescription_details.Additional_info_field4_label,

          Follow_Up_unit: temp_json_prescription_details.Follow_Up_unit,
          Follow_Up_date: temp_json_prescription_details.Follow_Up_date,
          Follow_Up_value:
            temp_json_prescription_details.Follow_Up_value ?? "7",
          prescription_detail_id:
            temp_json_prescription_details.prescription_detail_id,
          last_updated_date: temp_json_prescription_details.last_updated_date,

          // Added By Pradum on 12 Jun 2024

          Additional_info_field5_mode:
            temp_json_prescription_details.Additional_info_field5_mode,
          Additional_info_field5_data:
            temp_json_prescription_details.Additional_info_field5_data,

          Additional_info_field6_mode:
            temp_json_prescription_details.Additional_info_field6_mode,
          Additional_info_field6_data:
            temp_json_prescription_details.Additional_info_field6_data,

          prescription_date:
            temp_json_prescription_details?.prescription_date,

          prescription_file_name:
            temp_json_prescription_details?.prescription_file_name ?? "",

          Additional_info_field7_mode:
            temp_json_prescription_details.Additional_info_field7_mode,
          Additional_info_field7_data:
            temp_json_prescription_details.Additional_info_field7_mode ===
              "AUTOCOMPLETE"
              ? JSON.parse(
                temp_json_prescription_details.Additional_info_field7_data
              ).meta_data
              : temp_json_prescription_details.Additional_info_field7_data,
          treatment_by_employee_id:
            temp_json_prescription_details?.treatment_by_employee_id ?? 0,
          prescription_number:
            temp_json_prescription_details?.prescription_number,
          treatment_by_department_id: temp_json_prescription_details?.treatment_by_department_id,
        });

        setValue(
          "ddl_referral_department_id",
          temp_json_prescription_details?.referred_to_department_id ?? 0
        );
        setValue(
          "ddl_advice_department_id",
          temp_json_prescription_details?.treatment_by_department_id ?? 0
        );
        setValue(
          "ddl_referral_doctor_id",
          temp_json_prescription_details?.referred_to_doctor_id ?? 0
        );
        setValue(
          "txt_referral_notes",
          temp_json_prescription_details?.referral_notes ?? null
        );
      }
    } else {
      //setBookingDetails({});
    }

  }
  const {
    isLoading: isInvestigationLoading,
    error: investigationError,
    data: investigationList,
    isFetching: isInvestigationFetching,
    isError: isInvestigationError,
  } = useQuery({
    queryKey: ["GetItemsAgainstDepartmentEPEpre"],
    queryFn: async () => {
      const departmentCodes = "PATHOLOGY,X-Ray,CT Scan,USG,Echo,MRI,Mammography,MRCP,ERCP,ENDOCRINOLOGY,GASTRO & HEPATOBILIARY,GENITOURINARY,NEUROSCIENCE,OSTEOLOGY (BONE SCAN),PET SCAN,PULMONARY,RADIO ISOTOPE THERAPY,TUMOUR IMAGING,X-RAY (DENTAL)";
      return await GetItemsAgainstDepartmentEP("PATHOLOGY,X-RAY", 5, 1);
    },
  });

  const clear_reset = (isInit?: boolean) => {
    const complain = segmentColValues?.tba_eprescription_complain;

    if (!isInit) {
      setTimeout(() => {
        setValue("atc_doctor", null);
      }
        , 150)

    }

    if (investigationListRef.current) {
      investigationListRef.current?.clear();
    }

    const investigation = segmentColValues?.tba_eprescription_investigation;

    const advice = segmentColValues?.tab_advice;

    console.log("lib_eprescription_complain-", segmentColValues);

    setJson_chief_complaint({
      patient_complaint_id: 0,
      mode: complain?.columns?.lib_eprescription_complain
        ?.default_mode as "TRIBUTE",
      complaint_date: new Date(),
      status: 1,
    });

    setJson_chief_complaint_desc({
      patient_complaint_id: 0,
      mode: "TRIBUTE",
      complaint_date: new Date(),
      status: 1,
    });

    setJson_follow_notes("");

    setJson_patient_diagnosis({
      patient_diagnosis_id: 0,
      mode: complain?.columns?.lib_eprescription_drug_history
        ?.default_mode as "",
      diagnosis_date: new Date(),
      status: 1,
    });
    setJson_patient_medical_history({
      patient_history_id: 0,
      mode: complain?.columns?.lib_eprescription_previous_surgical_history
        ?.default_mode as "TRIBUTE",
      history_as_on: new Date(),
      status: 1,
    });

    setjson_patient_surgical_history({
      patient_history_id: 0,
      mode: complain?.columns?.lib_eprescription_past_medical_history
        ?.default_mode as "TRIBUTE",
      history_as_on: new Date(),
      status: 1,
    });


    setJson_patient_allergy({
      patient_allergy_id: 0,
      mode: complain?.columns?.lib_eprescription_allergy
        ?.default_mode as "TRIBUTE",
      allergy_as_on: new Date(),
      status: 1,
    });

    setJson_patient_investigation({
      patient_investigation_id: 0,
      mode: "TRIBUTE",
      prescribed_date: new Date(),
      status: 1,
    });
    //ADDED BY VISHAL ON 02 AUG 24
    setJson_patient_disease({
      disease_id: 0,
      mode: "TRIBUTE",
    });
    setJson_prescription_details({
      ...json_prescription_details,
      Additional_info_field1_data: [],
      Additional_info_field2_data: [],
      Additional_info_field3_data: [],
      Additional_info_field9_data: [],
      Additional_info_field4_data: [],
      Additional_info_field1_mode: complain?.columns
        ?.lib_eprescription_previous_investigation?.default_mode as "TRIBUTE",
      Additional_info_field2_mode: complain?.columns
        ?.lib_eprescription_past_issues?.default_mode as "TRIBUTE",
      Additional_info_field3_mode: complain?.columns
        ?.lib_eprescription_co_Morbidities?.default_mode as "TRIBUTE",
      Additional_info_field4_mode: "TRIBUTE",
      isFinal: 0,
      isVisited: 0,
      Additional_info_field1_label: "",
      Additional_info_field2_label: "",
      Additional_info_field3_label: "",
      Additional_info_field4_label: "",
      Finalized_by: 0,
      Follow_Up_unit: "Days",
      Follow_Up_value: "07",
      prescription_detail_id: 0,
      Follow_Up_date: "",
    });

    /* Added By Sandeep On 13 Oct 2022 */
    setJson_patient_precaution({
      patient_prescribed_prescaution_id: 0,
      mode: complain?.columns?.lib_eprescription_management_plan
        ?.default_mode as "",
      prescribed_date: new Date(),
      status: 1,
    });

    /* Added By Sandeep On 14 Oct 2022 */
    setJson_patient_exercise({
      patient_prescribed_exercise_id: 0,
      mode: complain?.columns?.lib_eprescription_drug_history
        ?.default_mode as "",
      prescribed_date: new Date(),
      status: 1,
    });

    /* Added By Sandeep On 14 Oct 2022 */
    setJson_patient_diet({
      patient_prescribed_diet_id: 0,
      mode: advice?.columns?.lib_eprescription_nutritional_advice
        ?.default_mode as "",
      prescribed_date: new Date(),
      status: 1,
    });

    setMedicineRows([]);
    setValue("dt_prescription_datetime", new Date());
    setJsonDocument([]);
  };

  function createData<IMedicineRow>(
    medicine:
      | {
        medicine_id?: number | null | undefined;
        item_id?: number | null | undefined;
        medicine_type_id?: number | null | undefined;
        medicine_name?: string | null | undefined;
        medicine_types?: null | null | undefined;
        primary_uom_id?: number | null | undefined;
        secondary_uom_id?: number | null | undefined;
      }
      | {},

    drug_route_id: number | string | null,
    drugRouteLabel: number | string | null,
    dose_qty: number | null | undefined,
    dose_qty_unit: number | null | undefined,
    doseUnitLabel: string | null | undefined,
    doseFrequencyLabel: number | string | null,
    dose_frequency_code: number | string | null,
    dose_duration: number | null,
    dose_duration_unit: number | null,
    doseDurationUnitLabel: string | null,
    doseSummary: string,
    remarks: string | null,
    lastUpdate: number | null,
    medicineItemUOMList: [],
    patient_medication_id?: number | null | string,
    dose_duration_unit_label?: string | null
  ) {
    return {
      medicine,
      drug_route_id,
      drugRouteLabel,
      dose_qty,
      dose_qty_unit,
      doseUnitLabel,
      dose_frequency_code,
      doseFrequencyLabel,
      dose_duration,
      dose_duration_unit,
      doseDurationUnitLabel,
      doseSummary,
      remarks,
      lastUpdate,
      medicineItemUOMList,
      patient_medication_id,
      dose_duration_unit_label,
    };
  }

  const onEPrescriptionInputBoxChange = React.useCallback(
    (data: IEprescriptionInputData) => {
      if (data.For === "json_fundus_examination") {
        setJson_fundus_examination({
          ...json_fundus_examination,
          fundus_examination: data.value,
          mode: data.mode,
        });
      }
      else if (data.For === "json_provisional_diagnosis") {
        if (data?.value && data?.value[0]) {
          setJson_provisional_diagnosis(data?.value[0].metadata ?? "");
        }
      }
      else if (data.For === "json_follow_notes") {
        if (data?.value && data?.value[0]) {
          setJson_follow_notes(data?.value[0].metadata ?? "");
        }
      }
      else if (data.For === "json_patient_diagnosis_new") {
        if (data?.value && data?.value[0]) {
          setJson_json_patient_diagnosisNew(data?.value[0].metadata ?? "");
        }
      }
      else if (data.For === "json_glass_power") {
        setJson_glass_power({
          ...json_glass_power,
          glass_power: data.value,
          mode: data.mode,
        });
      } else if (data.For === "json_chief_complaint") {
        setJson_chief_complaint({
          ...json_chief_complaint,
          complaint_details: data.value,
          mode: data.mode,
        });
      } else if (data.For === "json_chief_complaint_desc") {
        setJson_chief_complaint_desc({
          ...json_chief_complaint_desc,
          complaint_details: data.value,
          mode: data.mode,
        });
      } else if (data.For === "json_patient_diagnosis") {
        setJson_patient_diagnosis({
          ...json_patient_diagnosis,
          doctor_notes: data.value,
          mode: data.mode,
        });
      } else if (data.For === "json_patient_medical_history") {
        setJson_patient_medical_history({
          ...json_patient_medical_history,
          Past_medical_history: data.value,
          mode: data.mode,
        });

      } else if (data.For === "json_patient_surgical_history") {
        setjson_patient_surgical_history({
          ...json_patient_surgical_history,
          Past_surgical_history: data.value,
          mode: data.mode,
        });

      } else if (data.For === "json_patient_allergy") {
        setJson_patient_allergy({
          ...json_patient_allergy,
          Allergies: data.value,
          mode: data.mode,
        });
      } else if (data.For === "json_patient_investigation") {
        setJson_patient_investigation({
          ...json_patient_investigation,
          investigations: data.value,
          mode: data.mode,
        });
      } else if (data.For === "json_additional_1") {
        setJson_prescription_details((prev) => ({
          ...prev,
          Additional_info_field1_data: data.value as IMetaData[],
          Additional_info_field1_mode: data.mode,
        }));
      } else if (data.For === "json_additional_2") {
        setJson_prescription_details((prev) => ({
          ...prev,
          Additional_info_field2_data: data.value as IMetaData[],
          Additional_info_field2_mode: data.mode,
        }));
      } else if (data.For === "json_additional_3") {
        setJson_prescription_details((prev) => ({
          ...prev,
          Additional_info_field3_data: data.value as IMetaData[],
          Additional_info_field3_mode: data.mode,
        }));
      } else if (data.For === "json_gynaecological_history") {
        const vValue = data?.value;
        const dt = vValue && vValue[0] && vValue[0].metadata;

        setJson_prescription_details((prev) => ({
          ...prev,
          Additional_info_field9_data: (dt as unknown) as IMetaData[],
          Additional_info_field9_mode: "TRIBUTE",
        }));
      } else if (data.For === "json_additional_4") {
        console.log("json_additional_4-", data);

        setJson_prescription_details((prev) => ({
          ...prev,
          Additional_info_field4_data: data.value as IMetaData[],
          Additional_info_field4_mode: data.mode,
        }));
      } else if (data.For === "json_patient_precaution") {
        setJson_patient_precaution({
          ...json_patient_precaution,
          Precaution: data.value,
          mode: data.mode,
        });
      } else if (data.For === "json_patient_exercise") {
        setJson_patient_exercise({
          ...json_patient_exercise,
          prescribed_exercises: data.value,
          mode: data.mode,
        });
      } else if (data.For === "json_patient_diet") {
        setJson_patient_diet({
          ...json_patient_diet,
          prescribed_diet: data.value,
          mode: data.mode,
        });
      } else if (data.For === "json_patient_disease") {
        setJson_patient_disease({
          ...json_patient_disease,
          disease: (data.value as unknown) as IPatientDisease[],
          mode: data.mode,
        });
      }
      // handle the click event
    },
    [
      json_chief_complaint,
      json_patient_diagnosis,
      json_patient_medical_history,
      json_patient_allergy,
      json_patient_investigation,
      json_prescription_details,
      json_patient_exercise,
      json_patient_diet,
      json_patient_precaution,
      json_patient_disease,
      json_chief_complaint_desc,
      json_patient_surgical_history
    ]
  );
  const onEPrescriptionLabelChange = React.useCallback(
    (data: IEprescriptionInputData) => {
      if (data.For === "json_additional_1") {
        setJson_prescription_details((prev) => ({
          ...prev,

          Additional_info_field1_label: data.label,
        }));
      } else if (data.For === "json_additional_2") {
        setJson_prescription_details((prev) => ({
          ...prev,

          Additional_info_field2_label: data.label,
        }));
      }
    },
    [json_prescription_details]
  );

  const isPrescriptionDetailValid = (flag: "hasValue" | "Validate") => {
    if (flag === "Validate") {
      if (json_prescription_details.Follow_Up_unit !== "SOS") {
        if (
          ((json_prescription_details.Follow_Up_value as unknown) as number) < 1
        ) {
          toast.warn("Enter Follow up days.");
          return false;
        }
        return true;
      } else {
        return false;
      }
    }
  };

  const isPrescriptionBoxesValid = (flag: "hasValue" | "Validate") => {
    if (flag === "hasValue") {
      let hasV: boolean = false;
      if (json_chief_complaint.complaint_details != undefined) {
        let jsonLength =
          IUserInputMethod[json_chief_complaint.mode as "AUTOCOMPLETE"] ===
            IUserInputMethod.AUTOCOMPLETE
            ? json_chief_complaint.complaint_details.length ?? 0
            : json_chief_complaint.complaint_details.length;

        if (jsonLength > 0) {
          hasV = true;
        } else {
          hasV = false;
        }
      }

      return hasV;
    }
  };

  const validateEPrescrtionData = async (
    isFinal?: boolean,
    isVisited?: boolean
  ) => {

    const isValid = await validateRequiredFields();

    if (!isValid) {
      return false;
    }

    console.log('isValid--', isValid);

    const isSuccess = (await saveEprescriptionData(isFinal, isVisited)) ?? false;
    return isSuccess

  };

  const validateRequiredFields = async () => {

    const medicineRes = await medicineListRef.current?.getData();

    const chiefComplainValid =
      json_chief_complaint?.complaint_details &&
      json_chief_complaint?.complaint_details?.length > 0;

    const followUpValueValid =
      Number(json_prescription_details?.Follow_Up_value ?? 0) > 0;

    const followUpNotesValid =
      json_follow_notes && json_follow_notes.trim() !== "";

    console.log('isValid-', json_follow_notes);


    const medicationValid =
      medicineRes?.data && medicineRes?.data.length > 0;

    if (segmentColValues?.tba_eprescription_complain?.columns?.
      lib_eprescription_complain?.column_visibility === true && !chiefComplainValid) {
      toast.warn("Please enter or select Chief Complain.");
      return false;
    }

    if (ref !== "PRS" && !medicationValid) {
      toast.warn("Please add at least one medication.");
      return false;
    }

    if (!followUpNotesValid) {
      toast.warn("Please enter Follow Up Notes.");
      return false;
    }

    if (!followUpValueValid) {
      toast.warn("Please enter Follow Up value.");
      return false;
    }

    return true;
  };

  const handleOnAbhaLink = async () => {

    const bookingNumber = bookingDetails?.booking_number;

    if (!bookingNumber) {
      return;
    }

    const requestPrescription: IABDMPushDataEP = {
      ref_id: 0,
      ref_number: bookingNumber,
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

    const requestOPConsult: IABDMPushDataEP = {
      ref_id: 0,
      ref_number: bookingNumber,
      hi_type: "OPConsultation",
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
      setIsAbha(true)

      let res = await ABDMPushDataEP(requestPrescription);

      await ABDMPushDataEP(requestOPConsult);

      if (res && res[0]) {
        const data = res[0]
        toast[data.action as "success"](data?.title);
      } else {
        toast.error("Something went wrong. Please try again");
      }
      onhandlePopperClose(true);
    } catch (error) {
      toast.error("Somethig went wrong. Please try Again");
    } finally {
      setIsAbha(false);
    }

  };

  const onhandlePopperClose = (isClose: boolean) => {
    setIsPopperClose(isClose ?? false);
  }

  const saveEprescriptionData = async (
    isFinal?: boolean,
    isVisited?: boolean
  ) => {

    let IsSuccess = false;

    setIsSaving(true);

    try {
      debugger;
      let temp_json_prescription_details: IPrescriptionDetail = json_prescription_details;

      if (isVisited !== undefined) {
        temp_json_prescription_details = {
          ...json_prescription_details,
          isVisited: isVisited ? 1 : 0,
        };
        setJson_prescription_details(temp_json_prescription_details);
      }
      if (isFinal !== undefined) {
        temp_json_prescription_details = {
          ...json_prescription_details,
          isFinal: isFinal ? 1 : 0,
        };
        setJson_prescription_details(temp_json_prescription_details);
      }
      if (isFinal !== undefined) {
        temp_json_prescription_details = {
          ...json_prescription_details,
          isFinal: isFinal ? 1 : 0,
        };
        setJson_prescription_details(temp_json_prescription_details);
      }

      if (
        temp_json_prescription_details.Additional_info_field1_data !==
        undefined &&
        temp_json_prescription_details.Additional_info_field1_data !== null
      ) {
        if (
          temp_json_prescription_details.Additional_info_field1_data[0] !==
          undefined &&
          temp_json_prescription_details.Additional_info_field1_data[0][
          "metadata"
          ] !== undefined
        ) {
        } else {
          let vOjc = [
            {
              metadata:
                temp_json_prescription_details.Additional_info_field1_data ??
                "",
            },
          ];

          temp_json_prescription_details.Additional_info_field1_data = (vOjc as unknown) as IMetaData[];
          setJson_prescription_details(temp_json_prescription_details);
        }
      }

      if (
        temp_json_prescription_details.Additional_info_field2_data !==
        undefined &&
        temp_json_prescription_details.Additional_info_field2_data !== null
      ) {
        if (
          temp_json_prescription_details.Additional_info_field2_data[0] !==
          undefined &&
          temp_json_prescription_details.Additional_info_field2_data[0][
          "metadata"
          ] !== undefined
        ) {
        } else {
          let vOjc = [
            {
              metadata:
                temp_json_prescription_details.Additional_info_field2_data ??
                "",
            },
          ];

          temp_json_prescription_details.Additional_info_field2_data = (vOjc as unknown) as IMetaData[];
          setJson_prescription_details(temp_json_prescription_details);
        }
      }

      if (
        temp_json_prescription_details.Additional_info_field3_data !==
        undefined &&
        temp_json_prescription_details.Additional_info_field3_data !== null
      ) {
        if (
          temp_json_prescription_details.Additional_info_field3_data[0] !==
          undefined &&
          temp_json_prescription_details.Additional_info_field3_data[0][
          "metadata"
          ] !== undefined
        ) {
        } else {
          let vOjc = [
            {
              metadata:
                temp_json_prescription_details.Additional_info_field3_data ??
                [],
            },
          ];

          temp_json_prescription_details.Additional_info_field3_data = (vOjc as unknown) as IMetaData[];
          setJson_prescription_details(temp_json_prescription_details);
        }
      }

      if (
        temp_json_prescription_details.Additional_info_field4_data !==
        undefined &&
        temp_json_prescription_details.Additional_info_field4_data !== null
      ) {
        if (
          temp_json_prescription_details.Additional_info_field4_data[0] !==
          undefined &&
          temp_json_prescription_details.Additional_info_field4_data[0][
          "metadata"
          ] !== undefined
        ) {
        } else {
          let vOjc = [
            {
              metadata:
                temp_json_prescription_details.Additional_info_field4_data ??
                "",
            },
          ];

          temp_json_prescription_details.Additional_info_field4_data = (vOjc as unknown) as IMetaData[];
          setJson_prescription_details(temp_json_prescription_details);
        }
      }

      debugger;

      let medicineRes = await medicineListRef.current?.getData();

      if (medicineRes && medicineRes?.is_validated !== true) {
        IsSuccess = false;
        return false;
      }

      const vMedicineList: IMedicineData[] = medicineRes?.data as IMedicineData[];

      let diseaseRes = await diseasePreListRef.current?.getData();

      let json_patient_medication_adverse_effects =
        diseaseRes?.medicine_precaution?.data;
      let json_disease_health_measures =
        diseaseRes?.diseases_precaution?.data;

      let data_json_physical_exam = phyExamRef?.current?.HeaderValidationCaller(
        "s"
      );

      if (
        data_json_physical_exam?.bp &&
        data_json_physical_exam?.bp?.trim() !== "" &&
        data_json_physical_exam?.bp?.includes("/")
      ) {
        data_json_physical_exam = {
          ...data_json_physical_exam,

          bp_systolic: data_json_physical_exam?.bp?.split("/")[0],
          bp_diastolic: data_json_physical_exam?.bp?.split("/")[1],
        };
      } else {
        data_json_physical_exam = {
          ...data_json_physical_exam,

          bp_systolic: "",
          bp_diastolic: "",
        };
      }

      let temp_json_physical_exam = {
        patient_physical_examination: [data_json_physical_exam],
      };

      const unAidedVisualAcuity = await unAidedVisualAcuityRef.current?.getData();
      const unAidedOldGlass = await unAidedOldGlassRef?.current?.getData();
      const unAidedPinWithHole = await unAidedPinWithHoleRef.current?.getData();
      const aidedVisualAcuity = await aidedVisualAcuityRef.current?.getData();
      const oralExamnation = await oralExamnationRef.current?.getData();

      const ocularDetails: IUnaidedFieldData[] = [
        ...((unAidedVisualAcuity?.data as IUnaidedFieldData[]) ?? []),
        ...((unAidedOldGlass?.data as IUnaidedFieldData[]) ?? []),
        ...((unAidedPinWithHole?.data as IUnaidedFieldData[]) ?? []),
        ...(((aidedVisualAcuity as unknown) as IUnaidedFieldData[]) ?? []),
      ];

      const ocularDetailsFilted = ocularDetails.filter(
        (x: IUnaidedFieldData) =>
          x.patient_prescribed_ocular_id > 0
            ? true
            : x.ocular_examination && x.ocular_examination !== ""
      );

      const oralExamnationFilted = oralExamnation?.data?.filter(
        (x: IOralExamnationField) =>
          Number(x.patient_prescribed_oral_id ?? 0) > 0
            ? true
            : x.oral_examination && x.oral_examination !== ""
      );

      let vIvestigationList = investigationListRef.current?.getInvestigationData();

      const filterFundusData: IMetaData[] = json_fundus_examination.fundus_examination?.filter(
        (x: IMetaData) => x.metadata !== ""
      ) as IMetaData[];

      const fundusData =
        json_fundus_examination?.mode === "AUTOCOMPLETE"
          ? filterFundusData.length > 0
            ? filterFundusData
              ?.map((item: IMetaData) => item.metadata_id)
              .join(",")
            : null
          : (json_fundus_examination?.fundus_examination?.length ?? 0) > 0
            ? json_fundus_examination?.fundus_examination &&
            json_fundus_examination?.fundus_examination[0].metadata
            : null;

      const vitalData = await vitalRef.current?.getData();

      if (vitalRef.current && vitalData?.isValidated !== true) {
        IsSuccess = false;
        return false;
      }

      const vValue = getValues();

      let servicePrescribedRes = await servicePrescribedRef.current?.getData();
      let uploadDocumentIds = await documetRef.current?.getData();

      if (
        servicePrescribedRes &&
        servicePrescribedRes?.is_validated !== true
      ) {
        IsSuccess = false;
        return false;
      }

      const servicePrescribedList = servicePrescribedRes?.data as IProcedureServiceData[];

      console.log("servicePrescribedList-", servicePrescribedList);

      const gynoData = await getGyaneData();

      if (gynoData?.is_valid === false) {
        IsSuccess = false;
        return false;
      }

      let result: IDataResponseGeneric<IEprescriptionSaveUpdate> = (await SaveUpdateEPrescriptionEP<
        IEprescriptionSaveUpdate
      >(
        Number(booking_id),
        JSON.stringify(vitalData?.results),
        JSON.stringify([json_chief_complaint]),
        JSON.stringify([json_patient_diagnosis]),
        JSON.stringify([json_patient_medical_history]),
        JSON.stringify([json_patient_allergy]),
        JSON.stringify([json_patient_investigation]),
        JSON.stringify(json_disease_health_measures),
        JSON.stringify(json_patient_medication_adverse_effects),
        JSON.stringify(vMedicineList ? vMedicineList : []),
        JSON.stringify([
          {
            ...temp_json_prescription_details,
            isVisited:
              temp_json_prescription_details.isVisited == false
                ? 0
                : temp_json_prescription_details.isVisited,

            Additional_info_field5_mode: "TRIBUTE",
            Additional_info_field5_data: oralExamnation?.dental_history,

            Additional_info_field6_mode: "TRIBUTE",
            Additional_info_field6_data: json_glass_power?.glass_power
              ? json_glass_power?.glass_power.length > 0
                ? json_glass_power?.glass_power[0]!.metadata
                : null
              : null,

            Additional_info_field7_mode:
              json_fundus_examination?.mode === 0
                ? "TRIBUTE"
                : json_fundus_examination?.mode,
            Additional_info_field7_data: fundusData ?? null,
            vital_department_doctors_id:
              vitalData?.vital_department_doctors_id,
            vital_setup_master_id: vitalData?.vital_setup_master_id,
            vital_header_id: vitalData?.vital_header_id ?? 0,
            patient_id:
              bookingStatus?.patient_id && bookingStatus?.patient_id > 0
                ? bookingStatus?.patient_id
                : patientDetails?.patient_id,
            Additional_info_field8_mode: json_chief_complaint_desc.mode,
            Additional_info_field8_data: json_chief_complaint_desc?.complaint_details
              ? json_chief_complaint_desc?.complaint_details[0].metadata
              : "",
            referral_department_id:
              vValue?.ddl_referral_department_id ?? null,
            referral_doctor_id: vValue?.ddl_referral_doctor_id ?? null,
            referral_notes: vValue?.txt_referral_notes ?? null,
            upload_document_ids: uploadDocumentIds ?? null,
            doctor_id: vValue?.atc_doctor,
            referred_by_department_id: department_id,
            provisional_diagnosis: json_provisional_diagnosis as "",
            follow_notes: json_follow_notes as "",
            diagnosis: json_patient_diagnosis_new as "",
            dt_prescription_datetime: toSqlDateTime(vValue?.dt_prescription_datetime),
            treatment_by_department_id: vValue?.ddl_advice_department_id
          },
        ]),
        JSON.stringify([json_patient_precaution]),
        JSON.stringify([json_patient_exercise]),
        JSON.stringify([json_patient_diet]),
        JSON.stringify(vIvestigationList ? vIvestigationList : []),
        JSON.stringify([temp_json_physical_exam]),
        JSON.stringify(ocularDetailsFilted),
        JSON.stringify(oralExamnationFilted),
        JSON.stringify(oralExamnation?.oral_habit),
        JSON.stringify(json_patient_disease?.disease),
        prescription_detail_id,
        0,
        patient_encounter_id,
        JSON.stringify(servicePrescribedList ?? []),
        gynoData.json_gynecologist_history ?? "",
        gynoData.json_obstetric_history ?? "",
        gynoData.json_art_history ?? "",
        JSON.stringify([json_patient_surgical_history]),
      )) as IDataResponseGeneric<IEprescriptionSaveUpdate>;

      const vData = result?.body;
      const vPrescriptionDetailId = vData?.v_prescription_detail_id;
      if (result?.body?.action === "success") {
        setIsEditable(false);
        setAction("EDIT");
        const prescriptionDetailsId = vPrescriptionDetailId
          ? Number(vPrescriptionDetailId)
          : prescription_detail_id ?? 0;
        replaceQryString({ prescriptionDetailsId: prescriptionDetailsId });
        clearAll();
        IsSuccess = true;
      }
      toast[result?.body?.action as "success"](result?.body?.error);
    } catch (error) {
      console.log("vMedicineList-error", error);
      toast.error("Something went wrong.");
    } finally {
      setIsSaving(false);
    }

    return IsSuccess;
  };

  const clearAll = async () => {
    await unAidedVisualAcuityRef.current?.clearAll();
    await unAidedOldGlassRef.current?.clearAll();
    await unAidedPinWithHoleRef.current?.clearAll();
    await aidedVisualAcuityRef.current?.clearAll();
    await oralExamnationRef.current?.clearAll();
    await medicineListRef.current?.reset();

    bookingStatusRefetch();
    getPrescriptionDetail();
  };

  React.useEffect(() => {
    setIsEditable(Number(json_prescription_details?.prescription_detail_id ?? 0) < 1)
  }, [json_prescription_details?.prescription_detail_id])

  console.log("json_prescription_details-", json_prescription_details);

  const handleOnPatientHistoryClick = React.useCallback(
    (patientHistory: { booking_id: number; doctor_id: number }) => {
      toggleDrawer(false);
      bookingDetails({ info_msg: "", isLoading: true });
      router.push(
        `/EMR/Eprescription/${patientHistory.booking_id}/${patientHistory.doctor_id}`
      );
    },
    [bookingStatus?.patient_id]
  );

  const toggleDrawer = (open: boolean) => (
    event: React.KeyboardEvent | React.MouseEvent
  ) => {
    if (
      event.type === "keydown" &&
      ((event as React.KeyboardEvent).key === "Tab" ||
        (event as React.KeyboardEvent).key === "Shift")
    ) {
      return;
    }
    setPatientDrawerProperty({ isVisible: open });
  };

  const onHandleINavigatorClick = React.useCallback((data: IMrdList) => {
    if (data) {
      replaceQryString({ prescriptionDetailsId: data?.prescription_detail_id });
    } else {
      replaceQryString({ prescriptionDetailsId: 0 });
    }
  }, []);

  const replaceQryString = ({
    prescriptionDetailsId,
  }: {
    prescriptionDetailsId: number;
  }) => {
    replaceQueryValue("prescription_detail_id", prescriptionDetailsId);
  };
  const searchParams = useSearchParams();
  const pathname = usePathname();

  const replaceQueryValue = (key: string, value: any) => {
    const params = new URLSearchParams(searchParams);
    params.set(key, value);
    router.replace(`${pathname}?${params.toString()}`);
  };

  const handleGetpatientDetail = React.useCallback(
    (pData: any) => {
      setPatientDetails(pData);
      if (ref === "PRS") {


        if ((Number(pData?.patient_encounter_id ?? 0)) > 0) {

          if (ref === "PRS") {
            updateQueryParams({
              doctor_id: pData?.doctor_id,
              patient_encounter_id: pData?.patient_encounter_id,
            });
            setValue("txt_admission_number", pData?.admission_number ?? "");
          }
          console.log('handleGetpatientDetail--', pData);

        } else {
          toast.error("Patient not found against the admission number.", { toastId: "patient_not_found" });
          setfilterProps((prev) => ({ ...prev, isLoading: false }))
        }
      }
    },
    [ref]
  );
  const updateQueryParams = (paramsObject = {}) => {
    const params = new URLSearchParams(window.location.search);

    Object.entries(paramsObject).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== "") {
        params.set(key, value as string);
      }
    });

    const newUrl = `${window.location.pathname}?${params.toString()}`;
    window.history.replaceState({}, "", newUrl);
  };

  const followUpExpectedDate = React.useCallback(() => {
    let expDate = "";

    if (
      json_prescription_details?.Follow_Up_date &&
      json_prescription_details?.Follow_Up_date !== ""
    ) {
      try {
        expDate = format(
          json_prescription_details?.Follow_Up_date as Date,
          "do MMM yyyy"
        );
      } catch (error) {
        expDate = "";
      }
    }
    return expDate;
  }, [json_prescription_details?.Follow_Up_date]);

  const checkIsFinal = React.useMemo(() => !isEditable || bookingStatus?.isFinal === true || !!is_final_global, [
    bookingStatus?.isFinal,
    is_final_global,
    isEditable
  ]);
  const doctorWatch = watch("atc_doctor");
  const prescriptionDatetimeWatch = watch("dt_prescription_datetime");

  React.useEffect(() => {
    const prescDate = json_prescription_details?.prescription_date;
    const prescriptionDate = prescDate && prescDate !== "" ? new Date(prescDate) : new Date();

    console.log('json_prescription_details?.prescription_date-', prescriptionDate);
    setValue("dt_prescription_datetime", prescriptionDate);
  }, [json_prescription_details?.prescription_date])

  const onHandleSouseData = React.useCallback(
    (data: IGetSpouseDetailsAgainstRegEP) => {
      setSpouseData(data);
    },
    []
  );

  const getGyaneData = React.useCallback(async () => {
    try {
      const faqData = (await faqHisRef.current?.getData()) ?? {};
      const gynoHisData = await gynoHisRef.current?.getData();
      const planHisData = (await planHisRef.current?.getData()) ?? {};

      const rawObj = {
        ...faqData,
        ...planHisData,
        ...(gynoHisData?.json_gynecologist_history ?? {}),
        spouse_patient_id: spouseData?.patient_id ?? null,
        treatment_type: traementTypeWatch,
      };

      const obj = emptyStringsToNull(rawObj);

      const obsHisRes = gynoHisData?.json_obstetric_history;

      return {
        json_gynecologist_history: JSON.stringify(obj),
        json_obstetric_history: JSON.stringify(obsHisRes?.data ?? []),
        json_art_history: JSON.stringify(gynoHisData?.json_art_history ?? []),
        is_valid: obsHisRes?.is_valid ?? true,
      };
    } catch (error) {
      return {
        json_gynecologist_history: null,
        json_obstetric_history: null,
        json_art_history: null,
        is_valid: true,
      };
    }
  }, [faqHisRef, gynoHisRef, planHisRef, spouseData, traementTypeWatch]);

  const useColumnFilterOptions = (
    columns: IPlaneDevColumnDetails | undefined,
    key: keyof IPlaneDevColumnDetails
  ): IUnit[] | undefined => {
    return React.useMemo(() => {
      const fValue = columns?.[key]?.column_filter_values;
      try {
        return fValue && fValue !== "" ? (JSON.parse(fValue) as IUnit[]) : [];
      } catch (e) {
        console.warn(`Invalid JSON in column_filter_values for key: ${key}`, e);
        return [];
      }
    }, [columns, key]);
  };

  const planDevColumn = React.useMemo(() => {
    return segmentColValues?.tab_plan_and_dev?.columns;
  }, [segmentColValues?.tab_plan_and_dev]);

  const tabCommon = React.useMemo(() => {
    return segmentColValues?.tab_common?.columns;
  }, [segmentColValues?.tab_common]);

  const getTreatmentType = useColumnFilterOptions(
    planDevColumn,
    "treatment_type"
  );

  React.useEffect(() => {
    if (gynoHisData && gynoHisData?.treatment_type !== "") {
      setValue("treatment_type", gynoHisData?.treatment_type);
    } else {
      setValue(
        "treatment_type",
        planDevColumn?.treatment_type?.column_default_value ?? ""
      );
    }
  }, [gynoHisData, planDevColumn]);

  const onHandleNewCick = React.useCallback(() => {
    clear_reset();
    replaceQryString({ prescriptionDetailsId: 0 });
  }, [])



  const onHandleEditClick = React.useCallback((isEditable: boolean) => {

    if (isEditable) {
      const key = { id: crypto.randomUUID() };

      const formSnapshot = getValues();
      const backup = {
        rf_value: formSnapshot,
        prescription_details: prescriptionDetailRaw
      }
      prescriptionBackupMap.set(key, backup);
      setEditBackupKey(key);
      setIsEditable(true);

      console.log('backUpData-set-', backup);

    } else {
      const backUpData = prescriptionBackupMap.get(editBackupKey as object);
      clear_reset();
      reset(backUpData?.formSnapshot);
      const presDetails = backUpData?.prescription_details;
      if (presDetails) {
        setPrescriptionDetails(presDetails);
      } else {
        toast.error("An error occurred while cancelling the edit. Please try again.");
      }

      setIsEditable(false);

    }
  }, [prescriptionBackupMap, prescriptionDetailRaw, reset, editBackupKey])

  const [filterProps, setfilterProps] = React.useState({
    admission_number: '',
    isLoading: false
  })

  const onHandleClickAdmSearch = React.useCallback(async () => {

    await handleSubmit(
      async (param: IinitValues) => {
        setfilterProps((prev) => ({ ...prev, admission_number: param?.txt_admission_number }));
        updateQueryParams({
          prescription_detail_id: 0,
        });
      },
      (param: FieldErrors<IinitValues>) => {
        const fieldError = (Object.keys(
          param
        )[0] as unknown) as IinitValues;
        const eProperty = (fieldError as unknown) as keyof FieldErrors<
          IinitValues
        >;
        toast.error(param[eProperty]?.message);
      }
    )();

  }, [])

  console.log('filterProps--', filterProps);


  const onHandleLoading = React.useCallback(({ isLoading }: { isLoading: boolean }) => {
    setfilterProps((prev) => ({ ...prev, isLoading: isLoading }));
  }, [])

  const isTreatMentTypeVisible = React.useMemo(() => {
    return (planDevColumn?.treatment_type?.column_visibility ?? false);
  }, [planDevColumn?.treatment_type?.column_visibility])

  const getProfileValue = React.useMemo(() => {
    const isShowAbhaLinkButon = profileMap?.["ABDM_DATA_LINK"];
    const hideBlank = profileMap?.["EMR_HIDE_BLANK_SECTION_ON_EPRESCRIPTION"];
    return {
      isShowAbhaLinkButon: isShowAbhaLinkButon?.toLowerCase() === "yes",
      hideBlank: hideBlank?.toLowerCase() === "yes",
    }

  }, [profileMap])


  const checkIsVisible = (
    value: any,
  ): boolean => {
    const hasPrescriptionId =
      Number(json_prescription_details?.prescription_detail_id ?? 0);
    return isDataExists(value, hasPrescriptionId, getProfileValue.hideBlank);

    // return true;
  };

  const getTotalCheckIsVisible = (
    values: any[],
    prescription_detail_id: number,
    hideBlank: boolean
  ) => {
    return values.some((item) =>
      isDataExists(item, prescription_detail_id, hideBlank)
    );
  };



  const allValuesToCheck = [
    json_prescription_details.Additional_info_field7_data,
    json_patient_exercise?.prescribed_exercises,
    json_chief_complaint?.complaint_details,
    json_chief_complaint_desc?.complaint_details,
    json_patient_medical_history?.Past_medical_history,
    json_prescription_details?.Additional_info_field1_data,
    json_prescription_details?.Additional_info_field2_data,
    json_patient_allergy?.Allergies,
    json_patient_disease?.disease,
    json_prescription_details?.Additional_info_field3_data,
    json_prescription_details?.Additional_info_field9_data,
    json_patient_precaution?.Precaution,
    json_patient_diagnosis?.doctor_notes,
    json_patient_surgical_history?.Past_surgical_history
  ];

  const showSection = getTotalCheckIsVisible(
    allValuesToCheck,
    json_prescription_details?.prescription_detail_id ?? 0,
    profileMap["EMR_HIDE_BLANK_SECTION_ON_EPRESCRIPTION"] === "Yes"
  );


  const isPrecautionsDataExits = () => {
    return (checkIsVisible(json_disease_health_measures) || checkIsVisible(json_medi_health_measures))
  }


  if (isFormLoading === true && isFormError === false) {
    return (
      <Loader1
        msg={isFormLoading === true ? "Loading..." : "Checking.."}
      ></Loader1>
    );
  }

  return (
    <FormProvider {...formMethods}>
      <Box>
        {bookingStatus?.action == "error" && (
          <LayoutSet1 title={null} subtitle="Error">
            <Alert color="danger">
              <Stack
                direction={"row"}
                display={"flex"}
                justifyContent={"center"}
              >
                <Box>
                  <Box>
                    {" "}
                    <strong>Error</strong>
                  </Box>
                  <Box>{bookingStatus?.error}</Box>
                </Box>
              </Stack>
            </Alert>
          </LayoutSet1>
        )}

        <React.Fragment>
          {((bookingStatus && bookingStatus?.action === "success") ||
            (flag === "IPD" || ref === "PRS")) && (
              <Stack sx={{ flexDirection: "row", gap: "12px", display: "flex" }}>
                <Stack sx={{ flexDirection: "column", gap: "12px", flexGrow: 1 }}>
                  {gFlag !== "HISTORY_ALL" && (
                    <ActionContainer
                      renderFilters={undefined}
                      renderMain={undefined}
                    >
                      <Grid container spacing={1}>

                        {!(flag && flag !== "") && (
                          <React.Fragment>
                            <Grid xs={12} sm={2.3} md={1.5} lg={1}>
                              <ToggleButtonGroupRF
                                name="tgl_btn_bill_type"
                                label={"Bill Type"}
                                isRequired
                                variant={"soft"}
                                color="primary"
                                togglesx={{
                                  display: "flex",
                                  flex: "1 1 auto",
                                  "& .MuiButton-root": {
                                    flexGrow: 1,
                                  },
                                }}
                                size="sm"
                              >
                                <Button value="IPD" size="sm">
                                  IPD
                                </Button>
                                {/* <Button value="OPD" size="sm">
                              OPD
                            </Button> */}
                              </ToggleButtonGroupRF>
                            </Grid>

                            <Grid xs={12} sm={6} md={3} lg={1.7}>
                              <InputRF
                                name="txt_admission_number"
                                label={"Admission No."}
                                isRequired
                                rules={{ ...vsTextFielderequired("Admission No.") }}
                                autoComplete="off"
                              ></InputRF>
                            </Grid>

                            <Grid xs={12} sm={6} md={1} lg={isTreatMentTypeVisible ? 1 : 1.5} sx={{ display: 'flex' }}>
                              <Tooltip title="Search" >
                                <IconButton
                                  title="Search"
                                  size="sm"
                                  color="primary"
                                  variant="solid"
                                  sx={{
                                    alignSelf: "flex-end",
                                    minHeight: "23px",
                                    height: "23px",
                                    marginBottom: "1px",
                                    padding: '0px 7px',
                                    minWidth: '33px'
                                  }}

                                  loading={filterProps?.isLoading ?? false}
                                  onClick={onHandleClickAdmSearch}
                                ><SearchIcon sx={{ fontSize: '18px' }}></SearchIcon>
                                </IconButton>
                              </Tooltip>
                            </Grid>

                          </React.Fragment>
                        )}



                        {tabCommon?.dt_prescription_date_time?.column_visibility && (
                          <Grid sm={12} xs={12} md={2.5} lg={2}>
                            <DateTimePickerRF label={tabCommon?.dt_prescription_date_time?.column_display_name_1}
                              name="dt_prescription_datetime"
                              format={GlobalDateTimeFormat()}
                              maxDate={new Date()}
                              ampm={false}
                              disabled={!isEditable}
                            ></DateTimePickerRF>
                          </Grid>
                        )}

                        <Grid sm={12} xs={12}
                          md={isTreatMentTypeVisible ? ref === "PRS" ? 4 : 2.5 : ref === "PRS" ? 4 : 3.5}
                          lg={isTreatMentTypeVisible ? ref === "PRS" ? 2.5 : 2.3 : 2}>
                          <SelectRF name="ddl_advice_department_id"
                            label={tabCommon?.ddl_advice_department_id?.column_display_name_1 ?? `Advice By Department`}
                            disabled={checkIsFinal || !isEditable}

                          >
                            <Option value={0}>-Select-</Option>
                            {adviceDepartmentList?.data &&
                              adviceDepartmentList?.data?.map((dep: IDepartment) => (
                                <Option
                                  key={dep.department_id}
                                  value={dep.department_id}
                                >
                                  {dep.department_name}
                                </Option>
                              ))}
                          </SelectRF>
                        </Grid>


                        <Grid sm={12} xs={12}
                          md={ref === "PRS" ? isTreatMentTypeVisible ? 3 : 4.5 : isTreatMentTypeVisible ? 3.5 : 6}
                          lg={ref === "PRS" ? 3.8 : isTreatMentTypeVisible ? 3.5 : 2.8}>
                          <AutoCompleteRF<IDoctor>
                            name="atc_doctor"
                            disabled={checkIsFinal || !isEditable}
                            sx={{
                              paddingLeft:
                                doctorWatch?.department_name &&
                                  doctorWatch?.department_name !== ""
                                  ? "3px"
                                  : undefined,
                            }}
                            label={tabCommon?.ddl_advice_by?.column_display_name_1 ?? "Advice By"}
                            placeholder={"--Select-- "}
                            optionList={
                              doctorLists?.sort(
                                (a: IDoctor, b: IDoctor) =>
                                  -b?.department_name?.localeCompare(
                                    a?.department_name
                                  )
                              ) ?? []
                            }
                            getOptionLabel={(option: IDoctor) =>
                              `${option.full_name}`
                            }
                            isOptionEqualToValue={(
                              option: IDoctor,
                              value: IDoctor
                            ) =>
                              option.full_name === value.full_name &&
                              option?.department_id === value?.department_id
                            }
                            groupBy={(option: IDoctor) => option.department_code}
                            slotProps={{
                              listbox: {
                                sx: {
                                  padding: 0,
                                },
                              },
                            }}
                            renderGroup={(
                              params: AutocompleteRenderGroupParams
                            ) => (
                              <li key={params.key}>
                                <Typography
                                  level="title-sm"
                                  variant="soft"
                                  sx={{
                                    position: "sticky",
                                    top: "-1px",
                                    padding: "4px 10px",
                                    color: "var(--Main-Header-Background)",
                                    fontWeight: "bold",
                                    fontSize: "13px",
                                    textTransform: "capitalize",
                                    zIndex: 1,
                                  }}
                                >
                                  {params?.group?.toLowerCase()}
                                </Typography>

                                <GroupItems>{params?.children}</GroupItems>
                              </li>
                            )}
                            renderOption={(propss: any, option: IDoctor) => (
                              <AutocompleteOption
                                {...propss}
                                key={
                                  option.doctor_id +
                                  option?.department_id +
                                  (option?.employee_id ?? 1)
                                }
                              >
                                {option.full_name}
                              </AutocompleteOption>
                            )}
                            defaultValue={null}
                          ></AutoCompleteRF>
                        </Grid>

                        {isTreatMentTypeVisible && (
                          <Grid xs={12} md={ref === "PRS" ? 3.3 : 3.5} lg={4.2}>
                            <ToggleButtonGroupRF
                              name="treatment_type"
                              label={
                                planDevColumn?.treatment_type
                                  ?.column_display_name_1
                              }
                              variant={"soft"}
                              color="primary"
                              disabled={checkIsFinal || !isEditable}
                            >
                              {getTreatmentType?.map((x: IUnit) => (
                                <Button key={x?.value} value={x?.value}>
                                  {x?.label}
                                </Button>
                              ))}
                            </ToggleButtonGroupRF>
                          </Grid>
                        )}

                        <Grid
                          sm={12}
                          xs={12}
                          md={
                            isTreatMentTypeVisible !==
                              true
                              ? ref === "PRS" ? 7.5 : 12
                              : ref === "PRS" ? 5.7 : 12
                          }
                          lg={
                            isTreatMentTypeVisible !==
                              true
                              ? ref === "PRS" ? 12 : !(flag && flag !== "") ? 5.2 : 7.2
                              : ref === "PRS" ? 7.8 : isTreatMentTypeVisible ? 2 : 12
                          }
                          sx={{
                            display: "flex",
                            '& .MuiSheet-root': {
                              alignSelf: 'end'
                            }
                          }}
                        >

                          {(Number(patient_encounter_id ?? 0) > 0 || Number(booking_id ?? 0) > 0) && (
                            <CustomButtonSet
                              isSaving={isSaving}
                              isPrinting={isPrinting}
                              isFinal={checkIsFinal}
                              isPrintButtonVisible={
                                json_prescription_details.prescription_detail_id !=
                                undefined &&
                                json_prescription_details?.prescription_detail_id >
                                0
                              }
                              validateEPrescrtionData={validateEPrescrtionData}
                              bookingId={bookingDetails?.booking_id ?? 0}
                              patient_encounter_id={
                                patient_encounter_id ?? 0
                              }
                              prescription_detail_id={prescription_detail_id ?? 0}
                              report_code={prescriptionSetupList?.report_code}
                              prescription_code={
                                prescriptionSetupList?.prescription_code
                              }
                              flag={(flag && flag !== "" ? flag : billTypeTypeWatch) ?? "OPD"}
                              fileName={
                                json_prescription_details?.prescription_file_name ??
                                ""
                              }
                              isNewVisible={flag === "IPD" || ref === "PRS"}
                              onHandleNewCick={onHandleNewCick}
                              onHandleEditClick={onHandleEditClick}
                              prescriptionDetailsId={json_prescription_details?.prescription_detail_id ?? 0}
                              isFinalize={bookingStatus?.isFinal === true}
                              permission={getPermission}
                              refType={ref}
                              isAbha={isAbha}
                              handleOnAbhaLink={handleOnAbhaLink}
                              isPopperClose={isPopperClose}
                              onhandlePopperClose={onhandlePopperClose}
                              isShowAbhaLinkButon={getProfileValue.isShowAbhaLinkButon}
                              action={action}
                            >
                            </CustomButtonSet>
                          )}



                        </Grid>
                      </Grid>
                    </ActionContainer>
                  )}

                  <Grid container sx={containerSpacing1CSS}>
                    {flag === "OPD" && (
                      <Grid xs={12}>
                        {/* <PatientBookingDetailsBox
                          isLoading={isBookingDetailsLoading}
                          bookingDetails={bookingDetails}
                          department_id={department_id}
                          isShowReferralDetails={true}
                          prescription_number={
                            json_prescription_details?.prescription_number
                          }
                          prescription_date={
                            json_prescription_details?.prescription_date
                          }
                          onHandleSouseData={onHandleSouseData}
                          default_uhid={gynoHisData?.uhid_no}
                          isFinal={checkIsFinal ?? false}
                          isIVFWatch={traementTypeWatch === "IVF"}
                        ></PatientBookingDetailsBox> */}
                        <LayoutSet2
                          sx={{ height: "unset", margin: "unset" }}
                          title={
                            Number(patientDetails?.patient_id) > 0
                              ? patientDetails?.patient_name
                              : "Patient Details"
                          }
                          subtitle={
                            <Typography
                              level="body-sm"
                              sx={{
                                "& .MuiTypography-startDecorator": {
                                  height: "18px",
                                },
                              }}
                              startDecorator={
                                <React.Fragment>
                                  {patientDetails?.consultant_name &&
                                    patientDetails?.consultant_name !== "" && (
                                      <PersonIcon
                                        sx={{
                                          fontSize: "17px",
                                        }}
                                      ></PersonIcon>
                                    )}
                                </React.Fragment>
                              }
                            >
                              <Tooltip arrow title={"Doctor"}>
                                <FormLabelAT> {`${patientDetails?.consultant_name ?? ""}`}</FormLabelAT>
                              </Tooltip>

                              <FormLabelAT sx={colorTealCss}>
                                {" "}
                                {`${patientDetails?.consultant_name &&
                                  patientDetails?.consultant_name &&
                                  patientDetails?.department_code &&
                                  patientDetails?.department_code !== ""
                                  ? "|"
                                  : ""
                                  }`}
                              </FormLabelAT>

                              <Tooltip arrow title={"Department"}>
                                <FormLabelAT>
                                  {" "}
                                  {`${patientDetails?.consultant_name ?? ""} ${patientDetails?.department_code &&
                                    patientDetails?.department_code !== ""
                                    ? `${patientDetails?.department_code ?? ""}`
                                    : ""
                                    }`}
                                </FormLabelAT>
                              </Tooltip>
                            </Typography>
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

                          <Fds_patient_booking_deatils_segment service_booking_id={booking_id}
                            // onHandleLoading={onHandleLoading}
                            handleGetpatientDetail={handleGetpatientDetail} />
                        </LayoutSet2>
                      </Grid>
                    )}

                    {(flag === "IPD" || ref === "PRS") && (
                      <Grid xs={12}>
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
                            <Stack
                              direction={"row"}
                              sx={{
                                marginLeft: "5px",
                              }}
                            >
                              <Typography>
                                {(patientDetails?.registration_number ?? patientDetails?.registration_number) && (
                                  <React.Fragment>
                                    <Tooltip arrow title={"UHID Number"}>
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
                                  )}

                                  {patientDetails?.doctor_name && (
                                    <>
                                      {" | "}
                                      <Tooltip arrow title={"Primary Doctor Name ( Deparment )"}>
                                        <span>
                                          {checkIFNotNullANDNotEmpty(patientDetails?.doctor_name ?? "")
                                            ? patientDetails?.doctor_name +
                                            (patientDetails?.department_name &&
                                              patientDetails?.department_name !== ""
                                              ? " ( " + (patientDetails?.department_name ?? "") + " )"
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
                            <BillingwidgetIcon
                              gender={patientDetails?.gender ?? ""}
                            ></BillingwidgetIcon>
                          }

                        >
                          <Fds_patient_admitted_details_segment1
                            patient_id={0}
                            handleGetpatientDetail={handleGetpatientDetail}
                            patient_encounter_id={ref === "PRS" && (filterProps?.admission_number && filterProps?.admission_number !== "") ? 0 : patient_encounter_id ?? 0}
                            doctor_id={0}
                            admission_number={filterProps?.admission_number ?? ""}
                            onHandleLoading={onHandleLoading}
                          ></Fds_patient_admitted_details_segment1>
                        </LayoutSet2>
                      </Grid>
                    )}

                    {segmentColValues?.tab_visit_history?.tab_visibility ===
                      true &&
                      historyList &&
                      historyList?.history_list && (
                        <Grid
                          xs={12}
                          order={
                            segmentColValues?.tab_visit_history?.tab_sequence_no
                          }
                        >
                          <Emr_patient_prescription_history
                            historyList={historyList as IPrescriptionHistory}
                            prescription_detail_id={prescription_detail_id ?? 0}
                          ></Emr_patient_prescription_history>
                        </Grid>
                      )}

                    {(segmentColValues?.tab_faq?.tab_visibility &&
                      gFlag !== "HISTORY_ALL" && checkIsVisible(gynoHisData)) && (
                        <Grid
                          xs={12}
                          order={segmentColValues?.tab_faq?.tab_sequence_no}
                        >
                          <Emr_epresc_faq_sgm
                            isFinal={(checkIsFinal || !isEditable) ?? false}
                            tab_faq={segmentColValues?.tab_faq}
                            ref={faqHisRef}
                            gynoHisData={gynoHisData as IGynoHisRes}
                          ></Emr_epresc_faq_sgm>
                        </Grid>
                      )}

                    {segmentColValues?.tab_gyno_history?.tab_visibility &&
                      gFlag !== "HISTORY_ALL" && (
                        <Grid
                          xs={12}
                          order={
                            segmentColValues?.tab_gyno_history?.tab_sequence_no
                          }
                        >
                          <Emr_epresc_gyno_history_sgm
                            isFinal={(checkIsFinal || !isEditable) ?? false}
                            segmentColValues={segmentColValues}
                            ref={gynoHisRef}
                            spouseData={spouseData}
                            gynoHisData={gynoHisData as IGynoHisRes}
                            artHistory={artHistory as IARTHistoryRow[]}
                            obstetricHistory={
                              obstetricHistory as ObstetricHistoryRow[]
                            }
                          ></Emr_epresc_gyno_history_sgm>
                        </Grid>
                      )}

                    {segmentColValues?.tab_plan_and_dev?.tab_visibility &&
                      gFlag !== "HISTORY_ALL" &&
                      traementTypeWatch === "IVF" && (
                        <Grid
                          xs={12}
                          order={
                            segmentColValues?.tab_plan_and_dev?.tab_sequence_no
                          }
                        >
                          <Emr_epresc_plan_development
                            isFinal={(checkIsFinal || !isEditable) ?? false}
                            tab_plan_and_dev={segmentColValues?.tab_plan_and_dev}
                            ref={planHisRef}
                            gynoHisData={gynoHisData as IGynoHisRes}
                          ></Emr_epresc_plan_development>
                        </Grid>
                      )}

                    {(segmentColValues?.tab_unaided_visual_acuity
                      ?.tab_visibility &&
                      gFlag !== "HISTORY_ALL" && checkIsVisible(ocularDetails?.unaided_visual_acuity)) && (
                        <Grid
                          xs={12}
                          order={
                            segmentColValues?.tab_unaided_visual_acuity
                              ?.tab_sequence_no
                          }
                        >
                          <Emr_epresc_unaided_visual_acuity_segment
                            ref={unAidedVisualAcuityRef}
                            isFinal={(checkIsFinal || !isEditable)}
                            selectedValue={ocularDetails?.unaided_visual_acuity}
                            tab_unaided_visual_acuity={
                              segmentColValues?.tab_unaided_visual_acuity
                            }
                          ></Emr_epresc_unaided_visual_acuity_segment>
                        </Grid>
                      )}

                    {(segmentColValues?.tab_unaided_old_glass?.tab_visibility &&
                      gFlag !== "HISTORY_ALL" && checkIsVisible(ocularDetails?.unaided_old_glass)) && (
                        <Grid
                          xs={12}
                          order={
                            segmentColValues?.tab_unaided_old_glass
                              ?.tab_sequence_no
                          }
                        >
                          <Emr_epresc_unaided_old_glass_segment
                            ref={unAidedOldGlassRef}
                            isFinal={(checkIsFinal || !isEditable) ?? false}
                            selectedValue={ocularDetails?.unaided_old_glass}
                            tab_unaided_old_glass={
                              segmentColValues?.tab_unaided_old_glass
                            }
                          ></Emr_epresc_unaided_old_glass_segment>
                        </Grid>
                      )}

                    {(segmentColValues?.tab_unaided_with_pin_hole
                      ?.tab_visibility &&
                      gFlag !== "HISTORY_ALL" && checkIsVisible(ocularDetails?.unaided_pin_with_hole)) && (
                        <Grid
                          xs={12}
                          order={
                            segmentColValues?.tab_unaided_with_pin_hole
                              ?.tab_sequence_no
                          }
                        >
                          <Emr_epresc_unaided_pin_hole_segment
                            ref={unAidedPinWithHoleRef}
                            isFinal={(checkIsFinal || !isEditable)}
                            selectedValue={ocularDetails?.unaided_pin_with_hole}
                            tab_unaided_with_pin_hole={
                              segmentColValues?.tab_unaided_with_pin_hole
                            }
                          ></Emr_epresc_unaided_pin_hole_segment>
                        </Grid>
                      )}

                    {(segmentColValues?.tab_aided_visual_acuity?.tab_visibility &&
                      gFlag !== "HISTORY_ALL" && checkIsVisible(ocularDetails?.adied_visual_acuity)) && (
                        <Grid
                          xs={12}
                          order={
                            segmentColValues?.tab_aided_visual_acuity
                              ?.tab_sequence_no
                          }
                        >
                          <Emr_epresc_aided_visual_acuity_segment
                            ref={aidedVisualAcuityRef}
                            isFinal={(checkIsFinal || !isEditable) ?? false}
                            selectedValue={ocularDetails?.adied_visual_acuity}
                            tab_aided_visual_acuity={
                              segmentColValues?.tab_aided_visual_acuity
                            }
                          ></Emr_epresc_aided_visual_acuity_segment>
                        </Grid>
                      )}

                    {(segmentColValues?.tab_oral_examnation?.tab_visibility &&
                      gFlag !== "HISTORY_ALL" && checkIsVisible(oralSelectedDetails)) && (
                        <Grid
                          xs={12}
                          order={
                            segmentColValues?.tab_oral_examnation?.tab_sequence_no
                          }
                        >
                          <Emr_epresc_oral_examnation_segment
                            ref={oralExamnationRef}
                            is_final={(checkIsFinal || !isEditable)}
                            dentalHistory={
                              json_prescription_details.Additional_info_field5_data ??
                              ""
                            }
                            selectedValue={oralSelectedDetails as IOralKey}
                            tab_oral_examnation={
                              segmentColValues?.tab_oral_examnation
                            }

                          ></Emr_epresc_oral_examnation_segment>
                        </Grid>
                      )}

                    {segmentColValues?.tab_vital?.tab_visibility &&
                      gFlag !== "HISTORY_ALL" && (
                        <Grid
                          xs={12}
                          sx={{
                            order: segmentColValues?.tab_vital?.tab_sequence_no,
                          }}
                        >
                          <Emr_patient_vitals_segment
                            tab_vital={segmentColValues?.tab_vital}
                            form_name="emr_eprescription"
                            patient_id={
                              Number(bookingStatus?.patient_id ?? 0) > 0
                                ? Number(bookingStatus?.patient_id ?? 0)
                                : Number(patientDetails?.patient_id ?? 0)
                            }
                            doctor_id={doctor_id ?? 0}
                            booking_id={booking_id}
                            prescription_detail_id={prescription_detail_id}
                            department_id={department_id ?? 0}
                            ref={vitalRef}
                            disabled={(checkIsFinal || !isEditable)}
                            patient_encounter_id={patient_encounter_id ?? 0}
                            prescriptionDatetimeWatch={prescriptionDatetimeWatch}
                          ></Emr_patient_vitals_segment>
                        </Grid>
                      )}

                    {segmentColValues?.tab_physical_examination?.tab_visibility &&
                      gFlag !== "HISTORY_ALL" && (
                        <Grid
                          xs={12}
                          sx={{
                            order:
                              segmentColValues?.tab_physical_examination
                                ?.tab_sequence_no,
                          }}
                        >
                          <LayoutSet2
                            expanded={true}
                            widgetIcon={
                              <SVG_Neuro height={22} width={22}></SVG_Neuro>
                            }
                            title={
                              segmentColValues?.tab_physical_examination
                                ?.tab_display_name_1
                            }
                          >
                            <EPrescriptionPhyExamBox
                              ref={phyExamRef}
                              selectedData={json_patient_physical_examination}
                              isFinal={(checkIsFinal || !isEditable) as boolean}
                              tab_details={
                                segmentColValues?.tab_physical_examination
                              }
                            ></EPrescriptionPhyExamBox>
                          </LayoutSet2>
                        </Grid>
                      )}

                    {(segmentColValues?.tab_precautions?.tab_visibility &&
                      gFlag !== "HISTORY_ALL" && (isPrecautionsDataExits())) && (
                        <Grid
                          xs={12}
                          sx={{
                            order:
                              segmentColValues?.tab_precautions?.tab_sequence_no,
                          }}
                        >
                          {" "}
                          <Emr_epresc_precautions_segment
                            ref={diseasePreListRef}
                            json_disease_health_measures={
                              json_disease_health_measures
                            }
                            json_medi_health_measures={json_medi_health_measures}
                            disabled={(checkIsFinal || !isEditable) === true}
                            tab_details={segmentColValues?.tab_precautions}
                            hideBlank={getProfileValue.hideBlank}
                            prescription_detail_id={json_prescription_details?.prescription_detail_id}
                          ></Emr_epresc_precautions_segment>
                        </Grid>
                      )}

                    {(segmentColValues?.tba_eprescription_complain
                      ?.tab_visibility &&
                      gFlag !== "HISTORY_ALL" && showSection) && (
                        <Grid
                          xs={12}
                          sx={{
                            order:
                              segmentColValues?.tba_eprescription_complain
                                ?.tab_sequence_no,
                          }}
                        >
                          <LayoutSet2
                            widgetIcon={
                              <SVG_Complain_Icon fontColor="#077263"></SVG_Complain_Icon>
                            }
                            title={
                              segmentColValues?.tba_eprescription_complain
                                ?.tab_display_name_1
                            }
                            unmountOnExit={false}
                            expanded={true}
                          >
                            <Grid spacing={1} container>


                              {(segmentColValues?.tba_eprescription_complain
                                ?.columns?.lib_fundus_examination
                                ?.column_visibility && checkIsVisible(json_prescription_details.Additional_info_field7_data)) && (
                                  <Grid
                                    xs={12}
                                    order={
                                      segmentColValues?.tba_eprescription_complain
                                        ?.columns?.lib_fundus_examination
                                        ?.column_sequence_no
                                    }
                                  >
                                    <AutoCompleteInputBox
                                      key={"json_fundus_examination"}
                                      For="json_fundus_examination"
                                      toggleDisabled={
                                        json_prescription_details?.Additional_info_field7_mode ===
                                          "TRIBUTE"
                                          ? json_prescription_details.Additional_info_field7_data &&
                                          json_prescription_details
                                            .Additional_info_field7_data[0]
                                            .metadata !== ""
                                          : json_prescription_details.Additional_info_field7_data &&
                                          json_prescription_details
                                            .Additional_info_field7_data[0]
                                            .metadata !== ""
                                      }
                                      selectedValue={
                                        json_prescription_details.Additional_info_field7_data as
                                        | []
                                        | ""
                                      }
                                      onBlur={onEPrescriptionInputBoxChange}
                                      label={
                                        segmentColValues?.tba_eprescription_complain
                                          ?.columns?.lib_fundus_examination
                                          ?.column_display_name_1
                                      }
                                      toolbarHide={checkIsFinal}
                                      list={getMetaDataList as []}
                                      selectedMode={
                                        IUserInputMethod[
                                        json_prescription_details?.Additional_info_field7_mode as "AUTOCOMPLETE"
                                        ]
                                      }
                                      defaultSpokenLanguage={
                                        segmentColValues?.tba_eprescription_complain
                                          ?.columns?.lib_fundus_examination
                                          ?.column_default_value
                                      }
                                    ></AutoCompleteInputBox>
                                  </Grid>
                                )}

                              {(segmentColValues?.tba_eprescription_complain
                                ?.columns?.lib_eprescription_drug_history
                                ?.column_visibility && checkIsVisible(json_patient_exercise.prescribed_exercises)) && (
                                  <Grid
                                    xs={12}
                                    order={
                                      segmentColValues?.tba_eprescription_complain
                                        ?.columns?.lib_eprescription_drug_history
                                        ?.column_sequence_no
                                    }
                                  >
                                    <AutoCompleteInputBox
                                      key="json_patient_exercise"
                                      For="json_patient_exercise"
                                      onBlur={onEPrescriptionInputBoxChange}
                                      label={
                                        segmentColValues?.tba_eprescription_complain
                                          ?.columns?.lib_eprescription_drug_history
                                          ?.column_display_name_1
                                      }
                                      list={[]}
                                      selectedValue={
                                        json_patient_exercise.prescribed_exercises as [

                                        ]
                                      }
                                      selectedMode={IUserInputMethod.TRIBUTE}
                                      toggleDisabled={true}
                                      toolbarHide={checkIsFinal}
                                      toggleHide={true}
                                      defaultSpokenLanguage={
                                        segmentColValues?.tba_eprescription_complain
                                          ?.columns?.lib_eprescription_drug_history
                                          ?.column_default_value
                                      }
                                    ></AutoCompleteInputBox>
                                  </Grid>
                                )}

                              {(segmentColValues?.tba_eprescription_complain
                                ?.columns?.lib_eprescription_complain
                                ?.column_visibility && checkIsVisible(json_chief_complaint.complaint_details)) && (
                                  <Grid
                                    xs={12}
                                    sx={{ marginTop: "10px" }}
                                    order={
                                      segmentColValues?.tba_eprescription_complain
                                        ?.columns?.lib_eprescription_complain
                                        ?.column_sequence_no
                                    }
                                  >
                                    <AutoCompleteInputBox
                                      key="json_chief_complaint"
                                      For="json_chief_complaint"
                                      selectedValue={
                                        json_chief_complaint.complaint_details as []
                                      }

                                      onBlur={onEPrescriptionInputBoxChange}
                                      label={
                                        segmentColValues?.tba_eprescription_complain
                                          ?.columns?.lib_eprescription_complain
                                          ?.column_display_name_1
                                      }
                                      toggleDisabled={
                                        Number(
                                          json_chief_complaint?.patient_complaint_id ??
                                          0
                                        ) > 0
                                      }
                                      toolbarHide={checkIsFinal}
                                      selectedMode={
                                        IUserInputMethod[
                                        json_chief_complaint?.mode as "AUTOCOMPLETE"
                                        ]
                                      }

                                      list={getConditionList as []}
                                      defaultSpokenLanguage={
                                        segmentColValues?.tba_eprescription_complain
                                          ?.columns?.lib_eprescription_complain
                                          ?.column_default_value
                                      }
                                    ></AutoCompleteInputBox>
                                  </Grid>
                                )}

                              {(segmentColValues?.tba_eprescription_complain
                                ?.columns?.lib_eprescription_complain_desc
                                ?.column_visibility && checkIsVisible(json_chief_complaint_desc?.complaint_details)) && (
                                  <Grid
                                    xs={12}
                                    sx={{ marginTop: "10px" }}
                                    order={
                                      segmentColValues?.tba_eprescription_complain
                                        ?.columns?.lib_eprescription_complain_desc
                                        ?.column_sequence_no
                                    }
                                  >
                                    <AutoCompleteInputBox
                                      key="json_chief_complaint_desc"
                                      For="json_chief_complaint_desc"
                                      toggleDisabled={
                                        (json_chief_complaint_desc &&
                                          json_chief_complaint_desc?.complaint_details &&
                                          json_chief_complaint_desc
                                            ?.complaint_details[0].metadata !==
                                          "") as boolean
                                      }
                                      selectedValue={
                                        json_chief_complaint_desc?.complaint_details as [

                                        ]
                                      }
                                      selectedMode={IUserInputMethod.TRIBUTE}
                                      onBlur={onEPrescriptionInputBoxChange}
                                      label={
                                        segmentColValues?.tba_eprescription_complain
                                          ?.columns?.lib_eprescription_complain_desc
                                          ?.column_display_name_1
                                      }
                                      toolbarHide={checkIsFinal}
                                      list={getMetaDataList as []}
                                      toggleHide={true}
                                      defaultSpokenLanguage={
                                        segmentColValues?.tba_eprescription_complain
                                          ?.columns?.lib_eprescription_complain_desc
                                          ?.column_default_value
                                      }
                                    ></AutoCompleteInputBox>
                                  </Grid>
                                )}

                              {(segmentColValues?.tba_eprescription_complain
                                ?.columns
                                ?.lib_eprescription_previous_surgical_history
                                ?.column_visibility && checkIsVisible(json_patient_surgical_history.Past_surgical_history)) && (
                                  <Grid
                                    xs={12}
                                    order={
                                      segmentColValues?.tba_eprescription_complain
                                        ?.columns
                                        ?.lib_eprescription_previous_surgical_history
                                        ?.column_sequence_no
                                    }
                                  >
                                    <AutoCompleteInputBox
                                      key="json_patient_surgical_history"
                                      For="json_patient_surgical_history"
                                      onBlur={onEPrescriptionInputBoxChange}
                                      label={
                                        segmentColValues?.tba_eprescription_complain
                                          ?.columns
                                          ?.lib_eprescription_previous_surgical_history
                                          ?.column_display_name_1
                                      }
                                      list={getMetaDataList as []}
                                      selectedValue={
                                        json_patient_surgical_history.Past_surgical_history as [

                                        ]
                                      }
                                      selectedMode={
                                        IUserInputMethod[
                                        json_patient_surgical_history.mode as "AUTOCOMPLETE"
                                        ]
                                      }
                                      toggleDisabled={
                                        Number(
                                          json_patient_surgical_history.patient_history_id
                                        ) > 0
                                      }
                                      toolbarHide={checkIsFinal}
                                      defaultSpokenLanguage={
                                        segmentColValues?.tba_eprescription_complain
                                          ?.columns
                                          ?.lib_eprescription_previous_surgical_history
                                          ?.column_default_value
                                      }
                                    ></AutoCompleteInputBox>
                                  </Grid>
                                )}

                              {(segmentColValues?.tba_eprescription_complain
                                ?.columns
                                ?.lib_eprescription_past_medical_history
                                ?.column_visibility && checkIsVisible(json_patient_medical_history.Past_medical_history)) && (
                                  <Grid
                                    xs={12}
                                    order={
                                      segmentColValues?.tba_eprescription_complain
                                        ?.columns
                                        ?.lib_eprescription_past_medical_history
                                        ?.column_sequence_no
                                    }
                                  >
                                    <AutoCompleteInputBox
                                      key="json_patient_medical_history"
                                      For="json_patient_medical_history"
                                      onBlur={onEPrescriptionInputBoxChange}
                                      label={
                                        segmentColValues?.tba_eprescription_complain
                                          ?.columns
                                          ?.lib_eprescription_past_medical_history
                                          ?.column_display_name_1
                                      }
                                      list={getConditionList as []}
                                      selectedValue={
                                        json_patient_medical_history.Past_medical_history as [

                                        ]
                                      }
                                      selectedMode={
                                        IUserInputMethod[
                                        json_patient_medical_history.mode as "AUTOCOMPLETE"
                                        ]
                                      }
                                      toggleDisabled={
                                        Number(
                                          json_patient_medical_history.patient_history_id
                                        ) > 0
                                      }
                                      toolbarHide={checkIsFinal}
                                      defaultSpokenLanguage={
                                        segmentColValues?.tba_eprescription_complain
                                          ?.columns
                                          ?.lib_eprescription_past_medical_history
                                          ?.column_default_value
                                      }
                                    ></AutoCompleteInputBox>
                                  </Grid>
                                )}

                              {(segmentColValues?.tba_eprescription_complain
                                ?.columns
                                ?.lib_eprescription_previous_investigation
                                ?.column_visibility && checkIsVisible(json_prescription_details.Additional_info_field1_data)) && (
                                  <Grid
                                    xs={12}
                                    order={
                                      segmentColValues?.tba_eprescription_complain
                                        ?.columns
                                        ?.lib_eprescription_previous_investigation
                                        ?.column_sequence_no
                                    }
                                  >
                                    <AutoCompleteInputBox
                                      key="json_additional_1"
                                      For="json_additional_1"
                                      isEditableLabel={false}
                                      toggleDisabled={
                                        Number(
                                          json_prescription_details?.prescription_detail_id ??
                                          0
                                        ) > 0
                                      }
                                      label={
                                        segmentColValues?.tba_eprescription_complain
                                          ?.columns
                                          ?.lib_eprescription_previous_investigation
                                          ?.column_display_name_1
                                      }
                                      toggleHide={true}
                                      selectedMode={IUserInputMethod.TRIBUTE}
                                      onBlur={onEPrescriptionInputBoxChange}
                                      list={getMetaDataList as []}
                                      selectedValue={
                                        json_prescription_details.Additional_info_field1_data as [

                                        ]
                                      }
                                      onLabelChange={onEPrescriptionLabelChange}
                                      toolbarHide={checkIsFinal}
                                      defaultSpokenLanguage={
                                        segmentColValues?.tba_eprescription_complain
                                          ?.columns
                                          ?.lib_eprescription_previous_investigation
                                          ?.column_default_value
                                      }
                                    ></AutoCompleteInputBox>
                                  </Grid>
                                )}

                              {(segmentColValues?.tba_eprescription_complain
                                ?.columns?.lib_eprescription_past_issues
                                ?.column_visibility && checkIsVisible(json_prescription_details.Additional_info_field2_data)) && (
                                  <Grid
                                    xs={12}
                                    order={
                                      segmentColValues?.tba_eprescription_complain
                                        ?.columns?.lib_eprescription_past_issues
                                        ?.column_sequence_no
                                    }
                                  >
                                    <AutoCompleteInputBox
                                      key="json_additional_2"
                                      For="json_additional_2"
                                      isEditableLabel={false}
                                      toggleDisabled={
                                        Number(
                                          json_prescription_details?.prescription_detail_id ??
                                          0
                                        ) > 0
                                      }
                                      label={
                                        segmentColValues?.tba_eprescription_complain
                                          ?.columns?.lib_eprescription_past_issues
                                          ?.column_display_name_1
                                      }
                                      toggleHide={true}
                                      selectedMode={IUserInputMethod.TRIBUTE}
                                      onBlur={onEPrescriptionInputBoxChange}
                                      list={getMetaDataList as []}
                                      selectedValue={
                                        json_prescription_details.Additional_info_field2_data as [

                                        ]
                                      }
                                      onLabelChange={onEPrescriptionLabelChange}
                                      toolbarHide={checkIsFinal}
                                      defaultSpokenLanguage={
                                        segmentColValues?.tba_eprescription_complain
                                          ?.columns?.lib_eprescription_past_issues
                                          ?.column_default_value
                                      }
                                    ></AutoCompleteInputBox>
                                  </Grid>
                                )}

                              {(segmentColValues?.tba_eprescription_complain
                                ?.columns?.lib_eprescription_allergy
                                ?.column_visibility && checkIsVisible(json_patient_allergy.Allergies)) && (
                                  <Grid
                                    xs={12}
                                    order={
                                      segmentColValues?.tba_eprescription_complain
                                        ?.columns?.lib_eprescription_allergy
                                        ?.column_sequence_no
                                    }
                                  >
                                    <AutoCompleteInputBox
                                      key="json_patient_allergy"
                                      For="json_patient_allergy"
                                      onBlur={onEPrescriptionInputBoxChange}
                                      label={
                                        segmentColValues?.tba_eprescription_complain
                                          ?.columns?.lib_eprescription_allergy
                                          ?.column_display_name_1
                                      }
                                      list={getAllergyList as []}
                                      selectedValue={
                                        json_patient_allergy.Allergies as []
                                      }
                                      // selectedMode={
                                      //   IUserInputMethod[
                                      //   json_patient_allergy.mode as "AUTOCOMPLETE"
                                      //   ]
                                      // }
                                      toggleDisabled={
                                        Number(
                                          json_patient_allergy?.patient_allergy_id ??
                                          0
                                        ) > 0
                                      }
                                      toolbarHide={checkIsFinal}
                                      selectedMode={IUserInputMethod.AUTOCOMPLETE}
                                      toggleHide={true}

                                      defaultSpokenLanguage={
                                        segmentColValues?.tba_eprescription_complain
                                          ?.columns?.lib_eprescription_allergy
                                          ?.column_default_value
                                      }
                                    ></AutoCompleteInputBox>
                                  </Grid>
                                )}

                              {(segmentColValues?.tba_eprescription_complain
                                ?.columns?.lib_disease?.column_visibility && checkIsVisible(json_patient_disease?.disease)) && (
                                  <Grid
                                    xs={12}
                                    order={
                                      segmentColValues?.tba_eprescription_complain
                                        ?.columns?.lib_eprescription_allergy
                                        ?.column_sequence_no
                                    }
                                  >
                                    <Grid
                                      xs={12}
                                      order={
                                        segmentColValues?.tba_eprescription_complain
                                          ?.columns?.lib_disease?.column_sequence_no
                                      }
                                    >
                                      <AutoCompleteInputBox
                                        key="json_patient_disease"
                                        For="json_patient_disease"
                                        onBlur={onEPrescriptionInputBoxChange}
                                        label={
                                          segmentColValues
                                            ?.tba_eprescription_complain?.columns
                                            ?.lib_disease?.column_display_name_1
                                        }
                                        keyValue={{
                                          key: "disease_id",
                                          value: "disease_name",
                                        }}
                                        list={GetDiseaseList as []}
                                        toggleHide={true}
                                        selectedValue={
                                          json_patient_disease?.disease as []
                                        }
                                        selectedMode={
                                          IUserInputMethod[
                                          json_patient_disease.mode as "AUTOCOMPLETE"
                                          ]
                                        }
                                        toggleDisabled={true}
                                        toolbarHide={checkIsFinal}
                                        defaultSpokenLanguage={
                                          segmentColValues
                                            ?.tba_eprescription_complain?.columns
                                            ?.lib_disease?.column_default_value
                                        }
                                      ></AutoCompleteInputBox>
                                    </Grid>
                                  </Grid>
                                )}

                              {(segmentColValues?.tba_eprescription_complain
                                ?.columns?.lib_eprescription_co_Morbidities
                                ?.column_visibility && checkIsVisible(json_prescription_details.Additional_info_field3_data)) && (
                                  <Grid
                                    xs={12}
                                    order={
                                      segmentColValues?.tba_eprescription_complain
                                        ?.columns?.lib_eprescription_co_Morbidities
                                        ?.column_sequence_no
                                    }
                                  >
                                    <AutoCompleteInputBox
                                      key="json_additional_3"
                                      For="json_additional_3"
                                      isEditableLabel={false}
                                      label={
                                        segmentColValues?.tba_eprescription_complain
                                          ?.columns
                                          ?.lib_eprescription_co_Morbidities
                                          ?.column_display_name_1
                                      }
                                      toggleDisabled={
                                        Number(
                                          json_prescription_details?.prescription_detail_id ??
                                          0
                                        ) > 0
                                      }
                                      toggleHide={true}
                                      selectedMode={IUserInputMethod.TRIBUTE}
                                      onBlur={onEPrescriptionInputBoxChange}
                                      list={getMetaDataList as []}
                                      selectedValue={
                                        json_prescription_details.Additional_info_field3_data as [

                                        ]
                                      }
                                      onLabelChange={onEPrescriptionLabelChange}
                                      toolbarHide={checkIsFinal}
                                      defaultSpokenLanguage={
                                        segmentColValues?.tba_eprescription_complain
                                          ?.columns
                                          ?.lib_eprescription_co_Morbidities
                                          ?.column_default_value
                                      }
                                    ></AutoCompleteInputBox>
                                  </Grid>
                                )}

                              {(segmentColValues?.tba_eprescription_complain
                                ?.columns?.lib_gynaecological_history
                                ?.column_visibility &&
                                checkIsVisible(json_prescription_details.Additional_info_field9_data)) && (
                                  <Grid
                                    xs={12}
                                    order={
                                      segmentColValues?.tba_eprescription_complain
                                        ?.columns?.lib_gynaecological_history
                                        ?.column_sequence_no
                                    }
                                  >
                                    <AutoCompleteInputBox
                                      key="json_gynaecological_history"
                                      For="json_gynaecological_history"
                                      isEditableLabel={false}
                                      label={
                                        segmentColValues?.tba_eprescription_complain
                                          ?.columns?.lib_gynaecological_history
                                          ?.column_display_name_1
                                      }
                                      toggleDisabled={
                                        Number(
                                          json_prescription_details?.prescription_detail_id ??
                                          0
                                        ) > 0
                                      }
                                      toggleHide={true}
                                      selectedMode={IUserInputMethod.TRIBUTE}
                                      onBlur={onEPrescriptionInputBoxChange}
                                      list={[]}
                                      selectedValue={
                                        json_prescription_details.Additional_info_field9_data as [

                                        ]
                                      }
                                      onLabelChange={onEPrescriptionLabelChange}
                                      toolbarHide={checkIsFinal}
                                      defaultSpokenLanguage={
                                        segmentColValues?.tba_eprescription_complain
                                          ?.columns?.lib_gynaecological_history
                                          ?.column_default_value
                                      }
                                    ></AutoCompleteInputBox>
                                  </Grid>
                                )}

                              {(segmentColValues?.tba_eprescription_complain
                                ?.columns?.lib_eprescription_management_plan
                                ?.column_visibility && checkIsVisible(json_patient_precaution?.Precaution)) && (
                                  <Grid
                                    xs={12}
                                    order={
                                      segmentColValues?.tba_eprescription_complain
                                        ?.columns?.lib_eprescription_management_plan
                                        ?.column_sequence_no
                                    }
                                  >
                                    <AutoCompleteInputBox
                                      key="json_patient_precaution"
                                      For="json_patient_precaution"
                                      onBlur={onEPrescriptionInputBoxChange}
                                      label={
                                        segmentColValues?.tba_eprescription_complain
                                          ?.columns
                                          ?.lib_eprescription_management_plan
                                          ?.column_display_name_1
                                      }
                                      list={[]}
                                      selectedValue={
                                        json_patient_precaution?.Precaution as []
                                      }
                                      selectedMode={IUserInputMethod.TRIBUTE}
                                      toggleDisabled={true}
                                      toolbarHide={checkIsFinal}
                                      toggleHide={true}
                                      defaultSpokenLanguage={
                                        segmentColValues?.tba_eprescription_complain
                                          ?.columns
                                          ?.lib_eprescription_management_plan
                                          ?.column_default_value
                                      }
                                    ></AutoCompleteInputBox>
                                  </Grid>
                                )}

                              {(segmentColValues?.tba_eprescription_complain
                                ?.columns?.lib_eprescription_diagnosis
                                ?.column_visibility && checkIsVisible(json_patient_diagnosis.doctor_notes)) && (
                                  <Grid
                                    xs={12}
                                    order={
                                      segmentColValues?.tba_eprescription_complain
                                        ?.columns?.lib_eprescription_diagnosis
                                        ?.column_sequence_no
                                    }
                                  >
                                    <AutoCompleteInputBox
                                      key="json_patient_diagnosis"
                                      For="json_patient_diagnosis"
                                      onBlur={onEPrescriptionInputBoxChange}
                                      label={
                                        segmentColValues?.tba_eprescription_complain
                                          ?.columns?.lib_eprescription_diagnosis
                                          ?.column_display_name_1
                                      }
                                      selectedValue={
                                        json_patient_diagnosis.doctor_notes as []
                                      }
                                      selectedMode={IUserInputMethod.TRIBUTE}
                                      toggleDisabled={
                                        Number(
                                          json_patient_diagnosis?.patient_diagnosis_id ??
                                          0
                                        ) > 0
                                      }
                                      toolbarHide={checkIsFinal}
                                      list={getMetaDataList as []}
                                      defaultSpokenLanguage={
                                        segmentColValues?.tba_eprescription_complain
                                          ?.columns?.lib_eprescription_diagnosis
                                          ?.column_default_value
                                      }
                                    ></AutoCompleteInputBox>
                                  </Grid>
                                )}
                            </Grid>
                          </LayoutSet2>


                        </Grid>
                      )}

                    {(segmentColValues?.tab_medication?.tab_visibility &&
                      gFlag !== "HISTORY_ALL") && (
                        <Grid
                          xs={12}
                          sx={{
                            order:
                              segmentColValues?.tab_medication?.tab_sequence_no,
                          }}
                        >
                          <Emr_medication_segment
                            ref={medicineListRef}
                            defaultData={medicineRows}
                            tab_medication={segmentColValues?.tab_medication}
                            disabled={checkIsFinal}
                            patientId={Number(bookingStatus?.patient_id ?? 0) > 0 ? bookingStatus?.patient_id : patientDetails?.patient_id ?? 0}
                            prescriptionDate={
                              json_prescription_details?.prescription_date as string
                            }
                            isLoading={isLoading}
                          ></Emr_medication_segment>
                        </Grid>
                      )}

                    {segmentColValues?.tba_eprescription_investigation
                      ?.tab_visibility &&
                      gFlag !== "HISTORY_ALL" && (
                        <Grid
                          xs={12}
                          sx={{
                            order:
                              segmentColValues?.tba_eprescription_investigation
                                ?.tab_sequence_no,
                          }}
                        >
                          <LayoutSet2
                            widgetIcon={
                              <SVG_Investigation_Icon
                                fontColor="#077263"
                                fontSize="xs"
                              ></SVG_Investigation_Icon>
                            }
                            title={
                              segmentColValues?.tba_eprescription_investigation
                                ?.tab_display_name_1
                            }
                            expanded={true}
                            unmountOnExit={false}
                          >
                            <Grid spacing={1} container>
                              {(segmentColValues?.tba_eprescription_investigation
                                ?.columns?.lib_eprescription_investigation
                                ?.column_visibility) && (
                                  <Grid
                                    xs={12}
                                    order={
                                      segmentColValues
                                        ?.tba_eprescription_investigation?.columns
                                        ?.lib_eprescription_investigation
                                        ?.column_sequence_no
                                    }
                                  >
                                    <AutoCompleteInputBox
                                      key="json_patient_investigation"
                                      For="json_patient_investigation"
                                      onBlur={onEPrescriptionInputBoxChange}
                                      label={
                                        segmentColValues
                                          ?.tba_eprescription_investigation?.columns
                                          ?.lib_eprescription_investigation
                                          ?.column_display_name_1
                                      }
                                      keyValue={{
                                        key: "item_id",
                                        value: "item_name",
                                      }}
                                      list={investigationList}
                                      toggleHide={true}
                                      selectedValue={
                                        json_patient_investigation.investigations as [

                                        ]
                                      }
                                      selectedMode={IUserInputMethod.AUTOCOMPLETE}
                                      toggleDisabled={
                                        Number(
                                          json_patient_investigation?.patient_investigation_id ??
                                          0
                                        ) > 0
                                      }
                                      toolbarHide={checkIsFinal}
                                      defaultSpokenLanguage={
                                        segmentColValues
                                          ?.tba_eprescription_investigation?.columns
                                          ?.lib_eprescription_investigation
                                          ?.column_default_value
                                      }
                                    ></AutoCompleteInputBox>
                                  </Grid>
                                )}

                              {segmentColValues?.tba_eprescription_investigation
                                ?.columns?.lib_eprescription_investigation_result
                                ?.column_visibility && (
                                  <Grid
                                    xs={12}
                                    order={
                                      segmentColValues
                                        ?.tba_eprescription_investigation?.columns
                                        ?.lib_eprescription_investigation_result
                                        ?.column_sequence_no
                                    }
                                  >
                                    <EPrescriptionInvestigationBox
                                      selectedBookingId={booking_id}
                                      selectedData={
                                        json_patient_investigation_result
                                      }
                                      ref={investigationListRef}
                                    ></EPrescriptionInvestigationBox>
                                  </Grid>
                                )}

                              {(segmentColValues?.tba_eprescription_investigation
                                ?.columns?.lib_glass_power?.column_visibility &&
                                checkIsVisible(json_prescription_details?.Additional_info_field6_data)) && (
                                  <Grid
                                    xs={12}
                                    order={
                                      segmentColValues
                                        ?.tba_eprescription_investigation?.columns
                                        ?.lib_glass_power?.column_sequence_no
                                    }
                                  >
                                    <AutoCompleteInputBox
                                      key="json_glass_power"
                                      For="json_glass_power"
                                      onBlur={onEPrescriptionInputBoxChange}
                                      label={
                                        segmentColValues
                                          ?.tba_eprescription_investigation?.columns
                                          ?.lib_glass_power?.column_display_name_1
                                      }
                                      list={investigationList}
                                      toggleHide={true}
                                      selectedValue={
                                        json_prescription_details?.Additional_info_field6_data ??
                                        ""
                                      }
                                      selectedMode={IUserInputMethod.TRIBUTE}
                                      toggleDisabled={true}
                                      toolbarHide={checkIsFinal}
                                      defaultSpokenLanguage={
                                        segmentColValues
                                          ?.tba_eprescription_investigation?.columns
                                          ?.lib_glass_power?.column_default_value
                                      }
                                    ></AutoCompleteInputBox>
                                  </Grid>
                                )}

                              {(segmentColValues?.tba_eprescription_investigation
                                ?.columns?.lib_eprescription_doctor_notes
                                ?.column_visibility && checkIsVisible(json_prescription_details.Additional_info_field4_data)) && (
                                  <Grid
                                    xs={12}
                                    order={
                                      segmentColValues
                                        ?.tba_eprescription_investigation?.columns
                                        ?.lib_eprescription_doctor_notes
                                        ?.column_sequence_no
                                    }
                                  >
                                    <AutoCompleteInputBox
                                      key="json_additional_4"
                                      For="json_additional_4"
                                      isEditableLabel={false}
                                      label={
                                        segmentColValues
                                          ?.tba_eprescription_investigation?.columns
                                          ?.lib_eprescription_doctor_notes
                                          ?.column_display_name_1
                                      }
                                      toggleHide={true}
                                      selectedMode={IUserInputMethod.TRIBUTE}
                                      onBlur={onEPrescriptionInputBoxChange}
                                      list={getMetaDataList as []}
                                      selectedValue={
                                        json_prescription_details.Additional_info_field4_data as [

                                        ]
                                      }
                                      toggleDisabled={
                                        Number(
                                          json_prescription_details?.prescription_detail_id ??
                                          0
                                        ) > 0
                                      }
                                      onLabelChange={onEPrescriptionLabelChange}
                                      toolbarHide={checkIsFinal}
                                      defaultSpokenLanguage={
                                        segmentColValues?.tba_eprescription_complain
                                          ?.columns?.lib_eprescription_doctor_notes
                                          ?.column_default_value
                                      }
                                    ></AutoCompleteInputBox>
                                  </Grid>
                                )}
                            </Grid>
                          </LayoutSet2>
                        </Grid>
                      )}

                    {(segmentColValues?.tab_advice?.tab_visibility &&
                      gFlag !== "HISTORY_ALL" && checkIsVisible(json_patient_diet.prescribed_diet)) && (
                        <Grid
                          xs={12}
                          sx={{
                            order: segmentColValues?.tab_advice?.tab_sequence_no,
                          }}
                        >
                          <LayoutSet2
                            widgetIcon={
                              <SVG_Advice_Icon
                                fontColor="#077263"
                                fontSize="xs"
                              ></SVG_Advice_Icon>
                            }
                            title={
                              segmentColValues?.tab_advice?.tab_display_name_1
                            }
                            expanded={true}
                            unmountOnExit={false}
                          >
                            <Grid spacing={1} container>
                              {segmentColValues?.tab_advice?.columns
                                ?.lib_eprescription_nutritional_advice
                                ?.column_visibility && (
                                  <Grid
                                    xs={12}
                                    order={
                                      segmentColValues?.tab_advice?.columns
                                        ?.lib_eprescription_nutritional_advice
                                        ?.column_sequence_no
                                    }
                                  >
                                    <AutoCompleteInputBox
                                      key="json_patient_diet"
                                      For="json_patient_diet"
                                      onBlur={onEPrescriptionInputBoxChange}
                                      label={
                                        segmentColValues?.tab_advice?.columns
                                          ?.lib_eprescription_nutritional_advice
                                          ?.column_display_name_1
                                      }
                                      list={[]}
                                      selectedValue={
                                        json_patient_diet.prescribed_diet as []
                                      }
                                      selectedMode={IUserInputMethod.TRIBUTE}
                                      toggleDisabled={true}
                                      toolbarHide={checkIsFinal}
                                      toggleHide={true}
                                      defaultSpokenLanguage={
                                        segmentColValues?.tab_advice?.columns
                                          ?.lib_eprescription_nutritional_advice
                                          ?.column_default_value
                                      }
                                    ></AutoCompleteInputBox>
                                  </Grid>
                                )}
                            </Grid>
                          </LayoutSet2>
                        </Grid>
                      )}


                    {(segmentColValues?.tab_diagnosis?.tab_visibility &&
                      gFlag !== "HISTORY_ALL" && checkIsVisible(json_patient_diagnosis_new)) && (
                        <Grid
                          xs={12}
                          sx={{
                            order:
                              segmentColValues?.tab_diagnosis?.tab_sequence_no,
                          }}
                        >
                          <LayoutSet1
                            widgetIcon={
                              <DiagnosisIcon
                                fontColor="#077263"
                                fontSize="sm"
                              ></DiagnosisIcon>
                            }
                            title={
                              segmentColValues?.tab_diagnosis?.tab_display_name_1
                            }
                          >
                            <AutoCompleteInputBox
                              key="json_patient_diagnosis_new"
                              For="json_patient_diagnosis_new"
                              onBlur={onEPrescriptionInputBoxChange}
                              label={""}
                              list={[]}
                              selectedValue={
                                json_patient_diagnosis_new as ""
                              }
                              selectedMode={IUserInputMethod.TRIBUTE}
                              toggleDisabled={true}
                              toolbarHide={checkIsFinal}
                              toggleHide={true}
                              defaultSpokenLanguage={
                                segmentColValues?.tab_advice?.columns
                                  ?.lib_eprescription_nutritional_advice
                                  ?.column_default_value
                              }
                            ></AutoCompleteInputBox>
                          </LayoutSet1>
                        </Grid>
                      )}

                    {(segmentColValues?.tab_provisional_diagnosis?.tab_visibility &&
                      gFlag !== "HISTORY_ALL" && checkIsVisible(json_provisional_diagnosis)) && (
                        <Grid
                          xs={12}
                          sx={{
                            order:
                              segmentColValues?.tab_provisional_diagnosis?.tab_sequence_no,
                          }}
                        >
                          <LayoutSet1
                            widgetIcon={
                              <ProvisionalDiagnosisIcon
                                fontColor="#077263"
                                fontSize="sm"
                              ></ProvisionalDiagnosisIcon>
                            }
                            title={
                              segmentColValues?.tab_provisional_diagnosis?.tab_display_name_1
                            }
                          >
                            <AutoCompleteInputBox
                              key="json_provisional_diagnosis"
                              For="json_provisional_diagnosis"
                              onBlur={onEPrescriptionInputBoxChange}
                              label={""}
                              list={[]}
                              selectedValue={
                                json_provisional_diagnosis as ""
                              }
                              selectedMode={IUserInputMethod.TRIBUTE}
                              toggleDisabled={true}
                              toolbarHide={checkIsFinal}
                              toggleHide={true}
                              defaultSpokenLanguage={
                                segmentColValues?.tab_advice?.columns
                                  ?.lib_eprescription_nutritional_advice
                                  ?.column_default_value
                              }
                            ></AutoCompleteInputBox>
                          </LayoutSet1>
                        </Grid>
                      )}

                    {(segmentColValues?.tab_procedure_service?.tab_visibility &&
                      gFlag !== "HISTORY_ALL" && checkIsVisible(json_json_service_prescribed)) && (
                        <Grid
                          xs={12}
                          sx={{
                            order:
                              segmentColValues?.tab_procedure_service
                                ?.tab_sequence_no,
                          }}
                        >
                          <Emr_epresc_procedure_service_sgm
                            disabled={checkIsFinal}
                            ref={servicePrescribedRef}
                            defaultData={json_json_service_prescribed ?? []}
                            tab_details={segmentColValues?.tab_procedure_service}
                            booking_date={
                              bookingDetails?.booking_date ??
                              json_prescription_details?.prescription_date
                            }
                            booking_id={booking_id}
                            department_id={department_id}
                          ></Emr_epresc_procedure_service_sgm>
                        </Grid>
                      )}

                    {(segmentColValues?.tab_document_file?.tab_visibility &&
                      gFlag !== "HISTORY_ALL" && checkIsVisible(json_document)) && (
                        <Grid
                          xs={12}
                          sx={{
                            order:
                              segmentColValues?.tab_document_file
                                ?.tab_sequence_no,
                          }}
                        >
                          <Emr_epresc_document_file_sgm
                            disabled={checkIsFinal}
                            ref={documetRef}
                            booking_id={bookingDetails?.booking_id}
                            defaultData={json_document ?? []}
                            patient_encounter_id={patient_encounter_id}
                            tab_details={segmentColValues?.tab_document_file}
                            isHeaderLoading={isLoading}
                          ></Emr_epresc_document_file_sgm>
                        </Grid>
                      )}

                    {segmentColValues?.tba_eprescription_follow_up
                      ?.tab_visibility &&
                      gFlag !== "HISTORY_ALL" && (
                        <Grid
                          xs={12}
                          sx={{
                            order:
                              segmentColValues?.tba_eprescription_follow_up
                                ?.tab_sequence_no,
                          }}
                        >
                          <LayoutSet2
                            widgetIcon={
                              <SVG_Visit_Icon fontColor="#077263"></SVG_Visit_Icon>
                            }
                            about="Follow up"
                            title={
                              segmentColValues?.tba_eprescription_follow_up
                                ?.tab_display_name_1
                            }
                            expanded={true}
                          >
                            <Grid container spacing={2} paddingTop={2}>
                              <Grid container xs={12}>
                                {segmentColValues?.tba_eprescription_follow_up
                                  ?.columns?.ddl_referral_department_id
                                  ?.column_visibility === true && (
                                    <Grid xs={12} sm={5} md={3.6} lg={3}>
                                      <SelectRF
                                        name="ddl_referral_department_id"
                                        label={
                                          segmentColValues
                                            ?.tba_eprescription_follow_up?.columns
                                            ?.ddl_referral_department_id
                                            ?.column_display_name_1
                                        }
                                        disabled={checkIsFinal}
                                      >
                                        <Option value={0}>{"--Select--"}</Option>
                                        {departmentList?.data &&
                                          departmentList?.data?.map(
                                            (dep: IDepartment) => (
                                              <Option
                                                key={dep.department_id}
                                                value={dep.department_id}
                                              >
                                                {dep.department_name}
                                              </Option>
                                            )
                                          )}
                                      </SelectRF>
                                    </Grid>
                                  )}

                                {segmentColValues?.tba_eprescription_follow_up
                                  ?.columns?.ddl_referral_doctor_id
                                  ?.column_visibility === true && (
                                    <Grid xs={12} sm={5} md={4} lg={3}>
                                      <SelectRF
                                        name="ddl_referral_doctor_id"
                                        label={
                                          segmentColValues
                                            ?.tba_eprescription_follow_up?.columns
                                            ?.ddl_referral_doctor_id
                                            ?.column_display_name_1
                                        }
                                        disabled={checkIsFinal}
                                      >
                                        <Option value={0}>{"--Select--"}</Option>
                                        {doctorList?.data &&
                                          doctorList?.data?.map(
                                            (data: IEmployees1) => (
                                              <Option
                                                key={data?.employee_id}
                                                value={data?.employee_id}
                                              >
                                                {data?.employee_name}{" "}
                                              </Option>
                                            )
                                          )}
                                      </SelectRF>
                                    </Grid>
                                  )}

                                {segmentColValues?.tba_eprescription_follow_up
                                  ?.columns?.txt_referral_notes
                                  ?.column_visibility === true && (
                                    <Grid xs={12} sm={12} md={4} lg={6}>
                                      <InputRF
                                        name="txt_referral_notes"
                                        label={
                                          segmentColValues
                                            ?.tba_eprescription_follow_up?.columns
                                            ?.txt_referral_notes
                                            ?.column_display_name_1
                                        }
                                        autoComplete="off"
                                        disabled={checkIsFinal}
                                      ></InputRF>
                                    </Grid>
                                  )}
                              </Grid>

                              <Grid container xs={12} spacing={2}>

                                {(segmentColValues?.tba_eprescription_follow_up?.tab_visibility) && (
                                  <Grid xs={12}>
                                    <AutoCompleteInputBox
                                      key={'json_follow_notes'}
                                      label={segmentColValues?.tba_eprescription_follow_up?.columns?.atc_follow_up_notes?.column_display_name_1 ?? "Follow"}
                                      selectedMode={IUserInputMethod.TRIBUTE}
                                      For={"json_follow_notes"}
                                      selectedValue={json_follow_notes as ""}
                                      toggleDisabled={true}
                                      onBlur={onEPrescriptionInputBoxChange}
                                      toolbarHide={checkIsFinal}
                                      list={[]}
                                      toggleHide={true}
                                    >
                                    </AutoCompleteInputBox>
                                  </Grid>
                                )}

                                <Grid xs={12} sm={1.3}>
                                  <FormLabelAT>
                                    {
                                      segmentColValues
                                        ?.tba_eprescription_follow_up?.columns
                                        ?.lib_eprescription_follow_up
                                        ?.column_display_name_1
                                    }
                                  </FormLabelAT>
                                </Grid>

                                <Grid
                                  xs={12}
                                  sm={1.5}
                                  sx={{
                                    visibility:
                                      json_prescription_details?.Follow_Up_unit !==
                                        "SOS"
                                        ? "visible"
                                        : "hidden",
                                  }}
                                >
                                  <InputRF
                                    name="followUpValue"
                                    inputMode="numeric"
                                    disabled={checkIsFinal}
                                    type="number"
                                    sx={{
                                      height: "100%",
                                      width: "50px",
                                      borderRadius: "4px",
                                      ...removeInputSpinner,
                                    }}
                                  ></InputRF>
                                </Grid>

                                <Grid xs={12} sm={4}>
                                  <ToggleButtonGroup
                                    size={"sm"}
                                    value={
                                      (json_prescription_details?.Follow_Up_unit as unknown) as string
                                    }
                                    variant="outlined"
                                    color="primary"
                                    sx={{
                                      height: "24.8px",
                                    }}
                                    onChange={(event, newValue) => {
                                      if (
                                        checkIsFinal === false ||
                                        flag === "IPD" || ref === "PRS"
                                      ) {
                                        setJson_prescription_details({
                                          ...json_prescription_details,
                                          Follow_Up_unit: (newValue as unknown) as string,
                                        });
                                      }
                                    }}
                                    disabled={checkIsFinal}
                                  >
                                    {FollowUpTypeList?.data?.map(
                                      (item: any, index: number) => (
                                        <Button
                                          key={item.quick_code_value_id}
                                          value={item.value}
                                          sx={{
                                            borderRadius: "4px",
                                          }}
                                        >
                                          {item.description}
                                        </Button>
                                      )
                                    )}
                                  </ToggleButtonGroup>
                                </Grid>

                                <Grid
                                  xs={12}
                                  md={4}
                                  sx={{
                                    display: "flex",
                                    justifyContent: "center",
                                    visibility:
                                      json_prescription_details?.Follow_Up_unit !==
                                        "SOS"
                                        ? "visible"
                                        : "hidden",
                                  }}
                                >
                                  <Tooltip
                                    arrow
                                    title={
                                      "Expected visit date is dependent on  e-prescription last save date ( If last save date is blank then current date will be use as last save date )"
                                    }
                                  >
                                    <Typography
                                      sx={{
                                        color: "#008080",
                                      }}
                                      startDecorator={
                                        <InfoIcon
                                          color={"success"}
                                          sx={{
                                            ...iconSize_17px,
                                            color: "#008080",
                                          }}
                                        />
                                      }
                                      fontSize={"13px"}
                                    >
                                      Expected visit date :{" "}
                                      <strong>
                                        {followUpExpectedDate() ?? ""}
                                      </strong>
                                    </Typography>
                                  </Tooltip>
                                </Grid>

                                <Grid
                                  justifyContent="flex-end"
                                  xs={12}
                                  sx={{
                                    display: "flex",
                                    justifyContent: "center",
                                    '& .MuiBox-root': {
                                      justifyContent: 'center'
                                    }
                                  }}
                                  mt={"10px"}
                                >
                                  {(Number(patient_encounter_id ?? 0) > 0 || Number(booking_id ?? 0) > 0) && (
                                    <CustomButtonSet
                                      isSaving={isSaving}
                                      isPrinting={isPrinting}
                                      isFinalize={bookingStatus?.isFinal === true}
                                      isFinal={checkIsFinal}
                                      onHandleNewCick={onHandleNewCick}
                                      isNewVisible={flag === "IPD" || ref === "PRS"}
                                      isBottom={true}
                                      isPrintButtonVisible={
                                        json_prescription_details.prescription_detail_id !=
                                        undefined &&
                                        json_prescription_details?.prescription_detail_id >
                                        0
                                      }
                                      validateEPrescrtionData={
                                        validateEPrescrtionData
                                      }
                                      bookingId={bookingDetails?.booking_id ?? 0}
                                      patient_encounter_id={
                                        patient_encounter_id ?? 0
                                      }
                                      prescription_detail_id={
                                        prescription_detail_id ?? 0
                                      }
                                      report_code={
                                        prescriptionSetupList?.report_code
                                      }
                                      prescription_code={
                                        prescriptionSetupList?.prescription_code
                                      }
                                      flag={(flag && flag !== "" ? flag : billTypeTypeWatch) ?? "OPD"}
                                      onHandleEditClick={onHandleEditClick}
                                      prescriptionDetailsId={json_prescription_details?.prescription_detail_id ?? 0}
                                      permission={getPermission}
                                      handleOnAbhaLink={handleOnAbhaLink}
                                      isAbha={isAbha}
                                      isShowAbhaLinkButon={getProfileValue.isShowAbhaLinkButon}
                                      action={action}
                                    ></CustomButtonSet>
                                  )}


                                </Grid>
                              </Grid>
                            </Grid>
                          </LayoutSet2>
                        </Grid>
                      )}
                  </Grid>
                </Stack>

                {(flag === "IPD" || ref === "PRS") && gFlag !== "HISTORY_ALL" && (
                  <NavigatorContainer
                    formControlSx={{
                      minWidth: "230px",
                      width: "230px",
                    }}
                  >
                    <Eprescription_navigator_sgm
                      ref={navigatorRef}
                      onHandleINavigatorClick={onHandleINavigatorClick}
                      patient_encounter_id={patient_encounter_id ?? 0}
                      prescription_detail_id={prescription_detail_id ?? 0}
                    ></Eprescription_navigator_sgm>
                  </NavigatorContainer>
                )}
              </Stack>
            )}
        </React.Fragment>
      </Box>
    </FormProvider>
  );
};
export default React.memo(EPrescriptionBox);
EPrescriptionBox.displayName = "EPrescriptionBox";
