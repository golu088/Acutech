"use client";
import { Box, Button, DialogTitle, Divider, Grid, IconButton, Modal, ModalClose, ModalDialog, Sheet, Table, Typography } from "@mui/joy";
import * as React from "react";
import Ems_provi_or_loc_template_sgm_one from "./ems_provi_or_loc_template_sgm_one";
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import TaskAltOutlinedIcon from '@mui/icons-material/TaskAltOutlined';
import { IServiceProviderFormTabDetails } from "./Iems_service_provider_appointment_setup_sec";


interface IProps {
    onHandlePopupClose: () => void
    tab_service_provider_template?: IServiceProviderFormTabDetails | undefined;
    tab_service_history_popup?: IServiceProviderFormTabDetails | undefined;
}
interface IHistoryRow {
    visitType: string;
    limit: number;
    advance: string;
    fees: string;
    description: string;
}
interface IRowData {
    fromdatetodate: string;
    starttimeendtme: string;
    maxCounter: number;
    maxOnline: number;
    slotName: string;
    Action: string;
    history: IHistoryRow[];
}

const jsonData: IRowData[] = [
    {
        "fromdatetodate": "12-jul-24 to 15-jul-24",
        "starttimeendtme": "4pm-6pm",
        "maxCounter": 15,
        "maxOnline": 5,
        "slotName": "Morning",
        "Action": "",
        "history": [
            {
                "visitType": "REG",
                "limit": 20,
                "advance": "30 days",
                "fees": "500rs",
                "description": ""
            }
        ]
    },
    {
        "fromdatetodate": "16-jul-24 to 20-jul-24",
        "starttimeendtme": "4pm-6pm",
        "maxCounter": 20,
        "maxOnline": 10,
        "slotName": "Evening",
        "Action": "",
        "history": [
            {
                "visitType": "REG",
                "limit": 25,
                "advance": "40 days",
                "fees": "600rs",
                "description": ""
            }
        ]
    }
];

