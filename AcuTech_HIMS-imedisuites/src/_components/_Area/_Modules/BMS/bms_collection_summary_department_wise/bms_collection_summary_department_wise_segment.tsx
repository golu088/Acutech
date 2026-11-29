"use client";
import * as React from "react";
import { FormProvider, useForm } from "react-hook-form";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import { Box, Grid, Tooltip } from "@mui/joy";
import { AgGridReact } from "ag-grid-react";
import { agGridThemeAT } from "@acutech_appearance/agGridThemes";
import { RowClassParams, RowStyle } from "ag-grid-community";
import { numberToMoney } from "@acutech_utils/appConstants";

interface IProps {
    GetCollectionSummaryDepartmentWise?: any
    loading?: boolean;
    SessionUser?: any;
}
export const enumAGFieldTypes = Object.freeze({
    NUMBER: "NUMBER",
    TEXT: "TEXT",
    FLOAT: "FLOAT",
});

const NUM_COLS = ["qty", "receive_amt", "Cash", "Credit_card", "Debit_card", "UPI", "Cheque", "memo", "line_return", "pv_amount"] as const;

const fmtAmt = (value: number) => { numberToMoney(value, true, 0, 0) || 0 }

function buildFlatRows(data: any) {
    const groupMap: Record<string, any> = {};
    data?.forEach((r: any) => {
        if (!groupMap[r.department_group_name]) groupMap[r.department_group_name] = [];
        groupMap[r.department_group_name].push(r);
    });

    const flat: any[] = [];
    let serial = 1;

    Object.keys(groupMap).forEach((grp) => {
        const rows = groupMap[grp];
        rows.forEach((r: any) => flat.push({ ...r, _serial: serial++, _rowType: "data", _style: { fontWeight: "600" }, }));
        const subtotal: any = {
            _rowType: "subtotal",
            _serial: null,
            department_group_name: grp,
            department_name: "Department Head Total : -",
            _style: { fontWeight: 600 },
        };
        NUM_COLS.forEach((col) => {
            subtotal[col] = rows?.reduce((sum: any, r: any) => sum + (r[col] ?? 0), 0);
        });
        flat.push(subtotal);
    });

    return flat;
}

function buildGrandTotal(data: any) {
    const grand: any = {
        _rowType: "grand",
        _serial: null,
        department_group_name: "GRAND TOTAL",
        department_name: "Grand Total",
        _style: { fontWeight: 600 },
    };
    NUM_COLS.forEach((col) => {
        grand[col] = data?.reduce((sum: any, r: any) => sum + (r[col] ?? 0), 0);
    });
    return grand;
}

