//@ts-nocheck
//@ts-ignore
import * as React from 'react'
import {
    Chart as ChartJS,
    Title,
    Tooltip,
    Legend,
    LineElement,
    LinearScale,
    PointElement,
    CategoryScale,
    ChartData
} from 'chart.js';
import { Line } from "react-chartjs-2";

ChartJS.register(
    Title,
    Tooltip,
    Legend,
    LineElement,
    LinearScale,
    PointElement,
    CategoryScale
);

interface IProps {
    data;
    options?: ChartOptions;
}

const LineChart = ({ data, options }: IProps) => {

    const defaultOptions = {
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
        <Line
            style={{
                width: '100%',
                overflow: 'scroll'
            }}
            data={data}
            options={options}
        />
    );
}

export default React.memo(LineChart);
LineChart.displayName = "LineChart";
