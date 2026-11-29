import React from 'react';
import CreditCardIcon from "@mui/icons-material/CreditCard";
import PaymentIcon from "@mui/icons-material/Payment";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import KeyboardArrowLeftIcon from "@mui/icons-material/KeyboardArrowLeft";
import ReactCardFlip from "react-card-flip";
import QrCodeIcon from "@mui/icons-material/QrCode";
import { Box, Divider, Grid, IconButton, List, ListItem, ListItemButton, Stack, Typography } from '@mui/joy';
import LayoutSet1 from '../../../../_Layouts/LayoutSet1';
import CloseIcon from '@mui/icons-material/Close';
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
import { FormLabelAT } from '@acutech_lib/FormLabelAT';
import { isParseISODate } from '@acutech_utils/appConstants';
import { format } from "date-fns";
import { IMoneyReceiptFormTabDetails } from '../bms_money_receipts/Ibms_money_receipts_segment';
import InfoIcon from '@mui/icons-material/Info';
import PaymentsIcon from '@mui/icons-material/Payments';
import Bms_payment_return_payment_entry_seg, { IPaymentReceivedDefaultValue } from './Bms_payment_return_payment_entry_seg';
import Bms_payment_return_payment_mode_narration_seg, { INarrationDefaultValue } from './Bms_payment_return_payment_mode_narration_seg';
import Bms_payment_return_payment_mode_credit_debit_card_seg from './Bms_payment_return_payment_mode_credit_debit_card_seg';
import Bms_payment_return_payment_mode_cheque_segement from './Bms_payment_return_payment_mode_cheque_segement';
import Bms_payment_return_payment_mode_upi_or_seg from './Bms_payment_return_payment_mode_upi_or_seg';
import Bms_payment_return_payment_mode_demand_draft_seg from './Bms_payment_return_payment_mode_demand_draft_seg';
import { IChequeDefaultValue, ICreditDebitDefaultValue, IDemandDraftDefaultValue, IUpiDefaultValue } from './Ibms_payment_return_payment_mode';
import { IPaymentDetails } from '../bms_payment_return/bms_payment_return_section';
import Loader2 from '../../../../_Layouts/Loader2';
import ThumbUpIcon from '@mui/icons-material/ThumbUp';
export type ICreditRef = {
    getData(): ICreditDebitDefaultValue
}
export type INarrationRef = {
    getData(): INarrationDefaultValue
}
export type IUpiRef = {
    getData(): IUpiDefaultValue
}
export type IDemandDraftRef = {
    getData(): IDemandDraftDefaultValue
}
export type ICheckRef = {
    getData(): IChequeDefaultValue
}
export interface IPaymentMode {
    id: number;
    value: string;
    icon: React.ReactNode;
    code: string;
}

const paymentMode: IPaymentMode[] = [
    {
        id: 1,
        value: "Cash",
        icon: " ₹ ",
        code: "CH",
    },
    {
        id: 2,
        value: "Credit/Debit Card",
        icon: <CreditCardIcon />,
        code: "CC",
    },
    {
        id: 3,
        value: "Cheque",
        icon: <PaymentIcon />,
        code: "CQ",
    },
    {
        id: 4,
        value: "Demand Draft",
        icon: <PaymentIcon />,
        code: "DD",
    },
    {
        id: 4,
        value: "QR/UPI",
        icon: <QrCodeIcon />,
        code: "QR",
    },
    {
        id: 5,
        value: "Net Banking",
        icon: <AccountBalanceIcon />,
        code: "NB",
    },
    {
        id: 6,
        value: "payment gatway(Razorpay)",
        icon: <AccountBalanceIcon />,
        code: "PAYGATWAY",
    },
];

interface IProps {
    isLoading?: boolean;
    sectionProperty?: {
        isNewLoading: boolean;
        isSavingLoading: boolean;
        sectionKey: string;
    }
    handleOnSave?: () => Promise<void>
    isCloseButtonVisible?: boolean;
    handleOnCloseButtonClick?: () => void;
    payableAmount?: number;
    tab_payment_details?: IMoneyReceiptFormTabDetails
    toggle?: string
    mPaymentDetails?: IPaymentDetails;
    paymentId: number;
    editPaymentDetails: boolean;
}


