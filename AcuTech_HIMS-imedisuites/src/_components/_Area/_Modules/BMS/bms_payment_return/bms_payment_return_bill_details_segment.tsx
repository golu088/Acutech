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
import { IPaymentReturnFormTabDetails } from "./Ibms_payment_return_segment";
import InfoIcon from "@mui/icons-material/Info";
import AccountBalanceWalletIcon from "@mui/icons-material/AccountBalanceWallet";
import { IPaymentDetails } from "./bms_payment_return_section";
import Loader2 from "../../../../_Layouts/Loader2";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
interface IProps {
  isLoading?: boolean;
  balanceAmount?: number;
  watchPatientId?: number;
  mPaymentDetails?: IPaymentDetails;
  toggle: string | undefined;
  tab_bill_details?: IPaymentReturnFormTabDetails;
  getPaymentDetails: any;
}
interface IinitValue {
  charge_amount: number;
  return_amount: number;
  remaining_amount: number;
  service_avail_amount: number;
  payable_amount: number;
  billing_header_id?: number | null;
  billing_number: string;
  request_number: string;
  request_date?: Date | null;
  patient_name: string;
  bill_amount: number;
  discount_amount?: number | null;
  paid_amount?: number | null;
  dues_amount?: number | null;
  receive_amount?: number | null;
  receive_date: Date;
  required_datetime_from?: Date | null;
  required_datetime_to?: Date | null;
  required_duration: string;
  transaction_number: string;
  transaction_date?: Date | null;
  mode?: number | null;
  bank: string;
  branch: string;
  remarks: string;
  flag: number;
}

const initValue: IinitValue = {
  billing_header_id: null,
  billing_number: "",
  request_number: "",
  request_date: null,
  patient_name: "",
  bill_amount: 0,
  discount_amount: 0,
  paid_amount: 0,
  dues_amount: 0,
  receive_amount: null,
  receive_date: new Date(),
  required_datetime_from: null,
  required_datetime_to: null,
  required_duration: "",
  transaction_number: "",
  transaction_date: new Date(),
  mode: 0,
  bank: "",
  branch: "",
  remarks: "",
  flag: 0,
  charge_amount: 0,
  return_amount: 0,
  remaining_amount: 0,
  service_avail_amount: 0,
  payable_amount: 0,
};

