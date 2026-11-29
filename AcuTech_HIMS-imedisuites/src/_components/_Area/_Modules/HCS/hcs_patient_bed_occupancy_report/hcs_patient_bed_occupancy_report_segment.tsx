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
    PatientBedOccupancyReport?: any[];
    SessionUser?: any;
}

const Hcs_patient_bed_occupancy_report_segment = (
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
            sortable: false,
            filter: false,
            cellStyle: { textAlign: "center" },
        },
        {
            headerName: "IPD #",
            headerTooltip: "IPD Number",
            field: "billing_number",
            minWidth: 120,
            maxWidth: 140,
            flex: 1,
            sortable: true,
            cellStyle: { textAlign: "left" },
        },
        // {
        //     headerName: "Patient Name",
        //     headerTooltip: "Patient Name",
        //     field: "patient_name",
        //     minWidth: 160,
        //     maxWidth: 200,
        //     flex: 1,
        //     sortable: true,
        //     cellStyle: { textAlign: "left" },
        // },
        {
            headerName: `Patient Name`,
            headerTooltip: "Patient Name",
            minWidth: 150,
            maxWidth: 200,
            flex: 1,
            // field: "patient_name",
            cellRenderer: (params: ICellRendererParams) => {
                if (!params?.data) return null;


                return (
                    <PatientChipAT
                        patient_id={params.data.Patient_id ?? null}
                        patient={params.data.patient_visitor_details ?? null}
                    />
                );

            },
            cellStyle: {},
        },
        {
            headerName: "Adm. Date",
            headerTooltip: "Admission Date",
            field: "in_time",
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
            headerName: "Discharge Date",
            headerTooltip: "Discharge Date",
            field: "discharge_date",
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
            headerName: "Bed Category",
            headerTooltip: "Bed Category",
            field: "facility_name",
            minWidth: 110,
            maxWidth: 150,
            flex: 1,
            sortable: true,
            cellStyle: { textAlign: "left" },
        },
        {
            headerName: "Bed #",
            headerTooltip: "Bed Number",
            field: "bed_number",
            minWidth: 80,
            maxWidth: 100,
            flex: 1,
            sortable: true,
            cellStyle: { textAlign: "left" },
        },
        {
            headerName: "From Date",
            headerTooltip: "From Date",
            field: "occupancy_time_from",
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
            headerName: "To Date",
            headerTooltip: "To Date",
            field: "occupancy_time_to",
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
            headerName: "No. Of Days",
            headerTooltip: "Number Of Days",
            field: "staying_days",
            minWidth: 40,
            maxWidth: 60,
            flex: 1,
            sortable: true,
            cellStyle: { textAlign: "right" },
        },
    ], [props?.PatientBedOccupancyReport]);

    return (
        <React.Fragment>

            <LayoutSet1 title={"Patient Bed Occupancy Report"} containerSx={{ p: 0, m: 0 }}>

                <Grid xs={12} sm={12} md={12} >
                    <Box className="ag-theme-balham" sx={{ height: "calc(100vh - 150px )" }}  >
                        <AgGridReact
                            ref={gridRef}
                            rowData={props?.PatientBedOccupancyReport ?? []}
                            columnDefs={columnDefs}
                            gridOptions={{ theme: agGridThemeAT, }}
                            loading={props?.loading}
                            tooltipShowDelay={200}
                            tooltipHideDelay={2000}
                            getRowId={(params) => `${params.data.patient_encounter_id}_${params.data.patient_bed_id}`}
                        />
                    </Box>
                </Grid>


            </LayoutSet1>


        </React.Fragment>
    )
}
export default React.memo(Hcs_patient_bed_occupancy_report_segment)
Hcs_patient_bed_occupancy_report_segment.displayName = 'Hcs_patient_bed_occupancy_report_segment'

