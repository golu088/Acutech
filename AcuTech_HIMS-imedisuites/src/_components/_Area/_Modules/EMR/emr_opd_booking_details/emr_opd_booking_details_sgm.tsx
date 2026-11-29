import * as React from "react";
import {
  Avatar,
  Box,
  Grid,
  Stack,
  Tooltip,
  Typography,
  Button,
  Card,
  CardActions,
  CardContent,
  Alert,
  IconButton,
  Modal,
  ModalOverflow,
  ModalDialog,
  ModalClose,
  ButtonGroup,
  Divider,
  Dropdown,
  ListItemDecorator,
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
} from "@mui/joy";
import { v4 as uuidv4 } from "uuid";
import { useQuery } from "@tanstack/react-query";
import {
  ColDef,
  FilterChangedEvent,
  GetRowIdParams,
  ICellRendererParams,
  ILoadingCellRendererParams,
} from "ag-grid-community";
import { AgGridReact } from "ag-grid-react";
import { GetUserOPDHelpDeskEP } from "@acutech_WEP_GLOBAL/HCS/hcs_helpdeskWEB/hcs_helpdeskWEB";
import { GlobalDateFormat, GlobalDateTimeFormat, maskValue, openTargetUrl } from "@acutech_utils/appConstants";
import { format, parseISO } from "date-fns";
import { IStatusValues } from "@acutech_WEP_GLOBAL/SYM/SYM_StatusWEB/ISYM_StatusWEB";
import { GetStatusValueEP } from "@acutech_WEP_GLOBAL/SYM/SYM_StatusWEB/SYM_StatusWEB";
import MedicationIcon from "@mui/icons-material/Medication";
import ScienceIcon from "@mui/icons-material/Science";
import MedicalServicesIcon from "@mui/icons-material/MedicalServices";
import DownloadIcon from "@mui/icons-material/Download";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import { Print } from "@mui/icons-material";
import {
  containerSpacing1CSS,
  containerSpacing2CSS,
} from "@acutech_appearance/customStyle";
import {
  IUpdateAppointmentStatusEP,
  UpdateAppointmentStatusEP,
} from "@acutech_WEP_GLOBAL/EMR/emr_appointmentWEB/emr_appointmentWEB";
import { toast } from "react-toastify";
import Emr_opd_booking_filter_sgm from "./emr_opd_booking_filter_sgm";
import {
  IGetUserOPDHelpDeskEP,
  IHelpDesh1OPDDefValue,
} from "@acutech_modules/HCS/hcs_user_help_desk/Ihcs_user_help_desk";
import { IEmrOpdBookFormTab } from "./iemr_opd_booking_details";
import VaccinesIcon from "@mui/icons-material/Vaccines";
import AssignmentIcon from "@mui/icons-material/Assignment";
import SelfImprovementIcon from "@mui/icons-material/SelfImprovement";
import MonitorHeartIcon from "@mui/icons-material/MonitorHeart";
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
import { iconSize_15px } from "@acutech_appearance/iconSize";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import { agGridThemeAT } from "@acutech_appearance/agGridThemes";
import Emr_opd_booking_bill_convert from "./emr_opd_booking_bill_convert";
import { IGetProfileValuesEP, IGetSystemProfileValuesEP } from "@acutech_WEP_GLOBAL/SYM/sym_profilesWEB/Isym_profilesWEB";
import { GetProfileValuesEP, GetSystemProfileValuesEP } from "@acutech_WEP_GLOBAL/SYM/sym_profilesWEB/sym_profilesWEB";
import Emr_patient_health_document_section from "../emr_patient_health_document/emr_patient_health_document_section";
import Emr_patient_wellness_record_section from "../emr_patient_wellness_record/emr_patient_wellness_record_section";
import Emr_patient_immunizations_section from "../emr_patient_immunizations/emr_patient_immunizations_section";
import PatientVitalPopupBox from "../emr_patient_vitals/PatientVitalPopupBox";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";
import ABDMLabelAT from "@acutech_lib/ABDMLabelAT";
import PatientChipAT from "@acutech_lib/PatientChipAT";
import { IPermissionData } from "@acutech_WEP_GLOBAL/SYM/sym_user_permissionsWEB/Isym_user_permissionsWEB";
import ClickAwayListener from "react-click-away-listener";
import MedicalHistoryPopupBox from "@acutech_modules/EMR/emr_patient_medical_history/MedicalHistoryPopupBox";
import InvestigationPopup from "@acutech_modules/EMR/emr_patient_investigations/InvestigationPopup";
import { btoaImplementation, downloadPdf } from "@acutech_utils/appConstants"; // maskValue/openTargetUrl wale existing import mein hi ye do add kar sakte ho
import { GetEPrescriptionPrintEP } from "@acutech_WEP/Report/EMR/emr_eprescription_printWEB/emr_eprescription_printWEB";
import { GetPrescriptionSetupEP } from "@acutech_WEP_FORMS/EMR/emr_prescriptionWEB/emr_prescriptionWEB";
import SupervisedUserCircleIcon from "@mui/icons-material/SupervisedUserCircle";
import HistoryIcon from "@mui/icons-material/History";
import Msm_primary_complain_diagn_popup from "@acutech_modules/MSM/AppointmentList/msm_primary_complain_diagn_popup";
import { GetOPDTicketDetailReportEP } from "@acutech_WEP/Report/EMS/ems_employee_service_booking_reportWEB/ems_employee_service_booking_reportWEB";
import { BackdropContextType, useBackdrop } from "@acutech_LAYOUTS/BackdropProvider";

const PROFILE_VALUE_KEYS = [
  "ORG_DEFAULT_PRIMARY_CUSTOMER_TYPE_CODE",
  "ORG_DEFAULT_PRIMARY_CUSTOMER_CODE",
  "ORG_DEFAULT_PRIMARY_CASH_PRICE_CODE",
  "ORG_DEFAULT_PRIMARY_REFERED_BY_TYPE_CODE",
  "ORG_DEFAULT_PRIMARY_REFERED_BY_CODE",
  "REG_REGISTRATION_CHARGE",
  "BMS_ALLOW_OPD_CONSULTATION_BOOKING_WITHOUT_SETUP"
];

const columnPaddding = { paddingLeft: 4, paddingRight: 4 };

interface IModalProps {
  isComplainPopupVisible: boolean;
  isMedicalHisPopupVisible: boolean;
  isInvestigationPopupVisible: boolean;
  isVitalPopupVisible: boolean;
  data?: IGetUserOPDHelpDeskEP;
}

type Status = "Booked" | "Checked-In" | "Visited" | "Cancelled";

interface StatusTransitions {
  [key: string]: Status[];
}


const OPDBillingNumberCellRenderer = (params: ICellRendererParams) => {
  const billingNumber = params?.data?.billing_number ?? "";
  const billingHeaderId = params?.data?.billing_header_id ?? 0;
  const patientId = params?.data?.patient_visitor_details?.patient_id ?? 0;

  const billingPermission =
    params?.context?.billingPermission as IPermissionData | undefined;

  const canView =
    billingPermission?.view_allowed === true && billingHeaderId > 0;

  const targetUrl =
    `/BMS/bms_billing?bill_type=OPD&billing_header_id=${billingHeaderId}&patient_id=${patientId}`;

  if (!canView) {
    return (
      <span style={{ display: "block", width: "100%", cursor: "default" }}>
        {billingNumber}
      </span>
    );
  }

  return (
    <span
      title="Click To View Billing Page."
      style={{ display: "block", width: "100%", color: "#008080", cursor: "pointer" }}
      onClick={(event) => {
        event.stopPropagation();
        openTargetUrl(targetUrl, false);
      }}
      onContextMenu={(event) => {
        event.preventDefault();
        event.stopPropagation();
        openTargetUrl(targetUrl, true);
      }}
    >
      {billingNumber}
    </span>
  );
};

