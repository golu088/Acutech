import * as React from "react";
import "react-grid-layout/css/styles.css";
import "react-resizable/css/styles.css";
import {
  Box,
  DialogContent,
  DialogTitle,
  Divider,
  IconButton,
  ListDivider,
  Modal,
  ModalClose,
  ModalDialog,
  Stack,
  Table,
  Tooltip,
  Typography,
} from "@mui/joy";
import ClearIcon from "@mui/icons-material/Clear";

import StaticLayoutSet1, {
  IStatic1ColorProps,
  IStatic1OnHandleProps,
  IStaticCardType1,
  StaticCardViewType,
} from "../../../../_Layouts/StaticLayoutSet1";
import {
  SVG_Admission,
  SVG_Discharge,
  SVG_OPD_Consultation,
} from "../../../_Svgs/CustomSvg";
import CountUp from "react-countup";
import "@acutech_appearance/responsive_tabel_2.css";
import { useQuery } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { SxProps } from "@mui/material/styles";
import { ICustomLayout } from "../../../../Interface/IDashboard";
import { colorTealCss } from "@acutech_appearance/customStyle";
import { IFdsDashboardTabDetails } from "@acutech_modules/FDS/fds_dashboard/ifds_dashboard_section";
import { IHcsDisStatistics01 } from "./ihcs_dashboard";
import {
  GetAdmDashboardStatistics01EP,
  GetDischargeDashboardEP,
} from "@acutech_WEP_GLOBAL/HCS/hcs_dashboardWEB/hcs_dashboardWEB";
import Hcs_dashboard_admission_tabular_view from "./hcs_dashboard_admission_tabular_view";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import {
  formatNumberWithPrefix,
  GlobalDateTimeFormat,
} from "@acutech_utils/appConstants";
import { format } from "date-fns";
import Hcs_dashboard_discharge_stacked_chart from "./chart/hcs_dashboard_discharge_stacked_chart";
import Hcs_dashboard_discharge_tabular_view from "./hcs_dashboard_discharge_tabular_view";

const TabluarViewPopup = React.memo(
  ({
    onHandleColose,
    tab_details,
    today_count,
    from_date = new Date(),
    to_date = new Date(),
  }: {
    onHandleColose: () => void;
    tab_details: IFdsDashboardTabDetails;
    today_count: number | undefined;
    from_date?: Date;
    to_date?: Date;
  }) => {
    const [totalAdmission, setTotalAdmission] = React.useState<number>();

    const onHandleChnageAdmCount = React.useCallback((totalAdm: number) => {
      setTotalAdmission(totalAdm ?? 0);
    }, []);

    return (
      <Modal open={true} onClose={onHandleColose}>
        <ModalDialog
          sx={{
            gap: 0,
            padding: "2px 10px",
          }}
        >
          <Stack
            className="draggableCancel"
            direction={"row"}
            justifyContent={"space-between"}
            sx={{
              flexDirection: { xs: "column", sm: "row" },
            }}
          >
            <Stack
              sx={{
                flexDirection: "row",
                columnGap: "5px",
              }}
            >
              <Typography
                title={
                  tab_details?.columns?.lbl_total_number_of_discharge
                    ?.column_tool_tip ?? ""
                }
                sx={{
                  fontSize: "15px",
                  display: "flex",
                  alignItems: "center",
                }}
              >
                {
                  tab_details?.columns?.lbl_total_number_of_discharge
                    ?.column_display_name_1
                }
                {" - "}
              </Typography>

              <FormLabelAT
                sx={{
                  fontSize: "13px",
                  display: "flex",
                  marginLeft: { xs: 0, sm: "5px" },
                }}
              >
                {today_count ?? 0}
              </FormLabelAT>
            </Stack>

            <Stack
              direction={"row"}
              spacing={2}
              sx={{
                justifyContent: "space-between",
              }}
            >
              <FormLabelAT>
                {format(from_date, GlobalDateTimeFormat())}
              </FormLabelAT>
              <IconButton size="sm" onClick={onHandleColose}>
                <ClearIcon />
              </IconButton>
            </Stack>
          </Stack>

          <ListDivider inset="gutter"></ListDivider>

          <DialogContent
            sx={{
              maxHeight: "70vh",
              overflow: "hidden",
              width: { xs: "100%", sm: "unset", lg: "570px" },
            }}
            className="draggableCancel"
          >
            <Hcs_dashboard_discharge_tabular_view
              tab_details={tab_details}
              onHandleChnageAdmCount={onHandleChnageAdmCount}
              fromDate={from_date}
              toDate={to_date}
            ></Hcs_dashboard_discharge_tabular_view>
          </DialogContent>
        </ModalDialog>
      </Modal>
    );
  }
);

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
    sxColun,
    sxContainer,
    order,
  }: {
    label: string;
    value: string | React.ReactNode;
    sxLabel?: SxProps;
    sxValue?: SxProps;
    sxColun?: SxProps;
    sxContainer?: SxProps;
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
          ...sxContainer,
        }}
      >
        <Typography
          className="dashboard-title"
          sx={{
            minWidth: "122px",
            fontWeight: "500",
            fontSize: "14px",
            ...sxLabel,
          }}
        >
          {label}
        </Typography>
        <Typography
          className="dashboard-title"
          sx={{ minWidth: "10px", ...sxColun }}
        >
          :
        </Typography>
        <Typography
          className="dashboard-title"
          sx={{
            fontWeight: "bold",
            ...sxValue,
            width: "100%",
            marginLeft: "5px",
          }}
          component="div"
        >
          {value}
        </Typography>
      </Stack>
    );
  }
);

