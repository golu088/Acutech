/*
 * @Author: Pradum Kumar 
 * @Date: 2023-12-11 15:25:19 
 * @Last Modified by: Pradum Kumar
 * @Last Modified time: 2024-04-11 15:27:40
 */

import { Button, Grid } from "@mui/joy";
import React from "react";
import SearchIcon from '@mui/icons-material/Search';
import { iconSize_15px } from "@acutech_appearance/iconSize";
interface IProps {

}

const HCS_ot_booking_list_filter_segment = (
    {
        ref,
        ...props
    }: IProps & {
        ref: React.RefObject<unknown>;
    }
) => {

    const [segmentProperties, setSegmentProperty] = React.useState({
        isDisable: false,
        isLoading: false,
        isSaving: false,
        isUpdate: false
    });

    return (
        <React.Fragment>

            <Grid container marginBottom={'10px'}>

                <Grid>


                </Grid>

                <Grid>

                    <Button loading={segmentProperties.isSaving} loadingPosition="start" size='sm'
                        sx={{ fontSize: '12px', marginLeft: '10px', minHeight: '4vh', maxHeight: '30px' }}
                        color="primary" startDecorator={<SearchIcon sx={{ ...iconSize_15px }} />}>Search</Button>

                </Grid>

                {/* <Grid>
                    <Button onClick={() => {
                    }} size='sm' sx={{ fontSize: '12px', marginLeft: '10px', minHeight: '4vh', maxHeight: '30px' }}
                        color="primary" startDecorator={<HiPlus size={'16px'} />}>New</Button>

                </Grid> */}

            </Grid>

        </React.Fragment>
    );
};

export default React.memo(HCS_ot_booking_list_filter_segment);

HCS_ot_booking_list_filter_segment.displayName = 'HCS_ot_booking_list_filter_segment';