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
} from 'ag-grid-community'
import { AgGridProvider, AgGridReact } from 'ag-grid-react'
import { agGridThemeAT } from '@acutech_appearance/agGridThemes'
import { IFdsPatientFlowFilterPayload } from './ifds_patient_flow_status_activity'
import { IGetOPDConsultPatientStatusActivityEP } from '@acutech_WEP_GLOBAL/FDS/fds_patient_flow_status_activityWEB/Ifds_patient_flow_status_activityWEB'
import { GetOPDConsultPatientStatusActivityEP } from '@acutech_WEP_GLOBAL/FDS/fds_patient_flow_status_activityWEB/fds_patient_flow_status_activityWEB'
import LayoutSet2 from '@acutech_LAYOUTS/LayoutSet2'
import { toSqlDate } from '@acutech_utils/appConstants'
import { useAgGridAutoHeight } from '@acutech_hooks/useAgGridAutoHeight'

const modules = [
  InfiniteRowModelModule,
  ...(process.env.NODE_ENV !== "production" ? [ValidationModule] : []),
];

const OPD_CONSULT_INFINITE_SCROLL_THRESHOLD = 100;
const OPD_CONSULT_INFINITE_SCROLL_INCREMENTAL = 100;
const OPD_CONSULT_INITIAL_LOAD_COUNT = 50;

export interface ICount {
  total_count: number
}

interface ColumnData {
  dataKey: string;
  label: string;
  width?: number | string;
  minWidth?: number | string;
  maxWidth?: number | string;
  isCenter?: boolean;
  isHeaderCenter?: boolean;
}
const OPD_CONSULT_LOADING_ROW_COLSPAN = 999;
const OpdConsultLoadingRowRenderer = () => {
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
        sx={{ width: 'calc(100vw - 120px)' }}
      />

    </Box>
  );
};


const getValueByPath = (obj: any, path: string) =>
  path?.split(".").reduce((acc, part) => acc && acc[part], obj);

interface IProps {
  filterPayload: IFdsPatientFlowFilterPayload | null;
  onLoadingChange?: (loading: boolean) => void;
}

