import * as React from "react";
import "react-grid-layout/css/styles.css";
import "react-resizable/css/styles.css";
import { Box, Stack, Tooltip, Typography } from "@mui/joy";
import {
  IFdsChartListItem,
  IFdsCountData,
  IFdsDashboardTabDetails,
  IFdsStatistics01,
} from "./ifds_dashboard_section";
import StaticLayoutSet1, {
  IStatic1ColorProps,
  IStatic1OnHandleProps,
  IStaticCardType1,
  StaticCardViewType,
} from "../../../../_Layouts/StaticLayoutSet1";
import { SVG_New_Registration } from "../../../_Svgs/CustomSvg";

import { ChartOptions, ChartData } from "chart.js";
import { format } from "date-fns";
import { Line } from "react-chartjs-2";

import CountUp from "react-countup";
import { useQuery } from "@tanstack/react-query";
import { GetDashboardStatistics01EP } from "@acutech_WEP_GLOBAL/FDS/fds_dashboardWEB/fds_dashboardWEB";
import { toast } from "react-toastify";
import { ICustomLayout } from "../../../../Interface/IDashboard";

interface IChartProps {
  option: ChartOptions<"line">;
  data: ChartData;
}

const CustomCountUp = React.memo(
  ({
    start = 0,
    end,
    duration = 2.75,
    suffix = "+",
    style,
    className = "dashboard-title",
    toolTip,
  }: {
    start?: number;
    end: number;
    duration?: number;
    suffix?: string;
    style?: React.CSSProperties;
    className?: string;
    toolTip?: string;
  }) => (
    <Tooltip title={toolTip} arrow>
      <CountUp
          className={className}
          style={{
            fontWeight: "bold",
            textAlign: "center",
            fontSize: "17px",
            ...style,
          }}
          start={start}
          end={end}
          duration={duration}
          separator=","
          decimals={0}
          decimal=","
          suffix={suffix}
        ></CountUp>
    </Tooltip>
  )
);

interface INewRegProps {
  item: ICustomLayout;
  onHandleSaveButton: ({
    internalControlId,
    flag,
    isHide,
    isPin,
  }: IStatic1OnHandleProps) => void;
  tab_details: IFdsDashboardTabDetails;
  fromDate: Date;
  toDate: Date;
  isMobileOrTablet: boolean;
}

