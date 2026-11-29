import * as React from 'react';
import "@acutech_appearance/responsive_tabel.css";
import { FormProvider, useForm } from 'react-hook-form';
import Typography from '@mui/joy/Typography';
import { Avatar, Box, Button, Card, CardContent, Chip, Grid, IconButton, Option, Stack } from '@mui/joy';
import { containerSpacing2CSS, CSSSubTiltle1, CSSTiltle1 } from '@acutech_appearance/customStyle';
import ToggleButtonGroupRF from '@acutech_lib/ToggleButtonGroupRF';
import SelectRF from '@acutech_lib/SelectRF';
import InputRF from '@acutech_lib/InputRF';
import SearchIcon from '@mui/icons-material/Search';
import ClearAllIcon from '@mui/icons-material/ClearAll';
import { ISampleCollectionColumnDetails } from './IDms_sample_collection_sec';
import { ChipTestStatus } from '@acutech_lib/ChipTestStatus';
import { ColDef, ICellRendererParams } from 'ag-grid-community';
import { GlobalDateTimeFormat, isParseDateFormatter } from '@acutech_utils/appConstants';
import { AgGridReact } from 'ag-grid-react';
import { agGridThemeAT } from '@acutech_appearance/agGridThemes';
import { GetSampleRejectedListEP } from '@acutech_WEP_FORMS/DMS/dms_sample_collection_headersWEB/dms_sample_collection_headersWEB';
import { useQuery } from '@tanstack/react-query';
import { IDepartment } from '@acutech_WEP_GLOBAL/SYM/sym_departmentsWEB/Isym_departmentsWEB';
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

