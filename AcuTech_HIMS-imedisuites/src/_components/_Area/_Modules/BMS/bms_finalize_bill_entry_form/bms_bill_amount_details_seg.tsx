"use client";
import * as React from "react";
import { FormProvider, useForm } from "react-hook-form";
import { Grid, Stack, Typography } from "@mui/joy";
import LayoutSet2 from "../../../../_Layouts/LayoutSet2";
import { IBillAmountDetailTabDetails } from "./Ibms_finalize_bill_sec";
interface IProps {
  tab_bill_amount_detail?: IBillAmountDetailTabDetails;
  billAmount?: any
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

const Bms_bill_amount_details_seg = ({ ...props }: IProps) => {
  const tab_bill_amount_detail = props?.tab_bill_amount_detail;
  const columns = props?.tab_bill_amount_detail?.columns;
  const BillAmountData = props?.billAmount;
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
      <LayoutSet2 title={tab_bill_amount_detail?.tab_display_name_1}>
        <Grid container mt={1} spacing={1}>
          {/* {columns?.transaction_no?.column_visibility && (
            <Grid  xs={12}   sm={6}  sx={{ order: columns?.transaction_no?.column_sequence_no }}     >
              <Typography fontSize={"sm"} fontWeight="bold">
                {columns?.transaction_no?.column_display_name_1}
              </Typography>
            </Grid>
          )} */}
          {/* {columns?.registration_no?.column_visibility && (
            <Grid xs={12} sm={6}  sx={{ order: columns?.registration_no?.column_sequence_no }}  >
              <Typography fontSize={"sm"} fontWeight="bold">
                {columns?.registration_no?.column_display_name_1}
              </Typography>
            </Grid>
          )} */}
          {/* {columns?.mode?.column_visibility && (
            <Grid   xs={12}     sm={6}sx={{ order: columns?.mode?.column_sequence_no }} >
              <Typography fontSize={"sm"} fontWeight="bold">
                {columns?.mode?.column_display_name_1}
              </Typography>
            </Grid>
          )} */}
          {columns?.billing_amount?.column_visibility && (
            <Grid xs={12} sm={3}   >
              <Stack direction='row' alignItems='center' spacing={1}>
                <Typography fontSize={'sm'} fontWeight='bold' sx={{ minWidth: "105px" }}>{columns?.billing_amount?.column_display_name_1}</Typography>
                <Typography fontSize={'sm'} fontWeight='bold'>:</Typography>
                <Typography fontSize={'sm'} fontWeight='bold'> ₹ {Number(BillAmountData?.bill_amount_actual ?? 0).toFixed(2) ?? "00.00"}</Typography>
              </Stack>
            </Grid>
          )}
          {columns?.dues_amount?.column_visibility && (
            <Grid xs={12} sm={3}  >
              <Stack direction='row' alignItems='center' spacing={1}>
                <Typography fontSize={'sm'} fontWeight='bold' sx={{ minWidth: "105px" }}>{columns?.dues_amount?.column_display_name_1}</Typography>
                <Typography fontSize={'sm'} fontWeight='bold'>:</Typography>
                <Typography fontSize={'sm'} fontWeight='bold'> ₹ {Number(BillAmountData?.dues_amt ?? 0).toFixed(2) ?? "00.00"}</Typography>
              </Stack>
            </Grid>
          )}
          {/* {columns?.narration_desc?.column_visibility && (
            <Grid xs={12} sm={6} sx={{ order: columns?.narration_desc?.column_sequence_no }}   >
              <Typography fontSize={"sm"} fontWeight="bold">
                {columns?.narration_desc?.column_display_name_1}
              </Typography>
            </Grid>
          )} */}
          {columns?.charge_amount?.column_visibility && (
            <Grid xs={12} sm={3}     >
              <Stack direction='row' alignItems='center' spacing={1}>
                <Typography fontSize={'sm'} fontWeight='bold' sx={{ minWidth: "105px" }}>{columns?.charge_amount?.column_display_name_1}</Typography>
                <Typography fontSize={'sm'} fontWeight='bold'>:</Typography>
                <Typography fontSize={'sm'} fontWeight='bold'> ₹ {Number(BillAmountData?.charge_amt ?? 0).toFixed(2) ?? "00.00"}</Typography>
              </Stack>
            </Grid>
          )}
          {/* {columns?.bill_no?.column_visibility && (
            <Grid xs={12} sm={3} sx={{ order: columns?.bill_no?.column_sequence_no }}    >
              <Typography fontSize={"sm"} fontWeight="bold">
                {columns?.bill_no?.column_display_name_1}
              </Typography>
            </Grid>
          )} */}
          {/* {columns?.transaction_type?.column_visibility && (
            <Grid xs={12} sm={6} sx={{ order: columns?.transaction_type?.column_sequence_no }}    >
              <Typography fontSize={"sm"} fontWeight="bold">
                {columns?.transaction_type?.column_display_name_1}
              </Typography>
            </Grid>
          )} */}
          {/* {columns?.transaction_date?.column_visibility && (
            <Grid xs={12} sm={6} sx={{ order: columns?.transaction_date?.column_sequence_no }}     >
              <Typography fontSize={"sm"} fontWeight="bold">
                {columns?.transaction_date?.column_display_name_1}
              </Typography>
            </Grid>
          )} */}
          {/* {columns?.patient_name?.column_visibility && (
            <Grid xs={12} sm={6} sx={{ order: columns?.patient_name?.column_sequence_no }}    >
              <Typography fontSize={"sm"} fontWeight="bold">
                {columns?.patient_name?.column_display_name_1}
              </Typography>
            </Grid>
          )} */}
          {columns?.amount?.column_visibility && (
            <Grid xs={12} sm={3}  >
              <Stack direction='row' alignItems='center' spacing={1}>
                <Typography fontSize={'sm'} fontWeight='bold' sx={{ minWidth: "105px" }}>{columns?.amount?.column_display_name_1}</Typography>
                <Typography fontSize={'sm'} fontWeight='bold'>:</Typography>
                <Typography fontSize={'sm'} fontWeight='bold'> ₹ {Number(BillAmountData?.bill_amount_actual ?? 0).toFixed(2) ?? "00.00"}</Typography>
              </Stack>
            </Grid>
          )}
          {columns?.paid_amount?.column_visibility && (
            <Grid xs={12} sm={3}     >
              <Stack direction='row' alignItems='center' spacing={1}>
                <Typography fontSize={'sm'} fontWeight='bold' sx={{ minWidth: "105px" }}>{columns?.paid_amount?.column_display_name_1}</Typography>
                <Typography fontSize={'sm'} fontWeight='bold'>:</Typography>
                <Typography fontSize={'sm'} fontWeight='bold'> ₹ {Number(BillAmountData?.paid_amt ?? 0).toFixed(2) ?? "00.00"}</Typography>
              </Stack>
            </Grid>
          )}
          {/* {columns?.narration?.column_visibility && (
            <Grid xs={12} sm={6} sx={{ order: columns?.narration?.column_sequence_no }}     >
              <Typography fontSize={"sm"} fontWeight="bold">
                {columns?.narration?.column_display_name_1}
              </Typography>
            </Grid>
          )} */}
          {columns?.discount_amount?.column_visibility && (
            <Grid xs={12} sm={3} >
              <Stack direction='row' alignItems='center' spacing={1}>
                <Typography fontSize={'sm'} fontWeight='bold' sx={{ minWidth: "105px" }}>{columns?.discount_amount?.column_display_name_1}</Typography>
                <Typography fontSize={'sm'} fontWeight='bold'>:</Typography>
                <Typography fontSize={'sm'} fontWeight='bold'> ₹ {Number(BillAmountData?.disc_amt ?? 0).toFixed(2) ?? "00.00"}</Typography>
              </Stack>
            </Grid>
          )}
          {/* {columns?.deposite_to?.column_visibility && (
            <Grid xs={12} sm={6} sx={{ order: columns?.deposite_to?.column_sequence_no }}    >
              <Typography fontSize={"sm"} fontWeight="bold">
                {columns?.deposite_to?.column_display_name_1}
              </Typography>
            </Grid>
          )} */}
          <Grid xs={12} sm={3}>
            <Stack direction='row' alignItems='center' spacing={1}>
              <Typography fontSize={'sm'} fontWeight='bold' sx={{ minWidth: "105px" }}>{"Invoice Amount"}</Typography>
              <Typography fontSize={'sm'} fontWeight='bold'>:</Typography>
              <Typography fontSize={'sm'} fontWeight='bold'> ₹ {Number(BillAmountData?.invoice_amt ?? 0).toFixed(2) ?? "00.00"}</Typography>
            </Stack>
          </Grid>



        </Grid>
      </LayoutSet2>
    </FormProvider>
  );
};

export default React.memo(Bms_bill_amount_details_seg);
Bms_bill_amount_details_seg.displayName = "Bms_bill_amount_details_seg";
