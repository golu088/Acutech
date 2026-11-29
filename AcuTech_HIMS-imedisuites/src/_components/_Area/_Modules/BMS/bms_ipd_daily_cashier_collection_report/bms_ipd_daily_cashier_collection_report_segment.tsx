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
    reportDate?: string;
    onlyShowIpdTotal?: boolean;

    GetOpdCashierCollection?: {
        action?: string;
        data?: Array<{
            total_cash?: number | null;
            credit_card_total?: number | null;
            UPI_total?: number | null;
            debit_card_total?: number | null;
            Cheque_total?: number | null;
            return_amount?: number | null;
            total?: number | null;
        }>;
    };

    OpdCashierRowGridData?: {
        action?: string;
        data?: Array<{
            receipt_date?: string;
            cashier_name?: string;
            cash?: number | null;
            credit_card?: number | null;
            UPI?: number | null;
            debit_card?: number | null;
            cheque?: number | null;
            total?: number | null;
            return_amount?: number | null;
            created_by?: number;
        }>;
    };


    GetIpdCashierCollection?: {
        action?: string;
        data?: Array<{
            Cash_Total?: number | null;
            credit_card_total?: number | null;
            UPI_Total?: number | null;
            debit_card_total?: number | null;
            cheque_total?: number | null;
            total?: number | null;
            total_return_amount?: number | null;
        }>;
    };


    GetSponsorCashierCollection?: {
        action?: string;
        data?: Array<{
            total_cash?: number | null;
            credit_card_total?: number | null;
            UPI_total?: number | null;
            debit_card_total?: number | null;
            Cheque_total?: number | null;
            return_amount?: number | null;
            total?: number | null;
        }>;
    };
}



const NUM_COLS = ["amount", "cash", "credit_card", "debit_card", "upi", "cheque", "return_amt"] as const;
type NumCol = typeof NUM_COLS[number];
type RowType = "data" | "subtotal" | "grand";



const n = (v: number | null | undefined) => Number(v ?? 0);

const fmtAmt = (value: number) => { numberToMoney(value, true, 0, 0) || 0 }


const zeroTotals = (): Record<NumCol, number> =>
    Object.fromEntries(NUM_COLS.map((c) => [c, 0])) as Record<NumCol, number>;

function normaliseOpdRows(
    raw: NonNullable<IProps["OpdCashierRowGridData"]>["data"]
): any[] {
    if (!raw?.length) return [];
    return raw
        .filter((r) => r.total != null)
        .map((r) => ({
            receipt_date: r.receipt_date ?? "",
            cashier_name: r.cashier_name ?? "",
            amount: n(r.total),
            cash: n(r.cash),
            credit_card: n(r.credit_card),
            debit_card: n(r.debit_card),
            upi: n(r.UPI),
            cheque: n(r.cheque),
            return_amt: n(r.return_amount),
        }));
}

function extractOpdTotals(
    raw: NonNullable<IProps["GetOpdCashierCollection"]>["data"]
): Record<NumCol, number> | null {
    const r = raw?.[0];
    if (!r || r.total == null) return null;
    return {
        amount: n(r.total),
        cash: n(r.total_cash),
        credit_card: n(r.credit_card_total),
        debit_card: n(r.debit_card_total),
        upi: n(r.UPI_total),
        cheque: n(r.Cheque_total),
        return_amt: n(r.return_amount),
    };
}
function extractIpdTotals(
    raw: NonNullable<IProps["GetIpdCashierCollection"]>["data"]
): Record<NumCol, number> | null {
    const r = raw?.[0];
    if (!r || r.total == null) return null;
    return {
        amount: n(r.total),
        cash: n(r.Cash_Total),
        credit_card: n(r.credit_card_total),
        debit_card: n(r.debit_card_total),
        upi: n(r.UPI_Total),
        cheque: n(r.cheque_total),
        return_amt: n(r.total_return_amount),
    };
}

