"use client";
import * as React from "react";
import { Grid, Sheet, Stack, Table, Typography } from "@mui/joy";
import { IConfirmationColumnDetails } from "./Ibms_finalize_bill_sec";
import "@acutech_appearance/responsive_tabel.css";

import ColumnTH1 from "@acutech_lib/ColumnTH1";
import ColumnAT1 from "@acutech_lib/ColumnAT1";
import { useQuery } from "@tanstack/react-query";
import { GetBillingItemWithInvoiceNumberEP } from "@acutech_WEP_FORMS/BMS/bms_billing_linesWEB/bms_billing_linesWEB";
import { GlobalDateTimeFormat, isParseDateFormatter } from "@acutech_utils/appConstants";

interface IProps {
  tab_confirmation?: IConfirmationColumnDetails;
  BillingHeaderId?: number;
}
const Bms_discount_confirmation_popup_seg = ({ ...props }: IProps) => {
  const columns = props.tab_confirmation;
  const tableData = [
    {
      id: 1,
      Billing_date: "23-03-2024",
      Billing_no: "IB/02443/23-24",
      Doctor: "Dr. Rajesh Kumar",
      item_name: "consultation-500",
      AP_invoice_no: "AP-INV-013976",
    },
    {
      id: 2,
      Billing_date: "23-03-2024",
      Billing_no: "IB/02443/23-24",
      Doctor: "Dr. Rajesh Kumar",
      item_name: "consultation-500",
      AP_invoice_no: "AP-INV-013976",
    },
    {
      id: 3,
      Billing_date: "23-03-2024",
      Billing_no: "IB/02443/23-24",
      Doctor: "Dr. Rajesh Kumar",
      item_name: "consultation-500",
      AP_invoice_no: "AP-INV-013976",
    },
    {
      id: 4,
      Billing_date: "23-03-2024",
      Billing_no: "IB/02443/23-24",
      Doctor: "Dr. Rajesh Kumar",
      item_name: "consultation-500",
      AP_invoice_no: "AP-INV-013976",
    },
    {
      id: 5,
      Billing_date: "23-03-2024",
      Billing_no: "IB/02443/23-24",
      Doctor: "Dr. Rajesh Kumar",
      item_name: "consultation-500",
      AP_invoice_no: "AP-INV-013976",
    },
  ];
  const {
    data: Confirmlist,
    isLoading: isListLoading,
    isFetching: isListFetching,
    isError: isListError,
    isRefetching: isListRefetching,
    refetch: ConfirmRefetch,
  } = useQuery({
    queryKey: ["ListKey", props?.BillingHeaderId],
    queryFn: async () => {
      return await GetBillingItemWithInvoiceNumberEP("", props?.BillingHeaderId, "", "", "", true, 5, 1);
    },
  });
  // console.log("Confirmlist", Confirmlist?.data);
  const [stripe, setStripe] = React.useState<string>("odd");
  return (
    <Grid container>
      <Grid sm={12}>
        <Sheet sx={{ overflow: "auto" }}>
          <Table
            stickyHeader
            className="list_table"
            size="sm"
            aria-label="striped table"
            stripe={stripe}
            borderAxis="xBetween"
          >
            <thead>
              <tr>
                {columns?.sl_no?.column_visibility && (
                  <ColumnTH1 scope="col" sx={{ width: "60px" }}>
                    {columns?.sl_no?.column_display_name_1}
                  </ColumnTH1>
                )}
                {columns?.billing_date?.column_visibility && (
                  <ColumnTH1 scope="col" sx={{ width: "92px" }}>
                    {columns?.billing_date?.column_display_name_1}
                  </ColumnTH1>
                )}
                {columns?.billing_date?.column_visibility && (
                  <ColumnTH1 scope="col" sx={{ width: "108px" }}>
                    {columns?.billing_no?.column_display_name_1}
                  </ColumnTH1>
                )}
                {columns?.doctor?.column_visibility && (
                  <ColumnTH1 scope="col" sx={{ width: "120px" }}>
                    {columns?.doctor?.column_display_name_1}
                  </ColumnTH1>
                )}
                {columns?.item_name?.column_visibility && (
                  <ColumnTH1 scope="col" sx={{ width: "115px" }}>
                    {columns?.item_name?.column_display_name_1}
                  </ColumnTH1>
                )}
                {columns?.ap_invoice_no?.column_visibility && (
                  <ColumnTH1 scope="col" sx={{ width: "112px" }}>
                    {columns?.ap_invoice_no?.column_display_name_1}
                  </ColumnTH1>
                )}
              </tr>
            </thead>
            <tbody>
              {Confirmlist?.data?.map((item: any, index: number) => (
                <tr key={index}>
                  <ColumnAT1 data-label={columns?.sl_no?.column_display_name_1}>
                    {item === undefined ? "" : index + 1}
                  </ColumnAT1>

                  <ColumnAT1
                    data-label={columns?.billing_date?.column_display_name_1}
                  >
                    {isParseDateFormatter(item.billing_date, GlobalDateTimeFormat())}
                    {/* {item.billing_date === undefined ? "" : item.billing_date} */}
                  </ColumnAT1>

                  <ColumnAT1
                    data-label={columns?.billing_no?.column_display_name_1}
                  >
                    {item.billing_number === undefined ? "" : item.billing_number}
                  </ColumnAT1>
                  <ColumnAT1
                    data-label={columns?.doctor?.column_display_name_1}
                  >
                    {item.doctor?.doctor_name === undefined ? "" : item.doctor?.doctor_name}
                  </ColumnAT1>
                  <ColumnAT1
                    data-label={columns?.item_name?.column_display_name_1}
                  >
                    {item.item?.item_name === undefined ? "" : item.item?.item_name}
                  </ColumnAT1>
                  <ColumnAT1
                    data-label={columns?.ap_invoice_no?.column_display_name_1}
                  >
                    {item.ap_invoice_number === undefined ? "" : item.ap_invoice_number}
                  </ColumnAT1>
                </tr>
              ))}
            </tbody>
          </Table>
        </Sheet>
      </Grid>
    </Grid>
  );
};
export default React.memo(Bms_discount_confirmation_popup_seg);
Bms_discount_confirmation_popup_seg.displayName =
  "Bms_discount_confirmation_popup_seg";
