'use client'
import * as React from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import LayoutSet1 from '../../../../_Layouts/LayoutSet1';
import { Grid, Typography } from '@mui/joy';
import { containerSpacing1CSS, containerSpacing2CSS } from '@acutech_appearance/customStyle';
import { IMoneyReceiptAdjustmentFormTabDetails } from './Ibms_money_receipt_adjustment';
import SwapHorizOutlinedIcon from '@mui/icons-material/SwapHorizOutlined';
import ReceiptIcon from '@mui/icons-material/Receipt';
interface IProps {
    toggle?: string;
    tab_money_receipt_adjustment_patient_receipt_return_details: IMoneyReceiptAdjustmentFormTabDetails | undefined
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
    mode?: number | null;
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
    // bank: "",
    // branch: "",
    // remarks: "",
    // flag: 0,
    charge_amount: 0,
    return_amount: 0,
    remaining_amount: 0,
    service_avail_amount: 0,
    payable_amount: 0
};

const Bms_money_receipt_adjustment_patient_receipt_return_details_sgm = (
    {
        ref,
        ...props
    }: IProps & {
        ref?: React.RefObject<unknown>;
    }
) => {
    const [duesDetail, setDuesDetail] = React.useState<IinitValue>(initValue);
    const tab_money_receipt_adjustment_patient_receipt_return_details = props?.tab_money_receipt_adjustment_patient_receipt_return_details;
    const columns = tab_money_receipt_adjustment_patient_receipt_return_details?.columns;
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
            <Grid container sx={containerSpacing1CSS}>
                <Grid sx={{ height: "215px", width: "100%" }}>
                    <LayoutSet1 title={tab_money_receipt_adjustment_patient_receipt_return_details?.tab_display_name_1}
                        widgetIcon={<ReceiptIcon sx={{ color: '#007475' }}></ReceiptIcon>}
                    >

                        <Grid container mt={1} spacing={1}>
                            {columns?.lbl_patient_receipt_sl_no?.column_visibility && (
                                <Grid xs={12} sm={12} sx={{ display: "flex", flexDirection: "row" }}>
                                    <Typography fontSize={'sm'} fontWeight='bold' minWidth={"100px"}>
                                        {columns?.lbl_patient_receipt_sl_no?.column_display_name_1}
                                    </Typography>
                                    <Typography fontSize={'sm'} fontWeight='bold'>
                                        :
                                    </Typography>
                                </Grid>
                            )}
                            {columns?.lbl_patient_receipt_date?.column_visibility && (
                                <Grid xs={12} sm={12} sx={{ display: "flex", flexDirection: "row" }}>
                                    <Typography fontSize={'sm'} fontWeight='bold' minWidth={"100px"}>
                                        {columns?.lbl_patient_receipt_date?.column_display_name_1}
                                    </Typography>
                                    <Typography fontSize={'sm'} fontWeight='bold'>
                                        :
                                    </Typography>
                                </Grid>
                            )}
                            {columns?.lbl_patient_receipt_no?.column_visibility && (
                                <Grid xs={12} sm={12} sx={{ display: "flex", flexDirection: "row" }}>
                                    <Typography fontSize={'sm'} fontWeight='bold' minWidth={"100px"}>
                                        {columns?.lbl_patient_receipt_no?.column_display_name_1}
                                    </Typography>
                                    <Typography fontSize={'sm'} fontWeight='bold'>
                                        :
                                    </Typography>
                                </Grid>
                            )}
                            {columns?.lbl_patient_receipt_amt?.column_visibility && (
                                <Grid xs={12} sm={12} sx={{ display: "flex", flexDirection: "row" }}>
                                    <Typography fontSize={'sm'} fontWeight='bold' minWidth={"100px"}>
                                        {columns?.lbl_patient_receipt_amt?.column_display_name_1}
                                    </Typography>
                                    <Typography fontSize={'sm'} fontWeight='bold'>
                                        :
                                    </Typography>
                                </Grid>
                            )}
                            {columns?.lbl_patient_receipt_balance_amt?.column_visibility && (
                                <Grid xs={12} sm={12} sx={{ display: "flex", flexDirection: "row" }}>
                                    <Typography fontSize={'sm'} fontWeight='bold' minWidth={"100px"}>
                                        {columns?.lbl_patient_receipt_balance_amt?.column_display_name_1}
                                    </Typography>
                                    <Typography fontSize={'sm'} fontWeight='bold'>
                                        :
                                    </Typography>
                                </Grid>
                            )}
                        </Grid>


                    </LayoutSet1>
                </Grid>
                <Grid sx={{ height: "215px", width: "100%" }}>
                    <LayoutSet1 title='Return Details'
                        widgetIcon={<SwapHorizOutlinedIcon sx={{ color: '#007475' }}></SwapHorizOutlinedIcon>}>
                        <Grid container mt={1} sx={containerSpacing2CSS}>
                            {columns?.lbl_patient_payment_date?.column_visibility && (
                                <Grid xs={12} sm={12} sx={{ display: "flex", flexDirection: "row" }}>
                                    <Typography fontSize={'sm'} fontWeight='bold' minWidth={"100px"}>
                                        {columns?.lbl_patient_payment_date?.column_display_name_1}
                                    </Typography>
                                    <Typography fontSize={'sm'} fontWeight='bold'>
                                        :
                                    </Typography>
                                </Grid>
                            )}
                            {columns?.lbl_patient_payment_no?.column_visibility && (
                                <Grid xs={12} sm={12} sx={{ display: "flex", flexDirection: "row" }}>
                                    <Typography fontSize={'sm'} fontWeight='bold' minWidth={"100px"}>
                                        {columns?.lbl_patient_payment_no?.column_display_name_1}
                                    </Typography>
                                    <Typography fontSize={'sm'} fontWeight='bold'>
                                        :
                                    </Typography>
                                </Grid>
                            )}
                            {columns?.lbl_patient_return_amt?.column_visibility && (
                                <Grid xs={12} sm={12} sx={{ display: "flex", flexDirection: "row" }}>
                                    <Typography fontSize={'sm'} fontWeight='bold' minWidth={"100px"}>
                                        {columns?.lbl_patient_return_amt?.column_display_name_1}
                                    </Typography>
                                    <Typography fontSize={'sm'} fontWeight='bold'>
                                        :
                                    </Typography>
                                </Grid>
                            )}
                        </Grid>
                    </LayoutSet1>
                </Grid>
            </Grid>


        </FormProvider>
    )
}

export default React.memo(Bms_money_receipt_adjustment_patient_receipt_return_details_sgm);
Bms_money_receipt_adjustment_patient_receipt_return_details_sgm.displayName = "Bms_money_receipt_adjustment_patient_receipt_return_details_sgm";