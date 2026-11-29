"use client"
import * as React from 'react'
import { IProps, ISponsorMasterDetailsDefault } from './Ibms_sponsor_master_section'
import { Box, Button, Grid, IconButton, Option } from '@mui/joy'
import SelectRF from '@acutech_lib/SelectRF'
import InputRF from '@acutech_lib/InputRF'
import { AgGridReact } from 'ag-grid-react'
import InputAG from '@acutech_lib/CustomAgGridElements/InputAG'
import TextAreaCellRender from '@acutech_lib/CustomAgGridElements/TextAreaCellRender'
import { CellValueChangedEvent, ColDef, FirstDataRenderedEvent } from 'ag-grid-community'
import SearchIcon from '@mui/icons-material/Search'
import { FormProvider, useForm } from 'react-hook-form'
import { useQuery } from '@tanstack/react-query'
import { GetDepartmentGroupsEP } from '@acutech_WEP_GLOBAL/SYM/sym_department_groupsWEB/sym_department_groupsWEB'
import { GetDepartmentsEP } from '@acutech_WEP_GLOBAL/SYM/sym_departmentsWEB/sym_departmentsWEB'
import { GetCustomerPriceListEP } from '@acutech_WEP_GLOBAL/BMS/bms_customer_itemsWEB/bms_customer_itemsWEB'
import { toast } from 'react-toastify'
import { containerSpacing2CSS } from '@acutech_appearance/customStyle'
import SaveIcon from '@mui/icons-material/Save'
import AddIcon from '@mui/icons-material/Add'
import { v4 as uuidv4 } from "uuid"
import { InsertUpdateSponsorItemListEP } from '@acutech_WEP_MASTER/BMS/bms_sponsorsWEB/bms_sponsorWEB'
import { iconSize_16px } from '@acutech_appearance/iconSize'
import ClearAllIcon from '@mui/icons-material/ClearAll'
import DatePickerAG from '@acutech_lib/CustomAgGridElements/DatePickerAG'
import DatePickerCellRenderer from '@acutech_lib/CustomAgGridElements/DatePickerCellRenderer'
import { agGridThemeAT } from '@acutech_appearance/agGridThemes'

