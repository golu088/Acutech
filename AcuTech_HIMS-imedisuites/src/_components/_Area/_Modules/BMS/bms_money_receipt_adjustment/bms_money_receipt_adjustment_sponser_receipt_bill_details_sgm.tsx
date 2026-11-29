import React from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import LayoutSet1 from '../../../../_Layouts/LayoutSet1';
import { Button, Grid, IconButton, Stack, Option, Table, Sheet, Link, Box } from '@mui/joy';
import { containerSpacing2CSS, CSSbuttonStyle1, CSSTableHeader1 } from '@acutech_appearance/customStyle';
import InputRF from '@acutech_lib/InputRF';
import SelectRF from '@acutech_lib/SelectRF';
import SearchIcon from '@mui/icons-material/Search';
import ClearAllIcon from '@mui/icons-material/ClearAll';
import DatePickerRF from '@acutech_lib/DatePickerRF';
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import { iconSize_15px } from '@acutech_appearance/iconSize';
import { IMoneyReceiptAdjustmentFormTabDetails } from './Ibms_money_receipt_adjustment';
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';
import { GetCorporatePatientReceiptBillDetailEP } from '@acutech_WEP_FORMS/BMS/bms_billing_linesWEB/bms_billing_linesWEB';
import { useQuery } from '@tanstack/react-query';
import { AdjustmentItem } from './bms_money_receipt_adjustment_sponser_list_segment';
import { AgGridReact } from 'ag-grid-react';
import { agGridThemeAT } from '@acutech_appearance/agGridThemes';
import { ColDef, ICellRendererParams } from 'ag-grid-community';
import { GlobalDateTimeFormat, isParseDateFormatter } from '@acutech_utils/appConstants';
interface IProps {
    tab_money_receipt_adjustment_sponser_receipt_bill_details: IMoneyReceiptAdjustmentFormTabDetails | undefined
    SelectedItemData: AdjustmentItem | null
    onHandleBillClick: (BillData: any) => void
}
type ReceiptItem = {
    bill_no: string;
    admition_no: string;
    paid: number;
    Disallow: number;
    TDS: number;
    Tax_On_Tds: number;
    print: string;
};

interface IDefault {
    txt_receipt_bill_details_search: string;
}

