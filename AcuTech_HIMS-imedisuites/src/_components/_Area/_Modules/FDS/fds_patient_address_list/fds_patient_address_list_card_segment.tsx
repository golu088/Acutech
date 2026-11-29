/*
 * @Author: Pradum Kumar 
 * @Date: 2024-04-22 17:16:55 
 * @Last Modified by: Pradum Kumar
 * @Last Modified time: 2024-05-14 20:00:27
 */
'use client';
import { Box, Button, ButtonGroup, Card, CardActions, CardContent, Divider, Grid, GridProps, List, ListItem, Sheet, Stack, Tooltip, Typography } from '@mui/joy';
import * as  React from 'react';
import { sampleAddressDetails } from './SampleData';
import { IRegistrationAddressDetails } from '../fds_patient_registration_form/IRegistrationForm';
import { SxProps } from '@mui/joy/styles/types';
import { labelBackDropCSS, labelBackDropCSS2, labelBackDropCStyleSS2, labelBackDropDangerCSS, labelBackDropGreenCSS } from '@acutech_appearance/customStyle';
import { FormLabelAT } from '@acutech_lib/FormLabelAT';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import EditLocationAltIcon from '@mui/icons-material/EditLocationAlt';
import { GridComponents, VirtuosoGrid } from "react-virtuoso";
import { IAddressCallbackProps } from './fds_patient_address_list_section';
import { IPatientAddressTabDetails } from './IPatientAddressListFormRule';

