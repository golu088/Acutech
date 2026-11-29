'use client'
import React from 'react';
import { Grid, Typography } from '@mui/joy';
import LayoutSet2 from '../../../../_Layouts/LayoutSet2';
import { IPatientDischargeTabDetails } from './Ihcs_patient_descharge_section';
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';
import { GlobalDateTimeFormat, isParseDateFormatter } from '@acutech_utils/appConstants';

interface IProps {
    tab_patient_discharge_bill_details?: IPatientDischargeTabDetails;
    getBillDetails?: any;
}

interface IinitValue {
    verification_no: number;
    transaction_type: string;
    transaction_no: number;
    transaction_date: Date | null;
    charge_amount: number;
    remaining_amount: number;
    service_avail_amount: number;
    payable_amount: number;
    billing_header_id?: number | null;
    billing_number: number;
    request_number: number;
    request_date?: Date | null;
    patient_name: string;
    bill_amount: number;
    discount_amount?: number | null;
    paid_amount?: number | null;
    dues_amount?: number | null;
    required_duration: number;
    mode?: string | null;
    registration_no: number;
    amount: number;
    narration: true,
    narration_desc: string,
    deposite_to: Date,
    admission_no: Date,
    bill_no: number,
}

const initValue: IinitValue = {
    verification_no: 5465,
    transaction_type: 'IPD',
    transaction_no: 54457,
    transaction_date: new Date(),
    registration_no: 6564654,
    patient_name: "",
    mode: 'cash',
    amount: 500,
    bill_amount: 400,
    paid_amount: 500,
    dues_amount: 600,
    narration: true,
    narration_desc: "narration des",
    discount_amount: 700,
    charge_amount: 500,
    deposite_to: new Date,
    payable_amount: 1200,
    request_number: 400,
    admission_no: new Date,
    request_date: new Date,
    bill_no: 67,
    required_duration: 24,
    service_avail_amount: 100,
    remaining_amount: 200,
    billing_number: 564575,
};
const Hcs_patient_discharge_checkpoint_segment = (
    {
        ref,
        ...props
    }: IProps & {
        ref?: React.RefObject<unknown>;
    }
) => {
    const [duesDetail, setDuesDetail] = React.useState<IinitValue>(initValue);
    const tab_patient_discharge_bill_details = props?.tab_patient_discharge_bill_details;
    const columns = tab_patient_discharge_bill_details?.columns;
    const BillDetails = props?.getBillDetails;
    console.log("BillDetails", BillDetails);
    return (
        <LayoutSet2 expanded={true}
            title={tab_patient_discharge_bill_details?.tab_display_name_1}
            widgetIcon={<AccountBalanceWalletIcon sx={{ color: '#007475' }}></AccountBalanceWalletIcon>}
        >
            <Grid container mt={1} spacing={1}>
                {/* {columns?.lbl_verification_no?.column_visibility && (
                    <Grid xs={12} sm={6}>
                        <Typography fontSize={'sm'} fontWeight='bold'>{columns?.lbl_verification_no?.column_display_name_1} : {BillDetails?.verification_number}
                        </Typography>
                    </Grid>
                )} */}
                {/* {columns?.lbl_transaction_type?.column_visibility && (
                    <Grid xs={12} sm={6}>
                        <Typography fontSize={'sm'} fontWeight='bold'>{columns?.lbl_transaction_type?.column_display_name_1} : {BillDetails?.Pay_for}</Typography>
                    </Grid>)}
                {columns?.lbl_transaction_no?.column_visibility && (
                    <Grid xs={12} sm={6}>
                        <Typography fontSize={'sm'} fontWeight='bold'>{columns?.lbl_transaction_no?.column_display_name_1} : {BillDetails?.instrument_number}</Typography>
                    </Grid>
                )}
                {columns?.lbl_transaction_date?.column_visibility && (
                    <Grid xs={12} sm={6}>
                        <Typography fontSize={'sm'} fontWeight='bold'>{columns?.lbl_transaction_date?.column_display_name_1} :
                            {BillDetails?.dt_received_date_time ?isParseDateFormatter(BillDetails?.dt_received_date_time, GlobalDateTimeFormat())  : ''}
                        </Typography>
                    </Grid>
                )} */}
                {/* {columns?.lbl_registration_no?.column_visibility && (
                    <Grid xs={12} sm={6}>
                        <Typography fontSize={'sm'} fontWeight='bold'>{columns?.lbl_registration_no?.column_display_name_1} : {BillDetails?.txt_reg_no}</Typography>
                    </Grid>
                )}
                {columns?.lbl_patient_name?.column_visibility && (
                    <Grid xs={12} sm={6}>
                        <Typography fontSize={'sm'} fontWeight='bold'>{columns?.lbl_patient_name?.column_display_name_1} : {duesDetail?.patient_name}</Typography>
                    </Grid>
                )}
                {columns?.lbl_mode?.column_visibility && (
                    <Grid xs={12} sm={6}>
                        <Typography fontSize={'sm'} fontWeight='bold'>{columns?.lbl_mode?.column_display_name_1} : {BillDetails?.receipt_mode}</Typography>
                    </Grid>
                )} */}
                {/* {columns?.lbl_amount?.column_visibility && (
                    <Grid xs={12} sm={6}>
                        <Typography fontSize={'sm'} fontWeight='bold'>{columns?.lbl_amount?.column_display_name_1} : {duesDetail?.amount}</Typography>
                    </Grid>
                )} */}
                {columns?.lbl_billing_amount?.column_visibility && (
                    <Grid xs={12} sm={6}>
                        <Typography fontSize={'sm'} fontWeight='bold'>{columns?.lbl_billing_amount?.column_display_name_1}: {BillDetails?.bill_amount_actual}</Typography>
                    </Grid>
                )}
                {columns?.lbl_paid_amount?.column_visibility && (
                    <Grid xs={12} sm={6}>
                        <Typography fontSize={'sm'} fontWeight='bold'>{columns?.lbl_paid_amount?.column_display_name_1} : {BillDetails?.paid_amt}</Typography>
                    </Grid>
                )}
                {columns?.lbl_dues_amount?.column_visibility && (
                    <Grid xs={12} sm={6}>
                        <Typography fontSize={'sm'} fontWeight='bold'>{columns?.lbl_dues_amount?.column_display_name_1} : {BillDetails?.dues_amt}</Typography>
                    </Grid>
                )}

                {columns?.lbl_discount_amount?.column_visibility && (
                    <Grid xs={12} sm={6}>
                        <Typography fontSize={'sm'} fontWeight='bold'>{columns?.lbl_discount_amount?.column_display_name_1} : {BillDetails?.disc_amt}</Typography>
                    </Grid>
                )}
                {columns?.lbl_charge_amount?.column_visibility && (
                    <Grid xs={12} sm={6}>
                        <Typography fontSize={'sm'} fontWeight='bold'>{columns?.lbl_charge_amount?.column_display_name_1} : {BillDetails?.charge_amt}</Typography>
                    </Grid>
                )}
                {/* {columns?.lbl_deposite_to?.column_visibility && (
                    <Grid xs={12} sm={6}>
                        <Typography fontSize={'sm'} fontWeight='bold'>{columns?.lbl_deposite_to?.column_display_name_1} :
                            {duesDetail.deposite_to ? duesDetail.deposite_to.toLocaleDateString() : 'N/A'}
                        </Typography>
                    </Grid>
                )} */}
                {columns?.lbl_payable_amount?.column_visibility && (
                    <Grid xs={12} sm={6}>
                        <Typography fontSize={'sm'} fontWeight='bold'>{columns?.lbl_payable_amount?.column_display_name_1} : {BillDetails?.invoice_amt}</Typography>
                    </Grid>
                )}
                {/* {columns?.lbl_request_no?.column_visibility && (
                    <Grid xs={12} sm={6}>
                        <Typography fontSize={'sm'} fontWeight='bold'>{columns?.lbl_request_no?.column_display_name_1} : {duesDetail.request_number}</Typography>
                    </Grid>
                )} */}
                {/* {columns?.lbl_admission_no?.column_visibility && (
                    <Grid xs={12} sm={6}>
                        <Typography fontSize={'sm'} fontWeight='bold'>{columns?.lbl_admission_no?.column_display_name_1} :
                            {duesDetail.admission_no ? duesDetail.admission_no.toLocaleDateString() : 'N/A'}
                        </Typography>
                    </Grid>
                )} */}
                {/* {columns?.lbl_request_date?.column_visibility && (
                    <Grid>
                        <Typography fontSize={'sm'} fontWeight='bold'>
                            {columns?.lbl_request_date?.column_display_name_1} :
                            {duesDetail.request_date ? duesDetail.request_date.toLocaleDateString() : 'N/A'}
                        </Typography>
                    </Grid>
                )} */}
                {/* {columns?.lbl_bill_no?.column_visibility && (
                    <Grid xs={12} sm={6}>
                        <Typography fontSize={'sm'} fontWeight='bold'>{columns?.lbl_bill_no?.column_display_name_1} : {duesDetail.bill_no}</Typography>
                    </Grid>
                )} */}
                {/* {columns?.lbl_required_duration?.column_visibility && (
                    <Grid xs={12} sm={6}>
                        <Typography fontSize={'sm'} fontWeight='bold'>{columns?.lbl_required_duration?.column_display_name_1} : {duesDetail.required_duration}</Typography>
                    </Grid>
                )} */}
                {/* {columns?.lbl_service_availed?.column_visibility && (
                    <Grid xs={12} sm={6}>
                        <Typography fontSize={'sm'} fontWeight='bold'>
                            {columns?.lbl_service_availed?.column_display_name_1} : {duesDetail.service_avail_amount}
                        </Typography>
                    </Grid>
                )} */}
                {/* {columns?.lbl_remaining_amount?.column_visibility && (
                    <Grid xs={12} sm={6}>
                        <Typography fontSize={'sm'} fontWeight='bold'>{columns?.lbl_remaining_amount?.column_display_name_1} : {BillDetails.remaining_amount}</Typography>
                    </Grid>
                )} */}
                {/* {columns?.lbl_narration?.column_visibility && (
                    <Grid xs={12} sm={6}>
                        <Typography fontSize={'sm'} fontWeight='bold'>{columns?.lbl_narration?.column_display_name_1} : {duesDetail.narration}</Typography>
                    </Grid>
                )}
                {columns?.lbl_narration_desc?.column_visibility && (
                    <Grid xs={12} sm={6}>
                        <Typography fontSize={'sm'} fontWeight='bold'>{columns?.lbl_narration_desc?.column_display_name_1} : {duesDetail.narration_desc}</Typography>
                    </Grid>
                )} */}
            </Grid>
        </LayoutSet2>
    )
}
export default React.memo(Hcs_patient_discharge_checkpoint_segment);
Hcs_patient_discharge_checkpoint_segment.displayName = "Hcs_patient_discharge_checkpoint_segment";