const Bms_payment_return_bill_details_segment = React.forwardRef(
  (props: IProps, ref) => {
    const vData = props?.mPaymentDetails;
    console.log("mPaymentDetails", props?.mPaymentDetails);

    const tab_bill_details = props?.tab_bill_details;
    const columns = props?.tab_bill_details?.columns;
    const [duesDetail, setDuesDetail] = React.useState<IinitValue>(initValue);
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

    return (
      <FormProvider {...formMethods}>
        <LayoutSet1
          title={
            props?.toggle === "reg"
              ? "Account Details"
              : tab_bill_details?.tab_display_name_1
          }
          sx={{ minHeight: "200px" }}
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
              {props?.getPaymentDetails?.payment_number && (
                <React.Fragment>
                  <FormLabelAT>{"Payment No."}</FormLabelAT>
                  <Tooltip arrow title={"Payment Number"}>
                    <Chip
                      color="primary"
                      variant="solid"
                      size="sm"
                      sx={{
                        "--Chip-minHeight": "1px",
                      }}
                    >
                      {" "}
                      {props?.getPaymentDetails?.payment_number}
                    </Chip>
                  </Tooltip>
                </React.Fragment>
              )}

              {props?.getPaymentDetails?.dt_payment_date_time && (
                <FormLabelAT>{`Payment Date : ${isParseDateFormatter(
                  props?.getPaymentDetails?.dt_payment_date_time,
                  GlobalDateFormat()
                )}`}</FormLabelAT>
              )}
            </Stack>
          }
        >
          <Loader2
            sx={{ display: Boolean(props.isLoading) ? "flex" : "none" }}
            msg={`Loading Payment Bill  Details...`}
          ></Loader2>
          {vData ? (
            <Stack
              direction="column"
              sx={{
                visibility: Boolean(props.isLoading) ? "hidden" : "visible",
              }}
            >
              {props?.toggle !== "reg" &&
                columns?.lbl_verification_no?.column_visibility && (
                  <Stack direction="row" alignItems="center" spacing={1}>
                    <Typography
                      fontSize={"sm"}
                      fontWeight="bold"
                      sx={{ minWidth: "135px" }}
                    >
                      {columns?.lbl_verification_no?.column_display_name_1}{" "}
                    </Typography>
                    :{" "}
                    <Typography fontSize={"small"} fontWeight="bold">
                      {" "}
                    </Typography>
                  </Stack>
                )}
              {props?.toggle === "reg" && (
                <Stack direction="row" alignItems="center" spacing={1}>
                  <Typography
                    fontSize={"sm"}
                    fontWeight="bold"
                    sx={{ minWidth: "135px" }}
                  >
                    Balance Amount
                  </Typography>
                  :{" "}
                  <Typography fontSize={"small"} fontWeight="bold">
                    {" "}
                    {vData?.balance_amount
                      ? vData?.balance_amount
                      : props?.balanceAmount}
                  </Typography>
                </Stack>
              )}
              {props?.toggle === "reg" && vData?.txt_reg_no && (
                <Stack direction="row" alignItems="center" spacing={1}>
                  <Typography
                    fontSize={"sm"}
                    fontWeight="bold"
                    sx={{ minWidth: "135px" }}
                  >
                    UHID No
                  </Typography>
                  :{" "}
                  <Typography fontSize={"small"} fontWeight="bold">
                    {" "}
                    {vData?.txt_reg_no}
                  </Typography>
                </Stack>
              )}

              {vData?.transaction_value &&
                columns?.lbl_transaction_type?.column_visibility && (
                  <Stack direction="row" alignItems="center" spacing={1}>
                    <Typography
                      fontSize={"sm"}
                      fontWeight="bold"
                      sx={{ minWidth: "135px" }}
                    >
                      {columns?.lbl_transaction_type?.column_display_name_1}{" "}
                    </Typography>
                    :{" "}
                    <Typography fontSize={"small"} fontWeight="bold">
                      {vData?.transaction_value}
                    </Typography>
                  </Stack>
                )}
              {vData?.instrument_number &&
                columns?.lbl_transaction_no?.column_visibility && (
                  <Stack direction="row" alignItems="center" spacing={1}>
                    <Typography
                      fontSize={"sm"}
                      fontWeight="bold"
                      sx={{ minWidth: "135px" }}
                    >
                      {columns?.lbl_transaction_no?.column_display_name_1}
                    </Typography>
                    :{" "}
                    <Typography fontSize={"small"} fontWeight="bold">
                      {vData?.instrument_number}
                    </Typography>
                  </Stack>
                )}
              {vData?.instrument_date !== null &&
                columns?.lbl_transaction_date?.column_visibility && (
                  <Stack direction="row" alignItems="center" spacing={1}>
                    <Typography
                      fontSize={"sm"}
                      fontWeight="bold"
                      sx={{ minWidth: "135px" }}
                    >
                      {columns?.lbl_transaction_date?.column_display_name_1}{" "}
                    </Typography>
                    :{" "}
                    <Typography fontSize={"small"} fontWeight="bold">
                      {vData?.instrument_date?.toLocaleString()}
                    </Typography>
                  </Stack>
                )}
              {/* {columns?.lbl_registration_no?.column_visibility && (
                        // <Grid xs={12} sm={6}>
                            <Stack direction='row' alignItems='center' spacing={1}>
                            <Typography fontSize={'sm'} fontWeight='bold' sx={{ minWidth: '150px'}}>{columns?.lbl_registration_no?.column_display_name_1} </Typography>
                            : <Typography fontSize={'small'} fontWeight='bold'> 5675765754</Typography>
                            </Stack>
                        // </Grid>
                    )} */}
              {vData?.txt_admn_no !== null &&
                props?.toggle === "IPD" &&
                columns?.lbl_admission_no?.column_visibility && (
                  <Stack direction="row" alignItems="center" spacing={1}>
                    <Typography
                      fontSize={"sm"}
                      fontWeight="bold"
                      sx={{ minWidth: "135px" }}
                    >
                      {columns?.lbl_admission_no?.column_display_name_1}{" "}
                    </Typography>
                    :{" "}
                    <Typography fontSize={"small"} fontWeight="bold">
                      {vData?.txt_admn_no}
                    </Typography>
                  </Stack>
                )}
              {((vData?.txt_bill_no !== null && props?.toggle === "OPD") ||
                (props?.toggle === "creditMemo" &&
                  columns?.lbl_bill_no?.column_visibility)) && (
                  <Stack direction="row" alignItems="center" spacing={1}>
                    <Typography
                      fontSize={"sm"}
                      fontWeight="bold"
                      sx={{ minWidth: "135px" }}
                    >
                      {columns?.lbl_bill_no?.column_display_name_1}
                    </Typography>
                    :{" "}
                    <Typography fontSize={"small"} fontWeight="bold">
                      {vData?.txt_bill_no}
                    </Typography>
                  </Stack>
                )}

              {vData?.payment_mode && columns?.lbl_mode?.column_visibility && (
                <Stack direction="row" alignItems="center" spacing={1}>
                  <Typography
                    fontSize={"sm"}
                    fontWeight="bold"
                    sx={{ minWidth: "135px" }}
                  >
                    Payment {columns?.lbl_mode?.column_display_name_1}
                  </Typography>
                  :{" "}
                  <Typography fontSize={"small"} fontWeight="bold">
                    {vData?.payment_mode}
                  </Typography>
                </Stack>
              )}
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
                  {vData?.status}
                </Typography>
              </Stack>

              {vData?.return_amount !== null &&
                columns?.lbl_amount?.column_visibility && (
                  <Stack direction="row" alignItems="center" spacing={1}>
                    <Typography
                      fontSize={"sm"}
                      fontWeight="bold"
                      sx={{ minWidth: "135px" }}
                    >
                      Return {columns?.lbl_amount?.column_display_name_1}
                    </Typography>
                    :{" "}
                    <Typography fontSize={"small"} fontWeight="bold">
                      {" "}
                      {vData?.return_amount}
                    </Typography>
                  </Stack>
                )}
              {/* {columns?.lbl_billing_amount?.column_visibility && (
                            <Stack direction='row' alignItems='center' spacing={1}>
                                <Typography fontSize={'sm'} fontWeight='bold' sx={{ minWidth: '135px' }}>{columns?.lbl_billing_amount?.column_display_name_1}</Typography>
                                : <Typography fontSize={'small'} fontWeight='bold'>675856865</Typography>
                            </Stack>
                        )}
                        {columns?.lbl_discount_amount?.column_visibility && (
                            <Stack direction='row' alignItems='center' spacing={1}>
                                <Typography fontSize={'sm'} fontWeight='bold' sx={{ minWidth: '135px' }}>{columns?.lbl_discount_amount?.column_display_name_1}</Typography>
                                : <Typography fontSize={'small'} fontWeight='bold'>676853564546</Typography>
                            </Stack>
                        )} */}
              {props?.toggle !== "reg" &&
                vData?.charge_amt !== null &&
                columns?.lbl_charge_amount?.column_visibility && (
                  <Stack direction="row" alignItems="center" spacing={1}>
                    <Typography
                      fontSize={"sm"}
                      fontWeight="bold"
                      sx={{ minWidth: "135px" }}
                    >
                      {columns?.lbl_charge_amount?.column_display_name_1}
                    </Typography>
                    :{" "}
                    <Typography fontSize={"small"} fontWeight="bold">
                      {vData?.charge_amt}
                    </Typography>
                  </Stack>
                )}
              {props?.toggle !== "reg" &&
                vData?.paid_amt !== null &&
                columns?.lbl_paid_amount?.column_visibility && (
                  <Stack direction="row" alignItems="center" spacing={1}>
                    <Typography
                      fontSize={"sm"}
                      fontWeight="bold"
                      sx={{ minWidth: "135px" }}
                    >
                      {columns?.lbl_paid_amount?.column_display_name_1}
                    </Typography>
                    :{" "}
                    <Typography fontSize={"small"} fontWeight="bold">
                      {vData?.paid_amt}
                    </Typography>
                  </Stack>
                )}
              {props?.toggle !== "reg" &&
                vData?.dues_amt !== null &&
                columns?.lbl_dues_amount?.column_visibility && (
                  <Stack direction="row" alignItems="center" spacing={1}>
                    <Typography
                      fontSize={"sm"}
                      fontWeight="bold"
                      sx={{ minWidth: "135px" }}
                    >
                      {columns?.lbl_dues_amount?.column_display_name_1}
                    </Typography>
                    :{" "}
                    <Typography fontSize={"small"} fontWeight="bold">
                      {vData?.dues_amt}
                    </Typography>
                  </Stack>
                )}
              {columns?.lbl_deposite_to?.column_visibility && (
                <Stack direction="row" alignItems="center" spacing={1}>
                  <Typography
                    fontSize={"sm"}
                    fontWeight="bold"
                    sx={{ minWidth: "135px" }}
                  >
                    {columns?.lbl_deposite_to?.column_display_name_1}
                  </Typography>
                  :{" "}
                  <Typography fontSize={"small"} fontWeight="bold">
                    {vData?.bank_name} {vData?.account_number}
                  </Typography>
                </Stack>
              )}
              {/* {vData?.swt_narration && columns?.lbl_narration?.column_visibility && (
                            <Stack direction='row' alignItems='center' spacing={1}>
                                <Typography fontSize={'sm'} fontWeight='bold' sx={{ minWidth: '135px' }}>{columns?.lbl_narration?.column_display_name_1}</Typography>
                                : <Typography fontSize={'small'} fontWeight='bold'>{Boolean(vData?.swt_narration) === true ? "Active" : "Inactive"}</Typography>
                            </Stack>
                        )} */}
              {/* {columns?.lbl_narration_desc?.column_visibility && ( */}
              {/* {vData?.txt_narration_description && (
                            <Stack direction='row' alignItems='center' spacing={1}>
                                <Typography fontSize={'sm'} fontWeight='bold' sx={{ minWidth: '135px' }}>Narration Description</Typography>
                                : <Typography fontSize={'small'} fontWeight='bold'>{vData?.txt_narration_description}</Typography>
                            </Stack>
                        )} */}
              {vData?.txt_narration_description && (
                <Stack direction="column" spacing={0.5} sx={{ width: "100%" }}>
                  <Typography
                    fontSize={"sm"}
                    fontWeight="bold"
                    sx={{ minWidth: "135px" }}
                  >
                    {/* {columns?.lbl_narration_desc?.column_display_name_1} : */}
                    Narration Description :
                  </Typography>
                  <Typography
                    fontSize={"small"}
                    fontWeight="bold"
                    sx={{ whiteSpace: "pre-wrap" }}
                  >
                    {vData?.txt_narration_description}
                  </Typography>
                </Stack>
              )}
              {/* )} */}

              {columns?.lbl_payable_amount?.column_visibility && (
                <Stack direction="row" alignItems="center" spacing={1}>
                  <Typography
                    fontSize={"sm"}
                    fontWeight="bold"
                    sx={{ minWidth: "135px" }}
                  >
                    {columns?.lbl_payable_amount?.column_display_name_1}
                  </Typography>
                  :{" "}
                  <Typography fontSize={"small"} fontWeight="bold">
                    43464565676
                  </Typography>
                </Stack>
              )}
              {props?.toggle === "services" &&
                columns?.lbl_request_no?.column_visibility && (
                  <Stack direction="row" alignItems="center" spacing={1}>
                    <Typography
                      fontSize={"sm"}
                      fontWeight="bold"
                      sx={{ minWidth: "135px" }}
                    >
                      {columns?.lbl_request_no?.column_display_name_1}
                    </Typography>
                    :{" "}
                    <Typography fontSize={"small"} fontWeight="bold">
                      {" "}
                      567576
                    </Typography>
                  </Stack>
                )}
              {props?.toggle === "services" &&
                columns?.lbl_request_date?.column_visibility && (
                  <Stack direction="row" alignItems="center" spacing={1}>
                    <Typography
                      fontSize={"sm"}
                      fontWeight="bold"
                      sx={{ minWidth: "135px" }}
                    >
                      {columns?.lbl_request_date?.column_display_name_1}{" "}
                    </Typography>
                    :{" "}
                    <Typography fontSize={"small"} fontWeight="bold">
                      {" "}
                      {format(
                        parseJSONDate(duesDetail.request_date ?? new Date()),
                        GlobalDateFormat()
                      )}
                    </Typography>
                  </Stack>
                )}
              {props?.toggle === "services" &&
                columns?.lbl_required_duration?.column_visibility && (
                  <Stack direction="row" alignItems="center" spacing={1}>
                    <Typography
                      fontSize={"sm"}
                      fontWeight="bold"
                      sx={{ minWidth: "135px" }}
                    >
                      {columns?.lbl_required_duration?.column_display_name_1}
                      {duesDetail.required_duration}
                    </Typography>
                    :{" "}
                    <Typography fontSize={"small"} fontWeight="bold">
                      {"30 "}
                    </Typography>
                  </Stack>
                )}
              {props?.toggle === "services" &&
                columns?.lbl_service_availed?.column_visibility && (
                  <Stack direction="row" alignItems="center" spacing={1}>
                    <Typography
                      fontSize={"sm"}
                      fontWeight="bold"
                      sx={{ minWidth: "135px" }}
                    >
                      {columns?.lbl_service_availed?.column_display_name_1}
                    </Typography>
                    :{" "}
                    <Typography fontSize={"small"} fontWeight="bold">
                      568658364
                    </Typography>
                  </Stack>
                )}
              {props?.toggle === "services" &&
                columns?.lbl_remaining_amount?.column_visibility && (
                  <Stack direction="row" alignItems="center" spacing={1}>
                    <Typography
                      fontSize={"sm"}
                      fontWeight="bold"
                      sx={{ minWidth: "135px" }}
                    >
                      {columns?.lbl_remaining_amount?.column_display_name_1}
                    </Typography>
                    :{" "}
                    <Typography fontSize={"small"} fontWeight="bold">
                      65876786746467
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
        </LayoutSet1>
      </FormProvider>
    );
  }
);

export default React.memo(Bms_payment_return_bill_details_segment);
Bms_payment_return_bill_details_segment.displayName =
  "Bms_payment_return_bill_details_segment";