interface IGridComponent {
    style: any;
    children: React.ReactNode;
}
const ItemWrapper = React.memo(({ index, address, addUpdateAddress, tab_address_details }:
    {
        index: number,
        address: IRegistrationAddressDetails;
        addUpdateAddress: ({ patientId, flag }: IAddressCallbackProps) => void;
        tab_address_details?: IPatientAddressTabDetails;
    }) => {


    return (
        (<Card
            key={index}
            sx={{
                p: 0.6,
                borderRadius: 8,
                boxShadow: 'md',
                height: '100%'
            }}>
            {tab_address_details?.columns?.lbl_address_type?.column_visibility && (
                <Stack sx={{ margin: '0 auto', marginTop: '-16px', }}>
                    <Tooltip arrow title="ADDRESS TYPE">
                        <Typography
                            variant="outlined"
                            sx={{
                                ...labelBackDropCSS2,
                                ...labelBackDropCStyleSS2,
                                fontSize: '11px',
                                // height: '25px',
                                minWidth: '80px'
                            } as SxProps}
                        >
                            {address?.address_type}
                        </Typography>
                    </Tooltip>

                </Stack>
            )}
            <CardContent sx={{ padding: '10px' }}>

                <Grid container spacing={0.3}>


                    {tab_address_details?.columns?.lbl_location_name?.column_visibility && address?.location_name && (
                        <Grid xs={12}
                            sx={{ order: tab_address_details?.columns?.lbl_location_name?.column_sequence_no }} >
                            <FormLabelAT>{tab_address_details?.columns?.lbl_location_name?.column_display_name_1} : {address?.location_name}</FormLabelAT>
                        </Grid>
                    )}


                    {tab_address_details?.columns?.lbl_adddress1?.column_visibility && address?.address1 && (
                        <Grid xs={12}
                            sx={{ order: tab_address_details?.columns?.lbl_adddress1?.column_sequence_no }}>
                            <FormLabelAT>{tab_address_details?.columns?.lbl_adddress1?.column_display_name_1} : {address?.address1}</FormLabelAT>
                        </Grid>
                    )}


                    {tab_address_details?.columns?.lbl_adddress2?.column_visibility && address?.address2 && (
                        <Grid xs={12}
                            sx={{ order: tab_address_details?.columns?.lbl_adddress2?.column_sequence_no }}
                        >
                            <FormLabelAT>{tab_address_details?.columns?.lbl_adddress2?.column_display_name_1} : {address?.address2}</FormLabelAT>
                        </Grid>
                    )}


                    {tab_address_details?.columns?.lbl_adddress3?.column_visibility && address?.address3 && (
                        <Grid xs={12}
                            sx={{ order: tab_address_details?.columns?.lbl_adddress3?.column_sequence_no }}>
                            <FormLabelAT>{tab_address_details?.columns?.lbl_adddress3?.column_display_name_1} : {address?.address3}</FormLabelAT>
                        </Grid>
                    )}


                    {tab_address_details?.columns?.lbl_landmark?.column_visibility && address?.landmark && (
                        <Grid xs={12}
                            sx={{ order: tab_address_details?.columns?.lbl_landmark?.column_sequence_no }}>
                            <FormLabelAT>{tab_address_details?.columns?.lbl_landmark?.column_display_name_1} : {address?.landmark}</FormLabelAT>
                        </Grid>
                    )}


                    {tab_address_details?.columns?.lbl_country_name?.column_visibility && address?.country_name && (
                        <Grid xs={12}
                            sx={{ order: tab_address_details?.columns?.lbl_country_name?.column_sequence_no }}>
                            <FormLabelAT>{tab_address_details?.columns?.lbl_country_name?.column_display_name_1} : {address?.country_name}</FormLabelAT>
                        </Grid>
                    )}


                    {tab_address_details?.columns?.lbl_state_name?.column_visibility && address?.state_name && (
                        <Grid xs={12}
                            sx={{ order: tab_address_details?.columns?.lbl_state_name?.column_sequence_no }}>
                            <FormLabelAT>{tab_address_details?.columns?.lbl_state_name?.column_display_name_1} : {address?.state_name}</FormLabelAT>
                        </Grid>
                    )}


                    {tab_address_details?.columns?.lbl_district_name?.column_visibility && address?.district_name && (
                        <Grid xs={12}
                            sx={{ order: tab_address_details?.columns?.lbl_district_name?.column_sequence_no }}>
                            <FormLabelAT>{tab_address_details?.columns?.lbl_district_name?.column_display_name_1} : {address?.district_name}</FormLabelAT>
                        </Grid>
                    )}


                    {tab_address_details?.columns?.lbl_city?.column_visibility && address?.city && (
                        <Grid xs={12}
                            sx={{ order: tab_address_details?.columns?.lbl_city?.column_sequence_no }}>
                            <FormLabelAT>{tab_address_details?.columns?.lbl_city?.column_display_name_1} : {address?.city}</FormLabelAT>
                        </Grid>
                    )}


                    {tab_address_details?.columns?.lbl_zip_code?.column_visibility && address?.zip_code && (
                        <Grid xs={12}
                            sx={{ order: tab_address_details?.columns?.lbl_zip_code?.column_sequence_no }}>
                            <FormLabelAT>{tab_address_details?.columns?.lbl_zip_code?.column_display_name_1} : {address?.zip_code}</FormLabelAT>

                        </Grid>
                    )}


                    {tab_address_details?.columns?.lbl_geo_longitude?.column_visibility && address?.geo_longitude && (
                        <Grid xs={12}
                            sx={{ order: tab_address_details?.columns?.lbl_geo_longitude?.column_sequence_no }}>
                            <FormLabelAT>{tab_address_details?.columns?.lbl_geo_longitude?.column_display_name_1} : {address?.geo_longitude}</FormLabelAT>

                        </Grid>
                    )}


                    {tab_address_details?.columns?.lbl_geo_latitude?.column_visibility && address?.geo_latitude && (
                        <Grid xs={12}
                            sx={{ order: tab_address_details?.columns?.lbl_geo_latitude?.column_sequence_no }}>
                            <FormLabelAT>{tab_address_details?.columns?.lbl_geo_latitude?.column_display_name_1} : {address?.geo_latitude}</FormLabelAT>

                        </Grid>
                    )}

                    {tab_address_details?.columns?.lbl_address_status?.column_visibility && (
                        <Grid xs={12}
                            sx={{ order: tab_address_details?.columns?.lbl_address_status?.column_sequence_no }}>
                            <FormLabelAT>Status :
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

                </Grid>

            </CardContent>
            {tab_address_details?.columns?.btn_show_action_btn?.column_visibility && (
                <CardActions buttonFlex="1">
                    <ButtonGroup variant="outlined"
                        size='sm'
                        sx={{ bgcolor: 'background.surface' }}>
                        {tab_address_details?.columns?.btn_edit_address?.column_visibility && (
                            <Button
                                onClick={() => { addUpdateAddress({ patientId: 0, addressId: 0, flag: "UPDATE" }); }}
                                size='sm' sx={{ color: 'teal' }} startDecorator={
                                    <EditIcon sx={{ fontSize: '15px' }}></EditIcon>
                                }>Edit</Button>
                        )}


                        {tab_address_details?.columns?.btn_make_default?.column_visibility && address?.status && (
                            <Button size='sm'
                                startDecorator={
                                    <EditLocationAltIcon sx={{ fontSize: '15px' }}></EditLocationAltIcon>
                                } sx={{ color: 'teal' }}>Make Default</Button>
                        )}

                    </ButtonGroup>
                </CardActions>
            )}
        </Card>)
    );
});

interface IProps {
    addUpdateAddress: ({ patientId, addressId, flag }: IAddressCallbackProps) => void;
    tab_address_details?: IPatientAddressTabDetails;
}

const gridListComponent = (
    {
        ref,
        style,
        children,
        ...props
    }: IGridComponent & {
        ref?: React.RefObject<unknown>;
    }
) => (<Box
    about="box"
    ref={ref}
    {...props}
    style={{
        display: "flex",
        flexWrap: "wrap",
        '--Grid-columns': '12',
        '--Grid-columnSpacing': '15px',
        '--Grid-rowSpacing': '15px',
        'flex-direction': 'row',
        'min-width': '0',
        'box-sizing': 'border-box',
        ...style,
    }}>
    {children}
</Box>);

const gridComponents = {
    List: gridListComponent,

    Item: ({ children, ...props }: IGridComponent) => (
        <Grid xs={12} sm={6} md={6} lg={4} xl={5} sx={{ marginTop: '3px' }}> {children}  </Grid>
    )
};

const FDS_patient_address_list_card_segment = (
    {
        ref,
        addUpdateAddress,
        tab_address_details
    }: IProps & {
        ref?: React.RefObject<unknown>;
    }
) => {

    const addressListMemo = React.useMemo(() => {
        return sampleAddressDetails;
    }, [sampleAddressDetails]);

    return (

        <React.Fragment>
            <VirtuosoGrid<IRegistrationAddressDetails>
                data={addressListMemo}
                components={gridComponents as GridComponents}
                style={{
                    height: "calc(100vh - 115px )"
                }}
                overscan={50}
                itemContent={(index: number, address: IRegistrationAddressDetails) => {
                    return (
                        <React.Fragment>
                            {
                                index == 0 ?
                                    <Card
                                        sx={{
                                            p: 0.6,
                                            borderRadius: 8,
                                            boxShadow: 'md',
                                            height: '100%',
                                            borderStyle: 'dashed',
                                            borderWidth: '3px',
                                            display: 'flex',
                                            justifyContent: 'center',
                                            bgcolor: 'unset',
                                            cursor: 'pointer'
                                        }}

                                        onClick={() => { addUpdateAddress({ patientId: 0, addressId: 3, flag: "INSERT" }); }}

                                    >
                                        <Stack display={"flex"} justifyContent={'center'}>
                                            {tab_address_details?.columns?.img_add_address_icon?.column_visibility && (
                                                <AddIcon sx={{ fontSize: '60px', alignSelf: 'center', color: '#b3b3b3' }}></AddIcon>
                                            )}

                                            {tab_address_details?.columns?.lbl_add_address?.column_visibility && (
                                                <FormLabelAT sx={{ fontSize: '25px', alignSelf: 'center' }}>{tab_address_details?.columns?.lbl_add_address?.column_display_name_1}</FormLabelAT>
                                            )}

                                        </Stack>

                                    </Card>
                                    : <ItemWrapper addUpdateAddress={addUpdateAddress} index={index} address={address} tab_address_details={tab_address_details} ></ItemWrapper>
                            }

                        </React.Fragment>
                    );
                }
                }
            >

            </VirtuosoGrid>

        </React.Fragment>
    );
};

export default React.memo(FDS_patient_address_list_card_segment);
FDS_patient_address_list_card_segment.displayName = "FDS_patient_address_list_card_segment";
ItemWrapper.displayName = "ItemWrapper";
gridListComponent.displayName = "gridListComponent";
