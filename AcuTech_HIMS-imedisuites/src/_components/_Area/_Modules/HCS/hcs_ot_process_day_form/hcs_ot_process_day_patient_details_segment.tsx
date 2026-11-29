'use client'
import { Avatar, Grid, Stack, Tooltip, Typography } from "@mui/material";
import React from "react";
import LocationOnIcon from '@mui/icons-material/LocationOn';
import HotelIcon from '@mui/icons-material/Hotel';
import PhoneIcon from '@mui/icons-material/Phone';
import EmailIcon from '@mui/icons-material/Email';
import BloodtypeIcon from '@mui/icons-material/Bloodtype';
import { iconSize_13px } from "@acutech_appearance/iconSize";

interface Props {
  ot_request_id?: number,
  ot_request_number?: string
}

const Hcs_ot_schedule_form_patient_details_segment = React.forwardRef((props: any, ref) => {

  const valueFontSize = '12px';
  const colunFontSize = '12px';

  return (

    <React.Fragment>

      {/* <LayoutSet1
        title={null}
        sx={{
          paddingTop: '2px', paddingBottom: '0px',
          paddingLeft: { xs: '5px', sm: '10px' }, paddingRight: { xs: '5px', sm: '10px' }
        }}
        subtitle='Patient Details'>

      </LayoutSet1> */}

      <Grid container >



        <Grid container xs={12} sm={10}>

          <Grid xs={12} sm={7} >

            <Stack direction={'row'} spacing={5}>

              <Stack direction="row" alignItems="center" gap={0.5}>

                <Typography
                  fontSize={11} marginRight={'18.5px'}>BED #</Typography>
                <HotelIcon sx={{ ...iconSize_13px }} />
                <Typography fontSize={colunFontSize} fontWeight={'bold'}>{':'}</Typography>
                {/* <Typography fontSize={valueFontSize}  >{props?.otRequestDetails?.data?.}</Typography> */}

              </Stack>

              <Stack direction="row" alignItems="center" gap={0.5}>

                <Typography fontSize={11} >Blood Group</Typography>
                <BloodtypeIcon sx={{ ...iconSize_13px }} />
                <Typography fontSize={colunFontSize} fontWeight={'bold'} >{':'}</Typography>
                {/* <Typography fontSize={valueFontSize}  >{props?.otRequestDetails?.data?.}</Typography> */}

              </Stack>

            </Stack>


          </Grid>

          <Grid xs={12} sm={5}>
            <Stack direction="row" alignItems="center" gap={0.5}>

              <Typography fontSize={11.5}  >Contact #</Typography>
              <PhoneIcon sx={{ ...iconSize_13px }} />
              <Typography fontSize={colunFontSize} fontWeight={'bold'} >{':'}</Typography>
              <Typography fontSize={valueFontSize}>{props?.otRequestDetails?.data?.requested_contact_number
}</Typography>

            </Stack>
          </Grid>

          <Grid xs={12} sm={12} md={7}>
            <Stack direction="row" alignItems="center" gap={0.5}>
              <Typography fontSize={11.5} marginRight={'7px'} >Address</Typography>
              <LocationOnIcon sx={{ ...iconSize_13px }} />
              <Typography fontSize={colunFontSize} fontWeight={'bold'}>{':'}</Typography>
              <Typography fontSize={valueFontSize}>{props?.otRequestDetails?.data?.address1 +' '+ props?.otRequestDetails?.data?.address2}</Typography>
            </Stack>
          </Grid>

          <Grid xs={12} sm={12} md={5}>
            <Stack direction="row" alignItems="center" gap={0.5}>
              <Typography fontSize={11.5} marginRight={'20px'} >Email</Typography>
              <EmailIcon sx={{ ...iconSize_13px }} />
              <Typography fontSize={colunFontSize} fontWeight={'bold'}>{':'}</Typography>
              <Typography fontSize={valueFontSize}>{props?.otRequestDetails?.data?.requested_email_id}</Typography>
            </Stack>
          </Grid>




        </Grid>

        <Grid container xs={12} sm={1.5} display={'flex'} alignItems={'center'}
          justifyContent={'center'}>
          <Grid xs={12} sm={12} md={2.5} display={'flex'} alignItems={'center'}
            justifyContent={'center'} >
            <Avatar
              sx={{
                bgcolor: 'rgb(189, 189, 189)',
                color: '#ffffff',
                width: 50,
                height: 50,
                fontSize: "14px",
                fontWeight: 400,
                alignItems: 'center'
              }}
            >
              {/* {'GM'} */}
            </Avatar>

          </Grid>

        </Grid>

      </Grid>

    </React.Fragment >
  );

})

export default React.memo(Hcs_ot_schedule_form_patient_details_segment);

Hcs_ot_schedule_form_patient_details_segment.displayName = 'Hcs_ot_schedule_form_patient_details_segment';