const Fds_dashboard_new_registration_sgm = ({
  item,
  onHandleSaveButton,
  tab_details,
  fromDate,
  toDate,
  isMobileOrTablet,
}: INewRegProps) => {
  const [chartProp, setChartProp] = React.useState<IChartProps>();
  const [colorProp, setColorProp] = React.useState<IStatic1ColorProps>();
  const [viewType, setViewType] = React.useState<StaticCardViewType>();

  const {
    isLoading: isStatisticsLoading,
    error: statisticsError,
    data: statisticsData,
    isFetching: isStatisticsFetching,
    isError: isStatisticsError,
    isRefetching: isStatisticsRefetching,
  } = useQuery<IFdsChartListItem>({
    queryKey: [
      "DashboardDataQuery-Fds_dashboard_new_registration_sgm",
      fromDate,
      toDate,
    ],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      let res = await GetDashboardStatistics01EP(
        fromDate,
        toDate,
        "",
        true,
        0,
        5,
        1
      );
      if (res) {
        if (res?.action !== "success") {
          toast[res?.action as "success"](res?.title);
        }
        return res?.data?.tab_new_registration as IFdsChartListItem;
      } else {
        return {};
      }
    },
  });

  React.useEffect(() => {
    const sortedData = statisticsData?.chart_list
      ?.slice()
      .sort(
        (a: IFdsCountData, b: IFdsCountData) =>
          new Date(a.date).getTime() - new Date(b.date).getTime()
      );

    const labels = sortedData?.map((row) => {
      const date = new Date(row?.date);
      const formattedDate = format(date, "dd MMM yyyy");
      return formattedDate;
    });

    const dataPoints: number[] = sortedData?.map(
      (row) => row.count
    ) as number[];

    const data: ChartData = {
      labels: labels,
      datasets: [
        {
          label: undefined,
          data: dataPoints,
          borderColor: colorProp?.titleColor,
          borderWidth: 2,
          fill: false,
          tension: 0.3,
        },
      ],
    };

    const options: ChartOptions<"line"> = {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        title: { display: false },
        tooltip: {
          displayColors: false,
          callbacks: {
            label: (tooltipItem) => {
              const value = tooltipItem.raw;
              return `Total: ${value}`;
            },
          },
        },
        // datalabels: {
        //   color: "white",
        //   anchor: "center",
        //   align: "center",
        //   backgroundColor: colorProp?.titleColor,
        //   borderRadius: 4,
        //   font: {
        //     size: 11,
        //   },
        //   padding: { top: 2.5, right: 2.5, bottom: 2, left: 2.5 },
        // },
      },
      interaction: {
        mode: "nearest",
        axis: "x",
        intersect: false,
      },
      scales: {
        x: {
          display: false,
        },
        y: {
          display: false,
        },
      },
    };

    setChartProp({
      data: data,
      option: options,
    });
  }, [statisticsData, colorProp]);

  const onHandleColorChange = React.useCallback((color: IStatic1ColorProps) => {
    if (color) {
      setColorProp(color);
    }
  }, []);

  return (
    <Box
      about="Main Box"
      sx={{
        width: "100%",
        height: "100%",
      }}
    >
      <StaticLayoutSet1
        card_type={item?.filter_option?.card_type as IStaticCardType1}
        card_header_title={tab_details?.tab_display_name_2 ?? ""}
        onHandleColorChange={onHandleColorChange}
        isPinned={item?.static === true}
        onHandleSaveButton={(data: IStatic1OnHandleProps) => {
          onHandleSaveButton({
            ...data,
            internalControlId: tab_details?.tab_internal_control_id,
          });
        }}
        onChangeViewType={(vViewType) => {
          if (vViewType) {
            setViewType(vViewType);
            Object.assign(item, { ...item, default_mode: vViewType });
          }
        }}
        topToolBarVisible={!isMobileOrTablet}
      >
        <Stack
          sx={{
            flexDirection: "column",
            width: "100%",
          }}
          spacing={1}
        >
          <Stack
            sx={{
              flexDirection: "column",
            }}
            spacing={2}
          >
            <Stack
              sx={{
                flexDirection: "row",
                justifyContent: "flex-start",
                alignItems: "center",
              }}
            >
              <SVG_New_Registration
                className="dashboard-icon"
                fontColor="#077263"
                height={"40px"}
                width={"40px"}
              />
              <Typography
                className="dashboard-title"
                level="title-lg"
                sx={{
                  marginLeft: "52px",
                  flexGrow: 0,
                  fontWeight: "bold",
                }}
              >
                {item?.title}
              </Typography>
            </Stack>

            <Typography
              sx={{
                fontWeight: "bolder",
                fontSize: "16px",
                lineHeight: 1,
                display: "flex",
                justifyContent: "center",
                alignItems: "flex-start",
              }}
            >
              {tab_details?.columns?.lbl_total_registration
                ?.column_visibility === true && (
                  <React.Fragment>
                    <CustomCountUp
                      end={statisticsData?.total_count ?? 0}
                      suffix=""
                      toolTip={statisticsData?.tooltip_1 ?? "Total"}
                    ></CustomCountUp>
                    <span
                      className="dashboard-title"
                      style={{
                        marginLeft: "4px",
                        marginRight: "4px",
                        marginTop: 0,
                      }}
                    >
                      {"/"}
                    </span>
                  </React.Fragment>
                )}

              {tab_details?.columns?.lbl_todays_registration
                ?.column_visibility === true && (
                  <CustomCountUp
                    end={statisticsData?.todays_count ?? 0}
                    suffix=""
                    toolTip={statisticsData?.tooltip_2 ?? "Today's"}
                    style={{
                      fontSize: "19px",
                      opacity: 0.8,
                      filter: "brightness(1.4)",
                    }}
                  ></CustomCountUp>
                )}
            </Typography>
          </Stack>

          <Stack
            className="draggableCancel"
            sx={{
              maxHeight: "80px",
              width: "100%",
              justifyContent: "center",
              paddingBottom: "15px",
            }}
          >
            {chartProp?.data && chartProp?.option && (
              <Box
                sx={{
                  width: "100%",
                  maxWidth: "100%",
                  overflow: "hidden",
                  height: "100%",
                  paddingt: "2px 5px",
                }}
              >
                <Line
                  className="chart"
                  data={chartProp?.data as ChartData<"line">}
                  options={chartProp?.option}
                  height={"100%"}
                />
              </Box>
            )}
          </Stack>
        </Stack>
      </StaticLayoutSet1>
    </Box>
  );
};

export default React.memo(Fds_dashboard_new_registration_sgm);
Fds_dashboard_new_registration_sgm.displayName =
  "Fds_dashboard_new_registration_sgm";
CustomCountUp.displayName = "CustomCountUp";
