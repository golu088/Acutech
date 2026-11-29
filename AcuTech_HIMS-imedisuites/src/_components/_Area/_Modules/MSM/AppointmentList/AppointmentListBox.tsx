"use client";
import * as React from "react";
import {
  Box,
  Button,
  Typography,
  Stack,
  Grid,
  Tooltip,
  Avatar,
  IconButton,
  Option,
  AutocompleteOption,
  styled,
  AutocompleteRenderGroupParams,
  ButtonGroup,
  Divider,
  Dropdown,
  ListItemDecorator,
  Menu,
  MenuButton,
  MenuItem,
  MenuList,
  ModalClose,
  Modal,
  ModalOverflow,
  ModalDialog,
} from "@mui/joy";
import "regenerator-runtime/runtime";
import ClickAwayListener from "react-click-away-listener";
import { Print } from "@mui/icons-material";
import DownloadIcon from "@mui/icons-material/Download";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import SupervisedUserCircleIcon from "@mui/icons-material/SupervisedUserCircle";
import format from "date-fns/format";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import { AgGridReact } from "ag-grid-react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import ScienceIcon from "@mui/icons-material/Science";
import AppointmentListEditPopup from "./AppointmentListEditPopup";
import MedicalServicesIcon from "@mui/icons-material/MedicalServices";
import MonitorHeartIcon from "@mui/icons-material/MonitorHeart";
import MedicationIcon from "@mui/icons-material/Medication";

import NoteAltIcon from "@mui/icons-material/NoteAlt";
import PrintIcon from "@mui/icons-material/Print";
import { AllCommunityModule, ModuleRegistry } from "ag-grid-community";
import HistoryIcon from "@mui/icons-material/History";
import VaccinesIcon from "@mui/icons-material/Vaccines";
import AssignmentIcon from "@mui/icons-material/Assignment";
import SelfImprovementIcon from "@mui/icons-material/SelfImprovement";
import DescriptionIcon from '@mui/icons-material/Description';

ModuleRegistry.registerModules([AllCommunityModule]);

import {
  CellEditingStartedEvent,
  ColDef,
  GetRowIdFunc,
  GetRowIdParams,
  ICellEditorParams,
  ICellRendererParams,
  RowClassParams,
  RowEditingStartedEvent,
} from "ag-grid-community";
import { URLSearchParams } from "url";
import DatePickerRF from "@acutech_lib/DatePickerRF";
import InputRF from "@acutech_lib/InputRF";
import SelectRF from "@acutech_lib/SelectRF";
import SelectAG from "@acutech_lib/CustomAgGridElements/SelectAG";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import { GetStatusValueEP } from "@acutech_WEP_GLOBAL/SYM/SYM_StatusWEB/SYM_StatusWEB";
import SelectAGCellRender from "@acutech_lib/CustomAgGridElements/SelectAGCellRender";
import {
  GetBookingDetailOrgWiseEP,
  UpdateAppointmentStatusEP,
} from "@acutech_WEP_FORMS/FDS/fds_doctor_appointmentWEB/fds_doctor_appointmentWEB";
import { GetDoctorsByOrgLocEP } from "@acutech_WEP_GLOBAL/FDS/fds_doctorsWEB/fds_doctorsWEB";
import { GetAllLocationByOrgIDEP } from "@acutech_WEP_GLOBAL/SYM/sym_locationsWEB/sym_locationsWEB";
import { useQuery } from "@tanstack/react-query";
import { SxProps } from "@mui/joy/styles/types";
import { toast } from "react-toastify";
import MedicalHistoryPopupBox from "@acutech_modules/EMR/emr_patient_medical_history/MedicalHistoryPopupBox";
import InvestigationPopup from "@acutech_modules/EMR/emr_patient_investigations/InvestigationPopup";
import { IStatusValues } from "@acutech_WEP_GLOBAL/SYM/SYM_StatusWEB/ISYM_StatusWEB";
import { ISymLocation } from "@acutech_WEP_GLOBAL/SYM/sym_locationsWEB/Isym_locationsWEB";
import ActionContainer from "../../../_Containers/ActionContainer";
import { IDepartment } from "@acutech_WEP_GLOBAL/SYM/sym_departmentsWEB/Isym_departmentsWEB";
import { IAppointmentBookingRes, IOrgByDoctor } from "./IAppointmentList";
import AutoCompleteRF from "@acutech_lib/AutoCompleteRF";
import {
  vsCheckAutoComplete,
  vsCheckDate,
} from "@acutech_utils/validationSchema";
import { GetEPrescriptionPrintEP } from "@acutech_WEP/Report/EMR/emr_eprescription_printWEB/emr_eprescription_printWEB";

import { getMonth, parseISO } from "date-fns";
import { color } from "framer-motion";
import { GetBookingStatusDateWiseEP } from "@acutech_WEP_GLOBAL/EMR/emr_booking/emr_bookingWEB";
import { IGetBookingStatusDateWiseEP } from "@acutech_WEP_GLOBAL/EMR/emr_booking/Iemr_bookingWEB";
import { DayCalendarProps } from "@mui/x-date-pickers/DateCalendar/DayCalendar";
import {
  GetPrescriptionSetupEP,
  InsertUpdatePrescriptionRefDepEP,
} from "@acutech_WEP_FORMS/EMR/emr_prescriptionWEB/emr_prescriptionWEB";
import { IPrintSplitButton } from "@acutech_modules/EMR/Eprescription/IEprescription";
import { btoaImplementation, downloadPdf } from "@acutech_utils/appConstants";
import PatientVitalPopupBox from "../../EMR/emr_patient_vitals/PatientVitalPopupBox";
import { agGridThemeAT } from "@acutech_appearance/agGridThemes";
import Msm_primary_complain_diagn_popup from "./msm_primary_complain_diagn_popup";
import { GetSystemProfileValuesEP } from "@acutech_WEP_GLOBAL/SYM/sym_profilesWEB/sym_profilesWEB";
import { IGetSystemProfileValuesEP } from "@acutech_WEP_GLOBAL/SYM/sym_profilesWEB/Isym_profilesWEB";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import Emr_patient_immunizations_section from "@acutech_modules/EMR/emr_patient_immunizations/emr_patient_immunizations_section";
import Emr_patient_wellness_record_section from "@acutech_modules/EMR/emr_patient_wellness_record/emr_patient_wellness_record_section";
import Emr_patient_health_document_section from "@acutech_modules/EMR/emr_patient_health_document/emr_patient_health_document_section";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";
import { IPermissionData } from "@acutech_WEP_GLOBAL/SYM/sym_user_permissionsWEB/Isym_user_permissionsWEB";
import { GetBookingDetailOrgWiseReportEP } from "@acutech_WEP/Report/EMR/emr_appointment_list_printWEB/emr_appointment_list_printWEB";


interface IinitValues {
  appointment_status_id: number | undefined;
  atc_doctor: IOrgByDoctor | undefined | null;
  location: number | undefined;
  appointmentDate: Date;
  searchText: string;
  ddl_department: IDepartment[] | undefined;
}

interface GroupMasterData {
  sl_no?: number;
  patient_details?: string;
  test_component?: string;
  sequence?: number;
  status?: boolean | string;
  formula?: string;
}
interface IButtonList {
  button_code: string;
  button_name: string;
  button_tooltip: string;
}

