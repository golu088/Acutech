"use client";
import * as React from "react";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import { Avatar, Box, Button, Grid, IconButton, Sheet, Stack, Table, Tooltip, Typography } from "@mui/joy";
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import TaskAltOutlinedIcon from '@mui/icons-material/TaskAltOutlined';
import { AgGridReact } from "ag-grid-react";
import { agGridThemeAT } from "@acutech_appearance/agGridThemes";
import { ColDef } from "ag-grid-community";
import Hcs_bed_list_pop_up_segment from "../common/hcs_bed_list/hcs_bed_list_pop_up_segment";
import { IBedTransferFormColumnDetails, IBedTransferFormTabDetails } from "./Ihcs_patients_bed_transfer_section";
import { GlobalDateTimeFormat, isParseDateFormatter } from "@acutech_utils/appConstants";
import ColumnTH1 from "@acutech_lib/ColumnTH1";
import ColumnAT1 from "@acutech_lib/ColumnAT1";
import "@acutech_appearance/responsive_tabel.css";
import { CSSListTextStyleTitle1 } from "@acutech_appearance/customStyle";
import { IBedlistTransfer } from "@acutech_WEP_FORMS/HCS/hcs_patient_bedsWEB/Ihcs_patient_bedsWEB";
import { IPatientDetail } from "../common/hcs_bed_list/ihcs_bed_list";
import { v4 as uuidv4 } from "uuid";

interface IProps {
    tab_transfer_bed_details?: IBedTransferFormTabDetails;
    ListDetails?: IBedlistTransfer[];
    handleOnSearchClick: () => Promise<void>
}

