import * as React from "react";
import "react-grid-layout/css/styles.css";
import "react-resizable/css/styles.css";
import "@acutech_appearance/responsive_tabel_2.css";
import { Box, Stack, Tooltip, Typography } from "@mui/joy";

import StaticLayoutSet1, {
  IStatic1ColorProps,
  IStatic1OnHandleProps,
  IStaticCardType1,
  StaticCardViewType,
} from "../../../../_Layouts/StaticLayoutSet1";
import { SVG_Invoice, SVG_OPD_Consultation } from "../../../_Svgs/CustomSvg";

import CountUp from "react-countup";
import { GetDashboardStatistics01EP } from "@acutech_WEP_GLOBAL/FDS/fds_dashboardWEB/fds_dashboardWEB";
import { useQuery } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { SxProps } from "@mui/material/styles";
import { ICustomLayout } from "../../../../Interface/IDashboard";
import "@acutech_appearance/responsive_tabel_2.css";
import { IFdsDashboardTabDetails } from "@acutech_modules/FDS/fds_dashboard/ifds_dashboard_section";
import { getDashboardOPDBillDetailEP } from "@acutech_WEP_GLOBAL/BMS/bms_dashboardWEB/bms_dashboardWEB";
import { IOPDBillingAmtDetails } from "./ibms_dashboard";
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
          prefix="₹"
          formattingFn={(num: number) => "₹ " + formatNumberWithPrefix(num)}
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
            minWidth: "154px",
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

const Bms_dashboard_opd_bill_amt = ({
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
  } = useQuery<IOPDBillingAmtDetails | undefined>({
    queryKey: [
      "OPDConsult-GetDashboardStatistics01-DashBoard",
      fromDate,
      toDate,
    ],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      let res = await getDashboardOPDBillDetailEP(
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
        return res?.data as IOPDBillingAmtDetails;
      } else {
        return {};
      }
    },
  });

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
              {tab_details?.tab_display_name_1 &&
                tab_details?.tab_display_name_1 !== "" && (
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
                      <SVG_Invoice
                        className="dashboard-icon"
                        fontColor="#077263"
                        height={"22px"}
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
                      </Typography>
                    </Stack>
                  </Stack>
                )}

              <Stack
                sx={{
                  flexGrow: 1,
                  "& .dashboard-title": {
                    margin: "0px !important",
                  },
                  justifyContent: "space-between",
                }}
              >
                {tab_details?.columns?.lbl_consultaion_amt
                  ?.column_visibility === true && (
                  <CustomTypography
                    order={
                      tab_details?.columns?.lbl_consultaion_amt
                        ?.column_sequence_no
                    }
                    label={
                      tab_details?.columns?.lbl_consultaion_amt
                        ?.column_display_name_1 ?? ""
                    }
                    value={
                      <Stack direction={"row"} gap="5px">
                        <CustomCountUp
                          end={statisticsData?.consultation_amount ?? 0}
                          suffix=""
                          toolTip={
                            tab_details?.columns?.lbl_consultaion_amt
                              ?.column_tool_tip ?? ""
                          }
                        ></CustomCountUp>
                      </Stack>
                    }
                  ></CustomTypography>
                )}

                {tab_details?.columns?.lbl_pathology_amt?.column_visibility ===
                  true && (
                  <CustomTypography
                    order={
                      tab_details?.columns?.lbl_pathology_amt
                        ?.column_sequence_no
                    }
                    label={
                      tab_details?.columns?.lbl_pathology_amt
                        ?.column_display_name_1 ?? ""
                    }
                    value={
                      <Stack direction={"row"} gap="5px">
                        <CustomCountUp
                          end={statisticsData?.pathology_amount ?? 0}
                          suffix=""
                          toolTip={
                            tab_details?.columns?.lbl_pathology_amt
                              ?.column_tool_tip ?? ""
                          }
                        ></CustomCountUp>
                      </Stack>
                    }
                  ></CustomTypography>
                )}

                {tab_details?.columns?.lbl_radiology_amt?.column_visibility ===
                  true && (
                  <CustomTypography
                    order={
                      tab_details?.columns?.lbl_radiology_amt
                        ?.column_sequence_no
                    }
                    label={
                      tab_details?.columns?.lbl_radiology_amt
                        ?.column_display_name_1 ?? ""
                    }
                    value={
                      <Stack direction={"row"} gap="5px">
                        <CustomCountUp
                          end={statisticsData?.radiology_amount ?? 0}
                          suffix=""
                          toolTip={
                            tab_details?.columns?.lbl_radiology_amt
                              ?.column_tool_tip ?? ""
                          }
                        ></CustomCountUp>
                      </Stack>
                    }
                  ></CustomTypography>
                )}

                {tab_details?.columns?.lbl_other_amt?.column_visibility ===
                  true && (
                  <CustomTypography
                    order={
                      tab_details?.columns?.lbl_other_amt?.column_sequence_no
                    }
                    label={
                      tab_details?.columns?.lbl_other_amt
                        ?.column_display_name_1 ?? ""
                    }
                    value={
                      <Stack direction={"row"} gap="5px">
                        <CustomCountUp
                          end={statisticsData?.other_amount ?? 0}
                          suffix=""
                          toolTip={
                            tab_details?.columns?.lbl_other_amt
                              ?.column_tool_tip ?? ""
                          }
                        ></CustomCountUp>
                      </Stack>
                    }
                  ></CustomTypography>
                )}

                {tab_details?.columns?.lbl_opd_total?.column_visibility ===
                  true && (
                  <CustomTypography
                    order={
                      tab_details?.columns?.lbl_opd_total?.column_sequence_no
                    }
                    label={
                      tab_details?.columns?.lbl_opd_total
                        ?.column_display_name_1 ?? ""
                    }
                    value={
                      <Stack direction={"row"} gap="5px">
                        <CustomCountUp
                          end={statisticsData?.opd_amount ?? 0}
                          suffix=""
                          toolTip={
                            tab_details?.columns?.lbl_opd_total
                              ?.column_tool_tip ?? ""
                          }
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

export default React.memo(Bms_dashboard_opd_bill_amt);
Bms_dashboard_opd_bill_amt.displayName = "Bms_dashboard_opd_bill_amt";
CustomCountUp.displayName = "CustomCountUp";
CustomTypography.displayName = "CustomTypography";