const buildColumnDefs = (patientId: number): ColDef[] => {
  const tablecolumns: ColumnData[] = [
    {
      dataKey: 'sl_no',
      label: 'Sl No',
      width: 60,
      maxWidth: 60,
      isCenter: true,
      isHeaderCenter: true,
    },
    {
      dataKey: 'uhid_No',
      label: 'UHID No.',
      width: 95,
    },
    {
      dataKey: 'patient_name',
      label: 'Patient Name',
      width: 160,
      minWidth: 160,
    },
    {
      dataKey: 'registration_date',
      label: 'Registration Date',
      width: 150,
      minWidth: 150,
    },
    {
      dataKey: 'item_name',
      label: 'Item Name',
      width: 160,
      minWidth: 160,
    },
    {
      dataKey: 'consultant_doctor',
      label: 'Consultant Doctor',
      width: 220,
      minWidth: 220,
    },
    {
      dataKey: 'opd_bill_no',
      label: 'OPD Bill. No.',
      width: 130,
      minWidth: 130,
    },
    {
      dataKey: 'opd_bill_date_w_user',
      label: 'Bill Date / User',
      width: 200,
      minWidth: 200,
    },
    {
      dataKey: 'booking_number',
      label: 'Booking No.',
      width: 110,
      minWidth: 110,
    },
    {
      dataKey: 'token_number',
      label: 'Token No.',
      width: 110,
      minWidth: 110,
    },
    {
      dataKey: 'booking_date_user',
      label: 'Booking Date / User',
      width: 235,
      minWidth: 235,
    },
    {
      dataKey: 'appointment_date',
      label: 'Appointment Date / Slot',
      width: 220,
      minWidth: 220,
    },
    {
      dataKey: 'checkIn_date_w_user',
      label: 'Check-In Date / User',
      width: 235,
      minWidth: 235,
    },
    {
      dataKey: 'vital_date_w_User',
      label: 'Vital Date / User',
      width: 235,
      minWidth: 235,
    },
    {
      dataKey: 'history_date_w_user',
      label: 'History Date / User',
      width: 235,
      minWidth: 235,
    },
    {
      dataKey: 'consultation_date_w_ser',
      label: 'Consultation Date / User',
      width: 235,
      minWidth: 235,
    },
    {
      dataKey: 'advice_number',
      label: 'Advice No.',
      width: 130,
      minWidth: 130,
    },
    {
      dataKey: 'advice_by_date_w_advice_by',
      label: 'Advice Date / User',
      width: 235,
      minWidth: 235,
    },
    {
      dataKey: 'first_print_date_w_user',
      label: 'First Print Date / User',
      width: 235,
      minWidth: 235,
    },
    {
      dataKey: 'bill_status',
      label: 'Bill Status',
      width: 90,
      minWidth: 90,
      isCenter: true,
      isHeaderCenter: true,
    },
  ];
  const isPatientSelected = (patientId ?? 0) > 0;

  return tablecolumns.map((column) => {
    const base: ColDef = {
      colId: column.dataKey,
      headerName: column.label,
      headerClass: column.isHeaderCenter ? 'opd-consult-header-center' : undefined,
      cellStyle: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: column.isCenter === true ? 'center' : 'flex-start',
        textAlign: column.isCenter === true ? 'center' : 'left',
        lineHeight: '12px',
        verticalAlign: 'middle',

      },
      wrapText: column.dataKey === 'item_name',
      autoHeight: column.dataKey === "item_name",
      width: column.dataKey === "bill_status" ? 80 : column.dataKey === "token_number" ? 90
        : column.dataKey === "booking_number" || column.dataKey === "opd_bill_no" ? 100
          : undefined,
      hide:
        isPatientSelected &&
        ['uhid_No', 'patient_name', 'registration_date'].includes(
          column.dataKey ?? ''
        ),
    };

    if (column.dataKey === 'sl_no') {
      return {
        ...base,
        field: 'sl_no',
        width: 55,
        valueGetter: (params) => {
          if (!params?.data) {
            return '';
          }

          return (params?.node?.rowIndex ?? 0) + 1;
        },

        cellRendererSelector: (params) => {
          if (!params?.data) {
            return {
              component: OpdConsultLoadingRowRenderer,
              params: {},
            };
          }

          return undefined;
        },

        colSpan: (params) => {
          if (!params?.data) {
            return OPD_CONSULT_LOADING_ROW_COLSPAN;
          }

          return 1;
        },

        cellStyle: (params) => {
          if (!params?.data) {
            return {
              ...base.cellStyle,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'flex-start',
              textAlign: 'left',
              paddingLeft: '8px',
            };
          }

          return base.cellStyle;
        },
      };
    }

    return {
      ...base,
      field: column.dataKey,
      valueGetter: (params) => getValueByPath(params?.data, column.dataKey) ?? '',
      tooltipValueGetter: (params) => getValueByPath(params?.data, column.dataKey) ?? '',
    };
  }) as ColDef[];
};

