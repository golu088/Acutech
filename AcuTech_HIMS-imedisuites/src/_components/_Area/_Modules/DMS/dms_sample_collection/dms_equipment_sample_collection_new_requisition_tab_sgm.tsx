import * as React from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import Typography from '@mui/joy/Typography';
import "@acutech_appearance/responsive_tabel.css";
import { Box, Button, Chip, Grid, IconButton, Option, Stack } from '@mui/joy';
import { containerSpacing2CSS, CSSbuttonStyle1, CSSSubTiltle1, CSSTiltle1 } from '@acutech_appearance/customStyle';
import SelectRF from '@acutech_lib/SelectRF';
import InputRF from '@acutech_lib/InputRF';
import SearchIcon from '@mui/icons-material/Search';
import ClearAllIcon from '@mui/icons-material/ClearAll';
import { ISampleCollectionColumnDetails, ISampleCollectionTabDetails } from './IDms_sample_collection_sec';
import { GlobalDateTimeFormat, isParseDateFormatter } from '@acutech_utils/appConstants';
import { ChipTestStatus } from '@acutech_lib/ChipTestStatus';
import { ColDef, ICellRendererParams } from 'ag-grid-community';
import { SxProps } from '@mui/joy/styles/types';
import { AgGridReact } from 'ag-grid-react';
import { agGridThemeAT } from '@acutech_appearance/agGridThemes';
import Dms_equipment_sample_collection_item_details_sgm from './dms_equipment_sample_collection_item_details_sgm';
import { useQuery } from '@tanstack/react-query';
import { GetRequisitionCollectionEquipmentListEP } from '@acutech_WEP_FORMS/HCS/hcs_requisition_headersWEB/hcs_requisition_headersWEB';
import { IDepartment } from '@acutech_WEP_GLOBAL/SYM/sym_departmentsWEB/Isym_departmentsWEB';
import { FormLabelAT } from '@acutech_lib/FormLabelAT';
import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight';
import { iconSize_16px } from '@acutech_appearance/iconSize';



