"use client";
import * as React from "react";
import { useForm } from "react-hook-form";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import { Box, Grid, Stack, Typography } from "@mui/joy";
import { AgGridReact } from "ag-grid-react";
import { agGridThemeAT } from "@acutech_appearance/agGridThemes";
import { CSSTiltle1 } from "@acutech_appearance/customStyle";
import { GlobalDateTimeFormat, isParseDateFormatter, numberToMoney } from "@acutech_utils/appConstants";
import PatientChipAT from "@acutech_lib/PatientChipAT";
import { ICellRendererParams } from "ag-grid-community";

interface IProps {
    loading?: boolean;
    TotalItemWiseReport?: any[];
    SessionUser?: any;
}



const Bms_total_item_wise_report_segment = (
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
            headerName: "Billing Date",
            headerTooltip: "Billing Date",
            field: "billing_date",
            minWidth: 120,
            maxWidth: 150,
            flex: 1,
            sortable: true,
            cellStyle: { textAlign: "left" },
            valueFormatter: (params: any) =>
                params.value
                    ? isParseDateFormatter(
                        params.value as Date,
                        GlobalDateTimeFormat()
                    )
                    : "",
        },
        {
            headerName: "Item Name",
            headerTooltip: "Item Name",
            field: "item_name",
            minWidth: 180,
            maxWidth: 250,
            flex: 1,
            sortable: true,
            cellStyle: { textAlign: "left" },
        },
        {
            headerName: "Prescribed By (Consultant)",
            headerTooltip: "Prescribed By (Consultant)",
            field: "doctor_name",
            minWidth: 180,
            maxWidth: 250,
            flex: 1,
            sortable: true,
            cellStyle: { textAlign: "left" },
        },
        {
            headerName: "Temp Bill #",
            headerTooltip: "Temporary Bill Number",
            field: "temp_bill_no",
            minWidth: 100,
            maxWidth: 130,
            flex: 1,
            sortable: true,
            cellStyle: { textAlign: "left" },
        },
        {
            headerName: "Bill #",
            headerTooltip: "Bill Number",
            field: "billing_number",
            minWidth: 120,
            maxWidth: 150,
            flex: 1,
            sortable: true,
            cellStyle: { textAlign: "left" },
            comparator: (_valueA: any, _valueB: any, nodeA: any, nodeB: any) => {
                return (
                    Number(nodeA?.data?.billing_header_id || 0) -
                    Number(nodeB?.data?.billing_header_id || 0)
                );
            },
        },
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
                        patient={JSON.parse(params.data.patient_visitor_details) ?? null}
                    />
                );

            },
            cellStyle: {},
        },
        // {
        //     headerName: "Patient Name",
        //     headerTooltip: "Patient Name",
        //     field: "Full_Name",
        //     minWidth: 180,
        //     maxWidth: 250,
        //     flex: 1,
        //     sortable: true,
        //     cellStyle: { textAlign: "left" },
        // },
        // {
        //     headerName: "Gender",
        //     headerTooltip: "Gender",
        //     field: "gender",
        //     minWidth: 70,
        //     maxWidth: 90,
        //     flex: 1,
        //     sortable: true,
        //     cellStyle: { textAlign: "left" },
        // },
        // {
        //     headerName: "Reg. #",
        //     headerTooltip: "Registration Number",
        //     field: "ssn",
        //     minWidth: 80,
        //     maxWidth: 100,
        //     flex: 1,
        //     sortable: true,
        //     cellStyle: { textAlign: "left" },
        // },
        {
            headerName: "Billed Amt.(₹)",
            headerTooltip: "Billed Amount",
            field: "line_amount",
            minWidth: 90,
            maxWidth: 110,
            flex: 1,
            sortable: true,
            cellStyle: { textAlign: "right" },
            valueFormatter: (params: any) => {
                if (params.value == null) return "";
                return Number(params.value).toFixed(2);
            },
            filter: true,
        },
        {
            headerName: "Tax Amt.(₹)",
            headerTooltip: "Tax Amount",
            field: "tax_amount",
            minWidth: 80,
            maxWidth: 100,
            flex: 1,
            sortable: true,
            cellStyle: { textAlign: "right" },
            filter: true,
            valueFormatter: (params: any) => {
                if (params.value == null) return "";
                return Number(params.value).toFixed(2);
            },
        },
        {
            headerName: "Charge Amt.(₹)",
            headerTooltip: "Charge Amount",
            field: "charge_amount",
            minWidth: 90,
            maxWidth: 110,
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
            headerName: "Disc Amt.(₹)",
            headerTooltip: "Discount Amount",
            field: "discount_amount",
            minWidth: 90,
            maxWidth: 100,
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
            headerName: "Total Amt.(₹)",
            headerTooltip: "Total Amount",
            field: "total_line_amount",
            minWidth: 90,
            maxWidth: 110,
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
            headerName: "Customer Name",
            headerTooltip: "Customer Name",
            field: "customer_name",
            minWidth: 150,
            maxWidth: 200,
            flex: 1,
            sortable: true,
            cellStyle: { textAlign: "left" },
        },
        {
            headerName: "Referred By",
            headerTooltip: "Referred By",
            field: "referred_by_name",
            minWidth: 150,
            maxWidth: 200,
            flex: 1,
            sortable: true,
            cellStyle: { textAlign: "left" },
        },
    ], [props?.TotalItemWiseReport]);




    const totalAmount = React.useMemo(() => {
        const total = (props?.TotalItemWiseReport ?? [])
            .reduce((sum: number, item: { total_line_amount: number }) => sum + Number(item?.total_line_amount || 0), 0);

        return total.toFixed(2);
    }, [props?.TotalItemWiseReport]);
    const ChargeAmount = React.useMemo(() => {
        const total = (props?.TotalItemWiseReport ?? [])
            .reduce((sum: number, item: { charge_amount: number }) => sum + Number(item?.charge_amount || 0), 0);

        return total.toFixed(2);
    }, [props?.TotalItemWiseReport]);
    const DiscountAmount = React.useMemo(() => {
        const total = (props?.TotalItemWiseReport ?? [])
            .reduce((sum: number, item: { discount_amount: number }) => sum + Number(item?.discount_amount || 0), 0);

        return total.toFixed(2);
    }, [props?.TotalItemWiseReport]);
    const BilledAmount = React.useMemo(() => {
        const total = (props?.TotalItemWiseReport ?? [])
            .reduce((sum: number, item: { line_amount: number }) => sum + Number(item?.line_amount || 0), 0);

        return total.toFixed(2);
    }, [props?.TotalItemWiseReport]);
    const TotalTax = React.useMemo(() => {
        const total = (props?.TotalItemWiseReport ?? [])
            .reduce((sum: number, item: { tax_amount: number }) => sum + Number(item?.tax_amount || 0), 0);

        return total.toFixed(2);
    }, [props?.TotalItemWiseReport]);
    React.useEffect(() => {
        const api = gridRef.current?.api;
        if (!api) return;
        api.refreshHeader();
        api.refreshCells({ columns: ['slNoCol'], force: true });
    }, [gridRef]);
    return (
        <React.Fragment>

            <LayoutSet1 title={"Total Item Wise Report"} containerSx={{ p: 0, m: 0 }}
                toolbar={
                    <Stack direction={"row"} spacing={0.2} alignItems={"center"}>

                        <Stack direction={"row"} spacing={0.2} alignItems={"center"}>

                            <Typography sx={{ ...CSSTiltle1, }}>Billed Amt. :</Typography>
                            <Typography sx={{ ...CSSTiltle1, }}>
                                {/* ₹ {BilledAmount} */}
                                {numberToMoney(BilledAmount, true, 0, 0) || 0}</Typography>
                        </Stack>
                        <Stack direction={"row"} spacing={0.2} alignItems={"center"}>
                            <Typography sx={{ ...CSSTiltle1, }}>|</Typography>
                            <Typography sx={{ ...CSSTiltle1, }}>Tax Amt. :</Typography>
                            <Typography sx={{ ...CSSTiltle1, }}>
                                {/* ₹ {TotalTax} */}
                                {numberToMoney(TotalTax, true, 0, 0) || 0}
                            </Typography>
                        </Stack>
                        <Stack direction={"row"} spacing={0.2} alignItems={"center"}>
                            <Typography sx={{ ...CSSTiltle1, }}>|</Typography>
                            <Typography sx={{ ...CSSTiltle1, }}>Charge Amt. :</Typography>
                            <Typography sx={{ ...CSSTiltle1, }}>
                                {/* ₹ {ChargeAmount} */}
                                {numberToMoney(ChargeAmount, true, 0, 0) || 0}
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
                            <Typography sx={{ ...CSSTiltle1, }}>Total Amt. :</Typography>
                            <Typography sx={{ ...CSSTiltle1, }}>
                                {/* ₹ {totalAmount} */}
                                {numberToMoney(totalAmount, true, 0, 0) || 0}
                            </Typography>
                        </Stack>

                    </Stack>
                }>

                <Grid xs={12} sm={12} md={12} >
                    <Box className="ag-theme-balham" sx={{ height: "calc(100vh - 200px )" }}  >
                        <AgGridReact
                            ref={gridRef}
                            rowData={props?.TotalItemWiseReport ?? []}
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
export default React.memo(Bms_total_item_wise_report_segment)
Bms_total_item_wise_report_segment.displayName = 'Bms_total_item_wise_report_segment'

