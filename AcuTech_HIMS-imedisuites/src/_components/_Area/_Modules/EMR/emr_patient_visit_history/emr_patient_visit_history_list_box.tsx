"use client";
import * as React from "react";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import {
  Avatar,
  Box,
  Button,
  IconButton,
  Stack,
  Tooltip,
  Typography,
} from "@mui/joy";
import { AgGridReact } from "ag-grid-react";
import {
  ColDef,
  GetRowIdFunc,
  GetRowIdParams,
  ICellRendererParams,
  RowClassParams,
} from "ag-grid-community";
import { Print } from "@mui/icons-material";
import { SxProps } from "@mui/material";
import { agGridThemeAT } from "@acutech_appearance/agGridThemes";
import Emr_patient_visit_history_popup_sgm, {
  IAppointmentReferral,
} from "./emr_patient_visit_history_popup_sgm";
import { format, parseISO } from "date-fns";
import { GlobalDateTimeFormat } from "@acutech_utils/appConstants";
import VisibilityIcon from "@mui/icons-material/Visibility";
import { IPatientRegDetailsTem1 } from "@acutech_modules/FDS/fds_templates/Ifds_patient_registration_details_segment";
import { useQuery } from "@tanstack/react-query";
import { GetPatientVisitListEP } from "@acutech_WEP_FORMS/EMR/emr_patient_visit_historyWEB/emr_patient_visit_historyWEB";

interface IProps {
  patientDetails: IPatientRegDetailsTem1 | undefined;
}
const buttonStyle: SxProps = {
  minHeight: "0rem",
  height: "20px",
  textAlign: "start",
  bgcolor: "transparent",
  color: "#17a2b8",
};

const CustomHeader = (props: { displayName: string }) => {
  return (
    <div style={{ paddingLeft: "5px", paddingRight: "5px", margin: "0px" }}>
      {props?.displayName}
    </div>
  );
};

