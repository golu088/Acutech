import * as React from "react";
import {
  Avatar,
  Box,
  Grid,
  IconButton,
  Modal,
  ModalClose,
  ModalDialog,
  ModalOverflow,
  Stack,
  Tooltip,
  Typography,
} from "@mui/joy";
import Hcs_user_help_desk_opd_filter from "./filter_segment/hcs_user_help_desk_opd_filter";
import {
  IGetUserOPDHelpDeskEP,
  IHcsUserHelpDeskFormTab,
  IHelpDesh1OPDDefValue2,
} from "./Ihcs_user_help_desk";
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
import { GlobalDateFormat, GlobalDateTimeFormat, openTargetUrl } from "@acutech_utils/appConstants";
import { format, parseISO } from "date-fns";
import { IStatusValues } from "@acutech_WEP_GLOBAL/SYM/SYM_StatusWEB/ISYM_StatusWEB";
import { GetStatusValueEP } from "@acutech_WEP_GLOBAL/SYM/SYM_StatusWEB/SYM_StatusWEB";
import { agGridThemeAT } from "@acutech_appearance/agGridThemes";
import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import PatientChipAT from "@acutech_lib/PatientChipAT";
import { IGetSystemProfileValuesEP } from "@acutech_WEP_GLOBAL/SYM/sym_profilesWEB/Isym_profilesWEB";
import VaccinesIcon from "@mui/icons-material/Vaccines";
import AssignmentIcon from "@mui/icons-material/Assignment";
import SelfImprovementIcon from "@mui/icons-material/SelfImprovement";
import MonitorHeartIcon from "@mui/icons-material/MonitorHeart";
import PatientVitalPopupBox from "@acutech_modules/EMR/emr_patient_vitals/PatientVitalPopupBox";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import Emr_patient_immunizations_section from "@acutech_modules/EMR/emr_patient_immunizations/emr_patient_immunizations_section";
import Emr_patient_wellness_record_section from "@acutech_modules/EMR/emr_patient_wellness_record/emr_patient_wellness_record_section";
import Emr_patient_health_document_section from "@acutech_modules/EMR/emr_patient_health_document/emr_patient_health_document_section";
import { GetSystemProfileValuesEP } from "@acutech_WEP_GLOBAL/SYM/sym_profilesWEB/sym_profilesWEB";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";
import { IPermissionData } from "@acutech_WEP_GLOBAL/SYM/sym_user_permissionsWEB/Isym_user_permissionsWEB";

const columnPaddding = { paddingLeft: 4, paddingRight: 4 };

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

type Status =
  | "Booked"
  | "Checked-In"
  | "On Hold"
  | "Visited"
  | "Cancelled"
  | "Awaiting";