const patientDetailsRenderer = (props: ICellRendererParams) => (
  <Box
    sx={{
      display: "flex",
      justifyContent: "start",
      marginTop: "2px",
    }}
    px={1}
  >
    <Avatar
      aria-label="Username"
      sx={{
        background: "#556cd6 ",
        width: 22,
        height: 22,
        mt: "2px",
        fontSize: "0.9rem",
        color: "white",
      }}
    >
      {props?.data?.patient?.first_name
        ? props?.data?.patient?.first_name.charAt(0)
        : ""}
    </Avatar>
    <Stack display="flex" pl={0.5} alignItems="flex-start" spacing={0.5}>
      {props?.data?.patient?.full_name &&
        props?.data?.patient?.full_name !== "" && (
          <Typography
            color="danger"
            sx={{
              fontSize: { xs: "0.715rem", sm: "0.715rem" },
              fontWeight: "bold",
            }}
            lineHeight={1}
          >
            {props?.data?.patient?.salutation} {props?.data?.patient?.full_name}
          </Typography>
        )}

      <Box lineHeight={0.5}>
        {/* <Typography className="text-info " variant="caption" lineHeight={1}>
            {patientData?.registration_number ?? ""}
          </Typography> */}
        <Typography
          color="danger"
          lineHeight={0.5}
          level="title-md"
          sx={{ fontSize: { xs: "0.685rem", sm: "0.685rem" } }}
        >
          {props?.data?.patient?.gender.charAt(0) ?? ""},
          {props?.data?.patient?.dob ?? ""}
          {/* {props?.data?.patient?.gender} */}
        </Typography>
      </Box>
    </Stack>
  </Box>
);

const doctorDetailsRenderer = (props: ICellRendererParams) => (
  <Box
    sx={{
      display: "flex",
      justifyContent: "start",
      marginTop: "2px",
    }}
    px={1}
  >
    <Avatar
      sx={{
        background: "#556cd6 ",
        width: 22,
        height: 22,
        mt: "2px",
        fontSize: "0.9rem",
        padding: "5px",
        color: "white",
      }}
    >
      {props?.data?.doctor_details?.avtar ?? ""}
    </Avatar>
    <Stack
      display="flex"
      pl={0.5}
      alignItems="flex-start"
      spacing={0.5}
      sx={{
        justifyContent: "center",
      }}
    >
      <Typography
        sx={{
          fontSize: { xs: "0.715rem", sm: "0.715rem" },
          fontWeight: "bold",
        }}
        lineHeight={1}
      >
        {props?.data?.doctor_details?.doctor_name}
      </Typography>

      <Box lineHeight={0.5}>
        <Typography
          lineHeight={0.5}
          level="title-md"
          sx={{ fontSize: { xs: "0.685rem", sm: "0.685rem" } }}
        >
          {props?.data?.doctor_details?.department_name}
        </Typography>
      </Box>
    </Stack>
  </Box>
);

const RefDoctorDetailsRenderer = (props: ICellRendererParams) => (
  <Box
    sx={{
      display: "flex",
      justifyContent: "start",
      marginTop: "2px",
    }}
    px={1}
  >
    {(((props?.data?.referred_to_employee_name ?? "") !== "") || ((props?.data?.referred_to_department_name ?? "") !== "")) && (
      <Avatar
        sx={{
          background: "#556cd6 ",
          width: 22,
          height: 22,
          mt: "2px",
          fontSize: "0.9rem",
          padding: "5px",
          color: "white",
        }}
      >
        {props?.data?.doctor_details?.avtar ?? ""}
      </Avatar>
    )}

    <Stack
      display="flex"
      pl={0.5}
      alignItems="flex-start"
      spacing={0.5}
      sx={{
        justifyContent: "center",
      }}
    >

      {(props?.data?.referred_to_employee_name ?? "") !== "" && (
        <Typography
          sx={{
            fontSize: { xs: "0.715rem", sm: "0.715rem" },
            fontWeight: "bold",
          }}
          lineHeight={1}
        >
          {props?.data?.referred_to_employee_name}
        </Typography>
      )}

      {(props?.data?.referred_to_department_name ?? "") !== "" && (
        <Box lineHeight={0.5}>
          <Typography
            lineHeight={0.5}
            level="title-md"
            sx={{ fontSize: { xs: "0.685rem", sm: "0.685rem" } }}
          >
            {props?.data?.referred_to_department_name}
          </Typography>
        </Box>
      )}

    </Stack>
  </Box>
);

const SplitButtonGroup = React.memo(
  ({
    bookingId,
    patient_encounter_id,
    prescription_detail_id,
    flag,
    fileName,
    department_id,
    doctor_id,
  }: IPrintSplitButton & {
    department_id: number;
    doctor_id: number;
  }) => {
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
            padding: "0px 5px",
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
  },
);
SplitButtonGroup.displayName = "SplitButtonGroup";

const ActionCellRender = React.memo(
  ({
    params,
    handleClickOpenMedicalHistoryBox,
    handleClickOpenVitalListBox,
    handleClickOpenInvestigationListBox,
    handleClickOpenPhysicalExamination,
    department_id,
    gridRef,
    handleClickComplainDiagnosis,
    handleClickImmunizationsListBox,
    handleClickWellnessListBox,
    handleClickhealthDocumentListBox,
  }: {
    params: ICellRendererParams;
    handleClickOpenMedicalHistoryBox: (params: ICellRendererParams) => void;
    handleClickOpenVitalListBox: (params: ICellRendererParams) => void;
    handleClickOpenInvestigationListBox: (params: ICellRendererParams) => void;
    handleClickOpenPhysicalExamination: (params: ICellRendererParams) => void;
    department_id: number;
    gridRef: any;
    handleClickComplainDiagnosis: (params: ICellRendererParams) => void;
    handleClickImmunizationsListBox: (params: ICellRendererParams) => void;
    handleClickWellnessListBox: (params: ICellRendererParams) => void;
    handleClickhealthDocumentListBox: (params: ICellRendererParams) => void;
  }) => {
    const data = params?.data;
    const referencePrescriptionDetailId =
      data?.reference_prescription_detail_id ?? 0;

    const isSaved = Boolean(params?.data?.saved_status?.is_saved ?? false);

    const isInvestigationSaved = Boolean(
      params?.data?.saved_status?.is_investigation_saved ?? false,
    );

    const isVitalSaved = Boolean(
      params?.data?.saved_status?.is_vital_saved ?? false,
    );

    const isMedicalHistorySaved = Boolean(
      params?.data?.saved_status?.is_medical_history_saved ?? false,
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

    const departmentCode = data?.doctor_details?.department_code ?? "";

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
            x?.system_profile_name ===
            (referencePrescriptionDetailId > 0
              ? "EMR_APPOINTMENT_LIST_NEXT_BUTTONS"
              : "EMR_APPOINTMENT_LIST_FIRST_BUTTONS"),
        );

      const res =
        vData?.profile_defined_value ?? vData?.profile_default_value ?? "";

      return res && res !== "" && (JSON.parse(res) as IButtonList[]);
    }, [profileValue]);

    console.log("EMR_APPOINTMENT_LIST_NEXT_BUTTONS-", filteredData);

    return (
      <Box sx={{ marginTop: "4px", display: "flex", flexDirection: "row", gap: "2px" }}>
        {filteredData &&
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
            } else if (x?.button_code === "INVESTIGATION") {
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
                      const refGetCols = gridRef.current?.api.getColumns();

                      if (
                        refGetCols &&
                        refGetCols[8]
                          .getColDef()
                          .cellEditorParams.children.find(
                            (x: IStatusValues) =>
                              Number(x.id ?? 0) >= params.data.status_id,
                          )?.sequence_number > 1
                      ) {
                        console.log("department_id-");

                        const docDepartmentId =
                          params?.data?.doctor_details?.department_id;

                        window.open(
                          `/EMR/Eprescription?booking_id=${params.data?.booking_id
                          }&doctor_id=${params.data?.doctor_id
                          }&flag=OPD&department_id=${docDepartmentId ??
                          0}&is_final=${btoaImplementation(
                            false,
                          )}&prescription_detail_id=${params?.data
                            ?.prescription_detail_id ?? 0}`,
                        );
                      } else {
                        toast.success(
                          "Please checked-In for open eprescription",
                        );
                      }
                    }}
                    sx={{ mt: "-6px" }}
                  >
                    <MedicationIcon
                      color={isSaved === true ? "success" : "primary"}
                    />
                  </IconButton>
                </Tooltip>
              );
            } else if (x?.button_code === "IMMUNIZATIONS") {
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
                <Stack
                  sx={{
                    marginLeft:
                      referencePrescriptionDetailId > 0 ? "32px" : "unset",
                  }}
                  key={x?.button_code}
                >
                  <SplitButtonGroup
                    bookingId={data?.booking_id ?? 0}
                    patient_encounter_id={0}
                    prescription_detail_id={data?.prescription_detail_id ?? 0}
                    flag={"OPD"}
                    doctor_id={data?.doctor_details?.doctor_id ?? 0}
                    department_id={data?.doctor_details?.department_id ?? 0}
                    fileName={data?.file_name}
                    action="SAVE"
                  ></SplitButtonGroup>
                </Stack>
              );
            }
          })}

        {/* <Tooltip arrow title="Open physical Examination" sx={{ mx: 0.5 }}>
            <IconButton
              onClick={() => handleClickOpenPhysicalExamination(params)}
              sx={{ mt: "-6px", display: "none" }}
            >
              <NoteAltIcon color="primary" />
            </IconButton>
          </Tooltip> */}
      </Box>
    );
  },
);

