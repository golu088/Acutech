"use client";
import * as React from "react";
import { FormProvider, useForm } from "react-hook-form";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import { Box, Grid, Tooltip } from "@mui/joy";
import { AgGridReact } from "ag-grid-react";
import { agGridThemeAT } from "@acutech_appearance/agGridThemes";
import { RowClassParams, RowStyle } from "ag-grid-community";
import { numberToMoney } from "@acutech_utils/appConstants";

interface IProps {
    loading?: boolean;
    SessionUser?: any;
    GetMultipleCollectionSummaryBillWise?: any[]
}
const fmtAmt = (value: number) => { numberToMoney(value, true, 0, 0) || 0 }


const Bms_collection_summary_multiple_summary_seg = (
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


    const columnDefs = React.useMemo<any[]>(() => [
        {
            headerName: "Bill #",
            headerTooltip: "Billing Number",
            field: "billing_number",
            minWidth: 100,
            maxWidth: 150,
            sortable: false,
            filter: false,
            flex: 1,

        },


        {
            headerName: "Department Name",
            headerTooltip: "Department Name",
            field: "department_name",
            flex: 1,
            minWidth: 220,
            maxWidth: 250,
        },

        {
            headerName: "Total(₹)",
            headerTooltip: "Total Amount(₹)",
            field: "receive_amt",
            minWidth: 100,
            maxWidth: 120,
            flex: 1,
            type: "numericColumn",
            cellClass: "amount-right",
            valueFormatter: (p: any) => fmtAmt(p.value ?? 0),
            cellStyle: { textAlign: "right" },
        },
        {
            headerName: "Cash(₹)",
            headerTooltip: "Cash Amount(₹)",
            field: "Cash",
            minWidth: 70,
            maxWidth: 90,
            flex: 1,
            type: "numericColumn",
            cellClass: "amount-right",
            valueFormatter: (p: any) => fmtAmt(p.value ?? 0),
            cellStyle: { textAlign: "right" },
        },
        {
            headerName: "Credit(₹)",
            headerTooltip: "Credit Card Amount(₹)",
            field: "Credit_card",
            minWidth: 70,
            maxWidth: 90,
            flex: 1,
            type: "numericColumn",
            cellClass: "amount-right",
            valueFormatter: (p: any) => fmtAmt(p.value ?? 0),
            cellStyle: { textAlign: "right" },
        },
        {
            headerName: "Debit(₹)",
            headerTooltip: "Debit Card Amount(₹)",
            field: "Debit_card",
            minWidth: 70,
            maxWidth: 90,
            flex: 1,
            type: "numericColumn",
            cellClass: "amount-right",
            valueFormatter: (p: any) => fmtAmt(p.value ?? 0),
            cellStyle: { textAlign: "right" },
        },
        {
            headerName: "UPI(₹)",
            headerTooltip: "UPI Amount(₹)",
            field: "UPI",
            minWidth: 50,
            maxWidth: 80,
            flex: 1,
            type: "numericColumn",
            cellClass: "amount-right",
            valueFormatter: (p: any) => fmtAmt(p.value ?? 0),
            cellStyle: { textAlign: "right" },
        },
        {
            headerName: "Cheque(₹)",
            headerTooltip: "Cheque Amount(₹)",
            field: "Cheque",
            minWidth: 50,
            maxWidth: 80,
            flex: 1,
            cellClass: "amount-right",
            type: "numericColumn",
            valueFormatter: (p: any) => fmtAmt(p.value ?? 0),
            cellStyle: { textAlign: "right" },
        },
        {
            headerName: "Memo(₹)",
            headerTooltip: "Memo Amount(₹)",
            field: "memo",
            minWidth: 50,
            maxWidth: 80,
            flex: 1,
            cellClass: "amount-right",
            type: "numericColumn",
            valueFormatter: (p: any) => fmtAmt(p.value ?? 0),
            cellStyle: { textAlign: "right" },
        },
        {
            headerName: "Return(₹)",
            headerTooltip: "Return Amount(₹)",
            field: "line_return",
            minWidth: 50,
            maxWidth: 80,
            flex: 1,
            cellClass: "amount-right",
            type: "numericColumn",
            valueFormatter: (p: any) => fmtAmt(p.value ?? 0),
            cellStyle: { textAlign: "right" },
        },
        {
            headerName: "PV(₹)",
            headerTooltip: "PV Amt (₹)",
            field: "pv_amount",
            minWidth: 50,
            maxWidth: 80,
            flex: 1,
            type: "numericColumn",
            cellClass: "amount-right",
            valueFormatter: (p: any) => fmtAmt(p.value ?? 0),
            cellStyle: { textAlign: "right" },
        },
    ], []);

    const defaultColDef = React.useMemo(() => ({
        resizable: true,
        sortable: true,
        filter: true,
        // cellStyle: (params: any) => params.data?._style || {},
    }), []);





    const getRowStyle = React.useCallback((params: RowClassParams<any, any>): RowStyle | undefined => {
        if (params.data?._rowType === "subtotal" || params.data?._rowType === "grand") {
            return { fontWeight: 600 };
        }
        return undefined;
    }, []);

    return (
        <React.Fragment>
            <FormProvider {...formMethods}>
                <LayoutSet1 title={"Multiple Payment Against Single Bill"} containerSx={{ p: 0, m: 0 }}
                >

                    <Grid xs={12} sm={12} md={12} >
                        <Box className="ag-theme-balham" sx={{
                            height: "calc(100vh - 460px)",
                            "& .ag-cell": {
                                borderRight: "1px solid #c7c7c7 !important",
                                borderBottom: "1px solid #c7c7c7 !important",
                                borderTop: "none !important",
                                borderLeft: "none !important",
                                boxSizing: "border-box",
                                whiteSpace: "normal !important",
                                lineHeight: "1.3",
                                paddingTop: "4px",
                                paddingBottom: "4px",
                                display: "flex",
                                alignItems: "center",
                            },
                            "& .ag-cell.amount-right": {
                                justifyContent: "flex-end !important",
                                textAlign: "right !important",
                            },
                        }}>
                            <AgGridReact
                                ref={gridRef}
                                rowData={props?.GetMultipleCollectionSummaryBillWise ?? []}
                                columnDefs={columnDefs}
                                gridOptions={{ theme: agGridThemeAT, }}
                                defaultColDef={defaultColDef}
                                getRowStyle={getRowStyle}
                                tooltipShowDelay={200}
                                tooltipHideDelay={2000}
                                getRowId={(params) => params.data.billing_header_id ?? ''}
                            />
                        </Box></Grid>


                </LayoutSet1>

            </FormProvider>
        </React.Fragment>
    )
}
export default React.memo(Bms_collection_summary_multiple_summary_seg)
Bms_collection_summary_multiple_summary_seg.displayName = 'Bms_collection_summary_multiple_summary_seg';
