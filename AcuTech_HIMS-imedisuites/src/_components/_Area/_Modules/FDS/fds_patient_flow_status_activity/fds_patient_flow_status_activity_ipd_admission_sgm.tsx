'use client'
import * as React from 'react'
import { Box, CircularProgress, Tooltip } from '@mui/joy'
import { useQuery } from '@tanstack/react-query'
import { ColDef, GetRowIdParams, CellStyle, ICellRendererParams } from 'ag-grid-community'
import { AgGridReact } from 'ag-grid-react'
import { agGridThemeAT } from '@acutech_appearance/agGridThemes'
import { IFdsPatientFlowFilterPayload } from './ifds_patient_flow_status_activity'
import { IGetAdmissionStatusActivityEP } from '@acutech_WEP_GLOBAL/FDS/fds_patient_flow_status_activityWEB/Ifds_patient_flow_status_activityWEB'
import { GetAdmissionStatusActivityEP } from '@acutech_WEP_GLOBAL/FDS/fds_patient_flow_status_activityWEB/fds_patient_flow_status_activityWEB'
import LayoutSet2 from '@acutech_LAYOUTS/LayoutSet2'
import { toSqlDate } from '@acutech_utils/appConstants'
import { useAgGridAutoHeight } from '@acutech_hooks/useAgGridAutoHeight'

const GRID_MAX_HEIGHT = 280;

const getValueByPath = (obj: any, path: string) =>
    path?.split(".").reduce((acc, part) => acc && acc[part], obj);

