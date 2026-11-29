import * as React from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ChartOptions,
} from "chart.js";
import { IFdsDashboardTabDetails } from "@acutech_modules/FDS/fds_dashboard/ifds_dashboard_section";
import { IHcsDisStatistics01, IHcsStatistics01 } from "../ihcs_dashboard";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

interface IProps {
  tab_details: IFdsDashboardTabDetails;
  statisticsData: IHcsDisStatistics01;
  textColor: string;
}

const Hcs_dashboard_discharge_stacked_chart = ({
  tab_details,
  textColor,
  statisticsData,
}: IProps) => {
  const data = {
    labels: [
      tab_details?.columns?.lbl_cash?.column_display_name_1,
      tab_details?.columns?.lbl_cashless?.column_display_name_1,
      tab_details?.columns?.lbl_new_admission?.column_display_name_1,
      tab_details?.columns?.lbl_re_admission?.column_display_name_1,
    ],
    datasets: [
      {
        data: [
          statisticsData?.count_details?.todays_cash_count,
          statisticsData?.count_details?.todays_cashless_count,
          statisticsData?.new_discharge?.today_cash_count ?? 0,
          statisticsData?.re_discharge?.today_cash_count,
        ],
        backgroundColor: "#ff9966",
      },
    ],
  };

  const options: ChartOptions<"bar"> = {
    responsive: true,
    plugins: {
      legend: {
        position: "top",
        display: false,
      },
      title: {
        display: false,
      },
    },
    scales: {
      x: {
        stacked: true,
        ticks: {
          color: textColor,
          font: {
            weight: "bold",
            size: 13,
          },
        },
      },
      y: {
        stacked: true,
      },
    },
  };

  return <Bar className="draggableCancel" data={data} options={options} />;
};

export default Hcs_dashboard_discharge_stacked_chart;
Hcs_dashboard_discharge_stacked_chart.displayName =
  "Hcs_dashboard_discharge_stacked_chart";
