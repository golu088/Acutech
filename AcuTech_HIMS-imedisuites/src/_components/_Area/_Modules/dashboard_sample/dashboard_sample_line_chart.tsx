//@ts-ignore
//@ts-nocheck
import React from "react";
import { Line } from "react-chartjs-2";

import {
  Chart as ChartJS,
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale,
  Title,
  Tooltip,
  Legend,
  ChartOptions,
} from "chart.js";
import { Box } from "@mui/joy";
import { IStatistics01 } from "./idashboard_sample";
import { format } from "date-fns";

ChartJS.register(
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale,
  Title,
  Tooltip,
  Legend
);

interface IProps {
  countData: IStatistics01;
}

const Dashboard_sample_line_chart = ({ countData }: IProps) => {
  console.log("countData-", countData);

  const [segmentProp, setSectionProp] = React.useState({
    data: undefined,
    option: undefined,
  });

  React.useEffect(() => {
    const labels = countData?.new_consult?.chart_list.map((row) => {
      const date = new Date(row?.date);
      const formattedDate = format(date, "dd MMM");
      return formattedDate;
    });

    const dataPoints = countData?.new_consult?.chart_list.map(
      (row) => row.count
    );

    console.log("labels-", labels, "----", dataPoints);

    const data = {
      labels: labels,
      datasets: [
        {
          label: null,
          data: dataPoints, // Y-axis data points
          borderColor: "rgb(75, 192, 192)",
          backgroundColor: "rgba(238, 26, 11, 0.2)",
          borderWidth: 2,
          fill: false,
          tension: 0.3, // Smooth curve
        },
      ],
    };

    const options: ChartOptions = {
      responsive: true,
      plugins: {
        legend: { display: false },
        title: { display: false },
        tooltip: {
          displayColors: false,
          callbacks: {
            label: (tooltipItem) => {
              const value = tooltipItem.raw; // Get the data point value
              return `Total: ${value}`; // Custom tooltip label
            },
          },
        },
      },
      scales: {
        // x: {
        //   display: false,
        // },
        // y: {
        //   display: false,
        // },
      },
    };

    setSectionProp({
      data: data,
      option: options,
    });
  }, [countData]);

  // const data = {
  //   labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
  //   datasets: [
  //     {
  //       label: "Sales",
  //       data: [120, 190, 300, 500, 200, 300],
  //       borderColor: "blue",
  //       backgroundColor: "rgba(0, 0, 255, 0.3)",
  //       yAxisID: "y",
  //     },
  //     {
  //       label: "Revenue",
  //       data: [50, 100, 150, 250, 100, 200],
  //       borderColor: "red",
  //       backgroundColor: "rgba(255, 0, 0, 0.3)",
  //       yAxisID: "y1",
  //     },
  //   ],
  // };

  // const options = {
  //   responsive: true,
  //   scales: {
  //     y: {
  //       type: "linear",
  //       position: "left",
  //       title: {
  //         display: true,
  //         text: "Sales",
  //       },
  //     },
  //     y1: {
  //       type: "linear",
  //       position: "right",
  //       title: {
  //         display: true,
  //         text: "Revenue",
  //       },
  //       grid: {
  //         drawOnChartArea: false,
  //       },
  //     },
  //   },
  // };

  return (
    <React.Fragment>
      {segmentProp?.data && segmentProp?.option && (
        <Line
          data={segmentProp?.data}
          options={segmentProp?.option}
          height={"100%"}
        />
      )}
    </React.Fragment>
  );
};

export default React.memo(Dashboard_sample_line_chart);
