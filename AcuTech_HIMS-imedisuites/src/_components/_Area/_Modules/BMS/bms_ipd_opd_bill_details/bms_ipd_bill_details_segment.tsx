"use client";
import * as React from "react";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import { Grid, Stack, Typography } from "@mui/joy";
import { IOPDIPDFormTabDetails } from "./Ibms_ipd_opd_bill_details_section";
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';

interface IProps {
    tab_ipd_bill_detail?: IOPDIPDFormTabDetails;
}

const Bms_ipd_bill_details_segment = (
    {
        ref,
        ...props
    }: IProps & {
        ref?: React.RefObject<unknown>;
    }
) => {
    const tab_ipd_bill_detail = props?.tab_ipd_bill_detail;
    const columns = props?.tab_ipd_bill_detail?.columns;
    return (
        <React.Fragment>
            <LayoutSet1
                title={tab_ipd_bill_detail?.tab_display_name_1}
                widgetIcon={<AccountBalanceWalletIcon sx={{ color: '#007475' }}></AccountBalanceWalletIcon>}>
                <Grid container mt={1} spacing={1}>
                    {columns?.lbl_ipd_paid_amount?.column_visibility && (
                        <Grid xs={12} sm={6}>
                            <Stack direction='row' alignItems='center' spacing={1}>
                                <Typography fontSize={'sm'} fontWeight='bold' sx={{ minWidth: "140px" }}>{columns?.lbl_ipd_paid_amount?.column_display_name_1}</Typography>
                                <Typography fontSize={'sm'} fontWeight='bold'>:</Typography>
                                <Typography fontSize={'sm'} fontWeight='bold'> 00.00</Typography>
                            </Stack>
                        </Grid>
                    )}
                    {columns?.lbl_ipd_billing_amount?.column_visibility && (
                        <Grid xs={12} sm={6}>
                            <Stack direction='row' alignItems='center' spacing={1}>
                                <Typography fontSize={'sm'} fontWeight='bold' sx={{ minWidth: "140px" }}>{columns?.lbl_ipd_billing_amount?.column_display_name_1}</Typography>
                                <Typography fontSize={'sm'} fontWeight='bold'>:</Typography>
                                <Typography fontSize={'sm'} fontWeight='bold'> 00.00</Typography>
                            </Stack>
                        </Grid>
                    )}
                    {columns?.lbl_ipd_dues_amount?.column_visibility && (
                        <Grid xs={12} sm={6}>
                            <Stack direction='row' alignItems='center' spacing={1}>
                                <Typography fontSize={'sm'} fontWeight='bold' sx={{ minWidth: "140px" }}>{columns?.lbl_ipd_dues_amount?.column_display_name_1} </Typography>
                                <Typography fontSize={'sm'} fontWeight='bold'>:</Typography>
                                <Typography fontSize={'sm'} fontWeight='bold'> 00.00</Typography>
                            </Stack>
                        </Grid>
                    )}
                    {columns?.lbl_ipd_taxes?.column_visibility && (
                        <Grid xs={12} sm={6}>
                            <Stack direction='row' alignItems='center' spacing={1}>
                                <Typography fontSize={'sm'} fontWeight='bold' sx={{ minWidth: "140px" }}>{columns?.lbl_ipd_taxes?.column_display_name_1}</Typography>
                                <Typography fontSize={'sm'} fontWeight='bold'>:</Typography>
                                <Typography fontSize={'sm'} fontWeight='bold'> ₹5,000</Typography>
                            </Stack>
                        </Grid>
                    )}

                    {columns?.lbl_ipd_refund_amount?.column_visibility && (
                        <Grid xs={12} sm={6}>
                            <Stack direction='row' alignItems='center' spacing={1}>
                                <Typography fontSize={'sm'} fontWeight='bold' sx={{ minWidth: "140px" }}>{columns?.lbl_ipd_refund_amount?.column_display_name_1}</Typography>
                                <Typography fontSize={'sm'} fontWeight='bold'>:</Typography>
                                <Typography fontSize={'sm'} fontWeight='bold'>00.00</Typography>
                            </Stack>
                        </Grid>
                    )}
                    {columns?.lbl_ipd_charges?.column_visibility && (
                        <Grid xs={12} sm={6}>
                            <Stack direction='row' alignItems='center' spacing={1}>
                                <Typography fontSize={'sm'} fontWeight='bold' sx={{ minWidth: "140px" }}>{columns?.lbl_ipd_charges?.column_display_name_1}</Typography>
                                <Typography fontSize={'sm'} fontWeight='bold'>:</Typography>
                                <Typography fontSize={'sm'} fontWeight='bold'>00.00</Typography>
                            </Stack>
                        </Grid>
                    )}

                    {columns?.lbl_ipd_discount_amount?.column_visibility && (
                        <Grid xs={12} sm={6}>
                            <Stack direction='row' alignItems='center' spacing={1}>
                                <Typography fontSize={'sm'} fontWeight='bold' sx={{ minWidth: "140px" }}>{columns?.lbl_ipd_discount_amount?.column_display_name_1}</Typography>
                                <Typography fontSize={'sm'} fontWeight='bold'>:</Typography>
                                <Typography fontSize={'sm'} fontWeight='bold'> 00.00</Typography>
                            </Stack>
                        </Grid>
                    )}

                    {columns?.lbl_ipd_invoice_amount?.column_visibility && (
                        <Grid xs={12} sm={6}>
                            <Stack direction='row' alignItems='center' spacing={1}>
                                <Typography fontSize={'sm'} fontWeight='bold' sx={{ minWidth: "140px" }}>{columns?.lbl_ipd_invoice_amount?.column_display_name_1}</Typography>
                                <Typography fontSize={'sm'} fontWeight='bold'>:</Typography>
                                <Typography fontSize={'sm'} fontWeight='bold'>00.00</Typography>
                            </Stack>
                        </Grid>
                    )}
                    {columns?.lbl_ipd_mou_discount_amount?.column_visibility && (
                        <Grid xs={12} sm={6}>
                            <Stack direction='row' alignItems='center' spacing={1}>
                                <Typography fontSize={'sm'} fontWeight='bold' sx={{ minWidth: "140px" }}>{columns?.lbl_ipd_mou_discount_amount?.column_display_name_1}</Typography>
                                <Typography fontSize={'sm'} fontWeight='bold'>:</Typography>
                                <Typography fontSize={'sm'} fontWeight='bold'>00.00</Typography>
                            </Stack>
                        </Grid>
                    )}
                </Grid>
            </LayoutSet1>
        </React.Fragment>
    )
}
export default React.memo(Bms_ipd_bill_details_segment)
Bms_ipd_bill_details_segment.displayName = 'Bms_ipd_bill_details_segment'
