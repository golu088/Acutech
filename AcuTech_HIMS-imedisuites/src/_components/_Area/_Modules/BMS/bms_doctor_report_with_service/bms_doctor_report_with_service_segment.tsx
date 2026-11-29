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
    DoctorServiceWiseReportWise?: any[];
    SessionUser?: any;
}



const Bms_doctor_report_with_service_segment = (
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
            cellStyle: {
                textAlign: "center",
            },
        },

        {
            headerName: "Bill Date",
            headerTooltip: "Bill Date",
            field: "billing_date",
            minWidth: 90,
            maxWidth: 130,
            flex: 1,
            sortable: true,
            cellStyle: {
                textAlign: "left",
            },
        },

        {
            headerName: "Bill #",
            headerTooltip: "Bill Number",
            field: "billing_number",
            minWidth: 120,
            maxWidth: 140,
            flex: 1,
            sortable: true,
            cellStyle: {
                textAlign: "left",
            },
        },

        // {
        //     headerName: "Reg. #",
        //     headerTooltip: "Registration Number",
        //     field: "reg_no",
        //     minWidth: 80,
        //     maxWidth: 100,
        //     flex: 1,
        //     sortable: true,
        //     cellStyle: {
        //         textAlign: "left",
        //     },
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
                        patient_id={params.data.patient_id ?? null}
                        patient={params.data.patient_visitor_details ?? null}
                    />
                );

            },
            cellStyle: {},
        },
        {
            headerName: "Doctor Name",
            headerTooltip: "Doctor Name",
            field: "doctor_name",
            minWidth: 140,
            maxWidth: 200,
            flex: 1,
            sortable: true,
            cellStyle: {
                textAlign: "left",
            },
        },
        {
            headerName: "Billing Item",
            headerTooltip: "Billing Item",
            field: "item_name",
            minWidth: 180,
            maxWidth: 250,
            flex: 1,
            sortable: true,
            cellStyle: {
                textAlign: "left",
            },
        },

        {
            headerName: "Qty",
            headerTooltip: "Quantity",
            field: "quantity",
            minWidth: 60,
            maxWidth: 70,
            flex: 1,
            sortable: true,
            cellStyle: {
                textAlign: "right",
            },
            valueFormatter: (params: any) => {
                if (params.value == null) return "";
                return Number(params.value).toFixed(2);
            },
        },

        {
            headerName: "Price(₹)",
            headerTooltip: "Price",
            field: "unit_price",
            minWidth: 80,
            maxWidth: 100,
            flex: 1,
            sortable: true,
            filter: true,
            cellStyle: {
                textAlign: "right",
            },
            valueFormatter: (params: any) => {
                if (params.value == null) return "";
                return Number(params.value).toFixed(2);
            },
        },

        {
            headerName: "Billed Amt.(₹)",
            headerTooltip: "Billed Amount",
            field: "line_amount",
            minWidth: 80,
            maxWidth: 100,
            flex: 1,
            sortable: true,
            filter: true,
            cellStyle: {
                textAlign: "right",
            },
            valueFormatter: (params: any) => {
                if (params.value == null) return "";
                return Number(params.value).toFixed(2);
            },
        },

        {
            headerName: "Discount(₹)",
            headerTooltip: "Discount Amount",
            field: "disc_amt",
            minWidth: 90,
            maxWidth: 100,
            flex: 1,
            sortable: true,
            filter: true,
            cellStyle: {
                textAlign: "right",
            },
            valueFormatter: (params: any) => {
                if (params.value == null) return "";
                return Number(params.value).toFixed(2);
            },
        },

        {
            headerName: "Final Amt.(₹)",
            headerTooltip: "Final Amount",
            field: "total_line_amount",
            minWidth: 90,
            maxWidth: 100,
            flex: 1,
            sortable: true,
            filter: true,
            cellStyle: {
                textAlign: "right",
            },
            valueFormatter: (params: any) => {
                if (params.value == null) return "";
                return Number(params.value).toFixed(2);
            },
        },

        {
            headerName: "Paid Amt.(₹)",
            headerTooltip: "Paid Amount",
            field: "paid_amt",
            minWidth: 90,
            maxWidth: 100,
            flex: 1,
            sortable: true,
            filter: true,
            cellStyle: {
                textAlign: "right",
            },
            valueFormatter: (params: any) => {
                if (params.value == null) return "";
                return Number(params.value).toFixed(2);
            },
        },
    ], [props?.DoctorServiceWiseReportWise]);





    const totalAmount = React.useMemo(() => {
        const total = (props?.DoctorServiceWiseReportWise ?? [])
            .reduce((sum: number, item: { total_line_amount: number }) => sum + Number(item?.total_line_amount || 0), 0);

        return total.toFixed(2);
    }, [props?.DoctorServiceWiseReportWise]);
    const PaidAmount = React.useMemo(() => {
        const total = (props?.DoctorServiceWiseReportWise ?? [])
            .reduce((sum: number, item: { paid_amt: number }) => sum + Number(item?.paid_amt || 0), 0);

        return total.toFixed(2);
    }, [props?.DoctorServiceWiseReportWise]);
    const DiscountAmount = React.useMemo(() => {
        const total = (props?.DoctorServiceWiseReportWise ?? [])
            .reduce((sum: number, item: { disc_amt: number }) => sum + Number(item?.disc_amt || 0), 0);

        return total.toFixed(2);
    }, [props?.DoctorServiceWiseReportWise]);
    const BilledAmount = React.useMemo(() => {
        const total = (props?.DoctorServiceWiseReportWise ?? [])
            .reduce((sum: number, item: { line_amount: number }) => sum + Number(item?.line_amount || 0), 0);

        return total.toFixed(2);
    }, [props?.DoctorServiceWiseReportWise]);
    const TotalQty = React.useMemo(() => {
        const total = (props?.DoctorServiceWiseReportWise ?? [])
            .reduce((sum: number, item: { quantity: number }) => sum + Number(item?.quantity || 0), 0);

        return total.toFixed(2);
    }, [props?.DoctorServiceWiseReportWise]);
    React.useEffect(() => {
        const api = gridRef.current?.api;
        if (!api) return;
        api.refreshHeader();
        api.refreshCells({ columns: ['slNoCol'], force: true });
    }, [gridRef]);
    return (
        <React.Fragment>

            <LayoutSet1 title={"Doctor Service Summary Report "} containerSx={{ p: 0, m: 0 }}
                toolbar={
                    <Stack direction={"row"} spacing={0.2} alignItems={"center"}>
                        <Stack direction={"row"} spacing={0.2} alignItems={"center"}>
                            <Typography sx={{ ...CSSTiltle1, }}>Qty :</Typography>
                            <Typography sx={{ ...CSSTiltle1, }}>{TotalQty}</Typography>
                        </Stack>
                        <Stack direction={"row"} spacing={0.2} alignItems={"center"}>
                            <Typography sx={{ ...CSSTiltle1, }}>|</Typography>
                            <Typography sx={{ ...CSSTiltle1, }}>Billed Amt. :</Typography>
                            <Typography sx={{ ...CSSTiltle1, }}>
                                {numberToMoney(BilledAmount, true, 0, 0) || 0}
                                {/* ₹ {BilledAmount} */}

                            </Typography>
                        </Stack>
                        <Stack direction={"row"} spacing={0.2} alignItems={"center"}>
                            <Typography sx={{ ...CSSTiltle1, }}>|</Typography>
                            <Typography sx={{ ...CSSTiltle1, }}>Discount Amt. :</Typography>
                            <Typography sx={{ ...CSSTiltle1, }}>
                                {/* ₹ {DiscountAmount} */}
                                {numberToMoney(DiscountAmount, true, 0, 0) || 0}

                            </Typography>
                        </Stack>
                        <Stack direction={"row"} spacing={0.2} alignItems={"center"}>
                            <Typography sx={{ ...CSSTiltle1, }}>|</Typography>
                            <Typography sx={{ ...CSSTiltle1, }}>Final Amt. :</Typography>
                            <Typography sx={{ ...CSSTiltle1, }}>
                                {/* ₹ {totalAmount} */}

                                {numberToMoney(totalAmount, true, 0, 0) || 0}
                            </Typography>
                        </Stack>
                        <Stack direction={"row"} spacing={0.2} alignItems={"center"}>
                            <Typography sx={{ ...CSSTiltle1, }}>|</Typography>
                            <Typography sx={{ ...CSSTiltle1, }}>Paid Amt. :</Typography>
                            <Typography sx={{ ...CSSTiltle1, }}>
                                {/* ₹ {PaidAmount} */}
                                {numberToMoney(PaidAmount, true, 0, 0) || 0}

                            </Typography>
                        </Stack>
                    </Stack>
                }>

                <Grid xs={12} sm={12} md={12} >
                    <Box className="ag-theme-balham" sx={{ height: "calc(100vh - 200px )" }}  >
                        <AgGridReact
                            ref={gridRef}
                            rowData={props?.DoctorServiceWiseReportWise ?? []}
                            columnDefs={columnDefs}
                            gridOptions={{ theme: agGridThemeAT, }}
                            loading={props?.loading}
                            tooltipShowDelay={200}
                            tooltipHideDelay={2000}
                            getRowId={(params) => params.data.billing_line_id}
                            onSortChanged={(e) => e.api.refreshCells({ columns: ['slNoCol'], force: true })}
                            onFilterChanged={(e) => e.api.refreshCells({ columns: ['slNoCol'], force: true })}
                        />
                    </Box>
                </Grid>


            </LayoutSet1>


        </React.Fragment>
    )
}
export default React.memo(Bms_doctor_report_with_service_segment)
Bms_doctor_report_with_service_segment.displayName = 'Bms_doctor_report_with_service_segment'

