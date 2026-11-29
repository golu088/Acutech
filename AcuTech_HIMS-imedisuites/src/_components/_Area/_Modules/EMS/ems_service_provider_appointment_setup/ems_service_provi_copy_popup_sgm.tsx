"use client";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import { Box, Button, DialogActions, DialogContent, DialogTitle, Divider, Grid, IconButton, List, ListItem, Modal, ModalClose, ModalDialog, Sheet, Typography } from "@mui/joy";
import * as React from "react";
import ClearAllIcon from '@mui/icons-material/ClearAll';
import { iconSize_15px } from "@acutech_appearance/iconSize";
import ChangeCircleIcon from '@mui/icons-material/ChangeCircle';
import TaskAltOutlinedIcon from '@mui/icons-material/TaskAltOutlined';
import ErrorOutlineOutlinedIcon from '@mui/icons-material/ErrorOutlineOutlined';
import { IServiceProviderFormTabDetails } from "./Iems_service_provider_appointment_setup_sec";

interface IProps {
    onHandlePopupClose: () => void
    tab_service_copy_popup?: IServiceProviderFormTabDetails | undefined;
}
const Ems_service_provi_copy_popup_sgm = (
    {
        ref,
        ...props
    }: IProps & {
        ref?: React.RefObject<unknown>;
    }
) => {
    const { onHandlePopupClose, tab_service_copy_popup } = props;
    const columns = props?.tab_service_copy_popup?.columns;
    const [status, setStatus] = React.useState({
        declinedPayment: true,
        deliveryError: true,
        wrongAddress: false,
    });
    const handleOnClick = () => { }
    const handleOnClear = () => { onHandlePopupClose() }
    return (
        <React.Fragment>
            <Modal aria-labelledby="modal-title"
                aria-describedby="modal-desc"
                open
                onClose={onHandlePopupClose}
                sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                <ModalDialog size='lg' sx={{ overflow: "auto" }}>

                    <ModalClose variant="plain" sx={{ m: 1, margin: 0, padding: 0 }} />
                    <DialogTitle> {tab_service_copy_popup?.tab_display_name_1}</DialogTitle>
                    <Divider></Divider>
                    <form
                        onSubmit={(event: React.FormEvent<HTMLFormElement>) => {
                            event.preventDefault();
                            onHandlePopupClose();
                        }}
                    >
                        {columns?.lbl_desc?.column_visibility && (
                            <Typography id="modal-desc" textColor="text.tertiary">
                                {columns?.lbl_desc?.column_display_name_1}
                            </Typography>
                        )}
                        <Box margin={2}>
                            {columns?.lbl_source?.column_visibility && (
                                <Grid sm={6} >
                                    <Typography sx={{
                                        textTransform: 'uppercase',
                                        fontSize: 'xs',
                                        letterSpacing: 'lg',
                                        fontWeight: 'lg',
                                        color: 'text.secondary',
                                        mb: 2,
                                    }} startDecorator={<FormLabelAT sx={{ fontSize: "bold" }} >  {columns?.lbl_source?.column_display_name_1}</FormLabelAT>}
                                        endDecorator={<Typography > Tuesday</Typography>} ></Typography>
                                </Grid>
                            )}
                        </Box>
                        <DialogContent >

                            <Sheet variant="outlined" sx={{ p: 2, borderRadius: 'sm', width: 300 }}>
                                {columns?.lbl_designation?.column_visibility && (
                                    <Typography
                                        id="filter-status"
                                        sx={{
                                            textTransform: 'uppercase',
                                            fontSize: 'xs',
                                            letterSpacing: 'lg',
                                            fontWeight: 'lg',
                                            color: 'text.secondary',
                                            mb: 2,
                                        }}
                                    >
                                        {columns?.lbl_designation?.column_display_name_1}
                                    </Typography>
                                )}
                                <div role="group" aria-labelledby="filter-status">
                                    <List>
                                        <ListItem variant="soft" color="danger">
                                            <Typography >
                                                Sunday
                                            </Typography>
                                            <IconButton sx={{ marginLeft: 19, alignItems: "center" }} aria-label="close popup" onClick={handleOnClick} >
                                                <ErrorOutlineOutlinedIcon sx={{ marginLeft: 1, fontSize: '15px' }} />
                                            </IconButton>
                                        </ListItem>
                                        <ListItem variant="soft" color="warning">
                                            <Typography >
                                                Monday
                                            </Typography>
                                            <IconButton sx={{ marginLeft: 18.5, alignItems: "center" }} aria-label="close popup" onClick={handleOnClick} >
                                                <TaskAltOutlinedIcon sx={{ marginLeft: 1, fontSize: '15px' }} />
                                            </IconButton>
                                        </ListItem>
                                        <ListItem variant="soft" color="warning" >
                                            <Typography >
                                                Wednesday
                                            </Typography>
                                            <IconButton sx={{ marginLeft: 15, alignItems: "center" }} aria-label="close popup" onClick={handleOnClick} >
                                                <TaskAltOutlinedIcon sx={{ marginLeft: 1, fontSize: '15px' }} />
                                            </IconButton>
                                        </ListItem>
                                        <ListItem variant="soft" >
                                            <Typography >
                                                Thursday
                                            </Typography>
                                            <IconButton sx={{ marginLeft: 17, alignItems: "center" }} aria-label="close popup" onClick={handleOnClick} >
                                                <TaskAltOutlinedIcon sx={{ marginLeft: 1, fontSize: '15px' }} />
                                            </IconButton>
                                        </ListItem>
                                        <ListItem variant="soft" >
                                            <Typography >
                                                Friday
                                            </Typography>
                                            <IconButton sx={{ marginLeft: 20, alignItems: "center" }} aria-label="close popup" onClick={handleOnClick} >
                                                <TaskAltOutlinedIcon sx={{ marginLeft: 1, fontSize: '15px' }} />
                                            </IconButton>
                                        </ListItem>
                                        <ListItem variant="soft" >
                                            <Typography>
                                                Saturday
                                            </Typography>
                                            <IconButton sx={{ marginLeft: 17.5, alignItems: "center" }} aria-label="close popup" onClick={handleOnClick} >
                                                <TaskAltOutlinedIcon sx={{ marginLeft: 1, fontSize: '15px' }} />
                                            </IconButton>
                                        </ListItem>
                                        <ListItem variant="soft" >
                                            <Typography >
                                                Sunday
                                            </Typography>
                                            <IconButton sx={{ marginLeft: 18.8, alignItems: "center" }} aria-label="close popup" onClick={handleOnClick} >
                                                <TaskAltOutlinedIcon sx={{ marginLeft: 1, fontSize: '15px' }} />
                                            </IconButton>
                                        </ListItem>
                                    </List>
                                </div>
                            </Sheet>
                        </DialogContent>

                        <DialogActions>

                            <Box sx={{ columnGap: 2, display: "flex", justifyContent: "flex-end" }}>
                                {columns?.btn_clear?.column_visibility && (
                                    <Button type="button" color="danger" variant="solid" size="sm"
                                        onClick={handleOnClear}
                                        startDecorator={<ClearAllIcon sx={{ ...iconSize_15px }} />} >
                                        {columns?.btn_clear?.column_display_name_1}
                                    </Button>
                                )}
                                {columns?.btn_validate?.column_visibility && (
                                    <Button type="button" color="success" variant="solid" size="sm" startDecorator={<ChangeCircleIcon sx={{ ...iconSize_15px }} />} >
                                        {columns?.btn_validate?.column_display_name_1}
                                    </Button>
                                )}
                            </Box>
                        </DialogActions>

                    </form>
                </ModalDialog>
            </Modal>
        </React.Fragment>
    )
}
export default React.memo(Ems_service_provi_copy_popup_sgm)
Ems_service_provi_copy_popup_sgm.displayName = 'Ems_service_provi_copy_popup_sgm'