const adjustmentList = [
    { requisition_no: "R/000005/19-20", requisition_status: "Pending", requisition_date_with_time: "2025-09-10T18:30:00", type: "IPD", doctor_name: "Dr. Priya Sharma", doctor_code: "D10001", department_name: "Pathology", equipment_name: "MRI Scanner", reg_no: "010630", age_gender: "24/M", patient_name: "Rohit Mehra" },
    { requisition_no: "R/000005/19-20", requisition_status: "Partial Pending", requisition_date_with_time: "2025-09-11T10:00:00", type: "OPD", doctor_name: "Dr. Aman Kapoor", doctor_code: "D10002", department_name: "Pathology", equipment_name: "X-Ray Machine", reg_no: "010631", age_gender: "25/M", patient_name: "Suresh Yadav" },
    { requisition_no: "R/000005/19-20", requisition_status: "Completed", requisition_date_with_time: "2025-09-12T14:45:00", type: "IPD", doctor_name: "Dr. Neha Verma", doctor_code: "D10003", department_name: "Pathology", equipment_name: "Ultrasound Machine", reg_no: "010632", age_gender: "26/M", patient_name: "Ajay Bansal" },
    { requisition_no: "R/000005/19-20", requisition_status: "Partial Pending", requisition_date_with_time: "2025-09-13T09:30:00", type: "IPD", doctor_name: "Dr. Ravi Joshi", doctor_code: "D10004", department_name: "Radiology", equipment_name: "Ventilator", reg_no: "010633", age_gender: "32/M", patient_name: "Kunal Thakur" },
    { requisition_no: "R/000005/19-20", requisition_status: "Pending", requisition_date_with_time: "2025-09-14T16:00:00", type: "IPD", doctor_name: "Dr. Swati Nair", doctor_code: "D10005", department_name: "Radiology", equipment_name: "Infusion Pump", reg_no: "010634", age_gender: "45/M", patient_name: "Vikram Sethi" },
    { requisition_no: "R/000005/19-20", requisition_status: "Partial Pending", requisition_date_with_time: "2025-09-15T11:15:00", type: "IPD", doctor_name: "Dr. Ankit Rao", doctor_code: "D10006", department_name: "Radiology", equipment_name: "CT Scanner", reg_no: "010635", age_gender: "43/M", patient_name: "Ramesh Kaul" },
    { requisition_no: "R/000005/19-20", requisition_status: "Partial Pending", requisition_date_with_time: "2025-09-16T08:30:00", type: "OPD", doctor_name: "Dr. Kavita Dixit", doctor_code: "D10007", department_name: "Pathology", equipment_name: "Surgical Lights", reg_no: "010636", age_gender: "30/M", patient_name: "Nitin Jain" },
    { requisition_no: "R/000005/19-20", requisition_status: "Partial Pending", requisition_date_with_time: "2025-09-17T13:50:00", type: "OPD", doctor_name: "Dr. Rajeev Kumar", doctor_code: "D10008", department_name: "Pathology", equipment_name: "MRI Scanner", reg_no: "010637", age_gender: "35/M", patient_name: "Harsh Sharma" },
    { requisition_no: "R/000005/19-20", requisition_status: "Partial Pending", requisition_date_with_time: "2025-09-18T15:20:00", type: "OPD", doctor_name: "Dr. Meena Patel", doctor_code: "D10009", department_name: "Pathology", equipment_name: "ECG Machine", reg_no: "010638", age_gender: "25/M", patient_name: "Sumit Raj" },
    { requisition_no: "R/000005/19-20", requisition_status: "Pending", requisition_date_with_time: "2025-09-19T17:10:00", type: "IPD", doctor_name: "Dr. Karan Malhotra", doctor_code: "D10010", department_name: "Cardiology", equipment_name: "Defibrillator", reg_no: "010639", age_gender: "46/M", patient_name: "Ravi Singh" },
    { requisition_no: "R/000005/19-20", requisition_status: "Partial Pending", requisition_date_with_time: "2025-09-20T10:10:00", type: "IPD", doctor_name: "Dr. Sneha Das", doctor_code: "D10011", department_name: "Neurology", equipment_name: "EEG Machine", reg_no: "010640", age_gender: "56/M", patient_name: "Arvind Pathak" },
    { requisition_no: "R/000005/19-20", requisition_status: "Completed", requisition_date_with_time: "2025-09-21T11:00:00", type: "OPD", doctor_name: "Dr. Tanvi Mehra", doctor_code: "D10012", department_name: "Orthopedics", equipment_name: "Traction Bed", reg_no: "010641", age_gender: "34/M", patient_name: "Manish Roy" },
    { requisition_no: "R/000005/19-20", requisition_status: "Pending", requisition_date_with_time: "2025-09-22T12:30:00", type: "IPD", doctor_name: "Dr. Ashok Desai", doctor_code: "D10013", department_name: "Urology", equipment_name: "Dialysis Machine", reg_no: "010642", age_gender: "40/M", patient_name: "Tarun Bhatia" },
    { requisition_no: "R/000005/19-20", requisition_status: "Partial Pending", requisition_date_with_time: "2025-09-23T14:20:00", type: "OPD", doctor_name: "Dr. Monica Arora", doctor_code: "D10014", department_name: "Dermatology", equipment_name: "Examination Table", reg_no: "010643", age_gender: "28/M", patient_name: "Yash Tiwari" },
    { requisition_no: "R/000005/19-20", requisition_status: "Completed", requisition_date_with_time: "2025-09-24T16:50:00", type: "IPD", doctor_name: "Dr. Gaurav Mathur", doctor_code: "D10015", department_name: "ENT", equipment_name: "Laryngoscope", reg_no: "010644", age_gender: "37/M", patient_name: "Devendra Joshi" }
];

