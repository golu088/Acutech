"use client";
import * as React from "react";
import { SxProps } from '@mui/joy/styles/types';
import { skeleton1CSS } from "@acutech_appearance/customStyle";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import { Avatar, Box, FormLabel, Grid, Skeleton, Stack, Typography } from "@mui/joy";
import AddLocationIcon from '@mui/icons-material/AddLocation';
import { IServiceProviderFormTabDetails } from "./Iems_service_provider_appointment_setup_sec";

const gridBorder: SxProps = {
    borderLeftColor: { xs: 'transparent', md: '#20a6bb' },
    borderRightColor: 'transparent',
    borderTopColor: { xs: '#20a6bb', md: 'transparent' },
    borderBottomColor: 'transparent',
    borderWidth: '0.5px',
    borderStyle: 'solid',
    padding: '0px',
    paddingLeft: '8px',
    paddingRight: '8px',
    paddingTop: { xs: '8px', md: '0px' }
};
export interface IProps {
    tab_service_provider_template: IServiceProviderFormTabDetails | undefined;
}

const Ems_provi_or_loc_template_sgm_one = (
    {
        ref,
        ...props
    }: IProps & {
        ref?: React.RefObject<unknown>;
    }
) => {
    const tab_service_provider_template = props?.tab_service_provider_template;
    const columns = props?.tab_service_provider_template?.columns;
    const [isLoading, setLoading] = React.useState(false);
    const skeletonCSS: SxProps = {
        ...skeleton1CSS,
        minHeight: '75px',
        maxHeight: '115px'
    };
    const gridItemCSS: SxProps = {
        display: 'flex',
        justifyContent: 'center',
        maxHeight: '25px'
    };

    return (
        <LayoutSet1 title={tab_service_provider_template?.tab_display_name_1}
            widgetIcon={<AddLocationIcon sx={{ color: '#007475' }}></AddLocationIcon>}>
            <Box display={'flex'} justifyContent={'center'}>
                <Typography
                    sx={{
                        fontWeight: 'bold',
                        fontSize: '15px'
                    }}
                ></Typography>
            </Box>
            <Grid container spacing={0.3} alignItems={'center'}
                flexDirection={{ xs: 'column-reverse', md: 'row', lg: 'row' }}>

                <Grid xs={12} md={12} container>
                    {columns?.lbl_avtar1?.column_visibility && (
                        <Grid xs={12} sm={1.2} md={1.2} lg={1.2} sx={{
                            display: 'flex',
                            justifyContent: 'center', alignItems: 'center',
                            borderTopColor: { xs: 'transparent' },
                        }}>
                            <Avatar
                                sx={{
                                    bgcolor: 'rgb(189, 189, 189)',
                                    color: '#ffffff',
                                    width: 70,
                                    height: 70,
                                    fontSize: "14px",
                                    fontWeight: 400,
                                    alignItems: 'center',
                                    marginBottom: { xs: '20px', sm: '0px' }
                                }}
                            >
                                {'AS'}
                            </Avatar>

                        </Grid>
                    )}

                    <Grid xs={12} sm={6.7} md={6.7} lg={6.6} paddingRight={'8px'}
                        sx={{
                            display: 'flex',
                            justifyContent: 'center', alignItems: 'center', ...gridBorder,
                            borderTopColor: { xs: 'transparent' },
                        }}>
                        <Skeleton variant='overlay' animation='wave' loading={isLoading}
                            sx={skeletonCSS}>
                            <Box display={'flex'}
                                sx={{
                                    '&[data-first-child]': {
                                        justifyContent: 'flex-start', alignItems: "flex-start"
                                    },
                                    flexDirection: 'column'
                                }}
                            >
                                {columns?.lbl_provider_details?.column_visibility && (
                                    <Typography sx={{
                                        color: '#20a6bb',
                                        fontSize: '12px',
                                        fontWeight: 'bold'
                                    }}
                                        component="label">
                                        {columns?.lbl_provider_details?.column_display_name_1}
                                    </Typography>
                                )}
                                <Grid container xs={12} sx={{
                                    marginTop: '3px'
                                }}>
                                    {columns?.lbl_provider_name?.column_visibility && (
                                        <Grid xs={12} lg={6}>
                                            <Stack direction={'row'} gap={0.5}>
                                                <FormLabel>{columns?.lbl_provider_name?.column_display_name_1}</FormLabel>
                                                <Typography fontSize={11} fontWeight={'bold'}  >Mr.Arav Singh</Typography>
                                            </Stack>
                                        </Grid>
                                    )}
                                    {columns?.lbl_provider_displayname?.column_visibility && (
                                        <Grid xs={12} lg={6}>
                                            <Stack direction={'row'} gap={0.5}>
                                                <FormLabel> {columns?.lbl_provider_displayname?.column_display_name_1}</FormLabel>
                                                <Typography fontSize={11} fontWeight={'bold'}  >Mr.Singh</Typography>
                                            </Stack>
                                        </Grid>
                                    )}
                                    {columns?.lbl_provider_code?.column_visibility && (
                                        <Grid xs={12} lg={6}>
                                            <Stack direction={'row'} gap={0.5}>
                                                <FormLabel> {columns?.lbl_provider_code?.column_display_name_1}</FormLabel>
                                                <Typography fontSize={11} fontWeight={'bold'}  >42334</Typography>
                                            </Stack>
                                        </Grid>
                                    )}
                                    {columns?.lbl_provider_specialization?.column_visibility && (
                                        <Grid xs={12} lg={6}>
                                            <Stack direction={'row'} gap={0.5}>
                                                <FormLabel> {columns?.lbl_provider_specialization?.column_display_name_1}</FormLabel>
                                                <Typography fontSize={11} fontWeight={'bold'}  >Oncologists</Typography>
                                            </Stack>
                                        </Grid>
                                    )}
                                    {columns?.lbl_provider_degree?.column_visibility && (
                                        <Grid xs={12} lg={6}>
                                            <Stack direction={'row'} gap={0.5}>
                                                <FormLabel> {columns?.lbl_provider_degree?.column_display_name_1}</FormLabel>
                                                <Typography fontSize={11} fontWeight={'bold'}  >DM Medical Oncology</Typography>
                                            </Stack>
                                        </Grid>
                                    )}
                                    {columns?.lbl_provider_service?.column_visibility && (
                                        <Grid xs={12} lg={6}>
                                            <Stack direction={'row'} gap={0.5}>
                                                <FormLabel> {columns?.lbl_provider_service?.column_display_name_1}</FormLabel>
                                                <Typography fontSize={11} fontWeight={'bold'}  >Homecare Service</Typography>
                                            </Stack>
                                        </Grid>
                                    )}
                                    {columns?.lbl_provider_age_and_gender?.column_visibility && (
                                        <Grid xs={12} lg={6}>
                                            <Stack direction={'row'} gap={0.5}>
                                                <FormLabel> {columns?.lbl_provider_age_and_gender?.column_display_name_1}</FormLabel>
                                                <Typography fontSize={11} fontWeight={'bold'}  >32(Male)</Typography>
                                            </Stack>
                                        </Grid>
                                    )}
                                    {columns?.lbl_provider_status?.column_visibility && (
                                        <Grid xs={12} lg={6}>
                                            <Stack direction={'row'} gap={0.5}>
                                                <FormLabel> {columns?.lbl_provider_status?.column_display_name_1}</FormLabel>
                                                <Typography fontSize={11} fontWeight={'bold'}  >True</Typography>
                                            </Stack>
                                        </Grid>
                                    )}
                                </Grid>
                            </Box>
                        </Skeleton>
                    </Grid>

                    <Grid xs={12} sm={3} md={3} lg={3} sx={{
                        ...gridBorder,
                        borderTopColor: { xs: '#20a6bb', sm: 'transparent' },
                        borderLeftColor: { xs: 'transparent', sm: '#20a6bb' },
                    }}>
                        <Skeleton variant='overlay' animation='wave' loading={isLoading}
                            sx={skeletonCSS}>
                            <Box display={'flex'}
                                sx={{
                                    '&[data-first-child]': {
                                        justifyContent: 'flex-start', alignItems: "flex-start"
                                    },
                                    flexDirection: 'column'
                                }}
                            >
                                {columns?.lbl_location_and_org?.column_visibility && (
                                    <Typography sx={{
                                        fontSize: '12px',
                                        fontWeight: 'bold',
                                        textAlign: 'left',
                                        color: '#20a6bb'
                                    }}
                                    >
                                        {columns?.lbl_location_and_org?.column_display_name_1}
                                    </Typography>
                                )}
                                <Grid container xs={12} sx={{
                                    marginTop: '3px'
                                }}>
                                    <Typography
                                        fontSize={13} fontWeight={'bold'}  >Jagdish Memorial-SPO</Typography>
                                    {columns?.lbl_service_area?.column_visibility && (
                                        <Grid xs={12} lg={8}>
                                            <Stack direction={'row'} gap={0.5}>
                                                <FormLabel>{columns?.lbl_service_area?.column_display_name_1}</FormLabel>
                                                <Typography fontSize={11} fontWeight={'bold'} >Karolbagh </Typography>
                                            </Stack>
                                        </Grid>
                                    )}
                                    <Grid xs={12} lg={8}>
                                        <Typography fontSize={11} fontWeight={'bold'} >Delhi Sarai Rohilla and Delhi Kishanganj </Typography>
                                    </Grid>
                                </Grid>
                            </Box>
                        </Skeleton>
                    </Grid>
                    {columns?.lbl_avtar2?.column_visibility && (
                        <Grid xs={12} sm={1.2} md={1.2} lg={1.2} sx={{
                            display: 'flex',
                            justifyContent: 'center', alignItems: 'center', ...gridBorder,
                            borderTopColor: { xs: 'transparent' },
                        }}>

                            <Avatar
                                sx={{
                                    bgcolor: 'rgb(189, 189, 189)',
                                    color: '#ffffff',
                                    width: 70,
                                    height: 70,
                                    fontSize: "14px",
                                    fontWeight: 400,
                                    alignItems: 'center',
                                    marginBottom: { xs: '20px', sm: '0px' }
                                }}
                            >
                                {'KL'}
                            </Avatar>

                        </Grid>
                    )}
                </Grid>

            </Grid>
        </LayoutSet1 >
    )
}
export default React.memo(Ems_provi_or_loc_template_sgm_one)
Ems_provi_or_loc_template_sgm_one.displayName = 'Ems_provi_or_loc_template_sgm_one'