"use client";
import * as React from "react";
import { FormProvider, useForm } from "react-hook-form";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import { Box, Chip, Stack, Tooltip, Typography } from "@mui/joy";
import {
  GlobalDateFormat,
  isParseDateFormatter,
} from "@acutech_utils/appConstants";
import format from "date-fns/format";
import parseJSONDate from "date-fns/parseJSON";
import { IMoneyReceiptFormTabDetails } from "./Ibms_money_receipts_segment";
import InfoIcon from "@mui/icons-material/Info";
import AccountBalanceWalletIcon from "@mui/icons-material/AccountBalanceWallet";
import { IMReceiptDetails } from "./bms_money_receipts_section";
import Loader2 from "../../../../_Layouts/Loader2";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
interface IProps {
  isLoading?: boolean;
  mReceiptDetails?: IMReceiptDetails;
  receiptId: number | null;
  billingHeaderId?: number;
  toggle: string;
  tab_bill_details?: IMoneyReceiptFormTabDetails;
}
interface IinitValue {
  charge_amount: number | null;
  return_amount: number | null;
  remaining_amount: number | null;
  service_avail_amount: number | null;
  payable_amount: number | null;
  // billing_header_id?: number | null;
  billing_number: string;
  request_number: string;
  request_date?: Date | null;
  patient_name: string;
  bill_amount: number | null;
  discount_amount?: number | null;
  paid_amount?: number | null;
  dues_amount?: number | null;
  receive_amount?: number | null;
  receive_date: Date | null;
  required_datetime_from?: Date | null;
  required_datetime_to?: Date | null;
  required_duration: string;
  transaction_number: string;
  transaction_date?: Date | null;
  mode?: number | string | null;
  // bank: string;
  // branch: string;
  // remarks: string;
  // flag: number;
}

const initValue: IinitValue = {
  // billing_header_id: null,
  billing_number: "",
  request_number: "",
  request_date: null,
  patient_name: "",
  bill_amount: null,
  discount_amount: null,
  paid_amount: null,
  dues_amount: null,
  receive_amount: null,
  receive_date: null,
  required_datetime_from: null,
  required_datetime_to: null,
  required_duration: "",
  transaction_number: "",
  transaction_date: null,
  mode: "",
  // bank: "",
  // branch: "",
  // remarks: "",
  // flag: 0,
  charge_amount: null,
  return_amount: null,
  remaining_amount: null,
  service_avail_amount: null,
  payable_amount: null,
};

