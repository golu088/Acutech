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
    rowCount?: number
}

const Bms_admission_cancellations_report_seg = (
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
    // console.log("data", props?.data)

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
            headerName: "Adm. #",
            headerTooltip: "Admission Number",
            field: "patient_admission_number",
            minWidth: 120,
            maxWidth: 140,
            flex: 1,
            sortable: true,
            comparator: (valueA: any, valueB: any, nodeA: any, nodeB: any) => {
                const dateA = new Date(nodeA.data?.admission_date).getTime();
                const dateB = new Date(nodeB.data?.admission_date).getTime();
                if (dateA !== dateB) return dateA - dateB;
                return Number(nodeA.data?.patient_encounter_id) - Number(nodeB.data?.patient_encounter_id);
            },
            cellStyle: { textAlign: "left" },
        },
        {
            headerName: "Adm. Date",
            headerTooltip: "Admission Date",
            field: "admission_date",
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
            headerName: "Patient Name",
            headerTooltip: "Patient Name",
            minWidth: 150,
            maxWidth: 200,
            flex: 1,
            sortable: false,
            filter: false,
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
            headerName: "Sponsor (Code)",
            headerTooltip: "Sponsor Name (Code)",
            field: "customer_display",
            minWidth: 130,
            maxWidth: 180,
            flex: 1,
            sortable: true,

            cellStyle: { textAlign: "left" },
            valueFormatter: (params: any) =>
                params.value && params.data?.sponsor_code
                    ? `${params.value} (${params.data.sponsor_code})`
                    : params.value ?? "",
        },
        {
            headerName: "Ref. Bill #",
            headerTooltip: "Reference Billing Number",
            field: "reference_billing_number",
            minWidth: 120,
            maxWidth: 150,
            flex: 1,
            sortable: true,
            comparator: (valueA: any, valueB: any, nodeA: any, nodeB: any) => {
                const dateA = new Date(nodeA.data?.reference_billing_date).getTime();
                const dateB = new Date(nodeB.data?.reference_billing_date).getTime();
                if (dateA !== dateB) return dateA - dateB;
                return Number(nodeA.data?.reference_billing_date) - Number(nodeB.data?.reference_billing_date);
            },
            cellStyle: { textAlign: "left" },
        },
        {
            headerName: "Cancel Date",
            headerTooltip: "Cancellation Date",
            field: "cancel_admission_date",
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
            headerTooltip: "Cancellation Remark",
            field: "cancel_reason",
            minWidth: 180,
            maxWidth: 250,
            flex: 2,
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
            headerName: "Cancelled By",
            headerTooltip: "Cancelled By",
            field: "cancel_admission_by",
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

            <LayoutSet1 title={"Admission Cancellation List"} containerSx={{ p: 0, m: 0 }}>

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
                            getRowId={(params) => `${params.data.patient_encounter_id}_${params.data.patient_admission_number}`}
                            onSortChanged={(e) => e.api.refreshCells({ columns: ['slNoCol'], force: true })}
                        />
                    </Box>
                </Grid>


            </LayoutSet1>


        </React.Fragment>
    )
}
export default React.memo(Bms_admission_cancellations_report_seg)
Bms_admission_cancellations_report_seg.displayName = 'Bms_admission_cancellations_report_seg'