const Hcs_dashboard_discharge_sgm = ({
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
  } = useQuery<IHcsDisStatistics01 | undefined>({
    queryKey: ["OPDConsult-GetDischargeDashboardEP", fromDate, toDate],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      let res = await GetDischargeDashboardEP(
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
        return res?.data as IHcsDisStatistics01;
      } else {
        return {};
      }
    },
  });

  const titleDetails = React.useMemo(() => {
    if (statisticsData) {
      const totalCount =
        Number(statisticsData?.new_discharge?.total_count ?? 0) +
        Number(statisticsData?.re_discharge?.total_count ?? 0);

      const todayCount =
        Number(statisticsData?.new_discharge?.todays_count ?? 0) +
        Number(statisticsData?.re_discharge?.todays_count ?? 0);

      const data = {
        total_count: totalCount,
        today_count: todayCount,
        total_tooltip: statisticsData?.title?.total_discharge_tooltip,
        today_tooltip: statisticsData?.title?.todays_total_discharge_tooltip,
      };

      return data;
    }
  }, [statisticsData]);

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
          onHandleSaveButton={(data: IStatic1OnHandleProps) => {
            onHandleSaveButton({
              ...data,
              internalControlId: tab_details?.tab_internal_control_id,
            });
          }}
          isToggleVisible={true}
          isFullScreenButtonVisible
          viewFullScreenTooltip="Tabular View"
          onHandleColorChange={(colop) => setColorProp(colop)}
          onChangeViewType={(vViewType) => {
            if (vViewType) {
              setViewType(vViewType);
              Object.assign(item, { ...item, default_mode: vViewType });
            }
          }}
          onClickFullScreen={() => {
            setSegmentProps((prev) => ({ ...prev, showTabluarView: true }));
          }}
          isHideButtonVisible={!isMobileOrTablet}
          isPinButtonVisible={!isMobileOrTablet}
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
                  <SVG_Discharge
                    className="dashboard-icon"
                    fontColor="#077263"
                    height={"25px"}
                    width={"25px"}
                  />
                  <Typography
                    className="dashboard-title"
                    sx={{
                      marginTop: "5px",
                      fontWeight: "bold",
                    }}
                    level="title-md"
                    component="div"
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
                    {tab_details?.columns?.lbl_total_dis_count
                      ?.column_visibility === true && (
                      <React.Fragment>
                        <CustomCountUp
                          end={titleDetails?.total_count ?? 0}
                          suffix=""
                          toolTip={titleDetails?.total_tooltip}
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
                      toolTip={titleDetails?.today_tooltip}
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
                sx={{
                  flexGrow: 1,
                  "& .dashboard-title": {
                    margin: "0px !important",
                  },
                  justifyContent: "space-between",
                }}
              >
                <Stack>
                  {tab_details?.columns?.lbl_cash?.column_visibility ===
                    true && (
                    <CustomTypography
                      order={tab_details?.columns?.lbl_cash?.column_sequence_no}
                      label={
                        tab_details?.columns?.lbl_cash?.column_display_name_1 ??
                        ""
                      }
                      value={
                        <CustomCountUp
                          end={
                            statisticsData?.count_details?.todays_cash_count ??
                            0
                          }
                          suffix=""
                          toolTip={"Today's Cash"}
                        ></CustomCountUp>
                      }
                    ></CustomTypography>
                  )}

                  {tab_details?.columns?.lbl_cashless?.column_visibility ===
                    true && (
                    <CustomTypography
                      order={
                        tab_details?.columns?.lbl_cashless?.column_sequence_no
                      }
                      label={
                        tab_details?.columns?.lbl_cashless
                          ?.column_display_name_1 ?? ""
                      }
                      value={
                        <CustomCountUp
                          end={
                            statisticsData?.count_details
                              ?.todays_cashless_count ?? 0
                          }
                          suffix=""
                          toolTip={"Today's Cashless"}
                        ></CustomCountUp>
                      }
                    ></CustomTypography>
                  )}
                </Stack>

                <Stack>
                  {tab_details?.columns?.lbl_new_discharge
                    ?.column_visibility === true && (
                    <CustomTypography
                      order={
                        tab_details?.columns?.lbl_new_discharge
                          ?.column_sequence_no
                      }
                      label={
                        tab_details?.columns?.lbl_new_discharge
                          ?.column_display_name_1 ?? ""
                      }
                      value={
                        <CustomCountUp
                          end={statisticsData?.new_discharge?.todays_count ?? 0}
                          suffix=""
                          toolTip={
                            statisticsData?.new_discharge?.tooltip_2 ??
                            "Today's"
                          }
                        ></CustomCountUp>
                      }
                    ></CustomTypography>
                  )}

                  {tab_details?.columns?.lbl_re_visit_discharge
                    ?.column_visibility === true && (
                    <CustomTypography
                      order={
                        tab_details?.columns?.lbl_re_visit_discharge
                          ?.column_sequence_no
                      }
                      label={
                        tab_details?.columns?.lbl_re_visit_discharge
                          ?.column_display_name_1 ?? ""
                      }
                      value={
                        <CustomCountUp
                          end={statisticsData?.re_discharge?.todays_count ?? 0}
                          suffix=""
                          toolTip={
                            statisticsData?.re_discharge?.tooltip_1 ?? "Total"
                          }
                        ></CustomCountUp>
                      }
                    ></CustomTypography>
                  )}
                </Stack>
              </Stack>
            </Stack>
          ) : (
            <Hcs_dashboard_discharge_stacked_chart
              tab_details={tab_details}
              textColor={colorProp?.titleColor ?? "black"}
              statisticsData={statisticsData as IHcsDisStatistics01}
            ></Hcs_dashboard_discharge_stacked_chart>
          )}
        </StaticLayoutSet1>
      </Box>

      {segmentProps?.showTabluarView === true && (
        <TabluarViewPopup
          onHandleColose={() => {
            setSegmentProps((prev) => ({ ...prev, showTabluarView: false }));
          }}
          today_count={titleDetails?.today_count}
          tab_details={tab_details}
          from_date={fromDate}
          to_date={toDate}
        ></TabluarViewPopup>
      )}
    </React.Fragment>
  );
};

export default React.memo(Hcs_dashboard_discharge_sgm);
Hcs_dashboard_discharge_sgm.displayName = "Hcs_dashboard_discharge_sgm";
TabluarViewPopup.displayName = "TabluarViewPopup";
CustomCountUp.displayName = "CustomCountUp";
CustomTypography.displayName = "CustomTypography";