const BMS_payment_return_payment_mode_seg =
    React.forwardRef((props: IProps, ref) => {
        const { paymentId, isLoading, mPaymentDetails,
            editPaymentDetails, sectionProperty, handleOnSave, toggle,
            tab_payment_details, isCloseButtonVisible,
            handleOnCloseButtonClick, payableAmount } = props
        const entryRef = React.useRef(null)
        console.log("mPaymentDetails", mPaymentDetails);

        const checkRef = React.useRef<ICheckRef>(null)
        const demadDraftRef = React.useRef<IDemandDraftRef>(null)
        const creditRef = React.useRef<ICreditRef>(null)
        const upiRef = React.useRef<IUpiRef>(null)
        const narrationRef = React.useRef<INarrationRef>(null)
        const columns = tab_payment_details?.columns
        const [isFlipped, setIsFlipped] = React.useState(false);
        const [modeId, setModeId] = React.useState(0);
        const [selectedModeCode, setSelectedModeCode] = React.useState("");


        const [selectedModeName, setSelectedModeName] = React.useState("");
        const [receiveDetail, setReceiveDetail] = React.useState<IPaymentReceivedDefaultValue | undefined>({});
        const [authorizeBillAmount, setAuthorizeBillAmount] = React.useState()
        const [paymentIndex, setPaymentIndex] = React.useState(0);
        const [paymentModeList, setPaymentModeList] = React.useState<[]>([]);

        const handleModeClick = (item: IPaymentMode) => {

            if (Number(receiveDetail?.txt_return_amount) && Number(receiveDetail?.txt_return_amount) > 0) {
                setSelectedModeCode(item.code);
                setSelectedModeName(item.value);
                if (item.code !== "CH") {
                    setIsFlipped((prev) => !prev);
                }
            }
        };
        console.log('receiveDetail>>', receiveDetail);
        const onhandleCloseClick = () => {
            handleOnCloseButtonClick && handleOnCloseButtonClick();
        };

        const handleOnProceedClick = React.useCallback((data: IPaymentReceivedDefaultValue | undefined) => {
            setReceiveDetail(data);
            console.log('HANDLEONPROCEEDCLICK', data);

            setPaymentIndex(1);

        }, []);
        console.log('selectedModeCode', selectedModeCode);


        React.useEffect(() => {
            if (!toggle) {
                setPaymentIndex(0)
            }
        }, [toggle])


        React.useEffect(() => {
            const paidAmt = Number(mPaymentDetails?.paid_amt);
            const isPaidCleared = paidAmt <= 0;
            const hasPayment = paymentId > 0;
            const isRegToggle = mPaymentDetails?.Pay_for?.toString() === "reg";

            if (isPaidCleared && !isRegToggle) {
                setPaymentIndex(2);
            } else if (paidAmt > 0 && hasPayment && !isRegToggle) {
                setPaymentIndex(1);
                setSelectedModeCode("");
                setSelectedModeName("");
                setIsFlipped(false);
                setReceiveDetail(mPaymentDetails as IPaymentReceivedDefaultValue);
            } else if (hasPayment && isRegToggle) {
                setPaymentIndex(1);
                setSelectedModeCode("");
                setSelectedModeName("");
                setIsFlipped(false);
                setReceiveDetail(mPaymentDetails as IPaymentReceivedDefaultValue);
            } else {
                setPaymentIndex(0);
            }
        }, [mPaymentDetails]);
        React.useEffect(() => {
            if (editPaymentDetails === true && paymentId > 0 && paymentIndex === 2) {
                setPaymentIndex(1)
                setReceiveDetail(mPaymentDetails as IPaymentReceivedDefaultValue)
            }
            if (editPaymentDetails === true && paymentId > 0 && paymentIndex === 1 && selectedModeCode === "" && toggle !== "reg") {
                setPaymentIndex(1)
                setReceiveDetail(mPaymentDetails as IPaymentReceivedDefaultValue)
            }
            if (editPaymentDetails === true && paymentId > 0 && toggle === "reg") {
                setPaymentIndex(1)
                setReceiveDetail(mPaymentDetails as IPaymentReceivedDefaultValue)
            }
        }, [editPaymentDetails])
        console.log("");

        React.useImperativeHandle(
            ref,
            () => ({
                getData: async () => {
                    return {
                        entryRef: receiveDetail,
                        creditRef: await creditRef?.current?.getData(),
                        checkRef: await checkRef?.current?.getData(),
                        upiRef: await upiRef?.current?.getData(),
                        demadDraftRef: await demadDraftRef?.current?.getData(),
                        narrationRef: await narrationRef?.current?.getData(),
                    }
                },
            }),
            [checkRef, receiveDetail, creditRef, upiRef, demadDraftRef, narrationRef]
        )

        return (
            <React.Fragment>
                <LayoutSet1 title={tab_payment_details?.tab_display_name_1}
                    sx={{ flex: "1 1 auto" }}
                    widgetIcon={<PaymentsIcon sx={{ color: '#007475' }} ></PaymentsIcon>}
                    isEmpty={toggle ? false : true}
                    emptyMessage={<Stack>
                        <Typography startDecorator={<InfoIcon fontSize='small'></InfoIcon>} color='primary'>Please Select Receipt Type</Typography>
                    </Stack>}
                    toolbar={
                        <Stack direction={'row'} >

                            {isCloseButtonVisible && (
                                <IconButton onClick={() => { onhandleCloseClick(); }}>
                                    <CloseIcon fontSize='small' />
                                </IconButton>
                            )}
                        </Stack>}>
                    <Loader2 sx={{ display: Boolean(isLoading) ? 'flex' : 'none' }} msg={`Loading Payment  Details...`}></Loader2>
                    {Number(paymentId) === 0 && paymentIndex === 0 && (
                        <Grid sx={{ visibility: Boolean(isLoading) ? 'hidden' : 'visible' }}>
                            <Bms_payment_return_payment_entry_seg
                                paymentId={paymentId}
                                mPaymentDetails={mPaymentDetails}
                                payableAmount={Number(payableAmount)}
                                handleOnProceedClick={handleOnProceedClick}
                                tab_payment_details={tab_payment_details}
                                ref={entryRef} toggle={toggle}></Bms_payment_return_payment_entry_seg>
                        </Grid>
                    )}

                    {paymentIndex === 1 && (

                        <Box mt={1} sx={{ visibility: Boolean(isLoading) ? 'hidden' : 'visible' }}>
                            <Grid container>
                                <Grid xs={12}
                                    sx={{
                                        display: 'flex',
                                        justifyContent: 'center'
                                    }}
                                >
                                    <FormLabelAT sx={{ fontWeight: 'bold', fontSize: '18px', color: 'teal' }}>₹ {receiveDetail?.txt_return_amount ? receiveDetail?.txt_return_amount : null}</FormLabelAT>

                                </Grid>
                            </Grid>
                            <ReactCardFlip
                                isFlipped={isFlipped}
                                flipDirection="horizontal"
                            >
                                {/* Card Front */}
                                <Box>
                                    <IconButton
                                        disabled={paymentId > 0 ? true : false}
                                        sx={{ padding: "2px" }}
                                        title="Go back"
                                        onClick={() => {
                                            setPaymentIndex(0);
                                        }}
                                    >
                                        <KeyboardArrowLeftIcon />
                                    </IconButton>

                                    <Typography
                                        title={receiveDetail?.txt_payment_remark}
                                        sx={{ float: "right", fontSize: 'sm', fontWeight: 'bold' }}
                                    >
                                        {format(
                                            isParseISODate(receiveDetail?.dt_return_date_time ?? new Date() as Date) as Date,
                                            "dd MMM yyyy hh:mm aaa"
                                        )}
                                    </Typography>

                                    <List >
                                        {paymentMode.map((item: IPaymentMode, index) => (
                                            <Box key={item.id}>
                                                <ListItemButton onClick={() => {
                                                    handleModeClick(item);
                                                }}
                                                    disabled={editPaymentDetails === true ? false : (paymentId > 0 ? true : false)}>
                                                    <ListItem>
                                                        <Typography startDecorator={item.icon}
                                                            sx={{
                                                                fontWeight: 'bold',
                                                                fontSize: '14px'
                                                            }} >
                                                            {item.value}
                                                        </Typography>
                                                    </ListItem>
                                                </ListItemButton>
                                                <Divider />
                                            </Box>
                                        ))}
                                        {selectedModeCode === 'CH' && (
                                            <Grid sm={12} xs={12} md={12}>
                                                <Bms_payment_return_payment_mode_narration_seg
                                                    sectionProperty={sectionProperty}
                                                    ref={narrationRef}
                                                    handleOnSave={handleOnSave}
                                                    toggle={toggle}
                                                    receiveDetail={Number(receiveDetail?.txt_return_amount) ?? 0}
                                                    tab_payment_details={tab_payment_details}
                                                ></Bms_payment_return_payment_mode_narration_seg>
                                            </Grid>
                                        )}
                                    </List>

                                </Box>

                                {/* Card Back */}
                                <Box>
                                    <IconButton
                                        type="button"
                                        style={{ padding: "0px", fontSize: "14px" }}
                                        onClick={() => setIsFlipped((prev) => !prev)}
                                    >
                                        {selectedModeName} <ChevronLeftIcon />
                                    </IconButton>

                                    {selectedModeCode === 'CC' ? (
                                        <Bms_payment_return_payment_mode_credit_debit_card_seg
                                            ref={creditRef}
                                            tab_payment_details={tab_payment_details}
                                        ></Bms_payment_return_payment_mode_credit_debit_card_seg>
                                    ) : selectedModeCode === "CQ" ? (
                                        <Bms_payment_return_payment_mode_cheque_segement
                                            ref={checkRef}
                                            tab_payment_details={tab_payment_details}
                                        // showSaveButton={true}
                                        // buttonText='PAY'
                                        // payableAmount={receiveDetail?.txt_received_amount ?? 0}
                                        ></Bms_payment_return_payment_mode_cheque_segement>
                                    ) : selectedModeCode === "QR" ? (
                                        <Bms_payment_return_payment_mode_upi_or_seg
                                            ref={upiRef}
                                            tab_payment_details={tab_payment_details}
                                        // showSaveButton={true}
                                        // buttonText='PAY'
                                        // payableAmount={receiveDetail?.txt_received_amount ?? 0}
                                        >
                                        </Bms_payment_return_payment_mode_upi_or_seg>
                                    ) : selectedModeCode === "DD" ? (
                                        <Bms_payment_return_payment_mode_demand_draft_seg
                                            ref={demadDraftRef}
                                            tab_payment_details={tab_payment_details}></Bms_payment_return_payment_mode_demand_draft_seg>
                                    ) : <React.Fragment></React.Fragment>}

                                    <Bms_payment_return_payment_mode_narration_seg
                                        handleOnSave={handleOnSave}
                                        sectionProperty={sectionProperty}
                                        ref={narrationRef}
                                        receiveDetail={Number(receiveDetail?.txt_return_amount) ?? 0} tab_payment_details={tab_payment_details}
                                        toggle={toggle}></Bms_payment_return_payment_mode_narration_seg>

                                </Box>
                            </ReactCardFlip>
                        </Box>
                    )}

                    {paymentIndex === 2 && (
                        <Grid container justifyContent="center" alignItems="center" sx={{
                            padding: 2, backgroundColor: '#f0f4f8', borderRadius: 2,
                            display: 'flex', height: '100%',
                            minHeight: '280px',
                            visibility: Boolean(isLoading) ? 'hidden' : 'visible'
                        }}>
                            <Grid xs={12} display="flex" justifyContent="center" alignItems="center"
                                flexDirection={"column"}>
                                <ThumbUpIcon sx={{ fontSize: 40, marginRight: 1, color: '#077263' }} />
                                <Typography sx={{ color: '#077263' }}>
                                    Payments already cleared.!!
                                </Typography>
                            </Grid>
                        </Grid>
                    )
                    }
                    {/* <Button onClick={handleOnClick}>hi</Button> */}
                </LayoutSet1>

            </React.Fragment>
        );
    });
export default React.memo(BMS_payment_return_payment_mode_seg);
BMS_payment_return_payment_mode_seg.displayName = "BMS_payment_return_payment_mode_seg";