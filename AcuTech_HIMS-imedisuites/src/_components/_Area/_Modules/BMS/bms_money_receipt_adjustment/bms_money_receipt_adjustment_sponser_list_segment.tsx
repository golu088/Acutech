import React from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import LayoutSet1 from '../../../../_Layouts/LayoutSet1';
import { Button, Grid, IconButton, Stack, Box, Typography, Tooltip } from '@mui/joy';
import { containerSpacing2CSS, CSSbuttonStyle1, CSSSubTiltle1, CSSTiltle1 } from '@acutech_appearance/customStyle';
import InputRF from '@acutech_lib/InputRF';
import SearchIcon from '@mui/icons-material/Search';
import ClearAllIcon from '@mui/icons-material/ClearAll';
import DatePickerRF from '@acutech_lib/DatePickerRF';
import { IMoneyReceiptAdjustmentFormTabDetails } from './Ibms_money_receipt_adjustment';
import ListIcon from '@mui/icons-material/List';
import { useQuery } from '@tanstack/react-query';
import { GetCorporateReciptAmountListEP } from '@acutech_WEP_FORMS/BMS/bms_billing_linesWEB/bms_billing_linesWEB';
import { format } from 'date-fns';
import { AgGridReact } from 'ag-grid-react';
import { agGridThemeAT } from '@acutech_appearance/agGridThemes';
import { ColDef, ICellRendererParams } from 'ag-grid-community';
import SwitchRF from '@acutech_lib/SwitchRF';
interface IProps {
    tab_money_receipt_adjustment_sponser_list: IMoneyReceiptAdjustmentFormTabDetails | undefined;
    onHandleItemClick: (ItemData: AdjustmentItem) => void
}
export type AdjustmentItem = {
    receipt_id: number,
    receipt_date: string,
    receipt_number: string,
    instrument_number: string
    receipt_amount: string,
    receipt_type: string,
    billing_customer_location_id: number | null,
    billing_customer_id: number | null,
    customer_name: string,
    customer_code: string
};


