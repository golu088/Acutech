import * as React from "react";
import { IFdsDashboardTabDetails } from "@acutech_modules/FDS/fds_dashboard/ifds_dashboard_section";
import StaticLayoutSet1, {
  IStatic1ColorProps,
  IStatic1OnHandleProps,
  IStaticCardType1,
  StaticCardViewType,
} from "../../../../_Layouts/StaticLayoutSet1";
import { ICustomLayout } from "../../../../Interface/IDashboard";
import { useQuery } from "@tanstack/react-query";
import { Box, CircularProgress, Stack, Table, Typography } from "@mui/joy";
import { SVG_Admission, SVG_Collection } from "../../../_Svgs/CustomSvg";
import { getCollectionDetailEP } from "@acutech_WEP_GLOBAL/BMS/bms_dashboardWEB/bms_dashboardWEB";
import {
  formatNumberWithPrefix,
  numberToMoney,
} from "@acutech_utils/appConstants";
import Bms_dashbord_collection_detail_stacked_chart from "./chart/bms_dashbord_collection_detail_stacked_chart";
import { ICollectionData } from "./ibms_dashboard";
import { SxProps, Tooltip } from "@mui/material";
import CountUp from "react-countup";
const customAlignStyle: React.CSSProperties = {
  textAlign: "end",
  paddingRight: "6px",
  fontSize: "11.5px",
};
type GroupedData = Record<string, Record<string, number>>;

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
          formattingFn={(num: number) => "₹ " + formatNumberWithPrefix(num)}
        ></CountUp>
     
    </Tooltip>
  )
);

// const CustomTypography = React.memo(
//   ({
//     label,
//     value,
//     sxLabel,
//     sxValue,
//     sxColun,
//     sxContainer,
//     order,
//   }: {
//     label: string;
//     value: string | React.ReactNode;
//     sxLabel?: SxProps;
//     sxValue?: SxProps;
//     sxColun?: SxProps;
//     sxContainer?: SxProps;
//     order: number;
//   }) => {
//     return (
//       <Stack
//         direction={"row"}
//         sx={{
//           "& .dashboard-title": {
//             textAlign: "left !important",
//           },
//           marginLeft: "10px",
//           order: order,
//           ...sxContainer,
//         }}
//       >
//         <Typography
//           className="dashboard-title"
//           sx={{
//             minWidth: "122px",
//             fontWeight: "500",
//             fontSize: "14px",
//             ...sxLabel,
//           }}
//         >
//           {label}
//         </Typography>
//         <Typography
//           className="dashboard-title"
//           sx={{ minWidth: "10px", ...sxColun }}
//         >
//           :
//         </Typography>
//         <Typography
//           className="dashboard-title"
//           sx={{
//             fontWeight: "bold",
//             ...sxValue,
//             width: "100%",
//             marginLeft: "5px",
//           }}
//         >
//           {value}
//         </Typography>
//       </Stack>
//     );
//   }
// );

const groupData = (
  statisticsData: ICollectionData[] | undefined
): GroupedData => {
  const data =
    statisticsData &&
    statisticsData?.reduce(
      (
        acc,
        { receipt_mode, billing_category_display_name, total_receipt_amount }
      ) => {
        if (!acc[receipt_mode ?? ""]) acc[receipt_mode ?? ""] = {};
        acc[receipt_mode ?? ""][billing_category_display_name ?? ""] =
          (acc[receipt_mode ?? ""][billing_category_display_name ?? ""] || 0) +
          Number(total_receipt_amount ?? 0);
        return acc;
      },
      {} as GroupedData
    );

  return data as GroupedData;
};

