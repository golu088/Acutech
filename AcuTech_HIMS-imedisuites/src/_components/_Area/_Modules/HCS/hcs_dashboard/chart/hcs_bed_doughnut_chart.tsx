import * as React from "react";
import { Doughnut } from "react-chartjs-2";
import { IFdsDashboardTabDetails } from "@acutech_modules/FDS/fds_dashboard/ifds_dashboard_section";
import { IHcsBedStatistics01 } from "../ihcs_dashboard";
import { Box } from "@mui/joy";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  ChartOptions,
} from "chart.js";

import ChartDataLabels from "chartjs-plugin-datalabels";
import { formatNumberWithPrefix } from "@acutech_utils/appConstants";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  ChartDataLabels
);

interface IProps {
  tab_details: IFdsDashboardTabDetails;
  statisticsData: IHcsBedStatistics01;
  textColor: string;
}

const Hcs_bed_doughnut_chart = ({
  tab_details,
  textColor,
  statisticsData,
}: IProps) => {
  const data = {
    labels: [
      tab_details?.columns?.lbl_in_use?.column_display_name_1,
      tab_details?.columns?.lbl_available?.column_display_name_1,
      tab_details?.columns?.lbl_under_maintain?.column_display_name_2,
      tab_details?.columns?.lbl_repair?.column_display_name_1,
    ],
    datasets: [
      {
        data: [
          statisticsData?.count_details?.in_use,
          statisticsData?.count_details?.available,
          statisticsData?.count_details?.under_construction,
          statisticsData?.count_details?.repair,
        ],
        backgroundColor: [
          "rgb(242,165,152)",
          "rgb(255,232,157)",
          "rgb(243, 227, 7)",
          "rgb(122,231,125)",
          "rgb(195,233,151)",
        ],
        hoverBackgroundColor: ["#FF6384", "#36A2EB", "#FFCE56"],
      },
    ],
  };

  const options: ChartOptions<"doughnut"> = {
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "left",
        display: true,
      },
      datalabels: {
        color: "black",
        font: {
          weight: "bold",
        },
        formatter: (value, ctx) => {
          return value < 1 ? "" : formatNumberWithPrefix(value ?? 0);
        },
      },
    },
  };

  return <Doughnut className="draggableCancel" data={data} options={options} />;
};

export default Hcs_bed_doughnut_chart;
Hcs_bed_doughnut_chart.displayName = "hcs_bed_doughnut_chart";
