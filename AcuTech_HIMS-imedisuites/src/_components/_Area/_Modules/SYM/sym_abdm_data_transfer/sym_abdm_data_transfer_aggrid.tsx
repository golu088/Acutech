'use client'

import * as React from 'react'
import { Box, Button } from '@mui/joy'
import { ColDef, GetRowIdParams, GridApi, ICellRendererParams } from 'ag-grid-community'
import { useQuery } from '@tanstack/react-query'
import { IGetAbdmDataUploadHeaderListEP } from '@acutech_WEP/Task/HIU/sym_abdm_data_upload_headerWEB/Isym_abdm_data_upload_headerWEB'
import { GetAbdmDataUploadHeaderListEP } from '@acutech_WEP/Task/HIU/sym_abdm_data_upload_headerWEB/sym_abdm_data_upload_headerWEB'
import { AgGridReact } from 'ag-grid-react'
import { agGridThemeAT } from '@acutech_appearance/agGridThemes'
import { IDataTrasnferStatus } from './Isym_abdm_data_transfer'
import { SendSMSForPatientLinkEP } from '@acutech_WEP/Task/HIP/hipWEB/hipWEB'
import { IAAbdmDataDefaultValue } from './sym_abdm_data_transfer_section'
import { GlobalDateFormat, maskValue, toSqlDate } from '@acutech_utils/appConstants'
import { format } from 'date-fns'
import ABDMLabelAT from '@acutech_lib/ABDMLabelAT'

const columnPadding = { paddingLeft: 4, paddingRight: 4 }
type LinkStatus = 'idle' | 'sending' | 'success' | 'failed';
export interface IHipDetails {
    hip_name: string;
    hip_id: string;
}

interface IProps {
    statusCode: string;
    statusList: IDataTrasnferStatus[];
    onRefetchReady?: (fn: () => void) => void;
    onSelectionFnReady?: (fn: () => { abdm_data_upload_header_id: number }[]) => void;
    onFetchingChange?: (fetching: boolean) => void;
    filters: IAAbdmDataDefaultValue | null
}

