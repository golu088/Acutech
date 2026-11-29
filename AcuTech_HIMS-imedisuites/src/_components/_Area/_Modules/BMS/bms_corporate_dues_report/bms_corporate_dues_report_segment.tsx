//@ts-nocheck
//@ts-ignore
"use client";
import * as React from "react";
import { FormProvider, useForm } from "react-hook-form";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import { Box, Button, Grid, Stack, Tooltip, Typography } from "@mui/joy";
import { AgGridReact } from "ag-grid-react";
import { agGridThemeAT } from "@acutech_appearance/agGridThemes";
import { ICellRendererParams, RowStyle } from "ag-grid-community";
import { CSSbuttonStyle1, CSSSubTiltle1, CSSTiltle1 } from "@acutech_appearance/customStyle";
import Bms_dues_notes_popup_segment from "./bms_dues_notes_popup_segment";
import { ISessionUser } from "./bms_corporate_dues_report_section";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import { GlobalDateTimeFormat, isParseDateFormatter, numberToMoney, stripHtmlTags } from "@acutech_utils/appConstants";
import PatientChipAT from "@acutech_lib/PatientChipAT";
import AgGridCellRenderTwoLine from "@acutech_lib/CustomAgGridElements/AgGridCellRenderTwoLine ";

interface IProps {
    loading?: boolean;
    GetDuesReportList?: any[];
    SessionUser?: ISessionUser;
    watchbilltype: string | null;
}
export const enumAGFieldTypes = Object.freeze({
    NUMBER: "NUMBER",
    TEXT: "TEXT",
    FLOAT: "FLOAT",
});


const linkdues = (
    props: ICellRendererParams,
    onHandleDuesClick: (vOpen: boolean, vData: any) => void,


) => {
    const handleClick = () => {
        onHandleDuesClick(true, props?.data);
    };
    return (
        <Box
            sx={{
                justifyContent: "space-around",
                height: "100%",
            }}
            onClick={handleClick}
        >
            <Button
                title="Click to add Dues Notes"
                variant="plain"
                size="sm"
                sx={{ ...CSSbuttonStyle1 }}
            >
                {stripHtmlTags(props?.data?.dues_notes)}
            </Button>


        </Box>
    );
};
const BedDetailsRenderer = (params: ICellRendererParams) => {
    const data = params?.data;

    const roomNo = data?.room_number ?? "";
    const bedName = data?.bed_name ?? "";
    const bedNo = data?.bed_number ?? "";
    const category = data?.facility_name ?? "";
    const floor = data?.floor_name ?? "";
    const floorNum = data?.floor_number ?? "";
    const ward = data?.room_name ?? "";

    const roomBed = roomNo || bedNo ? `${bedNo} - ${roomNo}` : "";

    const displayValue = [roomBed, category]
        .filter((x) => x && x !== "")
        .join(" / ");

    const displayBox = (
        <Box
            sx={{
                height: "100%",
                width: "100%",
                display: "flex",
                alignItems: "center",
                overflow: "hidden",
                whiteSpace: "nowrap",
                textOverflow: "ellipsis",
                fontSize: "0.65rem",
                lineHeight: 1.2,
            }}
        >
            {displayValue}
        </Box>
    );

    // bed_number nahi hai -> tooltip mat dikhao, sirf plain value
    if (!bedNo) {
        return displayBox;
    }

    return (
        <Tooltip
            arrow
            placement="top-start"
            variant="outlined"
            sx={{
                "--Tooltip-radius": "6px",
                "--Tooltip-bg": "#f3f3f3",
                "--Tooltip-color": "#000",
                border: "1px solid #9e9e9e",
                boxShadow: "0 2px 6px rgba(0,0,0,0.18)",
                fontSize: "11px",
                maxWidth: 260,
                p: 0.8,
            }}
            title={
                <Box sx={{ display: "flex", flexDirection: "column", gap: 0.6, py: 0.3, minWidth: 180 }}>
                    {[
                        { label: "Bed Name", value: bedName || "-" },
                        { label: "Bed #", value: bedNo || "-" },
                        { label: "Room Name", value: ward || "-" },
                        { label: "Room #", value: roomNo || "-" },
                        { label: "Floor #", value: floorNum || "-" },
                        { label: "Floor Name", value: floor || "-" },
                        { label: "Category Name", value: category || "-" },
                    ].map((item, index) => (
                        <Box key={index} sx={{ display: "flex", alignItems: "flex-start", lineHeight: 1.2 }}>
                            <Box sx={{ minWidth: 95, fontWeight: 700, fontSize: "11px" }}>{item.label}</Box>
                            <Box sx={{ px: 0.5, fontWeight: 700, fontSize: "11px" }}>:</Box>
                            <Box sx={{ fontSize: "11px", wordBreak: "break-word" }}>{item.value}</Box>
                        </Box>
                    ))}
                </Box>
            }
        >
            {displayBox}
        </Tooltip>
    );
};

