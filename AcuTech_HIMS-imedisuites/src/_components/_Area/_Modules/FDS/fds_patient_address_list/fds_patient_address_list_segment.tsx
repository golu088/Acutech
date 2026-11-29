/*
 * @Author: Pradum Kumar 
 * @Date: 2024-04-22 17:16:48 
 * @Last Modified by: Pradum Kumar
 * @Last Modified time: 2024-04-22 19:25:28
 */

import * as React from 'react';
import "@acutech_appearance/responsive_tabel.css";
import { Box, Button, ButtonGroup, ButtonProps, Card, Divider, Grid, List, ListItem, Stack, Tooltip, Typography } from '@mui/joy';
import { sampleAddressDetails } from './SampleData';
import { IRegistrationAddressDetails } from '../fds_patient_registration_form/IRegistrationForm';
import { FormLabelAT } from '@acutech_lib/FormLabelAT';
import { SxProps } from '@mui/joy/styles/types';
import { labelBackDropCSS, labelBackDropCSS2, labelBackDropCStyleSS2, labelBackDropDangerCSS, labelBackDropGreenCSS } from '@acutech_appearance/customStyle';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import EditLocationAltIcon from '@mui/icons-material/EditLocationAlt';
import { Virtuoso } from 'react-virtuoso';
import { IAddressCallbackProps } from './fds_patient_address_list_section';
import { IPatientAddressTabDetails } from './IPatientAddressListFormRule';

const CustomButton1 = React.memo((props: ButtonProps) => {
    return (
        <Button
            size='sm'
            variant='soft'
            sx={{
                backgroundColor: 'unset',
                color: 'teal', minHeight: '1rem',
                height: '23px'
            }}
            {...props}
        />

    );

});

interface IProps {
    addUpdateAddress: ({ patientId, addressId, flag }: IAddressCallbackProps) => void;
    tab_address_details?: IPatientAddressTabDetails;
}