interface IProps {
    handleOnOpen: (vOpen: boolean, vDtat: string) => void
    new_requisition_columns?: ISampleCollectionColumnDetails | undefined;
    tab_popup?: ISampleCollectionTabDetails | undefined
    Departmentdata?: IDepartment[]
    selectedTab?: number
    Vdata?: string;
    VTodata?: Date | null;
    Vfromdata?: Date | null;
    deparmentGroupId?: number;
    tabitemAddAllow?: boolean;
    tab_patient_sample_collection_popupViewAllowed?: boolean;
}
export interface ISampleCollectionTabDefault {
    ddl_department: number[];
    tgl_ipd_opd?: string[]
    tgl_pending_all?: string | undefined
    txt_search_key?: string;
    ddl_status?: string;

}
const initValues: ISampleCollectionTabDefault = {
    ddl_department: [],
    tgl_ipd_opd: ["IPD", "OPD", "Casulaty"],
    tgl_pending_all: "PENDING",
    txt_search_key: "",
    ddl_status: "ACTIVE"
}
type SortConfig = {
    key: keyof AdjustmentItem;
    direction: 'asc' | 'desc';
};
type AdjustmentItem = {
    sl_no: number;
    requisition_no: string;
    requisition_status: string;
    requisition_date_with_time: string;
    requisition_type: string
    doctor_name: string
    doctor_code: string
    department_name: string
    equipment_name: string
    reg_no: string
    age_gender: string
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
const DepartmentDetailsRenderer = (props: ICellRendererParams) => (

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
            {props?.data?.doctor_name}
        </Typography>
        {props?.data?.department_name && props?.data?.doctor_code && (
            <Typography
                // color="danger"
                // lineHeight={0.5}
                sx={{ ...CSSSubTiltle1 }}
            >
                {props?.data?.doctor_code ?? ""} | {props?.data?.department_name ?? ''}

            </Typography>
        )}

    </Box>
);
const linkBillingNumber = (
    props: ICellRendererParams,
    // handleOnOpenPopup: (data) => void,
    setSelectedData: React.Dispatch<React.SetStateAction<null>>,
    setSelectedIndex: React.Dispatch<React.SetStateAction<null>>
) => {
    const handleClick = () => {
        setSelectedData(props.data);
        setSelectedIndex(props.data?.Patient_id);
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
                    {isParseDateFormatter(props.data.requisition_date, GlobalDateTimeFormat())}
                </Typography>

                <Button
                    variant="plain"
                    size="sm"
                    sx={{ ...CSSbuttonStyle1 }}
                >
                    {props?.data?.requisition_no}
                </Button>
            </Box>
        </Box>
    );
};

const ChipStatus = (props: ICellRendererParams) => (
    <Chip {...ChipTestStatus(props?.data?.requisition_status)}>
        {props?.data?.requisition_status}
    </Chip>

);

const Dms_equipment_sample_collection_new_requisition_tab_sgm = (props: IProps) => {
    const gridRef = React.useRef<AgGridReact>(null);
    const [selectedData, setSelectedData] = React.useState(null);
    const [selectedIndex, setSelectedIndex] = React.useState(null)
    const columns = props?.new_requisition_columns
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
    // const CustomHeader = (props: any) => {
    //     const selectedData = props?.context?.selectedData;
    //     const setSelectedData = props?.setSelectedData;
    //     const handleClearSelection = () => {
    //         props.api.deselectAll();
    //         setSelectedData(null);
    //     };
    //     return (
    //         <Stack
    //             direction="row"
    //             alignItems="center"
    //             sx={{
    //                 display: "flex",
    //                 justifyContent: "space-between",
    //                 width: "100%"
    //             }}
    //         >
    //             <Box>{props.displayName}</Box>
    //             {selectedData && (
    //                 <IconButton
    //                     onClick={handleClearSelection}
    //                     sx={{
    //                         p: "2px",
    //                         backgroundColor: "white",
    //                         "&:hover": { backgroundColor: "white" },
    //                         borderRadius: "50%",
    //                         minWidth: "auto",
    //                         height: 24,
    //                         width: 24,
    //                         m: "2px"
    //                     }}
    //                 >
    //                     <KeyboardArrowRightIcon
    //                         sx={{
    //                             ...iconSize_16px,
    //                             color: "black"
    //                         }}
    //                     />
    //                 </IconButton>
    //             )}
    //         </Stack>

    //     );
    // };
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
    const { data: newreqData,
        refetch: ReqOnSearch,
        isLoading: isreqloading,
        isFetching: isreqFetching
    } = useQuery({
        // enabled: false,
        queryKey: ["newReqKey", props?.Vdata ?? '', props?.Vfromdata ?? '', props?.VTodata ?? '', props?.deparmentGroupId ?? ''],
        queryFn: async () => {
            const vValue = getValues();
            const tgl_value = props?.Vdata === "ALL" ? "" : props?.Vdata
            return await GetRequisitionCollectionEquipmentListEP("", tgl_value, '', props?.deparmentGroupId, vValue?.ddl_department?.join(','), '', props?.Vfromdata?.toISOString() ?? '', props?.VTodata?.toISOString() ?? '', vValue.ddl_status === "ACTIVE" ? true : false, 5, 1, vValue.txt_search_key, '');
        },
    });
    React.useEffect(() => {
        if (gridRef.current && gridRef.current.api) {
            setTimeout(() => {
                gridRef.current!.api.refreshHeader();
            }, 0);
            // api.refreshHeader();
            // api.refreshCells({ columns: ['slNoCol'], force: true });
        }
    }, [selectedData]);

    const [columnDefs, setColumnDefs] = React.useState<ColDef[]>([
        {
            headerName: `${columns?.lbl_equipment_sl_no?.column_display_name_1}`,
            headerTooltip: "Serial Number",
            minWidth: 35,
            maxWidth: 100,
            flex: 1,
            colId: 'slNoCol',
            sortable: false,
            filter: false,
            valueGetter: ({ node }) => (node?.rowIndex ?? -1) + 1,
            cellStyle: {
                textAlign: "center",
            },
            hide: !columns?.lbl_equipment_sl_no?.column_visibility,
        },

        {
            headerName: `${columns?.lbl_equipment_requisition_no?.column_display_name_1}`,
            headerTooltip: "Requisition Date",
            minWidth: 90,
            maxWidth: 250,
            flex: 1,
            field: "requisition_date",
            sortable: true,
            comparator: (a, b) => (a || "").localeCompare(b || ""),
            cellStyle: { paddingLeft: 0, paddingRight: 0 },
            cellRenderer: (params: ICellRendererParams) =>
                linkBillingNumber(params,
                    setSelectedData, setSelectedIndex),
            hide: !columns?.lbl_equipment_requisition_no?.column_visibility,
        },
        {
            // headerName: `${columns?.lbl_equipment_detail?.column_display_name_1}`,
            // headerTooltip: "Equipment Details",
            minWidth: 140,
            maxWidth: 250,
            flex: 1,
            valueGetter: (params) => params?.data?.machine_name?.toString?.() || "",
            sortable: true,
            // comparator: (a, b) => (a || "").localeCompare(b || ""),
            field: "machine_name",
            cellStyle: { paddingLeft: 0, paddingRight: 0 },
            cellRenderer: (params: ICellRendererParams) => EquipmentDetailsRenderer(params),
            hide: !columns?.lbl_equipment_detail?.column_visibility,
            headerComponent: CustomHeader,
            headerComponentParams: {
                displayName: columns?.lbl_equipment_detail?.column_display_name_1,
                setSelectedData,
            },
        },
        {
            headerName: `${columns?.lbl_equipment_requisition_status?.column_display_name_1}`,
            headerTooltip: "Requisition Status",
            minWidth: 100,
            maxWidth: 270,
            flex: 1,
            field: "requisition_status",
            sortable: true,
            comparator: (a, b) => (a || "").localeCompare(b || ""),
            cellStyle: { paddingLeft: 0, paddingRight: 0 },
            cellRenderer: (params: ICellRendererParams) => ChipStatus(params),
            hide: !columns?.lbl_equipment_requisition_status?.column_visibility,
        },
        // {
        //     headerName: `${columns?.lbl_equipment_requisition_date?.column_display_name_1}`,
        //     headerTooltip: "Requisition Date/Time",
        //     width: 250,
        //     field: "requisition_date",
        //     valueFormatter: (params) =>
        //         isParseDateFormatter(params.value, GlobalDateTimeFormat()),
        //     cellStyle: { paddingLeft: 0, paddingRight: 0 },
        //     hide: !columns?.lbl_equipment_requisition_date?.column_visibility,
        // },

        {
            headerName: `${columns?.lbl_equipment_requisition_department?.column_display_name_1}`,
            headerTooltip: "Requisition Department",
            minWidth: 200,
            maxWidth: 270,
            field: "requisition_department_name",
            flex: 1,
            sortable: true,
            comparator: (a, b) => (a || "").localeCompare(b || ""),
            cellStyle: { paddingLeft: 0, paddingRight: 0 },
            // cellRenderer: (params: ICellRendererParams) => DepartmentDetailsRenderer(params),
            hide: !columns?.lbl_equipment_requisition_department?.column_visibility,
        },

    ]);

    // const handleOnOpenPopup = (rowData) => {
    //     const getRequisitionType = rowData;
    //     props?.handleOnOpen(true, getRequisitionType)

    // }
    const getpendingList = React.useMemo(() => {
        const fValue = columns?.tgl_equipment_pending_all?.column_filter_values;
        const filterOption: [{ value: string, code: string }] = fValue && fValue !== "" ? JSON.parse(fValue) : undefined;
        return filterOption;
    }, [columns?.tgl_equipment_pending_all?.column_filter_values]);
    const getstatus = React.useMemo(() => {
        const fValue = columns?.txt_equipment_search_key?.column_filter_values;
        const filterOption: [{ value: string, code: string }] = fValue && fValue !== "" ? JSON.parse(fValue) : undefined;
        return filterOption;
    }, [columns?.txt_equipment_search_key?.column_filter_values]);

    const handleOnSearch = (async () => {
        await ReqOnSearch()
    })
    const handleOnClear = (async () => {
        reset({ ...initValues });
        await ReqOnSearch()
    })
    React.useEffect(() => {
        if (props?.Departmentdata?.length === 1) {
            const id = props?.Departmentdata[0]?.department_id ?? 0;
            setValue("ddl_department", [id]);
        }
    }, [props?.Departmentdata, props?.selectedTab]);
    const getRowId = React.useCallback((p: any): string => {
        return (
            p?.data.requisition_header_id ? p?.data.requisition_header_id : '' +
                p?.data?.requisition_date ? p?.data?.requisition_date : ""

        ).toString();
    }, []);
    return (
        <FormProvider {...formMethods}>
            <Grid container sx={containerSpacing2CSS}>
                {/* {columns?.tgl_equipment_pending_all?.column_visibility && (
                    <Grid sx={{ display: "flex", flexDirection: "row" }}>
                        <ToggleButtonGroupRF name={"tgl_pending_all"} variant={"soft"} color="primary"
                            label="">
                            {
                                getpendingList?.map((x: { value: string, code: string; }) =>
                                    <Button size="sm" value={x?.code} key={x?.code}>
                                        {x?.value}
                                    </Button>
                                )}
                        </ToggleButtonGroupRF>
                    </Grid>
                )} */}
                {columns?.ddl_equipment_department?.column_visibility && (
                    <Grid sm={2} xs={12}>
                        <SelectRF name="ddl_department" multiple
                            label={null}
                            startDecorator={
                                // <Typography level="body-sm">{columns?.ddl_equipment_department?.column_display_name_1} | </Typography>
                                <FormLabelAT>{columns?.ddl_equipment_department?.column_display_name_1} | </FormLabelAT>
                            }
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
                            startDecorator={
                                // <Typography level="body-sm">{columns?.txt_equipment_search_key?.column_display_name_1} | </Typography>
                                <FormLabelAT sx={{ paddingTop: "2px" }}>{columns?.txt_equipment_search_key?.column_display_name_1} | </FormLabelAT>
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
                                onClick={handleOnSearch}
                                loading={isreqloading || isreqFetching}
                                startDecorator={<SearchIcon />}>{columns?.btn_equipment_search?.column_display_name_1}</Button>
                        )}
                        <IconButton variant="soft" color="danger" title="Clear" size="sm"
                            sx={{
                                // flexGrow: 1,
                                padding: "0px",
                                margin: "0px",
                                minHeight: "27px",
                                height: "27px",
                                lineHeight: 1,
                                fontSize: "12px",
                            }}
                            onClick={handleOnClear}>
                            <ClearAllIcon></ClearAllIcon>
                        </IconButton>
                        {/* {columns?.btn_equipment_save?.column_visibility && (
                            <Button startDecorator={<SaveIcon />}>{columns?.btn_equipment_save?.column_display_name_1}</Button>
                        )} */}
                    </Stack>
                </Grid>
                <Grid container xs={12}>
                    <Grid
                        xs={12} sm={12}
                        md={selectedData ? 3.2 : 12}
                    >
                        <Box
                            className="ag-theme-balham"
                            sx={{ height: "calc(100vh - 270px )" }}
                        >
                            <AgGridReact
                                ref={gridRef}
                                rowData={newreqData?.data ?? []}
                                columnDefs={columnDefs}
                                gridOptions={{
                                    theme: agGridThemeAT,

                                }}
                                rowSelection="single"
                                context={{ selectedData }}
                                loading={isreqFetching || isreqloading}
                                defaultColDef={{
                                    sortable: true,
                                }}
                                getRowId={getRowId}
                                // getRowId={(p) => String(p.data?.machine_name ?? p.data?.requisition_status ?? p.data?.requisition_date ?? p.data?.doctor_name)}
                                onSortChanged={(e) => e.api.refreshCells({ columns: ['slNoCol'], force: true })}
                                onFilterChanged={(e) => e.api.refreshCells({ columns: ['slNoCol'], force: true })}

                            />

                        </Box>
                    </Grid>
                    {selectedData && props?.tab_patient_sample_collection_popupViewAllowed && (

                        <Grid xs={12} sm={12} md={8.8}>
                            <Dms_equipment_sample_collection_item_details_sgm
                                handleOnSearch={handleOnSearch}
                                selectedData={selectedData}
                                columns={columns}
                                tab_popup={props?.tab_popup}
                                tab_requisition_bill={props?.tab_popup?.columns}
                                tabitemAddAllow={props?.tabitemAddAllow}
                            />

                        </Grid>
                    )}
                </Grid>
            </Grid>

        </FormProvider >
    )
}
export default React.memo(Dms_equipment_sample_collection_new_requisition_tab_sgm);

Dms_equipment_sample_collection_new_requisition_tab_sgm.displayName = 'Dms_equipment_sample_collection_new_requisition_tab_sgm';
