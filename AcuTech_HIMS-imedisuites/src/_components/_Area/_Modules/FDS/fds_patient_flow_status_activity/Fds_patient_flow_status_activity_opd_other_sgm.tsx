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
} from 'ag-grid-community'
import { AgGridProvider, AgGridReact } from 'ag-grid-react'
import { agGridThemeAT } from '@acutech_appearance/agGridThemes'
import { IFdsPatientFlowFilterPayload } from './ifds_patient_flow_status_activity'
import { IGetOPDOtherPatientStatusActivityEP } from '@acutech_WEP_GLOBAL/FDS/fds_patient_flow_status_activityWEB/Ifds_patient_flow_status_activityWEB'
import { GetOPDOtherPatientStatusActivityEP } from '@acutech_WEP_GLOBAL/FDS/fds_patient_flow_status_activityWEB/fds_patient_flow_status_activityWEB'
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
const OPD_OTHER_INITIAL_LOAD_COUNT = 150;

const GRID_MAX_HEIGHT = 280;

const OPD_OTHER_LOADING_ROW_COLSPAN = 999;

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

const getBillGroupKey = (data: any) =>
    data?.opd_bill_no || `_no_bill_${data?.billing_line_id ?? data?.item_id}`;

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

interface IProps {
    filterPayload: IFdsPatientFlowFilterPayload | null;
    onLoadingChange?: (loading: boolean) => void;
}

