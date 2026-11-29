import * as React from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import "@acutech_appearance/responsive_tabel.css";
import Typography from '@mui/joy/Typography';
import { Avatar, Box, Button, Chip, Grid, IconButton, Option, Stack } from '@mui/joy';
import { containerSpacing2CSS, toggleButton1CSS } from '@acutech_appearance/customStyle';
import ToggleButtonGroupRF from '@acutech_lib/ToggleButtonGroupRF';
import SelectRF from '@acutech_lib/SelectRF';
import InputRF from '@acutech_lib/InputRF';
import SearchIcon from '@mui/icons-material/Search';
import ClearAllIcon from '@mui/icons-material/ClearAll';
import { ISampleCollectionColumnDetails } from './IDms_sample_collection_sec';
import { GlobalDateTimeFormat, isParseDateFormatter } from '@acutech_utils/appConstants';
import { ChipTestStatus } from '@acutech_lib/ChipTestStatus';
import { AgGridReact } from 'ag-grid-react';
import { agGridThemeAT } from '@acutech_appearance/agGridThemes';
import { ColDef, ICellRendererParams } from 'ag-grid-community';
import { SxProps } from '@mui/joy/styles/types';
import { AllCommunityModule, ModuleRegistry } from "ag-grid-community";
import { Key } from '@mui/icons-material';
import { GetRequisitionCollectionBillListEP } from '@acutech_WEP_FORMS/HCS/hcs_requisition_headersWEB/hcs_requisition_headersWEB';
import { useQuery } from '@tanstack/react-query';
ModuleRegistry.registerModules([AllCommunityModule]);

