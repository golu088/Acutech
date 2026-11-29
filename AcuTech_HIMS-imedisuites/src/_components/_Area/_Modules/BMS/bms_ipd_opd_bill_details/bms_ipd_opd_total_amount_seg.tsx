"use client";
import * as React from "react";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import { Grid, Stack, Typography } from "@mui/joy";
import { IOPDIPDFormTabDetails } from "./Ibms_ipd_opd_bill_details_section";
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';

interface IProps {
    tab_ipd_opd_bill_detail?: IOPDIPDFormTabDetails;
    billMode?: string;
}
const Bms_ipd_opd_total_amount_seg = (
    {
        ref,
        ...props
    }: IProps & {
        ref?: React.RefObject<unknown>;
    }
) => {
    const tab_ipd_opd_bill_detail = props?.tab_ipd_opd_bill_detail;
    const columns = props?.tab_ipd_opd_bill_detail?.columns;
    return (
        <React.Fragment>
            <LayoutSet1
                title={props?.billMode === 'only_ipd' ? 'Consolidated IPD[HIMS+Pharmacy] Bill Details' : tab_ipd_opd_bill_detail?.tab_display_name_1}
                widgetIcon={<AccountBalanceWalletIcon sx={{ color: '#007475' }}></AccountBalanceWalletIcon>}

                toolbar={

                    <Stack direction='row' alignItems='center' spacing={1}>
                        <Typography fontSize={'sm'} fontWeight='bold' sx={{ minWidth: "140px" }}>Total Amount</Typography>
                        <Typography fontSize={'sm'} fontWeight='bold'>:</Typography>
                        <Typography fontSize={'sm'} fontWeight='bold'> 00.00</Typography>
                    </Stack>
                }>

                <Grid container mt={1} spacing={1}>
                    {columns?.lbl_ipd_opd_paid_amount?.column_visibility && (
                        <Grid xs={6} sm={4}>
                            <Stack direction='row' alignItems='center' spacing={1}>
                                <Typography fontSize={'sm'} fontWeight='bold' sx={{ minWidth: "140px" }}>{columns?.lbl_ipd_opd_paid_amount?.column_display_name_1}</Typography>
                                <Typography fontSize={'sm'} fontWeight='bold'>:</Typography>
                                <Typography fontSize={'sm'} fontWeight='bold'> 00.00</Typography>
                            </Stack>
                        </Grid>
                    )}
                    {columns?.lbl_ipd_opd_discount_amount?.column_visibility && (
                        <Grid xs={6} sm={4}>
                            <Stack direction='row' alignItems='center' spacing={1}>
                                <Typography fontSize={'sm'} fontWeight='bold' sx={{ minWidth: "140px" }}>{columns?.lbl_ipd_opd_discount_amount?.column_display_name_1}</Typography>
                                <Typography fontSize={'sm'} fontWeight='bold'>:</Typography>
                                <Typography fontSize={'sm'} fontWeight='bold'> 00.00</Typography>
                            </Stack>
                        </Grid>
                    )}
                    {columns?.lbl_ipd_opd_billing_amount?.column_visibility && (
                        <Grid xs={6} sm={4}>
                            <Stack direction='row' alignItems='center' spacing={1}>
                                <Typography fontSize={'sm'} fontWeight='bold' sx={{ minWidth: "140px" }}>{columns?.lbl_ipd_opd_billing_amount?.column_display_name_1}</Typography>
                                <Typography fontSize={'sm'} fontWeight='bold'>:</Typography>
                                <Typography fontSize={'sm'} fontWeight='bold'> 00.00</Typography>
                            </Stack>
                        </Grid>
                    )}
                    {columns?.lbl_ipd_opd_dues_amount?.column_visibility && (
                        <Grid xs={6} sm={4}>
                            <Stack direction='row' alignItems='center' spacing={1}>
                                <Typography fontSize={'sm'} fontWeight='bold' sx={{ minWidth: "140px" }}>{columns?.lbl_ipd_opd_dues_amount?.column_display_name_1}</Typography>
                                <Typography fontSize={'sm'} fontWeight='bold'>:</Typography>
                                <Typography fontSize={'sm'} fontWeight='bold'> 00.00</Typography>
                            </Stack>
                        </Grid>
                    )}
                    {columns?.lbl_ipd_opd_mou_discount_amount?.column_visibility && (
                        <Grid xs={6} sm={4}>
                            <Stack direction='row' alignItems='center' spacing={1}>
                                <Typography fontSize={'sm'} fontWeight='bold' sx={{ minWidth: "140px" }}>{columns?.lbl_ipd_opd_mou_discount_amount?.column_display_name_1}</Typography>
                                <Typography fontSize={'sm'} fontWeight='bold'>:</Typography>
                                <Typography fontSize={'sm'} fontWeight='bold'>00.00</Typography>
                            </Stack>
                        </Grid>
                    )}
                    {columns?.lbl_ipd_opd_taxes?.column_visibility && (
                        <Grid xs={6} sm={4}>
                            <Stack direction='row' alignItems='center' spacing={1}>
                                <Typography fontSize={'sm'} fontWeight='bold' sx={{ minWidth: "140px" }}>{columns?.lbl_ipd_opd_taxes?.column_display_name_1}</Typography>
                                <Typography fontSize={'sm'} fontWeight='bold'>:</Typography>
                                <Typography fontSize={'sm'} fontWeight='bold'> ₹5,000</Typography>
                            </Stack>
                        </Grid>
                    )}
                    {columns?.lbl_ipd_opd_refund_amount?.column_visibility && (
                        <Grid xs={6} sm={4}>
                            <Stack direction='row' alignItems='center' spacing={1}>
                                <Typography fontSize={'sm'} fontWeight='bold' sx={{ minWidth: "140px" }}>{columns?.lbl_ipd_opd_refund_amount?.column_display_name_1}</Typography>
                                <Typography fontSize={'sm'} fontWeight='bold'>:</Typography>
                                <Typography fontSize={'sm'} fontWeight='bold'>00.00</Typography>
                            </Stack>
                        </Grid>
                    )}

                    {columns?.lbl_ipd_opd_invoice_amount?.column_visibility && (
                        <Grid xs={6} sm={4}>
                            <Stack direction='row' alignItems='center' spacing={1}>
                                <Typography fontSize={'sm'} fontWeight='bold' sx={{ minWidth: "140px" }}>{columns?.lbl_ipd_opd_invoice_amount?.column_display_name_1}</Typography>
                                <Typography fontSize={'sm'} fontWeight='bold'>:</Typography>
                                <Typography fontSize={'sm'} fontWeight='bold'>00.00</Typography>
                            </Stack>
                        </Grid>
                    )}
                    {columns?.lbl_ipd_opd_charges?.column_visibility && (
                        <Grid xs={6} sm={4}>
                            <Stack direction='row' alignItems='center' spacing={1}>
                                <Typography fontSize={'sm'} fontWeight='bold' sx={{ minWidth: "140px" }}>{columns?.lbl_ipd_opd_charges?.column_display_name_1}</Typography>
                                <Typography fontSize={'sm'} fontWeight='bold'>:</Typography>
                                <Typography fontSize={'sm'} fontWeight='bold'>000</Typography>
                            </Stack>
                        </Grid>
                    )}
                </Grid>

            </LayoutSet1>
        </React.Fragment>
    )
}
export default React.memo(Bms_ipd_opd_total_amount_seg)
Bms_ipd_opd_total_amount_seg.displayName = 'Bms_ipd_opd_total_amount_seg'