const Fds_patient_flow_status_activity_opd_other_sgm = ({ filterPayload, onLoadingChange }: IProps) => {
    const gridRef = React.useRef<AgGridReact<IGetOPDOtherPatientStatusActivityEP>>(null);
    const containerRef = React.useRef<HTMLDivElement>(null);

    const { updateAgGridContainerHeight } = useAgGridAutoHeight<IGetOPDOtherPatientStatusActivityEP>({
        containerRef,
        gridRef,
        minHeight: 100,
        maxHeight: 385,
    });

    const isPatientSelected = Boolean(filterPayload?.patient_id);


    const queryClient = useQueryClient();
    const gridReadyRef = React.useRef(false);
    const infiniteBufferRef = React.useRef<{ rows: IGetOPDOtherPatientStatusActivityEP[]; totalCount?: number }>({ rows: [], totalCount: undefined });   // ADD
    const prevFilterKeyRef = React.useRef<string | null>(null);
    const gridBodyViewportRef = React.useRef<HTMLDivElement | null>(null);

    const {
        data: countDetails,
        isLoading: isCountDetailsLoading
    } = useQuery<ICount>({
        queryKey: ['fds_patient_flow_status_activity_opd_consult-count', 'GetOPDOtherPatientStatusActivityEP', filterPayload],
        enabled: Boolean(filterPayload?.refreshKey),
        refetchOnWindowFocus: false,
        queryFn: async () => {
            const res = await GetOPDOtherPatientStatusActivityEP({
                patient_id: filterPayload?.patient_id ?? 0,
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
        return getTotalCount > OPD_OTHER_INFINITE_SCROLL_THRESHOLD;
    }, [getTotalCount]);

    const {
        data: dataList,
        isLoading: dataSearching,
        isFetching: isDataFetching,
    } = useQuery({
        queryKey: ['fds_patient_flow_status_activity_opd_other', 'GetOPDOtherPatientStatusActivityEP', filterPayload, isInfiniteScrollMode],
        enabled: Boolean(filterPayload?.refreshKey) && !isInfiniteScrollMode && Number(getTotalCount ?? 0) > 0,
        refetchOnWindowFocus: false,
        queryFn: async () => {
            const res = await GetOPDOtherPatientStatusActivityEP({
                patient_id: filterPayload?.patient_id ?? 0,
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
            const key = getBillGroupKey(row);
            if (!map.has(key)) {
                counter += 1;
                map.set(key, counter);
            }
        });
        return map;
    }, [dataList]);

    const slNoMapRef = React.useRef(slNoMap);
    slNoMapRef.current = slNoMap;

    const spanRowsSameBillIgnoreNull = ({ valueA, valueB, nodeA, nodeB }: any) => {
        if (!valueA || !valueB) return false;
        if (getBillGroupKey(nodeA?.data) !== getBillGroupKey(nodeB?.data)) return false;
        return valueA === valueB;
    };

    const columnDefs = React.useMemo<ColDef[]>(() =>
        [
            {
                colId: 'sl_no',
                headerName: 'Sl No',
                field: 'sl_no',
                headerClass: 'opd-other-header-center',
                wrapText: true,
                autoHeight: true,
                maxWidth: 60,
                width: 60,
                valueGetter: (params) => {
                    if (isInfiniteScrollMode) {
                        return (params.node?.rowIndex ?? 0) + 1;
                    }

                    const key = getBillGroupKey(params?.data);
                    return slNoMapRef.current.get(key) ?? '';
                },
                spanRows: spanRowsSameBillIgnoreNull,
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
                maxWidth: 90,
                cellStyle: spanLeftStyle,
                wrapText: true,
                valueGetter: (params) => getValueByPath(params?.data, 'uhid_no') ?? '',
                tooltipValueGetter: (params) => getValueByPath(params?.data, 'uhid_no') ?? '',
                spanRows: spanRowsSameBillIgnoreNull,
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
                spanRows: spanRowsSameBillIgnoreNull,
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
                spanRows: spanRowsSameBillIgnoreNull,
                hide: isPatientSelected,
            },
            {
                colId: 'advice_number',
                headerName: 'Advice No.',
                field: 'advice_number',
                cellStyle: spanLeftStyle,
                wrapText: true,
                valueGetter: (params) => getValueByPath(params?.data, 'advice_number') ?? '',
                tooltipValueGetter: (params) => getValueByPath(params?.data, 'advice_number') ?? '',
                spanRows: spanRowsSameBillIgnoreNull,
            },
            {
                colId: 'advice_dt_w_user',
                headerName: 'Advice Date / User',
                field: 'advice_dt_w_user',
                cellStyle: spanLeftStyle,
                wrapText: true,
                valueGetter: (params) => getValueByPath(params?.data, 'advice_dt_w_user') ?? '',
                tooltipValueGetter: (params) => getValueByPath(params?.data, 'advice_dt_w_user') ?? '',
                spanRows: spanRowsSameBillIgnoreNull,
            },
            {
                colId: 'opd_bill_no',
                headerName: 'OPD Bill No.',
                field: 'opd_bill_no',
                cellStyle: spanLeftStyle,
                wrapText: true,
                valueGetter: (params) => getValueByPath(params?.data, 'opd_bill_no') ?? '',
                tooltipValueGetter: (params) => getValueByPath(params?.data, 'opd_bill_no') ?? '',
                spanRows: spanRowsSameBillIgnoreNull,
            },
            {
                colId: 'opd_bill_dt_w_user',
                headerName: 'OPD Bill Date / User',
                field: 'opd_bill_dt_w_user',

                cellStyle: spanLeftStyle,
                wrapText: true,
                valueGetter: (params) => getValueByPath(params?.data, 'opd_bill_dt_w_user') ?? '',
                tooltipValueGetter: (params) => getValueByPath(params?.data, 'opd_bill_dt_w_user') ?? '',
                spanRows: spanRowsSameBillIgnoreNull,
            },
            {
                colId: 'billing_item_detail',
                headerName: 'Bill Item Detail',
                field: 'billing_item_detail',

                cellStyle: normalLeftStyle,
                wrapText: true,
                autoHeight: true,
                valueGetter: (params) => getValueByPath(params?.data, 'billing_item_detail') ?? '',
                tooltipValueGetter: (params) => getValueByPath(params?.data, 'billing_item_detail') ?? '',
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
                width: 80, headerClass: 'opd-other-header-center',
                cellStyle: normalCenterStyle,
                wrapText: true,
                valueGetter: (params) => getValueByPath(params?.data, 'bill_status') ?? '',
                tooltipValueGetter: (params) => getValueByPath(params?.data, 'bill_status') ?? '',
            },
        ], [filterPayload?.patient_id, slNoMap, isInfiniteScrollMode]);

    React.useEffect(() => {
        onLoadingChange?.(dataSearching || isDataFetching);
    }, [dataSearching, isDataFetching]);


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


    const getRowId = React.useCallback((params: GetRowIdParams) => {
        return `${params?.data?.opd_bill_no}_${params?.data?.billing_line_id}_${params?.data?.item_id}`;
    }, []);


    const fetchOpdConsultPage = React.useCallback(
        async (fetchedCount: number, chunkSize: number) => {
            const pageNumber = Math.floor(fetchedCount / chunkSize) + 1;

            const jsonFilter = {
                page_number: pageNumber,
                page_size: chunkSize,
                isInfiniteScrollMode: true,
            };

            const res = await queryClient.fetchQuery({
                queryKey: [
                    'fds_patient_flow_status_activity_OPD_OTHER_infinite',
                    filterPayload,
                    pageNumber,
                    chunkSize,
                ],
                queryFn: () =>
                    GetOPDOtherPatientStatusActivityEP({
                        patient_id: filterPayload?.patient_id ?? 0,
                        item_ids: filterPayload?.item_ids ?? "",
                        from_date: toSqlDate(filterPayload?.from_date) ?? undefined,
                        to_date: toSqlDate(filterPayload?.to_date) ?? undefined,
                        search_key: filterPayload?.search_key,
                        status: true,
                        org_id: 5,
                        installation_id: 1,
                        json_filter: JSON.stringify(jsonFilter),
                        flag: "TEST"
                    }),
            });

            const rows = (res?.data ?? []) as IGetOPDOtherPatientStatusActivityEP[];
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

                        const { rows, totalCount } = await fetchOpdConsultPage(buffer.rows.length, chunkSize);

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
    }, [fetchOpdConsultPage]);

    const getCurrentFilterKey = React.useCallback(() => {
        return JSON.stringify(filterPayload);
    }, [filterPayload]);

    const onGridReady = React.useCallback((params: GridReadyEvent<IGetOPDOtherPatientStatusActivityEP>) => {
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


    if ((getTotalCount < 1) || dataList?.length < 1) {
        return null;
    }



    return (
        <LayoutSet2 title={"OPD Others"} expanded={true}>
            <Box
                className="ag-theme-balham"
                ref={containerRef}
                sx={{
                    width: "100%",
                    height: GRID_MAX_HEIGHT,
                    transition: 'height 0.3s ease-in-out',
                    borderRadius: "sm",
                    "& .opd-other-header-center": {
                        textAlign: "center",
                        justifyContent: "center",
                    },
                    "& .opd-other-bill-status-cell": {
                        backgroundColor: "var(--Main-Header-Background)",
                    },
                }}

            >

                {isInfiniteScrollMode ? (
                    <AgGridProvider modules={modules}>
                        <AgGridReact<IGetOPDOtherPatientStatusActivityEP>
                            key="opd-consult-infinite-grid-opd-other"
                            loading={isCountDetailsLoading}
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
                        />
                    </AgGridProvider>
                ) : (
                    <AgGridReact<IGetOPDOtherPatientStatusActivityEP>
                        ref={gridRef}
                        rowData={dataList ?? []}
                        loading={dataSearching || isDataFetching || isCountDetailsLoading}
                        columnDefs={columnDefs}
                        getRowId={getRowId}
                        suppressCellFocus
                        rowSelection="single"
                        suppressRowClickSelection={false}
                        gridOptions={{
                            theme: agGridThemeAT,
                        }}
                        enableCellSpan={true}
                        onModelUpdated={updateAgGridContainerHeight}
                        rowBuffer={5}
                        debounceVerticalScrollbar={true}
                        tooltipShowDelay={500}
                        tooltipShowMode='whenTruncated'

                    />
                )}

            </Box>
        </LayoutSet2>
    )
}

export default React.memo(Fds_patient_flow_status_activity_opd_other_sgm);
Fds_patient_flow_status_activity_opd_other_sgm.displayName = 'Fds_patient_flow_status_activity_opd_other_sgm';