const BedTransferTooltip = (params: ICellRendererParams) => {
    const data = params.data;

    const roomNo = data?.room_number ?? "";
    const bedName = data?.bed_name ?? "";
    const bedNo = data?.bed_number ?? "";
    const category = data?.facility_name ?? "";
    const floor = data?.floor_name ?? "";
    const floorNum = data?.floor_number ?? "";
    const roomName = data?.room_name ?? "";

    const displayValue =
        data?.room_admn_transfer_dt_user ?? "";

    return (
        <Tooltip
            arrow
            placement="top-start"
            variant="outlined"
            title={
                <Box
                    sx={{
                        display: "flex",
                        flexDirection: "column",
                        gap: .5,
                    }}
                >
                    {[
                        { label: "Bed Name", value: bedName },
                        { label: "Bed #", value: bedNo },
                        { label: "Room Name", value: roomName },
                        { label: "Room #", value: roomNo },
                        { label: "Floor Name", value: floor },
                        { label: "Floor #", value: floorNum },
                        { label: "Category", value: category },
                    ].map((item) => (
                        <Box
                            key={item.label}
                            sx={{
                                display: "flex",
                                fontSize: 11,
                            }}
                        >
                            <Box sx={{ minWidth: 95, fontWeight: 700 }}>
                                {item.label}
                            </Box>

                            <Box sx={{ px: .5 }}>:</Box>

                            <Box>
                                {item.value || "-"}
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

                    whiteSpace: "normal",
                    wordBreak: "break-word",
                    overflowWrap: "anywhere",
                    lineHeight: 1.3,
                    py: 0.5,
                }}
            >
                {displayValue}
            </Box>
        </Tooltip>
    );
};

const baseCellStyle: CellStyle = {
    display: 'flex',
    whiteSpace: 'normal',
    wordBreak: 'break-word',
    overflowWrap: 'anywhere',
    lineHeight: '12px',
    padding: '4px',
};

const spanLeftStyle: CellStyle = {
    ...baseCellStyle,
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
    textAlign: 'left',
    verticalAlign: 'top',
};

const spanCenterStyle: CellStyle = {
    ...baseCellStyle,
    alignItems: 'flex-start',
    justifyContent: 'center',
    textAlign: 'center',
    verticalAlign: 'top',
};

interface IProps {
    filterPayload: IFdsPatientFlowFilterPayload | null;
    onLoadingChange?: (loading: boolean) => void;
}

const Fds_patient_flow_status_activity_ipd_admission_sgm = ({ filterPayload, onLoadingChange }: IProps) => {
    const gridRef = React.useRef<AgGridReact<IGetAdmissionStatusActivityEP>>(null);
    const containerRef = React.useRef<HTMLDivElement>(null);

    const { updateAgGridContainerHeight } = useAgGridAutoHeight<IGetAdmissionStatusActivityEP>({
        containerRef,
        gridRef,
        minHeight: 50,
        maxHeight: 100,
    });

    const isPatientSelected = Boolean(filterPayload?.patient_id);

    const {
        data: dataList,
        isLoading: dataSearching,
        isFetching: isDataFetching,
    } = useQuery({
        queryKey: ['fds_patient_flow_status_activity_ipd_admission', 'GetAdmissionStatusActivityEP', filterPayload],
        enabled: Boolean(filterPayload?.refreshKey),
        refetchOnWindowFocus: false,
        queryFn: async () => {
            const res = await GetAdmissionStatusActivityEP({
                patient_id: filterPayload?.patient_id ?? 0,
                patient_encounter_ids: filterPayload?.patient_encounter_ids ?? "",
                item_ids: filterPayload?.item_ids ?? "",
                from_date: toSqlDate(filterPayload?.from_date) ?? undefined,
                to_date: toSqlDate(filterPayload?.to_date) ?? null,
                search_key: filterPayload?.search_key ?? "",
                status: true,
                org_id: 5,
                installation_id: 1,
            });
            return res?.data ?? [];
        }
    })

    const slNoMap = React.useMemo(() => {
        const map = new Map<string, number>();
        let counter = 0;
        (dataList ?? []).forEach((row: any) => {
            const key = `${row?.patient_encounter_id}_${row?.patient_admission_number || `_no_admn_${row?.patient_encounter_id}`}`;
            if (!map.has(key)) {
                counter += 1;
                map.set(key, counter);
            }
        });
        return map;
    }, [dataList]);

    const slNoMapRef = React.useRef(slNoMap);
    slNoMapRef.current = slNoMap;

    const spanRowsSameEncounterIgnoreNull = ({ valueA, valueB, nodeA, nodeB }: any) => {
        if (!valueA || !valueB) return false;
        if (nodeA?.data?.patient_encounter_id !== nodeB?.data?.patient_encounter_id) return false;
        return valueA === valueB;
    };

    const [columnDefs] = React.useState<ColDef[]>([
        {
            colId: 'sl_no',
            headerName: 'Sl No',
            field: 'sl_no',
            headerClass: 'ipd-admn-header-center',
            cellStyle: spanCenterStyle,
            wrapText: true,
            
            valueGetter: (params) => {
                const key = `${params?.data?.patient_encounter_id}_${params?.data?.patient_admission_number || `_no_admn_${params?.data?.patient_encounter_id}`}`;
                return slNoMapRef.current.get(key) ?? '';
            },
            spanRows: spanRowsSameEncounterIgnoreNull,
        },
        {
            colId: 'registration_no',
            headerName: 'UHID No.',
            field: 'registration_no',

            cellStyle: spanLeftStyle,
            wrapText: true,
            
            valueGetter: (params) => getValueByPath(params?.data, 'registration_no') ?? '',
            tooltipValueGetter: (params) => getValueByPath(params?.data, 'registration_no') ?? '',
            spanRows: spanRowsSameEncounterIgnoreNull,
            hide: isPatientSelected,
        },
        {
            colId: 'patient_name',
            headerName: 'Patient Name',
            field: 'patient_name',

            cellStyle: spanLeftStyle,
            wrapText: true,
            
            valueGetter: (params) => getValueByPath(params?.data, 'patient_name') ?? '',
            tooltipValueGetter: (params) => getValueByPath(params?.data, 'patient_name') ?? '',
            spanRows: spanRowsSameEncounterIgnoreNull,
            hide: isPatientSelected,
        },
        {
            colId: 'registration_dt',
            headerName: 'Registration Date',
            field: 'registration_dt',

            cellStyle: spanLeftStyle,
            wrapText: true,
            
            valueGetter: (params) => getValueByPath(params?.data, 'registration_dt') ?? '',
            tooltipValueGetter: (params) => getValueByPath(params?.data, 'registration_dt') ?? '',
            spanRows: spanRowsSameEncounterIgnoreNull,
            hide: isPatientSelected,
        },
        {
            colId: 'patient_admission_number',
            headerName: 'Admission No.',
            field: 'patient_admission_number',

            cellStyle: spanLeftStyle,
            wrapText: true,
            
            valueGetter: (params) => getValueByPath(params?.data, 'patient_admission_number') ?? '',
            tooltipValueGetter: (params) => getValueByPath(params?.data, 'patient_admission_number') ?? '',
            spanRows: spanRowsSameEncounterIgnoreNull,
        },
        {
            colId: 'admission_dt_w_user',
            headerName: 'Admn. Date / User',
            field: 'admission_dt_w_user',

            cellStyle: spanLeftStyle,
            wrapText: true,
            
            valueGetter: (params) => getValueByPath(params?.data, 'admission_dt_w_user') ?? '',
            tooltipValueGetter: (params) => getValueByPath(params?.data, 'admission_dt_w_user') ?? '',
            spanRows: spanRowsSameEncounterIgnoreNull,
        },
        // {
        //     colId: 'advice_number',
        //     headerName: 'Advice No.',
        //     field: 'advice_number',
        //     width: 110,
        //     minWidth: 110,
        //     cellStyle: spanLeftStyle,
        //     wrapText: true,
        //     
        //     valueGetter: (params) => getValueByPath(params?.data, 'advice_number') ?? '',
        //     tooltipValueGetter: (params) => getValueByPath(params?.data, 'advice_number') ?? '',
        //     spanRows: spanRowsSameEncounterIgnoreNull,
        // },
        // {
        //     colId: 'advice_dt_w_user',
        //     headerName: 'Advice Date / User',
        //     field: 'advice_dt_w_user',
        //     width: 230,
        //     minWidth: 230,
        //     cellStyle: spanLeftStyle,
        //     wrapText: true,
        //     
        //     valueGetter: (params) => getValueByPath(params?.data, 'advice_dt_w_user') ?? '',
        //     tooltipValueGetter: (params) => getValueByPath(params?.data, 'advice_dt_w_user') ?? '',
        //     spanRows: spanRowsSameEncounterIgnoreNull,
        // },
        {
            colId: 'sponsor',
            headerName: 'Sponsor',
            field: 'sponsor',

            cellStyle: spanLeftStyle,
            wrapText: true,
            
            valueGetter: (params) => getValueByPath(params?.data, 'sponsor') ?? '',
            tooltipValueGetter: (params) => getValueByPath(params?.data, 'sponsor') ?? '',
            spanRows: spanRowsSameEncounterIgnoreNull,
        },
        {
            colId: 'main_consultant',
            headerName: 'Main Consultant',
            field: 'main_consultant',

            cellStyle: spanLeftStyle,
            wrapText: true,
            
            valueGetter: (params) => getValueByPath(params?.data, 'main_consultant') ?? '',
            tooltipValueGetter: (params) => getValueByPath(params?.data, 'main_consultant') ?? '',
            spanRows: spanRowsSameEncounterIgnoreNull,
        },
        {
            colId: "room_admn_transfer_dt_user",
            headerName: "Room Admn./Transfer Date / User",
            field: "room_admn_transfer_dt_user",

            cellStyle: spanLeftStyle,
            wrapText: true,
            
            valueGetter: (params) =>
                getValueByPath(params?.data, "room_admn_transfer_dt_user") ?? "",
            cellRenderer: BedTransferTooltip,
            spanRows: spanRowsSameEncounterIgnoreNull,
        },
        {
            colId: 'visiting_consultant_department',
            headerName: 'Visiting Consul. / Department',
            field: 'visiting_consultant_department',

            cellStyle: spanLeftStyle,
            wrapText: true,
            
            valueGetter: (params) => getValueByPath(params?.data, 'visiting_consultant_department') ?? '',
            tooltipValueGetter: (params) => getValueByPath(params?.data, 'visiting_consultant_department') ?? '',
            spanRows: spanRowsSameEncounterIgnoreNull,
        },
        {
            colId: 'no_of_stay',
            headerName: 'No. of Stay',
            field: 'no_of_stay',

            headerClass: 'ipd-admn-header-center',
            cellStyle: {
                ...spanCenterStyle,
                alignItems: 'center',
            },
            wrapText: true,
            
            valueGetter: (params) => getValueByPath(params?.data, 'no_of_stay') ?? '',
            tooltipValueGetter: (params) => getValueByPath(params?.data, 'no_of_stay') ?? '',
            spanRows: spanRowsSameEncounterIgnoreNull,
        },
        {
            colId: 'bill_finalise_dt_user',
            headerName: 'Bill Finalise Date / User',
            field: 'bill_finalise_dt_user',

            cellStyle: {
                ...spanCenterStyle,
                alignItems: 'center',
            },
            wrapText: true,
            
            valueGetter: (params) => getValueByPath(params?.data, 'bill_finalise_dt_user') ?? '',
            tooltipValueGetter: (params) => getValueByPath(params?.data, 'bill_finalise_dt_user') ?? '',
            spanRows: spanRowsSameEncounterIgnoreNull,
        },
        {
            colId: 'bed_release_dt_user',
            headerName: 'Bed Release Date / User',
            field: 'bed_release_dt_user',

            cellStyle: {
                ...spanCenterStyle,
                alignItems: 'center',
            },
            wrapText: true,
            
            valueGetter: (params) => getValueByPath(params?.data, 'bed_release_dt_user') ?? '',
            tooltipValueGetter: (params) => getValueByPath(params?.data, 'bed_release_dt_user') ?? '',
            spanRows: spanRowsSameEncounterIgnoreNull,
        },
        {
            colId: 'patient_condition_at_discharge',
            headerName: 'Patient Condition at Discharge',
            field: 'patient_condition_at_discharge',

            cellStyle: {
                ...spanCenterStyle,
                alignItems: 'center',
            },
            wrapText: true,
            
            valueGetter: (params) => getValueByPath(params?.data, 'patient_condition_at_discharge') ?? '',
            tooltipValueGetter: (params) => getValueByPath(params?.data, 'patient_condition_at_discharge') ?? '',
            spanRows: spanRowsSameEncounterIgnoreNull,
        },
    ]);

    React.useEffect(() => {
        onLoadingChange?.(dataSearching || isDataFetching);
    }, [dataSearching, isDataFetching]);

    const getRowId = React.useCallback((params: GetRowIdParams) => {
        return `${params?.data?.patient_admission_number}_${params?.data?.patient_encounter_id}_${params?.data?.room_admn_transfer_dt_user}_${params?.data?.bed_release_dt_user}`;
    }, []);

    const autoSizeColumns = React.useCallback(() => {
        const api = gridRef.current?.api;
        if (!api) return;

        requestAnimationFrame(() => {
            api.autoSizeAllColumns();
            updateAgGridContainerHeight();
        });
    }, [updateAgGridContainerHeight]);


    React.useEffect(() => {
        if (!dataList?.length) return;

        autoSizeColumns();
    }, [dataList, autoSizeColumns]);

    if (dataList?.length < 1) {
        return null;
    }



    return (
        <LayoutSet2 title={"Admission Activity"} expanded={true}>
            <Box
                className="ag-theme-balham"
                ref={containerRef}
                sx={{
                    width: "100%",
                    height: GRID_MAX_HEIGHT,
                    borderRadius: "sm",
                    transition: 'height 0.3s ease-in-out',
                    "& .ipd-admn-header-center": {
                        textAlign: "center",
                        justifyContent: "center",
                    },
                }}
            >
                <AgGridReact<IGetAdmissionStatusActivityEP>
                    ref={gridRef}
                    rowData={dataList ?? []}
                    columnDefs={columnDefs}
                    getRowId={getRowId}
                    suppressCellFocus
                    rowSelection="single"
                    suppressRowClickSelection={false}
                    gridOptions={{
                        theme: agGridThemeAT,
                    }}
                    enableCellSpan={true}
                    loading={(dataSearching || isDataFetching)}
                    onModelUpdated={updateAgGridContainerHeight}
                    rowBuffer={5}
                    debounceVerticalScrollbar={true}
                    tooltipShowDelay={500}
                    tooltipShowMode='whenTruncated'
                />
            </Box>
        </LayoutSet2>
    )
}

export default React.memo(Fds_patient_flow_status_activity_ipd_admission_sgm);
Fds_patient_flow_status_activity_ipd_admission_sgm.displayName = 'Fds_patient_flow_status_activity_ipd_admission_sgm';