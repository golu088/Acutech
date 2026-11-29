
import * as React from "react";
import { AgGridReact } from "ag-grid-react";

import { AllCommunityModule, ColDef, ModuleRegistry } from "ag-grid-community";
import { IAdmissionFormTabDetails } from "./Ihcs_patient_admission_form";
import { agGridThemeAT } from "@acutech_appearance/agGridThemes";
import { GetPatientBedHistoryEP } from "@acutech_WEP_FORMS/HCS/hcs_patient_bedsWEB/hcs_patient_bedsWEB";
import { useQuery } from "@tanstack/react-query";
import { GlobalDateTimeFormat, isParseDateFormatter } from "@acutech_utils/appConstants";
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

const Hcs_patient_admission_attendant_history_segment = ({
    ref,
    tab_bed_history,
    patientId,
}: IProps & {
    ref?: React.RefObject<unknown>;
}) => {
    const columns = tab_bed_history?.columns;
    const gridRef = React.useRef<AgGridReact<IBedHistory>>(null);
    const {
        isLoading: isBedAttHistoryloading,
        error: error,
        data: AttBedHistoryDetails,
        isFetching: isAttBedHistoryFetching,
        isError: isAttBedHistoryError,
        refetch: BedHistorydataref,
    } = useQuery({
        queryKey: ["BedAttHistoryDetailkey", patientId],
        enabled: Number(patientId) > 0,
        refetchOnWindowFocus: false,
        queryFn: async () => {
            return await GetPatientBedHistoryEP(
                Number(patientId),
                "ATTENDENT_BED_HISTORY",
                true,
                5,
                1,
                ""
            );
        },
    });
    console.log("AttBedHistoryDetails", AttBedHistoryDetails);

    const [rowData, setRowData] = React.useState<IBedHistory[]>([]);

    const columnPaddding = { paddingLeft: 2, paddingRight: 2 };
    React.useEffect(() => {
        if (AttBedHistoryDetails?.data && AttBedHistoryDetails?.data !== null) {
            setRowData(AttBedHistoryDetails?.data);
        } else if (AttBedHistoryDetails?.data === null) {
            setRowData([]);
        }
    }, [AttBedHistoryDetails?.data]);

    React.useImperativeHandle(
        ref,
        () => ({
            clearAll: async () => {
                setRowData([]);
            },
        }),
        [rowData]
    );
    console.log("rowData---", tab_bed_history);
    const [columnDefs, setColumnDefs] = React.useState<ColDef[]>([
        {
            headerName: `${columns?.lbl_bed_his_number?.column_display_name_1}`,
            // field: "bed_number",
            valueGetter: (params) => {
                const bed = params.data?.bed_number || '';
                const room = params.data?.room_number || '';
                return `${room} | ${bed} `;
            },
            cellStyle: columnPaddding,
            maxWidth: 150,
            hide: !columns?.lbl_bed_his_number?.column_visibility,

        },

        {
            headerName: `${columns?.lbl_bed_name?.column_display_name_1}`,
            field: "bed_name",
            cellStyle: columnPaddding,
            maxWidth: 100,
            hide: !columns?.lbl_bed_name?.column_visibility,
        },
        {
            headerName: `${columns?.lbl_facility_his_name?.column_display_name_1}`,
            field: "facility_name",
            cellStyle: columnPaddding,
            maxWidth: 100,
            hide: !columns?.lbl_facility_his_name?.column_visibility,
        },
        {
            headerName: `${columns?.lbl_his_room_number?.column_display_name_1}`,
            field: "room_number",
            cellStyle: columnPaddding,
            maxWidth: 80,
            hide: !columns?.lbl_his_room_number?.column_visibility,
        },

        {
            headerName: `${columns?.lbl_assign_reason?.column_display_name_1}`,
            field: "assign_reason",
            cellStyle: columnPaddding,
            maxWidth: 120,
            hide: !columns?.lbl_assign_reason?.column_visibility,
        },
        {
            headerName: `${columns?.lbl_his_from_date?.column_display_name_1}`,
            field: "from_date",
            cellStyle: columnPaddding,
            maxWidth: 150,
            valueFormatter: (params) =>
                isParseDateFormatter(params.value, GlobalDateTimeFormat()),
            hide: !columns?.lbl_his_from_date?.column_visibility,
        },
        {
            headerName: `${columns?.lbl_his_to_date?.column_display_name_1}`,
            field: "to_date",
            cellStyle: columnPaddding,
            maxWidth: 150,
            valueFormatter: (params) =>
                isParseDateFormatter(params.value, GlobalDateTimeFormat()),
            hide: !columns?.lbl_his_to_date?.column_visibility,
        },

        {
            headerName: `${columns?.lbl_release_reason?.column_display_name_1}`,
            field: "release_reason",
            cellStyle: columnPaddding,
            maxWidth: 120,
            hide: !columns?.lbl_release_reason?.column_visibility,
        },
        {
            headerName: `${columns?.lbl_type?.column_display_name_1}`,
            field: "type",
            cellStyle: columnPaddding,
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
export default React.memo(Hcs_patient_admission_attendant_history_segment);
Hcs_patient_admission_attendant_history_segment.displayName =
    "Hcs_patient_admission_attendant_history_segment";
