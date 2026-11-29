'use client'
import * as React from 'react'
import { Box, CircularProgress, Skeleton } from '@mui/joy'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import {
    ColDef,
    GetRowIdParams,
    IDatasource,
    IGetRowsParams,
    ValidationModule,
    InfiniteRowModelModule,
    GridReadyEvent,
    CellStyle,
    ColumnState,
} from 'ag-grid-community'
import { AgGridProvider, AgGridReact } from 'ag-grid-react'
import { agGridThemeAT } from '@acutech_appearance/agGridThemes'
import { IFdsPatientFlowFilterPayload } from './ifds_patient_flow_status_activity'
import { IGetIPDItemActivityEP } from '@acutech_WEP_GLOBAL/FDS/fds_patient_flow_status_activityWEB/Ifds_patient_flow_status_activityWEB'
import { GetIPDItemActivityEP } from '@acutech_WEP_GLOBAL/FDS/fds_patient_flow_status_activityWEB/fds_patient_flow_status_activityWEB'
import LayoutSet1 from '@acutech_LAYOUTS/LayoutSet1'
import LayoutSet2 from '@acutech_LAYOUTS/LayoutSet2'
import { toSqlDate } from '@acutech_utils/appConstants'
import { useAgGridAutoHeight } from '@acutech_hooks/useAgGridAutoHeight'
import { ICount } from './fds_patient_flow_status_activity_opd_consult_sgm'
const modules = [
    InfiniteRowModelModule,
    ...(process.env.NODE_ENV !== "production" ? [ValidationModule] : []),
];

const OPD_OTHER_INFINITE_SCROLL_THRESHOLD = 100;
const OPD_OTHER_INFINITE_SCROLL_INCREMENTAL = 100;
const OPD_OTHER_INITIAL_LOAD_COUNT = 100;
const OPD_OTHER_LOADING_ROW_COLSPAN = 999;


const GRID_MAX_HEIGHT = 280;

const getValueByPath = (obj: any, path: string) =>
    path?.split(".").reduce((acc, part) => acc && acc[part], obj);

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

const normalLeftStyle: CellStyle = {
    ...baseCellStyle,
    alignItems: 'center',
    justifyContent: 'flex-start',
    textAlign: 'left',
    verticalAlign: 'middle',
};

const normalCenterStyle: CellStyle = {
    ...baseCellStyle,
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center',
    verticalAlign: 'middle',
};

const OpdOtherLoadingRowRenderer = () => {
    return (
        <Box
            sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'flex-start',
                gap: 2,
                width: '100%',
                height: '100%',
                px: 1,
            }}
        >
            <Skeleton
                variant="text"
                sx={{ width: "calc(100vw - 120px)" }}

            />

            <Skeleton variant="text" width={100} />

        </Box>
    );
};

const getAdmissionGroupKey = (data: any) =>
    data?.patient_admission_number || `_no_adm_${data?.billing_line_id ?? data?.item_id}`;


const getRequisitionGroupKey = (data: any) =>
    `${getAdmissionGroupKey(data)}::${data?.requisition_number || `_no_req_${data?.billing_line_id ?? data?.item_id}`}`;

interface IProps {
    filterPayload: IFdsPatientFlowFilterPayload | null;
    onLoadingChange?: (loading: boolean) => void;
}