const adjustmentList: any[] = [
    {
        requisition_no: "R/000005/19-20",
        requisition_status: "Pending",
        requisition_date: "2024-09-10T18:30:00",
        type: "IPD",
        doctor_name: "Dr Anuj Tripathi",
        doctor_code: "00876342",
        department_name: "Pathology",
        patient_name: "Mayank Nayak",
        reg_no: "010630",
        age_gender: "24/M",
    },
    {
        requisition_no: "R/000006/19-20",
        requisition_status: "Partial Pending",
        requisition_date: "2024-09-11T10:15:00",
        type: "OPD",
        doctor_name: "Dr Shweta Singh",
        doctor_code: "0087632",
        department_name: "Cardiology",
        patient_name: "Ashwini Tripathi",
        reg_no: "010631",
        age_gender: "25/F",
    },
    {
        requisition_no: "R/000007/19-20",
        requisition_status: "Completed",
        requisition_date: "2024-09-12T08:45:00",
        type: "Casualty",
        doctor_name: "Dr Rohan Jain",
        doctor_code: "00876",
        department_name: "Neurology",
        patient_name: "Rohan Mourya",
        reg_no: "010632",
        age_gender: "26/M",
    },
    {
        requisition_no: "R/000008/19-20",
        requisition_status: "Pending",
        requisition_date: "2024-09-13T12:30:00",
        type: "IPD",
        doctor_name: "Dr Neha Sharma",
        doctor_code: "0087643",
        department_name: "Orthopedics",
        patient_name: "Sanya Mehta",
        reg_no: "010633",
        age_gender: "30/F",
    },
    {
        requisition_no: "R/000009/19-20",
        requisition_status: "Partial Pending",
        requisition_date: "2024-09-14T14:20:00",
        type: "OPD",
        doctor_name: "Dr Vikram Singh",
        doctor_code: "0087654",
        department_name: "Dermatology",
        patient_name: "Aman Verma",
        reg_no: "010634",
        age_gender: "28/M",
    },
    {
        requisition_no: "R/000010/19-20",
        requisition_status: "Completed",
        requisition_date: "2024-09-15T09:00:00",
        type: "Casualty",
        doctor_name: "Dr Shruti Rao",
        doctor_code: "0087665",
        department_name: "ENT",
        patient_name: "Pooja Tiwari",
        reg_no: "010635",
        age_gender: "32/F",
    },
    {
        requisition_no: "R/000011/19-20",
        requisition_status: "Pending",
        requisition_date: "2024-09-16T11:40:00",
        type: "IPD",
        doctor_name: "Dr Karan Mehra",
        doctor_code: "0087676",
        department_name: "Radiology",
        patient_name: "Rajat Sharma",
        reg_no: "010636",
        age_gender: "40/M",
    },
    {
        requisition_no: "R/000012/19-20",
        requisition_status: "Completed",
        requisition_date: "2024-09-17T15:10:00",
        type: "OPD",
        doctor_name: "Dr Priya Anand",
        doctor_code: "0087687",
        department_name: "Gynecology",
        patient_name: "Meera Kapoor",
        reg_no: "010637",
        age_gender: "35/F",
    },
    {
        requisition_no: "R/000013/19-20",
        requisition_status: "Pending",
        requisition_date: "2024-09-18T16:25:00",
        type: "Casualty",
        doctor_name: "Dr Manish Gupta",
        doctor_code: "0087698",
        department_name: "Anesthesiology",
        patient_name: "Dev Sharma",
        reg_no: "010638",
        age_gender: "29/M",
    },
    {
        requisition_no: "R/000014/19-20",
        requisition_status: "Partial Pending",
        requisition_date: "2024-09-19T13:35:00",
        type: "OPD",
        doctor_name: "Dr Reema Das",
        doctor_code: "0087709",
        department_name: "Psychiatry",
        patient_name: "Nisha Singh",
        reg_no: "010639",
        age_gender: "22/F",
    },
    {
        requisition_no: "R/000015/19-20",
        requisition_status: "Completed",
        requisition_date: "2024-09-20T10:50:00",
        type: "IPD",
        doctor_name: "Dr Harsh Vardhan",
        doctor_code: "0087710",
        department_name: "Urology",
        patient_name: "Aryan Joshi",
        reg_no: "010640",
        age_gender: "33/M",
    },
    {
        requisition_no: "R/000016/19-20",
        requisition_status: "Pending",
        requisition_date: "2024-09-21T17:00:00",
        type: "Casualty",
        doctor_name: "Dr Simran Kaur",
        doctor_code: "0087711",
        department_name: "Pediatrics",
        patient_name: "Tanya Bansal",
        reg_no: "010641",
        age_gender: "27/F",
    },
    {
        requisition_no: "R/000017/19-20",
        requisition_status: "Partial Pending",
        requisition_date: "2024-09-22T08:10:00",
        type: "OPD",
        doctor_name: "Dr Ritesh Sinha",
        doctor_code: "0087712",
        department_name: "Nephrology",
        patient_name: "Vikas Yadav",
        reg_no: "010642",
        age_gender: "31/M",
    },
    {
        requisition_no: "R/000018/19-20",
        requisition_status: "Completed",
        requisition_date: "2024-09-23T14:45:00",
        type: "IPD",
        doctor_name: "Dr Nidhi Jain",
        doctor_code: "0087713",
        department_name: "Oncology",
        patient_name: "Sakshi Agarwal",
        reg_no: "010643",
        age_gender: "36/F",
    },
    {
        requisition_no: "R/000019/19-20",
        requisition_status: "Pending",
        requisition_date: "2024-09-24T12:00:00",
        type: "Casualty",
        doctor_name: "Dr Rahul Taneja",
        doctor_code: "0087714",
        department_name: "Gastroenterology",
        patient_name: "Kabir Khan",
        reg_no: "010644",
        age_gender: "38/M",
    },
];
interface IProps {
    handleOnOpen: (vOpen: boolean, vDtat: string) => void
    new_requisition_columns?: ISampleCollectionColumnDetails | undefined;
    Departmentdata?: any
}
export interface ISampleCollectionTabDefault {
    ddl_department: string[];
    tgl_requisition_list_type?: string[]
    tgl_pending_all?: string | undefined
    txt_search_key?: string
}
const initValues: ISampleCollectionTabDefault = {
    ddl_department: [],
    tgl_requisition_list_type: [],
    tgl_pending_all: "",
    txt_search_key: ''
}

