import * as React from "react";
import "react-grid-layout/css/styles.css";
import "react-resizable/css/styles.css";
import "@acutech_appearance/responsive_tabel.css";
import ClearIcon from "@mui/icons-material/Clear";
import {
  Box,
  DialogContent,
  DialogTitle,
  IconButton,
  Modal,
  ModalClose,
  ModalDialog,
  Sheet,
  Stack,
  Table,
  Tooltip,
  Typography,
} from "@mui/joy";
import StaticLayoutSet1, {
  IStatic1ColorProps,
  IStatic1OnHandleProps,
  IStaticCardType1,
  StaticCardViewType,
} from "../../../../_Layouts/StaticLayoutSet1";
import { SVG_Bed, SVG_OPD_Consultation } from "../../../_Svgs/CustomSvg";

import CountUp from "react-countup";
import { GetDashboardStatistics01EP } from "@acutech_WEP_GLOBAL/FDS/fds_dashboardWEB/fds_dashboardWEB";
import { useQuery } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { SxProps } from "@mui/material/styles";
import { ICustomLayout } from "../../../../Interface/IDashboard";
import { colorTealCss } from "@acutech_appearance/customStyle";
import "@acutech_appearance/responsive_tabel_2.css";
import { IHcsBedStatistics01 } from "./ihcs_dashboard";
import { IFdsDashboardTabDetails } from "@acutech_modules/FDS/fds_dashboard/ifds_dashboard_section";
import {
  GetAdmDashboardStatistics01EP,
  GetBedStatistics01EP,
} from "@acutech_WEP_GLOBAL/HCS/hcs_dashboardWEB/hcs_dashboardWEB";
import {
  formatNumberWithPrefix,
  GlobalDateTimeFormat,
  toCapitalizedCase,
} from "@acutech_utils/appConstants";
import Hcs_bed_doughnut_chart from "./chart/hcs_bed_doughnut_chart";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import { format } from "date-fns";

type TransformedFacilityData = {
  facility_name: string;
  [key: string]: string | number;
};

const tableSx: SxProps = {
  borderCollapse: "collapse",
  "& th": {
    backgroundColor: "var(--Main-Header-Background)",
    color: "white",
    minHeight: 0,
    height: "0.5rem",
    fontSize: "12px",
    padding: "3px",
    borderRadius: "0px !important ",
  },
  "& td": {
    height: "unset !important",
  },
};