BedDetailsRenderer.displayName = "BedDetailsRenderer";

const getRowStyle = (params: any): RowStyle | undefined => {

    const isDeath =
        params.data?.discharge_reason?.toLowerCase() === "death" || params.data?.discharge_reason?.toLowerCase() === "expired";

    const dischargenumber = params.data?.discharge_number
    if (isDeath && dischargenumber) {
        return {
            backgroundColor: "#FFCCCC",
            cursor: "not-allowed",
        };
    }


    if (params.data?.discharge_reason !== "" && params.data?.discharge_reason !== null &&
        params.data?.discharge_reason?.toLowerCase() !== "normal" && dischargenumber &&
        !isDeath
    ) {
        return {
            backgroundColor: "#A8F1C9",
            cursor: "not-allowed",
        };
    }



    return undefined;
};
const Bms_corporate_dues_report_segment = (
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
    const isIPD = React.useMemo(() => {
        return (
            props?.GetDuesReportList?.some(
                (item) => item?.Bill_Type === "IPD"
            )
        );
    }, [props?.GetDuesReportList]);
    const isOPD = React.useMemo(() => {
        return (
            props?.GetDuesReportList?.some(
                (item) => item?.Bill_Type === "OPD"
            )
        );
    }, [props?.GetDuesReportList]);

    const onHandleDuesClick = React.useCallback((vOpen: boolean, vData: any) => {
        setSelectedData(vData);
        setOpen(vOpen)
    }, [open])

    const columnDefs = React.useMemo<any>(() => [
        {
            headerName: `Sl No.`,
            headerTooltip: "Serial Number",
            minWidth: 35,
            maxWidth: 50,
            flex: 1,
            colId: 'slNoCol',
            sortable: false,
            filter: false,
            valueGetter: "node.rowIndex + 1",
            cellStyle: { textAlign: "center" },
        },
        {
            headerName: `Adm.No./Date`,
            headerTooltip: "Admission Number/Admission Date",
            minWidth: 130,
            maxWidth: 200,
            flex: 1,
            field: "adm_date",
            sortable: true,
            comparator: (valueA: any, valueB: any, nodeA: any, nodeB: any) => {
                const a = nodeA?.data?.patient_encounter_id ?? "";
                const b = nodeB?.data?.patient_encounter_id ?? "";
                return a > b ? 1 : a < b ? -1 : 0;
            },
            valueGetter: (params: any) => {
                if (!params?.data) return null;
                return {
                    title: params.data?.admission_number ?? "",
                    subtitle: isParseDateFormatter(params.data?.adm_date as Date, GlobalDateTimeFormat()),
                };
            },
            cellRenderer: (params: ICellRendererParams) => {
                if (!params?.value) return null;
                return (
                    <AgGridCellRenderTwoLine
                        titleValue={params.value.title}
                        subtitleValue={params.value.subtitle}
                        titleTooltip="Admission Number"
                        subtitleTooltip="Admission Date"
                    />
                );
            },
            cellStyle: {},
            hide: !isIPD,
        },

        {
            headerName: "Bill No./Bill Date",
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
        },

        {
            headerName: `Patient Name`,
            headerTooltip: "Patient Name",
            minWidth: 150,
            maxWidth: 200,
            flex: 1,
            sortable: true,
            comparator: (valueA: any, valueB: any, nodeA: any, nodeB: any) => {
                const getName = (n: any) => {
                    try {
                        const p = JSON.parse(n?.data?.patient_visitor_details ?? "{}");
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
                        patient={JSON.parse(params.data.patient_visitor_details) ?? null}
                    />
                );
            },
            cellRendererParams: {
                deferRender: true
            },
            cellStyle: {},
        },
        {
            headerName: `Sponsor Name`,
            headerTooltip: "Sponsor Name",
            minWidth: 90,
            maxWidth: 150,
            flex: 1,
            field: "customer_number",
            cellRendererParams: {
                deferRender: true
            },
            cellRenderer: (params: ICellRendererParams) => {
                return (
                    <Tooltip
                        arrow
                        placement="top-start"
                        variant="outlined"
                        sx={{
                            "--Tooltip-radius": "6px",
                            "--Tooltip-bg": "#f3f3f3",
                            "--Tooltip-color": "#000",
                            border: "1px solid #9e9e9e",
                            boxShadow: "0 2px 6px rgba(0,0,0,0.18)",
                            fontSize: "11px",
                            maxWidth: 260,
                            p: 0.8,
                        }}
                        title={params?.data?.company}
                    >
                        <span>{params?.value}</span>
                    </Tooltip>
                );
            },
            cellStyle: {},
        },
        {
            headerName: `Bed Details`,
            headerTooltip: "Bed Details",
            minWidth: 150,
            maxWidth: 250,
            flex: 1,
            field: "bed_number",
            cellRenderer: BedDetailsRenderer,
            cellRendererParams: {
                deferRender: true
            },
            cellStyle: {},
            hide: !isIPD,
        },

        {
            headerName: `Doctor Name`,
            headerTooltip: "Doctor Name ",
            minWidth: 140,
            maxWidth: 200,
            flex: 1,
            field: "doctor_name",
            sortable: true,
            comparator: (valueA: any, valueB: any, nodeA: any, nodeB: any) => {
                const a = (nodeA?.data?.doctor_name ?? "").toString().toLowerCase();
                const b = (nodeB?.data?.doctor_name ?? "").toString().toLowerCase();
                return a > b ? 1 : a < b ? -1 : 0;
            },
            valueGetter: (params: any) => {
                if (!params?.data) return null;
                return {
                    title: params.data?.doctor_name ?? "",
                    subtitle: params.data?.specialization ?? "",
                };
            },
            cellRenderer: (params: ICellRendererParams) => {
                if (!params?.value) return null;
                return (
                    <AgGridCellRenderTwoLine
                        titleValue={params.value.title}
                        subtitleValue={params.value.subtitle}
                        titleTooltip="Doctor Name"
                        subtitleTooltip="Department"
                    />
                );
            },
            cellStyle: {},
            hide: !isIPD,
        },
        {
            headerName: `Billed Amt.(₹)`,
            headerTooltip: "Billed Amount(₹)",
            minWidth: 90,
            maxWidth: 100,
            flex: 1,
            field: "Billed_Amt",
            cellStyle: { textAlign: "right" },
            valueFormatter: (params: any) => (params.value == null ? "" : `${Number(params.value).toFixed(2)}`),
        },
        {
            headerName: `Discount(₹)`,
            headerTooltip: "Discount(₹)",
            minWidth: 70,
            maxWidth: 90,
            flex: 1,
            field: "Disc_Amt",
            cellStyle: { textAlign: "right" },
            valueFormatter: (params: any) => (params.value == null ? "" : `${Number(params.value).toFixed(2)}`),
        },
        {
            headerName: `Tax Amt.(₹)`,
            headerTooltip: "Tax Amount(₹)",
            minWidth: 90,
            maxWidth: 100,
            flex: 1,
            field: "tax_Amt",
            cellStyle: { textAlign: "right" },
            valueFormatter: (params: any) => (params.value == null ? "" : `${Number(params.value).toFixed(2)}`),
        },
        {
            headerName: `Total Payable Amt.(₹)`,
            headerTooltip: "Total Payable Amount(₹)",
            minWidth: 90,
            maxWidth: 100,
            flex: 1,
            field: "payable_amt",
            cellStyle: { textAlign: "right" },
            valueFormatter: (params: any) => (params.value == null ? "" : `${Number(params.value).toFixed(2)}`),
        },
        {
            headerName: `Paid Amt.(₹)`,
            headerTooltip: "Paid Amount(₹)",
            minWidth: 90,
            maxWidth: 100,
            flex: 1,
            field: "Paid_Amt",
            cellStyle: { textAlign: "right" },
            valueFormatter: (params: any) => (params.value == null ? "" : `${Number(params.value).toFixed(2)}`),
        },
        {
            headerName: `Credit Memmo Amt.(₹)`,
            headerTooltip: "Credit Memmo Amount(₹)",
            minWidth: 90,
            maxWidth: 100,
            flex: 1,
            field: "memo_Amt",
            cellStyle: { textAlign: "right" },
            valueFormatter: (params: any) => (params.value == null ? "" : `${Number(params.value).toFixed(2)}`),
            hide: !isOPD,
        },
        {
            headerName: `Dues Amt.(₹)`,
            headerTooltip: "Dues Amount(₹)",
            minWidth: 70,
            maxWidth: 90,
            flex: 1,
            field: "Dues_Amt",
            cellStyle: { textAlign: "right" },
            valueFormatter: (params: any) => (params.value == null ? "" : `${Number(params.value).toFixed(2)}`),
        },

        {
            headerName: `Disc.No./Date`,
            headerTooltip: "Discharge Number/Discharge Date",
            minWidth: 110,
            maxWidth: 200,
            flex: 1,
            field: "dischrge_date",
            sortable: true,
            comparator: (valueA: any, valueB: any, nodeA: any, nodeB: any) => {
                const a = nodeA?.data?.dischrge_date ?? "";
                const b = nodeB?.data?.dischrge_date ?? "";
                return a > b ? 1 : a < b ? -1 : 0;
            },
            valueGetter: (params: any) => {
                if (!params?.data) return null;
                return {
                    title: params.data?.discharge_number ?? "",
                    subtitle: isParseDateFormatter(params.data?.dischrge_date as Date, GlobalDateTimeFormat()),
                };
            },
            cellRenderer: (params: ICellRendererParams) => {
                if (!params?.value) return null;
                return (
                    <AgGridCellRenderTwoLine
                        titleValue={params.value.title}
                        subtitleValue={params.value.subtitle}
                        titleTooltip="Discharge Number"
                        subtitleTooltip="Discharge Date"
                    />
                );
            },
            cellStyle: {},
            hide: !isIPD,
        },

        {
            headerName: `Dues Notes`,
            headerTooltip: "Dues Notes",
            minWidth: 90,
            maxWidth: 100,
            flex: 1,
            field: "dues_notes",
            cellRenderer: (params: ICellRendererParams) => linkdues(params, onHandleDuesClick),
            cellRendererParams: {
                deferRender: true
            },
            cellStyle: { textAlign: "center" },
        },

        {
            headerName: `Admin Notes`,
            headerTooltip: "Admission Notes",
            minWidth: 70,
            maxWidth: 150,
            flex: 1,
            field: "admin_notes",
            cellStyle: {},
            hide: !isIPD,
        },
        {
            headerName: `Disc. Reason`,
            headerTooltip: "Discharge Reason",
            minWidth: 70,
            maxWidth: 150,
            flex: 1,
            field: "discharge_reason",
            valueGetter: (params: any) => {
                if (!params?.data) return null;
                return {
                    title: params.data?.discharge_reason ?? "",
                    subtitle: params.data?.admitted_status ?? "",
                };
            },
            cellRenderer: (params: ICellRendererParams) => {
                if (!params?.value) return null;
                return (
                    <AgGridCellRenderTwoLine
                        titleValue={params.value.title}
                        subtitleValue={params.value.subtitle}
                        titleTooltip="Discharge Reason"
                        subtitleTooltip="Admission Status"
                    />
                );
            },
            cellStyle: {},
            hide: !isIPD,
        },

        {
            headerName: `Bill Type`,
            headerTooltip: "Bill Type",
            minWidth: 65,
            maxWidth: 70,
            flex: 1,
            field: "Bill_Type",
        },
        {
            headerName: `Users`,
            headerTooltip: "Users",
            minWidth: 100,
            maxWidth: 200,
            flex: 1,
            field: "user_name",
            cellStyle: {},
        },
    ], [isIPD, isOPD]);




    React.useImperativeHandle(ref, () => ({
        getData: async () => {
            if (!gridRef.current) return [];

            const selectedRows = gridRef?.current?.api.getSelectedRows();

            return selectedRows;
        },
        clearAll: async () => {


        },

    }), []);
    const BilledAmount = React.useMemo(() => {
        const total = (props?.GetDuesReportList ?? [])
            .reduce((sum: number, item: { Billed_Amt: number }) => sum + Number(item?.Billed_Amt || 0), 0);

        return total.toFixed(2);
    }, [props?.GetDuesReportList,]);
    return (
        <React.Fragment>

            <LayoutSet1 title={"Dues Report All"} containerSx={{ p: 0, m: 0 }}
                toolbar={
                    <Stack direction={"row"} spacing={0.2} alignItems={"center"}>
                        <Stack direction={"row"} spacing={0.2} alignItems={"center"}>
                            <Typography sx={{ ...CSSTiltle1, }}>Billed Amt. :</Typography>
                            <Typography sx={{ ...CSSTiltle1, }}>
                                {/* ₹ {BilledAmount} */}
                                {numberToMoney(BilledAmount, true, 0, 0) || 0}

                            </Typography>
                        </Stack>
                    </Stack>
                }>

                <Grid xs={12} sm={12} md={12} >
                    <Box className="ag-theme-balham" sx={{ height: "calc(100vh - 200px )" }}  >
                        <AgGridReact
                            ref={gridRef}
                            rowData={props?.GetDuesReportList ?? []}
                            columnDefs={columnDefs}
                            gridOptions={{ theme: agGridThemeAT, }}
                            loading={props?.loading}
                            getRowStyle={getRowStyle}
                            tooltipShowDelay={200}
                            tooltipHideDelay={2000}
                            enableCellTextSelection
                            rowBuffer={5}
                            debounceVerticalScrollbar={true}
                            tooltipShowMode="whenTruncated"
                            getRowId={(params) => params.data.billing_header_id}
                        />
                    </Box>
                </Grid>


            </LayoutSet1>
            {
                open && (
                    <Bms_dues_notes_popup_segment
                        onHandleDuesClick={onHandleDuesClick} open={open} selectData={selectData}
                        SessionUser={props?.SessionUser}
                    ></Bms_dues_notes_popup_segment>
                )
            }

        </React.Fragment>
    )
}
export default React.memo(Bms_corporate_dues_report_segment)
Bms_corporate_dues_report_segment.displayName = 'Bms_corporate_dues_report_segment'

