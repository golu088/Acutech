"use client"
import { ColDef, ICellRendererParams } from "ag-grid-community";
import * as React from "react";
import { FormProvider, useForm } from "react-hook-form";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import { Box, Grid, IconButton, Stack, Tooltip, Typography } from "@mui/joy";
import { AgGridReact } from "ag-grid-react";
import { iconSize_15px } from "@acutech_appearance/iconSize";
import { IPatientDetailsTabDetails } from "./Ihcs_patient_sponsor_details_section";
import VisibilityIcon from '@mui/icons-material/Visibility';
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import { useQuery } from "@tanstack/react-query";
import SwapHorizIcon from '@mui/icons-material/SwapHoriz';
import { GetPaymentBillsEP } from "@acutech_WEP_MASTER/BMS/bms_paymentsWEB/bms_paymentsWEB";
import { Ipayment } from "@acutech_WEP_MASTER/BMS/bms_paymentsWEB/Ibms_paymentsWEB";
import { agGridThemeAT } from "@acutech_appearance/agGridThemes";
export interface IProps {
    tab_return_details?: IPatientDetailsTabDetails | undefined;
    billing_header_id?: number;
    patient_encounter_id?: number
}
const ModeRenderer = (name: ICellRendererParams) => (
    < Tooltip arrow title={"mode of payment and instrument"} >
        <Box
            sx={{
                display: "flex",
                justifyContent: "start",
                marginTop: "2px",
                marginBottom: "2px",
            }}
            px={1}
        >
            <Stack display="flex" pl={0.5} alignItems="flex-start" spacing={0.2}>
                <Typography
                    color="danger"
                    sx={{
                        fontSize: { xs: "0.715rem", sm: "0.715rem" },
                        fontWeight: "bold",
                    }}
                    lineHeight={1.3}
                >
                    {name?.data?.Mode}
                </Typography>

                <Box lineHeight={0.5}>
                    <Typography
                        color="neutral"
                        lineHeight={0.5}
                        level="title-md"
                        sx={{ fontSize: { xs: "0.685rem", sm: "0.685rem" } }}
                    >
                        {name?.data?.instrument_number}
                    </Typography>
                </Box>
            </Stack>
        </Box>
    </Tooltip >
);
const HCS_patient_details_return_details_segment = (
    {
        ref,
        ...props
    }: IProps & {
        ref?: React.RefObject<unknown>;
    }
) => {
    const tab_return_details = props?.tab_return_details;
    const columns = props?.tab_return_details?.columns;
    const billing_header_id = props?.billing_header_id;
    const formMethods = useForm({
    });
    const gridStyle = React.useMemo(
        () => ({ height: "20vh", width: "100%" }),
        []
    );
    const {
        getValues,
        reset,
        handleSubmit,
        getFieldState,
        watch,
        register,
        setValue,
        formState: { isValid: fromIsValid },
    } = formMethods;

    const { data: PaymentData,
        isFetching: isDataFetching,
        isLoading: isDataLoading,
        isRefetching: isRefechingData,
        refetch: refetchOnSearch,
    } = useQuery({
        queryKey: ["ReturnDetail"],
        queryFn: async () => {
            return await GetPaymentBillsEP(billing_header_id, '', '', '', '', true, 5, 1);
        },
    });
    console.log("PaymentData", PaymentData);


    const [rowData, setRowData] = React.useState([]);
    const ModeRendererMemo = React.useCallback(
        (props: ICellRendererParams) => ModeRenderer(props),
        []
    );
    const [columnDefs, setColumnDefs] = React.useState<ColDef[]>([
        {
            headerName: `${columns?.tbl_return_sl_no?.column_display_name_1}`,
            field: "sl_no",
            width: 65,
            editable: false,
            valueGetter: "node.rowIndex + 1",
            hide: !columns?.tbl_return_sl_no?.column_visibility,
        },
        {
            headerName: `${columns?.tbl_return_date?.column_display_name_1}`,
            field: "payment_date",
            cellEditorParams: {
                children: []
            },

            cellRenderer: (params: ICellRendererParams) => {
                const dateString = params.value;
                const date = new Date(dateString);
                if (isNaN(date.getTime())) {
                    return '';
                }
                const formattedDate = [
                    String(date.getMonth() + 1).padStart(2, '0'),
                    String(date.getDate()).padStart(2, '0'),
                    date.getFullYear()
                ].join('-');
                const formattedTime24 = [
                    String(date.getHours()).padStart(2, '0'),
                    String(date.getMinutes()).padStart(2, '0')
                ].join(':');
                const hours = date.getHours();
                const minutes = String(date.getMinutes()).padStart(2, '0');
                const ampm = hours >= 12 ? 'PM' : 'AM';
                const formattedTime12 = `${hours % 12 || 12}:${minutes} ${ampm}`;
                return `${formattedDate} ${formattedTime12}`;
            },
            editable: false,
            width: 100,
            hide: !columns?.tbl_return_date?.column_visibility,
        },
        {
            headerName: `${columns?.tbl_return_no?.column_display_name_1}`,
            field: "payment_number",
            cellRendererParams: {
                default_value: "segment_1",
            },
            editable: false,
            width: 120,
            hide: !columns?.tbl_return_no?.column_visibility,

        },
        {
            headerName: `${columns?.tbl_return_amount?.column_display_name_1}`,
            field: "payment_amount",
            cellRendererParams: {
                default_value: "payment_amount",
            },
            editable: false,
            width: 120,
            hide: !columns?.tbl_return_amount?.column_visibility,

        },
        {
            headerName: `${columns?.tbl_return_other_no?.column_display_name_1}`,
            field: "instrument_number",
            cellRenderer: (params: ICellRendererParams) => {
                return ModeRendererMemo(params);
            },
            editable: false,
            width: 120,
            hide: !columns?.tbl_return_other_no?.column_visibility,

        },
        {
            headerName: `${columns?.tbl_return_issue_from?.column_display_name_1}`,
            field: "customer_bank_name",
            cellRendererParams: {
                default_value: "customer_bank_name",
            },
            editable: false,
            width: 120,
            hide: !columns?.tbl_return_issue_from?.column_visibility,

        },
        {
            headerName: `${columns?.tbl_return_status?.column_display_name_1}`,
            field: "transaction_status",
            editable: false,
            width: 100,
            hide: !columns?.tbl_return_status?.column_visibility,

        },
        {
            headerName: `${columns?.tbl_return_button_view?.column_display_name_1}`,
            field: "view",
            cellRenderer: (params: ICellRendererParams) => (
                <Box sx={{ marginTop: '4px' }}>
                    <Tooltip arrow title="View " sx={{ mx: 0.5 }}>
                        <IconButton
                            sx={{ mt: "-8px" }}
                        >
                            <VisibilityIcon sx={{ ...iconSize_15px }} />
                        </IconButton>
                    </Tooltip>
                </Box>
            ),
            editable: false,
            width: 70,
            hide: !columns?.tbl_return_button_view?.column_visibility,

        },
    ]);

    React.useEffect(() => {
        if (PaymentData?.data && PaymentData?.data !== null) {
            setRowData(PaymentData?.data)
        } else if (PaymentData?.data === null) {
            setRowData([])
        }
    }, [PaymentData?.data])
    const returnrecipt = PaymentData?.data?.map((item: Ipayment) => item?.payment_amount).reduce((acc: number, current: number) => acc + current, 0) ?? 0;

    return (
        <FormProvider {...formMethods}>
            <LayoutSet1
                title={tab_return_details?.tab_display_name_1}
                widgetIcon={<SwapHorizIcon sx={{ color: '#007475' }}></SwapHorizIcon>}
                toolbar={
                    <Typography startDecorator={<FormLabelAT sx={{ fontSize: "bold" }} >Total Amount:</FormLabelAT>}
                        endDecorator={<Typography level="title-sm"  >₹{new Intl.NumberFormat('en-IN').format(returnrecipt)}</Typography>} ></Typography>
                }
            >
                <Grid sm={12}>
                    <Box sx={gridStyle}>
                        <AgGridReact
                            gridOptions={{
                                theme: agGridThemeAT
                            }}
                            rowData={rowData}
                            columnDefs={columnDefs}
                        />
                    </Box>
                </Grid>
            </LayoutSet1>
        </FormProvider>
    )
}
export default React.memo(HCS_patient_details_return_details_segment);
HCS_patient_details_return_details_segment.displayName = "HCS_patient_details_return_details_segment";