const ActionCellRender = React.memo(
  ({ params }: { params: ICellRendererParams }) => {
    const data = params?.data;

    const [actionProperties, setActionProperties] = React.useState({
      isPrinting: false,
    });

    return (
      <Box sx={{ marginTop: "4px", display: "flex", flexDirection: "row" }}>
        <IconButton
          title="Print "
          variant="outlined"
          color="primary"
          size="sm"
          // loading={segmentProperty?.isLoading ?? false}
          //   onClick={() => {
          //     onHandlePrintClick();
          //   }}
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

        {/* 
        {isSaved === true && (
          <SplitButtonGroup
            bookingId={data?.booking_id ?? 0}
            patient_encounter_id={0}
            prescription_detail_id={data?.prescription_detail_id ?? 0}
            flag={"OPD"}
            doctor_id={data?.doctor_details?.doctor_id ?? 0}
            department_id={data?.doctor_details?.department_id ?? 0}
            fileName={data?.file_name}
          ></SplitButtonGroup>
        )} */}
      </Box>
    );
  }
);
const Emr_patient_visit_history_list_box: React.FC<IProps> = ({
  patientDetails,
}) => {
  const gridRef = React.useRef<AgGridReact>(null);
  const [segmentProperties, setSegmentProperties] = React.useState({
    isshow: false,
    isEditVisible: true,
    isCancelVisible: false,
    prescription: {},
  });

  const [prescriptionDetails, setprescriptionDetails] = React.useState<
    IAppointmentReferral
  >();

  const handleClose = React.useCallback((data: boolean) => {
    setSegmentProperties((prev) => ({
      ...prev,
      isshow: false,
    }));
    // handleOnSearchClick();
  }, []);
  const rowData = [
    {
      appointment_date: "2023-04-07",
      reffered_to_dept_id: 13,
      reffered_to_dept_name: "General Medicine",
      reffered_to_booking_id: 90,
      reffering_by_dept_id: null,
      reffering_by_department_name: null,
      next_visit_date: "2025-05-04T12:02:00",
      booking_number: "000071/25-26",
      prescription_number: "EPD/00009/25-26",
      patient_id: 2265,
      reffered_to_employee_id: 306,
      reffered_to_employee_name: "Dr.GYANANDRA SATHUA MOHAPATRA",
      avatar: "GM",
    },
    {
      appointment_date: "2023-05-25",
      reffered_to_dept_id: 13,
      reffered_to_dept_name: "General Medicine",
      reffered_to_booking_id: 90,
      reffering_by_dept_id: null,
      reffering_by_department_name: null,
      next_visit_date: "2025-05-04T12:02:00",
      booking_number: "000071/25-26",
      prescription_number: "EPD/00009/25-26",
      patient_id: 2265,
      reffered_to_employee_id: 306,
      reffered_to_employee_name: "Dr.GYANANDRA SATHUA MOHAPATRA",
      avatar: "GM",
    },
    {
      appointment_date: "2025-04-21",
      reffered_to_dept_id: 13,
      reffered_to_dept_name: "General Medicine",
      reffered_to_booking_id: 90,
      reffering_by_dept_id: null,
      reffering_by_department_name: null,
      next_visit_date: "2025-05-04T12:02:00",
      booking_number: "000071/25-26",
      prescription_number: "EPD/00009/25-26",
      patient_id: 2265,
      reffered_to_employee_id: 306,
      reffered_to_employee_name: "Dr.GYANANDRA SATHUA MOHAPATRA",
      avatar: "GM",
    },
  ];
  console.log("patientDetails121", patientDetails);

  const {
    isLoading: dataSearching,
    isFetching: isDataFetching,
    data: dataList,
  } = useQuery({
    queryKey: ["Emr_patient_visittt", patientDetails?.patient_id],
    refetchOnWindowFocus: false,
    enabled: patientDetails?.patient_id ? true : false,
    queryFn: async () => {
      const res = await GetPatientVisitListEP(
        Number(patientDetails?.patient_id)
      );
      return res?.data;
    },
  });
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
        aria-label="Avatar"
        sx={{
          background: "#556cd6 ",
          width: 22,
          height: 22,
          mt: "2px",
          fontSize: "0.7rem",
          padding: "5px",
          color: "white",
        }}
      >
        {props?.data?.avatar ?? ""}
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
          {props?.data?.reffered_to_employee_name ?? ""}
        </Typography>

        <Box lineHeight={0.5}>
          <Tooltip title={"Department Name"}>
            <Typography
              lineHeight={0.5}
              level="title-md"
              sx={{ fontSize: { xs: "0.685rem", sm: "0.685rem" } }}
            >
              {props?.data?.reffered_to_dept_name}
            </Typography>
          </Tooltip>
        </Box>
      </Stack>
    </Box>
  );
  const referralDoctorDetailsRenderer = (props: ICellRendererParams) => (
    <Box
      sx={{
        display: "flex",
        justifyContent: "start",
        marginTop: "2px",
      }}
      px={1}
    >
      {props?.data?.rreferral_avatar && (
        <Avatar
          aria-label="Avatar"
          sx={{
            background: "#556cd6 ",
            width: 22,
            height: 22,
            mt: "2px",
            fontSize: "0.7rem",
            padding: "5px",
            color: "white",
          }}
        >
          {props?.data?.rreferral_avatar ?? ""}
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
        <Typography
          sx={{
            fontSize: { xs: "0.715rem", sm: "0.715rem" },
            fontWeight: "bold",
          }}
          lineHeight={1}
        >
          {props?.data?.rreferral_employee_name ?? ""}
        </Typography>

        <Box lineHeight={0.5}>
          <Tooltip title={"Department Name"}>
            <Typography
              lineHeight={0.5}
              level="title-md"
              sx={{ fontSize: { xs: "0.685rem", sm: "0.685rem" } }}
            >
              {props?.data?.reffering_by_department_name}
            </Typography>
          </Tooltip>
        </Box>
      </Stack>
    </Box>
  );

  const columnPaddding = { paddingLeft: 4, paddingRight: 4 };
  const [columnDefs, setColumnDefs] = React.useState<ColDef[]>([
    {
      headerName: "Sl No",
      headerTooltip: "Serial Number",
      field: "sl_no",
      maxWidth: 45,
      headerComponentParams: { style: columnPaddding },
      cellStyle: { ...columnPaddding, textAlign: "center" },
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
        if (rowIndex === 0) return 1;
        const current = params.data?.booking_number;
        const previous = params.api.getDisplayedRowAtIndex(rowIndex - 1)?.data
          ?.booking_number;
        if (current !== previous) {
          // Find how many groups before
          let count = 0;
          for (let i = 0; i <= rowIndex; i++) {
            const currentBooking = params.api.getDisplayedRowAtIndex(i)?.data
              ?.booking_number;
            const previousBooking = params.api.getDisplayedRowAtIndex(i - 1)
              ?.data?.booking_number;
            if (i === 0 || currentBooking !== previousBooking) {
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
      spanRows: true,
      width: 120,

      headerComponentParams: { style: columnPaddding },
      cellStyle: {
        ...columnPaddding,
        textAlign: "left",
        display: "flex",
        alignItems: "center",
      },
      headerComponent: CustomHeader,
      // cellRenderer: (params: any) => {
      //   return (
      //     <Button
      //       variant="plain"
      //       size="sm"
      //       sx={{
      //         ...buttonStyle,
      //       }}
      //       // onClick={() => handleRedirect(props)}
      //     >
      //       {params.data.booking_number}
      //     </Button>
      //   );
      // },
    },

    {
      headerName: "History Date",
      headerTooltip: "History Date",
      field: "appointment_date",
      width: 150,

      headerComponentParams: { style: columnPaddding },
      cellStyle: { ...columnPaddding, textAlign: "left" },
      headerComponent: CustomHeader,
      //spanRows: true,
      valueGetter: (params) => {
        try {
          const data = params?.data;
          return data?.appointment_date
            ? format(parseISO(data?.appointment_date), GlobalDateTimeFormat())
            : "";
        } catch (error) {
          return "";
        }
      },
    },

    {
      headerName: "Prescription No.",
      headerTooltip: "Prescription Number",
      field: "prescription_number",
      //spanRows: true,
      width: 160,

      headerComponentParams: { style: columnPaddding },
      cellStyle: { ...columnPaddding, textAlign: "left" },
      headerComponent: CustomHeader,
    },
    {
      headerName: "Referred By Details",
      headerTooltip: "Referred Dept",
      //field: "reffered_to_dept_name",
      width: 220,
      headerComponentParams: { style: columnPaddding },

      headerComponent: CustomHeader,
      cellRenderer: (params: ICellRendererParams) => {
        console.log("params_doc", params);
        return doctorDetailsRenderer(params);
      },
      // spanRows: true,
    },

    {
      headerName: "Referred To Details",
      headerTooltip: "Referring Dept",
      // field: "reffering_by_department_name",
      width: 230,
      // spanRows: true,
      headerComponentParams: { style: columnPaddding },

      headerComponent: CustomHeader,
      cellRenderer: (params: ICellRendererParams) => {
        console.log("params_doc", params);
        return referralDoctorDetailsRenderer(params);
      },
    },

    {
      headerName: "Next Appt. Date",
      headerTooltip: "Next Appointment Date",
      width: 140,
      field: "next_visit_date",
      //spanRows: true,
      headerComponentParams: { style: columnPaddding },
      cellStyle: { ...columnPaddding, textAlign: "center" },
      headerComponent: CustomHeader,

      valueGetter: (params) => {
        try {
          const data = params?.data;
          return data?.next_visit_date
            ? format(parseISO(data?.next_visit_date), GlobalDateTimeFormat())
            : "";
        } catch (error) {
          return "";
        }
      },
    },

    {
      headerName: "Treamtment His.",
      headerTooltip: "View Patient Treamtment History",
      //spanRows: true,
      width: 110,
      field: "Patient_History",
      headerComponentParams: { style: columnPaddding },
      cellStyle: { ...columnPaddding, textAlign: "center" },
      headerComponent: CustomHeader,
      cellRenderer: (params: any) => {
        console.log("params", params?.data?.Patient_History);
        return (
          <IconButton
            title=" Treamtment History "
            variant="outlined"
            color="primary"
            size="sm"
            
            onClick={() => {
              setSegmentProperties((prev) => ({
                ...prev,
                isshow: true,
              }));

              setprescriptionDetails(params?.data);
            }}
            sx={{
              padding: "0px 5px",
              minHeight: "unset",
              height: "23px",
              marginTop: "4px"
            }}
          >
            <VisibilityIcon
              sx={{
                fontSize: "19px",
              }}
            />
          </IconButton>
        );
      },
    },
    // {
    //   headerName: "Action",
    //   headerTooltip: "Action",
    //   field: "Action",
    //   width: 55,
    //   headerComponentParams: { style: columnPaddding },

    //   headerComponent: CustomHeader,
    //   cellRenderer: (params: ICellRendererParams) => {
    //     return <ActionCellRender params={params}></ActionCellRender>;
    //   },
    // },
  ]);
  const getRowStyle = (params: RowClassParams) => {
    if (params.data.status_sequence_number == 8) {
      return { background: "#FFCCCB" };
    }
  };
  const getRowId = React.useMemo<GetRowIdFunc>(() => {
    return (params: GetRowIdParams) => {
      return params.data.prescription_detail_id
        ? `p${params.data.prescription_detail_id}`
        : `b${params.data.reffered_to_booking_id}`;
    };
  }, []);
  const enableCellSpan = true;

  return (
    <LayoutSet1 sx={{ mt: 1 }} title="Patient Visit History">
      <Box
        className="ag-theme-balham"
        sx={{
          width: "100%",
          height: "calc(100vh - 245px)",
          "--ag-cell-horizontal-padding": 0,
          "& .row-cancelled": {
            backgroundColor: "#f5c8ce",
          },
        }}
      >
        <AgGridReact
          rowData={dataList ?? []}
          columnDefs={columnDefs}
          enableCellSpan={enableCellSpan}
          ref={gridRef}
          getRowId={getRowId}
          rowSelection="single"
          gridOptions={{
            theme: agGridThemeAT,
          }}
          loading={dataSearching}
        ></AgGridReact>
      </Box>

      {segmentProperties?.isshow && (
        <Emr_patient_visit_history_popup_sgm
          prescriptionDetails={prescriptionDetails}
          handleClose={handleClose}
        ></Emr_patient_visit_history_popup_sgm>
      )}
    </LayoutSet1>
  );
};
export default React.memo(Emr_patient_visit_history_list_box);
Emr_patient_visit_history_list_box.displayName =
  "Emr_patient_visit_history_list_box";
ActionCellRender.displayName = "ActionCellRender";