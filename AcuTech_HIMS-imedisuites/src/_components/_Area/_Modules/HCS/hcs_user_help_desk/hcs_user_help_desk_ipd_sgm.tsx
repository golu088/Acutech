import * as React from "react";
import {
  Avatar,
  Box,
  Chip,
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
import PushPinIcon from "@mui/icons-material/PushPin";
import {
  IDoctorList,
  IHcsUserHelpDeskFormTab,
  IHelpDesh1DefValue,
  IUserHelpDesk1Response,
} from "./Ihcs_user_help_desk";
import { useQuery } from "@tanstack/react-query";
import { GetUserHelpDesk1EP } from "@acutech_WEP_GLOBAL/HCS/hcs_helpdeskWEB/hcs_helpdeskWEB";
import {
  ColDef,
  GetRowIdParams,
  ICellRendererParams,
  IHeaderParams,
  ILoadingCellRendererParams,
  ITooltipParams,
} from "ag-grid-community";
import { AgGridReact } from "ag-grid-react";
import { GlobalDateTimeFormat, openTargetUrl } from "@acutech_utils/appConstants";
import { format, parseISO } from "date-fns";
import Hcs_user_help_desk_ipd_filter from "./filter_segment/hcs_user_help_desk_ipd_filter";
import { agGridThemeAT } from "@acutech_appearance/agGridThemes";
import { IGetSystemProfileValuesEP } from "@acutech_WEP_GLOBAL/SYM/sym_profilesWEB/Isym_profilesWEB";
import VaccinesIcon from "@mui/icons-material/Vaccines";
import AssignmentIcon from "@mui/icons-material/Assignment";
import SelfImprovementIcon from "@mui/icons-material/SelfImprovement";
import MonitorHeartIcon from "@mui/icons-material/MonitorHeart";
import { GetSystemProfileValuesEP } from "@acutech_WEP_GLOBAL/SYM/sym_profilesWEB/sym_profilesWEB";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import Emr_patient_health_document_section from "@acutech_modules/EMR/emr_patient_health_document/emr_patient_health_document_section";
import Emr_patient_wellness_record_section from "@acutech_modules/EMR/emr_patient_wellness_record/emr_patient_wellness_record_section";
import PatientVitalPopupBox from "@acutech_modules/EMR/emr_patient_vitals/PatientVitalPopupBox";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";
import DescriptionIcon from "@mui/icons-material/Description";
import ReceiptLongIcon from "@mui/icons-material/ReceiptLong";
import SummarizeIcon from "@mui/icons-material/Summarize";
import PatientChipAT from "@acutech_lib/PatientChipAT";
import { IPermissionData } from "@acutech_WEP_GLOBAL/SYM/sym_user_permissionsWEB/Isym_user_permissionsWEB";
const columnPaddding = { paddingLeft: 4, paddingRight: 4 };
interface IButtonList {
  button_code: string;
  button_name: string;
  button_tooltip: string;
}


const AdmissionNumberCellRenderer = (
  params: ICellRendererParams
) => {
  const admissionNumber =
    params?.data?.patient_admission_number ?? "";

  const patientEncounterId =
    params?.data?.patient_encounter_id ?? 0;

  const admissionPermission =
    params?.context?.admissionPermission as IPermissionData | undefined;

  const canView =
    admissionPermission?.view_allowed === true;

  const targetUrl =
    `/HCS/hcs_patient_admission?patient_encounter_id=${patientEncounterId}`;

  if (!canView) {
    return (
      <span
        style={{
          display: "block",
          width: "100%",
          cursor: "default",
        }}
      >
        {admissionNumber}
      </span>
    );
  }

  return (
    <span
      title="Click To View Admisison Page."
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
      {admissionNumber}
    </span>
  );
};

const BillingNumberCellRenderer = (
  params: ICellRendererParams
) => {
  const billingNumber =
    params?.data?.billing_number ?? "";

  const patientEncounterId =
    params?.data?.patient_encounter_id ?? 0;

  const billingPermission =
    params?.context?.billingPermission as IPermissionData | undefined;

  const canView =
    billingPermission?.view_allowed === true;

  const targetUrl =
    `/BMS/bms_billing?bill_type=IPD&patient_encounter_id=${patientEncounterId}`;

  if (!canView) {
    return (
      <span
        style={{
          display: "block",
          width: "100%",
          cursor: "default",
        }}
      >
        {billingNumber}
      </span>
    );
  }

  return (
    <span
      title="Click To View Billing Page."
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
      {billingNumber}
    </span>
  );
};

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

    const iswellnessSaved = Boolean(
      params?.data?.saved_status?.is_wellness_saved ?? false,
    );
    const ishealthDocumentSaved = Boolean(
      params?.data?.saved_status?.is_healthDocument_saved ?? false,
    );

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

    return (
      <Box sx={{ marginTop: "4px", display: "flex", flexDirection: "row" }}>

        <Tooltip
          arrow
          title="Discharge Summary"
          sx={{ mx: 0.5 }}
        >
          <IconButton
            sx={{ mt: "-6px" }}
            onClick={() => {
              const encounterId = params?.data?.patient_encounter_id;

              window.open(
                `/HCS/hcs_patient_edischarge_summary?bill_type=IPD&patient_encounter_id=${encounterId}`,
                "_blank"
              );
            }}
          >
            <SummarizeIcon color="primary" />
          </IconButton>
        </Tooltip>

        <Tooltip
          arrow
          title="Progress Sheet"
          sx={{ mx: 0.5 }}
        >
          <IconButton
            sx={{ mt: "-6px" }}
            onClick={() => {
              const encounterId = params?.data?.patient_encounter_id;
              const doctorId = params?.data?.doctor_id;

              window.open(
                `/EMR/Eprescription?ref=PRS&patient_encounter_id=${encounterId}&doctor_id=${doctorId}&prescription_detail_id=0`,
                "_blank"
              );
            }}
          >
            <ReceiptLongIcon color="primary" />
          </IconButton>
        </Tooltip>

        {filteredData &&
          filteredData?.map((x: IButtonList) => {
            if (x?.button_code === "WELLNESS") {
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
                    />
                  </IconButton>
                </Tooltip>
              );
            }
          })}


      </Box>
    );
  },
);