const FDS_patient_address_list_segment = (
    {
        ref,
        addUpdateAddress,
        tab_address_details
    }: IProps & {
        ref?: React.RefObject<unknown>;
    }
) => {
    return (
        (<Box>
            <Virtuoso
                data={sampleAddressDetails}
                style={{ height: "calc(100vh - 115px )" }}
                totalCount={sampleAddressDetails?.length}
                itemContent={(index: number, address: IRegistrationAddressDetails) => {
                    return (
                        (<React.Fragment>
                            {
                                index == 0 ? <Card
                                    onClick={() => { addUpdateAddress({ patientId: 0, addressId: 0, flag: "INSERT" }); }}
                                    sx={{
                                        p: 0.6,
                                        borderRadius: 8,
                                        boxShadow: 'md',
                                        height: '80px',
                                        borderStyle: 'dashed',
                                        display: 'flex',
                                        justifyContent: 'center',
                                        borderWidth: '3px',
                                        bgcolor: 'unset',
                                        marginBottom: '20px',
                                        cursor: 'pointer'

                                    }}>
                                    <Stack direction={'row'} display={"flex"} justifyContent={'center'}>

                                        {tab_address_details?.columns?.img_add_address_icon?.column_visibility && (
                                            <AddIcon sx={{ fontSize: '35px', alignSelf: 'center', color: '#b3b3b3' }}></AddIcon>
                                        )}

                                        {tab_address_details?.columns?.lbl_add_address?.column_visibility && (
                                            <FormLabelAT sx={{ fontSize: '19px', alignSelf: 'center' }}>{
                                                tab_address_details?.columns?.lbl_add_address?.column_display_name_1
                                            }</FormLabelAT>
                                        )}

                                    </Stack>

                                </Card> : <Card
                                    sx={{
                                        borderRadius: 8,
                                        boxShadow: 'md',
                                        margin: '18px 0',
                                        borderColor: address.status ? 'grey' : '#F64E60'
                                    }}>

                                    <Grid container spacing={0.3}>
                                        {tab_address_details?.columns?.lbl_address_type?.column_visibility && (
                                            <Grid sx={{ marginTop: '-25px', }} xs={12}
                                            >

                                                <Stack>
                                                    <Tooltip arrow title={tab_address_details?.columns?.lbl_address_type?.column_tool_tip}>
                                                        <Typography
                                                            variant="outlined"
                                                            sx={{
                                                                ...labelBackDropCSS2,
                                                                ...labelBackDropCStyleSS2,
                                                                fontSize: '11px',
                                                                // height: '25px',
                                                                minWidth: '80px',
                                                                margin: '0 auto'
                                                            } as SxProps}
                                                        >
                                                            {address?.address_type}
                                                        </Typography>
                                                    </Tooltip>

                                                </Stack>

                                            </Grid>
                                        )}

                                        {tab_address_details?.columns?.lbl_location_name?.column_visibility && address?.location_name && (
                                            <Grid xs={12} sm={6} xl={4}
                                                sx={{ order: tab_address_details?.columns?.lbl_location_name?.column_sequence_no }} >
                                                <FormLabelAT>{tab_address_details?.columns?.lbl_location_name?.column_display_name_1} : {address?.location_name}</FormLabelAT>
                                            </Grid>
                                        )}


                                        {tab_address_details?.columns?.lbl_adddress1?.column_visibility && address?.address1 && (
                                            <Grid xs={12} sm={6} xl={4}
                                                sx={{ order: tab_address_details?.columns?.lbl_adddress1?.column_sequence_no }}>
                                                <FormLabelAT>{tab_address_details?.columns?.lbl_adddress1?.column_display_name_1} : {address?.address1}</FormLabelAT>
                                            </Grid>
                                        )}


                                        {tab_address_details?.columns?.lbl_adddress2?.column_visibility && address?.address2 && (
                                            <Grid xs={12} sm={6} xl={4}
                                                sx={{ order: tab_address_details?.columns?.lbl_adddress2?.column_sequence_no }}
                                            >
                                                <FormLabelAT>{tab_address_details?.columns?.lbl_adddress2?.column_display_name_1} : {address?.address2}</FormLabelAT>
                                            </Grid>
                                        )}


                                        {tab_address_details?.columns?.lbl_adddress3?.column_visibility && address?.address3 && (
                                            <Grid xs={12} sm={6} xl={4}
                                                sx={{ order: tab_address_details?.columns?.lbl_adddress3?.column_sequence_no }}>
                                                <FormLabelAT>{tab_address_details?.columns?.lbl_adddress3?.column_display_name_1} : {address?.address3}</FormLabelAT>
                                            </Grid>
                                        )}


                                        {tab_address_details?.columns?.lbl_landmark?.column_visibility && address?.landmark && (
                                            <Grid xs={12} sm={6} xl={4}
                                                sx={{ order: tab_address_details?.columns?.lbl_landmark?.column_sequence_no }}>
                                                <FormLabelAT>{tab_address_details?.columns?.lbl_landmark?.column_display_name_1} : {address?.landmark}</FormLabelAT>
                                            </Grid>
                                        )}


                                        {tab_address_details?.columns?.lbl_country_name?.column_visibility && address?.country_name && (
                                            <Grid xs={12} sm={6} xl={4}
                                                sx={{ order: tab_address_details?.columns?.lbl_country_name?.column_sequence_no }}>
                                                <FormLabelAT>{tab_address_details?.columns?.lbl_country_name?.column_display_name_1} : {address?.country_name}</FormLabelAT>
                                            </Grid>
                                        )}


                                        {tab_address_details?.columns?.lbl_state_name?.column_visibility && address?.state_name && (
                                            <Grid xs={12} sm={6} xl={4}
                                                sx={{ order: tab_address_details?.columns?.lbl_state_name?.column_sequence_no }}>
                                                <FormLabelAT>{tab_address_details?.columns?.lbl_state_name?.column_display_name_1} : {address?.state_name}</FormLabelAT>
                                            </Grid>
                                        )}


                                        {tab_address_details?.columns?.lbl_district_name?.column_visibility && address?.district_name && (
                                            <Grid xs={12} sm={6} xl={4}
                                                sx={{ order: tab_address_details?.columns?.lbl_district_name?.column_sequence_no }}>
                                                <FormLabelAT>{tab_address_details?.columns?.lbl_district_name?.column_display_name_1} : {address?.district_name}</FormLabelAT>
                                            </Grid>
                                        )}


                                        {tab_address_details?.columns?.lbl_city?.column_visibility && address?.city && (
                                            <Grid xs={12} sm={6} xl={4}
                                                sx={{ order: tab_address_details?.columns?.lbl_city?.column_sequence_no }}>
                                                <FormLabelAT>{tab_address_details?.columns?.lbl_city?.column_display_name_1} : {address?.city}</FormLabelAT>
                                            </Grid>
                                        )}


                                        {tab_address_details?.columns?.lbl_zip_code?.column_visibility && address?.zip_code && (
                                            <Grid xs={12} sm={6} xl={4}
                                                sx={{ order: tab_address_details?.columns?.lbl_zip_code?.column_sequence_no }}>
                                                <FormLabelAT>{tab_address_details?.columns?.lbl_zip_code?.column_display_name_1} : {address?.zip_code}</FormLabelAT>

                                            </Grid>
                                        )}


                                        {tab_address_details?.columns?.lbl_geo_longitude?.column_visibility && address?.geo_longitude && (
                                            <Grid xs={12} sm={6} xl={4}
                                                sx={{ order: tab_address_details?.columns?.lbl_geo_longitude?.column_sequence_no }}>
                                                <FormLabelAT>{tab_address_details?.columns?.lbl_geo_longitude?.column_display_name_1} : {address?.geo_longitude}</FormLabelAT>

                                            </Grid>
                                        )}


                                        {tab_address_details?.columns?.lbl_geo_latitude?.column_visibility && address?.geo_latitude && (
                                            <Grid xs={12} sm={6} xl={4}
                                                sx={{ order: tab_address_details?.columns?.lbl_geo_latitude?.column_sequence_no }}>
                                                <FormLabelAT>{tab_address_details?.columns?.lbl_geo_latitude?.column_display_name_1} : {address?.geo_latitude}</FormLabelAT>

                                            </Grid>
                                        )}



                                        <Grid xs={12}
                                            sx={{ order: tab_address_details?.columns?.lbl_address_divider?.column_sequence_no }}
                                        >
                                            <Divider></Divider>
                                        </Grid>

                                        {tab_address_details?.columns?.lbl_address_status?.column_visibility && (
                                            <Grid xs={12} sm={6} xl={4}
                                                sx={{ order: tab_address_details?.columns?.lbl_address_status?.column_sequence_no }}>
                                                <FormLabelAT>{tab_address_details?.columns?.lbl_address_status?.column_display_name_1} :
                                                    <Typography
                                                        variant="outlined"
                                                        sx={{
                                                            ...(address?.status ? labelBackDropGreenCSS : labelBackDropDangerCSS),
                                                            ...(address?.status ? labelBackDropCStyleSS2 : labelBackDropCSS),
                                                            fontSize: '10px',
                                                            marginLeft: '5px',
                                                            height: '18.3px',
                                                        } as SxProps}
                                                    >
                                                        {address.status ? 'ACTIVE' : 'INACTIVE'}
                                                    </Typography>
                                                </FormLabelAT>

                                            </Grid>
                                        )}

                                        {tab_address_details?.columns?.btn_show_action_btn?.column_visibility && (
                                            <Grid xs={12} sm={6} xl={4} sx={{ order: tab_address_details?.columns?.btn_show_action_btn?.column_sequence_no }}>
                                                <Stack direction={'row'}
                                                    sx={{
                                                        display: 'flex',
                                                        justifyContent: 'center'
                                                    }}>

                                                    {tab_address_details?.columns?.btn_edit_address?.column_visibility && (
                                                        <CustomButton1
                                                            onClick={() => { addUpdateAddress({ patientId: 0, addressId: 0, flag: "UPDATE" }); }}
                                                            startDecorator={
                                                                <EditIcon sx={{ fontSize: '15px' }}></EditIcon>
                                                            }>{tab_address_details?.columns?.btn_edit_address?.column_display_name_1}</CustomButton1>
                                                    )}

                                                    {tab_address_details?.columns?.btn_make_default?.column_visibility && address?.status && (
                                                        <CustomButton1 startDecorator={
                                                            <EditLocationAltIcon sx={{ fontSize: '15px' }}></EditLocationAltIcon>
                                                        }>{tab_address_details?.columns?.btn_make_default?.column_display_name_1}</CustomButton1>
                                                    )}


                                                </Stack>

                                            </Grid>
                                        )}
                                    </Grid>
                                </Card>
                            }
                        </React.Fragment>)
                    );
                }}
            ></Virtuoso>
        </Box >)
    );
};
export default React.memo(FDS_patient_address_list_segment);
FDS_patient_address_list_segment.displayName = "FDS_patient_address_list_table_segment";
CustomButton1.displayName = "CustomButton1";