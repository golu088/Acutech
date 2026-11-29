import React, { CSSProperties } from "react";
import { Table, Typography, Box, Stack, CircularProgress } from "@mui/joy";
import { IFdsDashboardTabDetails } from "@acutech_modules/FDS/fds_dashboard/ifds_dashboard_section";
import "react-grid-layout/css/styles.css";
import "react-resizable/css/styles.css";
import "@acutech_appearance/responsive_tabel_2.css";

import StaticLayoutSet1, {
  IStatic1ColorProps,
  IStatic1OnHandleProps,
  IStaticCardType1,
  StaticCardViewType,
} from "../../../../_Layouts/StaticLayoutSet1";
import { SVG_Invoice } from "../../../_Svgs/CustomSvg";

import { useQuery } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { ICustomLayout } from "../../../../Interface/IDashboard";
import "@acutech_appearance/responsive_tabel_2.css";
import { numberToMoney } from "@acutech_utils/appConstants";
import Bms_dashboard_dues_stacked_chart from "./chart/bms_dashboard_dues_stacked_chart";
import { getDashboardDuesDetailEP } from "@acutech_WEP_GLOBAL/BMS/bms_dashboardWEB/bms_dashboardWEB";
import { IDuesData } from "./ibms_dashboard";

const customAlignStyle: CSSProperties = {
  textAlign: "end",
  paddingRight: "6px",
  fontSize: "11.5px",
};

type GroupedData = Record<string, Record<string, number>>;

const groupData = (statisticsData: IDuesData[] | undefined): GroupedData => {
  const data =
    statisticsData &&
    statisticsData?.reduce((acc, { customer_type, bill_type, dues_amount }) => {
      if (!acc[customer_type ?? ""]) acc[customer_type ?? ""] = {};
      acc[customer_type ?? ""][bill_type ?? ""] =
        (acc[customer_type ?? ""][bill_type ?? ""] || 0) +
        Number(dues_amount ?? 0);
      return acc;
    }, {} as GroupedData);

  return data as GroupedData;
};

const Bms_dashboard_dues_amt = ({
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

  const {
    isLoading: isStatisticsLoading,
    error: statisticsError,
    data: statisticsData,
    isFetching: isStatisticsFetching,
    isError: isStatisticsError,
    isRefetching: isStatisticsRefetching,
  } = useQuery<IDuesData[] | undefined>({
    queryKey: [
      "OPDConsult-getDashboardDuesDetailEP-DashBoard",
      fromDate,
      toDate,
    ],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      let res = await getDashboardDuesDetailEP(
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

        return res?.data as IDuesData[];
      } else {
        return [];
      }
    },
  });

  console.log("statisticsData-dues", statisticsData);

  const billTypes = React.useMemo(() => {
    const billType =
      statisticsData &&
      (Array.from(
        new Set(statisticsData?.map((item) => item?.bill_type))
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
              item?.bill_type === type ? sum + (item?.dues_amount ?? 0) : sum,
            0
          ) as number);
      });
    return totalAmt;
  }, [statisticsData, billTypes]);

  const visibleBillTypes = React.useMemo(() => {
    const visibleBillType =
      totalAmounts &&
      Object.keys(totalAmounts).filter(
        (type) => ((totalAmounts && totalAmounts[type]) ?? 0) >= 1
      );
    return visibleBillType;
  }, [totalAmounts]);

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
          toggle={{
            is_graphical_visible: true,
            is_tabular_visible: true,
            is_statically_visible: false,
          }}
          onHandleSaveButton={(statisticsData: IStatic1OnHandleProps) => {
            onHandleSaveButton({
              ...statisticsData,
              internalControlId: tab_details?.tab_internal_control_id,
            });
          }}

          onChangeViewType={(vViewType) => {
            if (vViewType) {
              setViewType(vViewType);
              Object.assign(item, { ...item, default_mode: vViewType });
            }
          }}
          isToggleVisible={true}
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
                            <th style={{ width: "65px" }}></th>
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
                              ([customerType, billData]) => (
                                <tr key={customerType}>
                                  <td>{customerType}</td>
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
                  <Bms_dashboard_dues_stacked_chart
                    data={statisticsData}
                  ></Bms_dashboard_dues_stacked_chart>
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

export default React.memo(Bms_dashboard_dues_amt);
Bms_dashboard_dues_amt.displayName = "Bms_dashboard_dues_amt";