function extractSponsorTotals(
    raw: NonNullable<IProps["GetSponsorCashierCollection"]>["data"]
): Record<NumCol, number> | null {
    const r = raw?.[0];
    if (!r || r.total == null) return null;
    return {
        amount: n(r.total),
        cash: n(r.total_cash),
        credit_card: n(r.credit_card_total),
        debit_card: n(r.debit_card_total),
        upi: n(r.UPI_total),
        cheque: n(r.Cheque_total),
        return_amt: n(r.return_amount),
    };
}

// function buildOpdSection(
//     normRows: any[],
//     opdTotals: Record<NumCol, number> | null,
//     serialStart: number
// ): { rows: any[]; nextSerial: number } {
//     const rows: any[] = [];
//     let serial = serialStart;

//     normRows.forEach((r) => {
//         rows.push({ ...r, _serial: serial++, _rowType: "data" as RowType, _sectionKey: "opd" });
//     });


//     const totals = opdTotals ?? zeroTotals();
//     if (!opdTotals) {
//         NUM_COLS.forEach((col) => {
//             (totals as any)[col] = normRows.reduce((sum, r) => sum + n(r[col]), 0);
//         });
//     }

//     rows.push({
//         _rowType: "subtotal" as RowType,
//         _serial: null,
//         _sectionKey: "opd",
//         cashier_name: "OPD Total :",
//         receipt_date: null,
//         ...totals,
//     });

//     return { rows, nextSerial: serial };
// }


function buildOpdSection(
    normRows: any[],
    serialStart: number
): { rows: any[]; nextSerial: number } {
    const rows: any[] = [];
    let serial = serialStart;

    normRows.forEach((r) => {
        rows.push({ ...r, _serial: serial++, _rowType: "data" as RowType, _sectionKey: "opd" });
    });

    return { rows, nextSerial: serial };
}