interface StatusTransitions {
  [key: string]: Status[];
}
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
  }: {
    params: ICellRendererParams;
    handleClickOpenVitalListBox: (params: ICellRendererParams) => void;
    department_id: number;
    gridRef: any;
    handleClickImmunizationsListBox: (params: ICellRendererParams) => void;
    handleClickWellnessListBox: (params: ICellRendererParams) => void;
    handleClickhealthDocumentListBox: (params: ICellRendererParams) => void;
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
            x?.system_profile_name === "HCS_HELP_DESK_LIST_FIRST_BUTTONS",
        );

      const res =
        vData?.profile_defined_value ?? vData?.profile_default_value ?? "";

      return res && res !== "" && (JSON.parse(res) as IButtonList[]);
    }, [profileValue]);

    console.log("HCS_HELP_DESK_LIST_FIRST_BUTTONS-", filteredData);

    return (
      <Box sx={{ marginTop: "4px", display: "flex", flexDirection: "row" }}>
        {filteredData &&
          filteredData?.map((x: IButtonList) => {
            if (x?.button_code === "VITAL") {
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

interface IPops {
  tab_details: IHcsUserHelpDeskFormTab | undefined;
  admissionPermission?: IPermissionData;
  billingPermission?: IPermissionData;
  advBookingPermission?: IPermissionData;
}

const Hcs_user_help_desk_opd_sgm = ({ tab_details, admissionPermission, billingPermission, advBookingPermission }: IPops) => {
  const columns = tab_details?.tab_opd_table_view?.columns;
  const [filteredCount, setFilteredCount] = React.useState(0);
  const [filterText, setFilterText] = React.useState("");


  const [selectedBooking, setselectedBooking] = React.useState<
    ICellRendererParams
  >();
  const [
    VitalListBoxPopupProperty,
    setVitalListBoxPopupProperty,
  ] = React.useState({
    isShowing: false,
  });

  const gridContext = React.useRef({
    admissionPermission,
    billingPermission,
    advBookingPermission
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

  const { userPermission } = useCheckAuthentication(
    "EMR/emr_patient_health_document",
  );

  const { userPermission: wellnessUserPermission } = useCheckAuthentication(
    "EMR/emr_patient_wellness",
  );

  const { userPermission: immunizationUserPermission } = useCheckAuthentication(
    "EMR/emr_patient_immunizations",
  );

  const [filterData, setFilterData] = React.useState<IHelpDesh1OPDDefValue2>();
  const gridRef = React.useRef<AgGridReact<IGetUserOPDHelpDeskEP>>(null);

  React.useEffect(() => {
    gridContext.current.admissionPermission = admissionPermission;
    gridContext.current.billingPermission = billingPermission;
    gridContext.current.advBookingPermission = advBookingPermission;

    gridRef.current?.api?.refreshCells({
      force: true,
      columns: ["advance_booking_number", "billing_number"],
    });
  }, [
    admissionPermission,
    billingPermission,
    advBookingPermission,
  ]);

  const { data: statusList } = useQuery<IStatusValues[]>({
    queryKey: ["hcs_user_help_desk_opd_filter", "GetStatusValueEP"],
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

  const handleClickOpenVitalListBox = (params: ICellRendererParams) => {
    console.log("check121312312", params);
    debugger;
    setselectedBooking(params);

    setVitalListBoxPopupProperty({ isShowing: true });
    // setSelectedPrescriptionDetailId(params?.data?.prescription_detail_id);
    // setSelectedBookingId(params?.data?.booking_id);
    // setSelectedDoctorId(params?.data?.doctor_id);
    // setSelectedAppointmentDate(params?.data?.appointment_date_selected);
    // setSelectedDepartmentId(params?.data?.doctor_details?.department_id);
    // setSelectedPatientId(params?.data?.patient?.patient_id);
  };

  const handleClickImmunizationsListBox = (params: ICellRendererParams) => {
    console.log("check121312312", params);
    debugger;
    setselectedBooking(params);

    setimmunizations({ isShowing: true });
  };

  const handleClickWellnessListBox = (params: ICellRendererParams) => {
    console.log("check121312312", params);
    debugger;
    setselectedBooking(params);

    setWellness({ isShowing: true });
  };
  const handleClickhealthDocumentListBox = (params: ICellRendererParams) => {
    console.log("check121312312", params);
    debugger;
    setselectedBooking(params);

    setHealthDocument({ isShowing: true });
  };
  const handleClose = React.useCallback((isRefresh: boolean) => {
    setVitalListBoxPopupProperty({ isShowing: false });
    setHealthDocument({
      isShowing: false,
    });
    setimmunizations({
      isShowing: false,
    });
    setWellness({
      isShowing: false,
    });

    //handleOnSearchClick();
  }, []);
  const getSyatemProfiles = async () => {
    const profileNames = "HCS_HELP_DESK_LIST_FIRST_BUTTONS";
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
      headerName: columns?.lbl_consultant_name?.column_display_name_1,
      headerTooltip: columns?.lbl_consultant_name?.column_tool_tip ?? "",
      hide: columns?.lbl_consultant_name?.column_visibility !== true,
      field: "doctor_name",
      cellStyle: columnPaddding,
      minWidth: 230,
      sortable: true,
      tooltipValueGetter: (params) => params?.data?.doctor_name ?? "",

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
      headerName: columns?.lbl_visiting_status?.column_display_name_1,
      headerTooltip: columns?.lbl_visiting_status?.column_tool_tip ?? "",
      hide: columns?.lbl_visiting_status?.column_visibility !== true,
      field: "visiting_status",
      maxWidth: 100,
      cellStyle: { ...columnPaddding, textAlign: "center" },
      sortable: true,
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
      maxWidth: 100,
      cellStyle: { ...columnPaddding, textAlign: "center" },
      sortable: true,

    },
    {
      headerName: columns?.lbl_department?.column_display_name_1,
      headerTooltip: columns?.lbl_department?.column_tool_tip ?? "",
      hide: columns?.lbl_department?.column_visibility !== true,
      field: "department_name",
      maxWidth: 150,
      cellStyle: { ...columnPaddding },
      sortable: true,

    },
    {
      headerName: columns?.lbl_token_no?.column_display_name_1,
      headerTooltip: columns?.lbl_token_no?.column_tool_tip ?? "",
      hide: columns?.lbl_token_no?.column_visibility !== true,
      field: "token_number",
      maxWidth: 80,
      cellStyle: { ...columnPaddding, textAlign: "center" },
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
      sortable: true,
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
      colId: "advance_booking_number",
      headerName: columns?.lbl_advance_booking_no?.column_display_name_1,
      headerTooltip: columns?.lbl_advance_booking_no?.column_tool_tip ?? "",
      hide: columns?.lbl_advance_booking_no?.column_visibility !== true,
      field: "advance_booking_number",
      cellStyle: columnPaddding,
      sortable: true,
      maxWidth: 125,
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
      colId: "billing_number",
      headerName: "OPD Bill No.",
      headerTooltip: "OPD Bill No.",
      hide: columns?.lbl_opd_visit_no?.column_visibility !== true,
      field: "billing_number",
      cellStyle: columnPaddding,
      maxWidth: 110,
      sortable: true,
      cellRenderer: OPDBillingNumberCellRenderer,
      cellRendererParams: {
        deferRender: true
      },
      loadingCellRenderer: (params: ILoadingCellRendererParams) => (
        params?.data?.billing_number
      )
    },
    {
      headerName: columns?.lbl_payment_status?.column_display_name_1,
      headerTooltip: columns?.lbl_payment_status?.column_tool_tip ?? "",
      hide: columns?.lbl_payment_status?.column_visibility !== true,
      field: "payment_status",
      cellStyle: columnPaddding,
      maxWidth: 90,
      sortable: true,
    },
    {
      headerName: columns?.lbl_appointment_status?.column_display_name_1,
      headerTooltip: columns?.lbl_appointment_status?.column_tool_tip ?? "",
      hide: columns?.lbl_appointment_status?.column_visibility !== true,
      field: "STATUS",
      cellStyle: columnPaddding,
      maxWidth: 120,
      sortable: true,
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
  const {
    data: dataList,
    isLoading: dataSearching,
    isFetching: isDataFetching,
  } = useQuery({
    queryKey: ["hcs_user_help_desk_opd", "GetUserOPDHelpDeskEP", filterData],
    refetchOnWindowFocus: false,
    enabled: filterData != undefined,
    queryFn: async () => {
      const res = await GetUserOPDHelpDeskEP(
        (filterData?.ddl_doctor_ids as string) ?? "",
        (filterData?.ddl_room_display_group_ids as string) ?? "",
        (filterData?.ddl_room_ids as string) ?? "",
        (filterData?.ddl_status_ids as string) ?? "",
        filterData?.dt_from_date?.toISOString() ?? "",
        filterData?.dt_to_date?.toISOString() ?? "",
        filterData?.txt_search_key ?? "",
        filterData?.ddl_slot_time ?? "",
        `${filterData?.ddl_booking_source ?? 0}`,
        "",
        true,
        5,
        1,
      );
      return res?.data;
    },
  });

  const onHandleFilterBn = React.useCallback((data: IHelpDesh1OPDDefValue2) => {
    setFilterData(data);
  }, []);

  const getRowId = React.useCallback((params: GetRowIdParams) => {
    return `${params.data.service_booking_id}_${params?.data?.calendar_value_id}_${params?.data?.status_id}`;
  }, []);

  const updateFilteredCount = (params: FilterChangedEvent) => {
    const filteredRows = params?.api?.getDisplayedRowCount();
    setFilteredCount(filteredRows);
  };

  React.useEffect(() => {
    setFilteredCount(dataList?.length ?? 0);
  }, [dataList]);

  const onHandleFilterChange = React.useCallback((data: string) => {
    setFilterText(data ?? "");
  }, []);

  return (
    <Grid container sx={containerSpacing2CSS}>
      {tab_details?.tab_opd_filter?.tab_visibility === true && (
        <Grid xs={12} mt={1}>
          <Hcs_user_help_desk_opd_filter
            onHandleFilterBn={onHandleFilterBn}
            isLoading={dataSearching}
            dataCount={filteredCount ?? 0}
            statusList={statusList as IStatusValues[]}
            onHandleFilterChange={onHandleFilterChange}
            tab_details={tab_details?.tab_opd_filter}
            isDataFetching={isDataFetching}
          ></Hcs_user_help_desk_opd_filter>
        </Grid>
      )}

      {tab_details?.tab_opd_table_view?.tab_visibility === true && (
        <Grid xs={12} mt={"8px"}>
          <Box
            className="ag-theme-balham"
            sx={{
              width: "100%",
              height: "calc(100vh - 190px)",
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
              rowData={dataSearching ? null : dataList ?? []}
              columnDefs={columnDefs}
              context={gridContext.current}
              ref={gridRef}
              getRowId={getRowId}
              rowSelection="single"
              quickFilterText={filterText}
              onFilterChanged={updateFilteredCount}
              getRowClass={(params) => {
                return params?.data?.status_value === "Cancelled"
                  ? "row-cancelled"
                  : undefined;
              }}
              gridOptions={{
                theme: agGridThemeAT,
              }}
              defaultColDef={{
                sortable: false,
                resizable: true,
                suppressMovable: false,
                lockPinned: false,
              }}
              loading={dataSearching}
              debounceVerticalScrollbar={true}
              tooltipShowDelay={500}
              tooltipShowMode='whenTruncated'
            ></AgGridReact>
          </Box>
        </Grid>
      )}
      {VitalListBoxPopupProperty.isShowing && (
        <PatientVitalPopupBox
          handleClose={handleClose}
          selectedAppointmentDate={selectedBooking?.data?.appointment_date}
          selectedBookingId={0}
          selectedDoctorId={selectedBooking?.data?.electedBooking?.data}
          selectedPatientId={
            selectedBooking?.data?.patient_visitor_details?.patient_id
          }
          selectedBooking={selectedBooking as ICellRendererParams}
          selectedPrescriptionDetailId={0}
          selectedDepartmentId={0}
          vhandleOnSearchClick={function (): void { }}
        ></PatientVitalPopupBox>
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
          <ModalOverflow>
            <ModalDialog
              size="lg"
              layout="center"
              sx={{ padding: "unset", margin: "unset" }}
            >
              <ModalClose
                size="sm"
                sx={{
                  position: "absolute",
                  top: 8,
                  right: 8,
                  backgroundColor: "transparent",
                  boxShadow: "none",
                  "&:hover": {
                    backgroundColor: "transparent",
                  },
                }}
              />
              <LayoutSet1 title={"Immunizations"} sx={{ overflow: "auto" }}>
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
          onClose={handleClose}
          sx={{
            "& .MuiBackdrop-root": {
              animation: "fadeIn 0.3s ease-in-out",
            },
          }}
        >
          <ModalOverflow>
            <ModalDialog
              size="lg"
              layout="center"
              sx={{ padding: "unset", margin: "unset" }}
            >
              <ModalClose
                size="sm"
                sx={{
                  position: "absolute",
                  top: 8,
                  right: 8,
                  backgroundColor: "transparent",
                  boxShadow: "none",
                  "&:hover": {
                    backgroundColor: "transparent",
                  },
                }}
              />

              <LayoutSet1 title={"Wellness"} sx={{ overflow: "auto" }}>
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
          onClose={handleClose}
          sx={{
            "& .MuiBackdrop-root": {
              animation: "fadeIn 0.3s ease-in-out",
            },
            width: "1000px",
          }}
        >
          <ModalOverflow>
            <ModalDialog
              size="md"
              layout="center"
              sx={{ padding: "unset", margin: "unset" }}
            >
              <ModalClose
                size="sm"
                sx={{
                  position: "absolute",
                  top: 8,
                  right: 8,
                  backgroundColor: "transparent",
                  boxShadow: "none",
                  "&:hover": {
                    backgroundColor: "transparent",
                  },
                }}
              />
              <LayoutSet1 title={"Health Document"} sx={{ overflow: "auto" }}>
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
    </Grid>
  );
};

export default React.memo(Hcs_user_help_desk_opd_sgm);
Hcs_user_help_desk_opd_sgm.displayName = "Hcs_user_help_desk_opd_sgm";
ActionCellRender.displayName = "ActionCellRender";