const Sym_abdm_data_transfer_aggrid = ({ statusCode, statusList, onRefetchReady, onSelectionFnReady, onFetchingChange, filters }: IProps) => {
    const gridApiRef = React.useRef<GridApi | null>(null);
    const [linkStatusMap, setLinkStatusMap] = React.useState<Record<number, LinkStatus>>({})

    const [hipDetails, setHipDetails] = React.useState<IHipDetails>();

    const isCheckboxVisible = statusCode !== 'SUCCESS' && statusCode !== 'SUBMITTED';

    const isAbhaUnlinked = (data?: IGetAbdmDataUploadHeaderListEP) => !data?.abha_address?.trim() || !data?.abha_number?.trim();
    const firstLoadRef = React.useRef(true);


    const columnDefs: ColDef<IGetAbdmDataUploadHeaderListEP>[] = [
        {
            headerName: '',
            checkboxSelection: (params) => {
                if (!isCheckboxVisible) return false;
                return !isAbhaUnlinked(params.data);
            },
            headerCheckboxSelection: isCheckboxVisible,
            width: 30,
            pinned: 'left',
            suppressSizeToFit: true,
            hide: !isCheckboxVisible
        },
        {
            headerName: 'Sl',
            headerTooltip: 'Serial No.',
            valueGetter: (params) =>
                params.node ? (params.node.rowIndex ?? 0) + 1 : '',
            width: 30,
            pinned: 'left',
            cellStyle: { textAlign: 'center' },
        },
        {
            headerName: 'Ref. Date',
            field: 'transaction_date',
            tooltipField: "transaction_date",
            headerTooltip: 'Reference Date',
            width: 85,
            cellStyle: columnPadding,
        },
        {
            headerName: 'Ref. No.',
            field: 'transaction_number',
            tooltipField: "transaction_number",
            headerTooltip: 'Reference Number',
            width: 110,
            cellStyle: columnPadding,
        },
        {
            headerName: 'Ref. Type',
            field: 'transaction_type',
            tooltipField: "transaction_type",
            headerTooltip: 'Reference Type',
            width: 70,
            cellStyle: columnPadding,
        },
        {
            headerName: 'Hi Types',
            field: 'hi_types',
            tooltipField: "hi_types",
            width: 140,
            cellStyle: columnPadding,
        },
        {
            headerName: 'Patient Name',
            field: 'patient_name',
            tooltipField: "patient_name",
            width: 150,
            cellStyle: columnPadding,
        },
        {
            headerName: 'Reg. No.',
            field: 'ssn',
            tooltipField: "ssn",
            headerTooltip: 'Registration Number',
            width: 70,
            cellStyle: columnPadding,
        },
        {
            headerName: 'Date Of Birth',
            headerTooltip: 'Date Of Birth',
            field: 'date_of_birth',
            tooltipField: "date_of_birth",
            width: 85,
            cellStyle: columnPadding,
            valueGetter: (params) => {
                const dob = params.data?.date_of_birth;
                if (!dob) return '';
                try {
                    return format(new Date(dob), GlobalDateFormat());
                } catch {
                    return '';
                }
            }
        },
        {
            headerName: 'Age',
            field: 'age',
            tooltipField: "age",
            width: 80,
            cellStyle: { ...columnPadding, textAlign: 'center' },
        },
        {
            headerName: 'Gender',
            field: 'gender',
            tooltipField: "gender",
            maxWidth: 53,
            valueGetter: (p) => p.data?.gender?.[0]?.toUpperCase() ?? '',
            cellStyle: { ...columnPadding, textAlign: 'center' },
        },
        {
            headerName: 'Mobile No.',
            field: 'Cell_phone',
            tooltipField: "Cell_phone",
            width: 105,
            cellStyle: columnPadding,
            cellRenderer: (params: ICellRendererParams) => {
                const Cell_phone = params?.data?.Cell_phone ?? "";
                if (!Cell_phone) return "";
                return (
                    <div
                        style={{
                            height: "100%",
                            display: "flex",
                            alignItems: "center",
                        }}
                    > <ABDMLabelAT maskType="mobile" maskedValue={Cell_phone} /></div>
                );
            },
        },



        {
            headerName: 'ABHA Address',
            width: 170,
            cellRenderer: (params: any) => {
                const row = params.data as IGetAbdmDataUploadHeaderListEP

                if (!isAbhaUnlinked(row)) {
                    return row.abha_address;
                }

                const status = linkStatusMap[row.abdm_data_upload_header_id] ?? 'idle'

                let label = 'Send Link'
                if (status === 'success') label = 'Sent'
                if (status === 'failed') label = 'Resend Link'

                return (
                    <Button
                        size="sm"
                        variant="outlined"
                        disabled={status === 'sending' || status === 'success'}
                        onClick={() => handleSendLink(row)}
                        sx={{ fontSize: '11px', minWidth: 90 }}
                        loading={status === 'sending'}
                    >
                        {status === 'sending' ? 'Sending...' : label}
                    </Button>
                )
            },
        },

        {
            headerName: 'ABHA No.', field: 'abha_number', width: 135, cellStyle: columnPadding,
            cellRenderer: (params: ICellRendererParams) => {
                const abha_number = params?.data?.abha_number ?? "";
                if (!abha_number) return "";
                return (
                    <div
                        style={{
                            height: "100%",
                            display: "flex",
                            alignItems: "center",
                        }}
                    ><ABDMLabelAT maskType="abha" maskedValue={abha_number} /></div>
                );
            },
        },
        {
            headerName: 'Status Remark',
            field: 'status_remark',
            tooltipField: "status_remark",
            width: 105,
            cellStyle: { ...columnPadding, textAlign: 'left' },
            valueGetter: (params) => {
                const code = params.data?.status_remark;
                const status = statusList?.find(s => s.code === code);
                return status ? status.label : code ?? '';
            },
        },
        {
            headerName: 'Status Date Time',
            field: 'status_date_time',
            tooltipField: "status_date_time",
            width: 115,
            cellStyle: columnPadding,
        },
    ]

    const { data, isLoading, isFetching, refetch } =
        useQuery<IGetAbdmDataUploadHeaderListEP[]>({
            queryKey: ['sym_abdm_data_transfer', filters?.ref_id],
            queryFn: async () => {

                const jsonFilter = {
                    abdm_status: statusCode,
                    bill_type: filters?.tgl_btn_bill_type ?? 'ALL',
                    from_date: toSqlDate(filters?.dt_from_date),
                    to_date: toSqlDate(filters?.dt_to_date),
                    only_discharge: filters?.chk_only_discharge ?? false,
                    customer_id: filters?.atc_customer?.customer_id ?? 0,
                    customer_location_id: filters?.atc_customer?.customer_location_id ?? 0,
                };

                const response = await GetAbdmDataUploadHeaderListEP(
                    statusCode ?? 'RTS',
                    0,
                    5,
                    1,
                    JSON.stringify(jsonFilter)
                );

                setHipDetails(response.hip_details);

                return response?.data ?? [];
            },
            refetchOnWindowFocus: false,
        });


    React.useEffect(() => {

        if (!filters) return;
        if (
            !filters.dt_from_date ||
            !filters.dt_to_date
        ) return;
        refetch();
    }, [filters?.dt_from_date, filters?.dt_to_date]);

    const handleSendLink = async (row: IGetAbdmDataUploadHeaderListEP) => {
        const id = row.abdm_data_upload_header_id
        setLinkStatusMap(prev => ({ ...prev, [id]: 'sending' }))

        const res: any = await SendSMSForPatientLinkEP(
            row.Cell_phone,
            hipDetails?.hip_id ?? "",
            hipDetails?.hip_name ?? ""
        )

        if (res?.action === 'success') {
            setLinkStatusMap(prev => ({ ...prev, [id]: 'success' }))
        } else {
            setLinkStatusMap(prev => ({ ...prev, [id]: 'failed' }))
        }
    }



    React.useEffect(() => {
        onRefetchReady?.(refetch);
    }, [refetch, onRefetchReady]);

    React.useEffect(() => {
        onSelectionFnReady?.(getSelectedPayload);
    }, []);

    React.useEffect(() => {
        onFetchingChange?.(isFetching);
    }, [isFetching]);

    const getSelectedPayload = () => {
        if (!gridApiRef.current) return [];

        return gridApiRef.current.getSelectedRows().map(row => ({
            abdm_data_upload_header_id: row.abdm_data_upload_header_id,
        }));
    };

    const getRowId = React.useCallback(
        (params: GetRowIdParams<IGetAbdmDataUploadHeaderListEP>) =>
            `${params.data.abdm_data_upload_header_id}_${params.data.patient_reference_number}_${params.data.patient_reference_type}_${params.data.transaction_date}`,
        []
    )

    React.useEffect(() => {
        if (!gridApiRef.current || !data?.length) return;

        gridApiRef.current.resetRowHeights();
    }, [data]);



    return (
        <Box
            sx={{
                width: '100%',
                height: 'calc(100vh - 228px)',
                '& .ag-root-wrapper': {
                    fontSize: '11px',
                    border: '1px solid #cfd4dc',
                },
                '& .ag-cell': {
                    fontSize: '11px',
                    borderRight: '1px solid #e0e0e0',
                    borderBottom: '1px solid #e0e0e0',
                    paddingLeft: '4px',
                    paddingRight: '4px',
                },
                '& .ag-header-cell': {
                    paddingLeft: '4px',
                    paddingRight: '4px',
                },

                '& .ag-header-cell-label': {
                    paddingLeft: 0,
                    paddingRight: 0,
                },

                '& .ag-header-cell-text': {
                    fontSize: '11px',
                },

                '& .ag-cell:last-child': {
                    borderRight: 'none',
                },

                '& .ag-header-cell:last-child': {
                    borderRight: 'none',
                },
            }}
        >
            <AgGridReact<IGetAbdmDataUploadHeaderListEP>
                rowData={data}
                columnDefs={columnDefs}
                getRowId={getRowId}
                gridOptions={{ theme: agGridThemeAT }}
                loading={isLoading}
                rowSelection="multiple"
                suppressRowClickSelection={true}
                onGridReady={(params) => {
                    gridApiRef.current = params.api;
                }}
                isRowSelectable={(node) => !isAbhaUnlinked(node.data)}
                getRowStyle={(params) => {
                    if (isAbhaUnlinked(params.data)) {
                        return {
                            backgroundColor: '#ffe6e6',
                        };
                    }
                    return undefined;
                }}
            />
        </Box>
    )
}

export default React.memo(Sym_abdm_data_transfer_aggrid)
