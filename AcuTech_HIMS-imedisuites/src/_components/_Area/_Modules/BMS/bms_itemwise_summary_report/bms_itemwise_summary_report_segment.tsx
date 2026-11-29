"use client";
import * as React from "react";
import { FormProvider, useForm } from "react-hook-form";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import { Box, Grid, Stack, Typography } from "@mui/joy";
import { AgGridReact } from "ag-grid-react";
import { agGridThemeAT } from "@acutech_appearance/agGridThemes";
import { RowClassParams, RowStyle } from "ag-grid-community";
import { CSSTiltle1 } from "@acutech_appearance/customStyle";

interface IItemRow {
    item_name: string;
    qty: number;
    total_line_amount: number;
    cash_amt: number;
    upi_amt: number;
    credit_card_amt: number;
    debit_card_amt: number;
    cheque_amt: number;
    dd_amt: number;
    net_banking_amt: number;
    total_received_amount: number;
}

interface IDepartment {
    department_name: string;
    items: IItemRow[];
    department_total: {
        total_line_amount: number;
        total_received_amount: number;
    };
}

interface IApiResponse {
    action?: string;
    data?: IDepartment[];
}

interface IProps {
    DepartmentItemWiseRevenueReport?: IApiResponse;
    loading?: boolean;
    SessionUser?: any;
}

const NUM_COLS = [
    "qty",
    "total_line_amount",
    "total_received_amount",
    "cash_amt",
    "upi_amt",
    "credit_card_amt",
    "debit_card_amt",
    "cheque_amt",
    "dd_amt",
    "net_banking_amt",
    "discount_amount",
    "bill_amount"
] as const;

type NumCol = (typeof NUM_COLS)[number];

const fmtAmt = (value: number) =>
    Number(value ?? 0).toLocaleString("en-IN", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    });

function buildFlatRows(departments: IDepartment[]) {
    const flat: any[] = [];
    let serial = 1;

    departments.forEach((dept) => {
        dept.items.forEach((item) => {
            flat.push({
                ...item,
                department_name: dept.department_name,
                item_name: item.item_name,
                _serial: serial++,
                _rowType: "data",
            });
        });

        const subtotal: any = {
            _rowType: "subtotal",
            _serial: null,
            department_name: dept.department_name,
            item_name: `${dept.department_name}  —  Total`,
        };
        NUM_COLS.forEach((col) => {
            subtotal[col] = dept.items.reduce(
                (sum, item) => sum + (item[col as keyof IItemRow] as number ?? 0),
                0
            );
        });
        flat.push(subtotal);
    });

    return flat;
}

function buildGrandTotal(departments: IDepartment[]) {
    const allItems = departments.flatMap((d) => d.items);
    const grand: any = {
        _rowType: "grand",
        _serial: null,
        department_name: "GRAND TOTAL",
        item_name: "Grand Total",
    };
    NUM_COLS.forEach((col) => {
        grand[col] = allItems.reduce(
            (sum, item) => sum + (item[col as keyof IItemRow] as number ?? 0),
            0
        );
    });
    return grand;
}

