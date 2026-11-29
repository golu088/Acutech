"use client";
import * as React from "react";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import { Grid, Stack, Typography } from "@mui/joy";
import { IOPDIPDFormTabDetails } from "./Ibms_ipd_opd_bill_details_section";
import AccountBalanceWalletIcon from "@mui/icons-material/AccountBalanceWallet";

interface IProps {
  tab_ipd_pharmacy_bill_detail?: IOPDIPDFormTabDetails;
  billAmount?: any;
}

const Bms_ipd_pharmacy_bill_detail_seg = ({
  ref,
  ...props
}: IProps & {
  ref?: React.RefObject<unknown>;
}) => {
  const tab_ipd_pharmacy_bill_detail = props?.tab_ipd_pharmacy_bill_detail;
  const columns = props?.tab_ipd_pharmacy_bill_detail?.columns;
  const BillAmountData = props?.billAmount;

  return (
    <React.Fragment>
      <LayoutSet1
        title={"IPD (Pharmacy) Bill Detail"}
        widgetIcon={
          <AccountBalanceWalletIcon
            sx={{ color: "#007475" }}
          ></AccountBalanceWalletIcon>
        }
      >
        <Grid container mt={1} spacing={1}>
          {columns?.lbl_hims_billing_amount?.column_visibility && (
            <Grid xs={12} sm={4}>
              <Stack direction="row" alignItems="center" spacing={1}>
                <Typography
                  fontSize={"sm"}
                  fontWeight="bold"
                  sx={{ minWidth: "140px" }}
                >
                  {columns?.lbl_hims_billing_amount?.column_display_name_1}
                </Typography>
                <Typography fontSize={"sm"} fontWeight="bold">
                  :
                </Typography>
                <Typography fontSize={"sm"} fontWeight="bold">
                  {" "}
                  ₹{" "}
                  {Number(BillAmountData?.bill_amount_actual ?? 0).toFixed(2) ??
                    "00.00"}
                </Typography>
              </Stack>
            </Grid>
          )}
          {columns?.lbl_hims_charges?.column_visibility && (
            <Grid xs={12} sm={4}>
              <Stack direction="row" alignItems="center" spacing={1}>
                <Typography
                  fontSize={"sm"}
                  fontWeight="bold"
                  sx={{ minWidth: "140px" }}
                >
                  {columns?.lbl_hims_charges?.column_display_name_1}
                </Typography>
                <Typography fontSize={"sm"} fontWeight="bold">
                  :
                </Typography>
                <Typography fontSize={"sm"} fontWeight="bold">
                  {" "}
                  ₹{" "}
                  {Number(BillAmountData?.charge_amt ?? 0).toFixed(2) ??
                    "00.00"}
                </Typography>
              </Stack>
            </Grid>
          )}
          {columns?.lbl_hims_paid_amount?.column_visibility && (
            <Grid xs={12} sm={4}>
              <Stack direction="row" alignItems="center" spacing={1}>
                <Typography
                  fontSize={"sm"}
                  fontWeight="bold"
                  sx={{ minWidth: "140px" }}
                >
                  {columns?.lbl_hims_paid_amount?.column_display_name_1}
                </Typography>
                <Typography fontSize={"sm"} fontWeight="bold">
                  :
                </Typography>
                <Typography fontSize={"sm"} fontWeight="bold">
                  {" "}
                  ₹{" "}
                  {Number(BillAmountData?.paid_amt ?? 0).toFixed(2) ?? "00.00"}
                </Typography>
              </Stack>
            </Grid>
          )}
          {columns?.lbl_hims_mou_discount_amount?.column_visibility && (
            <Grid xs={12} sm={4}>
              <Stack direction="row" alignItems="center" spacing={1}>
                <Typography
                  fontSize={"sm"}
                  fontWeight="bold"
                  sx={{ minWidth: "140px" }}
                >
                  {columns?.lbl_hims_mou_discount_amount?.column_display_name_1}
                </Typography>
                <Typography fontSize={"sm"} fontWeight="bold">
                  :
                </Typography>
                <Typography fontSize={"sm"} fontWeight="bold">
                  {" "}
                  ₹{" "}
                  {Number(BillAmountData?.mou_disc_amt ?? 0).toFixed(2) ??
                    "00.00"}
                </Typography>
              </Stack>
            </Grid>
          )}
          {columns?.lbl_hims_taxes?.column_visibility && (
            <Grid xs={12} sm={4}>
              <Stack direction="row" alignItems="center" spacing={1}>
                <Typography
                  fontSize={"sm"}
                  fontWeight="bold"
                  sx={{ minWidth: "140px" }}
                >
                  {columns?.lbl_hims_taxes?.column_display_name_1}
                </Typography>
                <Typography fontSize={"sm"} fontWeight="bold">
                  :
                </Typography>
                <Typography fontSize={"sm"} fontWeight="bold">
                  {" "}
                  ₹ {Number(BillAmountData?.tax_amt ?? 0).toFixed(2) ?? "00.00"}
                </Typography>
              </Stack>
            </Grid>
          )}
          {columns?.lbl_hims_refund_amount?.column_visibility && (
            <Grid xs={12} sm={4}>
              <Stack direction="row" alignItems="center" spacing={1}>
                <Typography
                  fontSize={"sm"}
                  fontWeight="bold"
                  sx={{ minWidth: "140px" }}
                >
                  {columns?.lbl_hims_refund_amount?.column_display_name_1}
                </Typography>
                <Typography fontSize={"sm"} fontWeight="bold">
                  :
                </Typography>
                <Typography fontSize={"sm"} fontWeight="bold">
                  {" "}
                  ₹{" "}
                  {Number(BillAmountData?.return_amt ?? 0).toFixed(2) ??
                    "00.00"}
                </Typography>
              </Stack>
            </Grid>
          )}
          {columns?.lbl_hims_discount_amount?.column_visibility && (
            <Grid xs={12} sm={4}>
              <Stack direction="row" alignItems="center" spacing={1}>
                <Typography
                  fontSize={"sm"}
                  fontWeight="bold"
                  sx={{ minWidth: "140px" }}
                >
                  {columns?.lbl_hims_discount_amount?.column_display_name_1}
                </Typography>
                <Typography fontSize={"sm"} fontWeight="bold">
                  :
                </Typography>
                <Typography fontSize={"sm"} fontWeight="bold">
                  {" "}
                  ₹{" "}
                  {Number(BillAmountData?.disc_amt ?? 0).toFixed(2) ?? "00.00"}
                </Typography>
              </Stack>
            </Grid>
          )}
          {columns?.lbl_hims_invoice_amount?.column_visibility && (
            <Grid xs={12} sm={4}>
              <Stack direction="row" alignItems="center" spacing={1}>
                <Typography
                  fontSize={"sm"}
                  fontWeight="bold"
                  sx={{ minWidth: "140px" }}
                >
                  {columns?.lbl_hims_invoice_amount?.column_display_name_1}
                </Typography>
                <Typography fontSize={"sm"} fontWeight="bold">
                  :
                </Typography>
                <Typography fontSize={"sm"} fontWeight="bold">
                  {" "}
                  ₹{" "}
                  {Number(BillAmountData?.invoice_amt ?? 0).toFixed(2) ??
                    "00.00"}
                </Typography>
              </Stack>
            </Grid>
          )}

          {columns?.lbl_hims_dues_amount?.column_visibility && (
            <Grid xs={12} sm={4}>
              <Stack direction="row" alignItems="center" spacing={1}>
                <Typography
                  fontSize={"sm"}
                  fontWeight="bold"
                  sx={{ minWidth: "140px" }}
                >
                  {columns?.lbl_hims_dues_amount?.column_display_name_1}
                </Typography>
                <Typography fontSize={"sm"} fontWeight="bold">
                  :
                </Typography>
                <Typography fontSize={"sm"} fontWeight="bold">
                  {" "}
                  ₹{" "}
                  {Number(BillAmountData?.dues_amt ?? 0).toFixed(2) ?? "00.00"}
                </Typography>
              </Stack>
            </Grid>
          )}
        </Grid>
      </LayoutSet1>
    </React.Fragment>
  );
};
export default React.memo(Bms_ipd_pharmacy_bill_detail_seg);
Bms_ipd_pharmacy_bill_detail_seg.displayName =
  "Bms_ipd_pharmacy_bill_detail_seg";
