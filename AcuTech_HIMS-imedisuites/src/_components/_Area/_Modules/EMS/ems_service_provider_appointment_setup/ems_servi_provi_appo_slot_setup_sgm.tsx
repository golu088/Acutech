"use client";
import * as React from "react";
import { FormProvider, useForm } from "react-hook-form";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import { Grid, Stack, Button } from '@mui/joy';
import TimePickerRF from "@acutech_lib/TimePickerRF";
import InputRF from "@acutech_lib/InputRF";
import DatePickerRF from "@acutech_lib/DatePickerRF";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import EditIcon from '@mui/icons-material/Edit';
import SwitchRF from "@acutech_lib/SwitchRF";
import SaveIcon from '@mui/icons-material/Save';
import CopyAllIcon from '@mui/icons-material/CopyAll';
import HistoryIcon from '@mui/icons-material/History';
import Ems_service_provi_history_popup_sgm from "./ems_service_provi_history_popup_sgm";
import Ems_service_provi_copy_popup_sgm from "./ems_service_provi_copy_popup_sgm";
import BookmarkAddedIcon from '@mui/icons-material/BookmarkAdded';
import { IServiceProviderFormTabDetails } from "./Iems_service_provider_appointment_setup_sec";
export interface IProps {
    tab_service_provider_template: IServiceProviderFormTabDetails | undefined;
    tab_service_provider_slotsetup: IServiceProviderFormTabDetails | undefined;
    tab_service_history_popup: IServiceProviderFormTabDetails | undefined;
    tab_service_copy_popup: IServiceProviderFormTabDetails | undefined;
}
const Ems_servi_provi_appo_slot_setup_sgm = (
    {
        ref,
        ...props
    }: IProps & {
        ref?: React.RefObject<unknown>;
    }
) => {
    const tab_service_provider_template = props?.tab_service_provider_template;
    const tab_service_provider_slotsetup = props?.tab_service_provider_slotsetup;
    const tab_service_history_popup = props?.tab_service_history_popup;
    const tab_service_copy_popup = props?.tab_service_copy_popup;
    const columns = props?.tab_service_provider_slotsetup?.columns;
    const [segmentProperties, setSegmentProperties] = React.useState({
        isHistoryModelShow: false,
        isCopyModelShow: false
    })
    const formMethods = useForm({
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
    const onHandlePopupClose = React.useCallback(() => {
        setSegmentProperties({ ...segmentProperties, isHistoryModelShow: false, isCopyModelShow: false });
    }, [segmentProperties.isHistoryModelShow, segmentProperties.isCopyModelShow])
    const handleOnSave = () => { }
    const handleOnHistory = () => {
        setSegmentProperties({ ...segmentProperties, isHistoryModelShow: true });
    }
    const handleOnCopy = () => {
        setSegmentProperties({ ...segmentProperties, isCopyModelShow: true });
    }
    const handleOnEdit = () => { }
    const dateTo = watch("dt_effective_to")
    const dateFrom = watch("dt_effective_from");
    const timestart = watch("dt_slot_start_time");
    const timeend = watch("dt_slot_end_time")
    return (

        <LayoutSet1
            title={tab_service_provider_slotsetup?.tab_display_name_1}
            widgetIcon={<BookmarkAddedIcon sx={{ color: '#007475' }}></BookmarkAddedIcon>}
            toolbar={
                <Stack direction={"row"} columnGap={0.3} sx={{ overflow: "auto" }}
                >
                    {columns?.btn_history?.column_visibility && (
                        <Button
                            sx={{ p: 0.5, m: 0.5 }}
                            size="sm"
                            variant="soft"
                            color="primary"
                            startDecorator={<HistoryIcon />}
                            onClick={handleOnHistory}
                        >{columns?.btn_history?.column_display_name_1}</Button>
                    )}
                    {columns?.btn_copy?.column_visibility && (
                        <Button
                            sx={{ p: 0.5, m: 0.5 }}
                            size="sm"
                            variant="soft"
                            color="primary"
                            startDecorator={<CopyAllIcon />}
                            onClick={handleOnCopy}
                        >{columns?.btn_copy?.column_display_name_1}</Button>
                    )}

                    {columns?.btn_edit?.column_visibility && (
                        <Button
                            sx={{ p: 0.5, m: 0.5 }}
                            size="sm"
                            variant="soft"
                            color="primary"
                            startDecorator={<EditIcon />}
                            onClick={handleOnEdit}
                        >{columns?.btn_edit?.column_display_name_1}</Button>
                    )}
                    {columns?.btn_save?.column_visibility && (
                        <Button
                            sx={{ p: 0.5, m: 0.5 }}
                            size="sm"
                            variant="soft"
                            color="primary"
                            startDecorator={<SaveIcon />}
                            onClick={handleOnSave}
                        >{columns?.btn_save?.column_display_name_1}</Button>
                    )}
                </Stack>
            }>

            <FormProvider {...formMethods}>
                <Grid container sx={containerSpacing2CSS}>
                    {columns?.dt_slot_start_time?.column_visibility && (
                        <Grid sm={12} md={3} xs={12}>
                            <FormLabelAT>{columns?.dt_slot_start_time?.column_display_name_1}</FormLabelAT>
                            <TimePickerRF
                                name="dt_slot_start_time"
                                formControlSx={{
                                    '& .MuiInput-root': {
                                        width: '100%'
                                    }
                                }}
                                maxTime={timeend}
                                closeOnSelect={false}
                            ></TimePickerRF>
                        </Grid>
                    )}
                    {columns?.dt_slot_end_time?.column_visibility && (
                        <Grid sm={12} md={3} xs={12}>
                            <FormLabelAT>{columns?.dt_slot_end_time?.column_display_name_1}</FormLabelAT>
                            <TimePickerRF
                                name="dt_slot_end_time"
                                formControlSx={{
                                    '& .MuiInput-root': {
                                        width: '100%'
                                    }
                                }}
                                minTime={timestart}
                                closeOnSelect={false}
                            ></TimePickerRF>
                        </Grid>
                    )}
                    {columns?.dt_effective_from?.column_visibility && (
                        <Grid sm={12} md={3} xs={12}>
                            <DatePickerRF
                                label={columns?.dt_effective_from?.column_display_name_1}
                                name="dt_effective_from"
                                formControlSx={{
                                    '& .MuiInput-root': {
                                        width: '100%'
                                    }
                                }}
                                maxDate={dateTo}
                            ></DatePickerRF>
                        </Grid>
                    )}
                    {columns?.dt_effective_to?.column_visibility && (
                        <Grid sm={12} md={3} xs={12}>
                            <DatePickerRF
                                label={columns?.dt_effective_to?.column_display_name_1}
                                name="dt_effective_to"
                                formControlSx={{
                                    '& .MuiInput-root': {
                                        width: '100%'
                                    }
                                }}
                                minDate={dateFrom}
                            ></DatePickerRF>
                        </Grid>
                    )}
                    {columns?.txt_slot_name?.column_visibility && (
                        <Grid sm={12} md={4} xs={12}>
                            <InputRF
                                label={columns?.txt_slot_name?.column_display_name_1}
                                name="txt_slot_name"
                                autoComplete="off"
                            ></InputRF>
                        </Grid>
                    )}
                    {columns?.txt_online_max?.column_visibility && (
                        <Grid sm={12} md={4} xs={12}>
                            <InputRF
                                label={columns?.txt_online_max?.column_display_name_1}
                                name="txt_online_max"
                                autoComplete="off"
                                type="number"
                            ></InputRF>
                        </Grid>
                    )}
                    {columns?.txt_counter_max?.column_visibility && (
                        <Grid sm={12} md={4} xs={12}>
                            <InputRF
                                label={columns?.txt_counter_max?.column_display_name_1}
                                name="txt_counter_max"
                                autoComplete="off"
                                type="number"
                            ></InputRF>
                        </Grid>
                    )}
                    {columns?.lbl_weekdays?.column_visibility && (
                        <Grid container xs={12} sm={12} md={12}>
                            <FormLabelAT>{columns?.lbl_weekdays?.column_display_name_1}</FormLabelAT>
                            <Grid xs={6} sm={3} md={1.5}>
                                <SwitchRF size='sm' name="swt_monday"
                                    startDecorator="" endDecorator="Monday" style={{ marginRight: '4px' }}></SwitchRF>
                            </Grid>
                            <Grid xs={6} sm={3} md={1.5}>
                                <SwitchRF size='sm' name="swt_tuesday"
                                    startDecorator="" endDecorator="Tuesday" style={{ marginRight: '4px' }}></SwitchRF>
                            </Grid>
                            <Grid xs={6} sm={3} md={1.5}>
                                <SwitchRF size='sm' name="swt_wednesday"
                                    startDecorator="" endDecorator="Wednesday" style={{ marginRight: '4px' }}></SwitchRF>
                            </Grid>
                            <Grid xs={6} sm={3} md={1.5}>
                                <SwitchRF size='sm' name="swt_thursday"
                                    startDecorator="" endDecorator="Thursday" style={{ marginRight: '4px' }}></SwitchRF>
                            </Grid>
                            <Grid xs={6} sm={3} md={1.5}>
                                <SwitchRF size='sm' name="swt_friday"
                                    startDecorator="" endDecorator="Friday" style={{ marginRight: '4px' }}></SwitchRF>
                            </Grid>
                            <Grid xs={6} sm={3} md={1.5}>
                                <SwitchRF size='sm' name="swt_saturday"
                                    startDecorator="" endDecorator="Saturday" style={{ marginRight: '4px' }}></SwitchRF>
                            </Grid>
                            <Grid xs={6} sm={3} md={1.5}>
                                <SwitchRF size='sm' name="swt_sunday"
                                    startDecorator="" endDecorator="Sunday" style={{ marginRight: '4px' }}></SwitchRF>
                            </Grid>
                        </Grid>
                    )}
                </Grid>
                {tab_service_history_popup?.tab_visibility && (
                    <Grid xs={12}>
                        {(segmentProperties?.isHistoryModelShow) && (
                            <Ems_service_provi_history_popup_sgm
                                tab_service_provider_template={tab_service_provider_template}
                                tab_service_history_popup={tab_service_history_popup}
                                onHandlePopupClose={onHandlePopupClose}></Ems_service_provi_history_popup_sgm>
                        )}
                    </Grid>
                )}
                {tab_service_copy_popup?.tab_visibility && (
                    <Grid xs={12}>
                        {(segmentProperties?.isCopyModelShow) && (
                            <Ems_service_provi_copy_popup_sgm
                                tab_service_copy_popup={tab_service_copy_popup}
                                onHandlePopupClose={onHandlePopupClose}></Ems_service_provi_copy_popup_sgm>
                        )}
                    </Grid>
                )}
            </FormProvider>

        </LayoutSet1>

    )
}
export default React.memo(Ems_servi_provi_appo_slot_setup_sgm)
Ems_servi_provi_appo_slot_setup_sgm.displayName = 'Ems_servi_provi_appo_slot_setup_sgm'