const defaultValue: IDefault = {
    txt_receipt_bill_details_search: '',
}
const linkBillingNumber = (
    props: ICellRendererParams,
    onHandleBillClick: (BillData: any) => void

) => {
    const handleClick = () => {
        onHandleBillClick(props?.data)
        props.node.setSelected(true);
    };
    return (
        <Box
            sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "start",
                justifyContent: "center",
                gap: 0.1,
                textAlign: "start",
                cursor: "pointer",
                height: "100%",
                width: "100%",
            }}
            onClick={handleClick}
        >
            <Button
                variant="plain"
                size="sm"
                sx={{ ...CSSbuttonStyle1 }}
            >
                {props?.data?.bill_number}
            </Button>


        </Box>
    );
};
const Bms_money_receipt_adjustment_sponser_receipt_bill_details_sgm = (
    {
        ref,
        ...props
    }: IProps & {
        ref?: React.RefObject<unknown>;
    }
) => {
    const gridRef = React.useRef<AgGridReact>(null);
    const tab_money_receipt_adjustment_sponser_receipt_bill_details = props?.tab_money_receipt_adjustment_sponser_receipt_bill_details
    const columns = tab_money_receipt_adjustment_sponser_receipt_bill_details?.columns


    const formMethods = useForm({
        defaultValues: defaultValue
    });

    const {
        getValues,
        reset,
        handleSubmit,
        watch,
        setValue,
        control,
        register,
        setFocus,
        formState: { isValid: fromIsValid },
    } = formMethods;

    const {
        data: CorporatePatientReceiptBillDetail,
        refetch: refetchCorporatePatientReceiptBillDetail,
        isFetching: isCorporatePatientReceiptBillDetailFetching,
        isLoading: listLoding,
        isError: isListError,
    } = useQuery({
        queryKey: ["GetCorporatePatientReceiptBillDetail", props?.SelectedItemData?.receipt_id],
        refetchOnWindowFocus: false,
        enabled: Number(props?.SelectedItemData?.receipt_id) > 0,
        queryFn: async () => {
            const vValues = getValues();


            return await GetCorporatePatientReceiptBillDetailEP(
                props?.SelectedItemData?.receipt_id, '', '', '', '', '',
                vValues?.txt_receipt_bill_details_search, false, '', true, 5, 1
            );
        },
    });
    React.useImperativeHandle(
        ref,
        () => ({
            getData: async () => {
                return await refetchCorporatePatientReceiptBillDetail();
            },
        }),
        [refetchCorporatePatientReceiptBillDetail]
    );

    const handleOnClearClick = () => {
        reset(defaultValue);
        refetchCorporatePatientReceiptBillDetail();
    };
    const handleOnSearchClick = () => {
        refetchCorporatePatientReceiptBillDetail();
    };

    const [columnDefs, setColumnDefs] = React.useState<ColDef[]>([
        {
            headerName: `Sl No.`,
            headerTooltip: "Serial Number",
            minWidth: 30,
            maxWidth: 40,
            flex: 1,
            colId: 'slNoCol',
            sortable: false,
            filter: false,
            valueGetter: "node.rowIndex + 1",

        },
        {
            headerName: 'Receipt Date',
            headerTooltip: "Receipt Date",
            minWidth: 110,
            maxWidth: 200,
            flex: 1,
            field: "receipt_date",

            valueFormatter: (params) =>
                params?.value
                    ? isParseDateFormatter(
                        params.value as unknown as Date,
                        GlobalDateTimeFormat()
                    )
                    : ""
            // hide: !columns?.lbl_receipt_bill_details_bill_no?.column_visibility,

        },
        {
            headerName: 'Patient Name',
            headerTooltip: 'Patient Name',
            minWidth: 120,
            maxWidth: 150,
            flex: 1,
            field: "patient_name",


        },
        {
            headerName: columns?.lbl_receipt_bill_details_bill_no?.column_display_name_1 ?? '',
            headerTooltip: columns?.lbl_receipt_bill_details_bill_no?.column_display_name_1,
            minWidth: 90,
            maxWidth: 100,
            flex: 1,
            field: "bill_number",

            cellRenderer: (params: ICellRendererParams) =>
                linkBillingNumber(params, props?.onHandleBillClick),
            // hide: !columns?.lbl_receipt_bill_details_bill_no?.column_visibility,

        },
        {
            headerName: columns?.lbl_receipt_bill_details_adm_no?.column_display_name_1 ?? '',
            headerTooltip: columns?.lbl_receipt_bill_details_adm_no?.column_display_name_1 ?? '',
            minWidth: 100,
            maxWidth: 150,
            flex: 1,
            field: "admission_no",

            hide: !columns?.lbl_receipt_bill_details_adm_no?.column_visibility,

        },
        {
            headerName: `${columns?.lbl_paid?.column_display_name_1}(₹)`,
            headerTooltip: `${columns?.lbl_paid?.column_display_name_1}(₹)`,
            minWidth: 90,
            maxWidth: 100,
            flex: 1,
            field: "applied_amount",
            hide: !columns?.lbl_paid?.column_visibility,
            cellStyle: { textAlign: "right" },
            valueFormatter: (params) => {
                const val = Number(params.value);
                return isNaN(val) ? '' : val.toFixed(2);
            },

        },
        {
            headerName: `${columns?.lbl_disallow?.column_display_name_1} (₹)`,
            headerTooltip: `${columns?.lbl_disallow?.column_display_name_1} (₹)`,
            minWidth: 80,
            maxWidth: 100,
            flex: 1,
            field: "write_of_amount",
            cellStyle: { textAlign: "right" },
            valueFormatter: (params) => {
                const val = Number(params.value);
                return isNaN(val) ? '' : val.toFixed(2);
            },
            hide: !columns?.lbl_disallow?.column_visibility,

        },
        {
            headerName: `${columns?.lbl_tds?.column_display_name_1}(₹)`,
            headerTooltip: `${columns?.lbl_tds?.column_display_name_1}(₹)`,
            minWidth: 90,
            maxWidth: 100,
            flex: 1,
            field: "tds_in_amount",
            cellStyle: { textAlign: "right" },
            hide: !columns?.lbl_tds?.column_visibility,
            valueFormatter: (params) => {
                const val = Number(params.value);
                return isNaN(val) ? '' : val.toFixed(2);
            },
        },
        {
            headerName: `${columns?.lbl_tax_on_tds?.column_display_name_1}(₹)`,
            headerTooltip: `${columns?.lbl_tax_on_tds?.column_display_name_1}(₹)`,
            minWidth: 100,
            maxWidth: 100,
            flex: 1,
            field: "tds_service_tax_in_amount",
            cellStyle: { textAlign: "right" },
            hide: !columns?.lbl_tax_on_tds?.column_visibility,
            valueFormatter: (params) => {
                const val = Number(params.value);
                return isNaN(val) ? '' : val.toFixed(2);
            },
        },

        {
            headerName: " Sponsor Paid Amt.(₹)",
            headerTooltip: " Sponsor Paid Amount.(₹)",
            minWidth: 120,
            maxWidth: 150,
            flex: 1,
            field: "sponsor_paid_amt",
            cellStyle: { textAlign: "right" },

            valueFormatter: (params) => {
                const val = Number(params.value);
                return isNaN(val) ? '' : val.toFixed(2);
            },
        },

        {
            headerName: "Total Patient Paid Amt.(₹)",
            headerTooltip: "Total Patient Paid Amount(₹)",
            minWidth: 170,
            maxWidth: 170,
            flex: 1,
            field: "patient_paid_amt",
            cellStyle: { textAlign: "right" },
            valueFormatter: (params) => {
                const val = Number(params.value);
                return isNaN(val) ? '' : val.toFixed(2);
            },

        },
        {
            headerName: 'Print',
            headerTooltip: "Print",
            minWidth: 50,
            maxWidth: 70,
            flex: 1,
            field: "print",

            // cellRenderer: (params: ICellRendererParams) =>
            //     linkBillingNumber(params, props?.onHandleBillClick),
            // hide: !columns?.lbl_pending_bill_no?.column_visibility,

        },
    ]);
    return (
        <FormProvider {...formMethods}>
            <LayoutSet1 title={tab_money_receipt_adjustment_sponser_receipt_bill_details?.tab_display_name_1}
                subtitle=""
                widgetIcon={<AccountBalanceWalletIcon sx={{ color: '#007475' }}></AccountBalanceWalletIcon>}
            >
                <Grid container sx={containerSpacing2CSS}>
                    {columns?.txt_receipt_bill_details_search?.column_visibility && (
                        <Grid sm={4} md={4} xs={12}>
                            <InputRF name="txt_receipt_bill_details_search" label={columns?.txt_receipt_bill_details_search?.column_display_name_1}
                            // endDecorator={
                            //     <SelectRF name="ddl_status">
                            //         <Option value={true}>Active</Option>
                            //         <Option value={false}>Inactive</Option>
                            //     </SelectRF>
                            // }
                            >
                            </InputRF>
                        </Grid>
                    )}
                    {columns?.btn_receipt_bill_details_search?.column_visibility && (
                        <Grid sm={2} xs={12} md={2} marginTop={-0.5}>
                            <Stack marginTop={2} spacing={1} direction="row" height={"28px"}>
                                <Button size="sm" title="Search" variant="soft" color="warning"
                                    fullWidth
                                    onClick={handleOnSearchClick}
                                    loading={isCorporatePatientReceiptBillDetailFetching}
                                    startDecorator={<SearchIcon />}>{columns?.btn_receipt_bill_details_search?.column_display_name_1}</Button>
                                <IconButton variant="soft" color="danger" title="Clear" size="sm" onClick={handleOnClearClick}>
                                    <ClearAllIcon></ClearAllIcon>
                                </IconButton>
                            </Stack>
                        </Grid>
                    )}
                    <Grid xs={12} md={12} sm={12}>

                        <Box className="ag-theme-balham" sx={{ minWidth: "100%", height: "calc(100vh - 400px )" }}>
                            <AgGridReact
                                ref={gridRef}
                                rowData={CorporatePatientReceiptBillDetail?.data ?? []}
                                columnDefs={columnDefs}
                                rowSelection={"single"}
                                loading={isCorporatePatientReceiptBillDetailFetching || listLoding}
                                gridOptions={{
                                    theme: agGridThemeAT
                                }}
                                getRowId={(params) => params.data.receipt_bill_id}
                            />
                        </Box>
                    </Grid>
                </Grid>

            </LayoutSet1>
        </FormProvider>
    )
}
export default React.memo(Bms_money_receipt_adjustment_sponser_receipt_bill_details_sgm);

Bms_money_receipt_adjustment_sponser_receipt_bill_details_sgm.displayName = 'Bms_money_receipt_adjustment_sponser_receipt_bill_details_sgm';