const consultantNameRenderer = (props: ICellRendererParams) => {
  const doctorList = props?.data?.doctor_list;

  return (
    <Stack
      sx={{
        flexDirection: "row",
        width: "100%",
        gap: "6px",
      }}
    >
      {doctorList &&
        doctorList?.map((x: IDoctorList, index: number) => (
          <Chip key={index} sx={{ fontSize: "10px" }}>
            {x?.employee_name}
          </Chip>
        ))}
    </Stack>
  );
};

interface IPops {
  tab_details: IHcsUserHelpDeskFormTab | undefined;
  admissionPermission?: IPermissionData;
  billingPermission?: IPermissionData;
}

const Hcs_user_help_desk_ipd_sgm = ({ tab_details, admissionPermission, billingPermission }: IPops) => {

  const columns = tab_details?.tab_table_view?.columns;
  const [filterData, setFilterData] = React.useState<IHelpDesh1DefValue>();
  const gridRef = React.useRef<AgGridReact<IUserHelpDesk1Response>>(null);

  const { userPermission } = useCheckAuthentication(
    "EMR/emr_patient_health_document",
  );

  const { userPermission: wellnessUserPermission } = useCheckAuthentication(
    "EMR/emr_patient_wellness",
  );

  const [immunizations, setimmunizations] = React.useState({
    isShowing: false,
  });


  const gridContext = React.useRef({
    admissionPermission,
    billingPermission,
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
  const [
    VitalListBoxPopupProperty,
    setVitalListBoxPopupProperty,
  ] = React.useState({
    isShowing: false,
  });

  React.useEffect(() => {
    gridContext.current.admissionPermission = admissionPermission;
    gridContext.current.billingPermission = billingPermission;

    gridRef.current?.api?.refreshCells({
      force: true,
      columns: [
        "patient_admission_number",
        "billing_number",
      ],
    });
  }, [admissionPermission, billingPermission]);

  const {
    data: dataList,
    isLoading: dataSearching,
    isFetching: isDataFetching,
  } = useQuery({
    queryKey: ["hcs_user_help_desk_ipd", "IPD DATA", filterData],
    enabled: !!filterData,
    refetchOnWindowFocus: false,
    queryFn: async () => {
      const res = await GetUserHelpDesk1EP(
        format(filterData?.dt_from_date as Date, "yyyy-MM-dd"),
        format(filterData?.dt_to_date as Date, "yyyy-MM-dd"),
        filterData?.ddl_sponsor_id ?? 0,
        filterData?.txt_page_size ?? 0,
        filterData?.ddl_nursing_station_id ?? 0,
        filterData?.txt_search_key ?? "",
        filterData?.tgl_filter_flag ?? "",
        true,
        1,
        5,
      );

      const data = res?.data;

      const vData =
        data &&
        data?.map((x: IUserHelpDesk1Response) => {
          const doctorList = x?.doctor_list
            ? JSON.parse(x?.doctor_list as string)
            : undefined;
          const patientDetails =
            x?.patient_details && x?.patient_details !== ""
              ? JSON.parse(x?.patient_details as string)
              : undefined;
          const patientAddressDetails =
            x?.patient_address_details && x?.patient_address_details !== ""
              ? JSON.parse(x?.patient_address_details as string)
              : undefined;

          const res: IUserHelpDesk1Response = {
            ...x,
            doctor_list: doctorList,
            patient_address_details: patientAddressDetails,
            patient_details: patientDetails,
          };

          return res;
        });

      return vData;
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
      headerName: columns?.lbl_serial_number?.column_display_name_1,
      headerTooltip: columns?.lbl_serial_number?.column_tool_tip ?? "",
      hide: columns?.lbl_serial_number?.column_visibility !== true,
      field: "sl_no",
      maxWidth: 45,
      headerComponentParams: { style: columnPaddding },
      valueGetter: (params: any) => params.node.rowIndex + 1,
      cellStyle: { ...columnPaddding, textAlign: "center" },

      pinned: true,

    },
    {
      colId: "ssn",
      headerName: "Reg. No.",
      headerTooltip: "Registration Number",
      valueGetter: (params) => params?.data?.patient_details?.ssn ?? "",
      width: 100,
      cellStyle: { ...columnPaddding, textAlign: "center" },

      hide: true,
      sortable: true,

    },
    {
      colId: "patient_admission_number",
      headerName: columns?.lbl_admission_num?.column_display_name_1,
      headerTooltip: columns?.lbl_admission_num?.column_tool_tip ?? "",
      hide: columns?.lbl_admission_num?.column_visibility !== true,
      field: "patient_admission_number",
      minWidth: 60,
      maxWidth: 120,
      cellStyle: { ...columnPaddding },
      sortable: true,
      cellRenderer: AdmissionNumberCellRenderer,
      cellRendererParams: {
        deferRender: true
      },
      loadingCellRenderer: (params: ILoadingCellRendererParams) => (
        params?.data?.patient_admission_number
      )

    },
    {
      cellStyle: columnPaddding,

      valueGetter: (params) => {
        try {
          const type = params?.colDef?.field;
          const data = params?.data;

          const admDate =
            data?.actual_encounter_date_time &&
              data?.actual_encounter_date_time !== ""
              ? format(
                parseISO(data?.actual_encounter_date_time),
                GlobalDateTimeFormat(),
              )
              : "";
          const discDate =
            data?.released_date_time &&
              data?.released_date_time !== null &&
              data?.released_date_time !== ""
              ? format(
                parseISO(data?.released_date_time),
                GlobalDateTimeFormat(),
              )
              : "";

          if (type === "Adm_Date") {
            return admDate;
          } else {
            return admDate && admDate !== ""
              ? admDate +
              ((discDate && discDate !== "" ? " / " : "") + discDate)
              : "";
          }
        } catch (error) {
          return "";
        }
      },
      comparator: (valueA, valueB, nodeA, nodeB) => {
        const dateA = nodeA?.data?.actual_encounter_date_time
          ? new Date(nodeA.data.actual_encounter_date_time).getTime()
          : 0;
        const dateB = nodeB?.data?.actual_encounter_date_time
          ? new Date(nodeB.data.actual_encounter_date_time).getTime()
          : 0;
        return dateA - dateB;
      },
      sortable: true,
    },
    {

      headerName: columns?.discharge_number?.column_display_name_1 ?? "Discharge No.",
      headerTooltip: columns?.discharge_number?.column_tool_tip ?? "Discharge Number",
      field: "discharge_number",
      hide: true,
      minWidth: 100,
      maxWidth: 110,
      cellStyle: columnPaddding,
      sortable: true,
    },
    {
      headerName: columns?.lbl_sponsor?.column_display_name_1,
      headerTooltip: columns?.lbl_sponsor?.column_tool_tip ?? "",
      hide: columns?.lbl_sponsor?.column_visibility !== true,
      field: "customer_number",
      cellStyle: columnPaddding,
      width: 100,
      sortable: true,

      cellRenderer: (params: ICellRendererParams) => {
        const customerName = params?.data?.customer_name ?? "";

        return (
          <span
            title={customerName}
            style={{
              width: "100%",
              overflow: "hidden",
              whiteSpace: "nowrap",
              textOverflow: "ellipsis",
              display: "block",
            }}
          >
            {params?.data?.customer_number ?? ""}
          </span>
        );
      },
    },
    {
      colId: "patient_details",
      headerName: columns?.lbl_patient_details?.column_display_name_1,
      headerTooltip: columns?.lbl_patient_details?.column_tool_tip ?? "",
      hide: columns?.lbl_patient_details?.column_visibility !== true,
      cellStyle: columnPaddding,
      cellRendererParams: {
        deferRender: true
      },
      minWidth: 220,
      comparator: (valueA, valueB, nodeA, nodeB) => {
        const patientA =
          nodeA?.data?.patient_details?.patient_name?.trim()?.toLowerCase() ?? "";

        const patientB =
          nodeB?.data?.patient_details?.patient_name?.trim()?.toLowerCase() ?? "";

        return patientA.localeCompare(patientB);
      },
      cellRenderer: (params: ICellRendererParams) => {
        return (
          <PatientChipAT
            patient_id={params.data?.patient_details?.patient_id}
            patient={params.data.patient_details}
          ></PatientChipAT>
        );
      },
      sortable: true,

      tooltipValueGetter: (params: ITooltipParams) =>
        params?.data?.patient_details?.patient_name ?? "",

    },
    {
      headerName: "Action",
      headerTooltip: "Action",
      field: "Action",
      width: 130,
      cellStyle: {
        ...columnPaddding,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      },

      cellEditorParams: { children: [] },
      cellRendererParams: {
        deferRender: true
      },
      cellRenderer: (params: ICellRendererParams) => {
        return (
          <ActionCellRender
            params={params}
            handleClickOpenVitalListBox={handleClickOpenVitalListBox}
            // department_id={getValues("atc_doctor.department_id") ?? 0}
            department_id={0}
            gridRef={gridRef}
            handleClickImmunizationsListBox={handleClickImmunizationsListBox}
            handleClickWellnessListBox={handleClickWellnessListBox}
            handleClickhealthDocumentListBox={handleClickhealthDocumentListBox}
          ></ActionCellRender>
        );
      },
    },
    {
      headerName: "Bed Details",
      headerTooltip: "Bed No. - Room No. / Category",
      hide: columns?.lbl_bed_number?.column_visibility !== true,
      width: 180,


      cellStyle: {
        ...columnPaddding,
        display: "flex",
        alignItems: "center",
      },
      cellRendererParams: {
        deferRender: true
      },
      cellRenderer: (params: ICellRendererParams) => {
        const data = params?.data;

        const roomNo = data?.room_number ?? "";
        const bedName = data?.bed_name ?? "";
        const bedNo = data?.bed_number ?? "";
        const category = data?.facility_name ?? "";
        const floor = data?.floor_name ?? "";
        const floorNum = data?.floor_number ?? "";
        const ward = data?.room_name ?? "";

        const roomBed =
          roomNo || bedNo ? `${bedNo} - ${roomNo}` : "";

        const displayValue = [roomBed, category]
          .filter((x) => x && x !== "")
          .join(" / ");

        return (
          <Tooltip
            arrow
            placement="top-start"
            variant="outlined"
            sx={{
              "--Tooltip-radius": "6px",
              "--Tooltip-bg": "#f3f3f3",
              "--Tooltip-color": "#000",
              border: "1px solid #9e9e9e",
              boxShadow: "0 2px 6px rgba(0,0,0,0.18)",
              fontSize: "11px",
              maxWidth: 260,
              p: 0.8,
            }}
            title={
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 0.6,
                  py: 0.3,
                  minWidth: 180,
                }}
              >
                {[
                  { label: "Bed Name", value: bedName || "-" },
                  { label: "Bed #", value: bedNo || "-" },
                  { label: "Room Name", value: ward || "-" },
                  { label: "Room #", value: roomNo || "-" },
                  { label: "Floor #", value: floorNum || "-" },
                  { label: "Floor Name", value: floor || "-" },
                  { label: "Category Name", value: category || "-" },
                ].map((item, index) => (
                  <Box
                    key={index}
                    sx={{
                      display: "flex",
                      alignItems: "flex-start",
                      lineHeight: 1.2,
                    }}
                  >
                    <Box
                      sx={{
                        minWidth: 95,
                        fontWeight: 700,
                        fontSize: "11px",
                      }}
                    >
                      {item.label}
                    </Box>

                    <Box
                      sx={{
                        px: 0.5,
                        fontWeight: 700,
                        fontSize: "11px",
                      }}
                    >
                      :
                    </Box>

                    <Box
                      sx={{
                        fontSize: "11px",
                        wordBreak: "break-word",
                      }}
                    >
                      {item.value}
                    </Box>
                  </Box>
                ))}
              </Box>
            }
          >
            <Box
              sx={{
                height: "100%",
                width: "100%",
                display: "flex",
                alignItems: "center",
                overflow: "hidden",
                whiteSpace: "nowrap",
                textOverflow: "ellipsis",
                fontSize: "0.65rem",
                lineHeight: 1.2,
              }}
            >
              {displayValue}
            </Box>
          </Tooltip>
        );
      },
    },

    {
      headerName: columns?.lbl_ipd_number?.column_display_name_1,
      headerTooltip: columns?.lbl_ipd_number?.column_tool_tip ?? "",
      hide: columns?.lbl_ipd_number?.column_visibility !== true,
      field: "billing_number",
      cellStyle: columnPaddding,
      maxWidth: 105,
      sortable: true,
      cellRenderer: BillingNumberCellRenderer,
      cellRendererParams: {
        deferRender: true
      },
      loadingCellRenderer: (params: ILoadingCellRendererParams) => (
        params?.data?.billing_number
      )
    },
    {
      headerName: columns?.lbl_father_spouse?.column_display_name_1,
      headerTooltip: columns?.lbl_father_spouse?.column_tool_tip ?? "",
      // hide: columns?.lbl_father_spouse?.column_visibility !== true,
      field: "fath_spouse",
      cellStyle: columnPaddding,
      minWidth: 0,
      sortable: true,
    },
    {
      headerName: "District / City",
      headerTooltip: columns?.lbl_address_city?.column_tool_tip ?? "",
      hide: columns?.lbl_address_city?.column_visibility !== true,
      cellStyle: columnPaddding,
      valueGetter: (params) => {
        const address = params?.data?.patient_address_details;

        const district = address?.district?.trim() ?? "";
        const city = address?.city?.trim() ?? "";

        // 👉 Proper formatted output
        if (district && city) {
          return `${district} / ${city}`;
        } else if (district) {
          return district;
        } else if (city) {
          return city;
        } else {
          return "";
        }
      },
      maxWidth: 160,

    },

    {
      headerName: columns?.lbl_disc_reason?.column_display_name_1,
      headerTooltip: columns?.lbl_disc_reason?.column_tool_tip ?? "",
      hide: columns?.lbl_disc_reason?.column_visibility !== true,
      field: "discharge_reason",
      cellStyle: columnPaddding,
      maxWidth: 120,
      sortable: true,
    },

    {
      headerName: columns?.lbl_status?.column_display_name_1,
      headerTooltip: columns?.lbl_status?.column_tool_tip ?? "",
      hide: columns?.lbl_status?.column_visibility !== true,
      field: "STATUS",
      cellStyle: columnPaddding,
      maxWidth: 80,
      sortable: true,
    },
    {
      headerName: columns?.lbl_attendentent?.column_display_name_1,
      headerTooltip: columns?.lbl_attendentent?.column_tool_tip ?? "",
      hide: columns?.lbl_attendentent?.column_visibility !== true,
      valueGetter: (params) =>
        params?.data?.attendent_details?.bed_number ?? "",
      tooltipValueGetter: (params) =>
        params?.data?.attendent_details?.attendent_detail ?? "",
      cellStyle: columnPaddding,
      maxWidth: 130,

    },

    {
      headerName: "Consultant Name",
      headerTooltip: "Consultant Name",
      field: "consultant_name",
      width: 150,
      cellStyle: { ...columnPaddding, },

    },

    {
      headerName: columns?.lbl_consultation_name?.column_display_name_1,
      headerTooltip: columns?.lbl_consultation_name?.column_tool_tip ?? "",
      hide: columns?.lbl_consultation_name?.column_visibility !== true,
      cellStyle: columnPaddding,
      cellRenderer: (params: ICellRendererParams) => {
        return consultantNameRenderer(params);
      },

      cellRendererParams: {
        deferRender: true
      },
      minWidth: 2000,
      maxWidth: 2000,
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

  React.useEffect(() => {
    const updatedDefs = [...columnDefs];

    let index = 3;

    const dischargeIndex = updatedDefs.findIndex(
      (col) => col.field === "discharge_reason"
    );

    const dischargeNoIndex = updatedDefs.findIndex(
      (col) => col.field === "discharge_number"
    );

    if (filterData?.tgl_filter_flag && filterData?.tgl_filter_flag !== "") {
      let name = "";
      let fieldName = "Adm_Date";

      if (
        filterData?.tgl_filter_flag === "ADMITTED" ||
        filterData?.tgl_filter_flag === "ADMITTED_BETWEEN"
      ) {
        name =
          columns?.lbl_adm_disc_date?.column_display_name_1 ?? "Admission Date";
        updatedDefs[index].maxWidth = 120;
        fieldName = "Adm_Date";

        if (dischargeIndex !== -1) {
          updatedDefs[dischargeIndex].hide = true;
        }

        if (dischargeNoIndex !== -1) {
          updatedDefs[dischargeNoIndex].hide = true;
        }

      } else {
        name =
          columns?.lbl_adm_disc_date?.column_display_name_3 ??
          "Admission Date / Discharge Date";
        updatedDefs[index].minWidth = 235;
        updatedDefs[index].maxWidth = 235;
        fieldName = "adm_disc_date";

        if (dischargeIndex !== -1) {
          updatedDefs[dischargeIndex].hide = false;
        }

        if (dischargeNoIndex !== -1) {
          updatedDefs[dischargeNoIndex].hide = false;
        }

      }

      updatedDefs[index].headerName = name;
      updatedDefs[index].field = fieldName;
      updatedDefs[index].hide = false;
      updatedDefs[index].sortable = true;
      setColumnDefs(updatedDefs);
    } else {
      updatedDefs[index].hide = true;

      if (dischargeIndex !== -1) {
        updatedDefs[dischargeIndex].hide = true;
      }

      if (dischargeNoIndex !== -1) {
        updatedDefs[dischargeNoIndex].hide = true;
      }

      setColumnDefs(updatedDefs);
    }
  }, [filterData, columns]);

  React.useEffect(() => {
    if (dataSearching === true && gridRef && gridRef.current?.api) {
      gridRef.current?.api.showLoadingOverlay();
    }
  }, [dataSearching]);

  const onHandleFilterBn = React.useCallback((data: IHelpDesh1DefValue) => {
    setFilterData(data);
  }, []);

  const getRowId = React.useCallback((params: GetRowIdParams) => {
    return `${params.data.patient_encounter_id}_${params?.data?.billing_number}_${params?.data?.customer_number}`;
  }, []);

  const getRowClass = React.useCallback(
    (params: any) => {
      if (
        filterData?.tgl_filter_flag === "ALL_ADM_DISC" &&
        params?.data?.STATUS === "Released"
      ) {
        return "row-released";
      }

      return "";
    },
    [filterData?.tgl_filter_flag]
  );

  return (
    <Grid container >
      {tab_details?.tab_filter?.tab_visibility === true && (
        <Grid xs={12} mt={1}>
          <Hcs_user_help_desk_ipd_filter
            onHandleFilterBn={onHandleFilterBn}
            isLoading={dataSearching}
            dataCount={dataList?.length ?? 0}
            tab_details={tab_details?.tab_filter}
            isDataFetching={isDataFetching}
          ></Hcs_user_help_desk_ipd_filter>
        </Grid>
      )}

      {tab_details?.tab_table_view?.tab_visibility === true && (
        <Grid xs={12} mt={1}>
          <Box
            className="ag-theme-balham"
            id="medicineGrid"
            sx={{
              width: "100%",
              height: "calc(100vh - 138px)",
              "--ag-cell-horizontal-padding": 0,
              "& .ag-header-cell-label": {
                marginLeft: "4px",
              },
              "& .row-cancelled": {
                backgroundColor: "#f5c8ce",
              },
              "& .row-released": {
                backgroundColor: "#fde2e2",
              },
            }}
          >
            <AgGridReact<IUserHelpDesk1Response>
              rowData={dataSearching ? null : dataList ?? []}
              columnDefs={columnDefs}
              ref={gridRef}
              autoSizeStrategy={{

                colIds: ["patient_details", "patient_admission_number"],
                skipHeader: true,
                scaleUpToFitGridWidth: false,
                type: "fitCellContents",
                columnLimits: [
                  {
                    colId: "patient_details",
                    minWidth: 100,
                    maxWidth: 300,
                  },
                  {
                    colId: "patient_admission_number",
                    minWidth: 60,
                    maxWidth: 100,
                  }

                ]
              }}
              getRowId={getRowId}
              getRowClass={getRowClass}
              rowSelection="single"
              gridOptions={{
                theme: agGridThemeAT,
              }}
              loading={dataSearching}
              defaultColDef={{
                sortable: false,
                resizable: true,
                suppressMovable: false,
                lockPinned: false,
              }}
              debounceVerticalScrollbar={true}
              tooltipShowDelay={500}
              tooltipShowMode='whenTruncated'
              context={gridContext.current}
            ></AgGridReact>
          </Box>
        </Grid>
      )}

      {VitalListBoxPopupProperty.isShowing && (
        <PatientVitalPopupBox
          handleClose={handleClose}
          selectedAppointmentDate={selectedBooking?.data?.appointment_date}
          selectedBookingId={0}
          selectedDoctorId={selectedBooking?.data?.doctor_id}
          selectedPatientId={selectedBooking?.data?.patient_details?.patient_id}
          selectedBooking={selectedBooking as ICellRendererParams}
          selectedPrescriptionDetailId={0}
          selectedDepartmentId={0}
          vhandleOnSearchClick={function (): void { }}
        ></PatientVitalPopupBox>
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
                    bill_type={"IPD"}
                    ref_number={String(
                      selectedBooking?.data?.patient_admission_number,
                    )}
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

              <LayoutSet1 title={"Health Document"} sx={{ overflow: "auto" }} toolbar={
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
                    bill_type={"IPD"}
                    ref_number={String(
                      selectedBooking?.data?.patient_admission_number,
                    )}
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

export default React.memo(Hcs_user_help_desk_ipd_sgm);
Hcs_user_help_desk_ipd_sgm.displayName = "Hcs_user_help_desk_ipd_sgm";
ActionCellRender.displayName = "ActionCellRender";
