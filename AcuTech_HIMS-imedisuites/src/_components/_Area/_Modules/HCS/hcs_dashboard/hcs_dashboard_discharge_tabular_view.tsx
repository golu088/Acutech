import * as React from "react";
import { IFdsDashboardTabDetails } from "@acutech_modules/FDS/fds_dashboard/ifds_dashboard_section";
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
  Grid,
  Divider,
  Sheet,
} from "@mui/joy";
import "@acutech_appearance/responsive_tabel_2.css";
import {
  GetDischargeTabularDashboardEP,
  GetPatientAdmissionCountEP,
} from "@acutech_WEP_GLOBAL/HCS/hcs_dashboardWEB/hcs_dashboardWEB";
import { IAdmTabularView, ICustomerCount } from "./ihcs_dashboard";
import { useQuery } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { SxProps } from "@mui/joy/styles/types";
import { GetBillingCustomerCountEP } from "@acutech_WEP_GLOBAL/BMS/bms_customersWEB/bms_customersWEB";
import { toCapitalizedCase } from "@acutech_utils/appConstants";

interface IProps {
  tab_details: IFdsDashboardTabDetails;
  onHandleChnageAdmCount: (totalAdm: number) => void;
  fromDate: Date;
  toDate: Date;
}
interface SponsorInfo {
  customer_id: number;
  customer_name: string;
}

interface DischargeEntry {
  release_date: string;
  count: number;
  billing_customer_id: number;
  spo: SponsorInfo[];
}

interface RawDataItem {
  discharge_reason: string;
  A: DischargeEntry[];
}

interface TableRow {
  customer_name: string;
  [dischargeType: string]: string | number;
}

const table1Style: React.CSSProperties = {
  // textAlign: "center",
};
const table1StyleTD: React.CSSProperties = {
  // textAlign: "center",
  fontSize: "13px",
  // padding: 0,
  fontWeight: "500",
};

interface SPODetail {
  customer_id: number;
  customer_name: string;
}

interface Entry {
  release_date: string;
  count: number;
  billing_customer_id: number;
  spo: SPODetail[];
}

interface DischargeData {
  discharge_reason: string;
  A: Entry[];
}

type DischargeType = "Normal" | "Expired" | "LAMA" | "Ref" | "Death"; // etc.