function Row(props: { row: IRowData; initialOpen?: boolean; onHandlePopupClose: () => void; tab_service_history_popup?: IServiceProviderFormTabDetails | undefined; }) {
    const { row, onHandlePopupClose, tab_service_history_popup } = props;
    const columns = props?.tab_service_history_popup?.columns;
    const [open, setOpen] = React.useState(props.initialOpen || false);

    const handleOnClick = () => {
        onHandlePopupClose()
    }
    return (
        <React.Fragment>
            <tr>
                <td>
                    <IconButton
                        aria-label="expand row"
                        variant="plain"
                        color="neutral"
                        size="sm"
                        onClick={() => setOpen(!open)}
                    >
                        {open ? <KeyboardArrowUpIcon /> : <KeyboardArrowDownIcon />}
                    </IconButton>
                </td>
                <td scope="row">{row.fromdatetodate}</td>
                <td>{row.starttimeendtme}</td>
                <td>{row.maxCounter}</td>
                <td>{row.maxOnline}</td>
                <td> {row.slotName}</td>
                <td>{row.Action}
                    {<Button
                        sx={{ padding: '5px 10px' }}
                        size='sm'
                        startDecorator={<TaskAltOutlinedIcon style={{ fontSize: 15 }} />}
                        onClick={handleOnClick}>
                        Select
                    </Button>}
                </td>

            </tr>
            <tr>
                <td style={{ height: 0, padding: 0 }} colSpan={7}>
                    {open && (
                        <Sheet
                            variant="soft"
                            sx={{ p: 1, pl: 6, boxShadow: 'inset 0 3px 6px 0 rgba(0 0 0 / 0.08)', overflow: "auto" }}
                        >
                            <Table
                                borderAxis="bothBetween"
                                size="sm"
                                sx={{
                                    '& > thead > tr > th:nth-child(n + 3), & > tbody > tr > td:nth-child(n + 3)':
                                        { textAlign: 'right' },
                                    '& > tbody > tr:nth-child(odd) > td, & > tbody > tr:nth-child(odd) > th[scope="row"]':
                                    {
                                        borderBottom: 0,
                                    },
                                }} >
                                <thead>
                                    <tr>
                                        <th>{columns?.lbl_visit_type?.column_display_name_1}</th>
                                        <th>{columns?.lbl_limit?.column_display_name_1}</th>
                                        <th>{columns?.lbl_advance?.column_display_name_1}</th>
                                        <th>{columns?.lbl_fees?.column_display_name_1}</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {row.history.map((historyRow, index) => (
                                        <tr key={index}>
                                            <th scope="row">{historyRow.visitType}</th>
                                            <td>{historyRow.limit}</td>
                                            <td>{historyRow.advance}</td>
                                            <td>{historyRow.fees}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </Table>
                        </Sheet>
                    )}
                </td>
            </tr>
        </React.Fragment>
    );
}

const Ems_service_provi_history_popup_sgm = (
    {
        ref,
        ...props
    }: IProps & {
        ref?: React.RefObject<unknown>;
    }
) => {
    const { onHandlePopupClose, tab_service_provider_template, tab_service_history_popup } = props;
    const columns = props?.tab_service_history_popup?.columns;
    return (
        <React.Fragment>
            <Modal aria-labelledby="modal-title"
                aria-describedby="modal-desc"
                open
                onClose={onHandlePopupClose}
                sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                <ModalDialog sx={{ padding: '16px', margin: '0', paddingTop: '16px', marginTop: '0px', width: '90%', height: "auto", overflow: "auto" }}>

                    <ModalClose variant="plain" sx={{ m: 1, margin: 0, padding: 0 }} />
                    <DialogTitle> {tab_service_history_popup?.tab_display_name_1}</DialogTitle>
                    <Divider></Divider>
                    <form
                        onSubmit={(event: React.FormEvent<HTMLFormElement>) => {
                            event.preventDefault();
                            onHandlePopupClose();
                        }}
                    >
                        {columns?.lbl_template?.column_visibility && (
                            <Ems_provi_or_loc_template_sgm_one
                                tab_service_provider_template={tab_service_provider_template}
                            ></Ems_provi_or_loc_template_sgm_one>
                        )}
                        <Box margin={2}>
                            {columns?.lbl_week?.column_visibility && (
                                <Grid sm={6} >
                                    <Typography sx={{
                                        textTransform: 'uppercase',
                                        fontSize: 'xs',
                                        letterSpacing: 'lg',
                                        fontWeight: 'lg',
                                        color: 'text.secondary',
                                        mb: 2,
                                    }} startDecorator={<FormLabelAT sx={{ fontSize: "bold" }} >{columns?.lbl_week?.column_display_name_1}</FormLabelAT>}
                                        endDecorator={<Typography > Sunday</Typography>} ></Typography>
                                </Grid>
                            )}
                        </Box>
                        <Sheet sx={{ overflow: "auto" }}>
                            <Table
                                aria-label="collapsible table"
                                sx={{

                                    '& > thead > tr > th:nth-child(n + 3), & > tbody > tr > td:nth-child(n + 3)':
                                        { textAlign: 'right' },
                                    '& > tbody > tr:nth-child(odd) > td, & > tbody > tr:nth-child(odd) > th[scope="row"]':
                                    {
                                        borderBottom: 0,
                                    },
                                }}
                            >
                                <thead>
                                    <tr>
                                        <th style={{ width: 30 }} aria-label="empty" />
                                        <th style={{ width: "150px" }}>{columns?.lbl_formdate_todate?.column_display_name_1}</th>
                                        <th style={{ width: "150px" }}>{columns?.lbl_start_and_end_time?.column_display_name_1}</th>
                                        <th style={{ width: "150px" }}>{columns?.lbl_max_counter?.column_display_name_1}</th>
                                        <th style={{ width: "150px" }}>{columns?.lbl_max_online?.column_display_name_1} </th>
                                        <th style={{ width: "150px" }}>{columns?.lbl_slot_name?.column_display_name_1}</th>
                                        <th style={{ width: "150px" }}>{columns?.lbl_action?.column_display_name_1}</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {jsonData.map((row, index) => (
                                        <Row key={index} row={row} initialOpen={index === 0} onHandlePopupClose={onHandlePopupClose} tab_service_history_popup={tab_service_history_popup} />
                                    ))}
                                </tbody>
                            </Table>
                        </Sheet>
                    </form>
                </ModalDialog>
            </Modal>
        </React.Fragment>
    )
}
export default React.memo(Ems_service_provi_history_popup_sgm)
Ems_service_provi_history_popup_sgm.displayName = 'Ems_service_provi_history_popup_sgm'