const Bms_money_receipts_bill_details_segment = (props: IProps) => {
  const [duesDetail, setDuesDetail] = React.useState<IinitValue>(initValue);
  const tab_bill_details = props?.tab_bill_details;
  const columns = props?.tab_bill_details?.columns;
  const formMethods = useForm({
    // defaultValues: initValues,
  });
  const {
    handleSubmit,
    watch,
    setValue,
    clearErrors,
    reset,
    getValues,
    formState: { isValid: fromIsValid },
    setFocus,
  } = formMethods;

  const getMoneyReceiptDetails = props?.mReceiptDetails;

  return (
    <FormProvider {...formMethods}>
      <LayoutSet1
        title={
          props?.toggle === "reg"
            ? "Account Details"
            : tab_bill_details?.tab_display_name_1
        }
        sx={{ flex: "1 1 auto", minHeight: "200px" }}
        widgetIcon={
          <AccountBalanceWalletIcon
            sx={{ color: "#007475" }}
          ></AccountBalanceWalletIcon>
        }
        isEmpty={props.toggle ? false : true}
        emptyMessage={
          <Stack>
            <Typography
              startDecorator={<InfoIcon fontSize="small"></InfoIcon>}
              color="primary"
            >
              Please Select Receipt Type
            </Typography>
          </Stack>
        }
        toolbar={
          <Stack
            direction={"row"}
            sx={{
              display: "flex",
            }}
            gap={1}
          >
            {getMoneyReceiptDetails?.receipt_number && (
              <React.Fragment>
                <FormLabelAT>{"Receipt. No."}</FormLabelAT>
                <Tooltip arrow title={"Receipt Number"}>
                  <Chip
                    color="primary"
                    variant="solid"
                    size="sm"
                    onClick={function() {}}
                    sx={{
                      "--Chip-minHeight": "1px",
                    }}
                  >
                    {" "}
                    {getMoneyReceiptDetails?.receipt_number}
                  </Chip>
                </Tooltip>
              </React.Fragment>
            )}

            {getMoneyReceiptDetails?.dt_received_date_time && (
              <FormLabelAT>{`Received Date : ${isParseDateFormatter(
                getMoneyReceiptDetails?.dt_received_date_time,
                GlobalDateFormat()
              )}`}</FormLabelAT>
            )}
          </Stack>
        }
      >
        <Box>
          <Loader2
            sx={{ display: Boolean(props.isLoading) ? "flex" : "none" }}
            msg={`Loading Bill  Details ..`}
          ></Loader2>

          {getMoneyReceiptDetails ? (
            <Stack
              direction="column"
              sx={{
                visibility: Boolean(props.isLoading) ? "hidden" : "visible",
              }}
            >
              {getMoneyReceiptDetails?.verification_number !== null &&
                columns?.lbl_verification_no?.column_visibility && (
                  <Stack direction="row" alignItems="center" spacing={1}>
                    <Typography
                      fontSize={"sm"}
                      fontWeight="bold"
                      sx={{ minWidth: "136px" }}
                    >
                      {columns?.lbl_verification_no?.column_display_name_1}
                    </Typography>
                    :{" "}
                    <Typography fontSize={"small"} fontWeight="bold">
                      {getMoneyReceiptDetails?.verification_number}
                    </Typography>
                  </Stack>
                )}
              {getMoneyReceiptDetails?.transaction_value &&
                columns?.lbl_transaction_type?.column_visibility && (
                  <Stack direction="row" alignItems="center" spacing={1}>
                    <Typography
                      sx={{ minWidth: "136px" }}
                      fontSize={"sm"}
                      fontWeight="bold"
                    >
                      {columns?.lbl_transaction_type?.column_display_name_1}{" "}
                    </Typography>
                    :{" "}
                    <Typography fontSize={"small"} fontWeight="bold">
                      {getMoneyReceiptDetails?.transaction_value}
                    </Typography>
                  </Stack>
                )}
              {getMoneyReceiptDetails?.instrument_number &&
                columns?.lbl_transaction_no?.column_visibility && (
                  <Stack direction="row" alignItems="center" spacing={1}>
                    <Typography
                      sx={{ minWidth: "136px" }}
                      fontSize={"sm"}
                      fontWeight="bold"
                    >
                      {columns?.lbl_transaction_no?.column_display_name_1}{" "}
                    </Typography>
                    :{" "}
                    <Typography fontSize={"small"} fontWeight="bold">
                      {getMoneyReceiptDetails?.instrument_number}
                    </Typography>
                  </Stack>
                )}
              {getMoneyReceiptDetails?.instrument_date &&
                columns?.lbl_transaction_date?.column_visibility && (
                  <Stack direction="row" alignItems="center" spacing={1}>
                    <Typography
                      sx={{ minWidth: "136px" }}
                      fontSize={"sm"}
                      fontWeight="bold"
                    >
                      {columns?.lbl_transaction_date?.column_display_name_1}{" "}
                    </Typography>
                    :{" "}
                    <Typography fontSize={"small"} fontWeight="bold">
                      {format(
                        parseJSONDate(
                          getMoneyReceiptDetails?.instrument_date ?? new Date()
                        ),
                        GlobalDateFormat()
                      )}
                    </Typography>
                  </Stack>
                )}
              {getMoneyReceiptDetails?.txt_admn_no &&
                columns?.lbl_admission_no?.column_visibility &&
                (props?.toggle === "IPD" || props?.toggle === "booking") && (
                  <Stack direction="row" alignItems="center" spacing={1}>
                    <Typography
                      sx={{ minWidth: "136px" }}
                      fontSize={"sm"}
                      fontWeight="bold"
                    >
                      {columns?.lbl_admission_no?.column_display_name_1}{" "}
                    </Typography>
                    :{" "}
                    <Typography fontSize={"small"} fontWeight="bold">
                      {getMoneyReceiptDetails?.txt_admn_no}
                    </Typography>
                  </Stack>
                )}
              {getMoneyReceiptDetails?.txt_bill_no &&
                columns?.lbl_bill_no?.column_visibility &&
                (props?.toggle === "IPD" || props?.toggle === "OPD") && (
                  <Stack direction="row" alignItems="center" spacing={1}>
                    <Typography
                      sx={{ minWidth: "136px" }}
                      fontSize={"sm"}
                      fontWeight="bold"
                    >
                      {columns?.lbl_bill_no?.column_display_name_1}
                    </Typography>
                    :{" "}
                    <Typography fontSize={"small"} fontWeight="bold">
                      {getMoneyReceiptDetails?.txt_bill_no}
                    </Typography>
                  </Stack>
                )}
              {getMoneyReceiptDetails?.txt_reg_no &&
                columns?.lbl_bill_no?.column_visibility &&
                props?.toggle === "reg" && (
                  <Stack direction="row" alignItems="center" spacing={1}>
                    <Typography
                      sx={{ minWidth: "136px" }}
                      fontSize={"sm"}
                      fontWeight="bold"
                    >
                      UHID No
                    </Typography>
                    :{" "}
                    <Typography fontSize={"small"} fontWeight="bold">
                      {getMoneyReceiptDetails?.txt_reg_no}
                    </Typography>
                  </Stack>
                )}
              {getMoneyReceiptDetails?.receipt_mode &&
                columns?.lbl_mode?.column_visibility && (
                  <Stack direction="row" alignItems="center" spacing={1}>
                    <Typography
                      sx={{ minWidth: "136px" }}
                      fontSize={"sm"}
                      fontWeight="bold"
                    >
                      {columns?.lbl_mode?.column_display_name_1}
                    </Typography>
                    :{" "}
                    <Typography fontSize={"small"} fontWeight="bold">
                      {getMoneyReceiptDetails?.receipt_mode}
                    </Typography>
                  </Stack>
                )}
              {/* {(getMoneyReceiptDetails?.cancel_status) && ( */}
              <Stack direction="row" alignItems="center" spacing={1}>
                <Typography
                  sx={{ minWidth: "136px" }}
                  fontSize={"sm"}
                  fontWeight="bold"
                  color="danger"
                >
                  Cancel Status
                </Typography>
                :{" "}
                <Typography
                  fontSize={"small"}
                  color="danger"
                  fontWeight="bold"
                  sx={{
                    fontSize: {
                      xs: "0.715rem",
                      sm: "0.715rem",
                    },
                  }}
                >
                  {getMoneyReceiptDetails?.status}
                </Typography>
              </Stack>
              {/* )} */}
              {props?.toggle === "reg" && (
                <Stack direction="row" alignItems="center" spacing={1}>
                  <Typography
                    sx={{ minWidth: "136px" }}
                    fontSize={"sm"}
                    fontWeight="bold"
                  >
                    Balance Amount
                  </Typography>
                  :{" "}
                  <Typography fontSize={"small"} fontWeight="bold">
                    {Number(getMoneyReceiptDetails?.balance_amount)}
                  </Typography>
                </Stack>
              )}

              {getMoneyReceiptDetails?.txt_received_amount !== null &&
                columns?.lbl_amount?.column_visibility && (
                  <Stack direction="row" alignItems="center" spacing={1}>
                    <Typography
                      sx={{ minWidth: "136px" }}
                      fontSize={"sm"}
                      fontWeight="bold"
                    >
                      {columns?.lbl_amount?.column_display_name_1}
                    </Typography>
                    :{" "}
                    <Typography fontSize={"small"} fontWeight="bold">
                      {getMoneyReceiptDetails?.txt_received_amount}
                    </Typography>
                  </Stack>
                )}
              {props?.toggle !== "corporate" &&
                getMoneyReceiptDetails?.bill_amount_actual !== null &&
                props?.toggle !== "reg" &&
                columns?.lbl_billing_amount?.column_visibility && (
                  <Stack direction="row" alignItems="center" spacing={1}>
                    <Typography
                      sx={{ minWidth: "136px" }}
                      fontSize={"sm"}
                      fontWeight="bold"
                    >
                      {columns?.lbl_billing_amount?.column_display_name_1}
                    </Typography>
                    :{" "}
                    <Typography fontSize={"small"} fontWeight="bold">
                      {getMoneyReceiptDetails?.bill_amount_actual}
                    </Typography>
                  </Stack>
                )}
              {props?.toggle !== "corporate" &&
                getMoneyReceiptDetails?.disc_amt !== null &&
                props?.toggle !== "reg" &&
                columns?.lbl_discount_amount?.column_visibility && (
                  <Stack direction="row" alignItems="center" spacing={1}>
                    <Typography
                      sx={{ minWidth: "136px" }}
                      fontSize={"sm"}
                      fontWeight="bold"
                    >
                      {columns?.lbl_discount_amount?.column_display_name_1}
                    </Typography>
                    :{" "}
                    <Typography fontSize={"small"} fontWeight="bold">
                      {getMoneyReceiptDetails?.disc_amt}
                    </Typography>
                  </Stack>
                )}
              {props?.toggle !== "corporate" &&
                getMoneyReceiptDetails?.charge_amt !== null &&
                props?.toggle !== "reg" &&
                columns?.lbl_charge_amount?.column_visibility && (
                  <Stack direction="row" alignItems="center" spacing={1}>
                    <Typography
                      sx={{ minWidth: "136px" }}
                      fontSize={"sm"}
                      fontWeight="bold"
                    >
                      {columns?.lbl_charge_amount?.column_display_name_1}
                    </Typography>
                    :{" "}
                    <Typography fontSize={"small"} fontWeight="bold">
                      {getMoneyReceiptDetails?.charge_amt}
                    </Typography>
                  </Stack>
                )}
              {props?.toggle !== "corporate" &&
                getMoneyReceiptDetails?.paid_amt !== null &&
                props?.toggle !== "reg" &&
                columns?.lbl_paid_amount?.column_visibility && (
                  <Stack direction="row" alignItems="center" spacing={1}>
                    <Typography
                      sx={{ minWidth: "136px" }}
                      fontSize={"sm"}
                      fontWeight="bold"
                    >
                      {columns?.lbl_paid_amount?.column_display_name_1}
                    </Typography>
                    :{" "}
                    <Typography fontSize={"small"} fontWeight="bold">
                      {getMoneyReceiptDetails?.paid_amt}
                    </Typography>
                  </Stack>
                )}
              {props?.toggle !== "corporate" &&
                getMoneyReceiptDetails?.dues_amt !== null &&
                props?.toggle !== "reg" &&
                columns?.lbl_dues_amount?.column_visibility && (
                  <Stack direction="row" alignItems="center" spacing={1}>
                    <Typography
                      sx={{ minWidth: "136px" }}
                      fontSize={"sm"}
                      fontWeight="bold"
                    >
                      {columns?.lbl_dues_amount?.column_display_name_1}
                    </Typography>
                    :{" "}
                    <Typography fontSize={"small"} fontWeight="bold">
                      {getMoneyReceiptDetails?.dues_amt}
                    </Typography>
                  </Stack>
                )}
              {columns?.lbl_deposite_to?.column_visibility && (
                <Stack direction="row" alignItems="center" spacing={1}>
                  <Typography
                    sx={{ minWidth: "136px" }}
                    fontSize={"sm"}
                    fontWeight="bold"
                  >
                    {columns?.lbl_deposite_to?.column_display_name_1}
                  </Typography>
                  :{" "}
                  <Typography fontSize={"small"} fontWeight="bold">
                    {getMoneyReceiptDetails?.bank_name}{" "}
                    {getMoneyReceiptDetails?.account_number}
                  </Typography>
                </Stack>
              )}
              {/* {(getMoneyReceiptDetails?.swt_narration) && (columns?.lbl_narration?.column_visibility) && (
                                <Stack direction='row' alignItems='center' spacing={1}>
                                    <Typography sx={{ minWidth: '136px' }} fontSize={'sm'} fontWeight='bold'>{columns?.lbl_narration?.column_display_name_1} </Typography>
                                    : <Typography fontSize={'small'} fontWeight='bold'>{getMoneyReceiptDetails?.swt_narration === true ? "Active" : "Inactive"}</Typography>
                                </Stack>
                            )} */}
              {/* {(getMoneyReceiptDetails?.txt_narration_description) && (columns?.lbl_narration_desc?.column_visibility) && (
                                <Stack direction='row' alignItems='center' spacing={1}>
                                    <Typography sx={{ minWidth: '80px' }} fontSize={'sm'} fontWeight='bold'>{columns?.lbl_narration_desc?.column_display_name_1}</Typography>
                                    : <Typography fontSize={'small'} fontWeight='bold'>{getMoneyReceiptDetails?.txt_narration_description}</Typography>
                                </Stack>
                            )} */}

              {columns?.lbl_payable_amount?.column_visibility && (
                <Stack direction="row" alignItems="center" spacing={1}>
                  <Typography
                    sx={{ minWidth: "136px" }}
                    fontSize={"sm"}
                    fontWeight="bold"
                  >
                    {columns?.lbl_payable_amount?.column_display_name_1}
                  </Typography>
                  :{" "}
                  <Typography fontSize={"small"} fontWeight="bold">
                    {" "}
                    {duesDetail.payable_amount}
                  </Typography>
                </Stack>
              )}
              {columns?.lbl_request_no?.column_visibility &&
                props?.toggle === "services" && (
                  <Stack direction="row" alignItems="center" spacing={1}>
                    <Typography
                      sx={{ minWidth: "136px" }}
                      fontSize={"sm"}
                      fontWeight="bold"
                    >
                      {columns?.lbl_request_no?.column_display_name_1}{" "}
                      {duesDetail.request_number}
                    </Typography>
                    :{" "}
                    <Typography fontSize={"small"} fontWeight="bold">
                      {" "}
                      5675765754
                    </Typography>
                  </Stack>
                )}

              {columns?.lbl_request_date?.column_visibility &&
                props?.toggle === "services" && (
                  <Stack direction="row" alignItems="center" spacing={1}>
                    <Typography
                      sx={{ minWidth: "136px" }}
                      fontSize={"sm"}
                      fontWeight="bold"
                    >
                      {columns?.lbl_request_date?.column_display_name_1}{" "}
                      {format(
                        parseJSONDate(duesDetail.request_date ?? new Date()),
                        GlobalDateFormat()
                      )}
                    </Typography>
                    :{" "}
                    <Typography fontSize={"small"} fontWeight="bold">
                      {" "}
                      5675765754
                    </Typography>
                  </Stack>
                )}

              {columns?.lbl_required_duration?.column_visibility &&
                props?.toggle === "services" && (
                  <Stack direction="row" alignItems="center" spacing={1}>
                    <Typography
                      sx={{ minWidth: "136px" }}
                      fontSize={"sm"}
                      fontWeight="bold"
                    >
                      {columns?.lbl_required_duration?.column_display_name_1}
                      {duesDetail.required_duration}
                    </Typography>
                    :{" "}
                    <Typography fontSize={"small"} fontWeight="bold">
                      {" "}
                      5675765754
                    </Typography>
                  </Stack>
                )}
              {columns?.lbl_service_availed?.column_visibility &&
                props?.toggle === "services" && (
                  <Stack direction="row" alignItems="center" spacing={1}>
                    <Typography
                      sx={{ minWidth: "136px" }}
                      fontSize={"sm"}
                      fontWeight="bold"
                    >
                      {columns?.lbl_service_availed?.column_display_name_1}
                    </Typography>
                    :{" "}
                    <Typography fontSize={"small"} fontWeight="bold">
                      {" "}
                      {duesDetail.service_avail_amount}
                    </Typography>
                  </Stack>
                )}
              {columns?.lbl_remaining_amount?.column_visibility &&
                props?.toggle === "services" && (
                  <Stack
                    sx={{ minWidth: "136px" }}
                    direction="row"
                    alignItems="center"
                    spacing={1}
                  >
                    <Typography fontSize={"sm"} fontWeight="bold">
                      {columns?.lbl_remaining_amount?.column_display_name_1}
                    </Typography>
                    :{" "}
                    <Typography fontSize={"small"} fontWeight="bold">
                      {" "}
                      {duesDetail.remaining_amount}
                    </Typography>
                  </Stack>
                )}

              {props?.toggle === "corporate" && (
                <Stack direction="row" alignItems="center" spacing={1}>
                  <Typography
                    sx={{ minWidth: "136px" }}
                    fontSize={"sm"}
                    fontWeight="bold"
                  >
                    On Account Amount{" "}
                  </Typography>
                  :{" "}
                  <Typography fontSize={"small"} fontWeight="bold">
                    {getMoneyReceiptDetails?.on_account_amount}
                  </Typography>
                </Stack>
              )}

              {props?.toggle === "corporate" &&
                getMoneyReceiptDetails?.txt_authorized_bill_amt && (
                  <Stack
                    sx={{ minWidth: "136px" }}
                    direction="row"
                    alignItems="center"
                    spacing={1}
                  >
                    <Typography fontSize={"sm"} fontWeight="bold">
                      Authorization Bill Amt
                    </Typography>
                    :{" "}
                    <Typography fontSize={"small"} fontWeight="bold">
                      {" "}
                      {getMoneyReceiptDetails?.txt_authorized_bill_amt}
                    </Typography>
                  </Stack>
                )}
              {/* {props?.toggle === "corporate" && getMoneyReceiptDetails?.txt_actual_received && (
                                <Stack sx={{ minWidth: '136px' }} direction='row' alignItems='center' spacing={1}>
                                    <Typography fontSize={'sm'} fontWeight='bold'>Actual Received Amount</Typography>
                                    : <Typography fontSize={'small'} fontWeight='bold'> {getMoneyReceiptDetails?.txt_actual_received}</Typography>
                                </Stack>
                            )} */}

              {getMoneyReceiptDetails?.txt_narration_description &&
                columns?.lbl_narration_desc?.column_visibility && (
                  <Stack
                    direction="column"
                    spacing={0.5}
                    sx={{ width: "100%" }}
                  >
                    <Typography
                      fontSize={"sm"}
                      fontWeight="bold"
                      sx={{ minWidth: "80px" }}
                    >
                      {/* {columns?.lbl_narration_desc?.column_display_name_1} : */}
                      Narration Description :
                    </Typography>
                    <Typography
                      fontSize={"small"}
                      fontWeight="bold"
                      sx={{ whiteSpace: "pre-wrap" }}
                    >
                      {getMoneyReceiptDetails?.txt_narration_description}
                    </Typography>
                  </Stack>
                )}
            </Stack>
          ) : (
            <Box
              display={"flex"}
              justifyContent={"center"}
              sx={{
                visibility: Boolean(props.isLoading) ? "hidden" : "visible",
              }}
            >
              <Typography level="h4">Data Not Found</Typography>
            </Box>
          )}
        </Box>
      </LayoutSet1>
    </FormProvider>
  );
};

export default React.memo(Bms_money_receipts_bill_details_segment);
Bms_money_receipts_bill_details_segment.displayName =
  "Bms_money_receipts_bill_details_segment";
