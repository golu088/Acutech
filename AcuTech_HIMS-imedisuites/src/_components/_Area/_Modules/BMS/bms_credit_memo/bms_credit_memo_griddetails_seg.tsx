"use client";
import * as React from "react";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import { Box, Grid, Stack, Tooltip, Typography } from "@mui/joy";
import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import { AgGridReact } from "ag-grid-react";
import { agGridThemeAT } from "@acutech_appearance/agGridThemes";
import { ColDef, ICellRendererParams } from "ag-grid-community";
import InputRF from "@acutech_lib/InputRF";
import {
    GlobalDateTimeFormat,
    isParseDateFormatter,
} from "@acutech_utils/appConstants";
import { FormProvider, useForm } from "react-hook-form";


interface IProps {
    ItemDetailData?: any[];
    loading?: boolean;
}


const baseCellStyle = (isCenter?: boolean) => ({
    display: "flex",
    alignItems: "center",
    justifyContent: isCenter ? "center" : "flex-start",
    textAlign: isCenter ? "center" : "left",
    lineHeight: "12px",
    verticalAlign: "middle",
});

const Bms_credit_memo_griddetails_seg = ({ ItemDetailData, loading }: IProps) => {

    const gridRef = React.useRef<AgGridReact>(null);

    const [columnDefs, setColumnDefs] = React.useState<ColDef[]>([
        {
            headerName: `Sl No.`,
            headerTooltip: "Serial Number",
            minWidth: 35,
            maxWidth: 70,
            flex: 1,
            colId: 'slNoCol',
            sortable: false,
            filter: false,
            // checkboxSelection: true,
            valueGetter: "node.rowIndex + 1",
            cellStyle: { textAlign: "center" },
        },
        {
            headerName: "Department",
            field: "service_dept",
            minWidth: 100,
            maxWidth: 130,
            flex: 1,
            wrapText: true,
            autoHeight: false,
            filter: true,
            cellStyle: baseCellStyle(),
        },
        {
            headerName: "Items",
            field: "items",
            minWidth: 180,
            maxWidth: 260,
            flex: 1.5,
            wrapText: true,
            autoHeight: true,
            cellStyle: baseCellStyle(),
        },
        {
            headerName: "Uom Code",
            field: "uom_code",
            minWidth: 80,
            maxWidth: 110,
            flex: 0.8,
            wrapText: true,
            autoHeight: false,
            cellStyle: baseCellStyle(),
        },
        {
            headerName: "Qty",
            field: "quantity",
            minWidth: 60,
            maxWidth: 80,
            flex: 0.6,
            wrapText: true,
            autoHeight: false,
            cellStyle: { ...baseCellStyle(), justifyContent: "flex-end", textAlign: "right" },
            valueFormatter: (params: any) => {
                if (params.value == null) return "";
                return Number(params.value).toFixed(2);
            },
        },
        {
            headerName: "Price",
            field: "price",
            minWidth: 80,
            maxWidth: 110,
            flex: 0.8,
            wrapText: true,
            autoHeight: false,
            cellStyle: { ...baseCellStyle(), justifyContent: "flex-end", textAlign: "right" },
            valueFormatter: (params: any) => {
                if (params.value == null) return "";
                return Number(params.value).toFixed(2);
            },
        },
        {
            headerName: "Line Amt.",
            field: "total_before_discount",
            minWidth: 90,
            maxWidth: 120,
            flex: 0.8,
            wrapText: true,
            autoHeight: false,
            cellStyle: { ...baseCellStyle(), justifyContent: "flex-end", textAlign: "right" },
            valueFormatter: (params: any) => {
                if (params.value == null) return "";
                return Number(params.value).toFixed(2);
            },
        },
        {
            headerName: "Discount",
            field: "discount_percent",
            minWidth: 80,
            maxWidth: 100,
            flex: 0.7,
            wrapText: true,
            autoHeight: false,
            cellStyle: { ...baseCellStyle(), justifyContent: "flex-end", textAlign: "right" },
            valueFormatter: (params: any) => {
                if (params.value == null) return "";
                return Number(params.value).toFixed(2);
            },
        },
        {
            headerName: "Disc. Amt",
            field: "discount_amt",
            minWidth: 80,
            maxWidth: 110,
            flex: 0.8,
            wrapText: true,
            autoHeight: false,
            cellStyle: { ...baseCellStyle(), justifyContent: "flex-end", textAlign: "right" },
            valueFormatter: (params: any) => {
                if (params.value == null) return "";
                return Number(params.value).toFixed(2);
            },
        },
        {
            headerName: "Tot. Aft. Disc",
            field: "total_after_discount",
            minWidth: 100,
            maxWidth: 130,
            flex: 0.9,
            wrapText: true,
            autoHeight: false,
            cellStyle: { ...baseCellStyle(), justifyContent: "flex-end", textAlign: "right" },
            valueFormatter: (params: any) => {
                if (params.value == null) return "";
                return Number(params.value).toFixed(2);
            },
        },
        {
            headerName: "Doc",
            field: "doc_bed",
            minWidth: 100,
            maxWidth: 150,
            flex: 1,
            wrapText: true,
            autoHeight: false,
            cellStyle: baseCellStyle(),
        },
    ]);


    return (
        <LayoutSet1 title={"Memo Lines"} containerSx={{ p: 0, m: 0 }}>

            <Grid xs={12} sm={12} md={12} >
                <Box className="ag-theme-balham" sx={{ height: "calc(100vh - 320px )" }}  >
                    <AgGridReact
                        ref={gridRef}
                        rowData={ItemDetailData ?? []}
                        columnDefs={columnDefs}
                        gridOptions={{ theme: agGridThemeAT }}
                        getRowId={(params) => params.data.billing_line_id}
                        loading={loading}
                        suppressCellFocus
                        onSortChanged={(e) => e.api.refreshCells({ columns: ['slNoCol'], force: true })}
                        rowBuffer={5}
                        debounceVerticalScrollbar={true}
                        tooltipShowDelay={500}
                        tooltipShowMode='whenTruncated'
                    />
                </Box>
            </Grid>

        </LayoutSet1>
    );
};
export default React.memo(Bms_credit_memo_griddetails_seg);
Bms_credit_memo_griddetails_seg.displayName = "Bms_credit_memo_griddetails_seg";