const Bms_itemwise_summary_report_segment = ({
    ref,
    ...props
}: IProps & { ref?: React.RefObject<unknown> }) => {
    const gridRef = React.useRef<AgGridReact>(null);
    const formMethods = useForm({ mode: "onBlur" });

    const rawData: IDepartment[] = props?.DepartmentItemWiseRevenueReport?.data ?? [];

    const rowData = React.useMemo(
        () => [
            ...buildFlatRows(rawData),
            ...(rawData.length ? [buildGrandTotal(rawData)] : []),
        ],
        [props?.DepartmentItemWiseRevenueReport]
    );

    const columnDefs = React.useMemo<any[]>(
        () => [
            {
                headerName: "Sl.#",
                headerTooltip: "Serial Number",
                field: "_serial",
                colId: 'slNoCol',
                minWidth: 25,
                maxWidth: 30,
                sortable: false,
                filter: false,
                flex: 1,
                valueGetter: (params: any) =>
                    params.data?._rowType === "data" ? params.data._serial : "",
            },
            {
                headerName: "Dept Name",
                headerTooltip: "Department Name",
                field: "department_name",
                minWidth: 110,
                maxWidth: 150,
                pinned: "left" as const,
                editable: false,
                spanRows: true,
                enableCellSpan: true,
                cellStyle: { fontWeight: "600" },
                filter: "agTextColumnFilter",
                suppressHeaderMenuButton: false,
                flex: 1,
            },
            {
                headerName: "Item Name",
                headerTooltip: "Item Name",
                field: "item_name",
                flex: 1,
                minWidth: 180,
                maxWidth: 240,
            },
            {
                headerName: "Qty",
                headerTooltip: "Quantity",
                field: "qty",
                minWidth: 35,
                maxWidth: 45,
                type: "numericColumn",
                cellClass: "amount-right",
                cellStyle: { textAlign: "right" },
                flex: 1,
            },
            {
                headerName: "Billed(₹)",
                headerTooltip: "Billed Amount (₹)",
                field: "bill_amount",
                minWidth: 90,
                maxWidth: 100,
                type: "numericColumn",
                cellClass: "amount-right",
                valueFormatter: (p: any) => fmtAmt(p.value),
                cellStyle: { textAlign: "right" },
                flex: 1,
            },
            {
                headerName: "Disc(₹)",
                headerTooltip: "Discount Amount (₹)",
                field: "discount_amount",
                minWidth: 70,
                maxWidth: 100,
                type: "numericColumn",
                cellClass: "amount-right",
                valueFormatter: (p: any) => fmtAmt(p.value),
                cellStyle: { textAlign: "right" },
                flex: 1,
            },
            {
                headerName: "Total(₹)",
                headerTooltip: "Total Line Amount (₹)",
                field: "total_line_amount",
                minWidth: 90,
                maxWidth: 100,
                type: "numericColumn",
                cellClass: "amount-right",
                valueFormatter: (p: any) => fmtAmt(p.value),
                cellStyle: { textAlign: "right" },
                flex: 1,
            },

            {
                headerName: "Received(₹)",
                headerTooltip: "Total Received Amount (₹)",
                field: "total_received_amount",
                minWidth: 70,
                maxWidth: 100,
                type: "numericColumn",
                cellClass: "amount-right",
                valueFormatter: (p: any) => fmtAmt(p.value),
                cellStyle: { textAlign: "right" },
                flex: 1,
            },
            {
                headerName: "Cash(₹)",
                headerTooltip: "Cash Amount (₹)",
                field: "cash_amt",
                minWidth: 50,
                maxWidth: 90,
                type: "numericColumn",
                cellClass: "amount-right",
                valueFormatter: (p: any) => fmtAmt(p.value),
                cellStyle: { textAlign: "right" },
                flex: 1,
            },
            {
                headerName: "UPI(₹)",
                headerTooltip: "UPI Amount (₹)",
                field: "upi_amt",
                minWidth: 50,
                maxWidth: 90,
                type: "numericColumn",
                cellClass: "amount-right",
                valueFormatter: (p: any) => fmtAmt(p.value),
                cellStyle: { textAlign: "right" },
                flex: 1,
            },
            {
                headerName: "Credit(₹)",
                headerTooltip: "Credit Card Amount (₹)",
                field: "credit_card_amt",
                minWidth: 50,
                maxWidth: 90,
                type: "numericColumn",
                cellClass: "amount-right",
                valueFormatter: (p: any) => fmtAmt(p.value),
                cellStyle: { textAlign: "right" },
                flex: 1,
            },
            {
                headerName: "Debit(₹)",
                headerTooltip: "Debit Card Amount (₹)",
                field: "debit_card_amt",
                minWidth: 50,
                maxWidth: 90,
                type: "numericColumn",
                cellClass: "amount-right",
                valueFormatter: (p: any) => fmtAmt(p.value),
                cellStyle: { textAlign: "right" },
                flex: 1,
            },
            {
                headerName: "Cheque(₹)",
                headerTooltip: "Cheque Amount (₹)",
                field: "cheque_amt",
                minWidth: 50,
                maxWidth: 90,
                type: "numericColumn",
                cellClass: "amount-right",
                valueFormatter: (p: any) => fmtAmt(p.value),
                cellStyle: { textAlign: "right" },
                flex: 1,
            },
            {
                headerName: "DD(₹)",
                headerTooltip: "Demand Draft Amount (₹)",
                field: "dd_amt",
                minWidth: 50,
                maxWidth: 80,
                type: "numericColumn",
                cellClass: "amount-right",
                valueFormatter: (p: any) => fmtAmt(p.value),
                cellStyle: { textAlign: "right" },
                flex: 1,
            },
            {
                headerName: "Net Bank(₹)",
                headerTooltip: "Net Banking Amount (₹)",
                field: "net_banking_amt",
                minWidth: 50,
                maxWidth: 100,
                type: "numericColumn",
                cellClass: "amount-right",
                valueFormatter: (p: any) => fmtAmt(p.value),
                cellStyle: { textAlign: "right" },
                flex: 1,
            },
        ],
        []
    );

    const defaultColDef = React.useMemo(
        () => ({ resizable: true, sortable: true, filter: true }),
        []
    );

    const getRowStyle = React.useCallback(
        (params: RowClassParams<any, any>): RowStyle | undefined => {
            if (
                params.data?._rowType === "subtotal" ||
                params.data?._rowType === "grand"
            ) {
                return { fontWeight: 600, };
            }
            return undefined;
        },
        []
    );

    const getRowId = React.useCallback((params: any) => {
        const d = params.data;
        if (d._rowType === "grand") return "grand-total";
        if (d._rowType === "subtotal")
            return `subtotal-${d.department_name}`;
        return `data-${d.department_name}-${d.item_name}-${d._serial}`;
    }, []);
    React.useEffect(() => {
        const api = gridRef.current?.api;
        if (!api) return;
        api.refreshHeader();
        api.refreshCells({ columns: ['slNoCol'], force: true });
    }, [gridRef]);
    const columnTotals = React.useMemo(() => {
        const allItems = rawData.flatMap((dept) => dept.items ?? []);
        const totals: Record<NumCol, number> = {} as Record<NumCol, number>;

        NUM_COLS.forEach((col) => {
            totals[col] = allItems.reduce(
                (sum, item: any) => sum + Number(item?.[col] ?? 0),
                0
            );
        });

        return totals;
    }, [rawData]);
    const TOOLBAR_LABELS: Partial<Record<NumCol, string>> = {
        qty: "Qty",
        bill_amount: "Billed",
        discount_amount: "Disc.",
        total_line_amount: "Total",
        total_received_amount: "Received",
        cash_amt: "Cash",
        upi_amt: "UPI",
        credit_card_amt: "Credit",
        debit_card_amt: "Debit",
        cheque_amt: "Cheque",
        dd_amt: "DD",
        net_banking_amt: "Net Bank",
    };
    return (
        <React.Fragment>
            <FormProvider {...formMethods}>
                <LayoutSet1
                    title={"Item Wise Collection Summary"}
                    containerSx={{ p: 0, m: 0 }}
                    toolbar={
                        <Stack
                            direction="row"
                            spacing={0.6}
                            alignItems="center"
                            flexWrap="wrap"
                        >
                            {NUM_COLS
                                .filter((col) =>
                                    ![
                                        "qty",
                                        "cash_amt",
                                        "upi_amt",
                                        "credit_card_amt",
                                        "debit_card_amt",
                                        "cheque_amt",
                                        "dd_amt",
                                        "net_banking_amt",
                                    ].includes(col)
                                    // col !== "qty"
                                )
                                .map((col, idx) => (
                                    <React.Fragment key={col}>
                                        {idx > 0 && (
                                            <Typography sx={{ ...CSSTiltle1 }}>|</Typography>
                                        )}

                                        <Stack
                                            direction="row"
                                            spacing={0.2}
                                            alignItems="center"
                                        >
                                            <Typography sx={{ ...CSSTiltle1 }}>
                                                {TOOLBAR_LABELS[col]} :
                                            </Typography>

                                            <Typography sx={{ ...CSSTiltle1 }}>
                                                ₹ {fmtAmt(columnTotals[col])}
                                            </Typography>
                                        </Stack>
                                    </React.Fragment>
                                ))}
                        </Stack>
                    }
                >
                    <Grid xs={12} sm={12} md={12}>
                        <Box
                            className="ag-theme-balham"
                            sx={{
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
                            }}
                        >
                            <AgGridReact
                                ref={gridRef}
                                rowData={rowData}
                                columnDefs={columnDefs}
                                gridOptions={{ theme: agGridThemeAT }}
                                defaultColDef={defaultColDef}
                                enableCellSpan={true}
                                columnMenu="legacy"
                                getRowStyle={getRowStyle}
                                getRowId={getRowId}
                                tooltipShowDelay={200}
                                tooltipHideDelay={2000}
                                onSortChanged={(e) => e.api.refreshCells({ columns: ['slNoCol'], force: true })}
                                onFilterChanged={(e) => e.api.refreshCells({ columns: ['slNoCol'], force: true })}
                            />
                        </Box>
                    </Grid>
                </LayoutSet1>
            </FormProvider>
        </React.Fragment>
    );
};

export default React.memo(Bms_itemwise_summary_report_segment);
Bms_itemwise_summary_report_segment.displayName = "Bms_itemwise_summary_report_segment";