const Fds_patient_flow_status_activity_ipd_item_sgm = ({ filterPayload, onLoadingChange }: IProps) => {
    const gridRef = React.useRef<AgGridReact<IGetIPDItemActivityEP>>(null);
    const containerRef = React.useRef<HTMLDivElement>(null);

    const { updateAgGridContainerHeight } = useAgGridAutoHeight<IGetIPDItemActivityEP>({
        containerRef,
        gridRef,
        minHeight: 100,
        maxHeight: 355,
    });

    const isPatientSelected = Boolean(filterPayload?.patient_id);
    const sortModelRef = React.useRef<ColumnState[]>([]);

    const queryClient = useQueryClient();
    const gridReadyRef = React.useRef(false);
    const infiniteBufferRef = React.useRef<{ rows: IGetIPDItemActivityEP[]; totalCount?: number }>({ rows: [], totalCount: undefined });   // ADD
    const prevFilterKeyRef = React.useRef<string | null>(null);
    const gridBodyViewportRef = React.useRef<HTMLDivElement | null>(null);

    const {
        data: countDetails,
        isLoading: isCountDetailsLoading,
        isFetching: isCountDetailsFetching,
    } = useQuery<ICount>({
        queryKey: ['fds_patient_flow_status_activity_ipd_item-count', 'GetIPDItemActivityEP', filterPayload],
        enabled: Boolean(filterPayload?.refreshKey),
        refetchOnWindowFocus: false,
        queryFn: async () => {
            const res = await GetIPDItemActivityEP({
                patient_id: filterPayload?.patient_id ?? 0,
                patient_encounter_ids: filterPayload?.patient_encounter_ids ?? '',
                item_ids: filterPayload?.item_ids ?? "",
                from_date: toSqlDate(filterPayload?.from_date) ?? undefined,
                to_date: toSqlDate(filterPayload?.to_date) ?? undefined,
                search_key: filterPayload?.search_key,
                status: true,
                org_id: 5,
                installation_id: 1,
                flag: "LINE_COUNT"
            });

            return res?.data ?? [];
        }
    })

    const getTotalCount = React.useMemo(() => countDetails?.total_count ?? 0, [countDetails?.total_count])

    const isInfiniteScrollMode = React.useMemo(() => {
        //  return true;
        return getTotalCount > OPD_OTHER_INFINITE_SCROLL_THRESHOLD;
    }, [getTotalCount]);

    const {
        data: dataList,
        isLoading: dataSearching,
        isFetching: isDataFetching,
    } = useQuery({
        queryKey: ['fds_patient_flow_status_activity_ipd_item', 'GetIPDItemActivityEP', filterPayload],
        enabled: Boolean(filterPayload?.refreshKey) && !isInfiniteScrollMode && Number(getTotalCount ?? 0) > 0,
        refetchOnWindowFocus: false,
        queryFn: async () => {
            const res = await GetIPDItemActivityEP({
                patient_id: filterPayload?.patient_id ?? 0,
                patient_encounter_ids: filterPayload?.patient_encounter_ids ?? '',
                item_ids: filterPayload?.item_ids ?? "",
                from_date: toSqlDate(filterPayload?.from_date) ?? undefined,
                to_date: toSqlDate(filterPayload?.to_date) ?? undefined,
                search_key: filterPayload?.search_key,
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
            const key = getRequisitionGroupKey(row);
            if (!map.has(key)) {
                counter += 1;
                map.set(key, counter);
            }
        });
        return map;
    }, [dataList]);

    const slNoMapRef = React.useRef(slNoMap);
    slNoMapRef.current = slNoMap;

    const spanRowsSameAdmissionIgnoreNull = ({ valueA, valueB, nodeA, nodeB }: any) => {
        if (!valueA || !valueB) return false;
        if (getAdmissionGroupKey(nodeA?.data) !== getAdmissionGroupKey(nodeB?.data)) return false;
        return valueA === valueB;
    };

    const spanRowsSameRequisitionIgnoreNull = ({ valueA, valueB, nodeA, nodeB }: any) => {
        if (!valueA || !valueB) return false;
        if (getRequisitionGroupKey(nodeA?.data) !== getRequisitionGroupKey(nodeB?.data)) return false;
        return valueA === valueB;
    };

    const columnDefs = React.useMemo<ColDef[]>(() =>
        [
            {
                colId: 'sl_no',
                headerName: 'Sl No',
                field: 'sl_no',
                headerClass: 'ipd-item-header-center',
                wrapText: true,
                maxWidth: 60,
                width: 60,
                valueGetter: (params) => {
                    if (isInfiniteScrollMode) {
                        return (params.node?.rowIndex ?? 0) + 1;
                    }

                    const key = getRequisitionGroupKey(params?.data);
                    return slNoMapRef.current.get(key) ?? '';
                },
                spanRows: spanRowsSameRequisitionIgnoreNull,
                cellRendererSelector: (params) => {
                    if (!params?.data) {
                        return {
                            component: OpdOtherLoadingRowRenderer,
                            params: {},
                        };
                    }
                    return undefined;
                },
                colSpan: (params) => {
                    if (!params?.data) {
                        return OPD_OTHER_LOADING_ROW_COLSPAN;
                    }
                    return 1;
                },
                cellStyle: (params) => {
                    if (!params?.data) {
                        return {
                            ...baseCellStyle,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'flex-start',
                            textAlign: 'left',
                            paddingLeft: '8px',
                        };
                    }

                    return spanCenterStyle;
                },
            },
            {
                colId: 'uhid_no',
                headerName: 'UHID No.',
                field: 'uhid_no',
                cellStyle: spanLeftStyle,
                wrapText: true,

                valueGetter: (params) => getValueByPath(params?.data, 'uhid_no') ?? '',
                tooltipValueGetter: (params) => getValueByPath(params?.data, 'uhid_no') ?? '',
                spanRows: spanRowsSameAdmissionIgnoreNull,
                hide: isPatientSelected,
                width: 90
            },
            {
                colId: 'patient_name',
                headerName: 'Patient Name',
                field: 'patient_name',

                cellStyle: spanLeftStyle,
                wrapText: true,

                valueGetter: (params) => getValueByPath(params?.data, 'patient_name') ?? '',
                tooltipValueGetter: (params) => getValueByPath(params?.data, 'patient_name') ?? '',
                spanRows: spanRowsSameAdmissionIgnoreNull,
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
                spanRows: spanRowsSameAdmissionIgnoreNull,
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
                spanRows: spanRowsSameAdmissionIgnoreNull,
                width: 110,
                sortable: true,
            },
            {
                colId: 'admission_dt_w_user',
                headerName: 'Admission Date / User',
                field: 'admission_dt_w_user',

                cellStyle: spanLeftStyle,
                wrapText: true,

                valueGetter: (params) => getValueByPath(params?.data, 'admission_dt_w_user') ?? '',
                tooltipValueGetter: (params) => getValueByPath(params?.data, 'admission_dt_w_user') ?? '',
                spanRows: spanRowsSameAdmissionIgnoreNull,
            },
            // {
            //     colId: 'advice_number',
            //     headerName: 'Advice No.',
            //     field: 'advice_number',
            //     width: 120,
            //     minWidth: 120,
            //     cellStyle: spanLeftStyle,
            //     wrapText: true,
            //     
            //     valueGetter: (params) => getValueByPath(params?.data, 'advice_number') ?? '',
            //     tooltipValueGetter: (params) => getValueByPath(params?.data, 'advice_number') ?? '',
            //     spanRows: spanRowsSameRequisitionIgnoreNull,
            // },
            // {
            //     colId: 'advice_dt_w_user',
            //     headerName: 'Advice Date / User',
            //     field: 'advice_dt_w_user',
            //     width: 200,
            //     minWidth: 200,
            //     cellStyle: spanLeftStyle,
            //     wrapText: true,
            //     
            //     valueGetter: (params) => getValueByPath(params?.data, 'advice_dt_w_user') ?? '',
            //     tooltipValueGetter: (params) => getValueByPath(params?.data, 'advice_dt_w_user') ?? '',
            //     spanRows: spanRowsSameRequisitionIgnoreNull,
            // },
            {
                colId: 'requisition_number',
                headerName: 'Req. No.',
                headerTooltip: 'Requisition No.',
                field: 'requisition_number',
                cellStyle: spanLeftStyle,
                wrapText: true,

                valueGetter: (params) => getValueByPath(params?.data, 'requisition_number') ?? '',
                tooltipValueGetter: (params) => getValueByPath(params?.data, 'requisition_number') ?? '',
                spanRows: spanRowsSameRequisitionIgnoreNull,
            },
            {
                colId: 'requisition_dt_user',
                headerName: 'Req. Date / User',
                headerTooltip: 'Requisition Date / User',
                field: 'requisition_dt_user',
                cellStyle: spanLeftStyle,
                wrapText: true,
                width: 160,
                valueGetter: (params) => getValueByPath(params?.data, 'requisition_dt_user') ?? '',
                tooltipValueGetter: (params) => getValueByPath(params?.data, 'requisition_dt_user') ?? '',
                spanRows: spanRowsSameRequisitionIgnoreNull,
            },
            {
                colId: 'requisition_item_detail',
                headerName: 'Req. Item Detail',
                headerTooltip: 'Requisition Item Detail',
                field: 'requisition_item_detail',
                cellStyle: normalLeftStyle,
                wrapText: true,
                autoHeight: true,
                valueGetter: (params) => getValueByPath(params?.data, 'requisition_item_detail') ?? '',
                tooltipValueGetter: (params) => getValueByPath(params?.data, 'requisition_item_detail') ?? '',
            },
            {
                colId: 'billing_item_detail',
                headerName: 'Bill Item Detail',
                field: 'billing_item_detail',
                autoHeight: true,
                cellStyle: normalLeftStyle,
                wrapText: true,

                valueGetter: (params) => getValueByPath(params?.data, 'billing_item_detail') ?? '',
                tooltipValueGetter: (params) => getValueByPath(params?.data, 'billing_item_detail') ?? '',
            },
            {
                colId: 'bill_dt_w_user',
                headerName: 'Billing No. / Bill Date / User',
                field: 'bill_dt_w_user',

                cellStyle: spanLeftStyle,
                wrapText: true,

                valueGetter: (params) => getValueByPath(params?.data, 'bill_dt_w_user') ?? '',
                tooltipValueGetter: (params) => getValueByPath(params?.data, 'bill_dt_w_user') ?? '',
                spanRows: spanRowsSameRequisitionIgnoreNull,
            },
            {
                colId: 'collection_ack_dt_w_user',
                headerName: 'Collection/ACKD. Date / User',
                field: 'collection_ack_dt_w_user',

                cellStyle: normalLeftStyle,
                wrapText: true,

                valueGetter: (params) => getValueByPath(params?.data, 'collection_ack_dt_w_user') ?? '',
                tooltipValueGetter: (params) => getValueByPath(params?.data, 'collection_ack_dt_w_user') ?? '',
            },
            {
                colId: 'lab_receiving_dt_w_user',
                headerName: 'Lab Rece/Service Date / User',
                field: 'lab_receiving_dt_w_user',

                cellStyle: normalLeftStyle,
                wrapText: true,

                valueGetter: (params) => getValueByPath(params?.data, 'lab_receiving_dt_w_user') ?? '',
                tooltipValueGetter: (params) => getValueByPath(params?.data, 'lab_receiving_dt_w_user') ?? '',
            },
            {
                colId: 'report_generate_dt_w_user',
                headerName: 'Report Generate Date / User',
                field: 'report_generate_dt_w_user',

                cellStyle: normalLeftStyle,
                wrapText: true,

                valueGetter: (params) => getValueByPath(params?.data, 'report_generate_dt_w_user') ?? '',
                tooltipValueGetter: (params) => getValueByPath(params?.data, 'report_generate_dt_w_user') ?? '',
            },
            {
                colId: 'report_approve_dt_w_user',
                headerName: 'Report Approve Date / User',
                field: 'report_approve_dt_w_user',

                cellStyle: normalLeftStyle,
                wrapText: true,

                valueGetter: (params) => getValueByPath(params?.data, 'report_approve_dt_w_user') ?? '',
                tooltipValueGetter: (params) => getValueByPath(params?.data, 'report_approve_dt_w_user') ?? '',
            },
            {
                colId: 'current_status',
                headerName: 'Current Status',
                field: 'current_status',

                cellStyle: normalLeftStyle,
                wrapText: true,

                valueGetter: (params) => getValueByPath(params?.data, 'current_status') ?? '',
                tooltipValueGetter: (params) => getValueByPath(params?.data, 'current_status') ?? '',
            },
            {
                colId: 'first_print_date_w_user',
                headerName: 'First Print Date / User',
                field: 'first_print_date_w_user',

                cellStyle: normalLeftStyle,
                wrapText: true,

                valueGetter: (params) => getValueByPath(params?.data, 'first_print_date_w_user') ?? '',
                tooltipValueGetter: (params) => getValueByPath(params?.data, 'first_print_date_w_user') ?? '',
            },
            {
                colId: 'bill_status',
                headerName: 'Bill Status',
                field: 'bill_status',
                width: 80,
                headerClass: 'ipd-item-header-center',
                cellStyle: normalCenterStyle,
                wrapText: true,

                valueGetter: (params) => getValueByPath(params?.data, 'bill_status') ?? '',
                tooltipValueGetter: (params) => getValueByPath(params?.data, 'bill_status') ?? '',
            },
        ], [filterPayload?.patient_id, filterPayload?.patient_encounter_ids, slNoMap, isInfiniteScrollMode]);

    React.useEffect(() => {
        onLoadingChange?.(dataSearching || isDataFetching);
    }, [dataSearching, isDataFetching]);

    const getRowId = React.useCallback((params: GetRowIdParams) => {
        return `${params?.data?.requisition_number}_${params?.data?.billing_line_id}_${params?.data?.item_id}`;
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


    const fetchIPDItemPage = React.useCallback(
        async (fetchedCount: number, chunkSize: number, sortModel: ColumnState[] = []) => {
            const pageNumber = Math.floor(fetchedCount / chunkSize) + 1;

            const jsonFilter = {
                page_number: pageNumber,
                page_size: chunkSize,
                isInfiniteScrollMode: true,
                sort_model: sortModel,
            };

            const res = await queryClient.fetchQuery({
                queryKey: [
                    'fds_patient_flow_status_activity_OPD_ITEM_infinite',
                    filterPayload,
                    pageNumber,
                    chunkSize,
                    sortModel
                ],
                queryFn: async () => GetIPDItemActivityEP({
                    patient_id: filterPayload?.patient_id ?? 0,
                    patient_encounter_ids: filterPayload?.patient_encounter_ids ?? '',
                    item_ids: filterPayload?.item_ids ?? "",
                    from_date: toSqlDate(filterPayload?.from_date) ?? undefined,
                    to_date: toSqlDate(filterPayload?.to_date) ?? undefined,
                    search_key: filterPayload?.search_key,
                    status: true,
                    org_id: 5,
                    installation_id: 1,
                    json_filter: JSON.stringify(jsonFilter),
                }),
            });

            const rows = (res?.data ?? []) as IGetIPDItemActivityEP[];
            return { rows, totalCount: getTotalCount };
        },
        [filterPayload, queryClient, getTotalCount]
    );


    const createDatasource = React.useCallback((): IDatasource => {
        return {
            rowCount: undefined,
            getRows: async (gridParams: IGetRowsParams) => {
                try {
                    const { startRow, endRow } = gridParams;
                    const buffer = infiniteBufferRef.current;

                    while (
                        buffer.rows.length < endRow &&
                        (typeof buffer.totalCount !== "number" || buffer.rows.length < buffer.totalCount)
                    ) {
                        const isInitialFetch = buffer.rows.length === 0;
                        const chunkSize = isInitialFetch ? OPD_OTHER_INITIAL_LOAD_COUNT : OPD_OTHER_INFINITE_SCROLL_INCREMENTAL;

                        const { rows, totalCount } = await fetchIPDItemPage(buffer.rows.length, chunkSize, sortModelRef.current);

                        buffer.rows = [...buffer.rows, ...rows];
                        if (typeof totalCount === "number") buffer.totalCount = totalCount;

                        if (rows.length === 0 || rows.length < chunkSize) {
                            if (typeof buffer.totalCount !== "number") buffer.totalCount = buffer.rows.length;
                            break;
                        }
                    }

                    const rowsForBlock = buffer.rows.slice(startRow, endRow);

                    let lastRow = -1;
                    if (typeof buffer.totalCount === "number") {
                        if (buffer.totalCount <= endRow) lastRow = buffer.totalCount;
                    } else if (buffer.rows.length < endRow) {
                        lastRow = buffer.rows.length;
                    }

                    gridParams.successCallback(rowsForBlock, lastRow);
                    requestAnimationFrame(() => {
                        autoSizeColumns();
                    });

                    if (startRow === 0) {
                        gridRef.current?.api?.setGridOption("loading", false);
                    }
                } catch (e) {
                    console.error(e);
                    gridParams.failCallback();
                    gridRef.current?.api?.setGridOption("loading", false);
                }
            },
        };
    }, [fetchIPDItemPage]);

    const getCurrentFilterKey = React.useCallback(() => {
        return JSON.stringify(filterPayload);
    }, [filterPayload]);

    const onGridReady = React.useCallback((params: GridReadyEvent<IGetIPDItemActivityEP>) => {
        infiniteBufferRef.current = { rows: [], totalCount: undefined };
        params.api.setGridOption("loading", true);
        params.api.setGridOption("datasource", createDatasource());
        prevFilterKeyRef.current = getCurrentFilterKey();
        gridBodyViewportRef.current = containerRef.current?.querySelector(".ag-body-viewport") as HTMLDivElement | null;   // NOTE: containerRef-scoped hai, document.querySelector nahi (pichla bug avoid kiya)
        gridReadyRef.current = true;
    }, [createDatasource, getCurrentFilterKey]);


    React.useEffect(() => {
        if (!isInfiniteScrollMode) return;
        if (!gridReadyRef.current) return;
        const api = gridRef.current?.api;
        if (!api) return;

        const filterKey = getCurrentFilterKey();
        if (prevFilterKeyRef.current === null) {
            prevFilterKeyRef.current = filterKey;
            return;
        }
        if (prevFilterKeyRef.current === filterKey) return;
        prevFilterKeyRef.current = filterKey;

        infiniteBufferRef.current = { rows: [], totalCount: undefined };
        api.setGridOption("loading", true);
        api.setGridOption("datasource", createDatasource());

        queueMicrotask(() => {
            api.ensureIndexVisible(0, "top");
            if (gridBodyViewportRef.current) {
                gridBodyViewportRef.current.scrollTop = 0;
            }
        });
    }, [isInfiniteScrollMode, getCurrentFilterKey, createDatasource]);

    if ((!isCountDetailsLoading && !isCountDetailsFetching) && ((getTotalCount < 1) || dataList?.length < 1)) {
        return null;
    }

    return (
        <LayoutSet2 title={"IPD Item Activity"} expanded={true}>
            <Box
                className="ag-theme-balham"
                ref={containerRef}

                sx={{
                    width: "100%",
                    height: GRID_MAX_HEIGHT,
                    transition: 'height 0.3s ease-in-out',
                    borderRadius: "sm",
                    "& .ipd-item-header-center": {
                        textAlign: "center",
                        justifyContent: "center",
                    },
                    "& .ipd-item-bill-status-cell": {
                        backgroundColor: "var(--Main-Header-Background)",
                    },
                }}
            >

                <AgGridProvider modules={modules}>
                    <AgGridReact<IGetIPDItemActivityEP>
                        enableCellSpan={true}
                        key="ipd-item-infinite-grid"
                        loading={isCountDetailsLoading || isCountDetailsFetching}
                        ref={gridRef}
                        rowModelType="infinite"
                        cacheBlockSize={OPD_OTHER_INFINITE_SCROLL_INCREMENTAL}
                        infiniteInitialRowCount={
                            getTotalCount > 500 ? OPD_OTHER_INITIAL_LOAD_COUNT : getTotalCount
                        }
                        maxBlocksInCache={10}
                        maxConcurrentDatasourceRequests={1}
                        cacheOverflowSize={2}
                        columnDefs={columnDefs}
                        getRowId={getRowId}
                        suppressCellFocus
                        rowSelection="single"
                        suppressRowClickSelection={false}
                        gridOptions={{ theme: agGridThemeAT }}
                        onGridReady={onGridReady}
                        onModelUpdated={updateAgGridContainerHeight}
                        rowBuffer={5}
                        debounceVerticalScrollbar={true}
                        tooltipShowDelay={500}
                        tooltipShowMode='whenTruncated'

                        onSortChanged={(params) => {
                            const sortModel: ColumnState[] = params.api
                                .getColumnState()
                                .filter(
                                    (column) =>
                                        column.sort === 'asc' ||
                                        column.sort === 'desc'
                                )
                                .map((column) => ({
                                    colId: column.colId,
                                    sort: column.sort,
                                }));

                            sortModelRef.current = sortModel;

                            infiniteBufferRef.current = {
                                rows: [],
                                totalCount: undefined,
                            };

                            params.api.purgeInfiniteCache();

                            params.api.ensureIndexVisible(0, "top");
                        }}
                    />
                </AgGridProvider>


            </Box>
        </LayoutSet2>
    )
}

export default React.memo(Fds_patient_flow_status_activity_ipd_item_sgm);
Fds_patient_flow_status_activity_ipd_item_sgm.displayName = 'Fds_patient_flow_status_activity_ipd_item_sgm';