const AdvanceBookingNumberCellRenderer = (params: ICellRendererParams) => {
  const advanceBookingNumber = params?.data?.advance_booking_number ?? "";
  const advanceBookingId = params?.data?.advance_booking_id ?? 0;

  const advBookingPermission =
    params?.context?.advBookingPermission as IPermissionData | undefined;

  const canView =
    advBookingPermission?.view_allowed === true && advanceBookingId > 0;

  const targetUrl =
    `/EMR/emr_opd_advance_booking` +
    `?advance_booking_id=${advanceBookingId}` +
    `&advance_booking_number=${encodeURIComponent(advanceBookingNumber)}`;

  if (!canView) {
    return (
      <span style={{ display: "block", width: "100%", cursor: "default" }}>
        {advanceBookingNumber}
      </span>
    );
  }

  return (
    <span
      title="Click To View Advance Booking Page."
      style={{
        display: "block",
        width: "100%",
        color: "#008080",
        cursor: "pointer",
      }}
      onClick={(event) => {
        event.stopPropagation();
        openTargetUrl(targetUrl, false);
      }}
      onContextMenu={(event) => {
        event.preventDefault();
        event.stopPropagation();
        openTargetUrl(targetUrl, true);
      }}
    >
      {advanceBookingNumber}
    </span>
  );
};



const statusTransitions: StatusTransitions = {
  Booked: ["Checked-In", "Cancelled"],
  "Checked-In": ["Cancelled", "Visited"],
};

