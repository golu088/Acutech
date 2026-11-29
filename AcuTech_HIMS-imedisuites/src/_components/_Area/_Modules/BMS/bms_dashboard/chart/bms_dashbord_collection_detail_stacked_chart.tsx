import React from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  LogarithmicScale,
  ChartOptions,
} from "chart.js";
import ChartDataLabels from "chartjs-plugin-datalabels";

import { ChartData } from "chart.js";
import { CircularProgress, Stack } from "@mui/joy";
import { ICollectionData } from "../ibms_dashboard";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ChartDataLabels,
  LogarithmicScale
);

interface VerticalBarChartProps {
  data: ICollectionData[] | undefined;
}

const Bms_dashbord_collection_detail_stacked_chart: React.FC<VerticalBarChartProps> = ({
  data,
}) => {
  const chartData:
    | ChartData<"bar", (number | [number, number] | null)[], unknown>
    | undefined = React.useMemo(() => {
    const groupedData =
      data &&
      data?.reduce(
        (
          acc,
          { receipt_mode, billing_category_display_name, total_receipt_amount }
        ) => {
          if (
            billing_category_display_name &&
            !acc[billing_category_display_name]
          )
            acc[billing_category_display_name] = {};

          if (billing_category_display_name && receipt_mode) {
            acc[billing_category_display_name][receipt_mode] =
              (acc[billing_category_display_name][receipt_mode] || 0) +
              (total_receipt_amount ?? 0);
          }

          return acc;
        },
        {} as Record<string, Record<string, number>>
      );

    if (groupedData) {
      const billTypes = Object.keys(groupedData);
      const customerTypes = Array.from(
        new Set(data.map((d) => d.receipt_mode))
      );

      const vChartData: ChartData<
        "bar",
        (number | [number, number] | null)[],
        unknown
      > = {
        labels: billTypes,
        datasets:
          customerTypes &&
          customerTypes?.map((customer) => ({
            label: customer,
            data: billTypes.map(
              (bill) => groupedData[bill][customer ?? ""] || 0
            ),
            backgroundColor:
              customer === "Cash"
                ? "rgb(122,231,125)"
                : customer === "UPI"
                ? "rgb(243, 105, 7)"
                : customer === "Cheque"
                ? "rgb(173, 216, 230)"
                : customer === "Debit Card"
                ? "rgb(255, 165, 0)"
                : customer === "Credit Card"
                ? "rgb(255, 192, 203)"
                : "rgb(243, 227, 7)",
          })),
      };

      return vChartData;
    }

    return undefined;
  }, [data]);

  const options: ChartOptions<"bar"> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: "top" },
      title: { display: false },
      datalabels: {
        color: "black",
        font: {
          size: 10,
          weight: "bold",
        },
        formatter: (value: number) => {
          return value < 1 ? "" : value;
        },
      },
    },

    scales: {
      y: {
        type: "logarithmic",
        ticks: {
          callback: (values) => {
            const value = Number(values);
            if (value >= 10_00_00_000)
              return (value / 10_00_00_000).toFixed(1) + "B";
            if (value >= 1_00_00_000)
              return (value / 1_00_00_000).toFixed(1) + "Cr";
            if (value >= 1_00_000) return (value / 1_00_000).toFixed(1) + "L";
            if (value >= 1_000) return (value / 1_000).toFixed(1) + "K";
            return value;
          },
        },
      },
    },
  };

  console.log("chartData-", chartData);

  return (
    <React.Fragment>
      {chartData ? (
        <Bar
          data={
            chartData as ChartData<
              "bar",
              (number | [number, number] | null)[],
              unknown
            >
          }
          options={options}
        />
      ) : (
        <Stack
          sx={{
            justifyContent: "center",
            height: "100%",
            alignItems: "center",
          }}
        >
          <CircularProgress
            size="sm"
            sx={{
              alignSelf: "center",
            }}
          ></CircularProgress>
        </Stack>
      )}
    </React.Fragment>
  );
};

export default Bms_dashbord_collection_detail_stacked_chart;