type AdjustmentItem = {
    sl_no?: number;
    requisition_no: string;
    requisition_status: string;
    requisition_date: string;
    requisition_type: string
    doctor_name: string
    doctor_code: string
    department_name: string
    patient_name: string
    reg_no: string
    age_gender: string
};

const buttonStyle: SxProps = {
    minHeight: "0rem",
    height: "20px",
    textAlign: "start",
    bgcolor: "transparent",
    color: "#17a2b8",
};
const patientDetailsRenderer = (props: ICellRendererParams) => (
    <Box
        sx={{
            display: "flex",
            justifyContent: "start",
            marginTop: "2px",
        }}
        px={1}
    >
        <Avatar
            aria-label="Username"
            sx={{
                background: "#556cd6 ",
                width: 22,
                height: 22,
                mt: "2px",
                fontSize: "0.9rem",
                color: "white",
            }}
        >
            {props?.data?.patient_name
                ? props?.data?.patient_name?.charAt(0)
                : ""}
        </Avatar>
        <Stack display="flex" pl={0.5} alignItems="flex-start" spacing={0.5}>
            {props?.data?.patient_name &&
                props?.data?.patient_name !== "" && (
                    <Typography
                        color="danger"
                        sx={{
                            fontSize: { xs: "0.715rem", sm: "0.715rem" },
                            fontWeight: "bold",
                        }}
                        lineHeight={1}
                    >
                        {props?.data?.patient_name}
                    </Typography>
                )}

            <Box lineHeight={0.5}>
                <Typography
                    color="danger"
                    lineHeight={0.5}
                    level="title-md"
                    sx={{ fontSize: { xs: "0.685rem", sm: "0.685rem" } }}
                >
                    {props?.data?.reg_no ?? ""},
                    {props?.data?.age_gender ?? ""}

                </Typography>
            </Box>
        </Stack>
    </Box>
);
const consultDetailsRenderer = (props: ICellRendererParams) => (

    <Box
        sx={{
            display: "flex",
            justifyContent: "start",
            marginTop: "2px",
        }}
        px={1}
    >
        <Avatar
            aria-label="Username"
            sx={{
                background: "#556cd6 ",
                width: 22,
                height: 22,
                mt: "2px",
                fontSize: "0.9rem",
                color: "white",
            }}
        >
            {props?.data?.doctor_name
                ? props?.data?.doctor_name.charAt(0)
                : ""}
        </Avatar>
        <Stack display="flex" pl={0.5} alignItems="flex-start" spacing={0.5}>
            {props?.data?.doctor_name &&
                props?.data?.doctor_name !== "" && (
                    <Typography
                        color="danger"
                        sx={{
                            fontSize: { xs: "0.715rem", sm: "0.715rem" },
                            fontWeight: "bold",
                        }}
                        lineHeight={1}
                    >
                        {props?.data?.doctor_name}
                    </Typography>
                )}

            <Box lineHeight={0.5}>

                <Typography
                    color="danger"
                    lineHeight={0.5}
                    level="title-md"
                    sx={{ fontSize: { xs: "0.685rem", sm: "0.685rem" } }}
                >
                    {props?.data?.doctor_code ?? ""},
                    {props?.data?.department_name ?? ""}
                </Typography>
            </Box>
        </Stack>
    </Box>
);
const linkBillingNumber = (props: ICellRendererParams, handleOnOpenPopup: (data: any) => void) => (
    <span>
        <Button
            variant="plain"
            size="sm"
            sx={buttonStyle}
            onClick={() => handleOnOpenPopup(props.data)}
        >
            {props?.data?.requisition_no}
        </Button>
    </span>
);

const ChipStatus = (props: ICellRendererParams) => (
    <Chip {...ChipTestStatus(props?.data?.requisition_status)}>
        {props?.data?.requisition_status}
    </Chip>

);