function computeOpdTotals(
    normRows: any[],
    opdTotals: Record<NumCol, number> | null
): Record<NumCol, number> {
    if (opdTotals) return opdTotals;
    const totals = zeroTotals();
    NUM_COLS.forEach((col) => {
        (totals as any)[col] = normRows.reduce((sum, r) => sum + n(r[col]), 0);
    });
    return totals;
}
const Bms_ipd_daily_cashier_collection_report_segment = ({
    ref,
    ...props
}: IProps & { ref?: React.RefObject<unknown> }) => {
    const gridRef = React.useRef<AgGridReact>(null);
    const formMethods = useForm({ mode: "onBlur" });
    console.log("onlyShowIpdTotal", props.onlyShowIpdTotal)
    const opdRows = React.useMemo(() => normaliseOpdRows(props.OpdCashierRowGridData?.data), [props.OpdCashierRowGridData]);
    const opdTotals = React.useMemo(() => extractOpdTotals(props.GetOpdCashierCollection?.data), [props.GetOpdCashierCollection]);
    const ipdTotals = React.useMemo(() => extractIpdTotals(props.GetIpdCashierCollection?.data), [props.GetIpdCashierCollection]);
    const sponTotals = React.useMemo(() => extractSponsorTotals(props.GetSponsorCashierCollection?.data), [props.GetSponsorCashierCollection]);


    // const rowData = React.useMemo(() => {
    //     const flat: any[] = [];
    //     let serial = 1;

    //     const { rows: opdSectionRows, nextSerial } = buildOpdSection(opdRows, opdTotals, serial);
    //     serial = nextSerial;
    //     flat.push(...opdSectionRows);

    //     flat.push({
    //         _rowType: "subtotal" as RowType,
    //         _serial: null,
    //         _sectionKey: "ipd",
    //         cashier_name: "IPD Total :",
    //         receipt_date: null,
    //         ...(ipdTotals ?? zeroTotals()),
    //     });

    //     flat.push({
    //         _rowType: "subtotal" as RowType,
    //         _serial: null,
    //         _sectionKey: "sponsor",
    //         cashier_name: "Corporate / Sponsor Total :",
    //         receipt_date: null,
    //         ...(sponTotals ?? zeroTotals()),
    //     });

    //     const opdT = opdTotals ?? zeroTotals();
    //     const ipdT = ipdTotals ?? zeroTotals();
    //     const sponT = sponTotals ?? zeroTotals();

    //     const grand: any = {
    //         _rowType: "grand" as RowType,
    //         _serial: null,
    //         _sectionKey: "grand",
    //         cashier_name: "Total :",
    //         receipt_date: null,
    //     };
    //     NUM_COLS.forEach((col) => {
    //         grand[col] = n(opdT[col]) + n(ipdT[col]) + n(sponT[col]);
    //     });


    //     flat.push(grand);

    //     return flat;
    // }, [opdRows, opdTotals, ipdTotals, sponTotals]);

    const rowData = React.useMemo(() => {
        const flat: any[] = [];
        const { rows: opdDataRows } = buildOpdSection(opdRows, 1);
        flat.push(...opdDataRows);
        flat.push({
            _rowType: "subtotal" as RowType,
            _serial: null,
            _sectionKey: "ipd",
            cashier_name: "IPD Total :",
            receipt_date: null,
            ...(ipdTotals ?? zeroTotals()),
        });


        if (!props.onlyShowIpdTotal) {
            const opdT = computeOpdTotals(opdRows, opdTotals);

            flat.push({
                _rowType: "subtotal" as RowType,
                _serial: null,
                _sectionKey: "opd",
                cashier_name: "OPD Total :",
                receipt_date: null,
                ...opdT,
            });

            const sponT = sponTotals ?? zeroTotals();
            flat.push({
                _rowType: "subtotal" as RowType,
                _serial: null,
                _sectionKey: "sponsor",
                cashier_name: "Corporate / Sponsor Total :",
                receipt_date: null,
                ...sponT,
            });

            const ipdT = ipdTotals ?? zeroTotals();
            const grand: any = {
                _rowType: "grand" as RowType,
                _serial: null,
                _sectionKey: "grand",
                cashier_name: "Total :",
                receipt_date: null,
            };
            NUM_COLS.forEach((col) => {
                grand[col] = n(opdT[col]) + n(ipdT[col]) + n(sponT[col]);
            });

            flat.push(grand);
        }

        return flat;
    }, [opdRows, opdTotals, ipdTotals, sponTotals, props.onlyShowIpdTotal]);
    const columnDefs = React.useMemo<any[]>(() => {
        const numColConfig = {
            sortable: true,
            filter: "agNumberColumnFilter",

            type: "numericColumn",
            cellClass: "amount-right",
            cellStyle: { textAlign: "right" },
            valueFormatter: (p: any) => fmtAmt(p.value ?? 0),
        };

        return [
            {
                headerName: "SI #",
                headerTooltip: "Serial Number",
                minWidth: 50,
                maxWidth: 55,
                flex: 1,
                sortable: false,
                filter: false,
                valueGetter: (params: any) =>
                    params.data?._rowType === "data" ? (params.data?._serial ?? "") : "",
                // valueGetter: (params: any) =>
                //     params.data?._rowType === "data" ? (params.node?.rowIndex ?? 0) + 1 : "",
                filterValueGetter: (params: any) =>
                    params.data?._rowType === "data" ? params.value : null,
            },
            // valueGetter: "node.rowIndex + 1",


            {
                headerName: "Receipt Date",
                headerTooltip: "Receipt Date",
                field: "receipt_date",
                minWidth: 100,
                maxWidth: 140,
                flex: 1,
                sortable: true,
                filter: true,
                valueFormatter: (p: any) => p.value ?? "",
                filterValueGetter: (params: any) =>
                    params.data?._rowType === "data" ? params.data[params.colDef.field as string] : null,
            },
            {
                headerName: "Cashier Name",
                headerTooltip: "Cashier Name",
                field: "cashier_name",
                minWidth: 290,
                maxWidth: 350,
                flex: 1,
                sortable: true,
                filter: true,
                filterValueGetter: (params: any) =>
                    params.data?._rowType === "data" ? params.data[params.colDef.field as string] : null,

            },
            {
                headerName: "Amount(₹)",
                headerTooltip: "Amount(₹)",
                field: "amount",
                minWidth: 90,
                maxWidth: 100,
                flex: 1,
                ...numColConfig,
            },
            {
                headerName: "Cash(₹)",
                headerTooltip: "Cash(₹)",
                field: "cash",
                minWidth: 90,
                maxWidth: 100,
                flex: 1,
                ...numColConfig,
            },
            {
                headerName: "Credit Card(₹)",
                headerTooltip: "Credit Card(₹)",
                field: "credit_card",
                minWidth: 90,
                maxWidth: 100,
                flex: 1,
                ...numColConfig,
            },
            {
                headerName: "Debit Card(₹)",
                headerTooltip: "Debit Card(₹)",
                field: "debit_card",
                minWidth: 90,
                maxWidth: 100,
                flex: 1,
                ...numColConfig,
            },
            {
                headerName: "UPI(₹)",
                headerTooltip: "UPI(₹)",
                field: "upi",
                minWidth: 90,
                maxWidth: 100,
                flex: 1,
                ...numColConfig,
            },
            {
                headerName: "Cheque(₹)",
                headerTooltip: "Cheque(₹)",
                field: "cheque",
                minWidth: 90,
                maxWidth: 100,
                flex: 1,
                ...numColConfig,
            },
            {
                headerName: "Return Amt(₹)",
                headerTooltip: "Return Amount(₹)",
                field: "return_amt",
                minWidth: 90,
                maxWidth: 100,
                flex: 1,
                ...numColConfig,
            },
        ];
    }, []);

    const defaultColDef = React.useMemo(() => ({
        resizable: true,
        sortable: true,
        filter: false,
    }), []);

    const getRowStyle = React.useCallback((params: RowClassParams<any, any>): RowStyle | undefined => {
        if (params.data?._rowType === "subtotal" || params.data?._rowType === "grand") {
            return { fontWeight: 600 };
        }
        return undefined;
    }, []);

    const getRowId = React.useCallback((params: any) => {
        const d = params.data;
        if (d._rowType === "grand") return "grand-total";
        if (d._rowType === "subtotal") return `subtotal-${d._sectionKey}`;
        return `data-opd-${d.cashier_name ?? ""}-${d._serial}`;
    }, []);

    const reportTitle = props.reportDate
        ? `IPD Daily Cashier Collection`
        : "IPD Daily Cashier Collection";

    return (
        <React.Fragment>
            <FormProvider {...formMethods}>
                <LayoutSet1 title={reportTitle} containerSx={{ p: 0, m: 0 }}>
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
                                columnMenu="legacy"
                                getRowStyle={getRowStyle}
                                getRowId={getRowId}
                                tooltipShowDelay={200}
                                tooltipHideDelay={2000}
                                // postSortRows={(params) => {
                                //     const rows = params.nodes;
                                //     const grandIdx = rows.findIndex(r => r.data?._rowType === "grand");
                                //     if (grandIdx > -1) {
                                //         const [grand] = rows.splice(grandIdx, 1);
                                //         rows.push(grand);
                                //     }
                                // }}
                                postSortRows={(params) => {
                                    const rows = params.nodes;
                                    const grandIdx = rows.findIndex(r => r.data?._rowType === "grand");
                                    if (grandIdx > -1) {
                                        const [grand] = rows.splice(grandIdx, 1);
                                        rows.push(grand);
                                    }
                                }}
                            />
                        </Box>
                    </Grid>
                </LayoutSet1>
            </FormProvider>
        </React.Fragment>
    );
};

export default React.memo(Bms_ipd_daily_cashier_collection_report_segment);
Bms_ipd_daily_cashier_collection_report_segment.displayName =
    "Bms_ipd_daily_cashier_collection_report_segment";

