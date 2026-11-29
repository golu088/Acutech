import * as React from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import "@acutech_appearance/responsive_tabel.css";
import Typography from '@mui/joy/Typography';
import { Avatar, Box, Button, Card, CardContent, Chip, Grid, IconButton, Option, Stack } from '@mui/joy';
import { containerSpacing2CSS, CSSSubTiltle1, CSSTiltle1, toggleButton1CSS } from '@acutech_appearance/customStyle';
import ToggleButtonGroupRF from '@acutech_lib/ToggleButtonGroupRF';
import SelectRF from '@acutech_lib/SelectRF';
import InputRF from '@acutech_lib/InputRF';
import SearchIcon from '@mui/icons-material/Search';
import ClearAllIcon from '@mui/icons-material/ClearAll';
import { ISampleCollectionColumnDetails } from './IDms_sample_collection_sec';
import { ChipTestStatus } from '@acutech_lib/ChipTestStatus';
import { agGridThemeAT } from '@acutech_appearance/agGridThemes';
import { AgGridReact } from 'ag-grid-react';
import { ColDef, ICellRendererParams } from 'ag-grid-community';
import { GlobalDateTimeFormat, isParseDateFormatter } from '@acutech_utils/appConstants';
import { GetSampleRejectedListEP } from '@acutech_WEP_FORMS/DMS/dms_sample_collection_headersWEB/dms_sample_collection_headersWEB';
import { useQuery } from '@tanstack/react-query';
import { IDepartment } from '@acutech_WEP_GLOBAL/SYM/sym_departmentsWEB/Isym_departmentsWEB';
import { FormLabelAT } from '@acutech_lib/FormLabelAT';
import { iconSize_13px, iconSize_15px } from '@acutech_appearance/iconSize';
import {
    useFloating,
    autoUpdate,
    offset,
    flip,
    shift,
    useDismiss,
    useRole,
    useClick,
    useInteractions,
    FloatingFocusManager,
    arrow,
    FloatingArrow, FloatingPortal
} from "@floating-ui/react";
import AgGridCellRenderTwoLine from '@acutech_lib/CustomAgGridElements/AgGridCellRenderTwoLine ';
import PatientChipAT from '@acutech_lib/PatientChipAT';

interface Isubmit {
    isPopper: boolean;
    submitIndex: number;
    referenceElement: HTMLElement | null;
    data?: null;
}
interface IProps {
    collected_list_columns?: ISampleCollectionColumnDetails | undefined
    Vdata?: string;
    VTodata?: string | null;
    Vfromdata?: string | null;
    Departmentdata?: IDepartment[]
    deparmentGroupId?: number;
}
export interface ISampleCollectionTabDefault {
    ddl_department: number[]
    tgl_ipd_opd?: string[]
    tgl_source?: string
    tgl_pending_all?: string | undefined;
    txt_search_key?: string;
    ddl_status?: string;

}
const initValues: ISampleCollectionTabDefault = {
    ddl_department: [],
    tgl_ipd_opd: [],
    tgl_pending_all: "",
    tgl_source: '',
    txt_search_key: '',
    ddl_status: 'ACTIVE'

}
type SortConfig = {
    key: keyof AdjustmentItem;
    direction: 'asc' | 'desc';
};
type AdjustmentItem = {
    sl_no: number;
    reference_no: string;
    reference_date: string;
    rejected_on: string;
    result_entry_status: string;
    patient_name: string
    reg_no: string
    age_gender: string
    use_name: string;
    source: string
};

const patientDetailsRenderer = (props: ICellRendererParams) => (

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
            {props?.data?.patient_name}
        </Typography>
        {props?.data?.age && (
            <Typography
                // color="danger"
                // lineHeight={0.5}
                sx={{ ...CSSSubTiltle1 }}
            >
                {props?.data?.reg_no ?? ""} | {props?.data?.age ?? ''} | {(props?.data?.gender ?? "").replace(/(Male|Female)/i, (m: string[]) => m[0].toUpperCase())}

            </Typography>)}
    </Box>
);



