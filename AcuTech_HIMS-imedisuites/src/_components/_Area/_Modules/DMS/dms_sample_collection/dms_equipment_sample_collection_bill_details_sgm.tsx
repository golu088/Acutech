'use client'
import * as React from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import LayoutSet1 from '../../../../_Layouts/LayoutSet1';
import { Grid, Typography } from '@mui/joy';
import { GlobalDateFormat } from '@acutech_utils/appConstants';
import format from "date-fns/format";
import parseJSONDate from "date-fns/parseJSON";
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';
interface IProps {
    // toggle: string;
}
interface IinitValue {
    charge_amount: number;
    return_amount: number;
    remaining_amount: number;
    service_avail_amount: number;
    payable_amount: number;
    // billing_header_id?: number | null;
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
    bill_amount: 23520,
    discount_amount: 35230,
    paid_amount: 25350,
    dues_amount: 353250,
    receive_amount: null,
    receive_date: new Date(),
    required_datetime_from: null,
    required_datetime_to: null,
    required_duration: "",
    transaction_number: "",
    transaction_date: new Date(),
    mode: "cash",
    // bank: "",
    // branch: "",
    // remarks: "",
    // flag: 0,
    charge_amount: 234320,
    return_amount: 23420,
    remaining_amount: 3240,
    service_avail_amount: 3240,
    payable_amount: 23420
};

