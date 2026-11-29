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

const Bms_receipt_cancellations_report_seg = (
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
            headerName: "Receipt Date",
            headerTooltip: "Receipt Date",
            field: "receipt_date",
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
            headerName: "Receipt No.",
            headerTooltip: "Receipt Number",
            field: "receipt_number",
            minWidth: 120,
            maxWidth: 150,
            flex: 1,
            sortable: true,
            cellStyle: { textAlign: "left" },
            comparator: (valueA: any, valueB: any, nodeA: any, nodeB: any) => {
                const dateA = new Date(nodeA.data?.receipt_date).getTime();
                const dateB = new Date(nodeB.data?.receipt_date).getTime();
                if (dateA !== dateB) return dateA - dateB;
                return Number(nodeA.data?.receipt_id) - Number(nodeB.data?.receipt_id);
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
            headerName: "Reference / Bill No.",
            headerTooltip: "Reference / Bill Number",
            field: "reference_billing_number",
            minWidth: 130,
            maxWidth: 170,
            flex: 1,
            sortable: true,
            cellStyle: { textAlign: "left" },
            comparator: (valueA: any, valueB: any, nodeA: any, nodeB: any) => {
                const dateA = new Date(nodeA.data?.reference_billing_date).getTime();
                const dateB = new Date(nodeB.data?.reference_billing_date).getTime();
                if (dateA !== dateB) return dateA - dateB;
                return Number(nodeA.data?.reference_billing_date) - Number(nodeB.data?.reference_billing_date);
            },
        },
        {
            headerName: "Bill Date",
            headerTooltip: "Bill Date",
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
            headerName: "Cancel Date",
            headerTooltip: "Cancel Date",
            field: "cancel_date",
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
            headerName: "Cancel Remark",
            headerTooltip: "Cancel Remark",
            field: "cancel_remarks",
            minWidth: 150,
            maxWidth: 220,
            flex: 1,
            sortable: true,
            cellStyle: { textAlign: "left" },
        },
        {
            headerName: "Cancel Reason",
            headerTooltip: "Cancellation Reason",
            field: "cancelation_reason_codes",
            minWidth: 90,
            maxWidth: 150,
            flex: 2,
            sortable: true,

            cellStyle: { textAlign: "left" },
        },
        {
            headerName: "Cancel Approved By",
            headerTooltip: "Cancellation Approved By",
            field: "approved_by",
            minWidth: 90,
            maxWidth: 150,
            flex: 2,
            sortable: true,
            cellStyle: { textAlign: "left" },
        },
        {
            headerName: "Cancel By",
            headerTooltip: "Cancelled By",
            field: "cancel_by",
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

            <LayoutSet1 title={"Receipt Cancellation List"} containerSx={{ p: 0, m: 0 }}>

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
                            getRowId={(params) => `${params.data.receipt_id}_${params.data.receipt_number}`}
                            onSortChanged={(e) => e.api.refreshCells({ columns: ['slNoCol'], force: true })}
                        />
                    </Box>
                </Grid>


            </LayoutSet1>


        </React.Fragment>
    )
}
export default React.memo(Bms_receipt_cancellations_report_seg)
Bms_receipt_cancellations_report_seg.displayName = 'Bms_receipt_cancellations_report_seg'

