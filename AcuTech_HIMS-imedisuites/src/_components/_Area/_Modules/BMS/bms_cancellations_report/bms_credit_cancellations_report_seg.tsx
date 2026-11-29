"use client";
import * as React from "react";
import { useForm } from "react-hook-form";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import { Box, Grid } from "@mui/joy";
import { AgGridReact } from "ag-grid-react";
import { agGridThemeAT } from "@acutech_appearance/agGridThemes";
import { GlobalDateTimeFormat, isParseDateFormatter } from "@acutech_utils/appConstants";
import PatientChipAT from "@acutech_lib/PatientChipAT";
import { ICellRendererParams } from "ag-grid-community";

interface IProps {
    loading?: boolean;
    data?: any[];
    SessionUser?: any;
    rowCount?: number;
}

const Bms_credit_cancellations_report_seg = (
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

    const columnDefs = React.useMemo<any>(() => [
        {
            headerName: "Sl #",
            headerTooltip: "Serial Number",
            field: "sl_no",
            valueGetter: (params: any) => params.node.rowIndex + 1,
            minWidth: 30,
            maxWidth: 40,
            flex: 0,
            editable: false,
            sortable: false,
            colId: 'slNoCol',
            cellStyle: { textAlign: "center" },
        },
        {
            headerName: "Credit Memo Date",
            headerTooltip: "Credit Memo Date",
            field: "credit_memo_date",
            minWidth: 130,
            maxWidth: 160,
            flex: 1,
            sortable: true,
            cellStyle: { textAlign: "left" },
            valueFormatter: (params: any) =>
                params.value
                    ? isParseDateFormatter(params.value as Date, GlobalDateTimeFormat())
                    : "",
        },
        {
            headerName: "Credit Memo No.",
            headerTooltip: "Credit Memo Number",
            field: "credit_memo_number",
            minWidth: 130,
            maxWidth: 160,
            flex: 1,
            sortable: true,
            cellStyle: { textAlign: "left" },
            comparator: (valueA: any, valueB: any, nodeA: any, nodeB: any) => {
                const dateA = new Date(nodeA.data?.credit_memo_date).getTime();
                const dateB = new Date(nodeB.data?.credit_memo_date).getTime();
                if (dateA !== dateB) return dateA - dateB;
                return Number(nodeA.data?.credit_memo_date) - Number(nodeB.data?.credit_memo_date);
            },
        },
        {
            headerName: "Patient Details",
            headerTooltip: "Patient Details",
            minWidth: 150,
            maxWidth: 200,
            flex: 1,
            cellRenderer: (params: ICellRendererParams) => {
                if (!params?.data) return null;

                return (
                    <PatientChipAT
                        patient_id={params.data.patient_id ?? null}
                        patient={params.data.patient_visitor_details ?? null}
                    />
                );
            },
            cellStyle: {},
        },
        {
            headerName: "Reference Bill No.",
            headerTooltip: "Reference Billing Number",
            field: "reference_billing_number",
            minWidth: 130,
            maxWidth: 170,
            flex: 1,
            sortable: true,
            comparator: (valueA: any, valueB: any, nodeA: any, nodeB: any) => {
                const dateA = new Date(nodeA.data?.credit_memo_date).getTime();
                const dateB = new Date(nodeB.data?.credit_memo_date).getTime();
                if (dateA !== dateB) return dateA - dateB;
                return Number(nodeA.data?.billing_header_id) - Number(nodeB.data?.billing_header_id);
            },
            cellStyle: { textAlign: "left" },
        },
        {
            headerName: "Reference Bill Date",
            headerTooltip: "Reference Billing Date",
            field: "reference_billing_date",
            minWidth: 130,
            maxWidth: 160,
            flex: 1,
            sortable: true,
            cellStyle: { textAlign: "left" },
            valueFormatter: (params: any) =>
                params.value
                    ? isParseDateFormatter(params.value as Date, GlobalDateTimeFormat())
                    : "",
        },
        {
            headerName: "Item Name",
            headerTooltip: "Item Name",
            field: "item_name",
            minWidth: 150,
            maxWidth: 220,
            flex: 1,
            sortable: true,
            cellStyle: { textAlign: "left" },
        },
        {
            headerName: "Qty",
            headerTooltip: "Quantity",
            field: "quantity",
            minWidth: 60,
            maxWidth: 80,
            flex: 1,
            sortable: true,
            cellStyle: { textAlign: "right" },
        },
        {
            headerName: "Amount (₹)",
            headerTooltip: "Amount (₹)",
            field: "total_line_amount",
            minWidth: 130,
            maxWidth: 160,
            flex: 1,
            sortable: true,
            cellStyle: { textAlign: "right" },
        },
        {
            headerName: "Return Amount (₹)",
            headerTooltip: "Return Amount(₹)",
            field: "return_amt",
            minWidth: 120,
            maxWidth: 150,
            flex: 1,
            sortable: true,
            cellStyle: { textAlign: "right" },
        },
        {
            headerName: "Credit Memo By",
            headerTooltip: "Credit Memo By",
            field: "credit_memo_by",
            minWidth: 120,
            maxWidth: 160,
            flex: 1,
            sortable: true,
            cellStyle: { textAlign: "left" },
        },
    ], [props?.data]);
    React.useEffect(() => {
        const api = gridRef.current?.api;
        if (!api) return;
        api.refreshHeader();
        api.refreshCells({ columns: ['slNoCol'], force: true });
    }, [gridRef]);
    return (
        <React.Fragment>

            <LayoutSet1 title={"CreditMemo Cancellation List"} containerSx={{ p: 0, m: 0 }}>

                <Grid xs={12} sm={12} md={12} >
                    <Box className="ag-theme-balham"
                        sx={{
                            width: "100%",
                            height: Number(props?.rowCount) > 0 ? "40vh" : "130px",
                            maxHeight: "40vh",
                            minHeight: "130px",
                        }}
                    // sx={{ height: "calc(100vh - 350px )" }} 
                    >
                        <AgGridReact
                            ref={gridRef}
                            rowData={props?.data ?? []}
                            columnDefs={columnDefs}
                            gridOptions={{ theme: agGridThemeAT, }}
                            loading={props?.loading}
                            tooltipShowDelay={200}
                            tooltipHideDelay={2000}
                            getRowId={(params) => `${params.data.billing_header_id}_${params.data.credit_memo_number}`}
                            onSortChanged={(e) => e.api.refreshCells({ columns: ['slNoCol'], force: true })}
                        />
                    </Box>
                </Grid>


            </LayoutSet1>


        </React.Fragment>
    )
}
export default React.memo(Bms_credit_cancellations_report_seg)
Bms_credit_cancellations_report_seg.displayName = 'Bms_credit_cancellations_report_seg'

