'use client'
import * as React from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import LayoutSet1 from '../../../../_Layouts/LayoutSet1';
import { Grid, Typography } from '@mui/joy';
import { containerSpacing1CSS } from '@acutech_appearance/customStyle';
import { IMoneyReceiptAdjustmentFormTabDetails } from './Ibms_money_receipt_adjustment';
import ReceiptSharpIcon from '@mui/icons-material/ReceiptSharp';
interface IProps {
    toggle?: string;
    CorporateReciptAmountDetail: any
    tab_money_receipt_adjustment_sponser_receipt_return_details: IMoneyReceiptAdjustmentFormTabDetails | undefined
}


const Bms_money_receipts_adjustment_sponser_receipt_return_details_segment = (
    {
        ref,
        ...props
    }: IProps & {
        ref?: React.RefObject<unknown>;
    }
) => {
    const tab_money_receipt_adjustment_sponser_receipt_return_details = props?.tab_money_receipt_adjustment_sponser_receipt_return_details;
    const columns = tab_money_receipt_adjustment_sponser_receipt_return_details?.columns;
    const formMethods = useForm({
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
                <Grid sx={{ height: "220px" }}>
                    <LayoutSet1 title={tab_money_receipt_adjustment_sponser_receipt_return_details?.tab_display_name_1}
                        widgetIcon={<ReceiptSharpIcon sx={{ color: '#007475' }}></ReceiptSharpIcon>}
                    >

                        <Grid container spacing={1}>
                            {/* <Grid xs={12} sm={12}>
                        <FormLabelAT sx={{ color: "teal" }}>Receipt Details:</FormLabelAT>
                    </Grid> */}
                            {columns?.lbl_authorized_bill_amt?.column_visibility && (
                                <Grid xs={12} sm={12} sx={{ display: "flex", flexDirection: "row" }}>
                                    <Typography fontSize={'sm'} fontWeight='bold' minWidth={"200px"}>
                                        {columns?.lbl_authorized_bill_amt?.column_display_name_1} (₹)
                                    </Typography>
                                    <Typography fontSize={'sm'} fontWeight='bold'>
                                        :
                                    </Typography>
                                    <Typography fontSize={'sm'} fontWeight='bold' sx={{ textAlign: "right", width: "100%" }}>
                                        {Number(props?.CorporateReciptAmountDetail?.bill_auth_amount || 0).toFixed(2)}
                                    </Typography>
                                </Grid>
                            )}
                            {columns?.lbl_tds_amount?.column_visibility && (

                                <Grid xs={12} sm={12} sx={{ display: "flex", flexDirection: "row" }}>
                                    <Typography fontSize={'sm'} fontWeight='bold' minWidth={"200px"}>
                                        {columns?.lbl_tds_amount?.column_display_name_1} (₹)
                                    </Typography>
                                    <Typography fontSize={'sm'} fontWeight='bold'>
                                        :
                                    </Typography>
                                    <Typography fontSize={'sm'} fontWeight='bold' sx={{ textAlign: "right", width: "100%" }}>
                                        {props?.CorporateReciptAmountDetail?.tds_in_percent
                                            ? `${props?.CorporateReciptAmountDetail?.tds_in_percent}%`
                                            : ''}

                                        {props?.CorporateReciptAmountDetail?.tds_in_amount
                                            ? ` /${Number(props?.CorporateReciptAmountDetail?.tds_in_amount || 0).toFixed(2)
                                            }`
                                            : ''}
                                    </Typography>
                                </Grid>

                            )}
                            {columns?.lbl_actual_received?.column_visibility && (
                                <Grid xs={12} sm={12} sx={{ display: "flex", flexDirection: "row" }}>
                                    <Typography fontSize={'sm'} fontWeight='bold' minWidth={"200px"}>
                                        {columns?.lbl_actual_received?.column_display_name_1} (₹)
                                    </Typography>
                                    <Typography fontSize={'sm'} fontWeight='bold'>
                                        :
                                    </Typography>
                                    <Typography fontSize={'sm'} fontWeight='bold' sx={{ textAlign: "right", width: "100%" }}>
                                        {Number(props?.CorporateReciptAmountDetail?.receipt_amount || 0).toFixed(2)}

                                    </Typography>
                                </Grid>

                            )}
                            {columns?.lbl_disallow_amount?.column_visibility && (
                                <Grid xs={12} sm={12} sx={{ display: "flex", flexDirection: "row" }}>
                                    <Typography fontSize={'sm'} fontWeight='bold' minWidth={"200px"}>
                                        {columns?.lbl_disallow_amount?.column_display_name_1} (₹)
                                    </Typography>
                                    <Typography fontSize={'sm'} fontWeight='bold'>
                                        :
                                    </Typography>
                                    <Typography fontSize={'sm'} fontWeight='bold' sx={{ textAlign: "right", width: "100%" }}>
                                        {Number(props?.CorporateReciptAmountDetail?.write_of_amount || 0).toFixed(2)}
                                        {/* {props?.CorporateReciptAmountDetail?.write_of_amount} */}
                                    </Typography>
                                </Grid>

                            )}
                            {columns?.lbl_tax_on_tds_amt?.column_visibility && (
                                <Grid xs={12} sm={12} sx={{ display: "flex", flexDirection: "row" }}>
                                    <Typography fontSize={'sm'} fontWeight='bold' minWidth={"200px"}>
                                        {"Tax TDS % /Tax TDS Amount (₹)"}
                                    </Typography>
                                    <Typography fontSize={'sm'} fontWeight='bold'>
                                        :
                                    </Typography>
                                    <Typography fontSize={'sm'} fontWeight='bold' sx={{ textAlign: "right", width: "100%" }}>
                                        {props?.CorporateReciptAmountDetail?.tds_service_tax_in_percent_
                                            ? `${props?.CorporateReciptAmountDetail?.tds_service_tax_in_percent_}%`
                                            : ''}

                                        {props?.CorporateReciptAmountDetail?.tds_service_tax_in_amount
                                            ? ` / ${Number(props?.CorporateReciptAmountDetail?.tds_service_tax_in_amount || 0).toFixed(2)}`
                                            : ''}

                                    </Typography>
                                </Grid>
                            )}
                            {columns?.lbl_adjust_amount?.column_visibility && (
                                <Grid xs={12} sm={12} sx={{ display: "flex", flexDirection: "row" }}>
                                    <Typography fontSize={'sm'} fontWeight='bold' minWidth={"200px"}>
                                        {columns?.lbl_adjust_amount?.column_display_name_1} (₹)
                                    </Typography>
                                    <Typography fontSize={'sm'} fontWeight='bold'>
                                        :
                                    </Typography>
                                    <Typography fontSize={'sm'} fontWeight='bold' sx={{ textAlign: "right", width: "100%" }}>
                                        {`${Number((props?.CorporateReciptAmountDetail?.receipt_amount) -
                                            (props?.CorporateReciptAmountDetail?.on_account_amount) || 0).toFixed(2)}`
                                        }

                                        {` /  ${Number(props?.CorporateReciptAmountDetail?.on_account_amount || 0).toFixed(2)}`
                                        }

                                    </Typography>
                                </Grid>

                            )}
                            <Grid xs={12} sm={12} sx={{ display: "flex", flexDirection: "row" }}>
                                <Typography fontSize={'sm'} fontWeight='bold' minWidth={"200px"}>
                                    {"TDS Adjust / OnAccount TDS(₹)"}
                                </Typography>
                                <Typography fontSize={'sm'} fontWeight='bold'>
                                    :
                                </Typography>
                                <Typography fontSize={'sm'} fontWeight='bold' sx={{ textAlign: "right", width: "100%" }}>
                                    {/* {props?.CorporateReciptAmountDetail?.receipt_amount
                                            ? `${Number((props?.CorporateReciptAmountDetail?.receipt_amount) -
                                                (props?.CorporateReciptAmountDetail?.on_account_tds_amount) || 0).toFixed(2)}`
                                            : ''} */}
                                    {`${Number(props?.CorporateReciptAmountDetail?.applied_tds_amount || 0).toFixed(2)}`}
                                    {` /  ${Number(props?.CorporateReciptAmountDetail?.on_account_tds_amount || 0).toFixed(2)}`}

                                </Typography>
                            </Grid>
                            <Grid xs={12} sm={12} sx={{ display: "flex", flexDirection: "row" }}>
                                <Typography fontSize={'sm'} fontWeight='bold' minWidth={"200px"}>
                                    {"DisAllow Adjust / OnAccount DisAllow (₹)"}
                                </Typography>
                                <Typography fontSize={'sm'} fontWeight='bold'>
                                    :
                                </Typography>
                                <Typography fontSize={'sm'} fontWeight='bold' sx={{ textAlign: "right", width: "100%" }}>
                                    {/* {props?.CorporateReciptAmountDetail?.receipt_amount
                                            ? `${Number((props?.CorporateReciptAmountDetail?.receipt_amount) -
                                                (props?.CorporateReciptAmountDetail?.on_account_amount) || 0).toFixed(2)}`
                                            : ''} */}

                                    {`${Number(props?.CorporateReciptAmountDetail?.applied_write_of_amount || 0).toFixed(2)}`
                                    }

                                    {` /  ${Number(props?.CorporateReciptAmountDetail?.on_account_write_of_amount || 0).toFixed(2)}`
                                    }

                                </Typography>
                            </Grid>
                        </Grid>
                    </LayoutSet1>
                </Grid>
                {/* <Grid sx={{ height: "170px", width: "100%" }}>
                    <LayoutSet1 title='Return Details'
                        widgetIcon={<SwapHorizOutlinedIcon sx={{ color: '#007475' }}></SwapHorizOutlinedIcon>}>
                        <Grid container mt={1} spacing={1}>
                            {columns?.lbl_payment_date?.column_visibility && (
                                <Grid xs={12} sm={12}>
                                    <Typography fontSize={'sm'} fontWeight='bold'>
                                        {columns?.lbl_payment_date?.column_display_name_1} :
                                    </Typography>
                                </Grid>
                            )}
                            {columns?.lbl_payment_no?.column_visibility && (
                                <Grid xs={12} sm={12}>
                                    <Typography fontSize={'sm'} fontWeight='bold'>
                                        {columns?.lbl_payment_no?.column_display_name_1} :
                                    </Typography>
                                </Grid>
                            )}
                            {columns?.lbl_return_amount?.column_visibility && (
                                <Grid xs={12} sm={12}>
                                    <Typography fontSize={'sm'} fontWeight='bold'>
                                        {columns?.lbl_return_amount?.column_display_name_1} :
                                    </Typography>
                                </Grid>
                            )}
                        </Grid>
                    </LayoutSet1>
                </Grid> */}
            </Grid>


        </FormProvider>
    )
}

export default React.memo(Bms_money_receipts_adjustment_sponser_receipt_return_details_segment);
Bms_money_receipts_adjustment_sponser_receipt_return_details_segment.displayName = "Bms_money_receipts_adjustment_sponser_receipt_return_details_segment";