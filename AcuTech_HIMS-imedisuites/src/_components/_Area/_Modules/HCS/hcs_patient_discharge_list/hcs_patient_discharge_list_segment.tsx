"use client";
import * as React from "react";
import { useForm } from "react-hook-form";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import { Box, Button, Grid, Stack, Typography } from "@mui/joy";
import { AgGridReact } from "ag-grid-react";
import { agGridThemeAT } from "@acutech_appearance/agGridThemes";
import { ICellRendererParams } from "ag-grid-community";
import { CSSbuttonStyle1, CSSTiltle1 } from "@acutech_appearance/customStyle";
import { GlobalDateTimeFormat, isParseDateFormatter, numberToMoney } from "@acutech_utils/appConstants";
import Hcs_patient_dischrage_dues_notes_popup_seg from "./hcs_patient_dischrage_dues_notes_popup_seg";
import PatientChipAT from "@acutech_lib/PatientChipAT";

interface IProps {
    loading?: boolean;
    PatientDischargeList?: any[];
    SessionUser?: any;
    viewBilluserPermission: boolean;
    IPDBillingDeatilForEnconterPatient?: any
    tgl_filter_flag?: string;
}


const linknotes = (
    props: ICellRendererParams,
    onHandleDuesClick: (vOpen: boolean, vData: any) => void,


) => {
    const handleClick = () => {
        onHandleDuesClick(true, props?.data);
    };
    return (
        <Box
            sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 0.1,
                textAlign: "center",
                cursor: "pointer",
                height: "100%",
                width: "100%",
            }}
            onClick={handleClick}
        >
            <Button
                variant="plain"
                size="sm"
                sx={{ ...CSSbuttonStyle1 }}
            >
                {props?.data?.notes ?? "Add Notes"}
            </Button>


        </Box>
    );
};
const linkview = (
    props: ICellRendererParams,
    onHandleViewBillClick: (patient_encounter_id: number, admission_number: string) => void,
    viewBilluserPermission?: boolean


) => {
    const handleClick = () => {
        onHandleViewBillClick(props?.data?.patient_encounter_id, props?.data?.admission_number);

    };
    return (
        <Box
            sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 0.1,
                textAlign: "center",
                cursor: "pointer",
                height: "100%",
                width: "100%",
            }}
            onClick={handleClick}
        >
            <Button
                disabled={!viewBilluserPermission}
                variant="plain"
                size="sm"
                sx={{ ...CSSbuttonStyle1 }}
            >
                {"View Bill"}
            </Button>


        </Box>
    );
};
const Hcs_patient_discharge_list_segment = (
    {
        ref,
        ...props
    }: IProps & {
        ref?: React.RefObject<unknown>;
    }
) => {
    const gridRef = React.useRef<AgGridReact>(null);
    const [selectData, setSelectedData] = React.useState<any>(null);
    const [open, setOpen] = React.useState<boolean>(false);
    const formMethods = useForm({
        mode: "onBlur",
        // defaultValues: initValues,
    });
    const collection = React.useMemo(() => {
        return props?.IPDBillingDeatilForEnconterPatient
    }, [props?.IPDBillingDeatilForEnconterPatient])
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

    const onHandleViewBillClick = React.useCallback((patient_encounter_id: number, admission_number: string) => {

        if (!patient_encounter_id && !admission_number) return;
        const url = `/BMS/bms_ipd_opd_bill_details?patient_encounter_id=${patient_encounter_id}&admission_number=${admission_number}`;
        // const url = `/HCS/hcs_patient_admission?patient_encounter_id=${patient_encounter_id}`;

        window.open(url, "_blank");
    }, []);
    const onHandleDuesClick = React.useCallback((vOpen: boolean, vData: any) => {
        setSelectedData(vData);
        setOpen(vOpen)
    }, [open])
    const columnDefs = React.useMemo<any>(
        () => [
            {
                headerName: "View Bill",
                field: "action",
                colId: "actionCol",
                minWidth: 70,
                maxWidth: 85,
                flex: 0,
                sortable: false,
                filter: false,
                pinned: "left",
                cellStyle: { textAlign: "center" },
                cellRenderer: (params: ICellRendererParams) =>
                    linkview(params,
                        onHandleViewBillClick, props?.viewBilluserPermission
                    ),
            },
            {
                headerName: "Sl #",
                headerTooltip: "Serial Number",
                colId: "slNoCol",
                valueGetter: "node.rowIndex + 1",
                minWidth: 35,
                maxWidth: 50,
                flex: 1,
                sortable: false,
                filter: false,
                cellStyle: { textAlign: "left" },
            },
            {
                headerName: "Reg. Date",
                headerTooltip: "Registration Date",
                field: "reg_date1",
                minWidth: 120,
                maxWidth: 140,
                flex: 1,
                sortable: true,
                filter: true,
                cellStyle: { textAlign: "left" },
                valueFormatter: (params: any) =>
                    params.value

                        ? isParseDateFormatter(params.value, GlobalDateTimeFormat())
                        : "",
            },
            // {
            //     headerName: "Reg",
            //     headerTooltip: "Registration Number",
            //     field: "ssn",
            //     minWidth: 90,
            //     maxWidth: 110,
            //     flex: 1,
            //     sortable: true,
            //     filter: true,
            //     cellStyle: { textAlign: "left" },
            // },
            {
                headerName: "Adm #",
                headerTooltip: "Admission Number",
                field: "admission_number",
                minWidth: 100,
                maxWidth: 130,
                flex: 1,
                sortable: true,
                filter: true,
                cellStyle: { textAlign: "left" },
            },
            {
                headerName: "Patient Name",
                headerTooltip: "Patient Name",
                // field: "patient_name",

                minWidth: 180,
                maxWidth: 200,
                flex: 1,
                sortable: false,
                filter: false,
                cellRenderer: (params: ICellRendererParams) => {
                    if (!params?.data) return null;


                    return (
                        <PatientChipAT
                            patient_id={params.data.patient_id ?? null}
                            patient={props?.tgl_filter_flag === "ADMITTED" ? JSON.parse(params.data.patient_visitor_details) : params.data.patient_visitor_details}
                        />
                    );

                },

                cellStyle: { textAlign: "left" },
            },
            {
                headerName: "City",
                headerTooltip: "City",
                field: "city",
                minWidth: 80,
                maxWidth: 110,
                flex: 1,
                sortable: true,
                filter: true,
                cellStyle: { textAlign: "left" },
            },
            {
                headerName: "Sponsor",
                headerTooltip: "Sponsor ",
                field: "customer_name",
                minWidth: 90,
                maxWidth: 120,
                flex: 1,
                sortable: true,
                filter: true,
                cellStyle: { textAlign: "left" },
            },
            {
                headerName: "Department",
                headerTooltip: "Department",
                field: "department_name",
                minWidth: 100,
                maxWidth: 140,
                flex: 1,
                sortable: true,
                filter: true,
                cellStyle: { textAlign: "left" },
            },
            {
                headerName: "Doctor Name",
                headerTooltip: "Doctor Name",
                field: "doctor_name",
                minWidth: 120,
                maxWidth: 160,
                flex: 1,
                sortable: true,
                filter: true,
                cellStyle: { textAlign: "left" },
            },
            {
                headerName: "IPD Number",
                headerTooltip: "IPD Encounter Number",
                field: "billing_number",
                minWidth: 120,
                maxWidth: 160,
                flex: 1,
                sortable: true,
                filter: true,
                cellStyle: { textAlign: "left" },
                comparator: (valueA: any, valueB: any, nodeA: any, nodeB: any) => {
                    const a = Number(nodeA?.data?.billing_header_id ?? 0);
                    const b = Number(nodeB?.data?.billing_header_id ?? 0);
                    return a - b;
                },
            },
            {
                headerName: "Final-IP #",
                headerTooltip: "Final IP Reference Number",
                field: "discharge_number",
                minWidth: 110,
                maxWidth: 150,
                flex: 1,
                sortable: true,
                filter: true,
                cellStyle: { textAlign: "left" },
                comparator: (valueA: any, valueB: any, nodeA: any, nodeB: any) => {
                    const a = new Date(nodeA?.data?.released_date_time ?? 0).getTime();
                    const b = new Date(nodeB?.data?.released_date_time ?? 0).getTime();
                    return a - b;
                },
                hide: props?.tgl_filter_flag === "ADMITTED"
            },
            {
                headerName: "Bed #",
                headerTooltip: "Bed / Ward Number",
                field: "bed_number",
                minWidth: 70,
                maxWidth: 90,
                flex: 1,
                sortable: true,
                filter: true,
                cellStyle: { textAlign: "left" },
            },
            {
                headerName: "Adm Date & Time",
                headerTooltip: "Admission Date & Time",
                field: "adjusted_encounter_date_time",
                minWidth: 120,
                maxWidth: 140,
                flex: 1,
                sortable: true,
                filter: true,
                cellStyle: { textAlign: "left" },
                valueFormatter: (params: any) =>
                    params.value

                        ? isParseDateFormatter(params.value, GlobalDateTimeFormat())
                        : "",
            },
            {
                headerName: "Status",
                headerTooltip: "Patient Status",
                field: "status",
                minWidth: 85,
                maxWidth: 110,
                flex: 1,
                sortable: true,
                filter: true,
                cellStyle: { textAlign: "left" },

            },
            {
                headerName: "Dis Reason",
                headerTooltip: "Discharge Reason",
                field: "discharge_reason",
                minWidth: 100,
                maxWidth: 130,
                flex: 1,
                sortable: true,
                filter: true,
                cellStyle: { textAlign: "left" },
                hide: props?.tgl_filter_flag === "ADMITTED"
            },
            {
                headerName: "Dis Date",
                headerTooltip: "Discharge Date",
                field: "released_date_time",
                minWidth: 120,
                maxWidth: 140,
                flex: 1,
                sortable: true,
                filter: true,
                cellStyle: { textAlign: "left" },
                valueFormatter: (params: any) =>
                    params.value

                        ? isParseDateFormatter(params.value, GlobalDateTimeFormat())
                        : "",
                hide: props?.tgl_filter_flag === "ADMITTED"
            },
            {
                headerName: "Discharge By",
                headerTooltip: "Discharged By (Staff)",
                field: "discharge_by",
                minWidth: 110,
                maxWidth: 140,
                flex: 1,
                sortable: true,
                filter: true,
                cellStyle: { textAlign: "left" },
                hide: props?.tgl_filter_flag === "ADMITTED"
            },
            {
                headerName: "Billed Amt.(₹)",
                headerTooltip: "Total Billed Amount(₹)",
                field: "billed_amnt",
                minWidth: 100,
                maxWidth: 130,
                flex: 1,
                sortable: true,
                filter: true,
                cellStyle: { textAlign: "right" },
                valueFormatter: (params: any) => {
                    if (params.value == null) return "";
                    return Number(params.value).toFixed(2);
                },
            },
            {
                headerName: "Disc Amt.(₹)",
                headerTooltip: "Discount Amount(₹)",
                field: "disc_amnt",
                minWidth: 90,
                maxWidth: 120,
                flex: 1,
                sortable: true,
                filter: true,
                cellStyle: { textAlign: "right" },
                valueFormatter: (params: any) => {
                    if (params.value == null) return "";
                    return Number(params.value).toFixed(2);
                },
            },
            {
                headerName: "Tax Amt.(₹)",
                headerTooltip: "Tax Amount(₹)",
                field: "tax_amt",
                minWidth: 90,
                maxWidth: 120,
                flex: 1,
                sortable: true,
                filter: true,
                cellStyle: { textAlign: "right" },
                valueFormatter: (params: any) => {
                    if (params.value == null) return "";
                    return Number(params.value).toFixed(2);
                },
            },
            {
                headerName: "Room(₹)",
                headerTooltip: "Room(₹)",
                field: "room_amount",
                minWidth: 70,
                maxWidth: 130,
                flex: 1,
                sortable: true,
                filter: true,
                cellStyle: { textAlign: "right" },
                valueFormatter: (params: any) => {
                    if (params.value == null) return "";
                    return Number(params.value).toFixed(2);
                },
                hide: props?.tgl_filter_flag === "ADMITTED"
            },
            {
                headerName: "Nursing(₹)",
                headerTooltip: "Nursing (₹)",
                field: "nursing_amount",
                minWidth: 70,
                maxWidth: 130,
                flex: 1,
                sortable: true,
                filter: true,
                cellStyle: { textAlign: "right" },
                valueFormatter: (params: any) => {
                    if (params.value == null) return "";
                    return Number(params.value).toFixed(2);
                },
                hide: props?.tgl_filter_flag === "ADMITTED"
            },
            {
                headerName: "Consultation(₹)",
                headerTooltip: "Consultation (₹)",
                field: "consultation_amount",
                minWidth: 70,
                maxWidth: 150,
                flex: 1,
                sortable: true,
                filter: true,
                cellStyle: { textAlign: "right" },
                valueFormatter: (params: any) => {
                    if (params.value == null) return "";
                    return Number(params.value).toFixed(2);
                },
                hide: props?.tgl_filter_flag === "ADMITTED"
            },
            {
                headerName: "Surgery(₹)",
                headerTooltip: "Surgery (₹)",
                field: "surgery_amount",
                minWidth: 70,
                maxWidth: 130,
                flex: 1,
                sortable: true,
                filter: true,
                cellStyle: { textAlign: "right" },
                valueFormatter: (params: any) => {
                    if (params.value == null) return "";
                    return Number(params.value).toFixed(2);
                },
                hide: props?.tgl_filter_flag === "ADMITTED"
            },
            {
                headerName: "Path.(₹)",
                headerTooltip: "Pathology (₹)",
                field: "pathology_amount",
                minWidth: 70,
                maxWidth: 130,
                flex: 1,
                sortable: true,
                filter: true,
                cellStyle: { textAlign: "right" },
                valueFormatter: (params: any) => {
                    if (params.value == null) return "";
                    return Number(params.value).toFixed(2);
                },
                hide: props?.tgl_filter_flag === "ADMITTED"
            },
            {
                headerName: "Radio.(₹)",
                headerTooltip: "Radiology (₹)",
                field: "radiology_amount",
                minWidth: 70,
                maxWidth: 130,
                flex: 1,
                sortable: true,
                filter: true,
                cellStyle: { textAlign: "right" },
                valueFormatter: (params: any) => {
                    if (params.value == null) return "";
                    return Number(params.value).toFixed(2);
                },
                hide: props?.tgl_filter_flag === "ADMITTED"
            },
            {
                headerName: "Med.(₹)",
                headerTooltip: "Medicine(₹)",
                field: "medicine_amount",
                minWidth: 70,
                maxWidth: 130,
                flex: 1,
                sortable: true,
                filter: true,
                cellStyle: { textAlign: "right" },
                valueFormatter: (params: any) => {
                    if (params.value == null) return "";
                    return Number(params.value).toFixed(2);
                },
                hide: props?.tgl_filter_flag === "ADMITTED"
            },
            {
                headerName: "Services(₹)",
                headerTooltip: "Services(₹)",
                field: "services_amount",
                minWidth: 70,
                maxWidth: 130,
                flex: 1,
                sortable: true,
                filter: true,
                cellStyle: { textAlign: "right" },
                valueFormatter: (params: any) => {
                    if (params.value == null) return "";
                    return Number(params.value).toFixed(2);
                },
                hide: props?.tgl_filter_flag === "ADMITTED"
            },
            {
                headerName: "Payable Amt.(₹)",
                headerTooltip: "payable Amount (₹)",
                field: "payable_amnt",
                minWidth: 110,
                maxWidth: 140,
                flex: 1,
                sortable: true,
                filter: true,
                cellStyle: { textAlign: "right" },
                valueFormatter: (params: any) => {
                    if (params.value == null) return "";
                    return Number(params.value).toFixed(2);
                },

            },
            {
                headerName: "Paid Amt.(₹)",
                headerTooltip: "Paid Amount (₹)",
                field: "paid_amnt",
                minWidth: 100,
                maxWidth: 130,
                flex: 1,
                sortable: true,
                filter: true,
                cellStyle: { textAlign: "right" },
                valueFormatter: (params: any) => {
                    if (params.value == null) return "";
                    return Number(params.value).toFixed(2);
                },
            },
            {
                headerName: "Dues Amt.(₹)",
                headerTooltip: "Dues Amount (₹)",
                field: "dues_amnt",
                minWidth: 100,
                maxWidth: 130,
                flex: 1,
                sortable: true,
                filter: true,
                cellStyle: (params: any) => ({
                    textAlign: "right"
                }),
                valueFormatter: (params: any) => {
                    if (params.value == null) return "";
                    return Number(params.value).toFixed(2);
                },
            },
            {
                headerName: "Notes",
                headerTooltip: "Notes",
                field: "notes",
                minWidth: 70,
                maxWidth: 90,
                flex: 0,
                sortable: false,
                filter: false,
                cellStyle: { textAlign: "center" },
                cellRenderer: (params: ICellRendererParams) =>
                    linknotes(params,
                        onHandleDuesClick
                    ),
                hide: props?.tgl_filter_flag === "ADMITTED"
            },
        ],
        [props?.viewBilluserPermission, props?.tgl_filter_flag]
    );


    React.useEffect(() => {
        const api = gridRef.current?.api;
        if (!api) return;
        api.refreshHeader();
        api.refreshCells({ columns: ['slNoCol'], force: true });
    }, [gridRef]);
    const BilledAmount = React.useMemo(() => {
        const total = (props?.PatientDischargeList ?? [])
            .reduce((sum: number, item: { billed_amnt: number }) => sum + Number(item?.billed_amnt || 0), 0);

        return total.toFixed(2);
    }, [props?.PatientDischargeList]);
    const DiscountAmount = React.useMemo(() => {
        const total = (props?.PatientDischargeList ?? [])
            .reduce((sum: number, item: { disc_amnt: number }) => sum + Number(item?.disc_amnt || 0), 0);

        return total.toFixed(2);
    }, [props?.PatientDischargeList]);
    const PayableAmount = React.useMemo(() => {
        const total = (props?.PatientDischargeList ?? [])
            .reduce((sum: number, item: { payable_amnt: number }) => sum + Number(item?.payable_amnt || 0), 0);

        return total.toFixed(2);
    }, [props?.PatientDischargeList]);
    const PaidAmount = React.useMemo(() => {
        const total = (props?.PatientDischargeList ?? [])
            .reduce((sum: number, item: { paid_amnt: number }) => sum + Number(item?.paid_amnt || 0), 0);

        return total.toFixed(2);
    }, [props?.PatientDischargeList]);
    const DuesAmt = React.useMemo(() => {
        const total = (props?.PatientDischargeList ?? [])
            .reduce((sum: number, item: { dues_amnt: number }) => sum + Number(item?.dues_amnt || 0), 0);

        return total.toFixed(2);
    }, [props?.PatientDischargeList]);
    const TotalCount = React.useMemo(() => {
        const total = (props?.PatientDischargeList ?? [])
            .length;

        return total.toFixed(2);
    }, [props?.PatientDischargeList]);
    return (
        <React.Fragment>

            <LayoutSet1 title={"Discharge/Admitted Patient List"} containerSx={{ p: 0, m: 0 }}
                toolbar={
                    <Stack direction={"row"} spacing={0.2} alignItems={"center"}>
                        <Stack direction={"row"} spacing={0.2} alignItems={"center"}>
                            <Typography sx={{ ...CSSTiltle1, }}>Count :</Typography>
                            <Typography sx={{ ...CSSTiltle1, }}>
                                {TotalCount}

                            </Typography>
                            {/* <Typography sx={CSSTiltle1}>
                                C={collection?.total_records ?? 0} | T={TotalCount ?? 0}
                            </Typography> */}
                        </Stack>
                        <Stack direction={"row"} spacing={0.2} alignItems={"center"}>
                            <Typography sx={{ ...CSSTiltle1, }}>|</Typography>
                            <Typography sx={{ ...CSSTiltle1, }}>Billed Amt. :</Typography>
                            <Typography sx={{ ...CSSTiltle1, }}>
                                {/* ₹ {BilledAmount} */}
                                {numberToMoney(BilledAmount, true, 0, 0) || 0}

                            </Typography>
                            {/* <Typography sx={CSSTiltle1}>
                                C={collection?.billed_amnt ?? 0} | T={BilledAmount ?? 0}
                            </Typography> */}

                        </Stack>
                        <Stack direction={"row"} spacing={0.2} alignItems={"center"}>
                            <Typography sx={{ ...CSSTiltle1, }}>|</Typography>
                            <Typography sx={{ ...CSSTiltle1, }}>Disc. Amt. :</Typography>
                            <Typography sx={{ ...CSSTiltle1, }}>
                                {/* ₹ {DiscountAmount} */}
                                {numberToMoney(DiscountAmount, true, 0, 0) || 0}

                            </Typography>
                            {/* <Typography sx={CSSTiltle1}>
                                C={collection?.disc_amnt ?? 0} | T={DiscountAmount ?? 0}
                            </Typography> */}
                        </Stack>
                        <Stack direction={"row"} spacing={0.2} alignItems={"center"}>
                            <Typography sx={{ ...CSSTiltle1, }}>|</Typography>
                            <Typography sx={{ ...CSSTiltle1, }}>Payable Amt. :</Typography>
                            <Typography sx={{ ...CSSTiltle1, }}>
                                {/* ₹ {PayableAmount} */}
                                {numberToMoney(PayableAmount, true, 0, 0) || 0}

                            </Typography>
                        </Stack>
                        <Stack direction={"row"} spacing={0.2} alignItems={"center"}>
                            <Typography sx={{ ...CSSTiltle1, }}>|</Typography>
                            <Typography sx={{ ...CSSTiltle1, }}>Paid Amt. :</Typography>
                            <Typography sx={{ ...CSSTiltle1, }}>
                                {/* ₹ {PaidAmount} */}
                                {numberToMoney(PaidAmount, true, 0, 0) || 0}

                            </Typography>
                        </Stack>
                        <Stack direction={"row"} spacing={0.2} alignItems={"center"}>
                            <Typography sx={{ ...CSSTiltle1, }}>|</Typography>
                            <Typography sx={{ ...CSSTiltle1, }}>Dues Amt. :</Typography>
                            <Typography sx={{ ...CSSTiltle1, }}>
                                {/* ₹ {DuesAmt} */}
                                {numberToMoney(DuesAmt, true, 0, 0) || 0}

                            </Typography>
                        </Stack>

                    </Stack>
                }
            >

                <Grid xs={12} sm={12} md={12} >
                    <Box className="ag-theme-balham" sx={{ height: "calc(100vh - 190px )" }}  >
                        <AgGridReact
                            ref={gridRef}
                            rowData={props?.PatientDischargeList ?? []}
                            columnDefs={columnDefs}
                            gridOptions={{ theme: agGridThemeAT, }}
                            loading={props?.loading}
                            tooltipShowDelay={200}
                            tooltipHideDelay={2000}
                            getRowId={(params: any) =>
                                `${params.data.patient_encounter_id}_${params.rowIndex}`
                            }
                            onSortChanged={(e) => e.api.refreshCells({ columns: ['slNoCol'], force: true })}
                            onFilterChanged={(e) => e.api.refreshCells({ columns: ['slNoCol'], force: true })}
                        />
                    </Box>
                </Grid>


            </LayoutSet1>
            {
                open && (
                    <Hcs_patient_dischrage_dues_notes_popup_seg
                        onHandleDuesClick={onHandleDuesClick} open={open} selectData={selectData}
                        SessionUser={props?.SessionUser}
                    ></Hcs_patient_dischrage_dues_notes_popup_seg>
                )
            }

        </React.Fragment>
    )
}
export default React.memo(Hcs_patient_discharge_list_segment)
Hcs_patient_discharge_list_segment.displayName = 'Hcs_patient_discharge_list_segment'

