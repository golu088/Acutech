"use client";
import * as React from "react";
import { useForm } from "react-hook-form";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import { Box, Grid } from "@mui/joy";
import { AgGridReact } from "ag-grid-react";
import { agGridThemeAT } from "@acutech_appearance/agGridThemes";

interface IProps {
    loading?: boolean;
    DoctorSummarisedReport?: any[];
    SessionUser?: any;
}



const Bms_doctor_report_summarised_segment = (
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
            maxWidth: 40,
            flex: 0,
            sortable: false,
            filter: false,
            cellStyle: {
                textAlign: "center",
            },
        },

        {
            headerName: "Doctor Name",
            headerTooltip: "Doctor Name",
            field: "doctor_name",
            minWidth: 320,
            flex: 2,
            sortable: true,

        },

        {
            headerName: "OPD Qty",
            headerTooltip: "OPD Quantity",
            field: "opd_qty",
            minWidth: 110,
            maxWidth: 140,
            flex: 1,
            sortable: true,
            cellStyle: {
                textAlign: "right",
            },

        },

        {
            headerName: "IPD Qty",
            headerTooltip: "IPD Quantity",
            field: "ipd_qty",
            minWidth: 110,
            maxWidth: 140,
            flex: 1,
            sortable: true,
            cellStyle: {
                textAlign: "right",
            },

        },

        {
            headerName: "Qty",
            headerTooltip: "Total Quantity",
            field: "quantity",
            minWidth: 90,
            maxWidth: 110,
            flex: 1,
            sortable: true,
            cellStyle: {
                textAlign: "right",
            },

        },

        {
            headerName: "Billed Amt.",
            headerTooltip: "Billed Amount",
            field: "line_amount",
            minWidth: 140,
            flex: 1,
            sortable: true,
            cellStyle: {
                textAlign: "right",
            },
            valueFormatter: (params: any) =>
                params.value != null ? Number(params.value).toFixed(2) : "",
        },

        {
            headerName: "Discount",
            headerTooltip: "Discount Amount",
            field: "line_discount",
            minWidth: 120,
            flex: 1,
            sortable: true,
            cellStyle: {
                textAlign: "right",
            },
            valueFormatter: (params: any) =>
                params.value != null ? Number(params.value).toFixed(2) : "",
        },

        {
            headerName: "Final Amt.",
            headerTooltip: "Final Amount",
            field: "total_line_amount",
            minWidth: 140,
            flex: 1,
            sortable: true,
            cellStyle: {
                textAlign: "right",
            },
            valueFormatter: (params: any) =>
                params.value != null ? Number(params.value).toFixed(2) : "",
        },
    ], []);






    return (
        <React.Fragment>

            <LayoutSet1 title={""} containerSx={{ p: 0, m: 0 }}
            // toolbar={
            //     <Stack direction={"row"} spacing={0.2} alignItems={"center"}>
            //         <Stack direction={"row"} spacing={0.2} alignItems={"center"}>
            //             <Typography sx={{ ...CSSTiltle1, }}>Billed Amt. :</Typography>
            //             <Typography sx={{ ...CSSTiltle1, }}>₹ {BilledAmount}</Typography>
            //         </Stack>
            //     </Stack>
            // }
            >

                <Grid xs={12} sm={12} md={12} >
                    <Box className="ag-theme-balham" sx={{ height: "calc(100vh - 200px )" }}  >
                        <AgGridReact
                            ref={gridRef}
                            rowData={props?.DoctorSummarisedReport ?? []}
                            columnDefs={columnDefs}
                            gridOptions={{ theme: agGridThemeAT, }}
                            loading={props?.loading}
                            tooltipShowDelay={200}
                            tooltipHideDelay={2000}
                            getRowId={(params) => params.data.doctor_id}
                        />
                    </Box>
                </Grid>


            </LayoutSet1>


        </React.Fragment>
    )
}
export default React.memo(Bms_doctor_report_summarised_segment)
Bms_doctor_report_summarised_segment.displayName = 'Bms_doctor_report_summarised_segment'