function Row(props: {
    row: IBedlistTransfer; initialOpen?: boolean; index: number, columns: IBedTransferFormColumnDetails | undefined, rowCount: number,
    handleOnSearchClick: () => Promise<void>
}) {
    const { row } = props;
    const columns = props?.columns;
    const [segmentProperties, setSegmentProperty] = React.useState({
        bedId: 0,
        isBedListModelShow: false,
        patient_detail: {},
        sectionKey: uuidv4()
    });

    const [open, setOpen] = React.useState(props.initialOpen || false);



    const gridStyle = React.useMemo(() => ({
        // height: `min(60vh, calc(${props?.rowCount} * 4vh))`,
        height: `min(100vh, max(20vh, calc(${props?.rowCount} * 4vh)))`,
        width: "100%",
        overflowY: "auto",
    }), [props?.rowCount]);

    // const gridStyle = React.useMemo(
    //     () => ({ height: "12vh", width: "100%" }),
    //     []
    // );
    const columnPaddding = { paddingLeft: 2, paddingRight: 2 };
    const [columnDefs, setColumnDefs] = React.useState<ColDef[]>([
        {
            headerName: `${columns?.lbl_bed_number?.column_display_name_1}`,
            field: "bed_number",
            cellStyle: columnPaddding,
            maxWidth: 100,
            hide: !columns?.lbl_bed_number?.column_visibility,

        },

        {
            headerName: `${columns?.lbl_bed_name?.column_display_name_1}`,
            field: "bed_name",
            cellStyle: columnPaddding,
            maxWidth: 150,
            hide: !columns?.lbl_bed_name?.column_visibility,

        },
        {
            headerName: `${columns?.lbl_facility_name?.column_display_name_1}`,
            field: "facility_name",
            cellStyle: columnPaddding,
            maxWidth: 150,
            hide: !columns?.lbl_facility_name?.column_visibility,

        },
        {
            headerName: `${columns?.lbl_room_number?.column_display_name_1}`,
            field: "room_number",
            cellStyle: columnPaddding,
            maxWidth: 80,
            hide: !columns?.lbl_room_number?.column_visibility,

        },

        {
            headerName: `${columns?.lbl_assign_reason?.column_display_name_1}`,
            field: "assign_reason",
            cellStyle: columnPaddding,
            maxWidth: 150,
            hide: !columns?.lbl_assign_reason?.column_visibility,

        },
        {
            headerName: `${columns?.lbl_from_date?.column_display_name_1}`,
            field: "from_date",
            cellStyle: columnPaddding,
            maxWidth: 120,
            valueFormatter: (params: { value: Date }) => isParseDateFormatter(params.value, GlobalDateTimeFormat()),
            hide: !columns?.lbl_from_date?.column_visibility,

        },
        {
            headerName: `${columns?.lbl_to_date?.column_display_name_1}`,
            field: "to_date",
            cellStyle: columnPaddding,
            maxWidth: 120,
            valueFormatter: (params: { value: Date }) => isParseDateFormatter(params.value, GlobalDateTimeFormat()),
            hide: !columns?.lbl_to_date?.column_visibility,

        },
        {
            headerName: "Release Reason",
            field: "release_reason",
            cellStyle: columnPaddding,
            maxWidth: 150,
            // hide: !columns?.lbl_release_reason?.column_visibility,

        },
        {
            headerName: `${columns?.lbl_release_reason?.column_display_name_1}`,
            field: "remarks",
            cellStyle: columnPaddding,
            maxWidth: 150,
            hide: !columns?.lbl_release_reason?.column_visibility,

        },
        {
            headerName: `${columns?.lbl_type?.column_display_name_1}`,
            field: "type",
            cellStyle: columnPaddding,
            maxWidth: 100,
            hide: !columns?.lbl_type?.column_visibility,

        },

    ]);


    const handleOnClick = (bedId: IBedlistTransfer) => {
        setSegmentProperty({ ...segmentProperties, isBedListModelShow: true, bedId: Number(bedId?.bed_id), patient_detail: bedId, sectionKey: uuidv4() });
    };
    const onHandleModalClose = () => {
        setSegmentProperty({ ...segmentProperties, isBedListModelShow: false, bedId: 0, patient_detail: {}, sectionKey: uuidv4() });
        if (segmentProperties?.bedId > 0) {

            // props?.handleOnSearchClick()
        }

    };

    return (
        <React.Fragment>
            <tr>
                <ColumnAT1 data-label="Sl" textAlign='left' >

                    <Stack
                        direction="row"
                        spacing={1}
                        alignItems={{
                            md: "flex-start",
                            xs: "flex-end",
                            sm: "flex-end",
                        }}
                        sx={{ display: "flex", justifyContent: { md: "center", sm: "right", xs: "right" } }}
                    >
                        {Number(props?.index + 1)}
                        <IconButton
                            aria-label="expand row"
                            variant="plain"
                            color="neutral"
                            size="sm"
                            onClick={() => setOpen(!open)}
                        >
                            {open ? <KeyboardArrowUpIcon /> : <KeyboardArrowDownIcon />}
                        </IconButton>
                    </Stack>

                </ColumnAT1>
                <ColumnAT1 data-label="Patients Details" textAlign='left'>
                    {/* <Stack
                        direction={"row"}
                        sx={{ textAlign: "center", justifyContent: "flex-start", alignItems: "center" }}
                        spacing={0.2}
                    > */}
                    {/* <Avatar size="sm" sx={{
                            background: "#556cd6 ",
                            width: 25,
                            height: 25,
                            fontSize: "0.9rem",
                            color: "white",
                        }}>{row ? row?.avtar
                            : ""}</Avatar> */}
                    <Stack
                        direction={"column"}
                        sx={{
                            textAlign: {
                                xs: "right",
                                sm: "right",
                                md: "left",
                            }
                        }}
                    >
                        <Typography sx={{ ...CSSListTextStyleTitle1, fontWeight: "bold", }} color="danger">
                            {row?.full_name}
                        </Typography>
                        <Typography sx={CSSListTextStyleTitle1}>
                            {row?.reg_no} | {row?.age} | {row?.gender}
                        </Typography>
                    </Stack>
                    {/* </Stack> */}
                </ColumnAT1>
                <ColumnAT1 data-label="Admission Details" textAlign='left'>
                    {/* <Stack
                        direction={"row"}
                        sx={{ textAlign: "center", justifyContent: "flex-start", alignItems: "center" }}
                        spacing={0.2}
                    >
                        <Avatar size="sm" variant="solid" sx={{
                            background: "#556cd6 ",
                            width: 25,
                            height: 25,
                            fontSize: "0.9rem",
                            color: "white",
                        }}></Avatar> */}
                    <Stack
                        direction={"column"}
                        sx={{
                            textAlign: {
                                xs: "right",
                                sm: "right",
                                md: "left",
                            }
                        }}
                    >
                        <Typography sx={{ ...CSSListTextStyleTitle1, fontWeight: "bold", }} color="danger">
                            {isParseDateFormatter(row?.addmission_date as Date, GlobalDateTimeFormat())}
                        </Typography>
                        <Typography sx={CSSListTextStyleTitle1}>
                            {row?.addmission_no} | {row?.type}
                        </Typography>
                    </Stack>
                    {/* </Stack> */}
                </ColumnAT1>
                <ColumnAT1 data-label="Doctor Details" textAlign='left'>
                    <Stack
                        direction={"column"}
                        sx={{
                            textAlign: {
                                xs: "right",
                                sm: "right",
                                md: "left",
                            }
                        }}
                    >
                        <Tooltip arrow title="Doctor Name(Dept)">
                            <Typography sx={{ ...CSSListTextStyleTitle1, fontWeight: "bold", }} color="danger">
                                {row?.doctor_name ?? ""}
                                {row?.doctor_dept ? ` (${row.doctor_dept})` : ""}
                            </Typography></Tooltip>
                        {/* <Typography sx={CSSListTextStyleTitle1}>
                            {row?.addmission_no} | {row?.type}
                        </Typography> */}
                    </Stack>
                    {/* </Stack> */}
                </ColumnAT1>
                <ColumnAT1 data-label="Bed Details" textAlign='left'>

                    {/* <Stack
                        direction={"row"}
                        sx={{ textAlign: "center", justifyContent: "flex-start", alignItems: "center" }}
                        spacing={0.2}
                    >
                        <Avatar size="sm" variant="solid" sx={{
                            background: "#556cd6 ",
                            width: 25,
                            height: 25,
                            fontSize: "0.9rem",
                            color: "white",
                        }}></Avatar> */}
                    <Stack
                        direction={"column"}
                        sx={{
                            textAlign: {
                                xs: "right",
                                sm: "right",
                                md: "left",
                            }
                        }}
                    >
                        <Tooltip arrow title="Room Number | Bed Number">
                            <Typography sx={{ ...CSSListTextStyleTitle1, fontWeight: "bold", }} color="danger">
                                {row?.room_number} | {row?.bed_number}
                            </Typography></Tooltip>
                        <Tooltip arrow title="Room Name | Facility Name">
                            <Typography sx={CSSListTextStyleTitle1}>
                                {row?.room_name} | {row?.facility_name}
                            </Typography></Tooltip>
                    </Stack>
                    {/* </Stack> */}
                </ColumnAT1>
                <ColumnAT1 data-label="Transfer Bed" textAlign='center'> {row.Action}
                    {<Button
                        sx={{ padding: '5px 10px' }}
                        size='sm'
                        startDecorator={<TaskAltOutlinedIcon style={{ fontSize: 15 }} />}
                        onClick={() => handleOnClick(row)}
                    >
                        Select
                    </Button>}
                </ColumnAT1>

            </tr>


            <tr>
                <td style={{ height: 0, padding: 0 }} colSpan={7}>
                    {open && (
                        // <Sheet
                        //     variant="soft"
                        //     sx={{ p: 1, pl: 6, boxShadow: 'inset 0 3px 6px 0 rgba(0 0 0 / 0.08)', overflowY: "auto", overflowX: "hidden" }}
                        // >
                        <Box sx={gridStyle}>
                            <AgGridReact
                                gridOptions={{
                                    theme: agGridThemeAT
                                }}
                                rowData={row.history}
                                columnDefs={columnDefs} />
                        </Box>
                        // </Sheet>
                    )}
                </td>
            </tr>


            {segmentProperties?.isBedListModelShow && (
                <Hcs_bed_list_pop_up_segment
                    isCloseButtonVisible={true}
                    onHandleModalClose={onHandleModalClose}
                    handleOnSearchClick={props?.handleOnSearchClick}
                    patient_detail={segmentProperties?.patient_detail as IPatientDetail}
                    bedId={segmentProperties?.bedId}
                    showfooter={true}
                    sectionKey={segmentProperties?.sectionKey}
                    transferTemplate={"transfer"}

                ></Hcs_bed_list_pop_up_segment>
            )}
        </React.Fragment>
    );
}
const Hcs_patients_bed_transfer_details_segment = (
    {
        ref,
        ...props
    }: IProps & {
        ref?: React.RefObject<unknown>;
    }
) => {
    const tab_transfer_bed_details = props?.tab_transfer_bed_details;
    const columns = tab_transfer_bed_details?.columns;
    const removeSalutation = (fullName: string = "") => {
        const salutations = ["Mr.", "Mr", "Mrs.", "Mrs", "Dr.", "Dr", "Ms.", "Ms", "Miss", "Master", "Baby"];
        let parts = fullName.trim().split(" ");

        if (salutations.includes(parts[0])) {
            parts.shift(); // salutation remove
        }

        return parts.join(" ").trim();
    };
    const sortedList = React.useMemo(() => {
        return (props?.ListDetails ?? [])
            .filter(row => row && row.history)
            .sort((a, b) => {
                const n1 = removeSalutation(a.full_name)?.toLowerCase();
                const n2 = removeSalutation(b.full_name)?.toLowerCase();
                return n1.localeCompare(n2);
            });
    }, [props?.ListDetails]);

    return (
        <LayoutSet1 title={tab_transfer_bed_details?.tab_display_name_1}>
            <Table
                className="list_table"
                stickyHeader
                borderAxis="both"

                sx={{
                    tableLayout: "auto",
                    width: "100%",
                    '& th': {
                        backgroundColor: 'var(--Main-Header-Background)',
                        color: 'white',
                        minHeight: 0,
                        height: '0.4rem',
                        fontSize: '11px',
                        padding: '3px',
                        textAlign: 'center',
                    },
                }} ><thead>
                    <tr>
                        {columns?.lbl_sl_no?.column_visibility && (
                            <ColumnTH1>{columns?.lbl_sl_no?.column_display_name_1}</ColumnTH1>
                        )}
                        {columns?.lbl_patient_detail?.column_visibility && (
                            <ColumnTH1>{columns?.lbl_patient_detail?.column_display_name_1}</ColumnTH1>
                        )}
                        {columns?.lbl_admission_detail?.column_visibility && (
                            <ColumnTH1>{columns?.lbl_admission_detail?.column_display_name_1}</ColumnTH1>
                        )}
                        <ColumnTH1>{"Doctor Details"}</ColumnTH1>

                        {columns?.lbl_bed_details?.column_visibility && (
                            <ColumnTH1>{columns?.lbl_bed_details?.column_display_name_1}</ColumnTH1>
                        )}
                        {columns?.lbl_transfer_bed?.column_visibility && (
                            <ColumnTH1>{columns?.lbl_transfer_bed?.column_display_name_1}</ColumnTH1>
                        )}
                    </tr>

                </thead>
                <tbody>
                    {/* {props?.ListDetails && props.ListDetails.map((row, index) => {
                        if (row !== null && row.history !== null && row.history) {
                            const rowCount = row?.history.length || 0;

                            return (

                                <Row
                                    key={index}
                                    row={row}
                                    initialOpen={false}
                                    index={index}
                                    columns={columns}
                                    handleOnSearchClick={props?.handleOnSearchClick}
                                    rowCount={rowCount}
                                />
                            );
                        }

                        return null;
                    })} */}
                    {sortedList.map((row, index) => {
                        const rowCount = row?.history?.length || 0;

                        return (
                            <Row
                                key={index}
                                row={row}
                                index={index}
                                initialOpen={false}
                                columns={columns}
                                rowCount={rowCount}
                                handleOnSearchClick={props?.handleOnSearchClick}
                            />
                        );
                    })}
                </tbody>
            </Table>

        </LayoutSet1>
    )
}
export default React.memo(Hcs_patients_bed_transfer_details_segment)
Hcs_patients_bed_transfer_details_segment.displayName = 'Hcs_patients_bed_transfer_details_segment'
