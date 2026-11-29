'use client'
import * as React from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import LayoutSet1 from '../../../../_Layouts/LayoutSet1';
import { Grid, Typography } from '@mui/joy';
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';
import { ISampleCollectionColumnDetails } from './IDms_sample_collection_sec';
import { GlobalDateTimeFormat, isParseDateFormatter } from '@acutech_utils/appConstants';
interface IProps {
    columns?: ISampleCollectionColumnDetails | undefined;
    requisitionDetails?: any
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

const Dms_patient_sample_collection_requisition_details_sgm = (
    {
        ref,
        ...props
    }: IProps & {
        ref?: React.RefObject<unknown>;
    }
) => {
    const columns = props?.columns
    const reqDetails = props?.requisitionDetails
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
            <LayoutSet1 title="Requisition Details"
                sx={{ flex: "1 1 auto" }}
                widgetIcon={<AccountBalanceWalletIcon sx={{ color: '#007475', }}></AccountBalanceWalletIcon>}
            >
                <Grid container>
                    <Grid sm={4} sx={{ display: "flex", flexDirection: "row" }}>
                        <Typography fontSize={'sm'} fontWeight='bold' sx={{ minWidth: '120px' }}>
                            {columns?.lbl_requisition_no?.column_display_name_1}</Typography>
                        <Typography fontSize={'small'}>: {reqDetails?.requisition_no}</Typography>
                    </Grid>
                    <Grid sm={4} sx={{ display: "flex", flexDirection: "row" }}>
                        <Typography sx={{ minWidth: '120px' }} fontSize={'sm'} fontWeight='bold'>
                            {columns?.lbl_requisition_status?.column_display_name_1} </Typography>
                        <Typography fontSize={'small'}>: {reqDetails?.requisition_status}</Typography>
                    </Grid>
                    <Grid sm={4} sx={{ display: "flex", flexDirection: "row" }}>
                        <Typography sx={{ minWidth: '120px' }} fontSize={'sm'} fontWeight='bold'>
                            {columns?.lbl_requisition_date?.column_display_name_1}</Typography>
                        <Typography fontSize={'small'}>:
                            {isParseDateFormatter(new Date as unknown as Date, GlobalDateTimeFormat())}
                        </Typography>
                    </Grid>
                    {/* <Grid sm={4} sx={{ display: "flex", flexDirection: "row" }}>
                        <Typography sx={{ minWidth: '110px' }} fontSize={'sm'} fontWeight='bold'>
                        {columns?.lbl_requisition_tim?.column_display_name_1}</Typography>
                        <Typography fontSize={'small'}>: {"4:56"}</Typography>
                    </Grid> */}
                    <Grid sm={4} sx={{ display: "flex", flexDirection: "row" }}>
                        <Typography sx={{ minWidth: '120px' }} fontSize={'sm'} fontWeight='bold'>
                            {columns?.lbl_requisition_type?.column_display_name_1}</Typography>
                        <Typography fontSize={'small'}>: {reqDetails?.type}</Typography>
                    </Grid>

                    <Grid sm={4} sx={{ display: "flex", flexDirection: "row" }}>
                        <Typography sx={{ minWidth: '120px' }} fontSize={'sm'} fontWeight='bold'>
                            {columns?.lbl_patient_detail?.column_display_name_1}</Typography>
                        <Typography fontSize={'small'}>: {reqDetails?.patient_name}</Typography>
                    </Grid>
                    <Grid sm={4} sx={{ display: "flex", flexDirection: "row" }}>
                        <Typography sx={{ minWidth: '120px' }} fontSize={'sm'} fontWeight='bold'>
                            {columns?.lbl_consultant_detail?.column_display_name_1}</Typography>
                        <Typography fontSize={'small'}>: {reqDetails?.doctor_name}</Typography>
                    </Grid>
                </Grid>
            </LayoutSet1>
        </FormProvider>
    )
}

export default React.memo(Dms_patient_sample_collection_requisition_details_sgm);
Dms_patient_sample_collection_requisition_details_sgm.displayName = "Dms_patient_sample_collection_requisition_details_sgm";