const TabluarView = React.memo(
  ({
    onHandleColose,
    data,
    total_count,
    total_tooltip,
    from_date = new Date(),
    to_date = new Date(),
  }: {
    onHandleColose: () => void;
    data: TransformedFacilityData[];
    total_count: number;
    total_tooltip: string;
    from_date: Date;
    to_date: Date;
  }) => {
    const [stripe, setStripe] = React.useState("odd");

    const getColumns = React.useMemo((): string[] => {
      const columns = [
        "facility_name",
        ...Object.keys(data[0]).filter((col) => col !== "facility_name"),
      ];
      return columns ?? [];
    }, [data]);

    return (
      <Modal open={true} onClose={onHandleColose}>
        <ModalDialog
          sx={{
            width: { xs: "100%", sm: "unset", padding: "2px 10px" },
            gap: 0,
          }}
          className="draggableCancel"
        >
          <Stack
            direction="row"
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
                sx={{
                  fontSize: "15px",
                  display: "flex",
                  alignItems: "center",
                }}
              >
                {"Total Beds In Hospital"}
                {" - "}
              </Typography>

              <FormLabelAT
                sx={{
                  fontSize: "13px",
                  display: "flex",
                  justifyContent: { xs: "center", sm: "left" },
                  marginLeft: { xs: 0, sm: "5px" },
                }}
              >
                {total_count}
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

          <DialogContent>
            <Sheet
              sx={{
                overflow: " scroll",
                maxWidth: "710px",
                paddingLeft: 1,
                paddingRight: 1,
              }}
            >
              <Table
                className="list_table"
                stickyHeader
                borderAxis="both"
                stripe={stripe}
                sx={tableSx}
              >
                <thead>
                  <tr>
                    <th
                      scope="col"
                      style={{
                        width: "51px",
                      }}
                    >
                      Sl No.
                    </th>
                    {getColumns &&
                      getColumns?.map((x: string) => {
                        return (
                          <th
                            key={x}
                            scope="col"
                            style={{
                              width: x === "facility_name" ? "200px" : "auto",
                              whiteSpace: "normal",
                            }}
                          >
                            {toCapitalizedCase(x?.replace("_", " "))}
                          </th>
                        );
                      })}
                  </tr>
                </thead>
                <tbody>
                  {data &&
                    data?.map((row, index) => (
                      <tr key={index}>
                        <td scope="row" data-label="Sl No.">
                          {index + 1}
                        </td>
                        {getColumns &&
                          getColumns?.map((col) => (
                            <td
                              key={col}
                              scope="row"
                              data-label={toCapitalizedCase(
                                col?.replace("_", " ")
                              )}
                              style={{
                                maxHeight: "20px",
                              }}
                            >
                              {row[col]}
                            </td>
                          ))}
                      </tr>
                    ))}
                </tbody>
              </Table>
            </Sheet>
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

const Hcs_dashboard_beds_sgm = ({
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
  } = useQuery<IHcsBedStatistics01 | undefined>({
    queryKey: ["OPDConsult-GetBedStatistics01EP", fromDate, toDate],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      let res = await GetBedStatistics01EP(fromDate, toDate, "", true, 0, 5, 1);
      if (res) {
        if (res?.action !== "success") {
          toast[res?.action as "success"](res?.title);
        }
        return res?.data as IHcsBedStatistics01;
      } else {
        return {};
      }
    },
  });

  const titleDetails = React.useMemo(() => {
    if (statisticsData) {
      const totalBeds =
        statisticsData &&
        statisticsData?.facility_list?.reduce(
          (sum, item) => sum + item.count,
          0
        );
      const data = {
        total_count: totalBeds,
        tooltip_total: statisticsData?.title?.total_bed_tooltip,
      };

      return data;
    }
  }, [statisticsData]);

  const statisticsDataFacilityWise = React.useMemo<
    TransformedFacilityData[] | undefined
  >(() => {
    if (statisticsData && statisticsData.facility_list) {
      const transformedData: Record<string, TransformedFacilityData> = {};
      const statuses = new Set<string>();

      statisticsData.facility_list.forEach(
        ({ status, facility_name, count }) => {
          const statusKey = status.toLowerCase().replace(/\s+/g, "_");
          statuses.add(statusKey);

          if (!transformedData[facility_name]) {
            transformedData[facility_name] = { facility_name };
          }

          transformedData[facility_name][statusKey] =
            ((transformedData[facility_name][statusKey] as number) || 0) +
            count;
        }
      );

      console.log("statisticsData-bed-", transformedData);

      // Map over the transformed data and ensure all statuses are represented
      const result = Object.values(transformedData).map((entry) => {
        statuses.forEach((status) => {
          if (!(status in entry)) {
            entry[status] = 0; // Ensure missing statuses are set to 0
          }
        });
        return entry;
      });

      return result;
    }
    return undefined; // Return undefined if statisticsData is not available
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
          onHandleColorChange={(colop) => setColorProp(colop)}
          onHandleSaveButton={(data: IStatic1OnHandleProps) => {
            onHandleSaveButton({
              ...data,
              internalControlId: tab_details?.tab_internal_control_id,
            });
          }}
          isToggleVisible={true}
          isFullScreenButtonVisible
          viewFullScreenTooltip="Tabular View"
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
                  <SVG_Bed
                    className="dashboard-icon"
                    fontColor="#077263"
                    height={"22px"}
                    width={"22px"}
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
                    <CustomCountUp
                      end={titleDetails?.total_count ?? 0}
                      suffix=""
                      toolTip={titleDetails?.tooltip_total}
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
                {tab_details?.columns?.lbl_in_use?.column_visibility ===
                  true && (
                  <CustomTypography
                    order={tab_details?.columns?.lbl_in_use?.column_sequence_no}
                    label={
                      tab_details?.columns?.lbl_in_use?.column_display_name_1 ??
                      ""
                    }
                    value={
                      <Stack direction={"row"} gap="5px">
                        <CustomCountUp
                          end={statisticsData?.count_details?.in_use ?? 0}
                          suffix=""
                          toolTip={
                            statisticsData?.count_details?.in_use_tooltip ??
                            "Total"
                          }
                        ></CustomCountUp>
                      </Stack>
                    }
                  ></CustomTypography>
                )}

                {tab_details?.columns?.lbl_available?.column_visibility ===
                  true && (
                  <CustomTypography
                    order={
                      tab_details?.columns?.lbl_available?.column_sequence_no
                    }
                    label={
                      tab_details?.columns?.lbl_available
                        ?.column_display_name_1 ?? ""
                    }
                    value={
                      <Stack direction={"row"} gap="5px">
                        <CustomCountUp
                          end={statisticsData?.count_details?.available ?? 0}
                          suffix=""
                          toolTip={
                            statisticsData?.count_details?.available_tooltip ??
                            "Total"
                          }
                        ></CustomCountUp>
                      </Stack>
                    }
                  ></CustomTypography>
                )}

                {tab_details?.columns?.lbl_under_maintain?.column_visibility ===
                  true && (
                  <CustomTypography
                    order={
                      tab_details?.columns?.lbl_under_maintain
                        ?.column_sequence_no
                    }
                    label={
                      tab_details?.columns?.lbl_under_maintain
                        ?.column_display_name_1 ?? ""
                    }
                    value={
                      <Stack direction={"row"} gap="5px">
                        <CustomCountUp
                          end={
                            statisticsData?.count_details?.under_construction ??
                            0
                          }
                          suffix=""
                          toolTip={
                            statisticsData?.count_details
                              ?.under_construction_tooltip ?? ""
                          }
                        ></CustomCountUp>
                      </Stack>
                    }
                  ></CustomTypography>
                )}

                {tab_details?.columns?.lbl_repair?.column_visibility ===
                  true && (
                  <CustomTypography
                    order={tab_details?.columns?.lbl_repair?.column_sequence_no}
                    label={
                      tab_details?.columns?.lbl_repair?.column_display_name_1 ??
                      ""
                    }
                    value={
                      <Stack direction={"row"} gap="5px">
                        <CustomCountUp
                          end={statisticsData?.count_details?.repair ?? 0}
                          suffix=""
                          toolTip={
                            statisticsData?.count_details?.repair_tooltip ?? ""
                          }
                        ></CustomCountUp>
                      </Stack>
                    }
                  ></CustomTypography>
                )}

                {tab_details?.columns?.lbl_others?.column_visibility ===
                  true && (
                  <CustomTypography
                    order={tab_details?.columns?.lbl_others?.column_sequence_no}
                    label={
                      tab_details?.columns?.lbl_others?.column_display_name_1 ??
                      ""
                    }
                    value={
                      <Stack direction={"row"} gap="5px">
                        <CustomCountUp
                          end={statisticsData?.count_details?.others_count ?? 0}
                          suffix=""
                          toolTip={
                            statisticsData?.count_details?.others_tooltip ?? ""
                          }
                        ></CustomCountUp>
                      </Stack>
                    }
                  ></CustomTypography>
                )}
              </Stack>
            </Stack>
          ) : (
            <Hcs_bed_doughnut_chart
              tab_details={tab_details}
              statisticsData={statisticsData as IHcsBedStatistics01}
              textColor={""}
            ></Hcs_bed_doughnut_chart>
          )}
        </StaticLayoutSet1>
      </Box>

      {segmentProps?.showTabluarView === true && (
        <TabluarView
          onHandleColose={() => {
            setSegmentProps((prev) => ({ ...prev, showTabluarView: false }));
          }}
          data={statisticsDataFacilityWise as TransformedFacilityData[]}
          total_count={titleDetails?.total_count ?? 0}
          total_tooltip={titleDetails?.tooltip_total ?? ""}
          from_date={fromDate}
          to_date={toDate}
        ></TabluarView>
      )}
    </React.Fragment>
  );
};

export default React.memo(Hcs_dashboard_beds_sgm);
Hcs_dashboard_beds_sgm.displayName = "Hcs_dashboard_beds_sgm";

TabluarView.displayName = "TabluarView";
CustomCountUp.displayName = "CustomCountUp";
CustomTypography.displayName = "CustomTypography";
