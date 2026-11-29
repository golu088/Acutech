import * as React from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import LayoutSet1 from '../../../../_Layouts/LayoutSet1';
import { Card, CardContent, Grid, Stack, Typography } from '@mui/joy';
import VaccinesIcon from '@mui/icons-material/Vaccines';
import { ISampleCollectionTabDetails } from './IDms_sample_collection_sec';
import PendingActionsIcon from '@mui/icons-material/PendingActions';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';
import ListAltIcon from '@mui/icons-material/ListAlt';
import FeedIcon from '@mui/icons-material/Feed';

interface IProps {
    tab_pathology_sample_collection_dashboard?: ISampleCollectionTabDetails | undefined
    countdata?: any;
}
export interface ISampleCollectionDefault {
    dt_to_date?: Date | null;
    dt_from_date?: Date | null;
}
const initValues: ISampleCollectionDefault = {
    dt_to_date: new Date(),
    dt_from_date: new Date(),
}
const Dms_patient_sample_collection_dashboard_sgm = (props: IProps) => {
    const tab_pathology_sample_collection_dashboard = props?.tab_pathology_sample_collection_dashboard;
    const columns = tab_pathology_sample_collection_dashboard?.columns;
    const vData = props?.countdata;
    const formMethods = useForm<ISampleCollectionDefault>({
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
    return (
        <FormProvider {...formMethods}>
            <LayoutSet1
                widgetIcon={<VaccinesIcon sx={{ color: '#007475' }}></VaccinesIcon>}
                title={tab_pathology_sample_collection_dashboard?.tab_display_name_1}
            // toolbar={
            //     <Grid container sx={{ display: "flex", justifyContent: "flex-end" }} spacing={1}>
            //         <FormLabelAT>{columns?.dt_from_date?.column_display_name_1}</FormLabelAT>
            //         {columns?.dt_from_date?.column_visibility && (

            //             <Grid sm={4} xs={4}>
            //                 <DatePickerRF name="dt_from_date" label={null}></DatePickerRF>
            //             </Grid>
            //         )}
            //         <FormLabelAT>{columns?.dt_to_date?.column_display_name_1}</FormLabelAT>
            //         {columns?.dt_to_date?.column_visibility && (
            //             <Grid sm={4} xs={4}>
            //                 <DatePickerRF name="dt_to_date" label={null}></DatePickerRF>
            //             </Grid>
            //         )}
            //     </Grid>
            // } 
            >


                <Grid container spacing={1.2}>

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

                    {/* All */}
                    <Grid sm={3} xs={6} md={2.4}>
                        <Card
                            variant="solid"
                            sx={{
                                bgcolor: '#C2185B',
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
                                        Requisition
                                    </Typography>
                                    <Stack direction="row" alignItems="center" spacing={1}>
                                        <Typography sx={{ color: "white", fontSize: "16px", whiteSpace: "nowrap" }}>
                                            {vData?.Requisition ?? 0}
                                        </Typography>
                                        <ListAltIcon sx={{ color: "rgba(255, 255, 255, 0.4)" }} fontSize="medium" />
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
export default React.memo(Dms_patient_sample_collection_dashboard_sgm);

Dms_patient_sample_collection_dashboard_sgm.displayName = 'Dms_patient_sample_collection_dashboard_sgm';