const Bms_dashbord_collection_detail_sgm = ({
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
  } = useQuery({
    queryKey: ["getDashboardcollectionDetailEP-DashBoard", fromDate, toDate],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      let res = await getCollectionDetailEP(
        fromDate,
        toDate,
        "",
        true,
        0,
        5,
        1
      );
      if (res) {
        console.log("statisticsData-res", res);

        return res?.data as ICollectionData[];
      } else {
        return [];
      }
    },
  });

  console.log("statisticsDatacollection", statisticsData);

  const billTypes = React.useMemo(() => {
    const billType =
      statisticsData &&
      (Array.from(
        new Set(
          statisticsData?.map((item) => item?.billing_category_display_name)
        )
      ) as string[]);
    return billType;
  }, [statisticsData]);

  const totalAmounts = React.useMemo(() => {
    const totalAmt: Record<string, number | undefined> = {};
    billTypes &&
      billTypes?.forEach((type) => {
        totalAmt[type] =
          statisticsData &&
          (statisticsData?.reduce(
            (sum, item) =>
              item?.billing_category_display_name === type
                ? sum + (item?.total_receipt_amount ?? 0)
                : sum,
            0
          ) as number);
      });
    return totalAmt;
  }, [statisticsData, billTypes]);

  // const visibleBillTypes = React.useMemo(() => {
  //   const visibleBillType =
  //     totalAmounts &&
  //     Object.keys(totalAmounts).filter(
  //       (type) => ((totalAmounts && totalAmounts[type]) ?? 0) >= 1
  //     );
  //   return visibleBillType;
  // }, [totalAmounts]);
  const visibleBillTypes = React.useMemo(() => {
    const visibleBillType =
      totalAmounts &&
      Object.keys(totalAmounts)
        .filter((type) => ((totalAmounts && totalAmounts[type]) ?? 0) >= 1)
        .sort((a, b) => (a === "Advance" ? 1 : b === "Advance" ? -1 : 0)); // Ensures "Advance" is last
    return visibleBillType;
  }, [totalAmounts]);

  const titleDetails = React.useMemo(() => {
    if (statisticsData) {
      const total_receipt = statisticsData?.reduce(
        (sum, item) => sum + item.total_receipt_amount,
        0
      );

      const data = {
        total_receipt: total_receipt,
        today_payment: statisticsData?.[0]?.payment_amount,
        ///total_tooltip: statisticsData?.title?.total_admission_tooltip,
        //today_tooltip: statisticsData?.title?.todays_total_admission_tooltip,
      };

      return data;
    }
  }, [statisticsData]);

  console.log("statisticsData12", statisticsData);
  console.log("visibleBillTypes", visibleBillTypes);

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
          toggle={{
            is_graphical_visible: true,
            is_tabular_visible: true,
            is_statically_visible: false,
          }}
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
          <React.Fragment>
            {!isStatisticsLoading && statisticsData ? (
              <React.Fragment>
                {viewType === "TABULAR" ? (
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
                            <SVG_Collection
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
                              {tab_details?.columns?.lbl_total_receipt
                                ?.column_visibility === true && (
                                <React.Fragment>
                                  <CustomCountUp
                                    end={titleDetails?.total_receipt ?? 0.0}
                                    style={{ color: "green" }}
                                    suffix=""
                                    toolTip={
                                      tab_details?.columns?.lbl_total_receipt
                                        ?.column_display_name_1
                                    }
                                  ></CustomCountUp>

                                  <span
                                    className="dashboard-title"
                                    style={{
                                      marginLeft: "4px",
                                      marginRight: "4px",
                                      marginTop: 0,
                                    }}
                                  >
                                    {"-"}
                                  </span>
                                </React.Fragment>
                              )}

                              <CustomCountUp
                                end={titleDetails?.today_payment ?? 0.0}
                                suffix=""
                                toolTip={
                                  tab_details?.columns?.lbl_total_receipt
                                    ?.column_tool_tip ?? ""
                                }
                                style={{
                                  fontSize: "17px",
                                  color: "red",
                                  opacity: 0.8,
                                  filter: "brightness(1.4)",
                                }}
                              ></CustomCountUp>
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
                      <Table
                        borderAxis="bothBetween"
                        size="md"
                        sx={{
                          "& *": {
                            color: colorProp?.titleColor,
                          },
                          "& th": {
                            backgroundColor: "transparent",
                            color: colorProp?.titleColor,
                            minHeight: 0,
                            height: "0.5rem",
                            fontSize: "12px",
                            padding: "3px",
                          },
                          "&, & th, & td": {
                            borderColor: colorProp?.titleColor,
                            borderWidth: "1px !important",
                          },
                          "& td": {
                            height:
                              tab_details?.tab_display_name_1 &&
                              tab_details?.tab_display_name_1 !== ""
                                ? "unset !important"
                                : undefined,
                          },
                        }}
                      >
                        <thead>
                          <tr>
                            <th style={{ minWidth: "75px" }}></th>
                            {visibleBillTypes &&
                              visibleBillTypes?.map((type) => (
                                <th
                                  key={type}
                                  style={{
                                    ...customAlignStyle,
                                    fontSize: "13px",
                                  }}
                                >
                                  {type}
                                </th>
                              ))}
                          </tr>
                        </thead>
                        <tbody>
                          {groupData(statisticsData) &&
                            Object.entries(groupData(statisticsData))?.map(
                              ([receipt_mode, billData]) => (
                                <tr key={receipt_mode}>
                                  <td style={{ width: "100%" }}>
                                    <Typography
                                      sx={{
                                        display: "flex",
                                        flex: 1,
                                        whiteSpace: "nowrap",
                                      }}
                                    >
                                      {receipt_mode}
                                    </Typography>
                                  </td>
                                  {visibleBillTypes &&
                                    visibleBillTypes?.map((type) => (
                                      <td key={type} style={customAlignStyle}>
                                        {(billData &&
                                          numberToMoney(
                                            billData[type],
                                            true,
                                            0,
                                            0
                                          )) ||
                                          0}
                                      </td>
                                    ))}
                                </tr>
                              )
                            )}

                          <tr>
                            <td>
                              <strong>Total</strong>
                            </td>
                            {visibleBillTypes &&
                              visibleBillTypes?.map((type) => (
                                <td key={type} style={customAlignStyle}>
                                  <strong style={{ fontSize: "11.5px" }}>
                                    {(totalAmounts &&
                                      numberToMoney(
                                        Number(totalAmounts[type] ?? 0),
                                        true,
                                        0,
                                        0
                                      )) ??
                                      ""}
                                  </strong>
                                </td>
                              ))}
                          </tr>
                        </tbody>
                      </Table>
                    </Stack>
                  </Stack>
                ) : (
                  <Bms_dashbord_collection_detail_stacked_chart
                    data={statisticsData}
                  ></Bms_dashbord_collection_detail_stacked_chart>
                )}
              </React.Fragment>
            ) : (
              <Stack
                sx={{
                  justifyContent: "center",
                  height: "100%",
                  alignItems: "center",
                }}
              >
                {isStatisticsLoading ? (
                  <CircularProgress
                    size="sm"
                    sx={{
                      alignSelf: "center",
                    }}
                  ></CircularProgress>
                ) : (
                  <Typography className="dashboard-title">
                    Data Not Found.
                  </Typography>
                )}
              </Stack>
            )}
          </React.Fragment>
        </StaticLayoutSet1>
      </Box>

    </React.Fragment>
  );
};

export default React.memo(Bms_dashbord_collection_detail_sgm);
Bms_dashbord_collection_detail_sgm.displayName =
  "Bms_dashbord_collection_detail_sgm";
  CustomCountUp.displayName = "CustomCountUp";