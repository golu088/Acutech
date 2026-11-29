
"use client"
import InputRF from '@acutech_lib/InputRF';
import { Box, Button, Grid, IconButton, Stack } from '@mui/joy';
import { AgGridReact } from 'ag-grid-react';
import React from 'react'
import SearchIcon from '@mui/icons-material/Search';
import { useQuery } from '@tanstack/react-query';
import { IAccountCombinationDetailsDefault, IAccountCombinationTabDetails } from './Ifms_account_combinations_section';
import { FormProvider, useForm } from 'react-hook-form';
import { GetAccountCombinationsEP } from '@acutech_WEP_GLOBAL/FMS/fms_account_combinationsWEB/fms_account_combinationsWEB';
import ClearAllIcon from '@mui/icons-material/ClearAll'
import { containerSpacing2CSS } from '@acutech_appearance/customStyle';
import { agGridThemeAT } from '@acutech_appearance/agGridThemes';
import type { ColDef, GetRowIdFunc, GetRowIdParams, RowSelectedEvent } from "ag-grid-community";



interface IDefault {
    txt_search_key: string
}

const defaultValue: IDefault = {
    txt_search_key: ''
}

interface IProps {
    flag?: string
    search?: string
    tab_account_combination_details?: IAccountCombinationTabDetails | undefined;
    accountComSelectedData?: (flag?: string, data?: IAccountCombinationDetailsDefault | undefined) => void

}
const FMS_account_combinations_segment = (
    {
        ref,
        flag,
        search,
        tab_account_combination_details,
        accountComSelectedData
    }: IProps & {
        ref: React.RefObject<unknown>;
    }
) => {
    const columns = tab_account_combination_details?.columns;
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

    const searchKeyWatch = watch("txt_search_key");
    // console.log("www", searchKeyWatch);

    const { data: AccountData,

        isFetching: isDataFetching,
        isLoading: isDataLoading,
        isRefetching: isRefechingData,
        refetch: refetchOnSearch,
    } = useQuery({
        queryKey: ["AccountCombination", flag],
        queryFn: async () => {
            const vValues = getValues();
            return await GetAccountCombinationsEP(flag, vValues.txt_search_key, true, 5, 1);
        },
    });
    // console.log("AccountCombination", AccountData);

    const [rowData, setRowData] = React.useState([])
    const [columnDefs, setColumnDefs] = React.useState<ColDef[]>([
        {
            headerName: `${columns?.fms_sl_no?.column_display_name_1}`,
            field: "sl_no",
            width: 100,
            editable: false,
            valueGetter: "node.rowIndex + 1",
            checkboxSelection: true,
            hide: !columns?.fms_sl_no?.column_visibility,

        },
        {
            headerName: `${columns?.fms_account_combination_name?.column_display_name_1}`,
            field: "account_combination_name",
            cellEditorParams: {
                children: []
            },
            cellRendererParams: {
                default_value: 'Name',
                labelSelector: "value",
                valueSelector: "Name",
            },
            editable: false,
            width: 400,
            hide: !columns?.fms_account_combination_name?.column_visibility,


        },
        {
            headerName: `${columns?.fms_segment1?.column_display_name_1}`,
            field: "segment1",
            cellRendererParams: {
                default_value: "segment_1",
            },
            editable: false,
            width: 135,
            hide: !columns?.fms_segment1?.column_visibility,
        },
        {
            headerName: `${columns?.fms_segment2?.column_display_name_1}`,
            field: "segment2",
            cellRendererParams: {
                default_value: "segment_2",
            },
            editable: false,
            width: 135,
            hide: !columns?.fms_segment2?.column_visibility,
        },
    ]);
    const handleOnSearch = () => {
        refetchOnSearch();
    }
    const handleOnClearClick = () => {

        reset({
            txt_search_key: ""
        })
        refetchOnSearch();

    }
    const getRowId = React.useMemo<GetRowIdFunc>(() => {
        return (params: GetRowIdParams) => {
            return params.data.account_combination_id;
        };
    }, []);


    const onRowSelected = React.useCallback((event: RowSelectedEvent<IAccountCombinationDetailsDefault>) => {
        if (event.source === 'checkboxSelected') {
            if (event.node.isSelected()) {
                accountComSelectedData && accountComSelectedData(flag, event.data);
            } else {
                accountComSelectedData && accountComSelectedData(flag, undefined);
            }
        }

    }, []);
    const getRowData = React.useCallback(() => {
        const selectedNodes = gridRef?.current?.api?.getSelectedNodes();
        const selectedData = selectedNodes?.map((node) => node.data)
        console.log('selectedData', selectedData);

        return { selectedData };
    }, []);
    React.useImperativeHandle(
        ref,
        () => ({
            getData: async () => {
                gridRef.current?.api.stopEditing();
                const param = getRowData().selectedData;
                return { param };
            },
        }),
        [gridRef.current]
    );
    React.useEffect(() => {
        if (AccountData?.data && AccountData?.data !== null) {
            setRowData(AccountData?.data)
        } else if (AccountData?.data === null) {
            setRowData([])
        }
    }, [AccountData?.data])
    return (

        <React.Fragment>
            <Grid container spacing={2} >
                <FormProvider {...formMethods}>
                    {columns?.txt_search_key?.column_visibility && (
                        <Grid sm={6}
                            sx={{ order: columns?.txt_search_key?.column_sequence_no }}>
                            <InputRF
                                label={columns?.txt_search_key?.column_display_name_1}
                                title={columns?.txt_search_key?.column_tool_tip ?? ''}
                                name="txt_search_key"
                                variant="outlined"
                                autoComplete='off'
                            />
                        </Grid>
                    )}
                </FormProvider>

                {columns?.btn_search?.column_visibility && (
                    <Grid sm={2.5}
                        sx={{ order: columns?.btn_search?.column_sequence_no }}>
                        <Box margin={2} gap={2} sx={{
                            display: "flex",
                            flexDirection: "row"
                        }}>
                            <Button
                                sx={{ padding: '5px 10px' }}
                                variant="soft"
                                color="warning"
                                size='sm'
                                loading={isDataFetching}
                                startDecorator={<SearchIcon style={{ fontSize: 15 }} />}
                                onClick={handleOnSearch}
                            >{columns?.btn_search?.column_display_name_1}</Button>
                            <IconButton
                                sx={{ padding: "5px 10px", height: "28px" }}
                                variant="soft"
                                color="danger"
                                title="Clear"
                                onClick={handleOnClearClick}
                                size="sm"
                            >
                                <ClearAllIcon></ClearAllIcon>
                            </IconButton>
                        </Box>
                    </Grid>
                )}
            </Grid>
            <Grid
                container
                sx={containerSpacing2CSS}
                direction="row"
                justifyContent="flex-end"
                alignItems="flex-end"
            >
                {columns?.lib_account_combination?.column_visibility && (
                    <Grid sm={12}
                        sx={{ order: columns?.lib_account_combination?.column_sequence_no }}>
                        <Box sx={{ width: "800px", height: "calc(100vh - 305px )" }}>
                            <AgGridReact<IAccountCombinationDetailsDefault>
                                ref={gridRef}
                                rowData={rowData}
                                rowSelection={"single"}
                                onRowSelected={onRowSelected}
                                columnDefs={columnDefs}
                                getRowId={getRowId}
                                gridOptions={{
                                    theme: agGridThemeAT
                                }}
                                singleClickEdit
                            />
                        </Box>
                    </Grid>
                )}
            </Grid>
        </React.Fragment>
    )
}
export default React.memo(FMS_account_combinations_segment);
FMS_account_combinations_segment.displayName = "FMS_account_combinations_segment"