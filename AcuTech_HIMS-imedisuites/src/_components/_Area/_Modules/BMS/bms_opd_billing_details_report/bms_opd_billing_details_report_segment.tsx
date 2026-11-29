"use client";
import * as React from "react";
import { useForm } from "react-hook-form";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import { Box, Grid, Stack, Tooltip, Typography } from "@mui/joy";
import { AgGridReact } from "ag-grid-react";
import { agGridThemeAT } from "@acutech_appearance/agGridThemes";
import PatientChipAT from "@acutech_lib/PatientChipAT";
import { ICellRendererParams } from "ag-grid-community";
import { CSSTiltle1 } from "@acutech_appearance/customStyle";
import Bms_creditmemo_tool_tip_seg from "./bms_creditmemo_tool_tip_seg ";
import { numberToMoney } from "@acutech_utils/appConstants";

interface IProps {
    loading?: boolean;
    GetOPDBillingReport?: any[];
    SessionUser?: any;
    includeWatch?: boolean;
}



const Bms_opd_billing_details_report_segment = (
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
            valueGetter: "node.rowIndex + 1",
            minWidth: 30,
            maxWidth: 45,
            flex: 0,
            sortable: false,
            filter: false,
            cellStyle: { textAlign: "center" },
            pinned: "left",
        },
        {
            headerName: "Billing Date",
            headerTooltip: "Billing Date",
            field: "billing_date",
            minWidth: 90,
            maxWidth: 140,
            flex: 1,
            sortable: true,
            filter: false,
            cellStyle: { textAlign: "left" },
            // valueFormatter: (params: any) =>
            //     params.value
            //         ? isParseDateFormatter(
            //             params.value as Date,
            //             GlobalDateTimeFormat()
            //         )
            //         : "",
            comparator: (valueA: any, valueB: any) => {
                const dateA = new Date(valueA).getTime();
                const dateB = new Date(valueB).getTime();
                return dateA - dateB;
            },
        },
        {
            headerName: "Billing #",
            headerTooltip: "Billing Number",
            field: "bill_number",
            minWidth: 130,
            maxWidth: 170,
            flex: 1,
            sortable: true,
            cellStyle: { textAlign: "left" },

        },
        // {
        //     headerName: "UHID #",
        //     headerTooltip: "Registration Number",
        //     field: "UHID_num",
        //     minWidth: 90,
        //     maxWidth: 120,
        //     flex: 1,
        //     sortable: true,
        //     filter: false,
        //     cellStyle: { textAlign: "left" },
        // },
        // {
        //     headerName: "Patient Name",
        //     headerTooltip: "Patient Name",
        //     field: "patient_name",
        //     minWidth: 160,
        //     maxWidth: 220,
        //     flex: 1,
        //     sortable: true,
        //     filter: true,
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
        // {
        //     headerName: "District",
        //     headerTooltip: "District",
        //     field: "district",
        //     minWidth: 120,
        //     maxWidth: 160,
        //     flex: 1,
        //     sortable: true,
        //     filter: false,
        //     cellStyle: { textAlign: "left" },
        // },
        {
            headerName: "Sponsor",
            headerTooltip: "Sponsor",
            field: "sponsor",
            minWidth: 150,
            maxWidth: 200,
            flex: 1,
            sortable: true,
            filter: false,
            cellStyle: { textAlign: "left" },
        },
        {
            headerName: "Bill Amt.(₹)",
            headerTooltip: "Billed Amount(₹)",
            field: "billed_amount",
            minWidth: 90,
            maxWidth: 110,
            flex: 1,
            sortable: true,
            filter: true,
            cellStyle: { textAlign: "right" },
        },
        {
            headerName: "Disc. Amt.(₹)",
            headerTooltip: "Discount Amount(₹)",
            field: "discount_amount",
            minWidth: 90,
            maxWidth: 110,
            flex: 1,
            sortable: true,
            filter: true,
            cellStyle: { textAlign: "right" },
        },
        {
            headerName: "Tax Amt.(₹)",
            headerTooltip: "Tax Amount(₹)",
            field: "tax_amount",
            minWidth: 90,
            maxWidth: 110,
            flex: 1,
            sortable: true,
            filter: true,
            cellStyle: { textAlign: "right" },
        },
        {
            headerName: "Payable Amt.(₹)",
            headerTooltip: "Payable Amount(₹)",
            field: "payable_amount",
            minWidth: 90,
            maxWidth: 110,
            flex: 1,
            sortable: true,
            filter: true,
            cellStyle: { textAlign: "right" },
        },
        {
            headerName: "Paid Amt.(₹)",
            headerTooltip: "Paid Amount(₹)",
            field: "paid_amount",
            minWidth: 90,
            maxWidth: 110,
            flex: 1,
            sortable: true,
            filter: true,
            cellStyle: { textAlign: "right" },
        },
        {
            headerName: "CreditMemo Amt.(₹)",
            headerTooltip: "CreditMemo Amount(₹)",
            field: "credit_memo_details",
            minWidth: 90,
            maxWidth: 110,
            flex: 1,
            sortable: true,
            filter: true,
            cellStyle: { textAlign: "right" },


            valueGetter: (params: any) => {
                const details = params?.data?.credit_memo_details ?? [];
                return details.reduce(
                    (sum: number, item: any) => sum + (item?.credit_memo_amount ?? 0),
                    0
                );
            },

            valueFormatter: (params: any) =>
                params?.value != null ? Number(params.value).toFixed(2) : "0.00",
            cellRendererParams: {
                deferRender: true
            },
            cellRenderer: (params: any) => {
                const details = params?.data?.credit_memo_details ?? [];
                const formatted = params?.valueFormatted ?? "0.00";

                return (
                    <Box
                        sx={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "flex-end",
                            gap: "4px",
                            width: "100%",
                        }}
                    >
                        {details.length > 0 && (
                            <Tooltip
                                arrow
                                title={
                                    <Bms_creditmemo_tool_tip_seg
                                        creditMemoDetails={details}
                                    />
                                }
                            >
                                <span>{formatted}</span>
                            </Tooltip>
                        )}

                    </Box>
                );
            },

            hide: !props?.includeWatch
        },
        {
            headerName: "Dues Amt.(₹)",
            headerTooltip: "Dues Amount(₹)",
            field: "dues_amount",
            minWidth: 90,
            maxWidth: 110,
            flex: 1,
            sortable: true,
            filter: true,
            cellStyle: { textAlign: "right" },
        },
        {
            headerName: "Address",
            headerTooltip: "Patient Address",
            field: "address1",
            minWidth: 270,
            maxWidth: 320,
            flex: 1,
            sortable: true,
            filter: false,
            cellStyle: { textAlign: "left" },
            tooltipValueGetter: (params: any) => params?.value ?? "",
            // wrapText: true,
            // autoHeight: true,
        },
        // {
        //     headerName: "Phone #",
        //     headerTooltip: "Phone Number",
        //     field: "phone_no",
        //     minWidth: 110,
        //     maxWidth: 140,
        //     flex: 1,
        //     sortable: true,
        //     filter: false,
        //     cellStyle: { textAlign: "left" },
        // },
        // {
        //     headerName: "Payment Mode",
        //     headerTooltip: "Payment Mode",
        //     field: "receipt_mode",
        //     minWidth: 110,
        //     maxWidth: 140,
        //     flex: 1,
        //     sortable: true,
        //     filter: false,
        //     cellStyle: { textAlign: "left" },
        // },
        {
            headerName: "Status",
            headerTooltip: "Status",
            field: "billing_status",
            minWidth: 130,
            maxWidth: 200,
            flex: 1,
            sortable: false,
            filter: false,
            cellStyle: { textAlign: "left" },
        },
    ], [props?.includeWatch]);
    const totalDuesAmount = React.useMemo(() => {
        const total = (props?.GetOPDBillingReport ?? [])
            .reduce((sum: number, item: { dues_amount: number }) => sum + Number(item?.dues_amount || 0), 0);

        return total.toFixed(2);
    }, [props?.GetOPDBillingReport]);
    const PaidAmount = React.useMemo(() => {
        const total = (props?.GetOPDBillingReport ?? [])
            .reduce((sum: number, item: { paid_amount: number }) => sum + Number(item?.paid_amount || 0), 0);

        return total.toFixed(2);
    }, [props?.GetOPDBillingReport]);
    const TotalBIlledAmount = React.useMemo(() => {
        const total = (props?.GetOPDBillingReport ?? [])
            .reduce((sum: number, item: { billed_amount: number }) => sum + Number(item?.billed_amount || 0), 0);

        return total.toFixed(2);
    }, [props?.GetOPDBillingReport]);
    return (
        <React.Fragment>
            <LayoutSet1 title={"OPD Billing Details"} containerSx={{ p: 0, m: 0 }}
                toolbar={
                    <Stack direction={"row"} spacing={0.2} alignItems={"center"}>
                        <Stack direction={"row"} spacing={0.2} alignItems={"center"}>
                            <Typography sx={{ ...CSSTiltle1, }}>Total Billed Amt. :</Typography>
                            <Typography sx={{ ...CSSTiltle1, }}>
                                {/* ₹ {TotalBIlledAmount} */}
                                {numberToMoney(TotalBIlledAmount, true, 0, 0) || 0}

                            </Typography>
                        </Stack>
                        <Stack direction={"row"} spacing={0.2} alignItems={"center"}>
                            <Typography sx={{ ...CSSTiltle1, }}>|</Typography>
                            <Typography sx={{ ...CSSTiltle1, }}>Total Paid Amt. :</Typography>
                            <Typography sx={{ ...CSSTiltle1, }}>
                                {/* ₹ {PaidAmount} */}
                                {numberToMoney(PaidAmount, true, 0, 0) || 0}

                            </Typography>
                        </Stack>
                        <Stack direction={"row"} spacing={0.2} alignItems={"center"}>
                            <Typography sx={{ ...CSSTiltle1, }}>|</Typography>
                            <Typography sx={{ ...CSSTiltle1, }}>Total Dues Amt. :</Typography>
                            <Typography sx={{ ...CSSTiltle1, }}>
                                {/* ₹ {totalDuesAmount} */}
                                {numberToMoney(totalDuesAmount, true, 0, 0) || 0}

                            </Typography>
                        </Stack>
                    </Stack>
                }>
                <Grid xs={12} sm={12} md={12} >
                    <Box className="ag-theme-balham" sx={{ height: "calc(100vh - 160px )" }}  >
                        <AgGridReact
                            ref={gridRef}
                            rowData={props?.GetOPDBillingReport ?? []}
                            columnDefs={columnDefs}
                            gridOptions={{ theme: agGridThemeAT, }}
                            loading={props?.loading}
                            tooltipShowDelay={200}
                            tooltipHideDelay={2000}
                            getRowId={(params) => `${params.data.bill_number}_${params.data.sl_no}`}
                            defaultColDef={{
                                sortable: true,
                                resizable: true,
                            }}
                            tooltipShowMode='whenTruncated'
                            rowBuffer={5}
                            debounceVerticalScrollbar={true}
                        />
                    </Box>
                </Grid>
            </LayoutSet1>

        </React.Fragment>
    )
}
export default React.memo(Bms_opd_billing_details_report_segment)
Bms_opd_billing_details_report_segment.displayName = 'Bms_opd_billing_details_report_segment'

