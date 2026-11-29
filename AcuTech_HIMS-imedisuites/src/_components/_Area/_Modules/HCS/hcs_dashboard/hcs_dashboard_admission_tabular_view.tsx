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
import { GetPatientAdmissionCountEP } from "@acutech_WEP_GLOBAL/HCS/hcs_dashboardWEB/hcs_dashboardWEB";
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

const table1Style: React.CSSProperties = {
  // textAlign: "center",
};
const table1StyleTD: React.CSSProperties = {
  // textAlign: "center",
  fontSize: "13px",
  // padding: 0,
  fontWeight: "500",
};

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

const Hcs_dashboard_admission_tabular_view = ({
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
  } = useQuery<IAdmTabularView | undefined>({
    queryKey: ["GetPatientAdmissionCountEP", fromDate, toDate],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      let res = await GetPatientAdmissionCountEP(
        fromDate,
        toDate,
        "",
        true,
        5,
        1
      );
      if (res) {
        return res?.data as IAdmTabularView;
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

        <Table
          className="list_table"
          borderAxis="both"
          stripe={stripeAdm}
          sx={tableSx}
        >
          <thead>
            <tr>
              {columns?.lbl_first_time?.column_visibility === true && (
                <th scope="col" style={table1Style}>
                  {columns?.lbl_first_time?.column_display_name_1}
                </th>
              )}

              {columns?.lbl_second_time?.column_visibility === true && (
                <th scope="col" style={table1Style}>
                  {columns?.lbl_second_time?.column_display_name_1}
                </th>
              )}

              {columns?.lbl_third_time?.column_visibility === true && (
                <th scope="col" style={table1Style}>
                  {columns?.lbl_third_time?.column_display_name_1}
                </th>
              )}

              {columns?.lbl_fourth_time?.column_visibility === true && (
                <th scope="col" style={table1Style}>
                  {columns?.lbl_fourth_time?.column_display_name_1}
                </th>
              )}

              {columns?.lbl_fifth_time?.column_visibility === true && (
                <th scope="col" style={table1Style}>
                  {columns?.lbl_fifth_time?.column_display_name_1}
                </th>
              )}

              {columns?.lbl_more_then_five_time?.column_visibility === true && (
                <th scope="col" style={table1Style}>
                  {decodeURIComponent(
                    columns?.lbl_more_then_five_time?.column_display_name_1
                  )}
                </th>
              )}
            </tr>
          </thead>

          <tbody>
            <tr>
              {columns?.lbl_first_time?.column_visibility === true && (
                <td
                  scope="row"
                  data-label={columns?.lbl_first_time?.column_display_name_1}
                  style={table1StyleTD}
                >
                  {statisticsData?.first_time ?? 0}
                </td>
              )}

              {columns?.lbl_second_time?.column_visibility === true && (
                <td
                  scope="row"
                  data-label={columns?.lbl_second_time?.column_display_name_1}
                  style={table1StyleTD}
                >
                  {statisticsData?.second_time ?? 0}
                </td>
              )}

              {columns?.lbl_third_time?.column_visibility === true && (
                <td
                  scope="row"
                  data-label={columns?.lbl_third_time?.column_display_name_1}
                  style={table1StyleTD}
                >
                  {statisticsData?.third_time ?? 0}
                </td>
              )}

              {columns?.lbl_fourth_time?.column_visibility === true && (
                <td
                  scope="row"
                  data-label={columns?.lbl_fourth_time?.column_display_name_1}
                  style={table1StyleTD}
                >
                  {statisticsData?.fourth_time ?? 0}
                </td>
              )}

              {columns?.lbl_fifth_time?.column_visibility === true && (
                <td
                  scope="row"
                  data-label={columns?.lbl_fifth_time?.column_display_name_1}
                  style={table1StyleTD}
                >
                  {statisticsData?.fifth_time ?? 0}
                </td>
              )}

              {columns?.lbl_more_then_five_time?.column_visibility === true && (
                <td
                  scope="row"
                  data-label={
                    columns?.lbl_more_then_five_time?.column_display_name_1
                  }
                  style={table1StyleTD}
                >
                  {statisticsData?.more_than_five_times ?? 0}
                </td>
              )}
            </tr>
          </tbody>
        </Table>
      </Box>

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
      )}
    </Box>
  );
};

export default React.memo(Hcs_dashboard_admission_tabular_view);
Hcs_dashboard_admission_tabular_view.diplayName =
  "Hcs_dashboard_admission_tabular_view";
