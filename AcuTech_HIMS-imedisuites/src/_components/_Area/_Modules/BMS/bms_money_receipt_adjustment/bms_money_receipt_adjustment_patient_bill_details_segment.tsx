"use client"
import { Box, Button, Grid, IconButton, Link, Stack, Tooltip, Typography } from '@mui/joy';
import { ColDef, ICellRendererParams } from 'ag-grid-community';
import { AgGridReact } from 'ag-grid-react';
import React from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import LayoutSet1 from '../../../../_Layouts/LayoutSet1';
import ToggleButtonGroupRF from '@acutech_lib/ToggleButtonGroupRF';
import InputRF from '@acutech_lib/InputRF';
import SwitchRF from '@acutech_lib/SwitchRF';
import { FormLabelAT } from '@acutech_lib/FormLabelAT';
import SearchIcon from '@mui/icons-material/Search';
import ClearAllIcon from '@mui/icons-material/ClearAll';
import { IMoneyReceiptAdjustmentFormTabDetails } from './Ibms_money_receipt_adjustment';
import { containerSpacing2CSS, CSSbuttonStyle1, CSSTiltle1 } from '@acutech_appearance/customStyle';
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';
import { agGridThemeAT } from '@acutech_appearance/agGridThemes';
import { useQuery } from '@tanstack/react-query';
import { GlobalDateTimeFormat, isParseDateFormatter, numberToMoney } from '@acutech_utils/appConstants';
import { IGetPatientAdjusmentLists } from '@acutech_WEP_FORMS/BMS/bms_money_receipt_adjustmentWEB/Ibms_money_receipt_adjustmentWEB';
import { GetPatientBillDueDetailEP } from '@acutech_WEP_FORMS/BMS/bms_money_receipt_adjustmentWEB/bms_money_receipt_adjustmentWEB';

interface IDefault {
    txt_search_key: string;
    tgl_patient_ipd_opd: string;
    tgl_patient_single_bulk: string;
    swt_only_finalized: boolean;
}

const defaultValue: IDefault = {
    txt_search_key: '',
    tgl_patient_ipd_opd: "IPD",
    tgl_patient_single_bulk: "single",
    swt_only_finalized: true,
}

interface IProps {
    selectedPatientRow?: IGetPatientAdjusmentLists | null
    tab_money_receipt_adjustment_patient_bill_details: IMoneyReceiptAdjustmentFormTabDetails | undefined
    onHandlePatientBillClick?: (BillData: any) => void;
}

const linkPatientBillingNumber = (
    props: ICellRendererParams,
    onHandlePatientBillClick: ((ItemData: any) => void) | undefined,
    setSelectedRow: React.Dispatch<any>
) => {
    const handleClick = () => {
        onHandlePatientBillClick?.(props.data);
        setSelectedRow(props.data?.patient_id);
    };
    return (
        <Link
            onClick={handleClick}
            sx={{ ...CSSbuttonStyle1, fontSize: "sm", cursor: "pointer" }}
        >
            {props?.data?.bill_type === 'IPD' ? props?.data?.admission_number : props?.data?.ssn}
        </Link>
    );
};

