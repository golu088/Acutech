'use client'
import * as React from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import LayoutSet1 from '../../../../_Layouts/LayoutSet1';
import { Box, Grid, Tooltip, Typography } from '@mui/joy';
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';
import { ISampleCollectionColumnDetails } from './IDms_sample_collection_sec';
import { GlobalDateTimeFormat, isParseDateFormatter } from '@acutech_utils/appConstants';
import { LayoutBorderRemove } from '@acutech_appearance/customStyle';
interface IProps {
    columns?: ISampleCollectionColumnDetails | undefined
    requisitionType?: any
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

const Dms_patient_sample_collection_bill_details_sgm = (
    {
        ref,
        ...props
    }: IProps & {
        ref?: React.RefObject<unknown>;
    }
) => {
    const requisitionType = props?.requisitionType
    const columns = props?.columns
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
            {/* <LayoutSet1
                title={null}
                sx={{ ...LayoutBorderRemove }}
                showDivider={false} > */}
            <Grid container xs={12}>
                <Box display="flex" alignItems="center" flexWrap="wrap" gap={1}>
                    <Tooltip arrow title="Bill Type">
                        <Typography fontSize="sm">
                            {requisitionType?.bill_type}
                        </Typography>
                    </Tooltip>
                    <Typography fontSize="sm">|</Typography>
                    <Tooltip arrow title="Bill Number">
                        <Typography fontSize="sm">
                            {requisitionType?.billing_number}
                        </Typography>
                    </Tooltip>
                    <Typography fontSize="sm">|</Typography>
                    <Tooltip arrow title="Billing Date">
                        <Typography fontSize="sm">
                            {isParseDateFormatter(requisitionType?.billing_date as unknown as Date, GlobalDateTimeFormat())}
                        </Typography>
                    </Tooltip>
                    <Typography fontSize="sm">|</Typography>
                    <Tooltip arrow title="Consultant Name">
                        <Typography fontSize="sm">
                            Consultant Name: {requisitionType?.doctor_name}
                        </Typography>
                    </Tooltip>
                </Box>
                {/* {requisitionType?.bill_type !== "Casualty" && (
                        <Grid sm={4} sx={{ display: "flex", flexDirection: "row" }}>
                            <Typography fontSize={'sm'} fontWeight='bold' >
                                {columns?.lbl_pending_bill_no?.column_display_name_1}</Typography>
                            <Typography fontSize={'small'}>:{requisitionType?.billing_number}</Typography>
                        </Grid>)}

                    {requisitionType?.bill_type === "Casualty" && (
                        <Grid sm={4} sx={{ display: "flex", flexDirection: "row" }}>
                            <Typography fontSize={'sm'} fontWeight='bold' >
                                {columns?.lbl_pending_bill_no?.column_display_name_1}</Typography>
                            <Typography fontSize={'small'}>:{requisitionType?.casualty_bill_no}</Typography>
                        </Grid>)}
                    {requisitionType?.bill_type === "IPD" && (
                        <Grid sm={4} sx={{ display: "flex", flexDirection: "row" }}>
                            <Typography fontSize={'sm'} fontWeight='bold' >
                                Time Bill No</Typography>
                            <Typography fontSize={'small'}>:{requisitionType?.temp_bill_no}</Typography>
                        </Grid>
                    )}

                    <Grid sm={4} sx={{ display: "flex", flexDirection: "row" }}>
                        <Typography fontSize={'sm'} fontWeight='bold'>
                            {columns?.lbl_pending_bill_date?.column_display_name_1} </Typography>
                        <Typography fontSize={'small'}>:{isParseDateFormatter(requisitionType?.billing_date as unknown as Date, GlobalDateTimeFormat())}</Typography>
                    </Grid>
                    <Grid sm={4} sx={{ display: "flex", flexDirection: "row" }}>
                        <Typography fontSize={'sm'} fontWeight='bold'>
                            {columns?.lbl_pending_bill_type?.column_display_name_1}</Typography>
                        <Typography fontSize={'small'}>:{requisitionType?.bill_type}</Typography>
                    </Grid>
                    <Grid sm={4} sx={{ display: "flex", flexDirection: "row" }}>
                        <Typography fontSize={'sm'} fontWeight='bold'>
                            {columns?.lbl_pending_bill_status?.column_display_name_1}</Typography>
                        <Typography fontSize={'small'}>: {requisitionType?.collection_status}</Typography>
                    </Grid>
                    <Grid sm={4} sx={{ display: "flex", flexDirection: "row" }}>
                        <Typography fontSize={'sm'} fontWeight='bold'>
                            {columns?.lbl_pending_consultant_detail?.column_display_name_1} </Typography>
                        <Typography fontSize={'small'}>:{requisitionType?.doctor_name}</Typography>
                    </Grid>
                    <Grid sm={4} sx={{ display: "flex", flexDirection: "row" }}>
                        <Typography fontSize={'sm'} fontWeight='bold'>
                            {columns?.lbl_pending_patient_detail?.column_display_name_1}</Typography>
                        <Typography fontSize={'small'}>: {requisitionType?.patient_name}</Typography>
                    </Grid> */}

            </Grid>
            {/* </LayoutSet1> */}
        </FormProvider>
    )
}

export default React.memo(Dms_patient_sample_collection_bill_details_sgm);
Dms_patient_sample_collection_bill_details_sgm.displayName = "Dms_patient_sample_collection_bill_details_sgm";