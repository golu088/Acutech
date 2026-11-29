import * as React from 'react';
import {
  Timeline,
  TimelineItem,
  TimelineSeparator,
  TimelineConnector,
  TimelineContent,
  TimelineDot,
  TimelineOppositeContent
} from '@mui/lab';
import { Typography, Box } from '@mui/material';
import { format } from 'date-fns';
import { GlobalDateTimeFormat, GlobalDateTimeFormatWithSec } from '@acutech_utils/appConstants';
import { Divider, Stack } from '@mui/joy';
import { IJsonAttendanceDetails } from '../Iems_emp_prov_mont_attendance_section';
import { addSequenceToAttendance } from './TransformAttendancedata';

const getFlagLabel = (flag: string) => {
  switch (flag) {
    case 'CHECKIN': return 'Checked In';
    case 'CHECKOUT': return 'Checked Out';
    case 'TEMPIN': return 'Temp In';
    case 'TEMPOUT': return 'Temp Out';
    case 'WRONG': return 'Wrong Entry';
    default: return flag;
  }
};

const getColorByFlag = (flag: string) => {
  switch (flag) {
    case 'CHECKIN':
    case 'CHECKOUT': return 'teal';
    case 'TEMPIN':
    case 'TEMPOUT': return 'purple';
    case 'WRONG': return 'red';
    default: return 'grey';
  }
};

const getDate = (item: IJsonAttendanceDetails) =>
  item?.in_date || item?.out_date || '';

const sortTimelineData = (data: IJsonAttendanceDetails[]) => {
  return addSequenceToAttendance(data);
};

interface IProps { 
  data: IJsonAttendanceDetails[] 
}

const AttendanceTimeline = ({ data }:IProps) => {
  if (!Array.isArray(data) || data.length === 0) return null;

  const sortedData =  sortTimelineData(data);

  return (
    <Stack>
      <Typography variant="body2" fontWeight="bold" sx={{textAlign:"left",display:"flex",justifyContent:'center'}}>
        {"Attendance Track"}
        </Typography>
        <Divider sx={{marginTop:"2px",marginBottom:'2px'}} ></Divider>
    <Timeline position="right">
      {sortedData.map((item, index) => {
        const color = getColorByFlag(item.flag);
        const label = getFlagLabel(item.flag);
        const date = getDate(item);
        const nextItem = sortedData[index + 1];

        const showConnector =
          index < sortedData.length - 1 ;

        return (
        
           <TimelineItem key={item.ref_id}
           sx={{
            minHeight:"60px"
           }}
           >
            <TimelineSeparator>
              <TimelineDot sx={{ bgcolor: color, color: '#fff',padding:'0px 6px' }}>
                <Typography variant="caption" fontWeight="bold" >
                  {item.duty_assigned_number}
                </Typography>
              </TimelineDot>
              {showConnector && <TimelineConnector sx={{ bgcolor: color, }} />}
            </TimelineSeparator>

            <TimelineOppositeContent sx={{textAlign:"left",padding:"8px"}}>
              <Typography variant="body2" fontWeight="bold" sx={{textAlign:"left"}}>
                {label}
              </Typography>
              <Typography variant="caption" color="text.secondary" sx={{textAlign:"left"}}>
                {date ? format(new Date(date), GlobalDateTimeFormatWithSec()) : ''}
              </Typography>
            </TimelineOppositeContent>
          </TimelineItem>
         
        );
      })}
    </Timeline>
    </Stack>
  );
};

export default AttendanceTimeline;
AttendanceTimeline.displayName="AttendanceTimeline";