const captionStyle: SxProps = {
  fontWeight: "bold",
  fontSize: "15px",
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

const Hcs_dashboard_discharge_tabular_view = ({
  tab_details,
  onHandleChnageAdmCount,
  fromDate = new Date(),
  toDate = new Date(),
}: IProps) => {
  const columns = tab_details?.columns;

  const [stripeAdm, setStripeAdm] = React.useState("odd");

  const [stripeSpn, setStripespm] = React.useState("odd");

  const {
    isLoading: isStatisticsLoading,
    error: statisticsError,
    data: statisticsData,
    isFetching: isStatisticsFetching,
    isError: isStatisticsError,
    isRefetching: isStatisticsRefetching,
  } = useQuery({
    queryKey: ["GetDischargeTabularDashboardEP", fromDate, toDate],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      let res = await GetDischargeTabularDashboardEP(
        fromDate,
        toDate,
        "",
        true,
        5,
        1
      );
      if (res) {
        return res?.data;
      } else {
        return {};
      }
    },
  });

  React.useEffect(() => {
    if (statisticsData) {
      onHandleChnageAdmCount &&
        onHandleChnageAdmCount(statisticsData?.total ?? 0);
    }
  }, [statisticsData]);
  console.log("statisticsData111", statisticsData);

  const {
    isLoading: isCustomerStatisticsLoading,
    error: customerStatisticsError,
    data: customerStatisticsData,
    isFetching: isCustomerStatisticsFetching,
    isError: isCustomerStatisticsError,
    isRefetching: isCustomerStatisticsRefetching,
  } = useQuery<ICustomerCount[] | undefined>({
    queryKey: ["GetBillingCustomerCountEP", fromDate, toDate],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      let res = await GetBillingCustomerCountEP(
        fromDate,
        toDate,
        "",
        true,
        0,
        5,
        1
      );
      if (res) {
        return res?.data as ICustomerCount[];
      } else {
        return [];
      }
    },
  });
  const rawData = [
    {
      discharge_reason: "Expired",
      A: [
        {
          release_date: "2025-04-08",
          count: 1,
          billing_customer_id: 1,
          spo: [{ customer_id: 1, customer_name: "Cash" }],
        },
      ],
    },
    {
      discharge_reason: "Normal",
      A: [
        {
          release_date: "2025-04-08",
          count: 2,
          billing_customer_id: 1,
          spo: [{ customer_id: 1, customer_name: "Cash" }],
        },
        {
          release_date: "2025-04-08",
          count: 1,
          billing_customer_id: 5,
          spo: [
            {
              customer_id: 5,
              customer_name: "ADITYA BIRLA HEALTH INSURANCE CO. LTD.",
            },
          ],
        },
        {
          release_date: "2025-04-08",
          count: 1,
          billing_customer_id: 94,
          spo: [
            { customer_id: 94, customer_name: "INDO NISSIN FOODS PVT. LTD." },
          ],
        },
      ],
    },
  ];

  const dischargeTypes: string[] = Array.from(
    new Set(
      statisticsData &&
        statisticsData?.map((d: DischargeData) => d.discharge_reason)
    )
  );

  const tableDataMap: Record<string, TableRow> = {};

  statisticsData?.forEach(({ discharge_reason, A }: DischargeData) => {
    A.forEach(({ count, spo }: Entry) => {
      const customerName = spo[0]?.customer_name || "Unknown";

      if (!tableDataMap[customerName]) {
        tableDataMap[customerName] = { customer_name: customerName };
      }

      tableDataMap[customerName][discharge_reason] =
        ((tableDataMap[customerName][discharge_reason] as number) || 0) + count;
    });
  });

  const tableData: TableRow[] = Object.values(tableDataMap);

  const cashRow = tableData.find((row) => row.customer_name === "Cash");
  const sponsorRows = tableData.filter((row) => row.customer_name !== "Cash");

  // Combined Cashless row
  const cashlessSummary: TableRow = {
    customer_name: "Cashless",
  };

  dischargeTypes.forEach((type) => {
    cashlessSummary[type] = sponsorRows.reduce((sum, row) => {
      return sum + ((row[type] as number) || 0);
    }, 0);
  });

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        rowGap: "10px",
      }}
    >
      <Box mt={"7px"}>
        <Typography sx={captionStyle}>
          {columns?.lbl_caption_1?.column_display_name_1}
        </Typography>
        {statisticsData ? (
          <Table
            className="list_table"
            borderAxis="both"
            stripe={stripeAdm}
            sx={tableSx}
          >
            <thead>
              <tr>
                <th style={table1Style}>{""}</th>
                {dischargeTypes.map((type) => (
                  <th key={type} style={table1Style}>
                    {type}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {/* Cash Row */}
              {cashRow && (
                <tr>
                  <td style={table1StyleTD}>{cashRow.customer_name}</td>
                  {dischargeTypes.map((type) => (
                    <td key={type} style={table1StyleTD}>
                      {cashRow[type] ?? 0}
                    </td>
                  ))}
                </tr>
              )}

              {/* Cashless Summary Row */}
              <tr>
                <td style={{ ...table1StyleTD, fontWeight: "bold" }}>
                  Cashless
                </td>
                {dischargeTypes.map((type) => (
                  <td
                    key={type}
                    style={{ ...table1StyleTD, fontWeight: "bold" }}
                  >
                    {cashlessSummary[type]}
                  </td>
                ))}
              </tr>

              {/* Spacer Row */}
              <tr>
                <td
                  colSpan={dischargeTypes.length + 1}
                  style={{ height: "10px" }}
                ></td>
              </tr>

              {/* Sponsor Breakdown */}
              {sponsorRows.map((row, index) => (
                <tr key={index}>
                  <td style={table1StyleTD}>{row.customer_name}</td>
                  {dischargeTypes.map((type) => (
                    <td key={type} style={table1StyleTD}>
                      {row[type] ?? 0}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </Table>
        ) : (
          <Box
            display="flex"
            justifyContent="center"
            alignItems="center"
            height="100%" // or a specific value like "300px"
          >
            <Typography>Data Not Found</Typography>
          </Box>
        )}
      </Box>
      {/* 
      {customerStatisticsData && customerStatisticsData?.length > 0 && (
        <Box>
          <Typography sx={captionStyle}>
            {columns?.lbl_caption_2?.column_display_name_1}
          </Typography>

          <Sheet
            sx={{
              overflowY: "auto",
              maxHeight: "47vh",
            }}
          >
            <Table
              className="list_table"
              stickyHeader
              borderAxis="both"
              stripe={stripeSpn}
              sx={{
                ...tableSx,
                minHeight: "60px",
              }}
            >
              <thead>
                <tr>
                  {columns?.lbl_serial_number?.column_visibility === true && (
                    <th
                      scope="col"
                      style={{ width: "60px" }}
                      title={columns?.lbl_serial_number?.column_tool_tip ?? ""}
                    >
                      {columns?.lbl_serial_number?.column_display_name_1}
                    </th>
                  )}

                  {columns?.lbl_company_name?.column_visibility === true && (
                    <th
                      scope="col"
                      style={{ ...table1Style }}
                      title={columns?.lbl_company_name?.column_tool_tip ?? ""}
                    >
                      {columns?.lbl_company_name?.column_display_name_1}
                    </th>
                  )}

                  {columns?.lbl_number_of_admission?.column_visibility ===
                    true && (
                    <th
                      scope="col"
                      style={{ ...table1Style, width: "100px" }}
                      title={
                        columns?.lbl_number_of_admission?.column_tool_tip ?? ""
                      }
                    >
                      {columns?.lbl_number_of_admission?.column_display_name_1}
                    </th>
                  )}
                </tr>
              </thead>
              <tbody>
                {customerStatisticsData &&
                  customerStatisticsData?.map(
                    (x: ICustomerCount, index: number) => {
                      return (
                        <tr key={index}>
                          {columns?.lbl_serial_number?.column_visibility ===
                            true && (
                            <td
                              scope="row"
                              style={table1StyleTD}
                              data-label={
                                columns?.lbl_serial_number
                                  ?.column_display_name_1
                              }
                            >
                              {index + 1}
                            </td>
                          )}

                          {columns?.lbl_company_name?.column_visibility ===
                            true && (
                            <td
                              scope="row"
                              data-label={
                                columns?.lbl_company_name?.column_display_name_1
                              }
                              style={{
                                ...table1StyleTD,
                                paddingLeft: "7px",
                                paddingRight: "7px",
                              }}
                            >
                              {toCapitalizedCase(x?.customer_name ?? "")}
                            </td>
                          )}

                          {columns?.lbl_number_of_admission
                            ?.column_visibility === true && (
                            <td
                              scope="row"
                              data-label={
                                columns?.lbl_number_of_admission
                                  ?.column_display_name_1
                              }
                              style={table1StyleTD}
                            >
                              {x?.count ?? 0}
                            </td>
                          )}
                        </tr>
                      );
                    }
                  )}
              </tbody>
            </Table>
          </Sheet>
        </Box>
      )} */}
    </Box>
  );
};

export default React.memo(Hcs_dashboard_discharge_tabular_view);
Hcs_dashboard_discharge_tabular_view.diplayName =
  "Hcs_dashboard_discharge_tabular_view";