const Fds_patient_flow_status_activity_opd_consult_sgm = ({ filterPayload, onLoadingChange }: IProps) => {
  const gridRef = React.useRef<AgGridReact<IGetOPDConsultPatientStatusActivityEP>>(null);
  const containerRef = React.useRef<HTMLDivElement>(null);

  const { updateAgGridContainerHeight } = useAgGridAutoHeight<IGetOPDConsultPatientStatusActivityEP>({
    containerRef,
    gridRef,
    minHeight: 100,
    maxHeight: 310,
  });

  const columnDefs = React.useMemo(
    () => buildColumnDefs(filterPayload?.patient_id ?? 0),
    [filterPayload?.patient_id]
  );


  const queryClient = useQueryClient();
  const gridReadyRef = React.useRef(false);
  const infiniteBufferRef = React.useRef<{ rows: IGetOPDConsultPatientStatusActivityEP[]; totalCount?: number }>({ rows: [], totalCount: undefined });   // ADD
  const prevFilterKeyRef = React.useRef<string | null>(null);
  const gridBodyViewportRef = React.useRef<HTMLDivElement | null>(null);


  const {
    data: countDetails,
    isLoading: isCountDetailsLoading
  } = useQuery<ICount>({
    queryKey: ['fds_patient_flow_status_activity_opd_consult', 'GetOPDConsultPatientStatusActivityEP', filterPayload],
    enabled: Boolean(filterPayload?.refreshKey),
    refetchOnWindowFocus: false,
    queryFn: async () => {
      const res = await GetOPDConsultPatientStatusActivityEP({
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
    return getTotalCount > OPD_CONSULT_INFINITE_SCROLL_THRESHOLD;
  }, [getTotalCount]);

  console.log('isInfiniteScrollMode-', filterPayload?.refreshKey, '---', isInfiniteScrollMode);

  const {
    data: dataList,
    isLoading: dataSearching,
    isFetching: isDataFetching,
  } = useQuery({
    queryKey: ['fds_patient_flow_status_activity_opd_consult', 'GetOPDConsultPatientStatusActivityEP', filterPayload, isInfiniteScrollMode],
    enabled: Boolean(filterPayload?.refreshKey) && !isInfiniteScrollMode,
    refetchOnWindowFocus: false,
    queryFn: async () => {
      const res = await GetOPDConsultPatientStatusActivityEP({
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

  console.log('countDetails--', countDetails);


  React.useEffect(() => {
    onLoadingChange?.(dataSearching || isDataFetching);
  }, [dataSearching, isDataFetching]);

  const getRowId = React.useCallback((params: GetRowIdParams) => {
    return `${params?.data?.opd_bill_no}_${params?.data?.booking_number}_${params?.data?.item_id}`;
  }, []);

  const autoSizeColumns = React.useCallback(() => {
    const api = gridRef.current?.api;
    if (!api) return;

    requestAnimationFrame(() => {
       api.autoSizeColumns(['appointment_date'], false);

      api.autoSizeAllColumns({
        skipHeader: false,
      });

      updateAgGridContainerHeight();
    });
  }, [updateAgGridContainerHeight]);


  React.useEffect(() => {
    if (!dataList?.length) return;

    autoSizeColumns();
  }, [dataList, autoSizeColumns]);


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
          'fds_patient_flow_status_activity_opd_consult_infinite',
          filterPayload,
          pageNumber,
          chunkSize,
        ],
        queryFn: () =>
          GetOPDConsultPatientStatusActivityEP({
            patient_id: filterPayload?.patient_id ?? 0,
            item_ids: filterPayload?.item_ids ?? "",
            from_date: toSqlDate(filterPayload?.from_date) ?? undefined,
            to_date: toSqlDate(filterPayload?.to_date) ?? undefined,
            search_key: filterPayload?.search_key,
            status: true,
            org_id: 5,
            installation_id: 1,
            json_filter: JSON.stringify(jsonFilter),
          } as any),
      });

      const rows = (res?.data ?? []) as IGetOPDConsultPatientStatusActivityEP[];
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
            const chunkSize = isInitialFetch ? OPD_CONSULT_INITIAL_LOAD_COUNT : OPD_CONSULT_INFINITE_SCROLL_INCREMENTAL;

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

  const onGridReady = React.useCallback((params: GridReadyEvent<IGetOPDConsultPatientStatusActivityEP>) => {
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

  console.log('getTotalCount-', getTotalCount);


  if ((getTotalCount < 1) || (!isInfiniteScrollMode && dataList?.length < 1 && !dataSearching)) {
    return null;
  }

  return (
    <LayoutSet2 title={"OPD Consultation"} expanded={true}>
      <Box
        className="ag-theme-balham"
        ref={containerRef}
        sx={{
          width: "100%",
          height: '100px',
          transition: 'height 0.3s ease-in-out',
          overflow: 'auto',
          borderRadius: "sm",
        }}
      >
        {isInfiniteScrollMode ? (
          <AgGridProvider modules={modules}>
            <AgGridReact<IGetOPDConsultPatientStatusActivityEP>
              key="opd-consult-infinite-grid"
              ref={gridRef}
              rowModelType="infinite"
              cacheBlockSize={OPD_CONSULT_INFINITE_SCROLL_INCREMENTAL}
              infiniteInitialRowCount={
                getTotalCount > 500 ? OPD_CONSULT_INITIAL_LOAD_COUNT : getTotalCount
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
          <AgGridReact<IGetOPDConsultPatientStatusActivityEP>
            ref={gridRef}
            rowData={dataList ?? []}
            loading={dataSearching || isDataFetching || isCountDetailsLoading}
            columnDefs={columnDefs}
            getRowId={getRowId}
            suppressCellFocus
            rowSelection="single"
            suppressRowClickSelection={false}
            gridOptions={{ theme: agGridThemeAT }}
            rowBuffer={5}
            debounceVerticalScrollbar={true}
            tooltipShowDelay={500}
            tooltipShowMode='whenTruncated'
            onModelUpdated={updateAgGridContainerHeight}
          />
        )}
      </Box>
    </LayoutSet2>
  )
}

export default React.memo(Fds_patient_flow_status_activity_opd_consult_sgm);
Fds_patient_flow_status_activity_opd_consult_sgm.displayName = 'Fds_patient_flow_status_activity_opd_consult_sgm';