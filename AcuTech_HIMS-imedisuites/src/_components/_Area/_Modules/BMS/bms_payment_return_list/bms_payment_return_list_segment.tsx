
"use client"
import { Box, Grid } from '@mui/joy';
import { ColDef } from 'ag-grid-community';
import { AgGridReact } from 'ag-grid-react';
import React from 'react';
import { useForm } from 'react-hook-form';
import { IAccountCombinationDetailsDefault, IAccountCombinationTabDetails } from '@acutech_modules/FMS/fms_account_combinations/Ifms_account_combinations_section';
import LayoutSet1 from '../../../../_Layouts/LayoutSet1';
import { IPaymentReturnListTabDetails } from './Ibms_payment_return_list_segment';
import ListIcon from '@mui/icons-material/List';
import { useRouter } from 'next/navigation';
import { agGridThemeAT } from '@acutech_appearance/agGridThemes';
interface IDefault {
    txt_search_key: string
}

const defaultValue: IDefault = {
    txt_search_key: ''
}
interface IPaymentReturnList {
    payment_number: number;
    payment_date: Date;
    payment_id: number;
    billing_header_id: number;
    patient_name: string;
    billing_number: number;
    payment_amount: number;
    payment_mode: string;
    receiver_name: string;
}
interface IProps {
    GetPaymentReturnList?: IPaymentReturnList[]
    flag?: string
    search?: string
    tab_account_combination_details?: IAccountCombinationTabDetails | undefined;
    accountComSelectedData?: (flag?: string, data?: IAccountCombinationDetailsDefault | undefined) => void
    tab_payment_return_list?: IPaymentReturnListTabDetails
}

interface IRowData {
    sl_no: number;
    returnNo: number;
    returnsDateTime: Date | null;
    payment_id: number | null;
    billing_header_id: number | null;
    patientName: string | undefined;
    referenceNo: number | null;
    returnAmount: number;
    mode: string;
    user: string;
}

const Bms_payment_return_list_segment = React.forwardRef((props: IProps, ref) => {
    const router = useRouter();
    const GetPaymentReturnList = props?.GetPaymentReturnList
    const tab_payment_return_list = props?.tab_payment_return_list
    const columns = tab_payment_return_list?.columns;
    const gridRef = React.useRef<AgGridReact>(null);


    const formMethods = useForm<IDefault>({
        defaultValues: defaultValue,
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

    const [rowData, setRowData] = React.useState<IRowData[]>([]);
    React.useEffect(() => {
        if (GetPaymentReturnList && GetPaymentReturnList?.length > 0) {
            const vdata = GetPaymentReturnList?.map((x, index: number) => ({
                sl_no: index + 1,
                returnNo: x?.payment_number,
                returnsDateTime: x?.payment_date,
                payment_id: x?.payment_id,
                billing_header_id: x?.billing_header_id,
                patientName: x?.patient_name,
                referenceNo: x?.billing_number,
                returnAmount: x?.payment_amount,
                mode: x?.payment_mode,
                user: x?.receiver_name
            }))
            setRowData(vdata)
        } else {
            setRowData([])
        }
    }, [GetPaymentReturnList])

    const [columnDefs, setColumnDefs] = React.useState<ColDef[]>([
        {
            headerName: columns?.lbl_sl_no?.column_display_name_1,
            field: "sl_no",
            width: 60,
            editable: false,
            valueGetter: "node.rowIndex + 1",
            hide: !columns?.lbl_sl_no?.column_visibility,

        },
        {
            headerName: columns?.lbl_return_no?.column_display_name_1,
            field: "returnNo",
            cellEditorParams: {
                children: []
            },
            cellRendererParams: {
                default_value: 'Return No',
                labelSelector: "value",
                valueSelector: "Name",
            },
            cellRenderer: (params: { data: { payment_id: number; }; value: string | number }) => {
                return (
                    <a
                        href="#"
                        style={{ color: 'blue', textDecoration: 'underline', cursor: 'pointer' }}
                        onClick={(e) => {
                            e.preventDefault();
                            router.push(`/BMS/bms_payment_return_cash?receipt_id=${params.data.payment_id}`);
                        }}
                    >
                        {params.value}
                    </a>
                );
            },
            editable: false,
            width: 140,
            hide: !columns?.lbl_return_no?.column_visibility,

        },
        {
            headerName: columns?.lbl_date_time?.column_display_name_1,
            field: "returnsDateTime",
            cellRendererParams: {
                default_value: "return Date & Time",
            },
            editable: false,
            width: 180,
            hide: !columns?.lbl_date_time?.column_visibility,
        },
        // {
        //     headerName: columns?.lbl_reg_no?.column_display_name_1,
        //     field: "regNo",
        //     cellRendererParams: {
        //         default_value: "Reg/Adm No",
        //     },
        //     editable: false,
        //     width: 110,
        //     hide: !columns?.lbl_reg_no?.column_visibility,
        // },
        {
            headerName: columns?.lbl_patient_name?.column_display_name_1,
            field: "patientName",
            cellRendererParams: {
                default_value: "Patient Name",
            },
            editable: false,
            width: 240,
            hide: !columns?.lbl_patient_name?.column_visibility,
        },
        {
            headerName: columns?.lbl_reference_no?.column_display_name_1,
            field: "referenceNo",
            cellRendererParams: {
                default_value: "Reference No",
            },
            editable: false,
            width: 110,
            hide: !columns?.lbl_reference_no?.column_visibility,
        },
        {
            headerName: columns?.lbl_return_amount?.column_display_name_1,
            field: "returnAmount",
            cellRendererParams: {
                default_value: "return Amount",
            },
            editable: false,
            width: 110,
            hide: !columns?.lbl_return_amount?.column_visibility,
        },
        {
            headerName: columns?.lbl_mode?.column_display_name_1,
            field: "mode",
            cellRendererParams: {
                default_value: "Mode",
            },
            editable: false,
            width: 110,
            hide: !columns?.lbl_mode?.column_visibility,
        },
        {
            headerName: columns?.lbl_user?.column_display_name_1,
            field: "user",
            cellRendererParams: {
                default_value: "User",
            },
            editable: true,
            width: 150,
            hide: !columns?.lbl_user?.column_visibility,
        },

    ]);



    return (

        <React.Fragment>
            <LayoutSet1 title={tab_payment_return_list?.tab_display_name_1}
                widgetIcon={<ListIcon sx={{ color: '#007475' }}></ListIcon>}>
                <Grid sm={12}>
                    <Box className="ag-theme-balham" sx={{ width: "100%", height: "100vh" }}>
                        <AgGridReact
                            ref={gridRef}
                            // rowData={AccountData?.data}
                            rowData={rowData}
                            // onRowSelected={onRowSelected}
                            singleClickEdit
                            defaultColDef={{
                                cellStyle: () => ({
                                    display: "flex",
                                    alignItems: "center",
                                }),
                            }}
                            gridOptions={{
                                theme: agGridThemeAT
                            }}
                            columnDefs={columnDefs}
                            editType='fullRow'
                        // getRowId={getRowId}
                        />
                    </Box>
                </Grid>

            </LayoutSet1>

        </React.Fragment>
    )
})
export default React.memo(Bms_payment_return_list_segment);
Bms_payment_return_list_segment.displayName = "Bms_payment_return_list_segment"