const Bms_money_receipt_adjustment_patient_bill_details_segment = (
    {
        ref,
        ...props
    }: IProps & {
        ref?: React.RefObject<unknown>;
    }
) => {
    const tab_money_receipt_adjustment_patient_bill_details = props?.tab_money_receipt_adjustment_patient_bill_details
    const columns = tab_money_receipt_adjustment_patient_bill_details?.columns
    const gridRef = React.useRef<AgGridReact>(null);
    const [selectedRow, setSelectedRow] = React.useState<any>(null);

    const formMethods = useForm<IDefault>({
        defaultValues: defaultValue,
    });

    const {
        watch,
        control,
        getValues,
        reset,
        formState: { isValid: fromIsValid },
    } = formMethods;

    const tglWatch = watch('tgl_patient_single_bulk');
    const billtype = watch('tgl_patient_ipd_opd');
    console.log("selectedPatientRow", props?.selectedPatientRow?.patient_id)
    const {
        data: PatientBillDueDetail,
        refetch: refetchPatientBillDueDetail,
        isFetching: isPatientBillDueDetailFetching,
        isLoading: listLoding,
        isError: isListError,
    } = useQuery({
        queryKey: ["GetPatientBillDueDetail", props?.selectedPatientRow?.patient_id],
        refetchOnWindowFocus: false,
        enabled: Number(props?.selectedPatientRow?.patient_id) > 0,
        queryFn: async () => {
            const vValues = getValues();
            const swt_only_finalized = vValues?.tgl_patient_ipd_opd === 'OPD' ? false : vValues?.swt_only_finalized;
            return await GetPatientBillDueDetailEP(
                '', '', props?.selectedPatientRow?.patient_id ?? '', '', '', vValues?.tgl_patient_ipd_opd ?? '',
                vValues?.txt_search_key ?? '', swt_only_finalized, '', true, 5, 1
            );
        },
        // queryFn: async () => null

    });

    React.useImperativeHandle(
        ref,
        () => ({
            getData: async () => {
                return await refetchPatientBillDueDetail();
            },
        }),
        [refetchPatientBillDueDetail]
    );

    const handleOnClearClick = () => {
        reset(defaultValue);
        refetchPatientBillDueDetail();
    };
    const handleOnSearchClick = () => {
        refetchPatientBillDueDetail();
    };

    const [columnDefs, setColumnDefs] = React.useState<ColDef[]>([
        {
            headerName: columns?.lbl_patient_sl_no?.column_display_name_1 ?? 'Sl No.',
            headerTooltip: "Serial Number",
            minWidth: 20,
            maxWidth: 40,
            flex: 1,
            colId: 'slNoCol',
            sortable: false,
            filter: false,
            valueGetter: "node.rowIndex + 1",
            checkboxSelection: tglWatch === "bulk",
            cellStyle: { paddingLeft: 0, paddingRight: 0 },
        },
        {
            headerName: columns?.lbl_patient_bill_date?.column_display_name_1 ?? '',
            headerTooltip: columns?.lbl_patient_bill_date?.column_display_name_1 ?? '',
            minWidth: 100,
            maxWidth: 150,
            flex: 1,
            field: "w_billing_date",
            valueFormatter: (params: any) =>
                params.value
                    ? isParseDateFormatter(params.value, GlobalDateTimeFormat())
                    : "",
            cellStyle: { paddingLeft: 0, paddingRight: 0 },
        },
        {
            headerName: columns?.lbl_patient_bill_no?.column_display_name_1 ?? '',
            headerTooltip: columns?.lbl_patient_bill_no?.column_display_name_1 ?? '',
            minWidth: 100,
            maxWidth: 150,
            flex: 1,
            field: "billing_number_actual",
            cellStyle: { paddingLeft: 0, paddingRight: 0 },
        },
        {
            headerName: columns?.lbl_patient_admission_no?.column_display_name_1 ?? '',
            headerTooltip: "Admission Number",
            minWidth: 80,
            maxWidth: 170,
            flex: 1,
            field: "admission_number",
            cellStyle: { paddingLeft: 0, paddingRight: 0 },
            cellRenderer: (params: ICellRendererParams) =>
                linkPatientBillingNumber(params, props?.onHandlePatientBillClick, setSelectedRow),
            hide: !columns?.lbl_patient_admission_no?.column_visibility,
        },
        {
            headerName: `${columns?.lbl_patient_bill_patient_name?.column_display_name_1 ?? ''}`,
            headerTooltip: `${columns?.lbl_patient_bill_patient_name?.column_display_name_1 ?? ''}`,
            minWidth: 120,
            maxWidth: 200,
            flex: 1,
            field: "patient_name",
            cellStyle: { paddingLeft: 0, paddingRight: 0 },
        },
        {
            headerName: `${columns?.lbl_payable_amount?.column_display_name_1 ?? ''}(₹)`,
            headerTooltip: `${columns?.lbl_payable_amount?.column_display_name_1 ?? ''}(₹)`,
            minWidth: 70,
            maxWidth: 100,
            flex: 1,
            field: "total_bill_amt",
            cellStyle: { paddingLeft: 0, paddingRight: 0, textAlign: "right" },
            valueFormatter: (params) => {
                const val = Number(params.value);
                return isNaN(val) ? '' : val.toFixed(2);
            },
        },
        {
            headerName: `${columns?.lbl_patient_paid_amt?.column_display_name_1 ?? ''}(₹)`,
            headerTooltip: `${columns?.lbl_patient_paid_amt?.column_display_name_1 ?? ''}(₹)`,
            minWidth: 70,
            maxWidth: 100,
            flex: 1,
            field: "patient_paid_amt",
            cellStyle: { paddingLeft: 0, paddingRight: 0, textAlign: "right" },
            valueFormatter: (params) => {
                const val = Number(params.value);
                return isNaN(val) ? '' : val.toFixed(2);
            },
        },
        {
            headerName: `${columns?.lbl_patient_dues_amt?.column_display_name_1 ?? ''}(₹)`,
            headerTooltip: `${columns?.lbl_patient_dues_amt?.column_display_name_1 ?? ''}(₹)`,
            minWidth: 70,
            maxWidth: 100,
            flex: 1,
            field: "dues_amount",
            cellStyle: { paddingLeft: 0, paddingRight: 0, textAlign: "right" },
            valueFormatter: (params) => {
                const val = Number(params.value);
                return isNaN(val) ? '' : val.toFixed(2);
            },
        },
    ]);

    const totalDuesAmount = React.useMemo(() => {
        const total = (
            PatientBillDueDetail?.data ??
            [])
            .reduce((sum: number, item: { dues_amount: number }) => sum + Number(item?.dues_amount || 0), 0);
        return total.toFixed(2);
    }, [
        PatientBillDueDetail?.data
    ]);

    return (
        <FormProvider {...formMethods}>
            <LayoutSet1 title={tab_money_receipt_adjustment_patient_bill_details?.tab_display_name_1}
                widgetIcon={<AccountBalanceWalletIcon sx={{ color: '#007475' }}></AccountBalanceWalletIcon>}
                subtitle={<>
                    <Typography>
                        <Tooltip arrow title={"Count"}>
                            <span>Count :{
                                PatientBillDueDetail?.data?.length ??
                                0}</span>
                        </Tooltip>
                        {props?.selectedPatientRow?.patient_name && (
                            <>
                                {" | "}
                                <Tooltip arrow title={"Patient Name"}>
                                    <span>{props?.selectedPatientRow?.patient_name}</span>
                                </Tooltip>
                            </>
                        )}
                    </Typography>
                </>}
                toolbar={
                    columns?.lbl_patient_bill_balance_amt?.column_visibility && (
                        <Stack direction={"row"} spacing={0.2} alignItems={"center"}>
                            <Typography sx={{ ...CSSTiltle1 }}>
                                {columns?.lbl_patient_bill_balance_amt?.column_display_name_1 ?? "Dues"} :
                            </Typography>
                            <Typography sx={{ ...CSSTiltle1 }}>{0}
                                {/* {numberToMoney(totalDuesAmount, true, 0, 0) || 0} */}
                            </Typography>
                        </Stack>
                    )
                }
            >
                <Grid container sx={containerSpacing2CSS}>
                    {columns?.tgl_patient_ipd_opd?.column_visibility && (
                        <Grid xs={1.7}>
                            <ToggleButtonGroupRF name={"tgl_patient_ipd_opd"} variant={"soft"} color="primary"
                                label={columns?.tgl_patient_ipd_opd?.column_display_name_1}>
                                <Button size="sm" value="IPD">IPD</Button>
                                <Button size="sm" value="OPD">OPD</Button>
                            </ToggleButtonGroupRF>
                        </Grid>
                    )}
                    {columns?.tgl_patient_single_bulk?.column_visibility && (
                        <Grid xs={2} marginTop={1.5}>
                            <ToggleButtonGroupRF name={"tgl_patient_single_bulk"} label={null} variant={"soft"} color="primary">
                                <Button size="sm" value="single">Single</Button>
                                <Button size="sm" value="bulk">Bulk</Button>
                            </ToggleButtonGroupRF>
                        </Grid>
                    )}
                    {columns?.swt_only_finalized?.column_visibility && billtype === "IPD" && (
                        <Grid sm={1.5} marginTop={0.5}>
                            <Stack direction={"column"} sx={{ display: "flex" }}>
                                <FormLabelAT>{columns?.swt_only_finalized?.column_display_name_1}</FormLabelAT>
                                <SwitchRF sx={{ display: "flex", alignSelf: "start" }} size="sm"
                                    name="swt_only_finalized" />
                            </Stack>
                        </Grid>
                    )}
                    {(columns?.txt_search_key?.column_visibility ?? true) && (
                        <Grid xs={12} sm={4.5} md={4.5}>
                            <InputRF
                                name="txt_search_key"
                                label={columns?.txt_search_key?.column_display_name_1 ?? "Search"}
                                type="text"
                            ></InputRF>
                        </Grid>
                    )}
                    <Grid xs={12} md={1.5} sm={1.5}>
                        <Stack marginTop={1.5} spacing={0.5} direction="row" height={"28px"}>
                            <Button size="sm" title="Search" variant="soft" color="warning"
                                onClick={handleOnSearchClick}
                                loading={isPatientBillDueDetailFetching}
                                startDecorator={<SearchIcon />}
                                fullWidth>
                                Search
                            </Button>
                            <IconButton
                                variant="soft"
                                color="danger"
                                title="Clear"
                                onClick={handleOnClearClick}
                                size="sm"
                            >
                                <ClearAllIcon></ClearAllIcon>
                            </IconButton>
                        </Stack>
                    </Grid>
                </Grid>

                <Grid sm={12} md={12} xs={12}>
                    <Box className="ag-theme-balham" sx={{ minWidth: "100%", height: "calc(100vh - 300px )" }}>
                        <AgGridReact
                            ref={gridRef}
                            rowData={PatientBillDueDetail?.data ?? []}
                            columnDefs={columnDefs}
                            getRowId={(params) => String(params.data.patient_id)}
                            rowSelection={tglWatch === "bulk" ? "multiple" : "single"}
                            rowClassRules={{
                                'selected-row': (params) => params.data?.patient_id === selectedRow,
                            }}
                            loading={isPatientBillDueDetailFetching || listLoding}
                            gridOptions={{
                                theme: agGridThemeAT
                            }}
                        />
                    </Box>
                </Grid>
            </LayoutSet1>
        </FormProvider>
    );
};

export default React.memo(Bms_money_receipt_adjustment_patient_bill_details_segment);
Bms_money_receipt_adjustment_patient_bill_details_segment.displayName = "Bms_money_receipt_adjustment_patient_bill_details_segment";