interface Isubmit {
    isPopper: boolean;
    submitIndex: number;
    referenceElement: HTMLElement | null;
    data?: null;
}
interface IProps {
    rejected_list_columns?: ISampleCollectionColumnDetails | undefined
    Departmentdata?: IDepartment[]
    selectedTab?: number
    Vdata?: string;
    VTodata?: Date | null;
    Vfromdata?: Date | null;
    deparmentGroupId?: number;
}
export interface ISampleCollectionTabDefault {
    ddl_department: number[];
    tgl_ipd_opd?: string[]
    tgl_source?: string[]
    tgl_pending_all?: string | undefined
    txt_search_key?: string;
    ddl_status?: string;
}
const initValues: ISampleCollectionTabDefault = {
    ddl_department: [],
    tgl_ipd_opd: ["IPD", "OPD", "Casulaty"],
    tgl_pending_all: "",
    tgl_source: ["REQUISITION", "BILLING"],
    txt_search_key: '',
    ddl_status: 'ACTIVE',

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
    equipment_name: string
    reg_no: string
    age_gender: string
    use_name: string;
    source: string
    chk_name: string
};
const EquipmentDetailsRenderer = (props: ICellRendererParams) => (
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
            {props?.data?.machine_name}
        </Typography>
        {props?.data?.machine_modal_number && (
            <Typography
                sx={{ ...CSSSubTiltle1 }}
            >
                {props?.data?.machine_modal_number ?? ""}

            </Typography>
        )}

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

    // Floating UI hooks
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
                                    maxHeight: { xs: '300px', md: '30vh' }, // max-height for different screen sizes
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
// const ItemDetails = (props: ICellRendererParams) => {
//     const sampleItems = props?.data?.sample_items;

//     return (
//         <Stack direction="row" sx={{ display: 'flex', gap: '0.2px', }}>
//             {sampleItems?.map((item: any, index: number) => (
//                 <Chip key={index} {...ChipTestStatus(item?.result_entry_status_code)} >{item?.item_name}</Chip>
//             ))}
//         </Stack>
//     )
// };
const linkBillingNumber = (
    props: ICellRendererParams,

) => {

    return (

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
                {isParseDateFormatter(props.data.collection_on, GlobalDateTimeFormat())}
            </Typography>
            <Typography sx={{ ...CSSSubTiltle1 }} >
                {props.data.sample_number}
            </Typography>
        </Box>



    );
};
const RefernceDetails = (
    props: ICellRendererParams,

) => {

    return (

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
                {isParseDateFormatter(props.data.reference_date, GlobalDateTimeFormat())}
            </Typography>
            <Typography sx={{ ...CSSSubTiltle1 }} >
                {props.data.reference_number}
            </Typography>
        </Box>



    );
};
const RejectedDetails = (
    props: ICellRendererParams,

) => {

    return (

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
                {isParseDateFormatter(props.data.cancelled_on, GlobalDateTimeFormat())}
            </Typography>
            <Typography sx={{ ...CSSSubTiltle1 }} >
                {props.data.cancelled_by_name}
            </Typography>
        </Box>



    );
};
const Dms_equipment_sample_collection_rejected_list_tab_sgm = (props: IProps) => {
    const gridRef = React.useRef<AgGridReact>(null);
    const columns = props?.rejected_list_columns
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
        queryKey: ["EqrejectedlistKey", props?.Vdata ?? '', props?.Vfromdata ?? '', props?.VTodata ?? '', props?.deparmentGroupId ?? ''],
        queryFn: async () => {
            const vValue = getValues();
            const tgl_value = props?.Vdata === "ALL" ? "" : props?.Vdata
            return await GetSampleRejectedListEP(tgl_value, vValue.tgl_pending_all, vValue.tgl_source?.join(','), props?.deparmentGroupId, vValue.ddl_department?.join(','), props?.Vfromdata?.toISOString() ?? '', props?.VTodata?.toISOString() ?? '', vValue.ddl_status === "ACTIVE" ? true : false, 5, 1, vValue.txt_search_key, '', "EQUIPMENT");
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
            headerName: `${columns?.lbl_equipment_rejected_sl_no?.column_display_name_1}`,
            headerTooltip: "Serial Number",
            minWidth: 35,
            maxWidth: 100,
            flex: 1,
            colId: 'slNoCol',
            sortable: false,
            filter: false,
            valueGetter: ({ node }) => (node?.rowIndex ?? -1) + 1,
            cellStyle: { textAlign: "center" },

            hide: !columns?.lbl_equipment_rejected_sl_no?.column_visibility,
        },

        {
            headerName: "Sample Details",
            headerTooltip: "Sample Details",
            field: "collection_on",
            sortable: true,
            comparator: (a, b) => (a || "").localeCompare(b || ""),
            minWidth: 110,
            maxWidth: 270,
            flex: 1,
            cellStyle: { paddingLeft: 0, paddingRight: 0 },
            cellRenderer: (params: ICellRendererParams) =>
                linkBillingNumber(params),
            // hide: !columns?.lbl_pending_bill_no?.column_visibility,
        },
        {
            headerName: `${columns?.lbl_rejected_equipment_details?.column_display_name_1}`,
            headerTooltip: "Equipment Details",
            width: 200,
            cellStyle: { paddingLeft: 0, paddingRight: 0 },
            cellRenderer: (params: ICellRendererParams) => EquipmentDetailsRenderer(params),
            hide: !columns?.lbl_rejected_equipment_details?.column_visibility,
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
            minWidth: 110,
            maxWidth: 270,
            flex: 1,
            cellStyle: { paddingLeft: 0, paddingRight: 0 },
            cellRenderer: (params: ICellRendererParams) => ItemDetails(params),
            // hide: !columns?.lbl_pending_bill_no?.column_visibility,
        },
        {
            headerName: `${columns?.lbl_equipment_rejected_reference_no?.column_display_name_1}`,
            headerTooltip: " Bill Reference Details",
            minWidth: 150,
            maxWidth: 180,
            flex: 1,
            field: "reference_date",
            sortable: true,
            comparator: (a, b) => (a || "").localeCompare(b || ""),
            cellRenderer: (params: ICellRendererParams) =>
                RefernceDetails(params),
            cellStyle: { paddingLeft: 0, paddingRight: 0 },
            hide: !columns?.lbl_equipment_rejected_reference_no?.column_visibility,


        },
        {
            headerName: `${columns?.lbl_equipment_rejected_by?.column_display_name_1}`,
            headerTooltip: "Rejected Details",
            minWidth: 120,
            maxWidth: 150,
            flex: 1,
            cellRenderer: (params: ICellRendererParams) =>
                RejectedDetails(params),
            cellStyle: { paddingLeft: 0, paddingRight: 0 },
            hide: !columns?.lbl_equipment_rejected_by?.column_visibility,
        },
        {
            headerName: `${columns?.lbl_equipment_rejected_source?.column_display_name_1}`,
            headerTooltip: "Source",
            width: 100,
            field: "source_type",
            cellStyle: { paddingLeft: 0, paddingRight: 0 },
            hide: !columns?.lbl_equipment_rejected_source?.column_visibility,


        },

        // {
        //     headerName: `${columns?.lbl_equipment_rejected_reference_no?.column_display_name_1}`,
        //     headerTooltip: "Reference Number",
        //     width: 100,
        //     field: "reference_number",
        //     cellStyle: { paddingLeft: 0, paddingRight: 0 },
        //     hide: !columns?.lbl_equipment_rejected_reference_no?.column_visibility,


        // },
        // {
        //     headerName: `${columns?.lbl_equipment_rejected_reference_date?.column_display_name_1}`,
        //     headerTooltip: "Reference Date/Time",
        //     width: 120,
        //     field: "reference_date",
        //     valueFormatter: (params) =>
        //         isParseDateFormatter(params.value, GlobalDateTimeFormat()),
        //     cellStyle: { paddingLeft: 0, paddingRight: 0 },
        //     hide: !columns?.lbl_equipment_rejected_reference_date?.column_visibility,
        // },
        // {
        //     headerName: `${columns?.lbl_equipment_rejected_on?.column_display_name_1}`,
        //     headerTooltip: "Rejected On",
        //     width: 180,
        //     field: "rejected_on",
        //     cellStyle: { paddingLeft: 0, paddingRight: 0 },
        //     hide: !columns?.lbl_equipment_rejected_on?.column_visibility,
        // },
        // {
        //     headerName: `${columns?.lbl_equipment_rejected_result_entry_status?.column_display_name_1}`,
        //     headerTooltip: "Requisition Status",
        //     width: 150,
        //     field: "result_entry_status",
        //     cellStyle: { paddingLeft: 0, paddingRight: 0 },
        //     cellRenderer: (params: ICellRendererParams) => ChipStatus(params),
        //     hide: !columns?.lbl_equipment_rejected_result_entry_status?.column_visibility,
        // },
        // {
        //     headerName: `${columns?.lbl_equipment_rejected_by?.column_display_name_1}`,
        //     headerTooltip: "Rejected By",
        //     width: 200,
        //     cellStyle: { paddingLeft: 0, paddingRight: 0 },
        //     cellRenderer: (params: ICellRendererParams) => consultDetailsRenderer(params),
        //     hide: !columns?.lbl_equipment_rejected_by?.column_visibility,
        // },

        // {
        //     headerName: `${columns?.lbl_rejected_equipment_details?.column_display_name_1}`,
        //     headerTooltip: "Equipment Details",
        //     width: 200,
        //     cellStyle: { paddingLeft: 0, paddingRight: 0 },
        //     cellRenderer: (params: ICellRendererParams) => patientDetailsRenderer(params),
        //     hide: !columns?.lbl_rejected_equipment_details?.column_visibility,
        // },
    ]);
    const getpendingList = React.useMemo(() => {
        const fValue = columns?.tgl_equipment_rejected_tab_all?.column_filter_values;
        const filterOption: [{ value: string, code: string }] = fValue && fValue !== "" ? JSON.parse(fValue) : undefined;
        return filterOption;
    }, [columns?.tgl_equipment_rejected_tab_all?.column_filter_values]);
    const getstatus = React.useMemo(() => {
        const fValue = columns?.txt_equipment_rejected_search_key?.column_filter_values;
        const filterOption: [{ value: string, code: string }] = fValue && fValue !== "" ? JSON.parse(fValue) : undefined;
        return filterOption;
    }, [columns?.txt_equipment_rejected_search_key?.column_filter_values]);
    const getsource = React.useMemo(() => {
        const fValue = columns?.tgl_equipment_rejected_source?.column_filter_values;
        const filterOption: [{ value: string, code: string }] = fValue && fValue !== "" ? JSON.parse(fValue) : undefined;
        return filterOption;
    }, [columns?.tgl_equipment_rejected_source?.column_filter_values]);

    React.useEffect(() => {
        if (props?.Departmentdata?.length === 1) {
            const id = props?.Departmentdata[0]?.department_id ?? 0;
            setValue("ddl_department", [id]);
        }
    }, [props?.Departmentdata, props?.selectedTab]);
    return (
        <FormProvider {...formMethods}>
            <Grid container sx={containerSpacing2CSS}>
                {/* <Grid sx={{ display: "flex", flexDirection: "row" }} gap={0.5}>
                    {columns?.tgl_equipment_rejected_tab_all?.column_visibility && (
                        <ToggleButtonGroupRF name={"tgl_pending_all"} variant={"soft"} color="primary"
                            label="">
                            {
                                getpendingList?.map((x: { value: string, code: string; }) =>
                                    <Button size="sm" value={x?.code} key={x?.code}>
                                        {x?.value}
                                    </Button>
                                )}
                        </ToggleButtonGroupRF>
                    )}
                    {columns?.tgl_equipment_rejected_source?.column_visibility && (
                        <ToggleButtonGroupRF name={"tgl_source"} variant={"soft"} color="primary"
                            label={columns?.tgl_equipment_rejected_source?.column_display_name_1}>
                            {
                                getsource?.map((x: { value: string, code: string; }) =>
                                    <Button size="sm" value={x?.code} key={x?.code}>
                                        {x?.value}
                                    </Button>
                                )}
                        </ToggleButtonGroupRF>
                    )}
                </Grid> */}

                {columns?.ddl_equipment_department?.column_visibility && (
                    <Grid sm={2} xs={12}>
                        <SelectRF name="ddl_department" multiple
                            label={null}
                            startDecorator={<Typography level="body-sm">{columns?.ddl_equipment_department?.column_display_name_1} | </Typography>}
                        >
                            {props?.Departmentdata?.map((item) => (
                                <Option key={item.department_id} value={item.department_id}>{item.department_name}</Option>
                            ))}
                        </SelectRF>
                    </Grid>
                )}
                {columns?.txt_equipment_search_key?.column_visibility && (
                    <Grid sm={3} xs={12}>
                        <InputRF name="txt_search_key" label={null}
                            startDecorator={<Typography level="body-sm">{columns?.txt_equipment_search_key?.column_display_name_1} | </Typography>}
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
                    <Stack sx={{ flexDirection: "row", alignSelf: "flex-end", justifyContent: "space-between", columnGap: 1 }}>
                        {columns?.btn_equipment_search?.column_visibility && (
                            <Button size="sm" title="Search" variant="soft" color="warning"
                                sx={{
                                    flexGrow: 1,
                                    padding: "0px",
                                    margin: "0px",
                                    minHeight: "27px",
                                    height: "27px",
                                    lineHeight: 1,
                                    fontSize: "12px",
                                }}
                                onClick={handleOnSearch} loading={isrejectedlistFetching || isrejectedlistloading}
                                startDecorator={<SearchIcon />}>{columns?.btn_equipment_search?.column_display_name_1}</Button>
                        )}
                        <IconButton variant="soft" color="danger" title="Clear" size="sm"
                            onClick={() => handleOnClear}
                            sx={{
                                // flexGrow: 1,
                                padding: "0px",
                                margin: "0px",
                                minHeight: "27px",
                                height: "27px",
                                lineHeight: 1,
                                fontSize: "12px",
                            }}
                        >
                            <ClearAllIcon></ClearAllIcon>
                        </IconButton>
                        {/* {columns?.btn_equipment_save?.column_visibility && (
                                                        <Button startDecorator={<SaveIcon />}>{columns?.btn_equipment_save?.column_display_name_1}</Button>
                                                    )} */}
                    </Stack>
                </Grid>
                <Grid xs={12}>
                    <Box
                        className="ag-theme-balham"
                        sx={{ height: "calc(100vh - 270px )" }}
                    >
                        <AgGridReact
                            ref={gridRef}
                            rowData={rejectedlist?.data ?? []}
                            columnDefs={columnDefs}
                            gridOptions={{
                                theme: agGridThemeAT,

                            }}
                            loading={isrejectedlistFetching || isrejectedlistloading}
                            // getRowId={(p) => String(p.data?.collection_on ?? p.data?.source_type ?? p.data?.reference_date ?? p.data?.item_name ?? p.data?.patient_name)}
                            onSortChanged={(e) => e.api.refreshCells({ columns: ['slNoCol'], force: true })}
                            onFilterChanged={(e) => e.api.refreshCells({ columns: ['slNoCol'], force: true })}
                            getRowId={(params) => params.data.id ?? ''}
                        />

                    </Box>
                </Grid>
            </Grid>



        </FormProvider >
    )
}
export default React.memo(Dms_equipment_sample_collection_rejected_list_tab_sgm);

Dms_equipment_sample_collection_rejected_list_tab_sgm.displayName = 'Dms_equipment_sample_collection_rejected_list_tab_sgm';
