'use client'
import { Grid, Stack, Typography } from "@mui/material";
import React from "react";
import 'react-calendar-timeline/lib/Timeline.css'
import { Divider, FormLabel } from "@mui/joy";


const Hcs_ot_process_day_patient_history_segment = React.forwardRef((props:any, ref) => {

    const valueFontSize = '12px';
    const colunFontSize = '12px';

    return (

        <React.Fragment>

            {/* <LayoutSet1 title={null} sx={{
                paddingTop: '2px', paddingBottom: '0px',
                paddingLeft: { xs: '5px', sm: '10px' }, paddingRight: { xs: '5px', sm: '10px' }
            }} subtitle={null}>
               

            </LayoutSet1> */}

            <Grid container rowGap={0.5} padding={'0px'}>

                <Grid xs={12}>
                    <Stack direction={'row'}>
                        <FormLabel>Patient History</FormLabel>
                    </Stack>
                    <Divider></Divider>
                </Grid>

                <Grid xs={12} md={4.5} spacing={0.5}>
                    <Stack direction={'row'}>
                        <Typography width={'75px'} fontSize={12}>{'Past Surgery'}</Typography>
                        <Typography fontSize={colunFontSize} fontWeight={'bold'}>{':'}</Typography>
                        <Typography marginLeft={'3px'} fontSize={valueFontSize}>{props?.otRequestDetails?.data?.past_surgery_description}</Typography>
                    </Stack>
                </Grid>

                <Grid xs={12} md={4.5} spacing={0.5}>
                    <Stack direction={'row'}>
                        <Typography width={'40px'} fontSize={12}>{'Allergy'}</Typography>
                        <Typography fontSize={colunFontSize} fontWeight={'bold'}>{':'}</Typography>
                        <Typography marginLeft={'3px'} fontSize={valueFontSize}>{props?.otRequestDetails?.data?.allergy_description}</Typography>

                    </Stack>
                </Grid>

                <Grid xs={12} md={1.2} spacing={0.5}>
                    <Stack direction={'row'}>
                        <Typography width={'50px'} fontSize={12}>{'Diabetes'}</Typography>
                        <Typography fontSize={colunFontSize} fontWeight={'bold'}>{':'}</Typography>
                        <Typography marginLeft={'3px'} fontSize={valueFontSize}>{props?.otRequestDetails?.data?.diabetes_description}</Typography>

                    </Stack>
                </Grid>

                <Grid xs={12} md={1} spacing={0.5}>
                    <Stack direction={'row'}>
                        <Typography width={'35px'} fontSize={12}>{'Covid'}</Typography>
                        <Typography fontSize={colunFontSize} fontWeight={'bold'}>{':'}</Typography>
                        <Typography marginLeft={'3px'} fontSize={valueFontSize}>{props?.otRequestDetails?.data?.covid_description}</Typography>

                    </Stack>
                </Grid>

            </Grid>

        </React.Fragment>
    );

})

export default React.memo(Hcs_ot_process_day_patient_history_segment);

Hcs_ot_process_day_patient_history_segment.displayName = 'Hcs_ot_process_day_patient_history_segment';