const ItemDetails = (props: ICellRendererParams) => {
    const arrowRef = React.useRef(null);
    const [submit, setSubmit] = React.useState<Isubmit>({
        isPopper: false,
        submitIndex: 0,
        referenceElement: null,
        data: null
    });
    const { refs, floatingStyles, context } = useFloating({
        open: submit.isPopper,
        middleware: [
            offset(5),
            flip({ fallbackAxisSideDirection: "end", padding: 5 }),
            shift({ padding: 5 }),
            arrow({ element: arrowRef }),
        ],
        whileElementsMounted: autoUpdate
    });
    const click = useClick(context);
    const dismiss = useDismiss(context);
    const role = useRole(context);
    const { getReferenceProps, getFloatingProps } = useInteractions([click, dismiss, role]);

    const sampleItems = props?.data?.sample_items || [];


    // Handle hover trigger
    const handleHover = (event: React.MouseEvent<HTMLElement>) => {
        setSubmit({
            isPopper: true,
            submitIndex: 0,
            referenceElement: event.currentTarget,
            data: null
        });

    };

    // Handle close popper
    const handleHoverOut = () => {
        setSubmit({
            isPopper: false,
            submitIndex: 0,
            referenceElement: null,
            data: null
        });

    };



    if (sampleItems.length === 1) {
        const item = sampleItems[0];
        return (
            <Chip
                size="sm"
                {...ChipTestStatus(item?.result_entry_status_code)}
                sx={{
                    fontSize: '11px',
                    height: 20,
                    minWidth: 24,
                    padding: '0 6px',
                    borderRadius: '12px',
                }}
            >
                {item?.item_name}
            </Chip>
        );
    }

    const visibleChips = sampleItems.slice(0, 2);
    const extraCount = sampleItems.length - 2;

    return (
        <>
            <Stack direction="row" sx={{ display: 'flex', gap: '0.2px' }}>
                {visibleChips.map((item: any, index: number) => (
                    <Chip
                        key={index}
                        size="sm"
                        {...ChipTestStatus(item?.result_entry_status_code)}
                        sx={{
                            fontSize: '11px',
                            height: 20,
                            minWidth: 24,
                            padding: '0 6px',
                            borderRadius: '12px',
                        }}
                    >
                        {item?.item_name}
                    </Chip>
                ))}

                {extraCount > 0 && (
                    <Box
                        ref={refs.setReference ?? null}
                        onMouseEnter={handleHover}
                        onMouseLeave={handleHoverOut}
                    >
                        <Chip
                            size="sm"
                            sx={{
                                cursor: 'pointer',
                                borderRadius: '50%',
                                minWidth: 24,
                                height: 24,
                                padding: 0,
                                fontSize: '10px',
                                display: 'flex',
                                justifyContent: 'center',
                                alignItems: 'center',
                                fontWeight: 500,
                            }}
                        >
                            +{extraCount}
                        </Chip>
                    </Box>
                )}
            </Stack>

            {submit.isPopper && (
                <FloatingFocusManager context={context} modal={false}>
                    <FloatingPortal>
                        <div
                            style={{
                                zIndex: 999,
                                ...floatingStyles,
                                width: '250px'
                            }}
                            ref={refs.setFloating}
                            {...getFloatingProps()}
                        >
                            <FloatingArrow ref={arrowRef} context={context} fill="#c7dff7" />
                            <Card
                                variant="soft"
                                color="neutral"
                                sx={{
                                    overflow: "hidden",
                                    width: '230px',
                                    height: 'auto',
                                    maxHeight: { xs: '300px', md: '30vh' },
                                    zIndex: '9999999999',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    justifyContent: 'center',
                                }}
                            >
                                <CardContent
                                    orientation="vertical"
                                    sx={{
                                        overflow: 'auto',
                                        padding: 0,
                                        display: 'flex',
                                        flexDirection: 'column',
                                        gap: '1px',
                                    }}
                                >
                                    {sampleItems.map((item: any, index: number) => (
                                        <Chip
                                            key={index}
                                            size="sm"
                                            {...ChipTestStatus(item?.result_entry_status_code)}
                                            sx={{
                                                fontSize: '11px',
                                                height: 20,
                                                minWidth: 24,
                                                padding: '0 6px',
                                                borderRadius: '12px',
                                            }}
                                        >
                                            {item?.item_name}
                                        </Chip>
                                    ))}
                                </CardContent>
                            </Card>
                        </div>
                    </FloatingPortal>
                </FloatingFocusManager>
            )}
        </>
    );
};