interface Idata {
    reference_id: string;
    sponsor_item_id: number;
    sponsor_item_code: string;
    sponsor_item_name: string;
    sponsor_id: number | null;
    sponsor_location_id: number;
    item_id: null;
    price_list_id: number;
    status: boolean;
    effective_date_from: Date | string | null;
    effective_date_to: Date | string | null;

}
interface IPrice {
    department_id: number;
    department_name: string;
    sponsor_item_id: number;
    sponsor_item_code: string;
    sponsor_item_name: string;
    item_id: number;
    item_name: string;
    price_amount: string;
    price_list_id: number;
    primary_uom_id: number;
    effective_date_from: null;
    effective_date_to: null
}
const defaultValue: ISponsorMasterDetailsDefault = {
    reference_id: uuidv4(),
    sponsor_item_id: 0,
    sponsor_item_code: '',
    sponsor_item_name: '',
    sponsor_id: 0,
    sponsor_location_id: 0,
    item_id: null,
    price_list_id: 0,
    status: true,
    effective_date_from: null,
    effective_date_to: null,
    ddl_itemprice_department_group_id: 0,
    ddl_itemprice_department_id: [],
    txt_search_key: ''
}
const BMS_sponsor_master_location_tab_item_price_list = (
    {
        ref,
        ...props
    }: IProps & {
        ref?: React.RefObject<unknown>;
    }
) => {
    const columns = props?.tab_sponsor_location_pricelistitem?.columns;
    const gridRef = React.useRef<AgGridReact>(null);
    const SponsorId = props?.sponsor_id
    const locationId = props?.sponsor_location_id
    const [SponsorItemId, setSponsorItemId] = React.useState(0);
    const gridStyle = React.useMemo(
        () => ({ height: "50vh", width: "100%" }),
        []
    );




    const formMethods = useForm({
        defaultValues: defaultValue,
    });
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

    const { data: DepartmentGroup } = useQuery({
        queryKey: ['DepartmentGroupKey'],
        queryFn: async () => {
            return await GetDepartmentGroupsEP(0, true, 5, 1)
        },
    });
    const departmentgroupWatch = watch("ddl_itemprice_department_group_id");
    const departmentgroupID = departmentgroupWatch ? Number(departmentgroupWatch) : 0;

    const { data: Departments } = useQuery({
        queryKey: ['DepartmentsKey', departmentgroupID],
        queryFn: async () => {
            return await GetDepartmentsEP(departmentgroupID, 1, true, 5, 1);
        },
    });
    const departmentWatch = watch("ddl_itemprice_department_id") as number[] | null;

    const departmentIds = React.useMemo(() => {
        return departmentWatch ? departmentWatch.join(",") : '';
    }, [departmentWatch]);

    const searchKeyWatch = watch("txt_search_key");

    const { data: CustomerPriceList,
        refetch: refetchOnSearch,
        isLoading: isCustomerPriceListloading,
        isFetching: isCustomerPriceListFetching
    } = useQuery({
        enabled: false,

        queryKey: ["CustomerPriceListKey"],
        queryFn: async () => {
            return await GetCustomerPriceListEP(0, departmentIds, Number(SponsorId), Number(locationId), searchKeyWatch, true, 5, 1);
        },
    });

    const [rowData, setRowData] = React.useState<IPrice[]>([]);


    React.useEffect(() => {
        if (CustomerPriceList?.data) {
            setRowData(CustomerPriceList?.data)
        }
    }, [CustomerPriceList?.data])
    const [checkLastDate, setCheckLastDate] = React.useState<Date | string>(
        new Date()
    );
    const updateColumnDefs = (newCheckLastDate: string | Date) => {
        const updatedColumnDefs = colDefs.map((colDef) => {
            if (colDef.field === "effective_date_to") {
                return {
                    ...colDef,
                    cellRendererParams: {
                        ...colDef.cellRendererParams,
                        param_data: {
                            ...colDef.cellRendererParams.param_data,
                            minDate: new Date(newCheckLastDate),
                        },
                    },
                };
            }
            return colDef;
        });

        setColDefs(updatedColumnDefs);
    };
    React.useEffect(() => {
        updateColumnDefs(checkLastDate);
    }, [checkLastDate]);
    const [colDefs, setColDefs] = React.useState<ColDef[]>([
        {
            headerName: `${columns?.tbl_sl_no?.column_display_name_1}`,
            field: "sl_no",
            editable: false,
            width: 80,

            valueGetter: "node.rowIndex + 1",
            checkboxSelection: true,
            hide: !columns?.tbl_sl_no?.column_visibility,
        },
        {
            headerName: `${columns?.tbl_department_name?.column_display_name_1}`,
            field: "department_name",
            cellEditorParams: {
                children: []
            },
            cellRendererParams: {
                default_value: 'Department',
                labelSelector: "value",
                valueSelector: "Department",
            },
            editable: false,
            hide: !columns?.tbl_department_name?.column_visibility,
        },
        {
            headerName: `${columns?.tbl_item_name?.column_display_name_1}`,
            field: "item_name",
            width: 200,

            cellRendererParams: {
                default_value: "item_name",
            },
            editable: false,
            hide: !columns?.tbl_item_name?.column_visibility,
        },
        {
            headerName: `${columns?.tbl_sponsor_item_code?.column_display_name_1}`,
            field: "sponsor_item_code",
            cellEditor: InputAG,

            cellRenderer: TextAreaCellRender,
            cellRendererParams: {
                default_value: "sponsor_item_code",
            },
            editable: true,
            hide: !columns?.tbl_sponsor_item_code?.column_visibility,
        },
        {
            headerName: `${columns?.tbl_sponsor_item_name?.column_display_name_1}`,
            field: "sponsor_item_name",
            cellEditor: InputAG,

            width: 200,
            cellRenderer: TextAreaCellRender,
            cellRendererParams: {
                default_value: "sponsor_item_name",
            },
            editable: true,
            hide: !columns?.tbl_sponsor_item_name?.column_visibility,
        },

        {
            headerName: `${columns?.tbl_date_from?.column_display_name_1}`,
            field: "effective_date_from",
            cellEditor: DatePickerAG,
            cellRenderer: DatePickerCellRenderer,

            editable: true,
            cellDataType: "effective_date_from",
            onCellValueChanged(event) {
                if (
                    event?.data?.effective_date_from &&
                    event?.data?.effective_date_from !== null
                ) {
                    setCheckLastDate(event?.data?.effective_date_from);
                }
            },
            cellRendererParams: {
                default_value: "effective_date_from",
                pickerMode: "DATETIME",
                // param_data: {
                //     maxDate: new Date(),
                //     minDate: null,
                // },

            },
            hide: !columns?.tbl_date_from?.column_visibility,
        },

        {
            headerName: `${columns?.tbl_date_to?.column_display_name_1}`,
            field: "effective_date_to",
            cellEditor: DatePickerAG,
            cellRenderer: DatePickerCellRenderer,
            editable: true,

            cellDataType: "effective_date_to",
            cellRendererParams: {
                default_value: "effective_date_to",
                pickerMode: "DATETIME",
                param_data: {
                    minDate: (checkLastDate),
                    maxDate: null,
                },
            },
            hide: !columns?.tbl_date_to?.column_visibility,
        },

    ]);

    const onCellValueChanged = (
        event: FirstDataRenderedEvent | CellValueChangedEvent
    ) => {
        let prevRowData: Idata[] = [];
        event.api.forEachNode((node: { data: Idata }, index: number) =>
            prevRowData.push(node.data)
        );
        const currentindex = (event as { rowIndex: number })?.rowIndex as number;
        const lastRowIndex = prevRowData.length - 1;
        const lastRow = prevRowData[lastRowIndex];

        if (prevRowData[currentindex]) {
            const currentRow = prevRowData[currentindex];
            const validate = prevRowData.map((item: Idata, index: number) => {
                if (currentindex === index) {
                    if (item?.effective_date_from && item?.effective_date_from !== null) {
                        setCheckLastDate(item?.effective_date_from);
                    }
                    //   if (Number(currentRow?.max_discount_allowed) < 0) {
                    //     toast.error(`Discount Percentage should more then 0`);
                    //   } else if (Number(currentRow?.max_discount_allowed) >= 100) {
                    //     toast.error(`Discount Percentage should less then 100`);
                    //   }
                    if (
                        currentRow?.effective_date_from === null &&
                        currentRow?.effective_date_to !== null
                    ) {
                        toast.error(`Start Date can not be empty`);
                    }
                    if (
                        currentRow?.effective_date_from !== null && currentRow?.effective_date_from !== "" &&
                        currentRow?.effective_date_to !== null && currentRow?.effective_date_to !== ""
                    ) {
                        if (
                            currentRow?.effective_date_from >= currentRow?.effective_date_to
                        ) {
                            toast.error(`Start Date can not be greater then End Date`);
                        }
                    }
                }
            });
        }
    };
    React.useEffect(() => {
        if (gridRef.current && gridRef.current?.api) {
            if (isCustomerPriceListloading || isCustomerPriceListFetching) {
                gridRef.current?.api.showLoadingOverlay();
            }
            else {
                gridRef.current?.api.hideOverlay();
            }
        }
    }, [isCustomerPriceListloading, isCustomerPriceListFetching, gridRef.current])

    const handleOnSearch = () => {
        refetchOnSearch();
    };
    const handleOnClearClick = () => {
        reset({ ...defaultValue })
        refetchOnSearch();
    }
    // const getRowId = React.useMemo<GetRowIdFunc>(() => {
    //     return (params: GetRowIdParams) => {
    //         return `${params.data.item_id}_${params.data.price_list_id}`;
    //     };
    // }, []);

    const [ListData, setListData] = React.useState<Idata[]>([
        {
            reference_id: '',
            sponsor_item_id: 0,
            sponsor_item_code: '',
            sponsor_item_name: '',
            sponsor_id: 0,
            sponsor_location_id: 0,
            item_id: null,
            price_list_id: 0,
            status: true,
            effective_date_from: null,
            effective_date_to: null
        },
    ]);

    const handleOnnew = async () => {
        debugger
        const newRowData: IPrice[] = []
        const selectedNodes = await gridRef?.current?.api?.getSelectedNodes();
        const selectedData = selectedNodes?.map((node) =>
            newRowData.push({
                department_id: node?.data?.department_id,
                department_name: node.data.department_name,
                sponsor_item_id: 0,
                sponsor_item_code: '',
                sponsor_item_name: '',
                item_id: node.data.item_id,
                item_name: node.data.item_name,
                price_amount: node.data.price_amount,
                price_list_id: node?.data?.price_list_id,
                primary_uom_id: node.data.primary_uom_id,
                effective_date_from: null,
                effective_date_to: null
            })
        )
        if (newRowData?.length > 0) {
            // gridRef.current!.api.applyTransaction({ add: [newRowData] });
            setRowData((prev) =>
                prev ? [...prev, ...newRowData]
                    : [...newRowData]
            )
        }
    }

    // React.useImperativeHandle(ref, () => ({
    //     getData: async () => {
    //         var param = { data: defaultValue, isValidated: false };
    //         await handleSubmit(
    //             (param1: ISponsorMasterDetailsDefault) => {
    //                 param = {
    //                     data: param1,
    //                     isValidated: true
    //                 }
    //             },
    //             (param: FieldErrors<ISponsorMasterDetailsDefault>) => {
    //                 const fieldError = Object.keys(param)[0] as unknown as ISponsorMasterDetailsDefault;
    //                 const eProperty = fieldError as unknown as keyof FieldErrors<ISponsorMasterDetailsDefault>;
    //                 toast.error(param[eProperty]?.message);
    //             }
    //         )();
    //         return param;
    //     },
    //     clearAll: async () => {
    //         reset({ ...defaultValue });
    //     }

    // }), [props.handleOnTabChange]);
    const handleOnsave = async () => {
        ListData.splice(0, ListData.length);
        const selectedNodes = await gridRef?.current?.api?.getSelectedNodes();
        gridRef.current?.api.stopEditing();
        const selectedData = selectedNodes?.map(
            (node) =>
                ListData.push({
                    reference_id: uuidv4(),
                    sponsor_item_id: node.data.sponsor_item_id,
                    sponsor_item_code: node.data.sponsor_item_code,
                    sponsor_item_name: node.data.sponsor_item_name,
                    sponsor_id: Number(SponsorId),
                    sponsor_location_id: Number(locationId),
                    item_id: node.data.item_id,
                    price_list_id: 0,
                    status: true,
                    effective_date_from: node.data.effective_date_from,
                    effective_date_to: node.data.effective_date_to,
                }),
            setListData(ListData)
        );
        // return selectedData;

        const jsonobj = {
            "flag_for": "",
            "json_bms_customer_item_list": JSON.stringify(ListData),
            "web_page_url": "string",
            "status": true,
            "user_id": 0,
            "session_id": "string",
            "language_id": 0,
            "location_id": 0,
            "installation_id": 0,
            "org_id": 0,
            "json_filter": "string"
        }
        try {
            const res = await InsertUpdateSponsorItemListEP(jsonobj);
            toast[res.action as 'success'](res?.title);
            if (res.data?.sponsor_item_id) {
                await refetchOnSearch()
                setSponsorItemId(res.data?.sponsor_item_id)
            }
        } catch (error) {
            toast.error('Something went wrong!! ');
        }
    }
    return (
        //getSelectedNodes
        (<FormProvider {...formMethods}>
            <Box sx={{ columnGap: 2, display: "flex", justifyContent: "flex-end" }}>

                <Button type="button" color="primary" variant="solid" size="sm"
                    startDecorator={<SaveIcon sx={{ ...iconSize_16px }} />}
                    onClick={handleOnsave}>
                    Save
                </Button>
                <Button type="button" color="primary" variant="soft" size="sm"
                    startDecorator={<AddIcon sx={{ ...iconSize_16px }} />}
                    onClick={handleOnnew}>
                    New
                </Button>
            </Box>
            <Grid container sx={containerSpacing2CSS}>

                {columns?.ddl_itemprice_department_group_id?.column_visibility && (
                    <Grid sm={12} md={6} xs={12}
                        sx={{ order: columns?.ddl_itemprice_department_group_id?.column_sequence_no }}>
                        <SelectRF
                            label={columns?.ddl_itemprice_department_group_id?.column_display_name_1}
                            title={columns?.ddl_itemprice_department_group_id?.column_tool_tip ?? ''}
                            name="ddl_itemprice_department_group_id"
                            variant="outlined">
                            {
                                DepartmentGroup?.data?.map((data: { department_group_id: number, department_group_name: string }) =>
                                    <Option key={data.department_group_id} value={data.department_group_id}>{data.department_group_name}</Option>
                                )
                            }
                        </SelectRF>
                    </Grid >
                )}
                {columns?.ddl_itemprice_department_id?.column_visibility && (
                    <Grid sm={12} md={6} xs={12}
                        sx={{ order: columns?.ddl_itemprice_department_id?.column_sequence_no }}>
                        <SelectRF
                            label={columns?.ddl_itemprice_department_id?.column_display_name_1}
                            title={columns?.ddl_itemprice_department_id?.column_tool_tip ?? ''}
                            name="ddl_itemprice_department_id"
                            variant="outlined"
                            multiple>
                            {
                                Departments?.data?.map((data: { department_id: number, department_name: string }) =>
                                    <Option key={data.department_id} value={data.department_id}>{data.department_name}</Option>
                                )
                            }
                        </SelectRF>

                    </Grid>
                )}
                {columns?.txt_search_key?.column_visibility && (
                    <Grid sm={9} md={9} xs={12}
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
                {columns?.btn_search?.column_visibility && (

                    <Grid sm={3} md={3} xs={12}
                        sx={{ order: columns?.btn_search?.column_sequence_no }}>
                        <Box margin={1.5} gap={2} sx={{
                            display: "flex",
                            flexDirection: "row"
                        }}>
                            <Button
                                sx={{ padding: '5px 10px' }}
                                size='sm'
                                variant='soft'
                                color='warning'
                                loading={isCustomerPriceListloading || isCustomerPriceListFetching}
                                startDecorator={<SearchIcon sx={{ ...iconSize_16px }} />}
                                onClick={handleOnSearch}>
                                {columns?.btn_search?.column_display_name_1}</Button>
                            <IconButton
                                sx={{ padding: "5px 10px" }}
                                variant="soft"
                                color="danger"
                                title="Clear"
                                onClick={handleOnClearClick}
                                size="sm"
                            >
                                <ClearAllIcon sx={{ ...iconSize_16px }}></ClearAllIcon>
                            </IconButton>
                        </Box>
                    </Grid>

                )}
                {columns?.lib_price_list?.column_visibility && (
                    <Grid xs={12} md={12} sm={12}
                        sx={{ order: columns?.lib_price_list?.column_sequence_no }}>
                        <Box sx={gridStyle}>
                            <AgGridReact
                                ref={gridRef}
                                rowData={isCustomerPriceListloading ? null : rowData}
                                columnDefs={colDefs}
                                onCellValueChanged={onCellValueChanged}
                                rowSelection={"multiple"}
                                getRowId={(params) => params.data.id ?? ''}
                                gridOptions={{
                                    theme: agGridThemeAT
                                }}
                                singleClickEdit>

                            </AgGridReact>
                            {/* <AgGridReact
                                ref={gridRef}
                                rowData={isCustomerPriceListloading ? null : rowData}
                                columnDefs={colDefs}
                                // getRowId={getRowId}
                                onCellValueChanged={onCellValueChanged}
                                reactiveCustomComponents
                                rowSelection={"multiple"}
                                singleClickEdit
                            /> */}
                        </Box>
                    </Grid>
                )}
            </Grid>
        </FormProvider>)
    );
}
export default React.memo(BMS_sponsor_master_location_tab_item_price_list)
BMS_sponsor_master_location_tab_item_price_list.displayName = "BMS_sponsor_master_location_tab_item_price_list"
