/*
 * @Author: Pradum Kumar
 * @Date: 2024-05-09 17:44:29
 * @Last Modified by: Pradum Kumar
 * @Last Modified time: 2024-05-09 18:49:42
 */
import * as React from "react";
import { AgGridReact } from "ag-grid-react";

import { AllCommunityModule, ColDef, ModuleRegistry } from "ag-grid-community";
import { IAdmissionFormTabDetails } from "./Ihcs_patient_admission_form";
import { agGridThemeAT } from "@acutech_appearance/agGridThemes";
import { GetPatientBedHistoryEP } from "@acutech_WEP_FORMS/HCS/hcs_patient_bedsWEB/hcs_patient_bedsWEB";
import { useQuery } from "@tanstack/react-query";
import {
  GlobalDateTimeFormat,
  isParseDateFormatter,
} from "@acutech_utils/appConstants";
ModuleRegistry.registerModules([AllCommunityModule]);
interface IBedHistory {
  bed_number: string;
  bed_name: string;
  faceility_name: string;
  room_number: number;
  assign_reason: string;
  from_date_time: Date | string;
  to_date_time: Date | string;
  release_reason: string;
  type: string;
}

interface IProps {
  tab_bed_history: IAdmissionFormTabDetails | undefined;
  patientId: number;
}

const HCS_patient_admission_bed_attendant_history_segment = ({
  ref,
  tab_bed_history,
  patientId,
}: IProps & {
  ref?: React.RefObject<unknown>;
}) => {
  const columns = tab_bed_history?.columns;
  const gridRef = React.useRef<AgGridReact<IBedHistory>>(null);
  const {
    isLoading: isBedHistoryloading,
    error: error,
    data: BedHistoryDetails,
    isFetching: isBedHistoryFetching,
    isError: isBedHistoryError,
    refetch: BedHistorydataref,
  } = useQuery({
    queryKey: ["BedHistoryDetailkey", patientId],
    enabled: Number(patientId) > 0,
    refetchOnWindowFocus: false,
    queryFn: async () => {
      return await GetPatientBedHistoryEP(
        Number(patientId),
        "",
        true,
        5,
        1,
        "",
      );
    },
  });

  const [rowData, setRowData] = React.useState<IBedHistory[]>([]);

  React.useEffect(() => {
    if (BedHistoryDetails?.data && BedHistoryDetails?.data !== null) {
      setRowData(BedHistoryDetails?.data);
    } else if (BedHistoryDetails?.data === null) {
      setRowData([]);
    }
  }, [BedHistoryDetails?.data]);

  React.useImperativeHandle(
    ref,
    () => ({
      clearAll: async () => {
        setRowData([]);
      },
      refetch: async () => {
        await BedHistorydataref();
      },
    }),
    [rowData, BedHistorydataref],
  );
  console.log("rowData---", tab_bed_history);
  const [columnDefs, setColumnDefs] = React.useState<ColDef[]>([
    {
      headerName: `${columns?.lbl_bed_his_number?.column_display_name_1}`,
      // field: "bed_number",
      // changed bcz add room detail column 1- july-2026
      valueGetter: (params) => {
        const bed_number = params.data?.bed_number || "";
        const bed_name = params.data?.bed_name || "";
        return `${bed_name} | ${bed_number} `;
      },
      minWidth: 100,
      maxWidth: 150,
      flex: 1,
      //hide: !columns?.lbl_bed_his_number?.column_visibility,
    },
    {
      headerName: `${"Room Details"}`,
      // field: "bed_number",
      valueGetter: (params) => {
        const room_name = params.data?.room_name || "";
        const room_number = params.data?.room_number || "";
        return `${room_name} | ${room_number} `;
      },
      minWidth: 100,
      maxWidth: 150,
      flex: 1,
      // hide: !columns?.lbl_bed_his_number?.column_visibility,
    },
    {
      headerName: `${columns?.lbl_bed_name?.column_display_name_1}`,
      field: "bed_name",
      flex: 1,
      minWidth: 70,
      maxWidth: 100,
      hide: !columns?.lbl_bed_name?.column_visibility,
    },
    {
      headerName: `${columns?.lbl_facility_his_name?.column_display_name_1}`,
      field: "facility_name",
      flex: 1,
      minWidth: 100,
      maxWidth: 150,
      hide: !columns?.lbl_facility_his_name?.column_visibility,
    },
    {
      headerName: `${columns?.lbl_his_room_number?.column_display_name_1}`,
      field: "room_number",
      flex: 1,
      minWidth: 70,
      maxWidth: 80,
      hide: !columns?.lbl_his_room_number?.column_visibility,
    },

    {
      headerName: `${columns?.lbl_assign_reason?.column_display_name_1}`,
      field: "assign_reason",
      flex: 1,
      minWidth: 70,
      maxWidth: 120,
      hide: !columns?.lbl_assign_reason?.column_visibility,
    },
    {
      headerName: `${columns?.lbl_his_from_date?.column_display_name_1}`,
      field: "from_date",
      flex: 1,
      minWidth: 90,
      maxWidth: 150,
      valueFormatter: (params) =>
        isParseDateFormatter(params.value, GlobalDateTimeFormat()),
      hide: !columns?.lbl_his_from_date?.column_visibility,
    },
    {
      headerName: `${columns?.lbl_his_to_date?.column_display_name_1}`,
      field: "to_date",
      flex: 1,
      minWidth: 90,
      maxWidth: 150,
      valueFormatter: (params) =>
        isParseDateFormatter(params.value, GlobalDateTimeFormat()),
      hide: !columns?.lbl_his_to_date?.column_visibility,
    },

    {
      headerName: `${columns?.lbl_release_reason?.column_display_name_1}`,
      field: "release_reason",
      flex: 1,
      minWidth: 90,
      maxWidth: 120,
      hide: !columns?.lbl_release_reason?.column_visibility,
    },
    {
      headerName: `${columns?.lbl_type?.column_display_name_1}`,
      field: "type",
      flex: 1,
      minWidth: 70,
      maxWidth: 100,
      hide: !columns?.lbl_type?.column_visibility,
    },
  ]);

  return (
    <div
      className="ag-theme-balham"
      id="medicineGrid"
      style={{
        width: "100%",
        height: "250px",
        // padding: 0,
        // margin: 0
      }}
    >
      <AgGridReact<IBedHistory>
        rowData={rowData}
        columnDefs={columnDefs}
        ref={gridRef}
        singleClickEdit
        gridOptions={{
          theme: agGridThemeAT,
        }}
      ></AgGridReact>
    </div>
  );
};
export default React.memo(HCS_patient_admission_bed_attendant_history_segment);
HCS_patient_admission_bed_attendant_history_segment.displayName =
  "HCS_patient_admission_bed_attendant_history_segment";
