import React, { RefObject } from "react";
import CreditCardIcon from "@mui/icons-material/CreditCard";
import PaymentIcon from "@mui/icons-material/Payment";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import KeyboardArrowLeftIcon from "@mui/icons-material/KeyboardArrowLeft";
import ReactCardFlip from "react-card-flip";
import QrCodeIcon from "@mui/icons-material/QrCode";
import {
  Box,
  Divider,
  Grid,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  Stack,
  Typography,
} from "@mui/joy";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import CloseIcon from "@mui/icons-material/Close";
import Bms_payment_entry_segment, {
  IPaymentReceivedDefaultValue,
} from "./bms_payment_entry_segment";
import Bms_payment_mode_credit_debit_card_segement from "./bms_payment_mode_credit_debit_card_segement";
import Bms_payment_mode_cheque_segement from "./bms_payment_mode_cheque_segement";
import Bms_payment_mode_upi_or_segement from "./bms_payment_mode_upi_or_segement";
import Bms_payment_mode_demand_draft from "./bms_payment_mode_demand_draft";
import AccountBalanceIcon from "@mui/icons-material/AccountBalance";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import { isParseISODate } from "@acutech_utils/appConstants";
import { format } from "date-fns";
import Bms_payment_mode_narration_segment, {
  INarrationDefaultValue,
} from "./bms_payment_mode_narration_segment";
import { IMoneyReceiptFormTabDetails } from "../bms_money_receipts/Ibms_money_receipts_segment";
import InfoIcon from "@mui/icons-material/Info";
import PaymentsIcon from "@mui/icons-material/Payments";
import {
  IChequeDefaultValue,
  ICreditDebitDefaultValue,
  IDemandDraftDefaultValue,
  IUpiDefaultValue,
} from "./ibms_payment_mode";
import { useQuery } from "@tanstack/react-query";
import { GetReceiptModesEP } from "@acutech_WEP_GLOBAL/BMS/bms_receipt_modesWEB/bms_receipt_modesWEB";
import { IMReceiptDetails } from "../bms_money_receipts/bms_money_receipts_section";
import ThumbUpIcon from "@mui/icons-material/ThumbUp";
import { iconSize_15px } from "@acutech_appearance/iconSize";
import Loader2 from "../../../../_Layouts/Loader2";
export type ICreditRef = {
  getData(): ICreditDebitDefaultValue;
};
export type INarrationRef = {
  getData(): INarrationDefaultValue;
};
export type IUpiRef = {
  getData(): IUpiDefaultValue;
};
export type IDemandDraftRef = {
  getData(): IDemandDraftDefaultValue;
};
export type ICheckRef = {
  getData(): IChequeDefaultValue;
};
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
    value: "Cheque",
    icon: <PaymentIcon />,
    code: "CQ",
  },

  {
    id: 3,
    value: "QR/UPI",
    icon: <QrCodeIcon />,
    code: "QR",
  },
  {
    id: 4,
    value: "Credit/Debit Card",
    icon: <CreditCardIcon />,
    code: "CC",
  },
  {
    id: 4,
    value: "Demand Draft",
    icon: <PaymentIcon />,
    code: "DD",
  },

  {
    id: 5,
    value: "Net Banking",
    icon: <AccountBalanceIcon />,
    code: "NB",
  },
  {
    id: 6,
    value: "Payment Gatway(Razorpay)",
    icon: <AccountBalanceIcon />,
    code: "PAYGATWAY",
  },
];

interface IProps {
  sectionProperty?: {
    isNewLoading: boolean;
    isSavingLoading: boolean;
    sectionKey: string;
  };
  mReceiptDetails?: IMReceiptDetails;
  handleOnSave?: () => Promise<void>;
  isCloseButtonVisible?: boolean;
  handleOnCloseButtonClick?: () => void;
  payableAmount?: number;
  tab_payment_details?: IMoneyReceiptFormTabDetails;
  toggle?: string;
  receiptId?: number;
  editReceipt?: boolean;
  isLoading?: boolean;
}