const Dms_patient_sample_collection_rejected_list_tab_sgm = (props: IProps) => {
    const gridRef = React.useRef<AgGridReact>(null);
    const columns = props?.collected_list_columns
    const formMethods = useForm<ISampleCollectionTabDefault>({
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
        setFocus,
        formState: { isValid: fromIsValid },
    } = formMethods;
    const { data: rejectedlist,
        refetch: refetchOnSearch,
        isLoading: isrejectedlistloading,
        isFetching: isrejectedlistFetching
    } = useQuery({
        // enabled: false,
        queryKey: ["rejectedlistKey", props?.Vdata ?? '', props?.Vfromdata ?? '', props?.VTodata ?? '', props?.deparmentGroupId ?? ''],
        queryFn: async () => {
            const vValue = getValues();
            const tgl_value = props?.Vdata === "ALL" ? "" : props?.Vdata
            return await GetSampleRejectedListEP(tgl_value, vValue.tgl_pending_all, vValue.tgl_source, props?.deparmentGroupId, vValue.ddl_department?.join(','), props?.Vfromdata ?? '', props?.VTodata ?? '', vValue.ddl_status === "ACTIVE" ? true : false, 5, 1, vValue.txt_search_key, '');
        },
    });
    const handleOnSearch = (async () => {
        await refetchOnSearch()
    })
    const handleOnClear = (async () => {
        reset({ ...initValues });
        await refetchOnSearch()
    })
    const [columnDefs, setColumnDefs] = React.useState<ColDef[]>([
        {
            headerName: `${columns?.lbl_rejected_sl_no?.column_display_name_1}`,
            headerTooltip: "Serial Number",

            minWidth: 25,
            maxWidth: 40,
            colId: 'slNoCol',
            sortable: false,
            filter: false,
            valueGetter: ({ node }) => (node?.rowIndex ?? -1) + 1,
            cellStyle: { textAlign: "center" },
            hide: !columns?.lbl_rejected_sl_no?.column_visibility,
        },
        {
            headerName: "Sample Details",
            headerTooltip: "Sample Details",
            minWidth: 100,
            maxWidth: 150,
            flex: 1,
            sortable: true,
            comparator: (valueA: any, valueB: any, nodeA: any, nodeB: any) => {
                const a = nodeA?.data?.sample_collection_header_id ?? "";
                const b = nodeB?.data?.sample_collection_header_id ?? "";
                return a > b ? 1 : a < b ? -1 : 0;
            },
            valueGetter: (params: any) => {
                if (!params?.data) return null;
                return {
                    title: params.data?.sample_number ?? "",
                    subtitle: isParseDateFormatter(params.data?.collection_on as Date, GlobalDateTimeFormat()),
                };
            },
            cellRenderer: (params: ICellRendererParams) => {
                if (!params?.value) return null;
                return (
                    <AgGridCellRenderTwoLine
                        titleValue={params.value.title}
                        subtitleValue={params.value.subtitle}
                        titleTooltip="Sample Number"
                        subtitleTooltip="Collected On"
                    />
                );
            },
            cellStyle: {},
            hide: !columns?.lbl_pending_bill_no?.column_visibility,
        },
        {
            headerName: `${columns?.lbl_rejected_patient_details?.column_display_name_1}`,
            headerTooltip: "Patient Details",
            minWidth: 150,
            maxWidth: 200,
            flex: 1,
            sortable: true,
            comparator: (valueA: any, valueB: any, nodeA: any, nodeB: any) => {
                const getName = (n: any) => {
                    try {
                        const p = n?.data?.patient_visitor_details ?? "{}";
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
                        patient={params.data.patient_visitor_details ?? null}
                    />
                );
            },
            cellRendererParams: {
                deferRender: true
            },
            cellStyle: {},
            hide: !columns?.lbl_rejected_patient_details?.column_visibility,
        },



        {
            headerName: "Item Details",
            headerTooltip: "Item Details",
            field: "item_name",
            sortable: true,
            comparator: (a, b) => (a || "").localeCompare(b || ""),
            valueGetter: (params) => {
                const items = params.data?.sample_items;
                return items?.map((item: any) => item?.item_name).join(", ") || "";
            },
            minWidth: 300,
            maxWidth: 370,
            flex: 1,
            cellStyle: { paddingLeft: 0, paddingRight: 0 },
            cellRenderer: (params: ICellRendererParams) => ItemDetails(params),
            cellRendererParams: {
                deferRender: true
            },
            hide: !columns?.lbl_pending_bill_no?.column_visibility,
        },
        {
            headerName: `${columns?.lbl_rejected_reference_no?.column_display_name_1}`,
            headerTooltip: "Bill Reference Details",
            minWidth: 100,
            maxWidth: 150,
            flex: 1,
            sortable: true,
            comparator: (valueA: any, valueB: any, nodeA: any, nodeB: any) => {
                const a = nodeA?.data?.reference_header_id ?? "";
                const b = nodeB?.data?.reference_header_id ?? "";
                return a > b ? 1 : a < b ? -1 : 0;
            },
            valueGetter: (params: any) => {
                if (!params?.data) return null;
                return {
                    title: params.data?.reference_number ?? "",
                    subtitle: isParseDateFormatter(params.data?.reference_date as Date, GlobalDateTimeFormat()),
                };
            },
            cellRenderer: (params: ICellRendererParams) => {
                if (!params?.value) return null;
                return (
                    <AgGridCellRenderTwoLine
                        titleValue={params.value.title}
                        subtitleValue={params.value.subtitle}
                        titleTooltip="Reference Number"
                        subtitleTooltip="Reference Date"
                    />
                );
            },
            cellStyle: {},
            hide: !columns?.lbl_rejected_reference_no?.column_visibility,
        },
        {
            headerName: `${columns?.lbl_rejected_on?.column_display_name_1}`,
            headerTooltip: "Rejected Details",
            minWidth: 100,
            maxWidth: 150,
            flex: 1,
            sortable: true,
            comparator: (valueA: any, valueB: any, nodeA: any, nodeB: any) => {
                const a = nodeA?.data?.cancelled_on ?? "";
                const b = nodeB?.data?.cancelled_on ?? "";
                return a > b ? 1 : a < b ? -1 : 0;
            },
            valueGetter: (params: any) => {
                if (!params?.data) return null;
                return {
                    title: params.data?.cancelled_by_name ?? "",
                    subtitle: isParseDateFormatter(params.data?.cancelled_on as Date, GlobalDateTimeFormat()),
                };
            },
            cellRenderer: (params: ICellRendererParams) => {
                if (!params?.value) return null;
                return (
                    <AgGridCellRenderTwoLine
                        titleValue={params.value.title}
                        subtitleValue={params.value.subtitle}
                        titleTooltip="Cancelled By"
                        subtitleTooltip="Cancelled Date"
                    />
                );
            },
            cellStyle: {},
            hide: !columns?.lbl_rejected_on?.column_visibility,
        },

        {
            headerName: `${columns?.lbl_rejected_source?.column_display_name_1}`,
            headerTooltip: "Source",
            minWidth: 90,
            maxWidth: 150,
            flex: 1,
            field: "source_type",
            sortable: true,
            comparator: (a, b) => (a || "").localeCompare(b || ""),

            hide: !columns?.lbl_rejected_source?.column_visibility,

        },

    ]);

    const getReqTypeList = React.useMemo(() => {
        const fValue = columns?.tgl_rejected_requisition_list_type?.column_filter_values;
        const filterOption: [{ value: string, code: string }] = fValue && fValue !== "" ? JSON.parse(fValue) : undefined;
        return filterOption;
    }, [columns?.tgl_rejected_requisition_list_type?.column_filter_values]);
    const getpendingList = React.useMemo(() => {
        const fValue = columns?.tgl_rejected_tab_all?.column_filter_values;
        const filterOption: [{ value: string, code: string }] = fValue && fValue !== "" ? JSON.parse(fValue) : undefined;
        return filterOption;
    }, [columns?.tgl_rejected_tab_all?.column_filter_values]);
    const getstatus = React.useMemo(() => {
        const fValue = columns?.txt_rejected_search_key?.column_filter_values;
        const filterOption: [{ value: string, code: string }] = fValue && fValue !== "" ? JSON.parse(fValue) : undefined;
        return filterOption;
    }, [columns?.txt_rejected_search_key?.column_filter_values]);
    const getsource = React.useMemo(() => {
        const fValue = columns?.tgl_rejected_source?.column_filter_values;
        const filterOption: [{ value: string, code: string }] = fValue && fValue !== "" ? JSON.parse(fValue) : undefined;
        return filterOption;
    }, [columns?.tgl_rejected_source?.column_filter_values]);

    React.useEffect(() => {
        if (props?.Departmentdata?.length === 1) {
            const id = props?.Departmentdata[0]?.department_id ?? 0;
            setValue("ddl_department", [id]);
        }
    }, [props?.Departmentdata]);
    return (
        <FormProvider {...formMethods}>
            <Grid container sx={containerSpacing2CSS}>
                {columns?.tgl_rejected_requisition_list_type?.column_visibility && (
                    <Grid sx={{
                        display: "flex",
                        justifyContent: "center",
                        // marginTop: -0.5,
                        // zIndex: 0
                    }} >
                        <ToggleButtonGroupRF name={"tgl_ipd_opd"} color="primary"
                            label={columns?.tgl_rejected_requisition_list_type?.column_display_name_1}>
                            {
                                getReqTypeList?.map((x: { value: string, code: string; }) =>
                                    <Button size="sm" value={x?.code} sx={{ ...toggleButton1CSS }} key={x?.value}>
                                        {x?.value}
                                    </Button>)}
                        </ToggleButtonGroupRF>
                        {columns?.tgl_rejected_tab_all?.column_visibility && (
                            <ToggleButtonGroupRF name={"tgl_pending_all"} color="primary"
                                label="">
                                {
                                    getpendingList?.map((x: { value: string, code: string; }) =>
                                        <Button size="sm" value={x?.code} key={x?.code}>
                                            {x?.value}
                                        </Button>
                                    )}
                            </ToggleButtonGroupRF>
                        )}
                    </Grid>
                )}

                {columns?.tgl_rejected_source?.column_visibility && (
                    <Grid sm={2} xs={12}  >
                        <SelectRF name="tgl_source" label={null}
                            startDecorator={
                                <FormLabelAT>{columns?.tgl_rejected_source?.column_display_name_1} | </FormLabelAT>
                            }

                        >
                            <Option value={''} >{"All"}</Option>
                            {getsource?.map((item) => (
                                <Option key={item?.code} value={item?.code} >{item?.value}</Option>
                            ))}

                        </SelectRF>
                    </Grid>)}
                {columns?.ddl_rejected_department?.column_visibility && (
                    <Grid md={3} xs={6} sm={6}>
                        <SelectRF name="ddl_department" multiple
                            label={null}
                            startDecorator={
                                // <Typography level="body-sm">{columns?.ddl_rejected_department?.column_display_name_1} | </Typography>
                                <FormLabelAT>{columns?.ddl_rejected_department?.column_display_name_1} | </FormLabelAT>
                            }
                        >
                            {props?.Departmentdata?.map((item) => (
                                <Option key={item.department_id} value={item.department_id}>{item.department_name}</Option>
                            ))}
                        </SelectRF>
                    </Grid>
                )}
                {columns?.txt_rejected_search_key?.column_visibility && (

                    <Grid md={3} xs={6} sm={6}>
                        <InputRF name="txt_search_key"
                            label={null} startDecorator={
                                // <Typography level="body-sm">{columns?.txt_rejected_search_key?.column_display_name_1} | </Typography>
                                <FormLabelAT sx={{ paddingTop: "2.5px" }}>{columns?.txt_rejected_search_key?.column_display_name_1} | </FormLabelAT>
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
                        {columns?.btn_rejected_search?.column_visibility && (
                            <Button about='search'
                                size="sm" title="Search" variant="soft" color="warning" onClick={handleOnSearch} loading={isrejectedlistFetching || isrejectedlistloading}

                                sx={{
                                    flexGrow: 1,
                                    padding: "0px",
                                    margin: "0px",
                                    lineHeight: 1,
                                }}
                                startDecorator={<SearchIcon sx={{ ...iconSize_15px }} />}>{columns?.btn_rejected_search?.column_display_name_1}</Button>
                        )}
                        <IconButton about=" " variant="soft" color="danger" title="Clear" size="sm" onClick={handleOnClear}

                        >
                            <ClearAllIcon sx={{ ...iconSize_15px }} />
                        </IconButton>

                    </Stack>
                </Grid>
                <Grid container xs={12}>
                    <Grid
                        xs={12}
                    >
                        <Box
                            className="ag-theme-balham"
                            sx={{ height: "calc(100vh - 270px )" }}
                        >
                            <AgGridReact
                                ref={gridRef}
                                rowData={rejectedlist?.data || []}
                                columnDefs={columnDefs}
                                gridOptions={{
                                    theme: agGridThemeAT,

                                }}
                                loading={isrejectedlistFetching || isrejectedlistloading}
                                getRowId={(p) =>
                                    `${p?.data?.sample_collection_header_id}`
                                }
                                // getRowId={(p) => String(p.data?.collection_on ?? p.data?.source_type ?? p.data?.reference_date ?? p.data?.item_name ?? p.data?.patient_name)}
                                onSortChanged={(e) => e.api.refreshCells({ columns: ['slNoCol'], force: true })}
                                onFilterChanged={(e) => e.api.refreshCells({ columns: ['slNoCol'], force: true })}
                                tooltipShowDelay={200}
                                tooltipHideDelay={2000}
                                enableCellTextSelection
                                rowBuffer={5}
                                debounceVerticalScrollbar={true}
                                tooltipShowMode="whenTruncated"
                            />

                        </Box>
                    </Grid>
                </Grid>
            </Grid>


        </FormProvider >
    )
}
export default React.memo(Dms_patient_sample_collection_rejected_list_tab_sgm);

Dms_patient_sample_collection_rejected_list_tab_sgm.displayName = 'Dms_patient_sample_collection_rejected_list_tab_sgm';
