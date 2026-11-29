"use client";
import * as React from "react";

import ReceiptIcon from "@mui/icons-material/Receipt";
import { IBillSattlementTabDetails } from "./Ibms_finalize_bill_sec";
import LayoutSet2 from "../../../../_Layouts/LayoutSet2";
import { Box, Grid, Typography } from "@mui/joy";
import { AgGridReact } from "ag-grid-react";
import { agGridThemeAT } from "@acutech_appearance/agGridThemes";
import { ColDef, GridReadyEvent, ICellRendererParams } from "ag-grid-community";
import { CSSSubTiltle1, CSSTiltle1 } from "@acutech_appearance/customStyle";
import { GlobalDateTimeFormat, isParseDateFormatter } from "@acutech_utils/appConstants";
import { GetFinilizeBillSettlementItemListEP } from "@acutech_WEP_FORMS/BMS/bms_billing_linesWEB/bms_billing_linesWEB";
import { useQuery } from "@tanstack/react-query";

interface IProps {
    BillingHeaderId?: number;
}

const Bms_aggrid_billSettlement_return = ({ ...props }: IProps) => {
    const gridRef = React.useRef<AgGridReact>(null);

    const {
        data: ReturnBilllist,
        isLoading: isListLoading,
        isFetching: isListFetching,
        isError: isListError,
        isRefetching: isListRefetching,
        refetch: ReturnBillRefetch,

    } = useQuery({
        queryKey: ["SponsorListKey", props?.BillingHeaderId],
        enabled: Number(props?.BillingHeaderId) > 0,
        queryFn: async () => {
            return await GetFinilizeBillSettlementItemListEP(
                props?.BillingHeaderId,
                "",
                "",
                "RETURN",
                "",
                "",
                true,
                5,
                1
            );
        },
    });

    const defaultColDef: ColDef = React.useMemo(
        () => ({
            resizable: true,
            editable: false,
            suppressMovable: true,
        }),
        []
    );

    const onFiniteGridReady = React.useCallback((params: GridReadyEvent) => {
        params.api.sizeColumnsToFit();
    }, []);

    const columnDefs: ColDef[] = React.useMemo(
        () => [
            {
                headerName: "Sl #",
                headerTooltip: "Serial Number",
                field: "serial_no",
                colId: "slNoCol",
                valueGetter: "node.rowIndex + 1",
                minWidth: 35,
                maxWidth: 40,
                flex: 0,
                sortable: false,
                filter: false,
                editable: false,
                cellStyle: { textAlign: "center" },
            },
            {
                headerName: "Billing Date",
                headerTooltip: "Billing Date",
                field: "Billing_date",
                colId: "Billing_date",
                minWidth: 120,
                maxWidth: 160,
                flex: 1,
                sortable: true,
                filter: false,
                editable: false,
                cellStyle: { textAlign: "left" },
                tooltipValueGetter: (params: any) => params.value,
                valueFormatter: (params: any) =>
                    params.value
                        ? isParseDateFormatter(params.value as Date, GlobalDateTimeFormat())
                        : "",
            },
            {
                headerName: "Department",
                headerTooltip: "Department",
                field: "department_name",
                minWidth: 130,
                maxWidth: 180,
                flex: 1,
                sortable: true,
                filter: false,
                editable: false,
                cellStyle: { textAlign: "left" },
                tooltipValueGetter: (params: any) => params.value,
            },
            {
                headerName: "Temp Bill #",
                headerTooltip: "Temporary Bill Number",
                field: "temp_bill_no",
                minWidth: 100,
                maxWidth: 140,
                flex: 1,
                sortable: true,
                filter: false,
                editable: false,
                cellStyle: { textAlign: "left" },
                tooltipValueGetter: (params: any) => params.value,
            },
            {
                headerName: "Item Name",
                headerTooltip: "Item Name",
                field: "item_name",
                minWidth: 180,
                maxWidth: 250,
                flex: 1,
                sortable: true,
                filter: false,
                editable: false,
                cellStyle: { textAlign: "left" },
                tooltipValueGetter: (params: any) => params.value,
            },
            {
                headerName: "Prescribed By (Consultant)",
                headerTooltip: "Prescribed By (Consultant)",
                field: "doctor_name",
                minWidth: 110,
                maxWidth: 150,
                flex: 1,
                sortable: true,
                filter: false,
                editable: false,
                cellStyle: { textAlign: "left" },
                tooltipValueGetter: (params: any) => params.value,
            },
            {
                headerName: "Quantity",
                headerTooltip: "Quantity",
                field: "quantity",
                minWidth: 20,
                maxWidth: 40,
                flex: 0,
                sortable: true,
                filter: false,
                editable: false,
                cellStyle: { textAlign: "right" },
                valueFormatter: (params: any) => {
                    if (params.value == null) return "";
                    return Number(params.value).toFixed(2);
                },
            },
            {
                headerName: "Price(₹)",
                headerTooltip: "Unit Price",
                field: "unit_price",
                minWidth: 80,
                maxWidth: 120,
                flex: 1,
                editable: false,
                sortable: false,
                filter: false,
                cellStyle: { textAlign: "right" },
                valueFormatter: (params: any) => {
                    if (params.value == null) return "";
                    return Number(params.value).toFixed(2);
                },
            },
            {
                headerName: "Line Amount(₹)",
                headerTooltip: "Line Amount",
                field: "line_amount",
                minWidth: 90,
                maxWidth: 120,
                flex: 1,
                editable: false,
                sortable: false,
                filter: false,
                cellStyle: { textAlign: "right" },
                valueFormatter: (params: any) => {
                    if (params.value == null) return "";
                    return Number(params.value).toFixed(2);
                },
            },
            {
                headerName: "Discount %",
                headerTooltip: "Discount Percentage",
                field: "discount_percent",
                minWidth: 70,
                maxWidth: 90,
                flex: 1,
                editable: false,
                sortable: false,
                filter: false,
                cellStyle: { textAlign: "right" },
                valueFormatter: (params: any) => {
                    if (params.value == null) return "";
                    return `${Number(params.value).toFixed(2)}%`;
                },
            },
            {
                headerName: "Discount(₹)",
                headerTooltip: "Discount Amount",
                field: "total_discount_amount",
                minWidth: 90,
                maxWidth: 150,
                flex: 1,
                editable: false,
                sortable: false,
                filter: false,
                cellStyle: { textAlign: "right" },
                valueFormatter: (params: any) => {
                    if (params.value == null) return "";
                    return Number(params.value).toFixed(2);
                },
            },
            {
                headerName: "Taxable Amount(₹)",
                headerTooltip: "Taxable Amount",
                field: "taxable_amount",
                minWidth: 100,
                maxWidth: 140,
                flex: 1,
                editable: false,
                sortable: false,
                filter: false,
                cellStyle: { textAlign: "right" },
                valueGetter: (params: any) => {
                    const lineAmt = Number(params.data?.line_amount ?? 0);
                    const discount = Number(params.data?.total_discount_amount ?? 0);
                    return Number((lineAmt - discount).toFixed(2));
                },
                valueFormatter: (params: any) => {
                    const value = Number(params.value ?? 0);
                    return isNaN(value) ? "0.00" : value.toFixed(2);
                },
            },
            // {
            //     headerName: "Tax Code",
            //     headerTooltip: "Tax Code",
            //     field: "ar_tax_code_id",
            //     minWidth: 80,
            //     maxWidth: 120,
            //     flex: 1,
            //     editable: false,
            //     sortable: false,
            //     filter: false,
            //     cellStyle: { textAlign: "right" },
            //     valueFormatter: (params: any) => {
            //         const value = params.value;
            //         return typeof value === "object" ? value?.ar_tax_code_code ?? "" : value ?? "";
            //     },
            // },
            {
                headerName: "Tax Amount(₹)",
                headerTooltip: "Tax Amount",
                field: "total_tax",
                minWidth: 90,
                maxWidth: 130,
                flex: 1,
                editable: false,
                sortable: false,
                filter: false,
                cellStyle: { textAlign: "right" },
                valueFormatter: (params: any) => {
                    const value = Number(params.value ?? 0);
                    return isNaN(value) ? "0.00" : value.toFixed(2);
                },
            },
            {
                headerName: "Final Amount(₹)",
                headerTooltip: "Final Line Amount",
                field: "final_line_amount",
                minWidth: 70,
                maxWidth: 90,
                flex: 1,
                editable: false,
                pinned: "right",
                sortable: false,
                filter: false,
                cellStyle: { textAlign: "right" },
                valueFormatter: (params: any) => {
                    const value = Number(params.value);
                    return isNaN(value) ? "0.00" : value.toFixed(2);
                },
            },
        ],
        []
    );

    return (
        <LayoutSet2 widgetIcon={<ReceiptIcon sx={{ color: "#007475" }} />} title={"Return item details"}>
            <Grid xs={12}>
                <Box className="ag-theme-balham" sx={{ height: "calc(100vh - 150px )" }}>
                    <AgGridReact
                        getRowId={(p) => `${p.data.billing_line_id}`}
                        ref={gridRef}
                        rowData={ReturnBilllist?.data ?? []}
                        columnDefs={columnDefs}
                        defaultColDef={defaultColDef}
                        loading={isListLoading || isListFetching}
                        gridOptions={{ theme: agGridThemeAT }}
                        onGridReady={onFiniteGridReady}
                        suppressClickEdit={true}
                        rowBuffer={5}
                        debounceVerticalScrollbar={true}
                        tooltipShowDelay={500}
                        tooltipShowMode="whenTruncated"
                        onSortChanged={(e) => e.api.refreshCells({ columns: ["slNoCol"], force: true })}
                    />
                </Box>
            </Grid>
        </LayoutSet2>
    );
};

export default React.memo(Bms_aggrid_billSettlement_return);
Bms_aggrid_billSettlement_return.displayName = "Bms_aggrid_billSettlement_return";