const StatusButton = React.memo(
  ({
    x,
    data,
    onHandleUpdateSuccess,
    rowIndex,
    statusVal,
  }: {
    x: IStatusValues;
    data: IGetUserOPDHelpDeskEP;
    onHandleUpdateSuccess: () => void;
    rowIndex: number | null;
    statusVal: string;
  }) => {
    const [isLoading, setIsLoading] = React.useState(false);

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

    const onHandleClick = async () => {
      try {
        setIsLoading(true);
        const vResData = {
          booking_id: data?.service_booking_id,
          status_id: x?.id,
          calendar_value_id: data?.calendar_value_id,
        };
        const vObj: IUpdateAppointmentStatusEP = {
          json_book_details: JSON.stringify([vResData]),
          status: true,
        };

        const res = await UpdateAppointmentStatusEP(vObj);
        if (res) {
          const action = res?.action;
          toast[action as "success"](res?.title);
          if (res?.action === "success") {
            onHandleUpdateSuccess && onHandleUpdateSuccess();
          } else {
            setIsLoading(false);
          }
        }
      } catch (error) {
        setIsLoading(false);
        toast.error("Something went wrong. Please try again");
      }
    };

    const text =
      x?.code === "Checked_In"
        ? "Check-In"
        : x?.code === "CANCEL"
          ? "Cancel"
          : x?.value;

    return (
      <React.Fragment>
        <Button
          ref={
            segmentProperty.removeIndex === rowIndex ? refs.setReference : null
          }
          variant="solid"
          color={x?.valuecolor as "success"}
          loading={isLoading}
          onClick={() => {
            if (x?.code === "CANCEL") {
              setSegmentProperties((prev) => ({
                ...prev,
                isDeletePopoverVisible: true,
                removeIndex: rowIndex ?? 0,
              }));
            } else {
              onHandleClick();
            }
          }}
          sx={{
            marginRight: "8px",
            backgroundColor: x?.valuecolor,
            padding: "0px 4px",
            fontSize: "11px",
          }}
        >
          {text}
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
                        Are you sure you want to Cancel?
                      </Alert>
                    </CardContent>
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
                      onClick={() => {
                        setSegmentProperties((prev) => ({
                          ...prev,
                          isDeletePopoverVisible: false,
                          removeIndex: 0,
                        }));
                      }}
                      startDecorator={<CloseIcon sx={{ ...iconSize_15px }} />}
                    >
                      No
                    </Button>
                    <Button
                      size="sm"
                      onClick={() => {
                        setSegmentProperties((prev) => ({
                          ...prev,
                          isDeletePopoverVisible: false,
                          removeIndex: 0,
                        }));
                        onHandleClick();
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
  },
);
export interface ISplitButtonGroup {
  bookingId: number;
  patient_encounter_id: number;
  prescription_detail_id: number;
  flag: string;
  fileName: string;
  department_id: number;
  doctor_id: number;
  billingHeaderId: number;
  patient_id: number;
  backdrop: BackdropContextType;
}

const SplitButtonGroup = React.memo(
  ({
    bookingId,
    patient_encounter_id,
    prescription_detail_id,
    flag,
    fileName,
    department_id,
    doctor_id,
    billingHeaderId,
    patient_id,
    backdrop
  }: ISplitButtonGroup) => {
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
      [],
    );

    const handleClose = React.useCallback(() => {
      setSegmentProperties((prev) => ({ ...prev, isPrintPopupOpen: false }));
    }, []);

    const getPrescriptionSetUpDetails = async ({
      booking_id,
      doctor_id,
      department_id,
    }: {
      booking_id: number;
      doctor_id: number;
      department_id: number;
    }) => {
      let resData = {
        prescription_code: "",
        report_code: "",
      };

      try {
        const res = await GetPrescriptionSetupEP(
          Number(booking_id ?? 0),
          Number(doctor_id ?? 0),
          Number(department_id),
          true,
          5,
          1,
        );
        resData = {
          prescription_code: res?.data?.prescription_code ?? "",
          report_code: res?.data?.report_code ?? "",
        };
      } catch (error) {
        toast.error(
          "An error occurred while getting the prescription setup. Please try again.",
        );
      }
      return resData;
    };

    const getUrl = async () => {
      const prescriptionDetails = await getPrescriptionSetUpDetails({
        booking_id: bookingId,
        doctor_id: doctor_id,
        department_id: department_id,
      });

      console.log("prescriptionDetails-", prescriptionDetails);

      let Pdfdata = await GetEPrescriptionPrintEP({
        booking_id: bookingId ?? 0,
        flag: flag,
        prescription_detail_id: prescription_detail_id ?? 0,
        patient_encounter_id: patient_encounter_id ?? 0,
        installation_id: 1,
        org_id: 5,
        web_page_url: window.location.pathname.substring(1),
        report_code: prescriptionDetails?.report_code ?? "",
        prescription_id: 0,
        argument_one: prescriptionDetails?.prescription_code ?? "",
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

    const onHandlePrintTokenClick = async () => {
      try {
        setSegmentProperties((prev) => ({ ...prev, isLoading: true }));

        const res = await GetOPDTicketDetailReportEP({
          web_page_url: "BMS/bms_opd_billing",
          billing_header_id: billingHeaderId ?? 0,
          report_code: "OPD_TICKET_PRINT",
          flag: "OPD",
          status: true,
          org_id: 5,
          installation_id: 1,
          patient_encounter_id: patient_encounter_id ?? 0,
          patient_id: patient_id ?? 0,
        });

        let url = URL.createObjectURL(res.body as Blob);
        const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);

        if (isMobile) {
          window.open(url, "_blank");
        } else {
          const printJS = await import("print-js").then((mod) => mod.default);
          printJS({ printable: url, type: "pdf" });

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
          marginTop: "-2px",
          marginLeft: "17px",
        }}
        aria-label="split button"
      >
        <IconButton
          title="Print Prescription"
          variant="outlined"
          size="sm"
          loading={segmentProperty?.isLoading ?? false}
          onClick={() => {
            onHandlePrintClick();
          }}
          sx={{
            padding: "1px 5px",
            minHeight: "unset",
            height: "23px",
          }}
        >
          <Print
            sx={{
              fontSize: "19px",
            }}
          />
        </IconButton>

        <Dropdown
          open={segmentProperty?.isPrintPopupOpen}
          onOpenChange={handleOpenChange}
        >
          <MenuButton
            size="sm"
            data-last-child
            variant="outlined"
            sx={{
              padding: "1px 2px",
              minHeight: "unset",
              height: "23px",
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
                  Print Prescription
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
                  Download Prescription
                </MenuItem>

                <Divider></Divider>

                <MenuItem
                  title="Print Token"
                  sx={{
                    height: "21px",
                  }}
                  onClick={(event) => {
                    onHandlePrintTokenClick();
                  }}
                >
                  <ListItemDecorator>
                    <Print fontSize="small"></Print>
                  </ListItemDecorator>{" "}
                  Print Token
                </MenuItem>

              </MenuList>
            </ClickAwayListener>
          </Menu>
        </Dropdown>
      </ButtonGroup>
    );
  },
);
SplitButtonGroup.displayName = "SplitButtonGroup";

const ActionCellRenderer = (
  params: ICellRendererParams,
  onHandleUpdateSuccess: () => void,
) => {
  const statusList: IStatusValues[] = params?.colDef?.cellEditorParams
    ?.children as IStatusValues[];
  const statusVal = params?.data?.status_value;

  const isBillCreated = Boolean(params?.data?.is_bill_created);

  const filteredValueList = React.useMemo(() => {
    const filteredDataKey = statusTransitions[statusVal] || [];

    let res = [];

    if (!isBillCreated) {
      res = statusList.filter(
        (item: IStatusValues) => item?.value === "Cancelled",
      );
    } else {
      res =
        filteredDataKey &&
        statusList &&
        statusList.filter((item: IStatusValues) =>
          filteredDataKey?.includes(item?.value as Status),
        );
    }
    return res;
  }, [statusList, statusVal, isBillCreated]);

  console.log("filteredDataKey-", isBillCreated, "---", filteredValueList);

  const isBookedCheckedIn =
    statusVal === "Booked" || statusVal === "Checked-In";

  return (
    <Box
      sx={{
        paddingTop: "2px",
        paddingBottom: "0px",
        display: "flex",
        justifyContent: "left",
      }}
    >
      {isBookedCheckedIn !== true ? (
        <React.Fragment>
          <Typography
            sx={{
              color:
                statusVal === "Visited"
                  ? "green"
                  : statusVal === "Cancelled"
                    ? "red"
                    : undefined,
              fontWeight: "bold",
              fontSize: "11.5px",
              marginTop: "3px",
              marginLeft: "8px",
            }}
          >
            {params?.data?.STATUS ?? ""}
          </Typography>
        </React.Fragment>
      ) : (
        <React.Fragment>
          {filteredValueList &&
            filteredValueList?.map((x: IStatusValues) => {
              return (
                <StatusButton
                  key={x?.id}
                  data={params?.data}
                  x={x}
                  onHandleUpdateSuccess={onHandleUpdateSuccess}
                  rowIndex={params?.node?.rowIndex}
                  statusVal={statusVal}
                ></StatusButton>
              );
            })}
        </React.Fragment>
      )}
    </Box>
  );
};

const ConvertToBillButton = ({
  row,
  onClick,
}: {
  row: IGetUserOPDHelpDeskEP;
  onClick: (row: IGetUserOPDHelpDeskEP) => void;
}) => {
  if (!row?.is_advanced_booking_only) return null;

  return (
    <Button
      size="sm"
      color="primary"
      variant="solid"
      sx={{ fontSize: "11px", px: 1 }}
      onClick={(e) => {
        e.stopPropagation();
        onClick(row);
      }}
    >
      Convert To Bill
    </Button>
  );
};

interface IButtonList {
  button_code: string;
  button_name: string;
  button_tooltip: string;
}

const ActionCellRender = React.memo(
  ({
    params,
    handleClickOpenVitalListBox,
    department_id,
    gridRef,
    handleClickImmunizationsListBox,
    handleClickWellnessListBox,
    handleClickhealthDocumentListBox,
    handleClickComplainDiagnosis,
    handleClickOpenMedicalHistoryBox,
    handleClickOpenInvestigationListBox,
    backdrop
  }: {
    params: ICellRendererParams<IGetUserOPDHelpDeskEP>;
    department_id: number;
    gridRef: any;
    handleClickImmunizationsListBox: (params: ICellRendererParams) => void;
    handleClickWellnessListBox: (params: ICellRendererParams) => void;
    handleClickhealthDocumentListBox: (params: ICellRendererParams) => void;
    handleClickComplainDiagnosis: (params: ICellRendererParams) => void;
    handleClickOpenMedicalHistoryBox: (params: ICellRendererParams) => void;
    handleClickOpenVitalListBox: (params: ICellRendererParams) => void;
    handleClickOpenInvestigationListBox: (params: ICellRendererParams) => void;
    backdrop: BackdropContextType;
  }) => {
    const data = params?.data;

    const isSaved = Boolean(params?.data?.saved_status?.is_saved ?? false);

    const isVitalSaved = Boolean(
      params?.data?.saved_status?.is_vital_saved ?? false,
    );

    const isImmunizationsSaved = Boolean(
      params?.data?.saved_status?.is_immunizations_saved ?? false,
    );
    const iswellnessSaved = Boolean(
      params?.data?.saved_status?.is_wellness_saved ?? false,
    );
    const ishealthDocumentSaved = Boolean(
      params?.data?.saved_status?.is_healthDocument_saved ?? false,
    );

    const isMedicalHistorySaved = Boolean(
      params?.data?.saved_status?.is_medical_history_saved ?? false,
    );

    const isInvestigationSaved = Boolean(
      params?.data?.saved_status?.is_investigation_saved ?? false,
    );


    const openOpenVisitHistory = (params: ICellRendererParams) => {
      window.open(
        `/EMR/emr_patient_visit_history?Registration_no=${params.data?.patient?.SSN}`,
      );
    };

    const profileValue = (params?.colDef?.cellEditorParams?.children ??
      []) as IGetSystemProfileValuesEP[];

    const filteredData = React.useMemo(() => {
      const vData =
        profileValue &&
        profileValue?.find(
          (x: IGetSystemProfileValuesEP) =>
            x?.system_profile_name === "EMR_APPOINTMENT_LIST_FIRST_BUTTONS",
        );

      const res =
        vData?.profile_defined_value ?? vData?.profile_default_value ?? "";

      return res && res !== "" && (JSON.parse(res) as IButtonList[]);
    }, [profileValue]);

    console.log("EMR_APPOINTMENT_LIST_FIRST_BUTTONS-", filteredData);

    return (
      <Box sx={{ marginTop: "4px", display: "flex", flexDirection: "row" }}>
        {filteredData &&
          (params?.data?.service_booking_id ?? 0) > 0 &&
          filteredData?.map((x: IButtonList) => {
            if (x?.button_code === "VISIT_HISTORY") {
              return (
                <Tooltip
                  arrow
                  title={x?.button_tooltip}
                  sx={{ mx: 0.5 }}
                  key={x?.button_code}
                >
                  <IconButton
                    onClick={() => {
                      openOpenVisitHistory(params);
                    }}
                    sx={{ mt: "-6px" }}
                  >
                    <HistoryIcon
                      color={"primary"}
                      sx={{
                        fontSize: "23px",
                      }}
                    />
                  </IconButton>
                </Tooltip>
              );
            } else if (x?.button_code === "COMPLAIN_DIAGNOSIS") {
              return (
                <Tooltip
                  arrow
                  title={x?.button_tooltip}
                  sx={{ mx: 0.5 }}
                  key={x?.button_code}
                >
                  <IconButton
                    onClick={() => {
                      handleClickComplainDiagnosis(params);
                    }}
                    sx={{ mt: "-6px" }}
                  >
                    <SupervisedUserCircleIcon
                      color={"primary"}
                      sx={{
                        fontSize: "23px",
                      }}
                    />
                  </IconButton>
                </Tooltip>
              );
            } else if (x?.button_code === "MEDICAL_HISTORY") {
              return (
                <Tooltip
                  arrow
                  title={x?.button_tooltip}
                  sx={{ mx: 0.5 }}
                  key={x?.button_code}
                >
                  <IconButton
                    onClick={() => handleClickOpenMedicalHistoryBox(params)}
                    sx={{ mt: "-6px" }}
                  >
                    <MedicalServicesIcon
                      fontSize="small"
                      color={
                        isMedicalHistorySaved === true ? "success" : "primary"
                      }
                    />
                  </IconButton>
                </Tooltip>
              );
            } else if (x?.button_code === "VITAL") {
              return (
                <Tooltip
                  arrow
                  title={x?.button_tooltip}
                  sx={{ mx: 0.5 }}
                  key={x?.button_code}
                >
                  <IconButton
                    onClick={() => handleClickOpenVitalListBox(params)}
                    sx={{ mt: "-6px" }}
                  >
                    <MonitorHeartIcon
                      color={isVitalSaved === true ? "success" : "primary"}
                      fontSize="small"
                    />
                  </IconButton>
                </Tooltip>
              );
            }
            else if (x?.button_code === "INVESTIGATION") {
              return (
                <Tooltip
                  arrow
                  title={x?.button_tooltip}
                  sx={{ mx: 0.5 }}
                  key={x?.button_code}
                >
                  <IconButton
                    onClick={() => handleClickOpenInvestigationListBox(params)}
                    sx={{ mt: "-6px" }}
                  >
                    <ScienceIcon
                      color={
                        isInvestigationSaved === true ? "success" : "primary"
                      }
                    />
                  </IconButton>
                </Tooltip>
              );
            } else if (x?.button_code === "EPRESCRIPTION") {
              return (
                <Tooltip
                  title={x?.button_tooltip}
                  sx={{ mx: 0.5 }}
                  key={x?.button_code}
                >
                  <IconButton
                    onClick={() => {

                      const docDepartmentId = params?.data?.department_id;

                      window.open(
                        `/EMR/Eprescription?booking_id=${params.data?.booking_id
                        }&doctor_id=${params.data?.employee_id
                        }&flag=OPD&department_id=${docDepartmentId ??
                        0}&is_final=${btoaImplementation(
                          false,
                        )}&prescription_detail_id=${params?.data
                          ?.prescription_detail_id ?? 0}`,
                      );

                    }}
                    sx={{ mt: "-6px" }}
                  >
                    <MedicationIcon
                      color={isSaved === true ? "success" : "primary"}
                    />
                  </IconButton>
                </Tooltip>
              );
            }
            else if (x?.button_code === "IMMUNIZATIONS") {
              return (
                <Tooltip
                  arrow
                  title={x?.button_tooltip}
                  sx={{ mx: 0.5 }}
                  key={x?.button_code}
                >
                  <IconButton
                    onClick={() => handleClickImmunizationsListBox(params)}
                    sx={{ mt: "-6px" }}
                  >
                    <VaccinesIcon
                      color={
                        isImmunizationsSaved === true ? "success" : "primary"
                      }
                    // fontSize="small"
                    />
                  </IconButton>
                </Tooltip>
              );
            } else if (x?.button_code === "WELLNESS") {
              return (
                <Tooltip
                  arrow
                  title={x?.button_tooltip}
                  sx={{ mx: 0.5 }}
                  key={x?.button_code}
                >
                  <IconButton
                    onClick={() => handleClickWellnessListBox(params)}
                    sx={{ mt: "-6px" }}
                  >
                    <SelfImprovementIcon
                      color={iswellnessSaved === true ? "success" : "primary"}
                    //fontSize="small"
                    />
                  </IconButton>
                </Tooltip>
              );
            } else if (x?.button_code === "HEALTH_DOCUMENT") {
              return (
                <Tooltip
                  arrow
                  title={x?.button_tooltip}
                  sx={{ mx: 0.5 }}
                  key={x?.button_code}
                >
                  <IconButton
                    onClick={() => handleClickhealthDocumentListBox(params)}
                    sx={{ mt: "-6px" }}
                  >
                    <AssignmentIcon
                      color={
                        ishealthDocumentSaved === true ? "success" : "primary"
                      }
                    //fontSize="small"
                    />
                  </IconButton>
                </Tooltip>
              );
            } else if (
              x?.button_code === "SPLIT_BUTTON_GROUP" &&
              isSaved === true
            ) {
              return (
                <Stack key={x?.button_code}
                >
                  <SplitButtonGroup
                    bookingId={data?.booking_id ?? 0}
                    patient_encounter_id={data?.patient_encounter_id ?? 0}
                    prescription_detail_id={data?.prescription_detail_id ?? 0}
                    flag={"OPD"}
                    doctor_id={data?.doctor_details?.doctor_id ?? 0}
                    department_id={data?.doctor_details?.department_id ?? 0}
                    fileName={data?.file_name ?? "eprescription_" + uuidv4()}
                    billingHeaderId={data?.billing_header_id ?? 0}
                    patient_id={data?.patient_visitor_details?.patient_id ?? 0}
                    backdrop={backdrop}
                  ></SplitButtonGroup>
                </Stack>
              );
            }
          })}
      </Box>
    );
  },
);
interface IProps {
  segmentColValues: IEmrOpdBookFormTab | undefined;
  billingPermission?: IPermissionData;
  advBookingPermission?: IPermissionData;
}

const ARROW_WIDTH = 15;
const ARROW_HEIGHT = 10;

const Emr_opd_booking_details_sgm = ({ segmentColValues, billingPermission,
  advBookingPermission, }: IProps) => {
  const columns = segmentColValues?.tab_table_view?.columns;

  const [filteredCount, setFilteredCount] = React.useState(0);
  const [filterText, setFilterText] = React.useState("");
  const [immunizations, setimmunizations] = React.useState({
    isShowing: false,
  });

  const backdrop = useBackdrop();

  const gridContext = React.useRef({
    billingPermission,
    advBookingPermission,
  });

  const [wellness, setWellness] = React.useState({
    isShowing: false,
  });
  const [healthDocument, setHealthDocument] = React.useState({
    isShowing: false,
  });
  const [selectedBooking, setselectedBooking] = React.useState<
    ICellRendererParams
  >();

  const { userPermission } = useCheckAuthentication(
    "EMR/emr_patient_health_document",
  );
  const { userPermission: wellnessUserPermission } = useCheckAuthentication(
    "EMR/emr_patient_wellness",
  );
  const { userPermission: immunizationUermission } = useCheckAuthentication(
    "EMR/emr_patient_immunizations",
  );

  const [modalProps, setModalProps] = React.useState<IModalProps>({
    isComplainPopupVisible: false,
    isInvestigationPopupVisible: false,
    isMedicalHisPopupVisible: false,
    isVitalPopupVisible: false,
  });


  const [filterData, setFilterData] = React.useState<IHelpDesh1OPDDefValue>();
  const gridRef = React.useRef<AgGridReact<IGetUserOPDHelpDeskEP>>(null);
  const [
    convertBillRow,
    setConvertBillRow,
  ] = React.useState<IGetUserOPDHelpDeskEP | null>(null);

  const openConvertBillModal = (row: IGetUserOPDHelpDeskEP) => {
    setConvertBillRow(row);
  };

  const closeConvertBillModal = () => {
    setConvertBillRow(null);
  };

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


  const { data: statusList } = useQuery<IStatusValues[]>({
    queryKey: ["Ems_opd_booking_details_sgm_filter", "GetStatusValueEP"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      let res = await GetStatusValueEP("Appointment");
      let vResBody = res.data?.map(function (x: IStatusValues) {
        if ([2, 3, 5, 4].includes(x.sequence_number ?? 0)) {
          x.disabled = true;
        } else {
          x.disabled = false;
        }
        return x;
      });

      return vResBody as IStatusValues[];
    },
  });

  const handleClickImmunizationsListBox = (params: ICellRendererParams) => {
    setselectedBooking(params);
    setimmunizations({ isShowing: true });
  };

  const handleClickWellnessListBox = (params: ICellRendererParams) => {
    setselectedBooking(params);
    setWellness({ isShowing: true });
  };

  const handleClickhealthDocumentListBox = (params: ICellRendererParams) => {
    setselectedBooking(params);

    setHealthDocument({ isShowing: true });
  };

  React.useEffect(() => {
    gridContext.current.billingPermission = billingPermission;
    gridContext.current.advBookingPermission = advBookingPermission;

    gridRef.current?.api?.refreshCells({
      force: true,
      columns: [
        "advance_booking_number",
        "billing_number",
      ],
    });
  }, [billingPermission, advBookingPermission]);


  const {
    isLoading: dataSearching,
    isFetching: isDataFetching,
    data: dataList,
    refetch: refetchMainDataList,
  } = useQuery({
    queryKey: [
      "Emr_opd_booking_details_sgm",
      "GetUserOPDHelpDeskEP",
      filterData,
    ],
    refetchOnWindowFocus: false,
    enabled: filterData != undefined,
    queryFn: async () => {
      const res = await GetUserOPDHelpDeskEP(
        filterData?.ddl_doctor_id ?? "",
        filterData?.ddl_room_display_group_ids?.toString() ?? "",
        filterData?.ddl_room_ids?.toString() ?? "",
        filterData?.ddl_status_ids?.toString() ?? "",
        filterData?.dt_from_date?.toISOString() ?? "",
        filterData?.dt_to_date?.toISOString() ?? "",
        filterData?.txt_search_key ?? "",
        filterData?.ddl_slot_time ?? "",
        `${filterData?.ddl_booking_source ?? "Counter"}`,
        "OPD_BOOKING",
        true,
        5,
        1,
      );
      return res?.data;
    },
  });

  const handleClose = React.useCallback((isRefresh: boolean) => {
    setHealthDocument({
      isShowing: false,
    });
    setimmunizations({
      isShowing: false,
    });
    setWellness({
      isShowing: false,
    });

    onCloseModalAction();

  }, []);
  const getSyatemProfiles = async () => {
    const profileNames = "EMR_APPOINTMENT_LIST_FIRST_BUTTONS";
    const res = await GetSystemProfileValuesEP(profileNames, true);

    if (!res?.data) return;

    setColumnDefs((prev) =>
      prev.map((col) => {
        if (col.field === "Action") {
          return {
            ...col,
            cellEditorParams: {
              ...(col.cellEditorParams || {}),
              children: res.data,
            },
          };
        }
        return col;
      }),
    );
  };


  const handleClickOpenInvestigationListBox = (params: ICellRendererParams) => {
    setselectedBooking(params);
    setModalProps((prev) => ({
      ...prev,
      isInvestigationPopupVisible: true,
      data: params?.data as IGetUserOPDHelpDeskEP,
    }));
  };

  const handleClickOpenMedicalHistoryBox = (params: ICellRendererParams) => {
    setselectedBooking(params);
    setModalProps((prev) => ({
      ...prev,
      isMedicalHisPopupVisible: true,
      data: params?.data as IGetUserOPDHelpDeskEP,
    }));
  };

  const handleClickOpenVitalListBox = (params: ICellRendererParams) => {
    setselectedBooking(params);
    setModalProps((prev) => ({
      ...prev,
      isVitalPopupVisible: true,
      data: params?.data as IGetUserOPDHelpDeskEP,
    }));
  };

  const handleClickComplainDiagnosis = (params: ICellRendererParams) => {
    setModalProps((prev) => ({
      ...prev,
      isComplainPopupVisible: true,
      data: params?.data as IGetUserOPDHelpDeskEP,
    }));
  };

  const handleCloseInvestigation = (isSuccess: boolean) => {
    if (isSuccess) {
      onCloseModalAction();
    }

    setModalProps((prev) => ({
      ...prev,
      isInvestigationPopupVisible: false,
      data: undefined,
    }));
  };

  const handleCloseVital = (isSuccess: boolean) => {
    if (isSuccess) {
      onCloseModalAction();
    }

    setModalProps((prev) => ({
      ...prev,
      isVitalPopupVisible: false,
      data: undefined,
    }));
  };

  const handleCloseMedicialHistory = (isSuccess: boolean) => {
    if (isSuccess) {
      onCloseModalAction();
    }

    setModalProps((prev) => ({
      ...prev,
      isMedicalHisPopupVisible: false,
      data: undefined,
    }));
  };


  const handleCloseComplainDiagnosis = (isSuccess: boolean) => {
    if (isSuccess) {
      onCloseModalAction();
    }

    setModalProps((prev) => ({
      ...prev,
      isComplainPopupVisible: false,
      data: undefined,
    }));
  };

  const onCloseModalAction = () => {

    refetchMainDataList();

  }

  const [columnDefs, setColumnDefs] = React.useState<ColDef[]>([
    {
      headerName: columns?.lbl_sl_no?.column_display_name_1,
      headerTooltip: columns?.lbl_sl_no?.column_tool_tip ?? "",
      hide: columns?.lbl_sl_no?.column_visibility !== true,
      field: "sl_no",
      maxWidth: 45,
      headerComponentParams: { style: columnPaddding },
      valueGetter: (params: any) => params.node.rowIndex + 1,
      cellStyle: { ...columnPaddding, textAlign: "center" },

    },
    {
      headerName: columns?.lbl_action?.column_display_name_1,
      headerTooltip: columns?.lbl_action?.column_tool_tip ?? "",
      hide: columns?.lbl_action?.column_visibility !== true,
      field: "action",
      cellEditorParams: { children: [] },
      width: 120,
      cellStyle: columnPaddding,
      sortable: false,
      cellRendererParams: {
        deferRender: true
      },
      cellRenderer: (params: ICellRendererParams) => {
        if (params?.data?.is_advanced_booking_only === true) {
          return (
            <ConvertToBillButton
              row={params.data}
              onClick={openConvertBillModal}
            />
          );
        }
        return ActionCellRenderer(params, () => {
          setFilterData((prev) => ({ ...prev, uid: uuidv4() }));
        });
      },
    },

    {
      headerName: "Data Entry",
      headerTooltip: "Action",
      field: "Action",
      width: 270,
      cellStyle: columnPaddding,
      cellEditorParams: { children: [] },
      sortable: false,
      cellRendererParams: {
        deferRender: true
      },
      cellRenderer: (params: ICellRendererParams) => {
        return (
          <ActionCellRender
            params={params}
            handleClickOpenVitalListBox={handleClickOpenVitalListBox}
            department_id={0}
            gridRef={gridRef}
            handleClickImmunizationsListBox={handleClickImmunizationsListBox}
            handleClickWellnessListBox={handleClickWellnessListBox}
            handleClickhealthDocumentListBox={handleClickhealthDocumentListBox}
            handleClickComplainDiagnosis={handleClickComplainDiagnosis}
            handleClickOpenInvestigationListBox={handleClickOpenInvestigationListBox}
            handleClickOpenMedicalHistoryBox={handleClickOpenMedicalHistoryBox}
            backdrop={backdrop}
          ></ActionCellRender>
        );
      },
    },
    {
      headerName: columns?.lbl_patient_details?.column_display_name_1,
      headerTooltip: columns?.lbl_patient_details?.column_tool_tip ?? "",
      hide: columns?.lbl_patient_details?.column_visibility !== true,
      cellStyle: columnPaddding,
      cellRendererParams: {
        deferRender: true
      },
      sortable: true,
      comparator: (valueA, valueB, nodeA, nodeB) => {
        const patientA =
          nodeA?.data?.patient?.first_name?.trim()?.toLowerCase() ?? "";

        const patientB =
          nodeB?.data?.patient?.first_name?.trim()?.toLowerCase() ?? "";

        return patientA.localeCompare(patientB);
      },
      cellRenderer: (params: ICellRendererParams) => {
        return (
          <PatientChipAT
            patient_id={params.data?.patient_visitor_details?.patient_id}
            patient={params.data.patient_visitor_details}
          ></PatientChipAT>
        );
      },

      valueGetter: (params) =>
        params?.data?.patient_visitor_details?.patient_visitor_name ?? "",
      width: 270,
    },
    {
      headerName:
        columns?.lbl_cell_phone?.column_display_name_1 ?? "Cell Phone",
      headerTooltip: columns?.lbl_cell_phone?.column_tool_tip ?? "Cell Phone",
      cellStyle: columnPaddding,
      width: 105,
      cellClass: "no-cell-selection",

      cellRendererParams: {
        deferRender: true
      },
      sortable: true,
      comparator: (valueA, valueB, nodeA, nodeB) => {
        const patientA =
          nodeA?.data?.patient_visitor_details?.cell_phone;

        const patientB =
          nodeB?.data?.patient_visitor_details?.cell_phone;

        return patientA.localeCompare(patientB);
      },
      cellRenderer: (params: ICellRendererParams) => {
        const phone = params?.data?.patient_visitor_details?.cell_phone ?? "";
        if (!phone) return "";

        const maskedPhone = maskValue(phone, "mobile");
        return (
          <div
            style={{
              height: "100%",
              display: "flex",
              alignItems: "center",
            }}
          > <ABDMLabelAT maskType="mobile" maskedValue={phone} />
          </div>

        );
      },
    },
    {
      headerName: "Booking Number",
      headerTooltip: "Booking Number",
      field: "booking_number",
      tooltipField: "booking_number",
      cellStyle: columnPaddding,
      width: 110,
      sortable: true,
    },

    {
      headerName: columns?.lbl_booking_date?.column_display_name_1,
      headerTooltip: columns?.lbl_booking_date?.column_tool_tip ?? "",
      hide: columns?.lbl_booking_date?.column_visibility !== true,
      field: "booking_date",
      cellStyle: columnPaddding,
      minWidth: 70,
      maxWidth: 138,

      valueGetter: (params) => {
        try {
          const data = params?.data;
          const bookDate =
            data?.booking_date && data?.booking_date !== ""
              ? format(parseISO(data?.booking_date), GlobalDateTimeFormat())
              : "";
          return bookDate ?? "";
        } catch (error) {
          return "";
        }
      },
      tooltipValueGetter: (params) => {
        try {
          const data = params?.data;
          const appDate =
            data?.booking_date && data?.booking_date !== ""
              ? format(parseISO(data?.booking_date), GlobalDateTimeFormat())
              : "";
          return appDate ?? "";
        } catch (error) {
          return "";
        }
      },
    },

    {
      headerName: "Appt. Date",
      headerTooltip: "Appointment Date",
      hide: columns?.lbl_appointment_date?.column_visibility !== true,
      field: "appointment_date",
      cellStyle: columnPaddding,
      minWidth: 90,
      width: 90,
      sortable: true,

      valueGetter: (params) => {
        try {
          const data = params?.data;
          const appDate =
            data?.appointment_date && data?.appointment_date !== ""
              ? format(parseISO(data?.appointment_date), GlobalDateFormat())
              : "";
          return appDate ?? "";
        } catch (error) {
          return "";
        }
      },
      tooltipValueGetter: (params) => {
        try {
          const data = params?.data;
          const appDate =
            data?.appointment_date && data?.appointment_date !== ""
              ? format(parseISO(data?.appointment_date), GlobalDateTimeFormat())
              : "";
          return appDate ?? "";
        } catch (error) {
          return "";
        }
      },
    },
    {
      headerName: columns?.lbl_slot_time?.column_display_name_1,
      headerTooltip: columns?.lbl_slot_time?.column_tool_tip ?? "",
      hide: columns?.lbl_slot_time?.column_visibility !== true,
      field: "visit_time",
      cellStyle: columnPaddding,
      minWidth: 150,

      tooltipValueGetter: (params) => params?.data?.visit_time ?? "",
    },
    {
      headerName: columns?.lbl_consultant_name?.column_display_name_1,
      headerTooltip: columns?.lbl_consultant_name?.column_tool_tip ?? "",
      hide: columns?.lbl_consultant_name?.column_visibility !== true,
      field: "doctor_name",
      cellStyle: columnPaddding,
      minWidth: 230,

      tooltipValueGetter: (params) => params?.data?.doctor_name ?? "",

    },
    {
      headerName: columns?.lbl_visiting_status?.column_display_name_1,
      headerTooltip: columns?.lbl_visiting_status?.column_tool_tip ?? "",
      hide: columns?.lbl_visiting_status?.column_visibility !== true,
      field: "visiting_status",
      maxWidth: 100,
      cellStyle: { ...columnPaddding, textAlign: "center" },

      valueGetter: (params) => {
        const totaloldbooking = params?.data?.totaloldbooking ?? "";

        let label = "New";
        if (totaloldbooking === 0) {
          label = "New";
        } else if (totaloldbooking > 0) {
          label = "Re-Visit";
        }
        return label;
      },
      tooltipValueGetter: (params) => {
        const totaloldbooking = params?.data?.totaloldbooking ?? "";

        let label = "New";
        if (totaloldbooking === 0) {
          label = "New";
        } else if (totaloldbooking > 0) {
          label = "Previous Visit : " + totaloldbooking;
        }
        return label;
      },
    },
    {
      headerName: columns?.lbl_booking_source?.column_display_name_1,
      headerTooltip: columns?.lbl_booking_source?.column_tool_tip ?? "",
      hide: columns?.lbl_booking_source?.column_visibility !== true,
      field: "booking_source",
      maxWidth: 105,
      cellStyle: { ...columnPaddding, textAlign: "center" },

    },

    {
      headerName: "Counter",
      headerTooltip: "Counter",
      field: "counter",
      maxWidth: 105,
      cellStyle: { ...columnPaddding, textAlign: "center" },

    },

    {
      headerName: columns?.lbl_token_no?.column_display_name_1,
      headerTooltip: columns?.lbl_token_no?.column_tool_tip ?? "",
      field: "token_number",
      maxWidth: 80,
      cellStyle: { ...columnPaddding, textAlign: "center" },


    },

    {
      headerName: "Advance Book. No.",
      headerTooltip: "Advance Booking No.",
      hide: columns?.lbl_advance_booking_no?.column_visibility !== true,
      field: "advance_booking_number",
      tooltipField: "advance_booking_number",
      cellStyle: columnPaddding,

      maxWidth: 120,
      cellRenderer: AdvanceBookingNumberCellRenderer,
      cellRendererParams: {
        deferRender: true
      },
      tooltipValueGetter: (params) =>
        params?.data?.advance_booking_number ?? "",
      loadingCellRenderer: (params: ILoadingCellRendererParams) => (
        params?.data?.advance_booking_number
      )

    },
    {
      headerName: "OPD Bill No.",
      headerTooltip: "OPD Bill No.",
      hide: columns?.lbl_opd_visit_no?.column_visibility !== true,
      field: "billing_number",
      cellStyle: columnPaddding,
      maxWidth: 110,


      cellRendererParams: {
        deferRender: true
      },
      cellRenderer: (params: ICellRendererParams) => {
        const row = params.data;
        if (row?.is_advanced_booking_only) {
          return (
            <ConvertToBillButton row={row} onClick={openConvertBillModal} />
          );
        }
        return <OPDBillingNumberCellRenderer {...params} />;
      },
    },

    {
      headerName: columns?.lbl_payment_status?.column_display_name_1,
      headerTooltip: columns?.lbl_payment_status?.column_tool_tip ?? "",
      hide: columns?.lbl_payment_status?.column_visibility !== true,
      field: "payment_status",
      cellStyle: columnPaddding,
      maxWidth: 100,

    },
    {
      headerName: columns?.lbl_appointment_status?.column_display_name_1,
      headerTooltip: columns?.lbl_appointment_status?.column_tool_tip ?? "",
      hide: columns?.lbl_appointment_status?.column_visibility !== true,
      field: "STATUS",
      cellStyle: columnPaddding,
      maxWidth: 120,

    },
  ]);



  const user = { isLoggedIn: true };
  React.useEffect(() => {
    const init = async () => {
      //await getAppointmentStatus(5, 1, 7, "0", "");
      // await getDepartment();
      await getSyatemProfiles();
      //setIsLoaded(true);
    };

    const timer = setTimeout(() => {
      if (Boolean(user?.isLoggedIn) === true) {
        init();
      }
    }, 150);

    return () => {
      if (timer) {
        clearTimeout(timer);
      }
    };
  }, []);
  const onHandleFilterBn = React.useCallback((data: IHelpDesh1OPDDefValue) => {
    setFilterData(data);
  }, []);

  const getRowId = React.useCallback((params: GetRowIdParams) => {
    return `${params.data.service_booking_id}_${params?.data?.calendar_value_id}_${params?.data?.status_id}_${params.data.patient_visitor_details?.patient_id}_${params.data.booking_number}`;
  }, []);

  const updateFilteredCount = (params: FilterChangedEvent) => {
    const filteredRows = params?.api?.getDisplayedRowCount();
    setFilteredCount(filteredRows);
  };

  React.useEffect(() => {
    setFilteredCount(dataList?.length ?? 0);
  }, [dataList]);

  React.useEffect(() => {
    if (!statusList) return;

    setColumnDefs((prev) =>
      prev.map((col, index) =>
        index === 1
          ? {
            ...col,
            cellEditorParams: {
              ...(col.cellEditorParams || {}),
              children: statusList,
            },
          }
          : col,
      ),
    );
  }, [statusList]);

  const onHandleFilterChange = React.useCallback((data: string) => {
    setFilterText(data ?? "");
  }, []);
  console.log(
    "selectedBooking",
    selectedBooking?.data?.patient_visitor_details?.patient_id,
  );

  const onhandleRefresh = React.useCallback(() => {
    onHandleFilterBn({ ...filterData, uid: uuidv4() } as IHelpDesh1OPDDefValue);
  }, [filterData]);

  const geSelectedBooking = React.useMemo(() => (modalProps?.data), [modalProps?.data])

  return (
    <React.Fragment>
      <Grid container sx={containerSpacing1CSS}>
        {segmentColValues?.tab_filter?.tab_visibility === true && (
          <Grid xs={12}>
            <Emr_opd_booking_filter_sgm
              onHandleFilterBn={onHandleFilterBn}
              isLoading={dataSearching}
              dataCount={filteredCount ?? 0}
              statusList={statusList as IStatusValues[]}
              onHandleFilterChange={onHandleFilterChange}
              tab_details={segmentColValues?.tab_filter}
              isDataFetching={isDataFetching}
            ></Emr_opd_booking_filter_sgm>
          </Grid>
        )}

        {segmentColValues?.tab_table_view?.tab_visibility === true && (
          <Grid xs={12} container sx={containerSpacing2CSS}>
            <Grid xs={12}>
              <Box
                className="ag-theme-balham"
                id="medicineGrid"
                sx={{
                  width: "100%",
                  height: "calc(100vh - 165px)",
                  "--ag-cell-horizontal-padding": 0,
                  "& .row-cancelled": {
                    backgroundColor: "#f5c8ce",
                  },
                  "& .ag-header-cell-label": {
                    marginLeft: "4px",
                  },
                }}
              >
                <AgGridReact<IGetUserOPDHelpDeskEP>
                  rowData={dataList ?? []}
                  columnDefs={columnDefs}
                  ref={gridRef}
                  getRowId={getRowId}
                  rowSelection="single"
                  quickFilterText={filterText}
                  onFilterChanged={updateFilteredCount}
                  gridOptions={{
                    theme: agGridThemeAT,
                  }}
                  defaultColDef={{
                    sortable: true
                  }}
                  getRowClass={(params) => {
                    return params?.data?.status_value === "Cancelled"
                      ? "row-cancelled"
                      : undefined;
                  }}
                  loading={dataSearching || isDataFetching}
                  debounceVerticalScrollbar={true}
                  tooltipShowDelay={500}
                  tooltipShowMode='whenTruncated'
                  context={gridContext.current}
                ></AgGridReact>
              </Box>
            </Grid>
          </Grid>
        )}
      </Grid>

      {convertBillRow && (
        <Emr_opd_booking_bill_convert
          open={true}
          row={convertBillRow}
          onClose={() => setConvertBillRow(null)}
          onhandleRefresh={onhandleRefresh}
          profileMap={profileMap}
        />
      )}


      {immunizations.isShowing && (
        <Modal
          open={immunizations?.isShowing}
          onClose={handleClose}
          sx={{
            "& .MuiBackdrop-root": {
              animation: "fadeIn 0.3s ease-in-out",
            },
          }}
        >

          <ModalDialog
            layout="center"
            sx={{
              width: "calc(100vw - 60px)",
              maxWidth: "none",
              height: "calc(100vh - 32px)",
              maxHeight: "none",
              padding: 0,
              margin: 0,
            }}

          >

            <LayoutSet1 title={"Immunizations"} sx={{ overflow: "auto" }}
              toolbar={
                <Stack direction={'row'} spacing={1} justifyContent={'flex-end'} marginRight={'40px'} width={'100%'}>
                  <ModalClose
                    sx={{
                      position: "static",
                      transform: "none",
                      ml: 1,
                    }}
                  />

                </Stack>}
            >
              <Grid xs={12} sm={12} md={12}>
                <Emr_patient_immunizations_section
                  userPermission={immunizationUermission}
                  patient_immunizations_id={null}
                  flag={"BOOKING_NUMBER"}
                  refrenceNumber={String(
                    selectedBooking?.data?.booking_number,
                  )}


                ></Emr_patient_immunizations_section>
              </Grid>
            </LayoutSet1>
          </ModalDialog>

        </Modal>
      )}

      {wellness.isShowing && (
        <Modal
          open={wellness?.isShowing}
          onClose={handleClose}
          sx={{
            "& .MuiBackdrop-root": {
              animation: "fadeIn 0.3s ease-in-out",
            },
          }}
        >
          <ModalOverflow>
            <ModalDialog
              layout="center"
              sx={{
                width: "calc(100vw - 60px)",
                maxWidth: "none",
                height: "calc(100vh - 32px)",
                maxHeight: "none",
                padding: 0,
                margin: 0,
              }}

            >


              <LayoutSet1 title={"Wellness"}
                toolbar={
                  <Stack direction={'row'} spacing={1} justifyContent={'flex-end'} marginRight={'40px'} width={'100%'}>
                    <ModalClose
                      sx={{
                        position: "static",
                        transform: "none",
                        ml: 1,
                      }}
                    />

                  </Stack>}
              >
                <Grid xs={12} sm={12} md={12}>
                  <Emr_patient_wellness_record_section
                    userPermission={wellnessUserPermission}
                    bill_type={"OPD"}
                    ref_number={String(selectedBooking?.data?.booking_number)}
                  ></Emr_patient_wellness_record_section>
                </Grid>
              </LayoutSet1>
            </ModalDialog>
          </ModalOverflow>
        </Modal>
      )}

      {modalProps?.isComplainPopupVisible === true && (
        <Msm_primary_complain_diagn_popup
          handleClose={handleCloseComplainDiagnosis}
          selectedBooking={
            modalProps?.data as IGetUserOPDHelpDeskEP
          }
        ></Msm_primary_complain_diagn_popup>
      )}

      {modalProps?.isInvestigationPopupVisible && (
        <InvestigationPopup
          handleClose={() => {
            handleCloseInvestigation(true);
          }}
          selectedAppointmentDate={parseISO(geSelectedBooking?.appointment_date as string)}
          selectedBookingId={geSelectedBooking?.service_booking_id ?? 0}
          selectedDoctorId={geSelectedBooking?.employee_id ?? 0}
          selectedPatientId={geSelectedBooking?.patient_visitor_details?.patient_id ?? 0}
          selectedBooking={selectedBooking as ICellRendererParams}
          selectedPrescriptionDetailId={geSelectedBooking?.prescription_detail_id ?? 0}
          selectedDepartmentId={geSelectedBooking?.department_id ?? 0}
        ></InvestigationPopup>
      )}

      {modalProps?.isMedicalHisPopupVisible && (
        <MedicalHistoryPopupBox
          handleClose={handleCloseMedicialHistory}
          selectedAppointmentDate={parseISO(geSelectedBooking?.appointment_date as string)}
          selectedBookingId={geSelectedBooking?.service_booking_id ?? 0}
          selectedDoctorId={geSelectedBooking?.employee_id ?? 0}
          selectedPatientId={geSelectedBooking?.patient_visitor_details?.patient_id ?? 0}
          selectedBooking={selectedBooking as ICellRendererParams}
          selectedPrescriptionDetailId={geSelectedBooking?.prescription_detail_id ?? 0}

          vhandleOnSearchClick={function (): void { }}
        ></MedicalHistoryPopupBox>
      )}

      {modalProps?.isVitalPopupVisible && (
        <PatientVitalPopupBox
          handleClose={handleCloseVital}
          selectedAppointmentDate={parseISO(geSelectedBooking?.appointment_date as string)}
          selectedBookingId={geSelectedBooking?.service_booking_id ?? 0}
          selectedDoctorId={geSelectedBooking?.employee_id ?? 0}
          selectedPatientId={geSelectedBooking?.patient_visitor_details?.patient_id ?? 0}
          selectedBooking={selectedBooking as ICellRendererParams}
          selectedPrescriptionDetailId={geSelectedBooking?.prescription_detail_id ?? 0}
          selectedDepartmentId={geSelectedBooking?.department_id ?? 0}
          vhandleOnSearchClick={function (): void { }}
        ></PatientVitalPopupBox>
      )}


      {healthDocument.isShowing && (
        <Modal
          open={healthDocument?.isShowing}
          onClose={handleClose}
          sx={{
            "& .MuiBackdrop-root": {
              animation: "fadeIn 0.3s ease-in-out",
            },
          }}
        >
          <ModalOverflow>
            <ModalDialog
              layout="center"
              sx={{
                width: "calc(100vw - 60px)",
                maxWidth: "none",
                height: "calc(100vh - 32px)",
                maxHeight: "none",
                padding: 0,
                margin: 0,
              }}

            >
              <LayoutSet1 title={"Health Document"}
                toolbar={
                  <Stack direction={'row'} spacing={1} justifyContent={'flex-end'} marginRight={'40px'} width={'100%'}>
                    <ModalClose
                      sx={{
                        position: "static",
                        transform: "none",
                        ml: 1,
                      }}
                    />

                  </Stack>}
              >
                <Grid xs={12} sm={12} md={12}>
                  <Emr_patient_health_document_section
                    bill_type={"OPD"}
                    ref_number={String(selectedBooking?.data?.booking_number)}
                    userPermission={userPermission}
                  ></Emr_patient_health_document_section>
                </Grid>
              </LayoutSet1>
            </ModalDialog>
          </ModalOverflow>
        </Modal>
      )}
    </React.Fragment>
  );
};

export default React.memo(Emr_opd_booking_details_sgm);
Emr_opd_booking_details_sgm.displayName = "Emr_opd_booking_details_sgm";
StatusButton.displayName = "StatusButton";
ActionCellRender.displayName = "ActionCellRender";
