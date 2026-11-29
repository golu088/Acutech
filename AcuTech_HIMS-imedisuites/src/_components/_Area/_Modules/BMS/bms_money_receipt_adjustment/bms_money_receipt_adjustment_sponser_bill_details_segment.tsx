"use client"
import { Box, Button, Grid, IconButton, Link, Stack, Tooltip, Typography } from '@mui/joy';
import { ColDef, ICellRendererParams } from 'ag-grid-community';
import { AgGridReact } from 'ag-grid-react';
import React from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import LayoutSet1 from '../../../../_Layouts/LayoutSet1';
import { FormLabelAT } from '@acutech_lib/FormLabelAT';
import ToggleButtonGroupRF from '@acutech_lib/ToggleButtonGroupRF';
import InputRF from '@acutech_lib/InputRF';
import SearchIcon from '@mui/icons-material/Search';
import ClearAllIcon from '@mui/icons-material/ClearAll';
import { containerSpacing2CSS, CSSbuttonStyle1, CSSSubTiltle1, CSSTiltle1 } from '@acutech_appearance/customStyle';
import SwitchRF from '@acutech_lib/SwitchRF';
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';
import { IMoneyReceiptAdjustmentFormTabDetails } from './Ibms_money_receipt_adjustment';
import { agGridThemeAT } from '@acutech_appearance/agGridThemes';
import { GetCorporatePatientDueDetailEP } from '@acutech_WEP_FORMS/BMS/bms_billing_linesWEB/bms_billing_linesWEB';
import { useQuery } from '@tanstack/react-query';
import { AdjustmentItem } from './bms_money_receipt_adjustment_sponser_list_segment';
import { GlobalDateTimeFormat, isParseDateFormatter, numberToMoney } from '@acutech_utils/appConstants';
interface IDefault {
    txt_bill_details_search: string;
    tgl_ipd_opd: string;
    tgl_single_bulk: string;
    swt_only_finalized: boolean;
}

const defaultValue: IDefault = {
    txt_bill_details_search: '',
    tgl_ipd_opd: "IPD",
    tgl_single_bulk: "single",
    swt_only_finalized: true
}

interface IProps {
    SelectedItemData?: AdjustmentItem | null
    tab_money_receipt_adjustment_sponser_bill_details: IMoneyReceiptAdjustmentFormTabDetails | undefined;
    onHandleBillClick: (BillData: any) => void;
}