const SplitButtonExample = React.memo(
  ({
    onPrint,
    onExcel,
    isLoading = false,
  }: {
    onPrint: () => void;
    onExcel: () => void;
    isLoading?: boolean;
  }) => {
    const [open, setOpen] = React.useState(false);

    const handleOpenChange = (
      event: React.SyntheticEvent | null,
      isOpen: boolean,
    ) => {
      setOpen(isOpen);
    };

    const handleClose = () => {
      setOpen(false);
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
      >
        {/* Main Button (Print) */}
        <IconButton
          title="Print"
          variant="outlined"
          size="sm"
          loading={isLoading}
          onClick={onPrint}
          sx={{
            padding: "0px 5px",
            minHeight: "unset",
            height: "23px",
          }}
        >
          <Print sx={{ fontSize: "19px" }} />
        </IconButton>

        {/* Dropdown */}
        <Dropdown open={open} onOpenChange={handleOpenChange}>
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
                size="sm"
                sx={{
                  border: "none",
                  "& .MuiSvgIcon-root": {
                    fontSize: "18px",
                  },
                }}
              >
                {/* PRINT */}
                <MenuItem
                  onClick={() => {
                    onPrint();
                    handleClose();
                  }}
                  sx={{ height: "21px" }}
                >
                  <ListItemDecorator>
                    <Print fontSize="small" />
                  </ListItemDecorator>
                  PRINT
                </MenuItem>

                <Divider />

                {/* EXCEL */}
                <MenuItem
                  onClick={() => {
                    onExcel();
                    handleClose();
                  }}
                  sx={{ height: "21px" }}
                >
                  <ListItemDecorator>
                    <DescriptionIcon />
                  </ListItemDecorator>
                  EXCEL
                </MenuItem>
              </MenuList>
            </ClickAwayListener>
          </Menu>
        </Dropdown>
      </ButtonGroup>
    );
  },
);

SplitButtonExample.displayName = "SplitButtonExample";

type IBookDetails = {
  appointment_status_id?: number;
  booking_number: string;
  appointment_date: Date;
};

interface IProps {
  vBook: IBookDetails;
  userPermission: IPermissionData | undefined;
}

const columnPaddding = { paddingLeft: 4, paddingRight: 4 };
const CustomHeader = (props: { displayName: string }) => {
  return (
    <div style={{ paddingLeft: "5px", paddingRight: "5px", margin: "0px" }}>
      {props?.displayName}
    </div>
  );
};

