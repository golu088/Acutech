"use client";
import * as React from "react";
import { FormProvider, useForm } from "react-hook-form";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import { Box, Button, Grid, Stack, Tooltip, Typography } from "@mui/joy";
import { AgGridReact } from "ag-grid-react";
import { agGridThemeAT } from "@acutech_appearance/agGridThemes";
import { ICellRendererParams, RowStyle } from "ag-grid-community";
import { CSSbuttonStyle1, CSSSubTiltle1, CSSTiltle1 } from "@acutech_appearance/customStyle";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import { GlobalDateTimeFormat, isParseDateFormatter, numberToMoney } from "@acutech_utils/appConstants";
import PatientChipAT from "@acutech_lib/PatientChipAT";

interface IProps {
    loading?: boolean;
    PatientRevenueFacilityWise?: any[];
    SessionUser?: any;
}



const Hcs_patient_revenue_facility_wise_segment = (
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
            colId: 'slNoCol',
            valueGetter: "node.rowIndex + 1",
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
            filter: true,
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
        //     filter: true,
        //     cellStyle: { textAlign: "left" },
        // },
        {
            headerName: `Patient Name`,
            headerTooltip: "Patient Name",
            minWidth: 170,
            maxWidth: 200,
            flex: 1,
            // field: "patient_name",
            cellRenderer: (params: ICellRendererParams) => {
                if (!params?.data) return null;


                return (
                    <PatientChipAT
                        patient_id={params.data.Patient_id ?? null}
                        patient={JSON.parse(params.data.patient_visitor_details) ?? null}
                    />
                );

            },
            cellStyle: {},
        },
        {
            headerName: "Admission Date",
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
            headerName: "Addmission Dept.",
            headerTooltip: "Admission Department",
            field: "department_name",
            minWidth: 150,
            maxWidth: 200,
            flex: 1,
            sortable: true,
            cellStyle: { textAlign: "left" },
        },
        {
            headerName: "Doctor Name",
            headerTooltip: "Doctor Name",
            field: "doctor_name",
            minWidth: 150,
            maxWidth: 200,
            flex: 1,
            sortable: true,
            cellStyle: { textAlign: "left" },
        },
        {
            headerName: "Bed Catg.",
            headerTooltip: "Bed Category",
            field: "facility_name",
            minWidth: 110,
            maxWidth: 150,
            flex: 1,
            sortable: true,
            filter: true,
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
            cellStyle: { textAlign: "center" },
        },
        {
            headerName: "Room(₹)",
            headerTooltip: "Room(₹)",
            field: "Room",
            minWidth: 70,
            maxWidth: 130,
            flex: 1,
            sortable: true,
            filter: true,
            cellStyle: { textAlign: "right" },
            valueFormatter: (params: any) => {
                if (params.value == null) return "";
                return Number(params.value).toFixed(2);
            },
        },
        {
            headerName: "Nursing(₹)",
            headerTooltip: "Nursing (₹)",
            field: "Nursing",
            minWidth: 70,
            maxWidth: 130,
            flex: 1,
            sortable: true,
            filter: true,
            cellStyle: { textAlign: "right" },
            valueFormatter: (params: any) => {
                if (params.value == null) return "";
                return Number(params.value).toFixed(2);
            },
        },
        {
            headerName: "Consultation(₹)",
            headerTooltip: "Consultation (₹)",
            field: "Consultation",
            minWidth: 70,
            maxWidth: 150,
            flex: 1,
            sortable: true,
            filter: true,
            cellStyle: { textAlign: "right" },
            valueFormatter: (params: any) => {
                if (params.value == null) return "";
                return Number(params.value).toFixed(2);
            },
        },
        {
            headerName: "Surgery(₹)",
            headerTooltip: "Surgery (₹)",
            field: "Surgery",
            minWidth: 70,
            maxWidth: 130,
            flex: 1,
            sortable: true,
            filter: true,
            cellStyle: { textAlign: "right" },
            valueFormatter: (params: any) => {
                if (params.value == null) return "";
                return Number(params.value).toFixed(2);
            },
        },
        {
            headerName: "Path.(₹)",
            headerTooltip: "Pathology (₹)",
            field: "Pathology",
            minWidth: 70,
            maxWidth: 130,
            flex: 1,
            sortable: true,
            filter: true,
            cellStyle: { textAlign: "right" },
            valueFormatter: (params: any) => {
                if (params.value == null) return "";
                return Number(params.value).toFixed(2);
            },
        },
        {
            headerName: "Radio.(₹)",
            headerTooltip: "Radiology (₹)",
            field: "Radiology",
            minWidth: 70,
            maxWidth: 130,
            flex: 1,
            sortable: true,
            filter: true,
            cellStyle: { textAlign: "right" },
            valueFormatter: (params: any) => {
                if (params.value == null) return "";
                return Number(params.value).toFixed(2);
            },
        },
        {
            headerName: "Med.(₹)",
            headerTooltip: "Medicine(₹)",
            field: "Medicine",
            minWidth: 70,
            maxWidth: 130,
            flex: 1,
            sortable: true,
            filter: true,
            cellStyle: { textAlign: "right" },
            valueFormatter: (params: any) => {
                if (params.value == null) return "";
                return Number(params.value).toFixed(2);
            },
        },
        {
            headerName: "Services(₹)",
            headerTooltip: "Services(₹)",
            field: "Services",
            minWidth: 70,
            maxWidth: 130,
            flex: 1,
            sortable: true,
            filter: true,
            cellStyle: { textAlign: "right" },
            valueFormatter: (params: any) => {
                if (params.value == null) return "";
                return Number(params.value).toFixed(2);
            },
        },
        {
            headerName: "Total Revenue(₹)",
            headerTooltip: "Total Revenue (Per Care)",
            field: "total_amount",
            minWidth: 70,
            maxWidth: 140,
            flex: 1,
            sortable: true,
            filter: true,
            cellStyle: { textAlign: "right" },
            valueFormatter: (params: any) => {
                if (params.value == null) return "";
                return Number(params.value).toFixed(2);
            },
        },
        {
            headerName: "Average Revenue Per Day(₹)",
            headerTooltip: "Average Revenue Per Day",
            field: "avg_amount",
            minWidth: 70,
            maxWidth: 140,
            flex: 1,
            sortable: true,
            filter: true,
            cellStyle: { textAlign: "right" },
            valueFormatter: (params: any) => {
                if (params.value == null) return "";
                return Number(params.value).toFixed(2);
            },
        },
    ], []);

    const totalAmount = React.useMemo(() => {
        const total = (props?.PatientRevenueFacilityWise ?? [])
            .reduce((sum: number, item: { total_amount: number }) => sum + Number(item?.total_amount || 0), 0);

        return total.toFixed(2);
    }, [props?.PatientRevenueFacilityWise]);
    React.useEffect(() => {
        const api = gridRef.current?.api;
        if (!api) return;
        api.refreshHeader();
        api.refreshCells({ columns: ['slNoCol'], force: true });
    }, [gridRef]);

    return (
        <React.Fragment>

            <LayoutSet1 title={"Bed Category Wise Revenue"} containerSx={{ p: 0, m: 0 }}
                toolbar={
                    <Stack direction={"row"} spacing={0.2} alignItems={"center"}>


                        <Stack direction={"row"} spacing={0.2} alignItems={"center"}>
                            {/* <Typography sx={{ ...CSSTiltle1, }}>|</Typography> */}
                            <Typography sx={{ ...CSSTiltle1, }}>Total Amount :</Typography>
                            <Typography sx={{ ...CSSTiltle1, }}>
                                {/* ₹ {totalAmount} */}
                                {numberToMoney(totalAmount, true, 0, 0) || 0}</Typography>
                        </Stack>

                    </Stack>
                }>

                <Grid xs={12} sm={12} md={12} >
                    <Box className="ag-theme-balham" sx={{ height: "calc(100vh - 150px )" }}  >
                        <AgGridReact
                            ref={gridRef}
                            rowData={props?.PatientRevenueFacilityWise ?? []}
                            columnDefs={columnDefs}
                            gridOptions={{ theme: agGridThemeAT, }}
                            loading={props?.loading}
                            tooltipShowDelay={200}
                            tooltipHideDelay={2000}
                            getRowId={(params: any) =>
                                `${params.data.patient_bed_id}`
                            }
                            onSortChanged={(e) => e.api.refreshCells({ columns: ['slNoCol'], force: true })}
                            onFilterChanged={(e) => e.api.refreshCells({ columns: ['slNoCol'], force: true })}
                        />
                    </Box>
                </Grid>


            </LayoutSet1>


        </React.Fragment>
    )
}
export default React.memo(Hcs_patient_revenue_facility_wise_segment)
Hcs_patient_revenue_facility_wise_segment.displayName = 'Hcs_patient_revenue_facility_wise_segment'