const Dms_equipment_sample_collection_bill_details_sgm = (
    {
        ref,
        ...props
    }: IProps & {
        ref: React.RefObject<unknown>;
    }
) => {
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
            <LayoutSet1 title="Bill Details"
                sx={{ flex: "1 1 auto" }}
                widgetIcon={<AccountBalanceWalletIcon sx={{ color: '#007475', }}></AccountBalanceWalletIcon>}
            >
                <Grid container>
                    {/* {columns?.lbl_verification_no?.column_visibility && ( */}
                    <Grid sm={3} sx={{ display: "flex", flexDirection: "row" }}>
                        <Typography fontSize={'sm'} fontWeight='bold' sx={{ minWidth: '110px' }}>
                            Varification No</Typography>
                        <Typography fontSize={'small'}>: 5675765754</Typography>
                    </Grid>
                    {/* )} */}
                    {/* {columns?.lbl_transaction_type?.column_visibility && ( */}
                    <Grid sm={3} sx={{ display: "flex", flexDirection: "row" }}>
                        <Typography sx={{ minWidth: '130px' }} fontSize={'sm'} fontWeight='bold'>
                            Transaction Type </Typography>
                        <Typography fontSize={'small'}>: {"Against Bill"}</Typography>
                    </Grid>
                    {/* )} */}
                    {/* {columns?.lbl_transaction_no?.column_visibility && ( */}
                    <Grid sm={3} sx={{ display: "flex", flexDirection: "row" }}>
                        <Typography sx={{ minWidth: '110px' }} fontSize={'sm'} fontWeight='bold'>
                            Transactio No</Typography>
                        <Typography fontSize={'small'}>: 5467567</Typography>
                    </Grid>
                    {/* )} */}
                    {/* {columns?.lbl_transaction_date?.column_visibility && ( */}
                    <Grid sm={3} sx={{ display: "flex", flexDirection: "row" }}>
                        <Typography sx={{ minWidth: '120px' }} fontSize={'sm'} fontWeight='bold'>
                            Transaction Date</Typography>
                        <Typography fontSize={'small'}>: {"23/09/2024"}</Typography>
                    </Grid>
                    {/* )} */}
                    {/* {(columns?.lbl_admission_no?.column_visibility && (props?.toggle === 'ipd' || props?.toggle === 'booking')) && ( */}

                    <Grid sm={3} sx={{ display: "flex", flexDirection: "row" }}>
                        <Typography sx={{ minWidth: '110px' }} fontSize={'sm'} fontWeight='bold'>
                            Admission No </Typography>
                        <Typography fontSize={'small'}>:  5675765754</Typography>
                    </Grid>
                    {/* )} */}
                    {/* {(columns?.lbl_bill_no?.column_visibility && (props?.toggle === 'ipd' || props?.toggle === 'opd')) && ( */}
                    <Grid sm={3} sx={{ display: "flex", flexDirection: "row" }}>
                        <Typography sx={{ minWidth: '130px' }} fontSize={'sm'} fontWeight='bold'>
                            Bill No</Typography>
                        <Typography fontSize={'small'}>: {"IB/00090/24-25"}</Typography>
                    </Grid>
                    {/* )} */}
                    {/* {columns?.lbl_mode?.column_visibility && ( */}
                    <Grid sm={3} sx={{ display: "flex", flexDirection: "row" }}>
                        <Typography sx={{ minWidth: '110px' }} fontSize={'sm'} fontWeight='bold'>
                            Mode</Typography>
                        <Typography fontSize={'small'}>: {"Cash"}</Typography>
                    </Grid>
                    {/* )} */}
                    {/* {columns?.lbl_amount?.column_visibility && ( */}
                    <Grid sm={3} sx={{ display: "flex", flexDirection: "row" }}>
                        <Typography sx={{ minWidth: '120px' }} fontSize={'sm'} fontWeight='bold'>
                            Amount</Typography>
                        <Typography fontSize={'small'}>: 4567467645</Typography>
                    </Grid>
                    {/* )}
                    {columns?.lbl_billing_amount?.column_visibility && ( */}
                    <Grid sm={3} sx={{ display: "flex", flexDirection: "row" }}>
                        <Typography sx={{ minWidth: '110px' }} fontSize={'sm'} fontWeight='bold'>
                            Billing Amount</Typography>
                        <Typography fontSize={'small'}>: 5674653</Typography>
                    </Grid>
                    {/* )}
                    {columns?.lbl_discount_amount?.column_visibility && ( */}
                    <Grid sm={3} sx={{ display: "flex", flexDirection: "row" }}>
                        <Typography sx={{ minWidth: '130px' }} fontSize={'sm'} fontWeight='bold'>
                            Discount Amount</Typography>
                        <Typography fontSize={'small'}>: 5465736354</Typography>
                    </Grid>
                    {/* )}
                    {columns?.lbl_charge_amount?.column_visibility && ( */}
                    <Grid sm={3} sx={{ display: "flex", flexDirection: "row" }}>
                        <Typography sx={{ minWidth: '110px' }} fontSize={'sm'} fontWeight='bold'>
                            Charge Amount</Typography>
                        <Typography fontSize={'small'}>: 345464354</Typography>
                    </Grid>
                    {/* )}
                    {columns?.lbl_paid_amount?.column_visibility && ( */}
                    <Grid sm={3} sx={{ display: "flex", flexDirection: "row" }}>
                        <Typography sx={{ minWidth: '120px' }} fontSize={'sm'} fontWeight='bold'>
                            Paid Amount</Typography>
                        <Typography fontSize={'small'}>: 345365436</Typography>
                    </Grid>
                    {/* )}
                    {columns?.lbl_dues_amount?.column_visibility && ( */}
                    <Grid sm={3} sx={{ display: "flex", flexDirection: "row" }}>
                        <Typography sx={{ minWidth: '110px' }} fontSize={'sm'} fontWeight='bold'>
                            Dues Amount</Typography>
                        <Typography fontSize={'small'}>: 4326564</Typography>
                    </Grid>
                    {/* )}
                    {columns?.lbl_deposite_to?.column_visibility && ( */}
                    <Grid sm={3} sx={{ display: "flex", flexDirection: "row" }}>
                        <Typography sx={{ minWidth: '130px' }} fontSize={'sm'} fontWeight='bold'>
                            Deposite To</Typography>
                        <Typography fontSize={'small'}>: 4365547</Typography>
                    </Grid>
                    {/* )}
                    {columns?.lbl_narration?.column_visibility && ( */}
                    <Grid sm={3} sx={{ display: "flex", flexDirection: "row" }}>
                        <Typography sx={{ minWidth: '110px' }} fontSize={'sm'} fontWeight='bold'>
                            Narration</Typography>
                        <Typography fontSize={'small'}>: 4576466</Typography>
                    </Grid>
                    {/* )}
                    {columns?.lbl_narration_desc?.column_visibility && ( */}
                    <Grid sm={3} sx={{ display: "flex", flexDirection: "row" }}>
                        <Typography sx={{ minWidth: '120px' }} fontSize={'sm'} fontWeight='bold'>
                            Narration Des</Typography>
                        <Typography fontSize={'small'}>: 3465353</Typography>
                    </Grid>
                    {/* )}



                    {columns?.lbl_payable_amount?.column_visibility && ( */}
                    <Grid sm={3} sx={{ display: "flex", flexDirection: "row" }}>

                        <Typography sx={{ minWidth: '110px' }} fontSize={'sm'} fontWeight='bold'>
                            Payable Amount</Typography>
                        <Typography fontSize={'small'}>:  {duesDetail.payable_amount}</Typography>


                    </Grid>
                    {/* )}
                    {(columns?.lbl_request_no?.column_visibility && props?.toggle === 'services') && ( */}
                    <Grid sm={3} sx={{ display: "flex", flexDirection: "row" }}>
                        <Typography sx={{ minWidth: '130px' }} fontSize={'sm'} fontWeight='bold'>
                            Request No{duesDetail.request_number}</Typography>
                        <Typography fontSize={'small'}>:  5675765754</Typography>
                    </Grid>
                    {/* )}

                    {(columns?.lbl_request_date?.column_visibility && props?.toggle === 'services') && ( */}
                    <Grid sm={3} sx={{ display: "flex", flexDirection: "row" }}>
                        <Typography sx={{ minWidth: '110px' }} fontSize={'sm'} fontWeight='bold'>
                            Request Date
                        </Typography>
                        <Typography fontSize={'small'}>:   {format(parseJSONDate(duesDetail.request_date ?? new Date()), GlobalDateFormat())}</Typography>
                    </Grid>
                    {/* )}


                    {(columns?.lbl_required_duration?.column_visibility && props?.toggle === 'services') && ( */}
                    <Grid sm={3} sx={{ display: "flex", flexDirection: "row" }}>
                        <Typography sx={{ minWidth: '120px' }} fontSize={'sm'} fontWeight='bold'>
                            Required Duration{duesDetail.required_duration}</Typography>
                        <Typography fontSize={'small'}>:  5675765754</Typography>
                    </Grid>
                    {/* )}
                    {(columns?.lbl_service_availed?.column_visibility && props?.toggle === 'services') && ( */}
                    <Grid sm={3} sx={{ display: "flex", flexDirection: "row" }}>
                        <Typography sx={{ minWidth: '110px' }} fontSize={'sm'} fontWeight='bold'>
                            Service Availed
                        </Typography>
                        <Typography fontSize={'small'}>:  {duesDetail.service_avail_amount}</Typography>
                    </Grid>
                    {/* )}
                    {(columns?.lbl_remaining_amount?.column_visibility && props?.toggle === 'services') && ( */}
                    <Grid sx={{ display: "flex", flexDirection: "row" }} sm={3}>
                        <Typography sx={{ minWidth: '130px' }} fontSize={'sm'} fontWeight='bold'>
                            Remaining Amount</Typography>
                        <Typography fontSize={'small'}>:  {duesDetail.remaining_amount}</Typography>
                    </Grid>
                    {/* )} */}
                </Grid>
            </LayoutSet1>
        </FormProvider>
    )
}

export default React.memo(Dms_equipment_sample_collection_bill_details_sgm);
Dms_equipment_sample_collection_bill_details_sgm.displayName = "Dms_equipment_sample_collection_bill_details_sgm";