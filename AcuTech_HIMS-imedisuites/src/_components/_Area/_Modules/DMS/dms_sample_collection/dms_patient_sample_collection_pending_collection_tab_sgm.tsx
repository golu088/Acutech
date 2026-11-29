import * as React from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import "@acutech_appearance/responsive_tabel.css";
import { Box, Button, Chip, Grid, IconButton, Option, Stack } from '@mui/joy';
import { containerSpacing2CSS } from '@acutech_appearance/customStyle';
import SelectRF from '@acutech_lib/SelectRF';
import InputRF from '@acutech_lib/InputRF';
import SearchIcon from '@mui/icons-material/Search';
import ClearAllIcon from '@mui/icons-material/ClearAll';
import { ISampleCollectionColumnDetails, ISampleCollectionTabDetails } from './IDms_sample_collection_sec';
import { GlobalDateTimeFormat, isParseDateFormatter } from '@acutech_utils/appConstants';
import { ChipTestStatus } from '@acutech_lib/ChipTestStatus';
import { AgGridReact } from 'ag-grid-react';
import { agGridThemeAT } from '@acutech_appearance/agGridThemes';
import { ColDef, ICellRendererParams } from 'ag-grid-community';
import { QueryObserverResult, RefetchOptions, useQuery } from '@tanstack/react-query';
import { GetPendingCollectionBillListEP } from '@acutech_WEP_FORMS/BMS/bms_billing_linesWEB/bms_billing_linesWEB';
import Dms_patient_sample_collection_item_details_sgm from './dms_patient_sample_collection_item_details_sgm';
import { iconSize_15px, iconSize_16px } from '@acutech_appearance/iconSize';
import { IDepartment } from '@acutech_WEP_GLOBAL/SYM/sym_departmentsWEB/Isym_departmentsWEB';
import { FormLabelAT } from '@acutech_lib/FormLabelAT';
import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight';
import AgGridCellRenderTwoLine from '@acutech_lib/CustomAgGridElements/AgGridCellRenderTwoLine ';
import PatientChipAT from '@acutech_lib/PatientChipAT';
interface IProp {
    handleOnOpen: (vOpen: boolean, bill_type: string) => void
    pending_collection_columns?: ISampleCollectionColumnDetails | undefined
    Departmentdata?: IDepartment[]
    Vdata?: string;
    VTodata?: string | null;
    Vfromdata?: string | null;
    tab_popup?: ISampleCollectionTabDetails | undefined
    deparmentGroupId?: number;
    tab_patient_sample_collection_popupViewAllowed?: boolean;
    tabitemAddAllow?: boolean
    refetchcountData: (options?: RefetchOptions | undefined) => Promise<QueryObserverResult<any, Error>>
}
export interface ISampleCollectionTabDefault {
    ddl_department: number[];
    tgl_bill_type?: string[]
    tgl_pending_all?: string | undefined
    txt_search_key?: string;
    ddl_status?: string;
    ddl_source?: string;
}
const initValues: ISampleCollectionTabDefault = {
    ddl_department: [],
    tgl_bill_type: [],
    tgl_pending_all: "",
    txt_search_key: '',
    ddl_status: "ACTIVE",
    ddl_source: ''

}




const ChipStatus = (props: ICellRendererParams) => (
    <Chip {...ChipTestStatus(props?.data?.collection_status)}>
        {props?.data?.collection_status}
    </Chip>

);
interface MyContext {
    selectedData: any;
}

