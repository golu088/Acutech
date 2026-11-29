import * as React from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import LayoutSet1 from '../../../../_Layouts/LayoutSet1';
import { Card, CardContent, Grid, Stack, Typography } from '@mui/joy';
import ThermostatAutoIcon from '@mui/icons-material/ThermostatAuto';
import DatePickerRF from '@acutech_lib/DatePickerRF';
import { ISampleCollectionTabDetails } from './IDms_sample_collection_sec';
import PendingActionsIcon from '@mui/icons-material/PendingActions';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';
import ListAltIcon from '@mui/icons-material/ListAlt';
import { FormLabelAT } from '@acutech_lib/FormLabelAT';
import FeedIcon from '@mui/icons-material/Feed';

interface IProps {
    tab_equipment_sample_collection_dashboard?: ISampleCollectionTabDetails | undefined
    countdata: any
}
export interface ISampleCollectionDefault {

}
const initValues: ISampleCollectionDefault = {

}
const Dms_equipment_sample_collection_dashboard_sgm = (props: IProps) => {
    const tab_equipment_sample_collection_dashboard = props?.tab_equipment_sample_collection_dashboard
    const columns = tab_equipment_sample_collection_dashboard?.columns
    const formMethods = useForm<ISampleCollectionDefault>({
        defaultValues: initValues,
    });
    const vData = props?.countdata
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
    const dashbordCard = [
        { Pending: "Pending", Collected: "Collected", Rejected: "Rejected", All: "All" },
    ]
    return (
        <FormProvider {...formMethods}>
            <LayoutSet1
                widgetIcon={<ThermostatAutoIcon sx={{ color: '#007475' }}></ThermostatAutoIcon>}
                title={tab_equipment_sample_collection_dashboard?.tab_display_name_1}
            // subtitle='Please Enter Supplier Basic Info'
            // toolbar={

            //     <Grid container sx={{ display: "flex", justifyContent: "flex-end" }} spacing={1}>
            //         <FormLabelAT>{columns?.dt_equipment_from_date?.column_display_name_1}</FormLabelAT>
            //         {columns?.dt_equipment_from_date?.column_visibility && (

            //             <Grid sm={4} xs={4}>
            //                 <DatePickerRF name="dt_equipment_from_date" label={null}></DatePickerRF>
            //             </Grid>
            //         )}
            //         <FormLabelAT>{columns?.dt_equipment_to_date?.column_display_name_1}</FormLabelAT>
            //         {columns?.dt_equipment_to_date?.column_visibility && (
            //             <Grid sm={4} xs={4}>
            //                 <DatePickerRF name="dt_equipment_to_date" label={null}></DatePickerRF>
            //             </Grid>
            //         )}
            //     </Grid>
            // }
            >
                <Grid container spacing={1.2}>
                    {/* All */}
                    <Grid sm={3} xs={6} md={2.4}>
                        <Card
                            variant="solid"
                            sx={{
                                bgcolor: '#9e9e9e',
                                flex: "1 0 300px",
                                maxHeight: "40px",
                                minHeight: "40px",
                                p: 0,
                                position: 'relative',
                                display: 'flex',
                                alignItems: 'center',
                                '&:hover': {
                                    boxShadow: "lg",
                                    borderColor: "primary.outlinedHoverBorder",
                                    transform: "scale(1.05)",
                                },
                            }}
                        >
                            <CardContent sx={{ p: 0, width: '100%' }}>
                                <Stack
                                    direction="row"
                                    alignItems="center"
                                    justifyContent="space-between"
                                    sx={{ px: 2, width: "100%", height: "40px" }}
                                >
                                    <Typography sx={{ color: "white", fontSize: "16px", whiteSpace: "nowrap" }}>
                                        All
                                    </Typography>
                                    <Stack direction="row" alignItems="center" spacing={1}>
                                        <Typography sx={{ color: "white", fontSize: "16px", whiteSpace: "nowrap" }}>
                                            {vData?.All ?? 0}
                                        </Typography>
                                        <ListAltIcon sx={{ color: "rgba(255, 255, 255, 0.4)" }} fontSize="medium" />
                                    </Stack>
                                </Stack>
                            </CardContent>
                        </Card>
                    </Grid>

                    {/* Billed */}
                    <Grid sm={3} xs={6} md={2.4}>
                        <Card
                            variant="solid"
                            color="primary"
                            sx={{
                                flex: "1 0 300px",
                                maxHeight: "40px",
                                minHeight: "40px",
                                p: 0,
                                position: 'relative',
                                display: 'flex',
                                alignItems: 'center',
                                '&:hover': {
                                    boxShadow: "lg",
                                    borderColor: "primary.outlinedHoverBorder",
                                    transform: "scale(1.05)",
                                },
                            }}
                        >
                            <CardContent sx={{ p: 0, width: '100%' }}>
                                <Stack
                                    direction="row"
                                    alignItems="center"
                                    justifyContent="space-between"
                                    sx={{ px: 2, width: "100%", height: "40px" }}
                                >
                                    <Typography sx={{ color: "white", fontSize: "16px", whiteSpace: "nowrap" }}>
                                        Billed
                                    </Typography>
                                    <Stack direction="row" alignItems="center" spacing={1}>
                                        <Typography sx={{ color: "white", fontSize: "16px", whiteSpace: "nowrap" }}>
                                            {vData?.Billed ?? 0}
                                        </Typography>
                                        <FeedIcon sx={{ color: "rgba(255, 255, 255, 0.4)" }} fontSize="medium" />
                                    </Stack>
                                </Stack>
                            </CardContent>
                        </Card>
                    </Grid>

                    {/* Collected */}
                    <Grid sm={3} xs={6} md={2.4}>
                        <Card
                            variant="solid"
                            color="success"
                            sx={{
                                flex: "1 0 300px",
                                maxHeight: "40px",
                                minHeight: "40px",
                                p: 0,
                                position: 'relative',
                                display: 'flex',
                                alignItems: 'center',
                                '&:hover': {
                                    boxShadow: "lg",
                                    borderColor: "primary.outlinedHoverBorder",
                                    transform: "scale(1.05)",
                                },
                            }}
                        >
                            <CardContent sx={{ p: 0, width: '100%' }}>
                                <Stack
                                    direction="row"
                                    alignItems="center"
                                    justifyContent="space-between"
                                    sx={{ px: 2, width: "100%", height: "40px" }}
                                >
                                    <Typography sx={{ color: "white", fontSize: "16px", whiteSpace: "nowrap" }}>
                                        Collected
                                    </Typography>
                                    <Stack direction="row" alignItems="center" spacing={1}>
                                        <Typography sx={{ color: "white", fontSize: "16px", whiteSpace: "nowrap" }}>
                                            {vData?.Collected ?? 0}
                                        </Typography>
                                        <CheckCircleIcon sx={{ color: "rgba(255, 255, 255, 0.4)" }} fontSize="medium" />
                                    </Stack>
                                </Stack>
                            </CardContent>
                        </Card>
                    </Grid>

                    {/* Rejected */}
                    <Grid sm={3} xs={6} md={2.4}>
                        <Card
                            variant="solid"
                            color="danger"
                            sx={{
                                flex: "1 0 300px",
                                maxHeight: "40px",
                                minHeight: "40px",
                                p: 0,
                                position: 'relative',
                                display: 'flex',
                                alignItems: 'center',
                                '&:hover': {
                                    boxShadow: "lg",
                                    borderColor: "primary.outlinedHoverBorder",
                                    transform: "scale(1.05)",
                                },
                            }}
                        >
                            <CardContent sx={{ p: 0, width: '100%' }}>
                                <Stack
                                    direction="row"
                                    alignItems="center"
                                    justifyContent="space-between"
                                    sx={{ px: 2, width: "100%", height: "40px" }}
                                >
                                    <Typography sx={{ color: "white", fontSize: "16px", whiteSpace: "nowrap" }}>
                                        Rejected
                                    </Typography>
                                    <Stack direction="row" alignItems="center" spacing={1}>
                                        <Typography sx={{ color: "white", fontSize: "16px", whiteSpace: "nowrap" }}>
                                            {vData?.Rejected ?? 0}
                                        </Typography>
                                        <CancelIcon sx={{ color: "rgba(255, 255, 255, 0.4)" }} fontSize="medium" />
                                    </Stack>
                                </Stack>
                            </CardContent>
                        </Card>
                    </Grid>

                    {/* Pending */}
                    <Grid sm={3} xs={6} md={2.4}>
                        <Card
                            variant="solid"
                            sx={{
                                bgcolor: '#FFB74D',
                                flex: "1 0 300px",
                                maxHeight: "40px",
                                minHeight: "40px",
                                p: 0,
                                position: 'relative',
                                display: 'flex',
                                alignItems: 'center',
                                '&:hover': {
                                    boxShadow: "lg",
                                    borderColor: "primary.outlinedHoverBorder",
                                    transform: "scale(1.05)",
                                },
                            }}
                        >
                            <CardContent sx={{ p: 0, width: '100%' }}>
                                <Stack
                                    direction="row"
                                    alignItems="center"
                                    justifyContent="space-between"
                                    sx={{ px: 2, width: "100%", height: "40px" }}
                                >
                                    <Typography sx={{ color: "white", fontSize: "16px", whiteSpace: "nowrap" }}>
                                        Pending
                                    </Typography>
                                    <Stack direction="row" alignItems="center" spacing={1}>
                                        <Typography sx={{ color: "white", fontSize: "16px", whiteSpace: "nowrap" }}>
                                            {vData?.Pending ?? 0}
                                        </Typography>
                                        <PendingActionsIcon sx={{ color: "rgba(255, 255, 255, 0.4)" }} fontSize="medium" />
                                    </Stack>
                                </Stack>
                            </CardContent>
                        </Card>
                    </Grid>
                </Grid>


            </LayoutSet1 >
        </FormProvider >
    )
}
export default React.memo(Dms_equipment_sample_collection_dashboard_sgm);

Dms_equipment_sample_collection_dashboard_sgm.displayName = 'Dms_equipment_sample_collection_dashboard_sgm';
