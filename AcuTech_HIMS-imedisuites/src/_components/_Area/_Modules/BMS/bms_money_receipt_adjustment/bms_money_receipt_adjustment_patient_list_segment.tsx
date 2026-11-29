import React from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import LayoutSet1 from '../../../../_Layouts/LayoutSet1';
import { Button, Grid, IconButton, Stack, Box } from '@mui/joy';
import { containerSpacing2CSS } from '@acutech_appearance/customStyle';
import InputRF from '@acutech_lib/InputRF';
import SearchIcon from '@mui/icons-material/Search';
import ClearAllIcon from '@mui/icons-material/ClearAll';
import DatePickerRF from '@acutech_lib/DatePickerRF';
import { IMoneyReceiptAdjustmentFormTabDetails } from './Ibms_money_receipt_adjustment';
import ListIcon from '@mui/icons-material/List';
import SwitchRF from '@acutech_lib/SwitchRF';
import { AgGridReact } from 'ag-grid-react';
import { ColDef, ICellRendererParams, ILoadingCellRendererParams, ITooltipParams } from 'ag-grid-community';
import { agGridThemeAT } from '@acutech_appearance/agGridThemes';
import { useQuery } from '@tanstack/react-query';
import { format } from 'date-fns';
import { GetPatientAdjusmentListsEP } from '@acutech_WEP_FORMS/BMS/bms_money_receipt_adjustmentWEB/bms_money_receipt_adjustmentWEB';
import { IGetPatientAdjusmentLists } from '@acutech_WEP_FORMS/BMS/bms_money_receipt_adjustmentWEB/Ibms_money_receipt_adjustmentWEB';

type AdjustmentItem = {
    sl: number;
    reg_no: number | string;
    patient_name: string;
    age_gender: string;
    balance_amount: number;
};

interface IProps {
    tab_money_receipt_adjustment_patient_list: IMoneyReceiptAdjustmentFormTabDetails | undefined;
    onHandlePatientClick: (PatientData: IGetPatientAdjusmentLists) => void
}
interface IData {
    txt_search_key: string;
    dt_patient_adjustment_list_from_date: Date | null;
    dt_patient_adjustment_list_to_date: Date | null;
    txt_balance_amt: string;
    swt_between_all: boolean;
}
const initValues: IData = {
    txt_search_key: "",
    txt_balance_amt: "1",
    dt_patient_adjustment_list_from_date: new Date(),
    dt_patient_adjustment_list_to_date: new Date(),
    swt_between_all: false
};

const RegNoCellRenderer = (
    params: ICellRendererParams,
    onHandlePatientClick: (PatientData: IGetPatientAdjusmentLists) => void
) => {
    return (
        <span title="Click To Select this Patient."
            style={{
                display: "block",
                width: "100%",
                color: "#008080",
                cursor: "pointer",
            }}
            onClick={() => onHandlePatientClick(params.data)}
        >
            {params.value}
        </span>
    );
};