const Dms_patient_sample_collection_pending_collection_tab_sgm = (props: IProp) => {
    const gridRef = React.useRef<AgGridReact>(null);
    const [selectedData, setSelectedData] = React.useState(null);
    const [selectedIndex, setSelectedIndex] = React.useState(null)
    const columns = props?.pending_collection_columns
    const formMethods = useForm<ISampleCollectionTabDefault>({
        defaultValues: initValues,
    });
    console.log("selectedData", selectedData)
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

    const CustomHeader = (props: any) => {
        const selectedData = props?.context?.selectedData;
        const setSelectedData = props?.setSelectedData;

        const handleClearSelection = () => {
            props.api.deselectAll();
            setSelectedData(null);
        };

        const handleSort = () => {
            const currentSort = props.column.getSort();
            let newSort = null;

            if (currentSort === 'asc') newSort = 'desc';
            else if (currentSort === 'desc') newSort = null;
            else newSort = 'asc';

            props.setSort(newSort, true);
        };

        return (
            <Stack
                direction="row"
                alignItems="center"
                sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    width: "100%",
                    cursor: "pointer"
                }}
                onClick={handleSort}
            >
                <Box>{props.displayName}</Box>

                {selectedData && (
                    <IconButton
                        onClick={(e) => {
                            e.stopPropagation();
                            handleClearSelection();
                        }}
                        sx={{
                            p: "2px",
                            backgroundColor: "white",
                            "&:hover": { backgroundColor: "white" },
                            borderRadius: "50%",
                            minWidth: "auto",
                            height: 24,
                            width: 24,
                            m: "2px"
                        }}
                    >
                        <KeyboardArrowRightIcon
                            sx={{
                                ...iconSize_16px,
                                color: "black"
                            }}
                        />
                    </IconButton>
                )}
            </Stack>
        );
    };

    React.useEffect(() => {
        if (gridRef.current && gridRef.current.api) {
            setTimeout(() => {
                gridRef.current!.api.refreshHeader();
            }, 0);
        }
    }, [selectedData]);

    React.useEffect(() => {
        const api = gridRef.current?.api;
        if (!api) return;
        api.refreshHeader();
        api.refreshCells({ columns: ['slNoCol'], force: true });
    }, [selectedData]);


    const watchedDepartment = watch("ddl_department");
    const columnDefs: any[] = React.useMemo(() => [
        {
            headerName: `${columns?.lbl_pending_sl_no?.column_display_name_1}`,
            headerTooltip: "Serial Number",
            minWidth: 35,
            maxWidth: 100,
            flex: 1,
            colId: 'slNoCol',
            sortable: false,
            filter: false,
            valueGetter: ({ node }: { node?: { rowIndex?: number | null } }) => (node?.rowIndex ?? -1) + 1,
            cellStyle: { textAlign: "center" },
            hide: !columns?.lbl_pending_sl_no?.column_visibility,
        },
        {
            headerName: "Reference Number/Date",
            headerTooltip: "Reference Number / Date",
            minWidth: 130,
            maxWidth: 200,
            flex: 1,
            colId: 'referenceCol',
            hide: !selectedData,
            valueGetter: (params: any) => {
                if (!params?.data) return null;
                const isBill = !!params.data?.billing_number;
                return {
                    title: isBill
                        ? params.data?.billing_number ?? ""
                        : params.data?.requisition_number ?? "",
                    subtitle: isBill
                        ? isParseDateFormatter(params.data?.billing_date as Date, GlobalDateTimeFormat())
                        : isParseDateFormatter(params.data?.requisition_date as Date, GlobalDateTimeFormat()),
                    isBill,
                };
            },
            cellRenderer: (params: ICellRendererParams) => {
                if (!params?.value) return null;
                const { title, subtitle, isBill } = params.value as any;
                return (
                    <AgGridCellRenderTwoLine
                        titleValue={title}
                        subtitleValue={subtitle}
                        titleTooltip={isBill ? "Bill Number" : "Requisition Number"}
                        subtitleTooltip={isBill ? "Bill Date" : "Requisition Date"}
                    />
                );
            },
            cellStyle: {},
        },

        {
            headerName: `${columns?.lbl_pending_bill_no?.column_display_name_1}`,
            headerTooltip: "Bill Number / Bill Date",
            minWidth: 130,
            maxWidth: 200,
            flex: 1,
            field: "billing_number",
            sortable: true,
            comparator: (valueA: any, valueB: any, nodeA: any, nodeB: any) => {
                const a = nodeA?.data?.billing_header_id ?? "";
                const b = nodeB?.data?.billing_header_id ?? "";
                return a > b ? 1 : a < b ? -1 : 0;
            },
            valueGetter: (params: any) => {
                if (!params?.data) return null;
                return {
                    title: params.data?.billing_number ?? "",
                    subtitle: isParseDateFormatter(params.data?.billing_date as Date, GlobalDateTimeFormat()),
                };
            },
            cellRenderer: (params: ICellRendererParams) => {
                if (!params?.value) return null;
                return (
                    <AgGridCellRenderTwoLine
                        titleValue={params.value.title}
                        subtitleValue={params.value.subtitle}
                        titleTooltip="Bill Number"
                        subtitleTooltip="Bill Date"
                    />
                );
            },
            cellStyle: {},
            hide: !columns?.lbl_pending_bill_no?.column_visibility || !!selectedData,
        },
        {
            headerName: `Patient Name`,
            headerTooltip: "Patient Name",
            minWidth: 150,
            maxWidth: 270,
            flex: 1,
            sortable: true,
            headerComponent: CustomHeader,
            headerComponentParams: {
                displayName: columns?.lbl_pending_patient_detail?.column_display_name_1,
                setSelectedData,
            },
            comparator: (valueA: any, valueB: any, nodeA: any, nodeB: any) => {
                const getName = (n: any) => {
                    try {
                        const p = JSON.parse(n?.data?.patient_visitor_details1 ?? "{}");
                        return (p?.patient_visitor_name ?? "").toString().toLowerCase();
                    } catch {
                        return "";
                    }
                };
                const a = getName(nodeA);
                const b = getName(nodeB);
                return a > b ? 1 : a < b ? -1 : 0;
            },
            cellRenderer: (params: ICellRendererParams) => {
                if (!params?.data) return null;
                return (
                    <PatientChipAT
                        patient_id={params.data.patient_id ?? null}
                        patient={JSON.parse(params.data.patient_visitor_details1) ?? null}
                    />
                );
            },
            cellRendererParams: {
                deferRender: true
            },
            cellStyle: {},
        },
        {
            headerName: "Requisition Date/No.",
            headerTooltip: "Requisition Date/Time",
            minWidth: 180,
            maxWidth: 250,
            flex: 1,
            field: "req_date",
            sortable: true,
            comparator: (valueA: any, valueB: any, nodeA: any, nodeB: any) => {
                const a = nodeA?.data?.requisition_header_id ?? "";
                const b = nodeB?.data?.requisition_header_id ?? "";
                return a > b ? 1 : a < b ? -1 : 0;
            },
            valueGetter: (params: any) => {
                if (!params?.data) return null;
                return {
                    title: params.data?.requisition_number ?? "",
                    subtitle: isParseDateFormatter(params.data?.requisition_date as Date, GlobalDateTimeFormat()),
                };
            },
            cellRenderer: (params: ICellRendererParams) => {
                if (!params?.value) return null;
                return (
                    <AgGridCellRenderTwoLine
                        titleValue={params.value.title}
                        subtitleValue={params.value.subtitle}
                        titleTooltip="Requisition Number"
                        subtitleTooltip="Requisition Date"
                    />
                );
            },
            hide: !!selectedData,
        },
        {
            headerName: `${columns?.lbl_pending_bill_status?.column_display_name_1}`,
            headerTooltip: "Requisition Status",
            minWidth: 100,
            maxWidth: 200,
            flex: 1,
            field: "collection_status",
            cellRenderer: (params: ICellRendererParams) => ChipStatus(params),
            hide: !columns?.lbl_pending_bill_status?.column_visibility,
            sortable: true,
            comparator: (a: string, b: string) => (a || "").localeCompare(b || ""),
        },
        {
            headerName: `${columns?.lbl_pending_bill_type?.column_display_name_1}`,
            headerTooltip: "Bill Type",
            minWidth: 70,
            maxWidth: 200,
            flex: 1,
            field: "bill_type",
            hide: !columns?.lbl_pending_bill_type?.column_visibility,
            sortable: true,
            comparator: (a: string, b: string) => (a || "").localeCompare(b || ""),
        },
    ], [columns, selectedData]);



    const { data: pendingCollection,
        refetch: refetchOnSearch,
        isLoading: ispendingCollectionloading,
        isFetching: ispendingCollectionFetching
    } = useQuery({
        // enabled: false,
        queryKey: ["pendingCollectionKey", props?.Vdata, props?.Vfromdata, props?.VTodata, props?.deparmentGroupId, watchedDepartment],
        queryFn: async () => {
            const vValue = getValues();
            const tgl_value = props?.Vdata === "ALL" ? "" : props?.Vdata
            return await GetPendingCollectionBillListEP(tgl_value, vValue.tgl_pending_all ?? '', vValue?.ddl_source ?? '', props?.Vfromdata ?? '', props?.VTodata ?? '', vValue?.ddl_status === 'ACTIVE' ? true : false, 5, 1, vValue.txt_search_key, '', vValue?.ddl_department?.join(','), props?.deparmentGroupId);
        },
    });

    const handleOnSearch = (async () => {
        await props?.refetchcountData();
        await refetchOnSearch();

        // setSelectedData(null);
        // setSelectedIndex(null);
    })
    const handleOnClear = (async () => {
        reset({ ...initValues });
        await refetchOnSearch()
    })

    const getReqTypeList = React.useMemo(() => {
        const fValue = columns?.tgl_bill_type?.column_filter_values;
        const filterOption: [{ value: string, code: string }] = fValue && fValue !== "" ? JSON.parse(fValue) : undefined;
        return filterOption;
    }, [columns?.tgl_bill_type?.column_filter_values]);
    const getpendingList = React.useMemo(() => {
        const fValue = columns?.ddl_source?.column_filter_values;
        const filterOption: [{ value: string, code: string }] = fValue && fValue !== "" ? JSON.parse(fValue) : undefined;
        return filterOption;
    }, [columns?.ddl_source?.column_filter_values]);
    const getstatus = React.useMemo(() => {
        const fValue = columns?.txt_pending_search_key?.column_filter_values;
        const filterOption: [{ value: string, code: string }] = fValue && fValue !== "" ? JSON.parse(fValue) : undefined;
        return filterOption;
    }, [columns?.txt_pending_search_key?.column_filter_values]);

    React.useEffect(() => {
        if (props?.Departmentdata?.length === 1) {
            const id = props?.Departmentdata[0]?.department_id ?? 0;
            setValue("ddl_department", [id]);
        }
    }, [props?.Departmentdata]);

    return (
        <FormProvider {...formMethods}>
            <Grid container sx={containerSpacing2CSS}>
                {columns?.ddl_source?.column_visibility && (
                    <Grid sm={2} xs={12}  >
                        <SelectRF name="ddl_source" label={null}
                            startDecorator={
                                <FormLabelAT>{columns?.ddl_source?.column_display_name_1} | </FormLabelAT>
                            }

                        >
                            <Option value={''} >{"All"}</Option>
                            {getpendingList?.map((item) => (
                                <Option key={item?.code} value={item?.code} >{item?.value}</Option>
                            ))}

                        </SelectRF>
                    </Grid>)}
                {columns?.ddl_pending_department?.column_visibility && (
                    <Grid sm={3} xs={12}  >
                        <SelectRF name="ddl_department" multiple label={null}
                            startDecorator={
                                <FormLabelAT>{columns?.ddl_pending_department?.column_display_name_1} | </FormLabelAT>
                            }

                        >
                            {props?.Departmentdata?.map((item) => (
                                <Option key={item.department_id} value={item.department_id}>{item.department_name}</Option>
                            ))}

                        </SelectRF>
                    </Grid>
                )}
                {columns?.txt_pending_search_key?.column_visibility && (
                    <Grid sm={3} xs={12} >
                        <InputRF name="txt_search_key" label={null}
                            startDecorator={
                                <FormLabelAT sx={{ paddingTop: "2.5px" }}>{columns?.txt_pending_search_key?.column_display_name_1} | </FormLabelAT>
                            }
                            endDecorator={
                                <SelectRF name="ddl_status">
                                    {
                                        getstatus?.map((x: { value: string, code: string; }) =>
                                            <Option key={x?.code} value={x?.code}>{x?.value}</Option>
                                        )}
                                </SelectRF>
                            }
                        >
                        </InputRF>
                    </Grid>
                )}
                <Grid sm={2} xs={12} md={2}>
                    <Stack sx={{ flexDirection: "row", alignSelf: "flex-end", justifyContent: "space-between", columnGap: 1, }}>
                        {columns?.btn_pending_search?.column_visibility && (
                            <Button about='search'
                                size="sm" title="Search" variant="soft" color="warning" onClick={handleOnSearch} loading={ispendingCollectionFetching || ispendingCollectionloading}
                                sx={{
                                    flexGrow: 1,
                                    padding: "0px",
                                    margin: "0px",
                                    lineHeight: 1,
                                }}
                                startDecorator={<SearchIcon sx={{ ...iconSize_15px }} />}>{columns?.btn_pending_search?.column_display_name_1}</Button>
                        )}
                        <IconButton about=" " variant="soft" color="danger" title="Clear" size="sm" onClick={handleOnClear}

                        >
                            <ClearAllIcon
                                sx={{ ...iconSize_15px }}
                            ></ClearAllIcon>
                        </IconButton>

                    </Stack>
                </Grid>

                <Grid container xs={12}>
                    <Grid
                        xs={12} sm={12}
                        md={selectedData ? 3.2 : 12}
                    >

                        <Box
                            className="ag-theme-balham"
                            sx={{
                                height: {
                                    xs: "calc(50vh - 115px)",
                                    sm: "calc(50vh - 115px)",
                                    md: "calc(100vh - 270px )",

                                }
                            }}
                        >
                            <AgGridReact
                                ref={gridRef}
                                rowData={pendingCollection?.data || []}
                                columnDefs={columnDefs}
                                rowSelection="single"
                                gridOptions={{
                                    theme: agGridThemeAT,

                                }}
                                context={{ selectedData }}
                                loading={ispendingCollectionFetching || ispendingCollectionloading}
                                defaultColDef={{
                                    sortable: true,
                                }}
                                getRowId={(p) =>
                                    `${p?.data?.billing_header_id}_${p?.data?.requisition_header_id}_${p?.data?.temp_bill_no}`
                                }
                                onSortChanged={(e) => e.api.refreshCells({ columns: ['slNoCol'], force: true })}
                                onFilterChanged={(e) => e.api.refreshCells({ columns: ['slNoCol'], force: true })}
                                onRowClicked={(e) => {
                                    setSelectedData(e.data);
                                    setSelectedIndex(e.data?.patient_id);
                                }}
                                rowStyle={{ cursor: "pointer" }}
                                tooltipShowDelay={200}
                                tooltipHideDelay={2000}
                                enableCellTextSelection
                                rowBuffer={5}
                                debounceVerticalScrollbar={true}
                                tooltipShowMode="whenTruncated"
                            />

                        </Box>

                    </Grid>
                    {selectedData && props?.tab_patient_sample_collection_popupViewAllowed && (

                        <Grid xs={12} sm={12} md={8.8}>
                            <Dms_patient_sample_collection_item_details_sgm
                                tabitemAddAllow={props?.tabitemAddAllow}
                                handleOnSearch={handleOnSearch}
                                selectedData={selectedData}
                                columns={columns}
                                tab_popup={props?.tab_popup}
                                tab_requisition_bill={props?.pending_collection_columns}
                                setSelectedData={setSelectedData}
                                setSelectedIndex={setSelectedIndex}
                            />

                        </Grid>
                    )}
                </Grid>
            </Grid>
        </FormProvider >
    )
}
export default React.memo(Dms_patient_sample_collection_pending_collection_tab_sgm);

Dms_patient_sample_collection_pending_collection_tab_sgm.displayName = 'Dms_patient_sample_collection_pending_collection_tab_sgm';