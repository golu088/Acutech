import React from 'react'
import { IGraphProps } from '../iemr_patient_mrd';
import { Box } from '@mui/joy';
import LineChart from '@acutech_lib/CustomLineCharts/LineChart';
import { ChartData } from 'chart.js';

interface IProps {
    vitalDetails: IGraphProps | undefined
}

const Emr_patient_mrd_vital_graph_sgm = ({ vitalDetails }: IProps) => {


    const data: ChartData = {
        labels: ['01-08-2024 10:00 AM', '02-08-2024 12:00 AM', '04-08-2024 01:00 PM'],
        datasets: [
            {
                // label: 'My First dataset',
                fill: false,
                //lineTension: 0.3,
                backgroundColor: 'rgba(225, 204,230, .3)',
                borderColor: 'rgb(205, 130, 158)',
                //  borderCapStyle: 'butt',
                borderDash: [],
                borderDashOffset: 0.0,
                borderJoinStyle: 'miter',
                pointBorderColor: 'rgb(205, 130,1 58)',
                pointBackgroundColor: 'rgb(255, 255, 255)',
                pointBorderWidth: 10,
                pointHoverRadius: 5,
                pointHoverBackgroundColor: 'rgb(0, 0, 0)',
                pointHoverBorderColor: 'rgba(220, 220, 220,1)',
                pointHoverBorderWidth: 2,
                pointRadius: 1,
                pointHitRadius: 10,
                data: [65, 1],
            },
        ],
    };


    const options = {
        plugins: {
            title: {
                display: true,
                text: "Users Gained between 2016-2020"
            },
            legend: {
                display: false
            }
        }
    }


    return (
        <Box>
            <LineChart
                data={data}
                options={options}
            ></LineChart>
        </Box>
    )
}

export default React.memo(Emr_patient_mrd_vital_graph_sgm);
Emr_patient_mrd_vital_graph_sgm.displayName = "Emr_patient_mrd_vital_graph_sgm";