const BMS_payment_mode_segment = ({
  ref,
  ...props
}: IProps & {
  ref: React.RefObject<unknown>;
}) => {
  const {
    isLoading,
    editReceipt,
    receiptId,
    sectionProperty,
    mReceiptDetails,
    handleOnSave,
    toggle,
    tab_payment_details,
    isCloseButtonVisible,
    handleOnCloseButtonClick,
    payableAmount = 0,
  } = props;
  const entryRef = React.useRef(null);

  const checkRef = React.useRef<ICheckRef>(null);
  const demadDraftRef = React.useRef<IDemandDraftRef>(null);
  const creditRef = React.useRef<ICreditRef>(null);
  const upiRef = React.useRef<IUpiRef>(null);
  const narrationRef = React.useRef<INarrationRef>(null);
  const columns = tab_payment_details?.columns;
  const [isFlipped, setIsFlipped] = React.useState(false);
  const [modeId, setModeId] = React.useState(0);
  const [selectedModeCode, setSelectedModeCode] = React.useState("");

  const [selectedModeName, setSelectedModeName] = React.useState("");
  console.log("selectedModeName", selectedModeName, selectedModeCode);
  const [receiveDetail, setReceiveDetail] = React.useState<
    IPaymentReceivedDefaultValue | undefined
  >({});
  const [authorizeBillAmount, setAuthorizeBillAmount] = React.useState();
  const [paymentIndex, setPaymentIndex] = React.useState(0);
  const [paymentModeList, setPaymentModeList] = React.useState<[]>([]);

  const handleModeClick = (item: IPaymentMode) => {
    // if (!editReceipt) {
    //     return
    // }
    if (
      receiveDetail?.txt_received_amount &&
      Number(receiveDetail?.txt_received_amount) > 0
    ) {
      setSelectedModeCode(item.code);
      setSelectedModeName(item.value);
      if (item.code !== "CH") {
        setIsFlipped((prev) => !prev);
      }
    }

    if (toggle === "corporate") {
      setSelectedModeCode(item.code);
      setSelectedModeName(item.value);
    }
  };

  const onhandleCloseClick = () => {
    handleOnCloseButtonClick && handleOnCloseButtonClick();
  };

  const handleOnProceedClick = React.useCallback(
    (data: IPaymentReceivedDefaultValue | undefined) => {
      setReceiveDetail(data);
      console.log("HANDLEONPROCEEDCLICK", data);

      setPaymentIndex(1);
    },
    []
  );
  console.log("selectedModeCode", selectedModeCode);
  React.useEffect(() => {
    if (!toggle) {
      setPaymentIndex(0);
    }
  }, [toggle]);

  React.useEffect(() => {
    const duesAmt = Number(mReceiptDetails?.dues_amt);
    const isDuesCleared = duesAmt <= 0;
    const hasReceipt = Number(receiptId) > 0;
    const isRegToggle = mReceiptDetails?.Pay_for?.toString() === "reg";
    const isCompToggle = mReceiptDetails?.Pay_for?.toString() === "COMP";
    if (isDuesCleared && !isRegToggle && toggle !== "IPD") {
      setPaymentIndex(2);
    } else if (duesAmt > 0 && hasReceipt && !isRegToggle) {
      setPaymentIndex(1);
      setSelectedModeCode("");
      setSelectedModeName("");
      setIsFlipped(false);
      setReceiveDetail(mReceiptDetails);
    } else if (hasReceipt && (isRegToggle || isCompToggle)) {
      setPaymentIndex(1);
      setSelectedModeCode("");
      setSelectedModeName("");
      setIsFlipped(false);
      setReceiveDetail(mReceiptDetails);
    } else {
      setPaymentIndex(0);
    }
  }, [mReceiptDetails]);

  React.useEffect(() => {
    if (editReceipt === true && Number(receiptId) > 0 && paymentIndex === 2) {
      setPaymentIndex(1);
      setReceiveDetail(mReceiptDetails);
    }
    if (
      editReceipt === true &&
      Number(receiptId) > 0 &&
      paymentIndex === 1 &&
      selectedModeCode === "" &&
      toggle !== "reg"
    ) {
      setPaymentIndex(1);
      setReceiveDetail(mReceiptDetails);
    }
    if (editReceipt === true && Number(receiptId) > 0 && toggle === "reg") {
      setPaymentIndex(1);
      setReceiveDetail(mReceiptDetails);
    }
  }, [editReceipt]);

  React.useImperativeHandle(
    ref,
    () => ({
      getData: async () => {
        return {
          entryRef: receiveDetail,
          creditRef: await creditRef?.current?.getData(),
          CHeckRef: await checkRef?.current?.getData(),
          upiRef: await upiRef?.current?.getData(),
          demadDraftRef: await demadDraftRef?.current?.getData(),
          narrationRef: await narrationRef?.current?.getData(),
        };
      },

      editData: async () => {
        setPaymentIndex(1);
      },
    }),
    [checkRef, receiveDetail, creditRef, upiRef, demadDraftRef, narrationRef]
  );
  const { data: getReceiptMode, refetch: refechReceiptMode } = useQuery({
    queryKey: ["receiptModeKey"],
    queryFn: async () => {
      return await GetReceiptModesEP(0, "", "", true, 5, 1);
    },
  });
  console.log("mReceiptDetails", mReceiptDetails);

  return (
    <React.Fragment>
      <LayoutSet1
        title={tab_payment_details?.tab_display_name_1}
        sx={{ flex: "1 1 auto" }}
        widgetIcon={<PaymentsIcon sx={{ color: "#007475" }}></PaymentsIcon>}
        isEmpty={toggle ? false : true}
        emptyMessage={
          <Stack>
            <Typography
              startDecorator={<InfoIcon fontSize="small"></InfoIcon>}
              color="primary"
            >
              {" "}
              Please Select Receipt Type
            </Typography>
          </Stack>
        }
        toolbar={
          <Stack direction={"row"}>
            {isCloseButtonVisible && (
              <IconButton
                onClick={() => {
                  onhandleCloseClick();
                }}
              >
                <CloseIcon fontSize="small" />
              </IconButton>
            )}
          </Stack>
        }
      >
        <Loader2
          sx={{ display: Boolean(isLoading) ? "flex" : "none" }}
          msg={`Loading Payment  Details ..`}
        ></Loader2>
        {Number(receiptId) === 0 && paymentIndex === 0 && (
          <Grid sx={{ visibility: Boolean(isLoading) ? "hidden" : "visible" }}>
            <Bms_payment_entry_segment
              editReceipt={editReceipt}
              receiptId={Number(receiptId)}
              payableAmount={payableAmount}
              mReceiptDetails={mReceiptDetails}
              handleOnProceedClick={handleOnProceedClick}
              tab_payment_details={tab_payment_details}
              ref={entryRef}
              toggle={toggle}
            ></Bms_payment_entry_segment>
          </Grid>
        )}

        {paymentIndex === 1 && (
          <Box
            mt={1}
            sx={{ visibility: Boolean(isLoading) ? "hidden" : "visible" }}
          >
            <Grid container>
              <Grid
                xs={12}
                sx={{
                  display: "flex",
                  justifyContent: "center",
                }}
              >
                {toggle !== "corporate" && (
                  <FormLabelAT
                    sx={{
                      fontWeight: "bold",
                      fontSize: "18px",
                      color: "teal",
                    }}
                  >
                    ₹{" "}
                    {receiveDetail?.txt_received_amount
                      ? receiveDetail?.txt_received_amount
                      : receiveDetail?.txt_authorized_bill_amt}
                  </FormLabelAT>
                )}
                {toggle === "corporate" && (
                  <FormLabelAT
                    sx={{
                      fontWeight: "bold",
                      fontSize: "18px",
                      color: "teal",
                    }}
                  >
                    ₹{" "}
                    {receiveDetail?.txt_actual_received
                      ? receiveDetail?.txt_actual_received
                      : 0}
                  </FormLabelAT>
                )}
              </Grid>
            </Grid>
            <ReactCardFlip isFlipped={isFlipped} flipDirection="horizontal">
              {/* Card Front */}
              <Box
                sx={{ visibility: Boolean(isLoading) ? "hidden" : "visible" }}
              >
                {/* {receiptId > 0 && ( */}
                <IconButton
                  disabled={Number(receiptId) > 0 ? true : false}
                  sx={{ padding: "2px" }}
                  title="Go back"
                  onClick={() => {
                    setPaymentIndex(0);
                  }}
                >
                  <KeyboardArrowLeftIcon />
                </IconButton>
                {/* )} */}

                <Typography
                  title={receiveDetail?.txt_remarks}
                  sx={{ float: "right", fontSize: "sm", fontWeight: "bold" }}
                >
                  {format(
                    isParseISODate(
                      receiveDetail?.dt_received_date_time ??
                        (new Date() as Date)
                    ) as Date,
                    "dd MMM yyyy hh:mm aaa"
                  )}
                </Typography>

                <List>
                  {paymentMode.map((item: IPaymentMode, index) => (
                    <Box key={item.id}>
                      <ListItemButton
                        // disabled={editReceipt === true ? false : true}
                        disabled={
                          editReceipt === true
                            ? false
                            : Number(receiptId) > 0
                            ? true
                            : false
                        }
                        onClick={() => {
                          handleModeClick(item);
                        }}
                      >
                        <ListItem>
                          <Typography
                            startDecorator={item.icon}
                            sx={{
                              fontWeight: "bold",
                              fontSize: "14px",
                            }}
                          >
                            {item.value}
                          </Typography>
                        </ListItem>
                      </ListItemButton>
                      <Divider />
                    </Box>
                  ))}
                  {selectedModeCode === "CH" && (
                    <Grid sm={12} xs={12} md={12}>
                      <Bms_payment_mode_narration_segment
                        ref={narrationRef}
                        handleOnSave={handleOnSave}
                        toggle={toggle}
                        receiveDetail={
                          toggle === "corporate"
                            ? Number(receiveDetail?.txt_actual_received)
                            : Number(receiveDetail?.txt_received_amount)
                        }
                        tab_payment_details={tab_payment_details}
                        sectionProperty={sectionProperty}
                      ></Bms_payment_mode_narration_segment>
                    </Grid>
                  )}
                </List>
              </Box>

              {/* Card Back */}
              <Box
                sx={{ visibility: Boolean(isLoading) ? "hidden" : "visible" }}
              >
                <IconButton
                  type="button"
                  style={{ padding: "0px", fontSize: "14px" }}
                  onClick={() => setIsFlipped((prev) => !prev)}
                >
                  {selectedModeName} <ChevronLeftIcon />
                </IconButton>

                {selectedModeCode === "CC" ? (
                  <Bms_payment_mode_credit_debit_card_segement
                    ref={creditRef}
                    tab_payment_details={tab_payment_details}
                  ></Bms_payment_mode_credit_debit_card_segement>
                ) : selectedModeCode === "CQ" ? (
                  <Bms_payment_mode_cheque_segement
                    ref={checkRef}
                    tab_payment_details={tab_payment_details}
                  ></Bms_payment_mode_cheque_segement>
                ) : selectedModeCode === "QR" ? (
                  <Bms_payment_mode_upi_or_segement
                    ref={upiRef}
                    tab_payment_details={tab_payment_details}
                  ></Bms_payment_mode_upi_or_segement>
                ) : selectedModeCode === "DD" ? (
                  <Bms_payment_mode_demand_draft
                    ref={demadDraftRef}
                    tab_payment_details={tab_payment_details}
                  ></Bms_payment_mode_demand_draft>
                ) : (
                  <React.Fragment></React.Fragment>
                )}

                <Bms_payment_mode_narration_segment
                  handleOnSave={handleOnSave}
                  sectionProperty={sectionProperty}
                  ref={narrationRef}
                  receiveDetail={Number(
                    receiveDetail?.txt_received_amount ?? 0
                  )}
                  tab_payment_details={tab_payment_details}
                  toggle={toggle}
                ></Bms_payment_mode_narration_segment>
              </Box>
            </ReactCardFlip>
          </Box>
        )}
        {paymentIndex === 2 && (
          <Grid
            container
            justifyContent="center"
            alignItems="center"
            sx={{
              padding: 2,
              backgroundColor: "#f0f4f8",
              borderRadius: 2,
              display: "flex",
              height: "100%",
              minHeight: "280px",
              visibility: Boolean(isLoading) ? "hidden" : "visible",
            }}
          >
            <Grid
              xs={12}
              display="flex"
              justifyContent="center"
              alignItems="center"
              flexDirection={"column"}
            >
              <ThumbUpIcon
                sx={{ fontSize: 40, marginRight: 1, color: "#077263" }}
              />
              <Typography sx={{ color: "#077263" }}>
                Payments already cleared.!!
              </Typography>
            </Grid>
          </Grid>
        )}
      </LayoutSet1>
    </React.Fragment>
  );
};
export default React.memo(BMS_payment_mode_segment);
BMS_payment_mode_segment.displayName = "BMS_payment_mode_segment";