interface IData {
    txt_search_key: string;
    ddl_status: boolean;
    dt_from_date: Date | null;
    dt_to_date: Date | null;
    swt_onaccount: boolean;
}
const initValues: IData = {
    txt_search_key: "",
    ddl_status: true,
    // dt_from_date: new Date(
    //     new Date().getFullYear(),
    //     new Date().getMonth(),
    //     new Date().getDate() - 15,
    //     0,
    //     1,
    //     0,
    //     0
    // ),
    dt_from_date: new Date(),
    dt_to_date: new Date(),
    swt_onaccount: false
};
const linkBillingNumber = (
    props: ICellRendererParams,
    onHandleItemClick: (ItemData: AdjustmentItem) => void,
    setSelectedId: React.Dispatch<React.SetStateAction<number | null>>,

) => {
    const handleClick = () => {
        onHandleItemClick(props.data);
        setSelectedId(props.data?.receipt_id);
    };
    return (
        <Box
            sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "start",
                justifyContent: "start",
                gap: 0.1,
                textAlign: "start",
                cursor: "pointer",
                height: "100%",
                width: "100%",
            }}
            onClick={handleClick}
        >

            <Box
                sx={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "start",
                    justifyContent: "start",
                    gap: 0.1,
                    textAlign: "start",
                }}
            >
                <Typography sx={{ ...CSSTiltle1 }} >
                    {props?.data?.receipt_number}
                </Typography>
                <Button
                    variant="plain"
                    size="sm"
                    sx={{ ...CSSbuttonStyle1 }}
                // onClick={() => {
                //     setSelectedData(props.data);
                //     setSelectedIndex(props.data?.Patient_id);
                // }}
                >
                    {props?.data?.receipt_date}
                </Button>


            </Box>


        </Box>
    );
};
const customerDetailsRenderer = (props: ICellRendererParams) => (

    <Box
        sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "start",
            justifyContent: "start",
            gap: 0.1,
            textAlign: "start",
        }}
    >
        <Typography sx={{ ...CSSTiltle1 }} >
            {props?.data?.customer_code ?? ''}
        </Typography>
        {props?.data?.customer_name && (
            <Typography
                // color="danger"
                // lineHeight={0.5}
                sx={{ ...CSSSubTiltle1 }}
            >
                {props?.data?.customer_name ?? ""}

            </Typography>)}
    </Box>
);
const Bms_money_receipt_adjustment_sponser_list_segment = (props: IProps) => {
    const gridRef = React.useRef<AgGridReact>(null);
    const [selectedId, setSelectedId] = React.useState<number | null>(null);
    const tab_money_receipt_adjustment_sponser_list = props?.tab_money_receipt_adjustment_sponser_list
    const columns = tab_money_receipt_adjustment_sponser_list?.columns
    const formMethods = useForm({
        mode: "onBlur",
        defaultValues: initValues,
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
    const {
        data: CorporateReciptAmountList,
        refetch: refetchCorporateReciptAmountList,
        isFetching: isReciptAmountListFetching,
        isLoading: listLoding,
        isError: isListError,
    } = useQuery({
        queryKey: ["GetCorporateReciptAmountList"],
        refetchOnWindowFocus: false,
        queryFn: async () => {
            const vValues = getValues();
            const json_filter = { "swt_onaccount": vValues?.swt_onaccount }

            return await GetCorporateReciptAmountListEP(
                format(vValues.dt_from_date as Date, 'yyyy-MM-dd HH:mm:ss') || '',
                format(vValues.dt_to_date as Date, 'yyyy-MM-dd HH:mm:ss') || '', '', '', '', '', '',
                vValues?.txt_search_key, JSON.stringify(json_filter) ?? '', true, 5, 1
            );
        },
    });

    const handleOnClearClick = () => {
        reset(initValues);
        refetchCorporateReciptAmountList();
    };
    const handleOnSearchClick = () => {
        refetchCorporateReciptAmountList();
    };
    const [columnDefs, setColumnDefs] = React.useState<ColDef[]>([
        {
            headerName: `Sl No.`,
            headerTooltip: "Serial Number",
            minWidth: 35,
            maxWidth: 100,
            flex: 1,
            colId: 'slNoCol',
            sortable: false,
            filter: false,
            valueGetter: ({ node }) => (node?.rowIndex ?? -1) + 1,
            cellStyle: { textAlign: "center" },
        },
        {
            headerName: `Receipt Date No.`,
            headerTooltip: "Receipt Date/Receipt Number",
            minWidth: 110,
            maxWidth: 270,
            flex: 1,
            field: "receipt_date",
            sortable: true,
            comparator: (a, b) => (a || "").localeCompare(b || ""),

            cellRenderer: (params: ICellRendererParams) =>
                linkBillingNumber(params, props?.onHandleItemClick, setSelectedId),

        },

        {
            headerName: `Company Name`,
            headerTooltip: "Company Name",
            minWidth: 180,
            maxWidth: 200,
            flex: 1,
            field: "customer_name",
            cellRenderer: (params: ICellRendererParams) => customerDetailsRenderer(params),

            sortable: true,
            comparator: (a, b) => (a || "").localeCompare(b || ""),
        },
        {
            headerName: `Receipt Amount(₹)`,
            headerTooltip: "Receipt Amount(₹)",
            minWidth: 100,
            maxWidth: 200,
            flex: 1,
            field: "receipt_amount",
            cellStyle: { textAlign: "right" },
            valueFormatter: (params) => {
                const val = Number(params.value);
                return isNaN(val) ? '' : val.toFixed(2);
            },
            sortable: true,
            comparator: (a, b) => (a || "").localeCompare(b || ""),
        },
        {
            headerName: `OnAccount Amount (₹)`,
            headerTooltip: "OnAccount Amount (₹)",
            minWidth: 100,
            maxWidth: 200,
            flex: 1,
            field: "on_account_amount",
            cellStyle: { textAlign: "right" },
            valueFormatter: (params) => {
                const val = Number(params.value);
                return isNaN(val) ? '' : val.toFixed(2);
            },
            sortable: true,
            comparator: (a, b) => (a || "").localeCompare(b || ""),
        },
    ]);
    const getRowId = React.useCallback((params: any) => {
        return String(params.data.receipt_id);
    }, []);
    return (
        <FormProvider {...formMethods}>
            <LayoutSet1 title={tab_money_receipt_adjustment_sponser_list?.tab_display_name_1}
                subtitle=""

                widgetIcon={<ListIcon sx={{ color: '#007475' }}></ListIcon>}>
                <Grid container sx={containerSpacing2CSS}>
                    {columns?.dt_from_date?.column_visibility && (
                        <Grid xs={6} sm={6} md={6}>
                            <DatePickerRF
                                label={columns?.dt_from_date?.column_display_name_1}
                                name="dt_from_date"
                                format="dd/MM/yyyy"
                                inputFormat="dd/MM/yyyy"
                                formControlSx={{ width: '100%' }}
                            />
                        </Grid>
                    )}
                    {columns?.dt_to_date?.column_visibility && (
                        <Grid xs={6} sm={6} md={6}>
                            <DatePickerRF
                                label={columns?.dt_to_date?.column_display_name_1}
                                name="dt_to_date"
                                format="dd/MM/yyyy"
                                inputFormat="dd/MM/yyyy"
                                formControlSx={{ width: '100%' }}
                            />
                        </Grid>
                    )}
                    {columns?.txt_search_key?.column_visibility && (
                        <Tooltip arrow title='OnAccount Amount (₹) > 0'>
                            <Grid sm={3} xs={3} marginTop={1.5}>
                                <SwitchRF name="swt_onaccount" size='sm'></SwitchRF>
                            </Grid></Tooltip>
                    )}
                    {columns?.txt_search_key?.column_visibility && (
                        <Grid sm={5} xs={5}>
                            <InputRF name="txt_search_key" label={columns?.txt_search_key?.column_display_name_1}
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
                    {columns?.btn_search?.column_visibility && (
                        <Grid sm={4} xs={12} md={4} sx={{ marginTop: 1.5 }}>
                            <Stack sx={{ flexDirection: "row", justifyContent: "space-between", columnGap: 1 }}>
                                <Button size="sm" title="Search" variant="soft" color="warning"
                                    onClick={handleOnSearchClick}
                                    loading={isReciptAmountListFetching}
                                    sx={{ flexGrow: 1 }}
                                    startDecorator={<SearchIcon />}>{columns?.btn_search?.column_display_name_1}</Button>
                                <IconButton variant="soft" color="danger" title="Clear" size="sm" onClick={handleOnClearClick}>
                                    <ClearAllIcon></ClearAllIcon>
                                </IconButton>
                            </Stack>
                        </Grid>
                    )}
                    <Grid xs={12}>  <Box
                        className="ag-theme-balham"
                        sx={{
                            height: "calc(100vh - 470px )"
                        }}
                    >
                        <AgGridReact
                            ref={gridRef}
                            rowData={CorporateReciptAmountList?.data || []}
                            columnDefs={columnDefs}
                            rowSelection="single"
                            gridOptions={{ theme: agGridThemeAT, }}
                            // context={{ props?.onHandleItemClick }}
                            loading={isReciptAmountListFetching || listLoding}
                            defaultColDef={{ sortable: true, }}
                            tooltipShowDelay={0}
                            tooltipHideDelay={2000}
                            getRowId={(params) => String(params.data.receipt_id)}

                            rowClassRules={{
                                'selected-row': (params) =>
                                    params.data?.receipt_id === selectedId,
                            }}
                            // getRowId={(p) => String(p.data?.billing_date ?? p.data?.collection_status ?? p.data?.bill_type ?? p.data?.requisition_date ?? p.data?.patient_name)}
                            onSortChanged={(e) => e.api.refreshCells({ columns: ['slNoCol'], force: true })}
                            onFilterChanged={(e) => e.api.refreshCells({ columns: ['slNoCol'], force: true })}
                        />

                    </Box>
                    </Grid>
                </Grid>

            </LayoutSet1>
        </FormProvider>
    )
}
export default React.memo(Bms_money_receipt_adjustment_sponser_list_segment);

Bms_money_receipt_adjustment_sponser_list_segment.displayName = 'Bms_money_receipt_adjustment_sponser_list_segment';