const Bms_collection_summary_department_wise_segment = (
    {
        ref,
        ...props
    }: IProps & {
        ref?: React.RefObject<unknown>;
    }
) => {
    const gridRef = React.useRef<AgGridReact>(null);
    const formMethods = useForm({
        mode: "onBlur",
    });
    const {
        getValues,
        reset,
        handleSubmit,
        watch,
        setValue,
        control,
        register,
        formState: { isValid: fromIsValid },
    } = formMethods;
    const rowData = React.useMemo(
        () => [
            ...buildFlatRows(props?.GetCollectionSummaryDepartmentWise ?? []),
            buildGrandTotal(props?.GetCollectionSummaryDepartmentWise ?? [])
        ],
        [props?.GetCollectionSummaryDepartmentWise]
    );

    const columnDefs = React.useMemo<any[]>(() => [
        {
            headerName: "Sl.#",
            headerTooltip: "Serial Number",
            minWidth: 25,
            maxWidth: 45,
            sortable: false,
            filter: false,
            flex: 1,
            field: "_serial",
            colId: 'slNoCol',
            valueGetter: (params: any) =>
                params.data?._rowType === "data" ? params.data._serial : "",
        },
        {
            headerName: "Dept Head",
            field: "department_group_name",
            minWidth: 100,
            maxWidth: 135,
            pinned: "left" as const,
            editable: false,
            spanRows: true,
            cellStyle: { fontWeight: "600", },
            filter: "agTextColumnFilter",
            suppressHeaderMenuButton: false,
            flex: 1,
        },
        {
            headerName: "Department Name",
            headerTooltip: "Department Name",
            field: "department_name",
            flex: 1,
            minWidth: 170,
            maxWidth: 200,
        },
        {
            headerName: "Qty",
            headerTooltip: "Quantity",
            field: "qty",
            minWidth: 45,
            maxWidth: 60,
            type: "numericColumn",
            cellStyle: { textAlign: "right" },
            cellClass: "amount-right",
            flex: 1,
        },
        {
            headerName: "Total(₹)",
            headerTooltip: "Total Amount(₹)",
            field: "receive_amt",
            minWidth: 100,
            maxWidth: 120,
            type: "numericColumn",
            cellClass: "amount-right",
            valueFormatter: (p: any) => fmtAmt(p.value ?? 0),
            cellStyle: { textAlign: "right" },
            flex: 1,
        },
        {
            headerName: "Cash(₹)",
            headerTooltip: "Cash Amount(₹)",
            field: "Cash",
            minWidth: 50,
            maxWidth: 80,
            type: "numericColumn",
            cellClass: "amount-right",
            valueFormatter: (p: any) => fmtAmt(p.value ?? 0),
            cellStyle: { textAlign: "right" },
            flex: 1,
        },
        {
            headerName: "Credit(₹)",
            headerTooltip: "Credit Card Amount(₹)",
            field: "Credit_card",
            minWidth: 50,
            maxWidth: 80,
            type: "numericColumn",
            cellClass: "amount-right",
            valueFormatter: (p: any) => fmtAmt(p.value ?? 0),
            cellStyle: { textAlign: "right" },
            flex: 1,
        },
        {
            headerName: "Debit(₹)",
            headerTooltip: "Debit Card Amount(₹)",
            field: "Debit_card",
            minWidth: 50,
            maxWidth: 80,
            type: "numericColumn",
            cellClass: "amount-right",
            valueFormatter: (p: any) => fmtAmt(p.value ?? 0),
            cellStyle: { textAlign: "right" },
            flex: 1,
        },
        {
            headerName: "UPI(₹)",
            headerTooltip: "UPI Amount(₹)",
            field: "UPI",
            minWidth: 50,
            maxWidth: 80,
            type: "numericColumn",
            cellClass: "amount-right",
            valueFormatter: (p: any) => fmtAmt(p.value ?? 0),
            cellStyle: { textAlign: "right" },
            flex: 1,
        },
        {
            headerName: "Cheque(₹)",
            headerTooltip: "Cheque Amount(₹)",
            field: "Cheque",
            minWidth: 50,
            maxWidth: 80,
            cellClass: "amount-right",
            type: "numericColumn",
            valueFormatter: (p: any) => fmtAmt(p.value ?? 0),
            cellStyle: { textAlign: "right" },
            flex: 1,
        },
        {
            headerName: "Memo(₹)",
            headerTooltip: "Memo Amount(₹)",
            field: "memo",
            minWidth: 50,
            maxWidth: 80,
            cellClass: "amount-right",
            type: "numericColumn",
            valueFormatter: (p: any) => fmtAmt(p.value ?? 0),
            cellStyle: { textAlign: "right" },
            flex: 1,
        },
        {
            headerName: "Return(₹)",
            headerTooltip: "Return Amount(₹)",
            field: "line_return",
            minWidth: 50,
            maxWidth: 80,
            cellClass: "amount-right",
            type: "numericColumn",
            valueFormatter: (p: any) => fmtAmt(p.value ?? 0),
            cellStyle: { textAlign: "right" },
            flex: 1,
        },
        {
            headerName: "PV(₹)",
            headerTooltip: "PV Amt (₹)",
            field: "pv_amount",
            minWidth: 50,
            maxWidth: 80,
            type: "numericColumn",
            cellClass: "amount-right",
            valueFormatter: (p: any) => fmtAmt(p.value ?? 0),
            cellStyle: { textAlign: "right" },
            flex: 1,
        },
    ], []);

    const defaultColDef = React.useMemo(() => ({
        resizable: true,
        sortable: true,
        filter: true,
    }), []);





    const getRowStyle = React.useCallback((params: RowClassParams<any, any>): RowStyle | undefined => {
        if (params.data?._rowType === "subtotal" || params.data?._rowType === "grand") {
            return { fontWeight: 600 };
        }
        return undefined;
    }, []);
    React.useEffect(() => {
        const api = gridRef.current?.api;
        if (!api) return;
        api.refreshHeader();
        api.refreshCells({ columns: ['slNoCol'], force: true });
    }, [gridRef]);
    return (
        <React.Fragment>
            <FormProvider {...formMethods}>
                <LayoutSet1 title={"OPD Department Summary Report"} containerSx={{ p: 0, m: 0 }}
                >

                    <Grid xs={12} sm={12} md={12} >
                        <Box className="ag-theme-balham" sx={{
                            height: "calc(100vh - 160px)",
                            "& .ag-cell": {
                                borderRight: "1px solid #c7c7c7 !important",
                                borderBottom: "1px solid #c7c7c7 !important",
                                borderTop: "none !important",
                                borderLeft: "none !important",
                                boxSizing: "border-box",
                                whiteSpace: "normal !important",
                                lineHeight: "1.3",
                                paddingTop: "4px",
                                paddingBottom: "4px",
                                display: "flex",
                                alignItems: "center",
                            },
                            "& .ag-cell.amount-right": {
                                justifyContent: "flex-end !important",
                                textAlign: "right !important",
                            },
                        }}>
                            <AgGridReact
                                ref={gridRef}
                                rowData={rowData}
                                columnDefs={columnDefs}
                                gridOptions={{ theme: agGridThemeAT, }}
                                defaultColDef={defaultColDef}
                                enableCellSpan={true}
                                columnMenu="legacy"
                                getRowStyle={getRowStyle}
                                tooltipShowDelay={200}
                                tooltipHideDelay={2000}
                                onSortChanged={(e) => e.api.refreshCells({ columns: ['slNoCol'], force: true })}
                                onFilterChanged={(e) => e.api.refreshCells({ columns: ['slNoCol'], force: true })}
                                getRowId={(params) => {
                                    if (params.data._rowType === "grand") return "grand-total";
                                    if (params.data._rowType === "subtotal") return `subtotal-${params.data.department_group_name}`;
                                    return `data-${params.data.department_id}-${params.data._serial}`;
                                }}
                            />
                        </Box></Grid>


                </LayoutSet1>

            </FormProvider>
        </React.Fragment>
    )
}
export default React.memo(Bms_collection_summary_department_wise_segment)
Bms_collection_summary_department_wise_segment.displayName = 'Bms_collection_summary_department_wise_segment';
