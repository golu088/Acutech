"use client";
import * as React from "react";
import { FormProvider, useForm } from "react-hook-form";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import { Box, Grid } from "@mui/joy";
import { AgGridReact } from "ag-grid-react";
import { agGridThemeAT } from "@acutech_appearance/agGridThemes";
import { RowClassParams, RowStyle } from "ag-grid-community";
import { numberToMoney } from "@acutech_utils/appConstants";

interface IProps {
    loading?: boolean;
    SessionUser?: any;
    GetCollectionSummaryDepartmentWise?: any
}
export const enumAGFieldTypes = Object.freeze({
    NUMBER: "NUMBER",
    TEXT: "TEXT",
    FLOAT: "FLOAT",
});

const NUM_COLS = ["quantity", "Total_amt", "dues_amt", "discount", "payable_amt"] as const;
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
        rows?.forEach((r: any) => flat.push({ ...r, _serial: serial++, _rowType: "data", _style: { fontWeight: "600" }, }));
        const subtotal: any = {
            _rowType: "subtotal",
            _serial: null,
            department_group_name: grp,
            department_name: "Department Head Total : -",
            _style: { fontWeight: 600 },
        };
        NUM_COLS?.forEach((col) => {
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

const Bms_ipd_collection_summary_department_wise_seg = (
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
        // defaultValues: initValues,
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

    const columnDefs = React.useMemo<any[]>(
        () => [
            {
                headerName: "Sl.#",
                headerTooltip: "Serial Number",
                minWidth: 35,
                maxWidth: 45,
                flex: 1,
                sortable: false,
                filter: false,
                field: "_serial",
                colId: 'slNoCol',
                valueGetter: (params: any) =>
                    params.data?._rowType === "data" ? params.data._serial : "",
            },
            {
                headerName: "Dept Head",
                field: "department_group_name",
                minWidth: 210,
                maxWidth: 240,
                pinned: "left" as const,
                flex: 1,

                editable: false,
                spanRows: true,
                cellStyle: { fontWeight: "600" },
                filter: "agTextColumnFilter",
                sortable: true,
                suppressHeaderMenuButton: false,
            },
            {
                headerName: "Department Name",
                headerTooltip: "Department Name",
                field: "department_name",
                minWidth: 220,
                maxWidth: 310,
                filter: "agTextColumnFilter",
                sortable: true,
                flex: 1,
            },
            {
                headerName: "Qty",
                headerTooltip: "Quantity",
                field: "quantity",
                minWidth: 55,
                maxWidth: 90,
                flex: 1,
                type: "numericColumn",
                sortable: true,
                filter: "agNumberColumnFilter",
                cellStyle: { textAlign: "right" },
                cellClass: "amount-right",
            },
            {
                headerName: "Total Amount (₹)",
                headerTooltip: "Total Amount (₹)",
                field: "total_amount",
                minWidth: 130,
                maxWidth: 145,
                flex: 1,
                type: "numericColumn",
                sortable: true,
                filter: "agNumberColumnFilter",
                cellClass: "amount-right",
                valueFormatter: (p: any) => fmtAmt(p.value ?? 0),
                cellStyle: { textAlign: "right" },
            },
            {
                headerName: "Discount (₹)",
                headerTooltip: "Discount Amount (₹)",
                field: "total_discount",
                minWidth: 130,
                maxWidth: 145,
                flex: 1,
                type: "numericColumn",
                sortable: true,
                filter: "agNumberColumnFilter",
                cellClass: "amount-right",
                valueFormatter: (p: any) => fmtAmt(p.value ?? 0),
                cellStyle: { textAlign: "right" },
            },
            {
                headerName: "Tax Amount (₹)",
                headerTooltip: "Tax Amount (₹)",
                field: "tax_amount",
                minWidth: 150,
                maxWidth: 175,
                flex: 1,
                type: "numericColumn",
                sortable: true,
                filter: "agNumberColumnFilter",
                cellClass: "amount-right",
                valueFormatter: (p: any) => fmtAmt(p.value ?? 0),
                cellStyle: { textAlign: "right" },
            },
            {
                headerName: "Payable Amount (₹)",
                headerTooltip: "Payable Amount (₹)",
                field: "payable_amount",
                minWidth: 150,
                maxWidth: 175,
                flex: 1,
                type: "numericColumn",
                sortable: true,
                filter: "agNumberColumnFilter",
                cellClass: "amount-right",
                valueFormatter: (p: any) => fmtAmt(p.value ?? 0),
                cellStyle: { textAlign: "right" },
            },
            // {
            //     headerName: "Amount Dues (₹)",
            //     headerTooltip: "Amount Dues (₹)",
            //     field: "dues_amt",
            //     minWidth: 150,
            //     maxWidth: 175,
            //     flex: 1,
            //     type: "numericColumn",
            //     sortable: true,
            //     filter: "agNumberColumnFilter",
            //     cellClass: "amount-right",
            //     valueFormatter: (p: any) => fmtAmt(p.value ?? 0),
            //     cellStyle: { textAlign: "right" },
            // },
        ],
        []
    );

    const defaultColDef = React.useMemo(
        () => ({
            resizable: true,
            sortable: true,
            filter: false,
        }),
        []
    );


    React.useEffect(() => {
        const api = gridRef.current?.api;
        if (!api) return;
        api.refreshHeader();
        api.refreshCells({ columns: ['slNoCol'], force: true });
    }, [gridRef]);

    const getRowStyle = React.useCallback((params: RowClassParams<any, any>): RowStyle | undefined => {
        if (params.data?._rowType === "subtotal" || params.data?._rowType === "grand") {
            return { fontWeight: 600 };
        }
        return undefined;
    }, []);

    return (
        <React.Fragment>
            <FormProvider {...formMethods}>
                <LayoutSet1 title={"IPD Department Summary Report"} containerSx={{ p: 0, m: 0 }}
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
                                // suppressRowTransform={true}
                                // loading={props?.loading}
                                getRowStyle={getRowStyle}
                                tooltipShowDelay={200}
                                tooltipHideDelay={2000}
                                onSortChanged={(e) => e.api.refreshCells({ columns: ['slNoCol'], force: true })}
                                onFilterChanged={(e) => e.api.refreshCells({ columns: ['slNoCol'], force: true })}
                                getRowId={(params) => {
                                    if (params.data._rowType === "grand") return "grand-total";
                                    if (params.data._rowType === "subtotal") return `subtotal-${params.data.department_group_name}`;
                                    return `data-${params.data.billing_line_id ?? params.data.department_id}-${params.data._serial}`;
                                }}
                            />
                        </Box></Grid>


                </LayoutSet1>

            </FormProvider>
        </React.Fragment>
    )
}
export default React.memo(Bms_ipd_collection_summary_department_wise_seg)
Bms_ipd_collection_summary_department_wise_seg.displayName = 'Bms_ipd_collection_summary_department_wise_seg';
