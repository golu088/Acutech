'use client';
import { Box, Grid } from "@mui/joy";
import React from "react";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import { Button, Stack, Tab, TabList, TabPanel, Tabs, tabClasses } from "@mui/joy";
import { useSearchParams } from "next/navigation";
import Hcs_ot_booking_request_list_segment from "../hcs_ot_booking_request_list/hcs_ot_booking_request_list_segment";
import LayoutSet2 from "../../../../_Layouts/LayoutSet2";

//import { useSearchParams } from 'next/navigation'

type OtDetailsType = {
    ot_request_id: number,
    request_number: string;
};

type OtDetailsRefType = {
    bindData(data: JSON): boolean,
    getData(): JSON,
    crearAll(): boolean;
};

type PatientDetailsRefType = {
    bindData(data: JSON): boolean,
    getData(): JSON,
    crearAll(): boolean;
};

const Hcs_ot_process_day_requested_and_confirmed_segment = (props: any) => {
    const calenderRef = React.useRef(null);
    const otDetailsRef = React.useRef<OtDetailsRefType>(null);
    const patientRef = React.useRef<PatientDetailsRefType>(null);
    const searchParams = useSearchParams();
    const listRef = React.useRef(null);





    return (

        <LayoutSet2 title='Requested and Confirmed List'
            // subtitle={'Request Number # : ' + otRequestDetail?.request_number}
            toolbar={
                <Stack direction={'row'}>

                    {/* <Button loadingPosition="start" size='sm' sx={{ fontSize: '12px', marginLeft: '10px', minHeight: '4vh', maxHeight: '30px' }}
                            color="primary" startDecorator={<SaveIcon sx={{ ...iconSize_15px }} />}>Save</Button> */}
                </Stack>
            }
        >

            <Grid container rowSpacing={1}>

                <Grid xs={12} sm={12} md={12}>
                    <Hcs_ot_booking_request_list_segment ref={listRef}></Hcs_ot_booking_request_list_segment>
                    {/* <Hcs_ot_schedule_form_patient_ot_details_segment otRequestDetail={otRequestDetail}
                    ></Hcs_ot_schedule_form_patient_ot_details_segment> */}


                </Grid>
            </Grid>
        </LayoutSet2>






    );
};

export default React.memo(Hcs_ot_process_day_requested_and_confirmed_segment);

Hcs_ot_process_day_requested_and_confirmed_segment.displayName = 'Hcs_ot_process_day_requested_and_confirmed_segment';