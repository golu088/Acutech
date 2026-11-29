
'use client';
import { Box, Grid } from '@mui/joy';
import Hcs_bed_list_filter_segment from './hcs_bed_list_filter_segment';
import Hcs_bed_list_segment from './hcs_bed_list_segment';
import { IBedSegmentProps } from './ihcs_bed_list';
import Loader2 from '../../../../../_Layouts/Loader2';

const Hcs_bed_list_section = ({
    isCardClickable = true,
    isToolTipEnable = true,
    onHandleCardClick,
    isCloseButtonVisible = false,
    onHandleModalClose,
    showBedList = true,
    showFilterSegment = true,
    showPatientDetailsSegment = true,
    patient_detail,
    bedId,
    handleOnData,
    tooglebtn,
    isloading,
    vBedList,
    GroupBy,
    segmentColValues }: IBedSegmentProps) => {

    return (
        <Grid container spacing={0.5}

        >
            {(showFilterSegment && segmentColValues?.tab_filter_details?.tab_visibility) && (
                <Grid xs={12}>
                    <Hcs_bed_list_filter_segment handleOnData={handleOnData}
                        tab_filter_details={segmentColValues?.tab_filter_details}></Hcs_bed_list_filter_segment>
                </Grid>
            )}

            {(showBedList && segmentColValues?.tab_bedlist_details?.tab_visibility) && (
                <Box sx={{ flex: 1 }}>
                    <Loader2 sx={{ display: Boolean(isloading) ? 'flex' : 'none' }} msg={`Loading's data ..`}></Loader2>
                    <Grid xs={12} sx={{ flex: 1 }}>
                        <Hcs_bed_list_segment
                            isCardClickable={isCardClickable}
                            isToolTipEnable={isToolTipEnable}
                            onHandleCardClick={onHandleCardClick}
                            vBedList={vBedList ?? []}
                            // isloading={Boolean(isloading)}
                            tab_bedlist_details={segmentColValues?.tab_bedlist_details}
                            bedId={bedId}
                            GroupBy={GroupBy}
                        ></Hcs_bed_list_segment>
                    </Grid>
                </Box>
            )}
            {/* </Box> */}
        </Grid>

    );
};
export default Hcs_bed_list_section;