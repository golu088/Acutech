import * as React from "react";
import "react-grid-layout/css/styles.css";
import "react-resizable/css/styles.css";
import "@acutech_appearance/responsive_tabel_2.css";
import {
  Box,
  DialogContent,
  DialogTitle,
  Modal,
  ModalClose,
  ModalDialog,
  Stack,
  Table,
  Tooltip,
  Typography,
} from "@mui/joy";
import {
  IFdsDashboardTabDetails,
  IFdsStatistics01,
} from "./ifds_dashboard_section";
import StaticLayoutSet1, {
  IStatic1ColorProps,
  IStatic1OnHandleProps,
  IStaticCardType1,
  StaticCardViewType,
} from "../../../../_Layouts/StaticLayoutSet1";
import { SVG_OPD_Consultation } from "../../../_Svgs/CustomSvg";

import CountUp from "react-countup";
import { GetDashboardStatistics01EP } from "@acutech_WEP_GLOBAL/FDS/fds_dashboardWEB/fds_dashboardWEB";
import { useQuery } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { SxProps } from "@mui/material/styles";
import { ICustomLayout } from "../../../../Interface/IDashboard";
import { colorTealCss } from "@acutech_appearance/customStyle";
import "@acutech_appearance/responsive_tabel_2.css";
import { formatNumberWithPrefix } from "@acutech_utils/appConstants";

const CustomCountUp = React.memo(
  ({
    start = 0,
    end,
    duration = 1.9,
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
            fontSize: "14px",
            ...style,
          }}
          start={start}
          end={end}
          duration={duration}
          separator=","
          decimals={0}
          decimal=","
          suffix={suffix}
          formattingFn={(num: number) => formatNumberWithPrefix(num)}
        ></CountUp>
     
    </Tooltip>
  )
);

const CustomTypography = React.memo(
  ({
    label,
    value,
    sxLabel,
    sxValue,
    order,
  }: {
    label: string;
    value: string | React.ReactNode;
    sxLabel?: SxProps;
    sxValue?: SxProps;
    order: number;
  }) => {
    return (
      <Stack
        direction={"row"}
        sx={{
          "& .dashboard-title": {
            textAlign: "left !important",
          },
          marginLeft: "10px",
          order: order,
        }}
      >
        <Typography
          className="dashboard-title"
          sx={{
            minWidth: "142px",
            fontWeight: "500",
            fontSize: "14px",
            ...sxLabel,
          }}
        >
          {label}
        </Typography>
        <Typography className="dashboard-title" sx={{ minWidth: "10px" }}>
          :
        </Typography>
        <Typography
          className="dashboard-title"
          component="div"
          sx={{
            fontWeight: "bold",
            ...sxValue,
            width: "100%",
            marginLeft: "5px",
          }}
        >
          {value}
        </Typography>
      </Stack>
    );
  }
);