const linkBillingNumber = (
    props: ICellRendererParams,
    onHandleBillClick: (ItemData: AdjustmentItem) => void,
    setSelectedRow: React.Dispatch<any>

) => {
    const handleClick = () => {
        onHandleBillClick(props.data);
        setSelectedRow(props.data?.patient_id)
        // props.node.setSelected(true);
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
        >{props?.data?.bill_type === 'IPD' && (
            <Button
                variant="plain"
                size="sm"
                sx={{ ...CSSbuttonStyle1 }}
            >
                {props?.data?.admission_number}
            </Button>
        )}
            {props?.data?.bill_type === 'OPD' && (
                <Button
                    variant="plain"
                    size="sm"
                    sx={{ ...CSSbuttonStyle1 }}
                >
                    {props?.data?.ssn}
                </Button>
            )}


        </Box>
    );
};
const Bms_money_receipt_adjustment_sponser_bill_details_segment = (
    {
        ref,
        ...props
    }: IProps & {
        ref?: React.RefObject<unknown>;
    }
) => {
    const tab_money_receipt_adjustment_sponser_bill_details = props?.tab_money_receipt_adjustment_sponser_bill_details
    const columns = tab_money_receipt_adjustment_sponser_bill_details?.columns
    const gridRef = React.useRef<AgGridReact>(null);
    const [selectedRow, setSelectedRow] = React.useState<any>(null);
    console.log("selectedRow", selectedRow)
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


    const tglWatch = watch('tgl_single_bulk');
    const billtype = watch("tgl_ipd_opd")
    const {
        data: CorporatePatientDueDetail,
        refetch: refetchCorporatePatientDueDetail,
        isFetching: isCorporatePatientDueDetailFetching,
        isLoading: listLoding,
        isError: isListError,
    } = useQuery({
        queryKey: ["GetCorporatePatientDueDetail", props?.SelectedItemData?.billing_customer_id, props?.SelectedItemData?.billing_customer_location_id],
        refetchOnWindowFocus: false,
        enabled: Number(props?.SelectedItemData?.billing_customer_id) > 0,
        queryFn: async () => {
            const vValues = getValues();
            const swt_only_finalized = vValues?.tgl_ipd_opd === 'OPD' ? false : vValues?.swt_only_finalized;
            return await GetCorporatePatientDueDetailEP(
                '', '', props?.SelectedItemData?.billing_customer_id ?? '', props?.SelectedItemData?.billing_customer_location_id ?? '', '', '', vValues?.tgl_ipd_opd ?? '',
                vValues?.txt_bill_details_search ?? '', swt_only_finalized, '', true, 5, 1
            );
        },
    });

    React.useImperativeHandle(
        ref,
        () => ({
            getData: async () => {
                return await refetchCorporatePatientDueDetail();
            },
        }),
        [refetchCorporatePatientDueDetail]
    );

    const handleOnClearClick = () => {
        reset(defaultValue);
        refetchCorporatePatientDueDetail();
    };
    const handleOnSearchClick = () => {
        refetchCorporatePatientDueDetail();
    };
    // const columnDefs = React.useMemo(() => [
    const [columnDefs, setColumnDefs] = React.useState<ColDef[]>([
        {
            headerName: `Sl No.`,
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
            headerName: columns?.lbl_bill_date?.column_display_name_1 ?? '',
            headerTooltip: columns?.lbl_bill_date?.column_display_name_1 ?? '',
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
            headerName: columns?.lbl_bill_no?.column_display_name_1 ?? '',
            headerTooltip: columns?.lbl_bill_no?.column_display_name_1 ?? '',
            minWidth: 100,
            maxWidth: 150,
            flex: 1,
            field: "billing_number_actual",

            cellStyle: { paddingLeft: 0, paddingRight: 0 },


        },
        {
            headerName: columns?.lbl_adm_no?.column_display_name_1 ?? '',
            headerTooltip: "Admission Number",
            minWidth: 80,
            maxWidth: 170,
            flex: 1,
            field: "admission_number",
            cellStyle: { paddingLeft: 0, paddingRight: 0 },
            cellRenderer: (params: ICellRendererParams) =>
                linkBillingNumber(params, props?.onHandleBillClick, setSelectedRow),
            hide: !columns?.lbl_adm_no?.column_visibility,

        },
        {
            headerName: `${columns?.lbl_patient_name?.column_display_name_1}`,
            headerTooltip: `${columns?.lbl_patient_name?.column_display_name_1}`,
            minWidth: 120,
            maxWidth: 200,
            flex: 1,
            field: "patient_name",
            cellStyle: { paddingLeft: 0, paddingRight: 0 },


        },
        {
            headerName: `${columns?.lbl_payable_amount?.column_display_name_1}(₹)`,
            headerTooltip: `${columns?.lbl_payable_amount?.column_display_name_1}(₹)`,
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
            headerName: `${columns?.lbl_dues_amount?.column_display_name_1}(₹)`,
            headerTooltip: `${columns?.lbl_dues_amount?.column_display_name_1}(₹)`,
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

        {
            headerName: "Sponsor Paid Amt.(₹)",
            headerTooltip: "Sponsor Paid Amount(₹)",
            minWidth: 70,
            maxWidth: 100,
            flex: 1,
            field: "sponsor_paid_amt",
            cellStyle: { paddingLeft: 0, paddingRight: 0, textAlign: "right" },
            valueFormatter: (params) => {
                const val = Number(params.value);
                return isNaN(val) ? '' : val.toFixed(2);
            },

        },

        {
            headerName: "Patient Paid Amt.(₹)",
            headerTooltip: "Patient Paid Amount(₹)",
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
    ]);
    // ], [tglWatch, columns, props?.onHandleBillClick]);

    const totalDuesAmount = React.useMemo(() => {
        const total = (CorporatePatientDueDetail?.data ?? [])
            .reduce((sum: number, item: { dues_amount: number }) => sum + Number(item?.dues_amount || 0), 0);

        return total.toFixed(2);
    }, [CorporatePatientDueDetail?.data]);
    return (
        <FormProvider {...formMethods}>
            <LayoutSet1 title={tab_money_receipt_adjustment_sponser_bill_details?.tab_display_name_1}
                widgetIcon={<AccountBalanceWalletIcon sx={{ color: '#007475' }}></AccountBalanceWalletIcon>}
                subtitle={<>
                    <Typography>

                        <Tooltip arrow title={"Count"}>
                            <span>Count :{CorporatePatientDueDetail?.data?.length ?? 0}</span>
                        </Tooltip>

                        {props?.SelectedItemData?.customer_name && (
                            <>
                                {" | "}
                                <Tooltip arrow title={"Customer Name"}>
                                    <span>{props?.SelectedItemData?.customer_name}</span>
                                </Tooltip></>
                        )}
                        {props?.SelectedItemData?.customer_code && (
                            <>
                                {" | "}
                                <Tooltip arrow title={"Customer Code"}>
                                    <span>{props?.SelectedItemData?.customer_code}</span>
                                </Tooltip>
                            </>
                        )}

                    </Typography></>
                }
                toolbar={

                    <Stack direction={"row"} spacing={0.2} alignItems={"center"}>
                        <Typography sx={{
                            ...CSSTiltle1,
                            // color: "red" 
                        }}>Dues :</Typography>
                        <Typography sx={{
                            ...CSSTiltle1,
                            // color: "red" 
                        }}>  {numberToMoney(totalDuesAmount, true, 0, 0) || 0}
                        </Typography>
                    </Stack>
                }
            >
                <Grid container sx={containerSpacing2CSS} >
                    {columns?.tgl_ipd_opd?.column_visibility && (
                        <Grid xs={1.7}>
                            <ToggleButtonGroupRF name={"tgl_ipd_opd"} variant={"soft"} color="primary"
                                label="Bill Type">
                                {columns?.btn_ipd?.column_visibility && (
                                    <Button size="sm" value="IPD">
                                        {columns?.btn_ipd?.column_display_name_1}
                                    </Button>
                                )}
                                {columns?.btn_opd?.column_visibility && (
                                    <Button size="sm" value="OPD" >
                                        {columns?.btn_opd?.column_display_name_1}
                                    </Button>
                                )}
                            </ToggleButtonGroupRF>
                        </Grid>)}
                    <Grid xs={2} marginTop={1.5}>
                        {columns?.tgl_single_bulk?.column_visibility && (
                            <ToggleButtonGroupRF name={"tgl_single_bulk"} label={null} variant={"soft"} color="primary" >
                                {columns?.btn_single?.column_visibility && (
                                    <Button size="sm" value="single">
                                        {columns?.btn_single?.column_display_name_1}
                                    </Button>
                                )}
                                {columns?.btn_single?.column_visibility && (
                                    <Button size="sm" value="bulk" disabled>
                                        {columns?.btn_bulk?.column_display_name_1}
                                    </Button>
                                )}
                            </ToggleButtonGroupRF>
                        )}
                    </Grid>


                    {columns?.swt_only_finalized?.column_visibility && billtype === "IPD" && (
                        <Grid sm={1.5} marginTop={0.5}>
                            <Stack direction={"column"} sx={{ display: "flex" }}>
                                <FormLabelAT>{columns?.swt_only_finalized?.column_display_name_1}</FormLabelAT>
                                <SwitchRF sx={{ display: "flex", alignSelf: "start" }} size="sm"
                                    name="swt_only_finalized" />
                            </Stack>
                        </Grid>
                    )}
                    {columns?.txt_bill_details_search?.column_visibility && (
                        <Grid xs={12} sm={4.5} md={4.5}>
                            <InputRF
                                // fullWidth
                                name="txt_bill_details_search"
                                label={columns?.txt_bill_details_search?.column_display_name_1}
                                type="text"
                            ></InputRF>
                        </Grid>
                    )}
                    {columns?.btn_bill_details_search?.column_visibility && (
                        <Grid xs={12} md={1.5} sm={1.5}>
                            <Stack marginTop={1.5} spacing={0.5} direction="row" height={"28px"}>
                                <Button size="sm" title="Search" variant="soft" color="warning"
                                    onClick={handleOnSearchClick}
                                    loading={isCorporatePatientDueDetailFetching}
                                    startDecorator={<SearchIcon />}
                                    fullWidth>
                                    {columns?.btn_bill_details_search?.column_display_name_1}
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
                    )}
                </Grid>

                <Grid sm={12} md={12} xs={12}>
                    <Box className="ag-theme-balham" sx={{ minWidth: "100%", height: "calc(100vh - 440px )" }}>
                        <AgGridReact
                            ref={gridRef}
                            rowData={CorporatePatientDueDetail?.data ?? []}
                            columnDefs={columnDefs}
                            getRowId={(params) => String(params.data.patient_id)}
                            rowSelection="single"
                            rowClassRules={{
                                'selected-row': (params) =>
                                    params.data?.patient_id === selectedRow,
                            }}
                            // rowSelection={tglWatch === "bulk" ? "multiple" : "single"}
                            // onSelectionChanged={(event) => {
                            //     const selectedNodes = event.api.getSelectedNodes();
                            //     const selectedData = selectedNodes.map(node => node.data);
                            //     setSelectedRow(selectedData[0] || null);
                            // }}
                            loading={isCorporatePatientDueDetailFetching || listLoding}
                            gridOptions={{
                                theme: agGridThemeAT
                            }}
                        />
                    </Box>
                </Grid>
            </LayoutSet1>
        </FormProvider >
    );
};

export default React.memo(Bms_money_receipt_adjustment_sponser_bill_details_segment);
Bms_money_receipt_adjustment_sponser_bill_details_segment.displayName = "Bms_money_receipt_adjustment_sponser_bill_details_segment";