const Dms_patient_sample_collection_new_requisition_tab_segment = (props: IProps) => {
    const columns = props?.new_requisition_columns;
    console.log("columns", columns);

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


    const [columnDefs, setColumnDefs] = React.useState<ColDef[]>([
        {
            headerName: `${columns?.lbl_sl_no?.column_display_name_1}`,
            headerTooltip: "Serial Number",
            maxWidth: 100,
            pinned: true,
            valueGetter: "node.rowIndex + 1",
            cellStyle: {
                textAlign: "center",
            },
            hide: !columns?.lbl_sl_no?.column_visibility,
        },
        {
            headerName: `${columns?.lbl_requisition_no?.column_display_name_1}`,
            headerTooltip: "Requisition Number",
            width: 150,
            field: "requisition_no",
            cellStyle: { paddingLeft: 0, paddingRight: 0 },
            cellRenderer: (params: ICellRendererParams) =>
                linkBillingNumber(params, handleOnOpenPopup),
            hide: !columns?.lbl_requisition_no?.column_visibility,

        },
        {
            headerName: `${columns?.lbl_requisition_status?.column_display_name_1}`,
            headerTooltip: "Requisition Status",
            width: 150,
            field: "requisition_status",
            cellStyle: { paddingLeft: 0, paddingRight: 0 },
            cellRenderer: (params: ICellRendererParams) => ChipStatus(params),
            hide: !columns?.lbl_requisition_status?.column_visibility,
        },
        {
            headerName: `${columns?.lbl_requisition_date?.column_display_name_1}`,
            headerTooltip: "Requisition Date/Time",
            width: 200,
            field: "requisition_date",
            valueFormatter: (params) =>
                isParseDateFormatter(params.value, GlobalDateTimeFormat()),
            cellStyle: { paddingLeft: 0, paddingRight: 0 },
            hide: !columns?.lbl_requisition_date?.column_visibility,
        },
        {
            headerName: `${columns?.lbl_requisition_type?.column_display_name_1}`,
            headerTooltip: "Requisition Type",
            width: 180,
            field: "type",
            cellStyle: { paddingLeft: 0, paddingRight: 0 },
            hide: !columns?.lbl_requisition_type?.column_visibility,
        },
        {
            headerName: `${columns?.lbl_consultant_detail?.column_display_name_1}`,
            headerTooltip: "Consultation Details",
            width: 200,
            cellStyle: { paddingLeft: 0, paddingRight: 0 },
            cellRenderer: (params: ICellRendererParams) => consultDetailsRenderer(params),
            hide: !columns?.lbl_consultant_detail?.column_visibility,
        },
        {
            headerName: `${columns?.lbl_patient_detail?.column_display_name_1}`,
            headerTooltip: "Patient Details",
            width: 200,
            cellStyle: { paddingLeft: 0, paddingRight: 0 },
            cellRenderer: (params: ICellRendererParams) => patientDetailsRenderer(params),
            hide: !columns?.lbl_patient_detail?.column_visibility,
        },
    ]);



    const { data: Requisition,
        refetch: refetchOnSearch,
        isLoading: isRequisitionloading,
        isFetching: isRequisitionFetching
    } = useQuery({
        // enabled: false,
        queryKey: ["RequisitionKey"],
        queryFn: async () => {
            const vValue = getValues();
            return await GetRequisitionCollectionBillListEP(vValue.tgl_requisition_list_type?.join(','), vValue.tgl_pending_all, vValue.ddl_department?.join(','), '', '', '', true, 5, 1, vValue.txt_search_key, '');
        },
    });

    const handleOnSearch = (async () => {
        await refetchOnSearch()
    })
    const handleOnClear = (async () => {
        reset({ ...initValues });
        await refetchOnSearch()
    })

    const handleOnOpenPopup = (rowData: any) => {
        const getRequisitionType = rowData;
        props?.handleOnOpen(true, getRequisitionType);
    };

    const getReqTypeList = React.useMemo(() => {
        const fValue = columns?.tgl_requisition_list_type?.column_filter_values;
        const filterOption: [{ value: string, code: string }] = fValue && fValue !== "" ? JSON.parse(fValue) : undefined;
        return filterOption;
    }, [columns?.tgl_requisition_list_type?.column_filter_values]);
    const getpendingList = React.useMemo(() => {
        const fValue = columns?.tgl_pending_all?.column_filter_values;
        const filterOption: [{ value: string, code: string }] = fValue && fValue !== "" ? JSON.parse(fValue) : undefined;
        return filterOption;
    }, [columns?.tgl_pending_all?.column_filter_values]);
    const getstatus = React.useMemo(() => {
        const fValue = columns?.txt_search_key?.column_filter_values;
        const filterOption: [{ value: string, code: string }] = fValue && fValue !== "" ? JSON.parse(fValue) : undefined;
        return filterOption;
    }, [columns?.txt_search_key?.column_filter_values]);

    return (
        <FormProvider {...formMethods}>
            <Grid container sx={containerSpacing2CSS}>

                <Grid sx={{ display: "flex", direction: "row" }} gap={0.5}>
                    {columns?.tgl_requisition_list_type?.column_visibility && (
                        <ToggleButtonGroupRF name={"tgl_requisition_list_type"} variant={"soft"} color="primary"
                            label={columns?.tgl_requisition_list_type?.column_display_name_1}
                        >
                            {
                                getReqTypeList?.map((x: { value: string, code: string; }) =>
                                    <Button size="sm" value={x?.code} sx={{ ...toggleButton1CSS }} key={x?.value}>
                                        {x?.value}
                                    </Button>)}

                        </ToggleButtonGroupRF>
                    )}
                    {columns?.tgl_pending_all?.column_visibility && (
                        <ToggleButtonGroupRF name={"tgl_pending_all"} variant={"soft"} color="primary"
                            label={columns?.tgl_pending_all?.column_display_name_1}>
                            {
                                getpendingList?.map((x: { value: string, code: string; }) =>
                                    <Button size="sm" value={x?.code} key={x?.code}>
                                        {x?.value}
                                    </Button>
                                )}
                        </ToggleButtonGroupRF>
                    )}

                </Grid>

                {columns?.ddl_department?.column_visibility && (
                    <Grid sm={1.8} xs={12} md={1.8}>
                        <SelectRF name="ddl_department" multiple label={columns?.ddl_department?.column_display_name_1}
                        >
                            {props?.Departmentdata?.map((item: { department_name: string, department_code: string }) => (
                                <Option key={item.department_code} value={item.department_code}>{item.department_name}</Option>
                            ))}

                        </SelectRF>
                    </Grid>
                )}
                {columns?.txt_search_key?.column_visibility && (
                    <Grid sm={3} xs={12}>
                        <InputRF name="txt_search_key" label={columns?.txt_search_key?.column_display_name_1}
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
                    <Stack sx={{ flexDirection: "row", alignSelf: "flex-end", justifyContent: "space-between", columnGap: 1, marginTop: "15px" }}>
                        {columns?.btn_search?.column_visibility && (
                            <Button size="sm" title="Search" variant="soft" color="warning" onClick={handleOnSearch} loading={isRequisitionFetching || isRequisitionloading}
                                sx={{ flexGrow: 1 }}
                                startDecorator={<SearchIcon />}>{columns?.btn_search?.column_display_name_1}</Button>
                        )}
                        <IconButton variant="soft" color="danger" title="Clear" size="sm" onClick={handleOnClear}>
                            <ClearAllIcon></ClearAllIcon>
                        </IconButton>

                    </Stack>
                </Grid>


                <Grid xs={12}>
                    <Box
                        className="ag-theme-balham"
                        sx={{ height: "calc(100vh - 230px )" }}
                    >
                        <AgGridReact
                            rowData={Requisition?.data || []}
                            columnDefs={columnDefs}
                            gridOptions={{
                                theme: agGridThemeAT,

                            }}
                            loading={isRequisitionFetching || isRequisitionloading}
                            getRowId={(params) => params.data.id ?? ''}
                        />

                    </Box>
                </Grid>
            </Grid>

        </FormProvider >
    )
}
export default React.memo(Dms_patient_sample_collection_new_requisition_tab_segment);

Dms_patient_sample_collection_new_requisition_tab_segment.displayName = 'Dms_patient_sample_collection_new_requisition_tab_segment';
