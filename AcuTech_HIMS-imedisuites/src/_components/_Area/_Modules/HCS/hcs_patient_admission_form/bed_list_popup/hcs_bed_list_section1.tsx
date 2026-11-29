
'use client';
import { Box, Grid } from '@mui/joy';
import Loader2 from '../../../../../_Layouts/Loader2';
import { IBedSegmentProps } from './ihcs_bed_list1';
import Hcs_bed_list_filter_segment1 from './hcs_bed_list_filter_segment1';
import Hcs_bed_list_segment1 from './hcs_bed_list_segment1';

const Hcs_bed_list_section1 = ({
    isCardClickable = true,
    isToolTipEnable = true,
    onHandleCardClick,
    onHandleModalClose,
    showBedList = true,
    showFilterSegment = true,
    bedId,
    handleOnData,
    isloading,
    vBedList,
    GroupBy,
    segmentColValues }: IBedSegmentProps) => {

    return (
        <Grid container spacing={0.5}

        >
            {(showFilterSegment && segmentColValues?.tab_filter_details?.tab_visibility) && (
                <Grid xs={12}>
                    <Hcs_bed_list_filter_segment1 handleOnData={handleOnData}
                        tab_filter_details={segmentColValues?.tab_filter_details}></Hcs_bed_list_filter_segment1>
                </Grid>
            )}

            {(showBedList && segmentColValues?.tab_bedlist_details?.tab_visibility) && (
                <Box sx={{ flex: 1 }}>
                    {/* <Loader2 sx={{ display: Boolean(isloading) ? 'flex' : 'none' }} msg={`Loading's data ..`}></Loader2> */}
                    <Grid xs={12} sx={{ flex: 1 }}>
                        <Hcs_bed_list_segment1
                            isCardClickable={isCardClickable}
                            isToolTipEnable={isToolTipEnable}
                            onHandleCardClick={onHandleCardClick}
                            vBedList={vBedList ?? []}
                            tab_bedlist_details={segmentColValues?.tab_bedlist_details}
                            bedId={bedId}
                            GroupBy={GroupBy}
                        ></Hcs_bed_list_segment1>
                    </Grid>
                </Box>
            )}
            {/* </Box> */}
        </Grid>

    );
};
export default Hcs_bed_list_section1;