const Bms_money_receipt_adjustment_patient_list_segment = (props: IProps) => {
    const tab_money_receipt_adjustment_patient_list = props?.tab_money_receipt_adjustment_patient_list;
    const columns = tab_money_receipt_adjustment_patient_list?.columns;
    const gridRef = React.useRef<AgGridReact>(null);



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
    const watchswitch = watch("swt_between_all");
    const {
        data: adjustmentList,
        isLoading: isListLoading,
        isFetching: isListFetching,
        isError: isListError,
        isRefetching: isListRefetching,
        refetch: adjustmentRefetch,
    } = useQuery({
        queryKey: ["ListKey"],
        refetchOnWindowFocus: false,
        queryFn: async () => {
            const vValue = getValues()
            const res = await GetPatientAdjusmentListsEP(
                vValue?.swt_between_all === false ? format(vValue.dt_patient_adjustment_list_from_date as Date, 'yyyy-MM-dd HH:mm:ss') : '',
                vValue?.swt_between_all === false ? format(vValue.dt_patient_adjustment_list_to_date as Date, 'yyyy-MM-dd HH:mm:ss') : '',
                vValue?.txt_search_key, vValue?.txt_balance_amt, "", true, 5, 1);


            return res;
        },
    });
    const handleOnSearchClick = async () => {
        await adjustmentRefetch();
    };
    const handleOnClearClick = async () => {
        reset(initValues);
        await adjustmentRefetch();
    };
    const columnDefs = React.useMemo<ColDef[]>(() => {
        const defs: ColDef[] = [];

        if (columns?.lbl_patient_adjustment_list_sl_no?.column_visibility) {
            defs.push({
                headerName: columns?.lbl_patient_adjustment_list_sl_no?.column_display_name_1 || "Sl. No",
                field: "sl",
                minWidth: 25,
                maxWidth: 30,
                sortable: true,
                filter: false,
                colId: "slNoCol",
                wrapText: true,
                autoHeight: false,
                cellRenderer: (params: ICellRendererParams) => {
                    return params.node.rowIndex! + 1;
                }
            });
        }

        if (columns?.lbl_patient_adjustment_list_reg_no?.column_visibility) {
            defs.push({
                headerName: columns?.lbl_patient_adjustment_list_reg_no?.column_display_name_1 || "Reg No",
                field: "reg_no",
                minWidth: 70,
                maxWidth: 90,
                sortable: true,
                filter: true,
                cellRenderer: (params: ICellRendererParams) =>
                    RegNoCellRenderer(params, props?.onHandlePatientClick),
                cellRendererParams: {
                    deferRender: true
                },
                loadingCellRenderer: (params: ILoadingCellRendererParams) => (
                    params?.data?.reg_no
                ),
                tooltipValueGetter: (params: ITooltipParams) =>
                    params?.data?.reg_no ? String(params.data.reg_no) : "",
            });
        }

        if (columns?.lbl_patient_adjustment_list_patient_name?.column_visibility) {
            defs.push({
                headerName: columns?.lbl_patient_adjustment_list_patient_name?.column_display_name_1 || "Patient Name",
                field: "patient_name",
                minWidth: 150,
                maxWidth: 220,
                flex: 1,
                sortable: true,
                filter: false,
                tooltipValueGetter: (params: ITooltipParams) =>
                    params?.data?.patient_name ?? "",
            });
        }

        if (columns?.lbl_patient_adjustment_list_age_gender?.column_visibility) {
            defs.push({
                headerName: columns?.lbl_patient_adjustment_list_age_gender?.column_display_name_1 || "Age/Gender",
                field: "age_gender",
                minWidth: 110,
                maxWidth: 150,
                sortable: true,
                filter: false,
                tooltipValueGetter: (params: ITooltipParams) =>
                    params?.data?.age_gender ?? "",
            });
        }

        if (columns?.lbl_patient_adjustment_list_balance_amt?.column_visibility) {
            defs.push({
                headerName: columns?.lbl_patient_adjustment_list_balance_amt?.column_display_name_1 || "Balance Amount",
                field: "balance_amount",
                minWidth: 80,
                maxWidth: 100,
                sortable: true,
                filter: true,
                cellStyle: { textAlign: "right" },
                valueFormatter: (p) => Number(p?.value || 0).toFixed(2),
                tooltipValueGetter: (params: ITooltipParams) =>
                    Number(params?.data?.balance_amount || 0).toFixed(2),
            });
        }

        return defs;
    }, [columns, props?.onHandlePatientClick]);
    React.useEffect(() => {
        const api = gridRef.current?.api;
        if (!api) return;
        api.refreshHeader();
        api.refreshCells({ columns: ['slNoCol'], force: true });
    }, [gridRef]);
    return (
        <FormProvider {...formMethods}>
            <LayoutSet1 title={tab_money_receipt_adjustment_patient_list?.tab_display_name_1}
                widgetIcon={<ListIcon sx={{ color: '#007475' }}></ListIcon>}>
                <Grid container sx={containerSpacing2CSS}>
                    <Grid sm={4} xs={12} >
                        <SwitchRF
                            sx={{
                                marginTop: 1.5,
                                transform: "scale(0.95)",
                            }}


                            name="swt_between_all"
                            startDecorator={"Between"}
                            endDecorator={"All"}
                            size="sm"
                        // sx={{
                        //   alignSelf: "center",
                        // }}
                        ></SwitchRF>
                    </Grid>
                    {watchswitch === false && (
                        <>
                            {columns?.dt_patient_adjustment_list_from_date?.column_visibility && (
                                <Grid xs={12} sm={4} md={4}>
                                    <DatePickerRF
                                        label="From "
                                        name="dt_patient_adjustment_list_from_date"
                                        format="dd/MM/yyyy"
                                        inputFormat="dd/MM/yyyy"
                                        formControlSx={{ '& .MuiInput-root': { width: '100%' } }}
                                    />
                                </Grid>
                            )}
                            {columns?.dt_patient_adjustment_list_to_date?.column_visibility && (
                                <Grid xs={12} sm={4} md={4}>
                                    <DatePickerRF
                                        label={columns?.dt_patient_adjustment_list_to_date?.column_display_name_1}
                                        name="dt_patient_adjustment_list_to_date"
                                        format="dd/MM/yyyy"
                                        inputFormat="dd/MM/yyyy"
                                        formControlSx={{ '& .MuiInput-root': { width: '100%' } }}
                                    />
                                </Grid>
                            )}
                        </>)}
                    {columns?.txt_balance_amt?.column_visibility && (
                        <Grid sm={watchswitch === false ? 3 : 8} xs={12} >
                            <InputRF name="txt_balance_amt" label={`${columns?.txt_balance_amt?.column_display_name_1}>=`} thousand_separator={true} ></InputRF>
                        </Grid>
                    )}
                    {columns?.txt_patient_adjustment_list_search?.column_visibility && (
                        <Grid sm={watchswitch === false ? 7 : 10}>
                            <InputRF name="txt_search_key" label="Search Key">
                            </InputRF>
                        </Grid>
                    )}
                    {columns?.btn_patient_adjustment_list_search?.column_visibility && (
                        <Grid sm={2} sx={{ marginTop: 1.4 }}>
                            <Stack sx={{ flexDirection: "row", justifyContent: "space-between", columnGap: 1 }}>
                                {/* <Button variant="soft" color='warning' sx={{ flexGrow: 1 }} startDecorator={<SearchIcon></SearchIcon>}>Search</Button> */}
                                <IconButton variant="soft" color='warning' title='Search'
                                    onClick={handleOnSearchClick}
                                    loading={isListFetching}>
                                    <SearchIcon></SearchIcon>
                                </IconButton>
                                <IconButton variant='soft' color="danger" title='Clear' onClick={handleOnClearClick}>
                                    <ClearAllIcon></ClearAllIcon>
                                </IconButton>
                            </Stack>
                        </Grid>
                    )}
                    <Grid xs={12}>
                        <Box
                            className="ag-theme-balham"
                            sx={{
                                width: '100%',
                                height: 230,
                                maxWidth: 'calc(100dvw - 32px)',
                                overflow: 'auto',
                                borderRadius: 'sm',
                            }}
                        >
                            <AgGridReact
                                ref={gridRef}
                                rowData={adjustmentList?.data ?? []}
                                loading={isListFetching || isListLoading}
                                columnDefs={columnDefs}
                                gridOptions={{ theme: agGridThemeAT }}
                                defaultColDef={{
                                    resizable: true,
                                    sortable: true,
                                    filter: false,
                                    tooltipValueGetter: (params: ITooltipParams) =>
                                        params.value != null ? String(params.value) : "",
                                }}
                                rowSelection={"single"}
                                suppressCellFocus
                                rowBuffer={5}
                                tooltipShowDelay={500}
                                tooltipShowMode='whenTruncated'
                                getRowId={(params) => `${params.data.patient_id}`}
                                onSortChanged={(e) => e.api.refreshCells({ columns: ['slNoCol'], force: true })}
                            />
                        </Box>
                    </Grid>
                </Grid>
            </LayoutSet1>
        </FormProvider>
    )
}
export default React.memo(Bms_money_receipt_adjustment_patient_list_segment);

Bms_money_receipt_adjustment_patient_list_segment.displayName = 'Bms_money_receipt_adjustment_patient_list_segment';