const Fds_dashboard_opd_consultation_sgm = ({
  item,
  onHandleSaveButton,
  tab_details,
  fromDate,
  toDate,
  isMobileOrTablet,
}: {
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
}) => {
  const [viewType, setViewType] = React.useState<StaticCardViewType>();
  const [colorProp, setColorProp] = React.useState<IStatic1ColorProps>();

  const [segmentProps, setSegmentProps] = React.useState({
    showTabluarView: false,
  });

  const {
    isLoading: isStatisticsLoading,
    error: statisticsError,
    data: statisticsData,
    isFetching: isStatisticsFetching,
    isError: isStatisticsError,
    isRefetching: isStatisticsRefetching,
  } = useQuery<IFdsStatistics01 | undefined>({
    queryKey: [
      "Fds_dashboard_opd_consultation_sgm-GetDashboardStatistics01-DashBoard",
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
        return res?.data as IFdsStatistics01;
      } else {
        return {};
      }
    },
  });

  console.log("statisticsData-opd", statisticsData);

  const titleDetails = React.useMemo(() => {
    if (statisticsData) {
      const totalCount =
        Number(statisticsData?.tab_new_consultation?.total_count ?? 0) +
        Number(statisticsData?.tab_revisit_consultation?.total_count ?? 0);

      const todayCount =
        Number(statisticsData?.tab_new_consultation?.todays_count ?? 0) +
        Number(statisticsData?.tab_revisit_consultation?.todays_count ?? 0);

      const data = {
        total_count: totalCount,
        today_count: todayCount,
        tooltip_total: statisticsData?.title?.total_consultation_tooltip,
        tooltip_today: statisticsData?.title?.todays_total_consult_tooltip,
      };

      return data;
    }
  }, [statisticsData]);

  const todaysStyle: React.CSSProperties = {
    fontSize: "18px",
    opacity: 0.8,
    filter: "brightness(1.4)",
  };

  return (
    <React.Fragment>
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
          isPinned={item?.static === true}
          defaultViewType={tab_details?.tab_default_mode as "STATICALLY"}
          onHandleColorChange={(colop) => setColorProp(colop)}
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
          onClickFullScreen={() => {
            setSegmentProps((prev) => ({ ...prev, showTabluarView: true }));
          }}
          topToolBarVisible={!isMobileOrTablet}
        >
          {viewType === "STATICALLY" ? (
            <Stack
              height={"90%"}
              sx={{
                flexDirection: "column",
                width: "100%",
                flex: "1 1 auto",
              }}
              spacing={1}
            >
              <Stack
                sx={{
                  flexDirection: "row",
                  flex: "1 1 auto",
                  flexGrow: 1,
                }}
              >
                <Stack
                  sx={{
                    flexDirection: "row",
                    justifyContent: "space-around",
                    alignItems: "center",
                    flexGrow: 0,
                    gap: "10px",
                  }}
                >
                  <SVG_OPD_Consultation
                    className="dashboard-icon"
                    fontColor="#077263"
                    height={"25px"}
                    width={"25px"}
                  />
                  <Typography
                    component="div"
                    className="dashboard-title"
                    sx={{
                      marginTop: "5px",
                      fontWeight: "bold",
                    }}
                    level="title-md"
                  >
                    {item?.title}
                    <span
                      style={{
                        marginLeft: "9px",
                        marginRight: "9px",
                        color: "inherit",
                      }}
                    >
                      {"-"}
                    </span>
                  </Typography>
                </Stack>

                <Stack
                  sx={{
                    marginTop: "5px",
                    justifyContent: "center",
                    flexGrow: 1,
                  }}
                >
                  <Typography
                    sx={{
                      fontWeight: "bolder",
                      fontSize: "16px",
                      lineHeight: 1,
                      display: "flex",
                      justifyContent: "flex-start",
                      alignItems: "flex-start",
                    }}
                  >
                    {tab_details?.columns?.lbl_total_consult
                      ?.column_visibility === true && (
                      <React.Fragment>
                        <CustomCountUp
                          end={titleDetails?.total_count ?? 0}
                          suffix=""
                          toolTip={titleDetails?.tooltip_total}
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

                    <CustomCountUp
                      end={titleDetails?.today_count ?? 0}
                      suffix=""
                      toolTip={titleDetails?.tooltip_today}
                      style={{
                        fontSize: "17px",
                        opacity: 0.8,
                        filter: "brightness(1.4)",
                      }}
                    ></CustomCountUp>
                  </Typography>
                </Stack>
              </Stack>

              <Stack
                about="Pradum"
                sx={{
                  flexGrow: 1,
                  "& .dashboard-title": {
                    margin: "0px !important",
                  },
                  justifyContent: "space-between",
                }}
              >
                {tab_details?.columns?.lbl_new_consultation
                  ?.column_visibility === true && (
                  <CustomTypography
                    order={
                      tab_details?.columns?.lbl_new_consultation
                        ?.column_sequence_no
                    }
                    label={
                      tab_details?.columns?.lbl_new_consultation
                        ?.column_display_name_1 ?? ""
                    }
                    value={
                      <Stack direction={"row"} gap="5px">
                        <CustomCountUp
                          end={
                            statisticsData?.tab_new_consultation
                              ?.todays_count ?? 0
                          }
                          suffix=""
                          toolTip={
                            statisticsData?.tab_new_consultation?.tooltip_2 ??
                            "Today's"
                          }
                        ></CustomCountUp>
                      </Stack>
                    }
                  ></CustomTypography>
                )}

                {tab_details?.columns?.lbl_revisit_consultation
                  ?.column_visibility === true && (
                  <CustomTypography
                    order={
                      tab_details?.columns?.lbl_revisit_consultation
                        ?.column_sequence_no
                    }
                    label={
                      tab_details?.columns?.lbl_revisit_consultation
                        ?.column_display_name_1 ?? ""
                    }
                    value={
                      <Stack direction={"row"} gap="5px">
                        <CustomCountUp
                          end={
                            statisticsData?.tab_revisit_consultation
                              ?.todays_count ?? 0
                          }
                          suffix=""
                          toolTip={
                            statisticsData?.tab_revisit_consultation
                              ?.tooltip_2 ?? "Today's"
                          }
                        ></CustomCountUp>
                      </Stack>
                    }
                  ></CustomTypography>
                )}

                {tab_details?.columns?.lbl_total_cabin?.column_visibility ===
                  true && (
                  <CustomTypography
                    order={
                      tab_details?.columns?.lbl_total_cabin?.column_sequence_no
                    }
                    label={
                      tab_details?.columns?.lbl_total_cabin
                        ?.column_display_name_1 ?? ""
                    }
                    value={
                      <Stack direction={"row"} gap="5px">
                        <CustomCountUp
                          end={statisticsData?.tab_cabin?.total_cabin ?? 0}
                          suffix=""
                        ></CustomCountUp>
                      </Stack>
                    }
                  ></CustomTypography>
                )}

                {tab_details?.columns?.lbl_cabin_in_use?.column_visibility ===
                  true && (
                  <CustomTypography
                    order={
                      tab_details?.columns?.lbl_cabin_in_use?.column_sequence_no
                    }
                    label={
                      tab_details?.columns?.lbl_cabin_in_use
                        ?.column_display_name_1 ?? ""
                    }
                    value={
                      <Stack direction={"row"} gap="5px">
                        <CustomCountUp
                          end={statisticsData?.tab_cabin?.cabin_in_use ?? 0}
                          suffix=""
                        ></CustomCountUp>
                      </Stack>
                    }
                  ></CustomTypography>
                )}
              </Stack>
            </Stack>
          ) : (
            <React.Fragment></React.Fragment>
          )}
        </StaticLayoutSet1>
      </Box>
    </React.Fragment>
  );
};

export default React.memo(Fds_dashboard_opd_consultation_sgm);
Fds_dashboard_opd_consultation_sgm.displayName =
  "Fds_dashboard_opd_consultation_sgm";
CustomCountUp.displayName = "CustomCountUp";
CustomTypography.displayName = "CustomTypography";
