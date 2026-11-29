"use client";
import { Button, Grid, Sheet, Stack } from "@mui/joy";
import * as React from "react";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import Ems_serv_provi_online_tab_sgm from "./ems_serv_provi_online_tab_sgm";
import EditIcon from '@mui/icons-material/Edit';
import { IServiceProviderFormTabDetails } from "./Iems_service_provider_appointment_setup_sec";
interface IProps {
    showOnlineTab?: boolean;
    showCounterTab?: boolean;
    onlineMaxCount?: number;
    counterMaxCount?: number;
    tab_service_online?: IServiceProviderFormTabDetails | undefined;
    tab_ser_prov_common?: IServiceProviderFormTabDetails | undefined;
    tab_service_counter?: IServiceProviderFormTabDetails | undefined;
}

const Ems_provi_online_and_counter_tab_sgm = (
    {
        ref,
        ...props
    }: IProps & {
        ref?: React.RefObject<HTMLDivElement>;
    }
) => {
    const { showOnlineTab, showCounterTab, onlineMaxCount, counterMaxCount,
        tab_service_online, tab_ser_prov_common, tab_service_counter } = props;


    const columns = props?.tab_service_online?.columns;
    const columns1 = props?.tab_service_counter?.columns;
    const [onlineTabProperty, setOnlineTabProperties] = React.useState({
        isLoading: false,
        isShowing: false,
        isDisabled: true,
        isOnlineMaxCountValid: true,
    });
    const [counterTabProperty, setCounterTabProperties] = React.useState({
        isLoading: false,
        isShowing: false,
        isDisabled: true,
        isCounterMaxCountValid: true,
    });
    const handleOnOnlineEdit = () => { }
    const handleOnCounterEdit = () => { }




    return (
        <React.Fragment>
            <Sheet>
                <Grid container spacing={1}>
                    {/* Online Tab */}
                    {tab_service_online?.tab_visibility && (
                        <Grid sm={6}>
                            {showOnlineTab === true ? (
                                <LayoutSet1
                                    title={tab_service_online?.tab_display_name_1}
                                    toolbar={
                                        <Stack direction={"row"}>
                                            {columns?.btn_onlineEdit?.column_visibility && (
                                                <Button
                                                    sx={{ p: 0.5, m: 0.5 }}
                                                    variant="soft"
                                                    color="primary"
                                                    startDecorator={<EditIcon />}
                                                    onClick={handleOnOnlineEdit}
                                                >{columns?.btn_onlineEdit?.column_display_name_1}</Button>
                                            )}
                                        </Stack>

                                    }>

                                    <Grid container spacing={1}>
                                        {tab_ser_prov_common?.tab_visibility && (
                                            <Grid sm={4}>
                                                <Ems_serv_provi_online_tab_sgm
                                                    p_mode="Edit"
                                                    visit_name="Regular"
                                                    limit={10}
                                                    index={0}
                                                    isOnlineMaxCountValid={onlineTabProperty.isOnlineMaxCountValid}
                                                    tab_ser_prov_common={tab_ser_prov_common}
                                                ></Ems_serv_provi_online_tab_sgm>
                                            </Grid>
                                        )}
                                        <Grid sm={4}>
                                            <Ems_serv_provi_online_tab_sgm
                                                p_mode="Edit"
                                                visit_name="Emergency"
                                                limit={10}
                                                index={1}
                                                isOnlineMaxCountValid={onlineTabProperty.isOnlineMaxCountValid}
                                                tab_ser_prov_common={tab_ser_prov_common}
                                            ></Ems_serv_provi_online_tab_sgm>
                                        </Grid>
                                        <Grid sm={4}>
                                            <Ems_serv_provi_online_tab_sgm
                                                tab_ser_prov_common={tab_ser_prov_common}
                                                p_mode="Add"></Ems_serv_provi_online_tab_sgm>
                                        </Grid>
                                    </Grid>
                                </LayoutSet1>
                            ) : (
                                <React.Fragment></React.Fragment>
                            )}
                        </Grid>
                    )}
                    {/* Counter Tab */}
                    {tab_service_counter?.tab_visibility && (
                        <Grid sm={6}>
                            {showCounterTab === true ? (
                                <LayoutSet1
                                    sx={{ overflow: "auto" }}
                                    title={tab_service_counter?.tab_display_name_1}
                                    toolbar={
                                        <Stack direction={"row"}>
                                            {columns1?.btn_counterEdit?.column_visibility && (
                                                <Button
                                                    sx={{ p: 0.5, m: 0.5 }}
                                                    variant="soft"
                                                    color="primary"
                                                    startDecorator={<EditIcon />}
                                                    onClick={handleOnCounterEdit}
                                                >{columns1?.btn_counterEdit?.column_display_name_1}</Button>
                                            )}
                                        </Stack>}>
                                    <Grid container spacing={1}>
                                        <Grid sm={4}>
                                            <Ems_serv_provi_online_tab_sgm
                                                p_mode="Edit"
                                                visit_name="Regular"
                                                limit={10}
                                                index={0}
                                                isCounterMaxCountValid={counterTabProperty.isCounterMaxCountValid}
                                                tab_ser_prov_common={tab_ser_prov_common}
                                            ></Ems_serv_provi_online_tab_sgm>
                                        </Grid>
                                        <Grid sm={4}>
                                            <Ems_serv_provi_online_tab_sgm
                                                p_mode="Edit"
                                                visit_name="Emergency"
                                                limit={10}
                                                index={1}
                                                isCounterMaxCountValid={counterTabProperty.isCounterMaxCountValid}
                                                tab_ser_prov_common={tab_ser_prov_common}
                                            ></Ems_serv_provi_online_tab_sgm>
                                        </Grid>
                                        <Grid sm={4}>
                                            <Ems_serv_provi_online_tab_sgm
                                                tab_ser_prov_common={tab_ser_prov_common}
                                                p_mode="Add"></Ems_serv_provi_online_tab_sgm>
                                        </Grid>
                                    </Grid>
                                </LayoutSet1>
                            ) : (
                                <React.Fragment></React.Fragment>
                            )}
                        </Grid>
                    )}
                </Grid>
            </Sheet>
        </React.Fragment >
    )
}
export default React.memo(Ems_provi_online_and_counter_tab_sgm)
Ems_provi_online_and_counter_tab_sgm.displayName = 'Ems_provi_online_and_counter_tab_sgm'