const AppointmentList: React.FC<IProps> = ({ vBook }) => {
  const initValues: IinitValues = {
    appointment_status_id: 0,
    atc_doctor: null,
    location: 0,
    appointmentDate: new Date(),
    searchText: "",
    ddl_department: undefined,
  };

  const router = useRouter();
  const methods = useForm({
    defaultValues: initValues,
  });
  const {
    getValues,
    reset,
    setValue: frmSetValue,
    watch,
    handleSubmit,
  } = methods;

  const [currentCalenderDate, setCurrentCalenderDate] = React.useState<Date>(
    new Date(),
  );

  const doctorWatch = watch("atc_doctor");

  const [isLoading, setIsLoading] = React.useState<boolean>(false);

  const [
    AppointmentListPopupProperty,
    setAppointmentListPopupProperty,
  ] = React.useState({
    isShowing: false,
  });
  const [appStatusList, setAppStatusList] = React.useState<IStatusValues[]>([]);
  const [value, setValue] = React.useState(" ");
  const [rowData, setRowData] = React.useState([]);
  const [selectedBooking, setselectedBooking] = React.useState<
    ICellRendererParams
  >();
  const [selectedBookingId, setSelectedBookingId] = React.useState(0);
  const [selectedPatientId, setSelectedPatientId] = React.useState(0);
  const [selectedDoctorId, setSelectedDoctorId] = React.useState(0);
  const [selectedIsFinal, setSelectedIsFinal] = React.useState(false);
  const [selectedDepartmentId, setSelectedDepartmentId] = React.useState(0);
  const [
    selectedPrescriptionDetailId,
    setSelectedPrescriptionDetailId,
  ] = React.useState(0);
  selectedPrescriptionDetailId;
  const [selectedAppointmentDate, setSelectedAppointmentDate] = React.useState(
    new Date(),
  );

  const [segmentProperty, setSegmentProperties] = React.useState({
    isPrint: false,
  });

  // added on 26-09-22
  const [
    VitalListBoxPopupProperty,
    setVitalListBoxPopupProperty,
  ] = React.useState({
    isShowing: false,
  });
  // added on 06-10-2022
  const [
    investigationPopupProperty,
    setInvestigationPopupProperty,
  ] = React.useState({
    isShowing: false,
  });
  const [
    medicalHistoryPopupProperty,
    setMedicalHistoryPopupProperty,
  ] = React.useState({
    isShowing: false,
  });
  const [
    PhysicalExaminationPopupProperty,
    setPhysicalExaminationPopupProperty,
  ] = React.useState({
    isShowing: false,
  });

  const [immunizations, setimmunizations] = React.useState({
    isShowing: false,
  });

  const [wellness, setWellness] = React.useState({
    isShowing: false,
  });
  const [healthDocument, setHealthDocument] = React.useState({
    isShowing: false,
  });
  const linkBillingNumber = (props: ICellRendererParams) => (
    <span>
      <Button
        variant="plain"
        size="sm"
        sx={{
          ...buttonStyle,
        }}
      // onClick={() => handleRedirect(props)}
      >
        {props?.data?.billing_number}
      </Button>
    </span>
  );

  const handleClickOpenMedicalHistoryBox = (params: ICellRendererParams) => {
    setselectedBooking(params);
    setSelectedBookingId(params?.data?.booking_id);
    setSelectedAppointmentDate(params?.data?.appointment_date_selected);
    setSelectedPatientId(params?.data?.patient?.patient_id);
    setSelectedDoctorId(params?.data?.doctor_id);
    setMedicalHistoryPopupProperty({ isShowing: true });
    setSelectedPrescriptionDetailId(params?.data?.prescription_detail_id);
  };
  const handleClickOpenPhysicalExamination = (params: ICellRendererParams) => {
    console.log("check121312312", params?.data?.doctor_id);
    setselectedBooking(params);
    setSelectedBookingId(params?.data?.booking_id);
    setSelectedAppointmentDate(params?.data?.appointment_date_selected);
    setSelectedPatientId(params?.data?.patient?.patient_id);
    setSelectedDoctorId(params?.data?.doctor_id);
    setPhysicalExaminationPopupProperty({ isShowing: true });
    setSelectedIsFinal(params?.data?.isFinal);
    setSelectedPrescriptionDetailId(params?.data?.prescription_detail_id);
  };
  const handleClickOpenVitalListBox = (params: ICellRendererParams) => {
    console.log("check121312312", params);
    debugger;
    setselectedBooking(params);
    setSelectedBookingId(params?.data?.booking_id);
    setSelectedDoctorId(params?.data?.doctor_id);
    setSelectedAppointmentDate(params?.data?.appointment_date_selected);
    setSelectedDepartmentId(params?.data?.doctor_details?.department_id);
    setSelectedPatientId(params?.data?.patient?.patient_id);
    setVitalListBoxPopupProperty({ isShowing: true });
    setSelectedPrescriptionDetailId(params?.data?.prescription_detail_id);
  };
  // added on 06-10-2022
  const handleClickOpenInvestigationListBox = (params: ICellRendererParams) => {
    console.log("check121312312", params);
    setselectedBooking(params);
    setSelectedBookingId(params?.data?.booking_id);
    setSelectedAppointmentDate(params?.data?.appointment_date_selected);
    setSelectedPatientId(params?.data?.patient?.patient_id);
    setSelectedDoctorId(params?.data?.doctor_id);
    setInvestigationPopupProperty({ isShowing: true });
    setSelectedPrescriptionDetailId(params?.data?.prescription_detail_id);
    setSelectedDepartmentId(params?.data?.doctor_details?.department_id);
  };

  const handleClickImmunizationsListBox = (params: ICellRendererParams) => {
    console.log("check121312312", params);
    debugger;
    setselectedBooking(params);
    setSelectedBookingId(params?.data?.booking_id);
    setSelectedDoctorId(params?.data?.doctor_id);
    setSelectedAppointmentDate(params?.data?.appointment_date_selected);
    setSelectedDepartmentId(params?.data?.doctor_details?.department_id);
    setSelectedPatientId(params?.data?.patient?.patient_id);
    setimmunizations({ isShowing: true });
    setSelectedPrescriptionDetailId(params?.data?.prescription_detail_id);
  };

  const handleClickWellnessListBox = (params: ICellRendererParams) => {
    console.log("check121312312", params);
    debugger;
    setselectedBooking(params);
    setSelectedBookingId(params?.data?.booking_id);
    setSelectedDoctorId(params?.data?.doctor_id);
    setSelectedAppointmentDate(params?.data?.appointment_date_selected);
    setSelectedDepartmentId(params?.data?.doctor_details?.department_id);
    setSelectedPatientId(params?.data?.patient?.patient_id);
    setWellness({ isShowing: true });
    setSelectedPrescriptionDetailId(params?.data?.prescription_detail_id);
  };
  const handleClickhealthDocumentListBox = (params: ICellRendererParams) => {
    console.log("check121312312", params);
    debugger;
    setselectedBooking(params);
    setSelectedBookingId(params?.data?.booking_id);
    setSelectedDoctorId(params?.data?.doctor_id);
    setSelectedAppointmentDate(params?.data?.appointment_date_selected);
    setSelectedDepartmentId(params?.data?.doctor_details?.department_id);
    setSelectedPatientId(params?.data?.patient?.patient_id);
    setHealthDocument({ isShowing: true });
    setSelectedPrescriptionDetailId(params?.data?.prescription_detail_id);
  };
  const gridRef = React.useRef<AgGridReact>(null);

  const [isLoaded, setIsLoaded] = React.useState(false);

  const user = { isLoggedIn: true };
  React.useEffect(() => {
    const init = async () => {
      await getAppointmentStatus(5, 1, 7, "0", "");
      // await getDepartment();
      await getSyatemProfiles();
      setIsLoaded(true);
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

  React.useEffect(() => {
    if (vBook) {
      const vObj = {
        appointment_status_id: vBook?.appointment_status_id,
        searchText: vBook?.booking_number,
        appointmentDate: vBook?.appointment_date,
      };
      reset(vObj);
    }
  }, [vBook, isLoaded]);

  const getAppointmentStatus = async (
    org_id: Number,
    user_id: number,
    appointment_status_id: number,
    flag: string,
    search_key: string,
  ) => {
    let res = await GetStatusValueEP("Appointment");

    if (res.data) {
      let vResBody = res.data?.map(function (x: IStatusValues) {
        if ([2, 3, 5, 4].includes(x.sequence_number ?? 0)) {
          x.disabled = true;
        } else {
          x.disabled = false;
        }
        return x;
      });

      setAppStatusList(res.data as []);

      setColumnDefs((prev) => {
        prev[8].cellRendererParams.children = [];
        prev[8].cellEditorParams.children = vResBody;
        return prev;
      });
    }
  };

  // const getDepartment = async () => {
  //   const jsonFilter = {
  //     flag: "REFERRAL_DOCTOR",
  //     bill_type: "CAT120,CAT130",
  //   };
  //   const res = await GetDepartmentsEP(
  //     0,
  //     0,
  //     true,
  //     5,
  //     1,
  //     JSON.stringify(jsonFilter)
  //   );

  //   if (res?.data) {
  //     setColumnDefs((prev) => {
  //       prev[6].cellRendererParams.children = [];
  //       prev[6].cellEditorParams.children = res?.data ?? [];
  //       return prev;
  //     });
  //   }
  // };

  const getSyatemProfiles = async () => {
    const profileNames =
      "EMR_APPOINTMENT_LIST_FIRST_BUTTONS,EMR_APPOINTMENT_LIST_NEXT_BUTTONS";
    const res = await GetSystemProfileValuesEP(profileNames, true);

    console.log("getSyatemProfiles-res?.data-", res?.data);

    if (res?.data) {
      setColumnDefs((prev) => {
        prev[4].cellEditorParams.children = res?.data ?? [];
        return prev;
      });
    }
  };

  const buttonStyle: SxProps = {
    minHeight: "0rem",
    height: "20px",
    textAlign: "start",
    bgcolor: "transparent",
    color: "#17a2b8",
  };

  const [columnDefs, setColumnDefs] = useState<ColDef[]>([
    {
      headerName: "Sl No",
      headerTooltip: "Serial Number",
      field: "sl_no",
      maxWidth: 65,
      pinned: true,
      headerComponentParams: { style: columnPaddding },
      // cellClassRules: {
      //   "no-cell-selection": (params) => true,
      // },
      cellStyle: {
        ...columnPaddding,
        textAlign: "center",
        overflow: "hidden",
      },
      headerComponent: CustomHeader,

      rowSpan: (params: any) => {
        const bookingNumber = params.data?.booking_number;
        if (!bookingNumber) return 1;
        const allRows = params.api.getDisplayedRowCount();
        let span = 1;
        for (let i = params.node.rowIndex + 1; i < allRows; i++) {
          const nextRowData = params.api.getDisplayedRowAtIndex(i)?.data;
          if (nextRowData?.booking_number === bookingNumber) {
            span++;
          } else {
            break;
          }
        }
        return span;
      },

      valueGetter: (params: any) => {
        const rowIndex = params.node?.rowIndex;
        const current = params.data?.booking_number;
        const previous = params.api.getDisplayedRowAtIndex(rowIndex - 1)?.data
          ?.booking_number;

        if (rowIndex === 0 || current !== previous) {
          // Count distinct booking_numbers before this row
          let count = 0;
          for (let i = 0; i <= rowIndex; i++) {
            const currBooking = params.api.getDisplayedRowAtIndex(i)?.data
              ?.booking_number;
            const prevBooking = params.api.getDisplayedRowAtIndex(i - 1)?.data
              ?.booking_number;
            if (i === 0 || currBooking !== prevBooking) {
              count++;
            }
          }
          return count;
        }
        return null;
      },

      spanRows: true,
    },
    {
      headerName: "Booking No.",
      headerTooltip: "Booking Number",
      field: "booking_number",
      sortable: true,
      width: 110,
      pinned: "left",
      spanRows: true,
      cellClass: "spanRows-class",
    },
    {
      headerName: "Reg. No.",
      headerTooltip: "Registration Number",
      field: "SSN",
      width: 100,
      cellStyle: { paddingLeft: 0, paddingRight: 0, textAlign: "center" },
      cellRenderer: (params: any) => {
        return (
          <Button
            variant="plain"
            size="sm"
            sx={{
              ...buttonStyle,
            }}
          >
            {params?.data?.patient?.SSN}
          </Button>
        );
      },
    },
    {
      headerName: "Patient Details",
      headerTooltip: "Patient Details",
      cellStyle: { paddingLeft: 0, paddingRight: 0 },
      cellRenderer: (params: ICellRendererParams) => {
        return patientDetailsRenderer(params);
      },
    },

    {
      headerName: "Action",
      headerTooltip: "Action",
      field: "Action",
      width: 280,
      cellEditorParams: { children: [] },
      cellRenderer: (params: ICellRendererParams) => {
        return (
          <ActionCellRender
            params={params}
            handleClickOpenMedicalHistoryBox={handleClickOpenMedicalHistoryBox}
            handleClickOpenVitalListBox={handleClickOpenVitalListBox}
            handleClickOpenInvestigationListBox={
              handleClickOpenInvestigationListBox
            }
            handleClickOpenPhysicalExamination={
              handleClickOpenPhysicalExamination
            }
            handleClickComplainDiagnosis={handleClickComplainDiagnosis}
            department_id={getValues("atc_doctor.department_id") ?? 0}
            gridRef={gridRef}
            handleClickImmunizationsListBox={handleClickImmunizationsListBox}
            handleClickWellnessListBox={handleClickWellnessListBox}
            handleClickhealthDocumentListBox={handleClickhealthDocumentListBox}
          ></ActionCellRender>
        );
      },
    },
    {
      headerName: "Doctor Details",
      headerTooltip: "Doctor Details",
      cellStyle: { paddingLeft: 0, paddingRight: 0 },
      cellRenderer: (params: ICellRendererParams) => {
        return doctorDetailsRenderer(params);
      },
    },

    {
      headerName: "Referred To",
      headerTooltip: "Referred To Department",
      field: "referred_to_department_name",
      cellRenderer: (params: ICellRendererParams) => {
        return RefDoctorDetailsRenderer(params);
      },
    },
    {
      headerName: "Patient Type",
      headerTooltip: "Patient Type",
      field: "patient_type",
      width: 100,
      cellStyle: {
        textAlign: "center",
      },
    },
    {
      headerName: "Appt. Status",
      headerTooltip: "Appointment Status",
      field: "status_id",
      width: 120,
      cellEditor: SelectAG,
      cellRenderer: SelectAGCellRender,
      editable: true,

      cellEditorParams: (et: ICellEditorParams) => {
        let cChild = [];
        if (et.colDef.cellEditorParams?.children.length > 0) {
          let currentSeqNum = et.colDef.cellEditorParams?.children.find(
            (x: IStatusValues) => Number(x.id ?? 0) >= et.data.status_id,
          )?.sequence_number;
          cChild = et.colDef.cellEditorParams.children.filter(
            (x: IStatusValues) =>
              Number(x.sequence_number ?? 0) >= currentSeqNum,
          );
        }
        et.api.refreshCells();
        return {
          children: cChild,
        };
      },

      cellRendererParams: {
        sequence_num: "sequence_number",
        labelSelector: "value",
        valueSelector: "id",
        default_value: "status_id",
        children: [],
      },
      onCellValueChanged: (evt) => {
        let currentSeqNum = evt.colDef.cellEditorParams?.children.find(
          (x: IStatusValues) => x.id === evt.data.status_id,
        )?.sequence_number;

        gridRef.current!.api.refreshCells({ force: true });

        if (currentSeqNum) {
          handleOnStatusChange({
            ...evt.data,
            oldValue: evt.oldValue,
            newValue: evt.newValue,
            currentSeqNum: currentSeqNum,
            editable: evt.colDef.editable,
          });
        } else {
          gridRef.current!.api.undoCellEditing();
        }
      },
      cellEditorSelector: (params: ICellEditorParams<GroupMasterData>) => {
        return {
          component: SelectAG,
          params: {
            labelSelector: "value",
            valueSelector: "id",
          },
        };
      },
      cellStyle: (params) => ({
        display:
          Number(params?.data?.reference_prescription_detail_id ?? 0) > 0
            ? "none"
            : "table-cell",
      }),
    },
    {
      headerName: "Visit type",
      headerTooltip: "Visit Type",
      field: "visit_type",
      width: 80,
      cellStyle: {
        textAlign: "center",
      },
    },

    {
      headerName: "Slot Timing",
      headerTooltip: "Slot Timing",
      field: "slot_time",
      width: 160,
    },
    {
      headerName: "Booking Date",
      headerTooltip: "Booking Date",
      field: "booking_datetime",
      width: 150,
      valueGetter: (params: any) => {
        return params?.data?.patient?.booking_datetime;
      },
    },

    {
      headerName: "Billing No.",
      headerTooltip: "Billing Number",
      width: 150,
      field: "billing_number",
      cellStyle: { paddingLeft: 0, paddingRight: 0 },
      cellRenderer: (params: ICellRendererParams) => {
        return linkBillingNumber(params);
      },
    },

    {
      headerName: "Payment Status",
      headerTooltip: "Payment Status",
      cellStyle: {
        textAlign: "center",
      },
      width: 115,
      field: "payment_status",
    },

    {
      headerName: "Appt. Date",
      headerTooltip: "Appointment Date",
      field: "appointment_date",
      width: 100,
      cellStyle: {
        textAlign: "center",
      },
      valueGetter: (params: any) => {
        return params?.data?.appointment_date;
      },
    },
    {
      headerName: "Prescription #",
      field: "prescription_number",
      width: 200,
    },
    {
      headerName: "Referred By",
      field: "referred_by_name",
      minWidth: 200,
    },
  ]);

  const getRowId = React.useMemo<GetRowIdFunc>(() => {
    return (params: GetRowIdParams) => {
      return params?.data?.prescription_detail_id
        ? `p${params?.data?.prescription_detail_id}`
        : `b${params?.data?.booking_id}`;
    };
  }, []);
  const handleClose = React.useCallback((isRefresh: boolean) => {
    setAppointmentListPopupProperty({ isShowing: false });
    setInvestigationPopupProperty({ isShowing: false });
    setMedicalHistoryPopupProperty({ isShowing: false });
    setPhysicalExaminationPopupProperty({ isShowing: false });
    setVitalListBoxPopupProperty({ isShowing: false });
    handleOnSearchClick();
  }, []);

  interface IComplainDiagnosisProp {
    is_popup_visible: boolean;
    data?: IAppointmentBookingRes;
  }
  const [complainDiagnosisProp, setComplainDiagnosisProp] = React.useState<
    IComplainDiagnosisProp
  >({
    is_popup_visible: false,
  });

  const handleClickComplainDiagnosis = (params: ICellRendererParams) => {
    setComplainDiagnosisProp((prev) => ({
      ...prev,
      is_popup_visible: true,
      data: params?.data as IAppointmentBookingRes,
    }));
  };

  const handleCloseComplainDiagnosis = (isSuccess: boolean) => {
    if (isSuccess) {
      handleOnSearchClick();
    }

    setComplainDiagnosisProp((prev) => ({
      ...prev,
      is_popup_visible: false,
      data: undefined,
    }));
  };

  const onRowEditingStarted = React.useCallback(
    (event: RowEditingStartedEvent) => {
      console.log("never called - not doing row editing");
    },
    [],
  );

  const onCellEditingStarted = React.useCallback(
    (event: CellEditingStartedEvent) => {
      console.log("cellEditingStarted");
    },
    [],
  );

  const getTstData = async () => {
    var arr = [];
    gridRef.current?.api.stopEditing();
    setTimeout(() => {
      let api = gridRef.current?.api.getRenderedNodes();
    }, 150);
  };

  const handleOnSearchClick = async () => {
    console.log("handleOnSearchClick-", "handleSubmit");

    await handleSubmit(
      async (filledValues: IinitValues) => {
        getAppoitmentList({
          appointment_status_id: filledValues?.appointment_status_id ?? 0,
          appointmentDate: filledValues.appointmentDate,
          doctor_id: filledValues.atc_doctor?.doctor_id ?? 0,
          location_id: filledValues.location ?? 0,
          search_text: filledValues.searchText ? filledValues.searchText : "",
        });
      },
      (param: FieldErrors<IinitValues>) => {
        const fieldError = (Object.keys(param)[0] as unknown) as IinitValues;
        const eProperty = (fieldError as unknown) as keyof FieldErrors<
          IinitValues
        >;
        toast.error(param[eProperty]?.message);
      },
    )();
  };

  const getUrl = async () => {
    let Pdfdata = await GetBookingDetailOrgWiseReportEP({
      appointment_date: (format(dateWatch, "yyyy-MM-dd hh:mm aaa") as unknown) as Date,
      web_page_url: "EMR/AppointmentList",
      report_code: "APPOINTMENT_LIST_PRINT",
      flag: "",
      status: true,
      org_id: 5,
      installation_id: 1,
      is_header: true,
    });

    return URL.createObjectURL(Pdfdata.body as Blob);
  };

  const onHandlePrintClick = async () => {
    try {
      // setSectionProperties((prev) => ({ ...prev, isPrintLoading: true }));
      setSegmentProperties((prev) => ({
        ...prev,
        isPrint: true,
      }));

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
      setSegmentProperties((prev) => ({
        ...prev,
        isPrint: false,
      }));
    }
  };



  //Used to download Excel file
  const getExcelBlob = async (dateWatch: any) => {
    let ExcelData = await GetBookingDetailOrgWiseReportEP({
      appointment_date: (format(dateWatch, "yyyy-MM-dd hh:mm aaa") as unknown) as Date,
      web_page_url: "EMR/AppointmentList",
      report_code: "APPOINTMENT_LIST_PRINT", // Excel report
      flag: "",
      status: true,
      org_id: 5,
      installation_id: 1,
      is_header: true,
    });

    return ExcelData.body as Blob;
  };

  const onHandleExportExcel = async () => {
    try {
      setSegmentProperties((prev) => ({
        ...prev,
        isPrint: true,
      }));
      const response = await GetBookingDetailOrgWiseReportEP({
        appointment_date: (format(dateWatch, "yyyy-MM-dd hh:mm aaa") as unknown) as Date,
        web_page_url: "EMR/AppointmentList",
        report_code: "APPOINTMENT_LIST_EXCEL",
        flag: "",
        status: true,
        org_id: 5,
        installation_id: 1,
        is_header: true,
      });

      if (!response?.body) {
        toast.error("No data received for Excel export");
        setSegmentProperties((prev) => ({
          ...prev,
          isPrint: false,
        }));
        return;
      }

      const blob = new Blob([response.body as BlobPart], {
        type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      });

      const url = window.URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = url;
      link.download = "Appointment_List.xlsx";

      document.body.appendChild(link);
      link.click();

      link.remove();
      window.URL.revokeObjectURL(url);

      setSegmentProperties((prev) => ({
        ...prev,
        isPrint: false,
      }));

    } catch (error) {
      toast.error("Excel export failed.");
      setSegmentProperties((prev) => ({
        ...prev,
        isPrint: false,
      }));
    }
  };


  const dateWatch = watch("appointmentDate");

  React.useEffect(() => {
    if (dateWatch) {
      getAppoitmentList({
        appointment_status_id: 0,
        appointmentDate: dateWatch,
        doctor_id: 0,
        location_id: 0,
        search_text: "",
      });
    }
  }, [dateWatch]);

  const getAppoitmentList = async ({
    appointment_status_id,
    appointmentDate,
    doctor_id,
    location_id,
    search_text,
  }: {
    appointment_status_id: number;
    appointmentDate: Date;
    doctor_id: number;
    location_id: number;
    search_text: string;
  }) => {
    try {
      setIsLoading(true);
      let appointmentDetails = await GetBookingDetailOrgWiseEP(
        5,
        Number(appointment_status_id),
        (format(appointmentDate, "yyyy-MM-dd hh:mm aaa") as unknown) as Date,
        Number(doctor_id ?? 0),
        Number(location_id ?? 0),
        search_text,
        0,
      );

      if (appointmentDetails && Array.isArray(appointmentDetails?.data)) {
        setRowData(appointmentDetails?.data as []);
      } else {
        setRowData([]);
      }
    } catch (error) {
      toast.error(
        "Something went wrong. Please contact AcuTech Solutions Pvt. Ltd.",
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleOnStatusChange = async (vparams: {
    booking_id: number;
    status_id: number;
  }) => {
    let res = await UpdateAppointmentStatusEP(
      5,
      1,
      vparams.booking_id,
      vparams.status_id,
    );

    toast[res.action as "success"](res.title);
    if (res.action !== "success") {
      gridRef.current!.api!.undoCellEditing();
    }
    gridRef.current!.api!.refreshCells({ force: true });
  };

  const onHandleUpdateRefDepartment = async (
    resObj: InsertUpdatePrescriptionRefDepEP,
  ) => {
    try {
      const res = await InsertUpdatePrescriptionRefDepEP(resObj);
      const action = res?.action;
      toast[action as "success"](res?.title);
      if (action !== "success") {
        refreshCells();
      }
    } catch (error) {
      toast.error("Somethig went wrong.");
      refreshCells();
    }
  };

  const refreshCells = () => {
    gridRef.current!.api.undoCellEditing();
    gridRef.current!.api.refreshCells({ force: true });
  };

  // const getRowStyle = (params: RowClassParams) => {
  //   if (params.data.status_sequence_number == 8) {
  //     return { background: "#FFCCCB" };
  //   }
  // };

  const getRowStyle = (params: RowClassParams) => {
    const referredToDeptId = params.data?.referred_to_department_id;
    const treatmentByEmpId = params.data?.treatment_by_employee_id;

    if (
      (referredToDeptId && Number(referredToDeptId) > 0) ||
      (treatmentByEmpId && Number(treatmentByEmpId) > 0)
    ) {
      return { backgroundColor: "#00cccc", color: "white !import" };
    }

    return null;
  };

  console.log("doctorWatch-", doctorWatch);

  const {
    isLoading: isDoctorListLoading,
    error: doctorListError,
    data: doctorList,
    isFetching: isDoctorListFetching,
    isError: isDoctorListError,
    refetch: doctorListRefetch,
  } = useQuery({
    queryKey: ["AppoiointmentListUQ", dateWatch],
    refetchOnWindowFocus: false,
    enabled: dateWatch !== undefined && dateWatch !== null,
    queryFn: async () => {
      const jsonFilter = JSON.stringify({
        flag: "APPT_DEPT_DOCTORS",
        appointment_date: format(dateWatch as Date, "yyyy-MM-dd"),
      });

      let res = await GetDoctorsByOrgLocEP(0, true, 5, 1, jsonFilter);

      if (res?.data) {
        return res.data;
      } else {
        return [];
      }
    },
  });

  const {
    isLoading: isLocationListLoading,
    error: locationListError,
    data: locationList,
    isFetching: isLocationListFetching,
    isError: isLocationListError,
    refetch: locationRefetch,
  } = useQuery({
    queryKey: ["GetAllLocationByOrgIDEP"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      let res = await GetAllLocationByOrgIDEP(0, 5, 1, true);
      if (res.data) {
        if (res.data.length > 0) {
          frmSetValue("location", res.data[0].location_id);
        }

        return res.data;
      } else {
        return [];
      }
    },
  });

  const [bookingStatusList, setBookingStatusList] = React.useState<
    IGetBookingStatusDateWiseEP[]
  >([]);


  const { userPermission } = useCheckAuthentication(
    "EMR/emr_patient_health_document",
  );

  const { userPermission: wellnessUserPermission } = useCheckAuthentication(
    "EMR/emr_patient_wellness",
  );

  const { userPermission: immunizationUserPermission } = useCheckAuthentication(
    "EMR/emr_patient_immunizations",
  );


  const {
    isLoading: isBookStatusLoading,
    error: BookStatusError,
    data: tempBookingSttausList,
    isFetching: isBookStatusFetching,
    isError: isBookStatusError,
    refetch: bookingStatusRefetch,
  } = useQuery({
    queryKey: ["GetBookingStatusDateWiseEP", currentCalenderDate],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      let res = await GetBookingStatusDateWiseEP(
        format(currentCalenderDate, "yyyy-MM-dd"),
        "P1_MONTH_N1",
        1,
        "",
        3,
        0,
        1,
        5,
        true,
      );
      if (res.data) {
        if (res.data.length > 0) {
          return (res.data as IGetBookingStatusDateWiseEP[]) ?? [];
        } else {
          return [];
        }
      } else {
        return [];
      }
    },
  });

  React.useEffect(() => {
    if (tempBookingSttausList) {
      tempBookingSttausList.forEach((x: IGetBookingStatusDateWiseEP) => {
        console.log("tempBookingSttausList 3");
        const temObj = bookingStatusList?.find(
          (y: IGetBookingStatusDateWiseEP) =>
            format(parseISO(y.DateValue ?? ""), "yyyy-MM-dd") ===
            format(parseISO(x.DateValue ?? ""), "yyyy-MM-dd"),
        );

        if (temObj === undefined || temObj === null) {
          console.log("tempBookingSttausList 4", temObj, x);
          setBookingStatusList((prev) => [...prev, x]);
        } else {
          console.log("bookingStatusList-match");
        }
      });
    }

    if (bookingStatusList?.length > 200) {
      const spliceLength = bookingStatusList?.length - 200;

      bookingStatusList.splice(0, spliceLength);
      setBookingStatusList([...bookingStatusList]);

      console.log("bookingStatusList-spliceLength", spliceLength);
    }
  }, [tempBookingSttausList]);

  console.log("bookingStatusList-", bookingStatusList?.length);

  const GroupItems = styled("ul")({
    padding: 0,
  });

  const enableCellSpan = true;

  const handleOnCloseimmunizations = () => {
    setimmunizations({
      isShowing: false,
    });
    //otfetch();
  };

  const handleOnCloseWellness = () => {
    setWellness({
      isShowing: false,
    });
    //otfetch();
  };
  const handleOnClosehealthDocument = () => {
    setHealthDocument({
      isShowing: false,
    });
    //otfetch();
  };
  console.log("selectedBooking", selectedBooking);

  return (
    <React.Fragment>
      <FormProvider {...methods}>
        <Box>
          <ActionContainer>
            <Grid container spacing={1} xs={12}>
              <Grid xs={12} sm={2}>
                <DatePickerRF
                  label="Appointment Date"
                  name="appointmentDate"
                  rules={{ ...vsCheckDate("Appointment Date", true) }}
                  isRequired={true}
                  format="dd/MM/yyyy"
                  inputFormat="dd/MM/yyyy"
                  onDateRender={(
                    date: DayCalendarProps<Date> & {
                      day: Date;
                      selected: boolean;
                    },
                  ) => {
                    const obj =
                      bookingStatusList &&
                      bookingStatusList?.find(
                        (x) =>
                          format(parseISO(x.DateValue), "yyyy-MM-dd") ===
                          format(date.day, "yyyy-MM-dd"),
                      );
                    if (obj) {
                      return {
                        style: {
                          background: obj?.bgColor,
                          color: obj?.color,
                        },
                      };
                    } else {
                      return;
                    }
                  }}
                  onMonthChange={(month: Date) => {
                    setCurrentCalenderDate(month);
                  }}
                  formControlSx={{
                    "& .MuiInput-root": {
                      width: "100%",
                    },
                  }}
                />
              </Grid>

              <Grid xs={12} sm={6}>
                <AutoCompleteRF<IOrgByDoctor>
                  name="atc_doctor"
                  sx={{
                    paddingLeft:
                      doctorWatch?.department_name &&
                        doctorWatch?.department_name !== ""
                        ? "3px"
                        : undefined,
                  }}
                  label={"Doctor"}
                  placeholder={"-- All -- "}
                  startDecorator={
                    doctorWatch?.department_name && (
                      <Typography
                        title="Department"
                        variant="soft"
                        color="primary"
                        level="body-sm"
                        sx={{
                          border: "none",
                          borderTopLeftRadius: "5px",
                          borderBottomLeftRadius: "5px",
                          display: "flex",
                          justifyContent: "center",
                          alignItems: "center",
                          height: "100%",
                          paddingLeft: "6px",
                          paddingRight: "6px",
                        }}
                      >
                        {doctorWatch?.department_name}
                      </Typography>
                    )
                  }
                  optionList={
                    doctorList?.sort(
                      (a: IOrgByDoctor, b: IOrgByDoctor) =>
                        -b?.department_name?.localeCompare(a?.department_name),
                    ) ?? []
                  }
                  getOptionLabel={(option: IOrgByDoctor) =>
                    `${option.full_name}`
                  }
                  isOptionEqualToValue={(
                    option: IOrgByDoctor,
                    value: IOrgByDoctor,
                  ) =>
                    option.full_name === value.full_name &&
                    option?.department_id === value?.department_id
                  }
                  groupBy={(option: IOrgByDoctor) => option.department_code}
                  slotProps={{
                    listbox: {
                      sx: {
                        padding: 0,
                      },
                    },
                  }}
                  renderGroup={(params: AutocompleteRenderGroupParams) => (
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
                  renderOption={(propss: any, option: IOrgByDoctor) => (
                    <AutocompleteOption {...propss} key={option.doctor_id}>
                      {option.full_name}
                    </AutocompleteOption>
                  )}
                  defaultValue={null}
                ></AutoCompleteRF>
              </Grid>

              <Grid xs={12} sm={4}>
                <SelectRF
                  size="sm"
                  name="location"
                  labelId="select-location"
                  label="Select location"
                  variant="outlined"
                  fullWidth
                  defaultValue={0}
                >
                  {locationList &&
                    locationList?.data?.map((itm: ISymLocation) => (
                      <Option key={itm.location_id} value={itm.location_id}>
                        {itm.location_name}
                      </Option>
                    ))}
                </SelectRF>
              </Grid>

              <Grid xs={12} sm={3}>
                <SelectRF
                  label="Appointment Status"
                  variant="outlined"
                  name="appointment_status_id"
                  size="sm"
                  labelId="nationality-simple"
                >
                  <Option value={0}>-- All --</Option>
                  {appStatusList &&
                    appStatusList?.map((item: IStatusValues, index) => (
                      <Option key={item.id} value={item.id}>
                        {item?.value}
                      </Option>
                    ))}
                </SelectRF>
              </Grid>

              <Grid xs={12} sm={4.5}>
                <InputRF
                  fullWidth
                  name="searchText"
                  label="Search"
                  type="text"
                  value={value}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    setValue(e.target.value)
                  }
                ></InputRF>
              </Grid>

              <Grid
                xs={12}
                sm={2}
                sx={{
                  display: "flex",
                  flexDirection: "row",
                  justifyContent: { xs: "center", sm: "left" },
                }}
              >
                <Box
                  sx={{
                    alignSelf: "self-end",
                    display: "flex",
                  }}
                >
                  <Button
                    loading={isLoading}
                    sx={{
                      color: "white",
                      minHeight: "0rem",
                      height: "24px",
                    }}
                    onClick={() => {
                      handleOnSearchClick();
                    }}
                  >
                    Search
                  </Button>
                </Box>

              </Grid>

              <Grid
                xs={12}
                sm={1}
                sx={{
                  display: "flex",
                  flexDirection: "row",
                  justifyContent: { xs: "center", sm: "left" },
                }}
              >
                <Box
                  sx={{
                    alignSelf: "self-end",
                    display: "flex",

                  }}

                >

                  <SplitButtonExample
                    onPrint={onHandlePrintClick}
                    onExcel={onHandleExportExcel}
                    isLoading={segmentProperty.isPrint}
                  />


                </Box>
              </Grid>

            </Grid>
          </ActionContainer>
        </Box>
      </FormProvider>

      <LayoutSet1 sx={{ mt: 1 }} title="Appointment List">
        {AppointmentListPopupProperty.isShowing && (
          <AppointmentListEditPopup
            handleClose={handleClose}
          ></AppointmentListEditPopup>
        )}

        <Box
          className="ag-theme-balham"
          sx={{ height: "calc(100vh - 230px )" }}
        >
          <AgGridReact
            rowData={rowData}
            columnDefs={columnDefs}
            defaultColDef={{
              resizable: true,
              wrapHeaderText: true,
              autoHeaderHeight: true,
            }}
            gridOptions={{
              theme: agGridThemeAT,
              rowSelection: "single",
            }}
            ref={gridRef}
            rowSelection="single"
            getRowId={getRowId}
            singleClickEdit
            getRowClass={(params) => {
              const { referred_to_department_id, treatment_by_employee_id } =
                params.data || {};
              return referred_to_department_id > 0 ||
                treatment_by_employee_id > 0
                ? "highlight-dark-teal"
                : "";
            }}
            onRowEditingStarted={onRowEditingStarted}
            onCellEditingStarted={onCellEditingStarted}
            undoRedoCellEditing={true}
            undoRedoCellEditingLimit={1}
            enableCellSpan={enableCellSpan}
          ></AgGridReact>
        </Box>
      </LayoutSet1>

      {investigationPopupProperty.isShowing && (
        <InvestigationPopup
          handleClose={() => {
            handleClose(true);
          }}
          selectedAppointmentDate={selectedAppointmentDate}
          selectedBookingId={selectedBookingId}
          selectedDoctorId={selectedDoctorId}
          selectedPatientId={selectedPatientId}
          selectedBooking={selectedBooking as ICellRendererParams}
          selectedPrescriptionDetailId={selectedPrescriptionDetailId}
          selectedDepartmentId={selectedDepartmentId}
        ></InvestigationPopup>
      )}
      {medicalHistoryPopupProperty.isShowing && (
        <MedicalHistoryPopupBox
          handleClose={handleClose}
          selectedAppointmentDate={selectedAppointmentDate}
          selectedBookingId={selectedBookingId}
          selectedDoctorId={selectedDoctorId}
          selectedPatientId={selectedPatientId}
          selectedBooking={selectedBooking as ICellRendererParams}
          selectedPrescriptionDetailId={selectedPrescriptionDetailId}
          vhandleOnSearchClick={function (): void { }}
        ></MedicalHistoryPopupBox>
      )}

      {VitalListBoxPopupProperty.isShowing && (
        <PatientVitalPopupBox
          handleClose={handleClose}
          selectedAppointmentDate={selectedAppointmentDate}
          selectedBookingId={selectedBookingId}
          selectedDoctorId={selectedDoctorId}
          selectedPatientId={selectedPatientId}
          selectedBooking={selectedBooking as ICellRendererParams}
          selectedPrescriptionDetailId={selectedPrescriptionDetailId}
          selectedDepartmentId={selectedDepartmentId}
          vhandleOnSearchClick={function (): void { }}
        ></PatientVitalPopupBox>
      )}

      {immunizations.isShowing && (
        <Modal
          open={immunizations?.isShowing}
          onClose={handleOnCloseimmunizations}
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
                width: "calc(100vw - 120px)",
                maxWidth: "none",
                height: "calc(100vh - 80px)",
                maxHeight: "none",
                padding: 0,
                margin: 0,
              }}

            >
              <LayoutSet1 title={"Immunizations"}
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
                    userPermission={immunizationUserPermission}
                    patient_immunizations_id={null}
                    flag={"BOOKING_NUMBER"}
                    refrenceNumber={String(
                      selectedBooking?.data?.booking_number,
                    )}
                  ></Emr_patient_immunizations_section>
                </Grid>
              </LayoutSet1>
            </ModalDialog>
          </ModalOverflow>
        </Modal>
      )}

      {wellness.isShowing && (
        <Modal
          open={wellness?.isShowing}
          onClose={handleOnCloseWellness}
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

              <LayoutSet1 title={"Wellness"} toolbar={
                <Stack direction={'row'} spacing={1} justifyContent={'flex-end'} marginRight={'40px'} width={'100%'}>
                  <ModalClose
                    sx={{
                      position: "static",
                      transform: "none",
                      ml: 1,
                    }}
                  />

                </Stack>}>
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

      {healthDocument.isShowing && (
        <Modal
          open={healthDocument?.isShowing}
          onClose={handleOnClosehealthDocument}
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
              <LayoutSet1 title={"Health Document"} toolbar={
                <Stack direction={'row'} spacing={1} justifyContent={'flex-end'} marginRight={'40px'} width={'100%'}>
                  <ModalClose
                    sx={{
                      position: "static",
                      transform: "none",
                      ml: 1,
                    }}
                  />

                </Stack>}>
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
      {/* {PhysicalExaminationPopupProperty.isShowing && (
        <PhysicalExaminationPopup
          handleClose={handleClose}
          selectedAppointmentDate={selectedAppointmentDate}
          selectedBookingId={selectedBookingId}
          selectedDoctorId={selectedDoctorId}
          selectedPatientId={selectedPatientId}
          selectedBooking={selectedBooking}
          selectedIsFinal={selectedIsFinal}
        ></PhysicalExaminationPopup>
      )} */}

      {complainDiagnosisProp?.is_popup_visible === true && (
        <Msm_primary_complain_diagn_popup
          handleClose={handleCloseComplainDiagnosis}
          selectedBooking={
            complainDiagnosisProp?.data as IAppointmentBookingRes
          }
        ></Msm_primary_complain_diagn_popup>
      )}
    </React.Fragment>
  );
};
export default React.memo(AppointmentList);
ActionCellRender.displayName = "ActionCellRender";
