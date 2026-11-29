import {
  containerSpacing2CSS,
  CSSInputStartDecorator,
  inputEndDecorator2CSS,
  inputStartDecorator1CSS,
  mobileModelCSS,
} from "@acutech_appearance/customStyle";
import LayoutSet1 from "@acutech_LAYOUTS/LayoutSet1";
import InputRF from "@acutech_lib/InputRF";
import SelectRF from "@acutech_lib/SelectRF";
import { decoraterSx } from "@acutech_modules/BMS/bms_billing/bms_billing_item_entry_sgm";
import { IBillingReceiptDetails } from "@acutech_modules/BMS/bms_billing/Ibms_billing";
import { GetReceiptModesEP } from "@acutech_WEP_GLOBAL/BMS/bms_receipt_modesWEB/bms_receipt_modesWEB";
import { IGetReceiptModesEP } from "@acutech_WEP_GLOBAL/BMS/bms_receipt_modesWEB/Ibms_receipt_modesWEB";
import {
  Box,
  Button,
  DialogActions,
  DialogContent,
  Divider,
  Grid,
  IconButton,
  ListItemDecorator,
  Modal,
  ModalDialog,
  ModalOverflow,
  Option,
  Stack,
  Tooltip,
  Typography,
} from "@mui/joy";

import { useQuery } from "@tanstack/react-query";
import * as React from "react";
import { FormProvider, useForm } from "react-hook-form";

import AddIcon from "@mui/icons-material/Add";
import {
  IBank,
  IBankAccount,
} from "@acutech_WEP_GLOBAL/SYM/sym_banksWEB/Isym_banksWEB";
import { GetAllBanksEP } from "@acutech_WEP_GLOBAL/SYM/sym_banksWEB/sym_banksWEB";
import { SxProps } from "@mui/joy/styles/types";

import { v4 as uuidv4 } from "uuid";
import { IBillingSummary } from "@acutech_modules/BMS/bms_billing/bms_billing_amount_sgm";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import CreditCardIcon from "@mui/icons-material/CreditCard";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import QrCodeIcon from "@mui/icons-material/QrCode";
import AccountBalanceIcon from "@mui/icons-material/AccountBalance";

import PaymentIcon from "@mui/icons-material/Payment";
import PaymentsIcon from "@mui/icons-material/Payments";
import CloseIcon from "@mui/icons-material/Close";
import CachedIcon from "@mui/icons-material/Cached";
import CurrencyRupeeIcon from "@mui/icons-material/CurrencyRupee";
import { iconSize_15px } from "@acutech_appearance/iconSize";
import { GetCommonValueEP } from "@acutech_WEP_GLOBAL/BMS/bms_commonsWEB/bms_commons";

import {
  IChequeDefaultValue,
  ICreditDebitDefaultValue,
  IDemandDraftDefaultValue,
  IUpiDefaultValue,
} from "@acutech_modules/BMS/bms_payment_mode/ibms_payment_mode";
import Bms_payment_mode_narration_segment, {
  INarrationDefaultValue,
} from "@acutech_modules/BMS/bms_payment_mode/bms_payment_mode_narration_segment";
import Bms_payment_mode_credit_debit_card_segement from "@acutech_modules/BMS/bms_payment_mode/bms_payment_mode_credit_debit_card_segement";
import Bms_payment_mode_cheque_segement from "@acutech_modules/BMS/bms_payment_mode/bms_payment_mode_cheque_segement";
import Bms_payment_mode_upi_or_segement from "@acutech_modules/BMS/bms_payment_mode/bms_payment_mode_upi_or_segement";
import Bms_payment_mode_demand_draft from "@acutech_modules/BMS/bms_payment_mode/bms_payment_mode_demand_draft";
import { IMoneyReceiptFormTabs } from "@acutech_modules/BMS/bms_money_receipts/Ibms_money_receipts_segment";
import { GetUserFormRuleEP } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/SYM_FormsRulesWEB";
import { IPermissionData } from "@acutech_WEP_GLOBAL/SYM/sym_user_permissionsWEB/Isym_user_permissionsWEB";
interface ICustomTypographyDefVal {
  txt_input: string;
}
const stackSx: SxProps = {
  alignItems: "end",
};
const InputLabel = React.memo(
  ({ label, labelSx }: { label?: string; labelSx?: SxProps }) => {
    return (
      <Stack direction={"row"}>
        <FormLabelAT
          sx={{ minWidth: "49px", justifyContent: "flex-end", ...labelSx }}
        >
          {label}
        </FormLabelAT>
        <FormLabelAT sx={{ margin: "0px 5px" }}>:</FormLabelAT>
      </Stack>
    );
  },
);

InputLabel.displayName = "InputLabel";
const CustomTypography = React.memo(
  ({
    label,
    value,
    sxLabel,
    sxValue,
    order,
    tooltip,
    isMoney = true,
  }: {
    label: string;
    value: string | React.ReactNode;
    sxLabel?: SxProps;
    sxValue?: SxProps;
    order?: number;
    tooltip?: string;
    isMoney?: boolean;
  }) => {
    const formMethods = useForm<ICustomTypographyDefVal>({
      mode: "onBlur",
      defaultValues: { txt_input: "0.00" },
    });

    const {
      setValue,
      formState: { isValid: fromIsValid },
    } = formMethods;

    React.useEffect(() => {
      setValue("txt_input", Number(value ?? 0)?.toFixed(2) ?? "0.00");
    }, [value]);

    return (
      <FormProvider {...formMethods}>
        <Stack
          direction={"row"}
          sx={{
            order,
            alignSelf: "end",
            ...stackSx,
          }}
        >
          <Typography
            sx={{
              fontSize: { xs: "12px", lg: "11px" },
              fontWeight: 600,
              alignSelf: "center",
              lineHeight: 1.2,
              textAlign: "end",
              ...sxLabel,
              minWidth: { md: "80px", lg: "75px" },
            }}
          >
            {label}
          </Typography>

          <Typography
            sx={{
              fontSize: { xs: "12px", lg: "11px" },
              fontWeight: 600,
              alignSelf: "center",
              lineHeight: 1.2,
              minWidth: "10px",
              textAlign: "center",
            }}
          >
            {":"}
          </Typography>
          <Tooltip title={tooltip ?? ""} arrow>
            <InputRF
              name={"txt_input"}
              variant="outlined"
              disabled={true}
              value={(value as string) ?? ""}
              rootSx={{
                "&.Mui-disabled": {
                  backgroundColor: "#eee !important",
                  color: "#000 !important",
                  border: "1px solid #ccc !important",
                  cursor: "not-allowed !important",
                },
                textAlign: "right",
              }}
            />
          </Tooltip>
        </Stack>
      </FormProvider>
    );
  },
);
const gridSx: SxProps = {
  display: "flex",
  justifyContent: "center",
  alignItems: "flex-end",
};
export interface IAmountDetailsDefValue {
  reference_id: string;
  txt_payment_received_amount?: number | string;
  ddl_receipt_mode_id?: number;
  ddl_deposite_to_id?: number;
  txt_discount_value?: number | string;
  ddl_discount_type?: string;
  txt_tax_value?: number;
  ddl_tax_type?: string;
  txt_charge_value?: number;
  ddl_charge_type?: string;
  ddl_payment_mode_id: number;
  ddl_payment_mode_id_2: number;
  txt_pay_amount: string;
  txt_pay_amount_2: string;
}
export interface IPaymentMode {
  receipt_mode_id: number;
  receipt_mode_code: string;
  display_name: string;
  name: string;
  icon: React.ReactNode | string;
}
interface ICreditDebitRef {
  getData: () => Promise<ICreditDebitDefaultValue>;
  clearData: () => void;
}

interface IChequeRef {
  getData: () => Promise<IChequeDefaultValue>;
  clearData: () => void;
}

interface IUpiQrRef {
  getData: () => Promise<IUpiDefaultValue>;
  clearData: () => void;
}

interface IDemandDraftRef {
  getData: () => Promise<IDemandDraftDefaultValue>;
  clearData: () => void;
}
export type INarrationRef = {
  getData(): INarrationDefaultValue;
  crearAll(): void;
};
interface IProps {
  showDetails: {
    isShow: boolean;
    totalAmout: number;
  };
  segmentPermission?: IPermissionData;
  isEdit: boolean;
  advBookingDetailsData: any;
}
const Emr_opd_advance_booking_payment_details_seg = ({
  ref,
  ...props
}: IProps & {
  ref: React.RefObject<unknown>;
}) => {
  const defaultValue: IAmountDetailsDefValue = {
    reference_id: uuidv4(),
    ddl_receipt_mode_id: 0,
    txt_payment_received_amount: "",
    ddl_deposite_to_id: 0,
    txt_discount_value: "",
    ddl_discount_type: "AMOUNT",
    txt_tax_value: 0,
    ddl_tax_type: "",
    txt_charge_value: 0,
    ddl_charge_type: "",
    ddl_payment_mode_id_2: 0,
    ddl_payment_mode_id: 1,
    txt_pay_amount: "",
    txt_pay_amount_2: "",
  };
  const formMethods = useForm<IAmountDetailsDefValue>({
    defaultValues: defaultValue,
  });

  const {
    getValues,
    reset,
    handleSubmit,
    watch,
    setValue,
    control,
    register,
    setFocus,
    formState: { isValid: fromIsValid },
  } = formMethods;
  const {
    isLoading: isFormLoading,
    error: formError,
    data: formData,
    isFetching: isFormFetching,
    isError: isFormError,
    isRefetching: isFormRefetching,
    refetch,
  } = useQuery({
    queryKey: ["moneyReceipts"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      let res = await GetUserFormRuleEP("bms_money_receipts_form");

      if (res) {
        return res.data[0];
      } else {
        return {};
      }
    },
  });

  const segmentColValues: IMoneyReceiptFormTabs | undefined =
    React.useMemo(() => {
      const segmentValues: IMoneyReceiptFormTabs = {};

      if (!isFormError && formData) {
        for (const [key, value] of Object.entries(formData)) {
          if (Array.isArray(value)) {
            for (const f_tabs of value) {
              segmentValues[
                f_tabs.tab_internal_control_id as unknown as "tab_money_receipts_action_container"
              ] = f_tabs;

              for (const c_tabs of Object.entries(f_tabs)) {
                var ccl = new Map();
                if (Array.isArray(c_tabs[1])) {
                  for (const f_ccl of c_tabs[1]) {
                    ccl.set(f_ccl.column_internal_control_id, f_ccl);
                  }
                  if (segmentValues) {
                    segmentValues[
                      f_tabs?.tab_internal_control_id as unknown as "tab_money_receipts_action_container"
                    ]!.columns = Object.fromEntries(ccl);
                  }
                }
              }
            }
          }
        }

        return {
          ...(segmentValues as IMoneyReceiptFormTabs),
          column_form_rule_id: formData?.column_form_rule_id as Number,
          form_name: formData?.form_name as string,
          display_name: formData?.display_name as string,
        } as IMoneyReceiptFormTabs;
      }
    }, [formData]);
  const [segmentProperties, setSegmnetProperties] = React.useState({
    isOverallDiscountPopupVisible: false,
    isDeptWiseDiscPopupVisible: false,
    isMoneyReceiptPopupVisible: false,
    defaultData: {
      receipt_mode_id: 0,
      deposite_to_id: 0,
      selected_receipt_mode_id: 0,
      received_amount: 0,
      selected_deposite_to_id: 0,
      total_payable: 0.0,
    },
    rawData: [],
  });
  const { data: receiptModeList, refetch: refechReceiptMode } = useQuery<
    IGetReceiptModesEP[]
  >({
    queryKey: ["Billing"],
    queryFn: async () => {
      const res = await GetReceiptModesEP(0, "", "", true, 5, 1);
      return res?.data;
    },
  });
  const totals = {
    total_line_amount: 0,
    total_payable_amount: 0,
    total_discount: 0,
    billing_amount: 0,
    after_discount: 0,
    total_tax_amount: 0,
  };
  const receiptModeWatch = watch("ddl_receipt_mode_id");
  const [amountSummary, setAmountSummary] = React.useState<IBillingSummary>();

  React.useEffect(() => {
    const apiData = props?.advBookingDetailsData;

    setAmountSummary({
      total_amount: apiData?.paid_amt,
      return_amount: apiData?.return_amt,
      total_discount: apiData?.disc_amt,
      round_off: apiData?.round_off_actual,
      paid_amount: apiData?.paid_amt,
      billing_amount: apiData?.bill_amount_actual,
      dues_amount: apiData?.dues_amt,
    });
  }, [props?.advBookingDetailsData]);

  const [selectedReceipt, setSelectedReceipt] =
    React.useState<IBillingReceiptDetails[]>();
  const getReceiptModes = React.useMemo(() => {
    if (receiptModeList) {
      const mode = receiptModeList?.find(
        (x: IGetReceiptModesEP) => x?.receipt_mode_id === receiptModeWatch,
      );
      return mode?.receipt_mode_code?.toUpperCase();
    }
  }, [receiptModeWatch, receiptModeList]);
  const onHandleOpenMoneyReceipt = (receipt_mode_id: number | undefined) => {
    const vValue = getValues();

    setSegmnetProperties((prev) => ({
      ...prev,
      isMoneyReceiptPopupVisible: true,
      defaultData: {
        selected_receipt_mode_id:
          receipt_mode_id ?? vValue?.ddl_receipt_mode_id ?? 0,
        selected_deposite_to_id: vValue?.ddl_deposite_to_id ?? 0,
        receipt_mode_id: prev?.defaultData?.receipt_mode_id ?? 0,
        deposite_to_id: prev?.defaultData?.deposite_to_id ?? 0,
        total_payable: totals?.total_payable_amount ?? 0.0,
        received_amount: (vValue?.txt_payment_received_amount as number) ?? 0,
      },
    }));
  };

  const iconMappingByCode: any = {
    Cash: <CurrencyRupeeIcon sx={{ ...iconSize_15px }} />,
    Cheque: <PaymentIcon sx={{ ...iconSize_15px }} />,
    UPI: <QrCodeIcon sx={{ ...iconSize_15px }} />,
    "Credit Card": <CreditCardIcon sx={{ ...iconSize_15px }} />,
    "Debit Card": <CreditCardIcon sx={{ ...iconSize_15px }} />,
    "Demand Draft": <PaymentIcon sx={{ ...iconSize_15px }} />,
    "Net Banking": <AccountBalanceIcon sx={{ ...iconSize_15px }} />,
    Swipe: <CreditCardIcon sx={{ ...iconSize_15px }} />,
    Contactless: <CreditCardIcon sx={{ ...iconSize_15px }} />,
    QR: <QrCodeIcon sx={{ ...iconSize_15px }} />,
  };
  const { data: GetAllMode } = useQuery({
    queryKey: ["AllMode"],
    queryFn: async () => {
      return await GetCommonValueEP("RECEIPT_MODE", true, 5, 1);
    },
  });
  const modifiedModeList = React.useMemo(
    () =>
      GetAllMode?.data
        ?.filter((item: any) => item?.receipt_mode_code !== null)
        ?.map((item: any) => ({
          ...item,
          icon: iconMappingByCode[item.receipt_mode_code] ?? null,
        })),
    [GetAllMode?.data],
  );

  const paymentModeData = modifiedModeList;
  const paymentModeIdWatch = watch("ddl_payment_mode_id");

  const paymentModeIdWatch2 = watch("ddl_payment_mode_id_2");

  const paymentMode = paymentModeData?.find(
    (x: IPaymentMode) => x.receipt_mode_id === paymentModeIdWatch,
  );
  const selectedModeCode = paymentMode?.receipt_mode_code;

  const paymentMode2 = paymentModeData?.find(
    (x: IPaymentMode) => x.receipt_mode_id === paymentModeIdWatch2,
  );
  const selectedModeCode2 = paymentMode2?.receipt_mode_code;

  const debitCreditCardRef = React.useRef<ICreditDebitRef>(null);
  const debitCreditCardRef2 = React.useRef<ICreditDebitRef>(null);
  const chequeRef = React.useRef<IChequeRef>(null);
  const upiQrRef = React.useRef<IUpiQrRef>(null);
  const demandDraftRef = React.useRef<IDemandDraftRef>(null);
  const chequeRef2 = React.useRef<IChequeRef>(null);
  const upiQrRef2 = React.useRef<IUpiQrRef>(null);
  const demandDraftRef2 = React.useRef<IDemandDraftRef>(null);

  let paymentModeDetailsData:
    | ICreditDebitDefaultValue
    | IChequeDefaultValue
    | IUpiDefaultValue
    | IDemandDraftDefaultValue = {};
  const [upiData, setUpiData] = React.useState<IUpiDefaultValue>();
  const [demandDraftData, setDemandDraftData] =
    React.useState<IDemandDraftDefaultValue>();
  const [creditData, setCreditData] =
    React.useState<ICreditDebitDefaultValue>();
  const [chequeData, setChequeData] = React.useState<IChequeDefaultValue>();
  const [narationData, setNarationData] =
    React.useState<INarrationDefaultValue>();

  const [upiData2, setUpiData2] = React.useState<IUpiDefaultValue>();
  const [demandDraftData2, setDemandDraftData2] =
    React.useState<IDemandDraftDefaultValue>();
  const [creditData2, setCreditData2] =
    React.useState<ICreditDebitDefaultValue>();
  const [chequeData2, setChequeData2] = React.useState<IChequeDefaultValue>();
  const [narationData2, setNarationData2] =
    React.useState<INarrationDefaultValue>();

  const narrationRef = React.useRef<INarrationRef>(null);
  const narrationRef2 = React.useRef<INarrationRef>(null);
  const [segProperties, setSegProperty] = React.useState({
    isModelShow: false,
  });
  const onHandlePayModeClick = () => {
    setSegProperty({ ...segProperties, isModelShow: true });
  };
  const handleClose = React.useCallback(() => {
    setSegProperty({ ...segProperties, isModelShow: false });
  }, []);
  const handleOnPayModeSaveClick = async () => {
    if (
      selectedModeCode === "Credit Card" ||
      selectedModeCode === "Debit Card"
    ) {
      const paymentModeData1 =
        (await debitCreditCardRef.current?.getData()) as ICreditDebitDefaultValue;
      setCreditData(paymentModeData1);
    } else if (selectedModeCode === "Cheque") {
      const paymentModeData2 =
        (await chequeRef.current?.getData()) as IChequeDefaultValue;
      setChequeData(paymentModeData2);
    } else if (
      selectedModeCode === "UPI" ||
      selectedModeCode === "Net Banking"
    ) {
      const paymentModeData3 =
        (await upiQrRef.current?.getData()) as IUpiDefaultValue;
      setUpiData(paymentModeData3);
    } else {
      const paymentModeData4 =
        (await demandDraftRef.current?.getData()) as IDemandDraftDefaultValue;
      setDemandDraftData(paymentModeData4);
    }
    const narationData1 = await narrationRef?.current?.getData();
    if (narationData1) {
      setNarationData(narationData1);
    }

    if (narationData) {
      handleClose();
    }
  };

  const handleOnPayModeSaveClick2 = async () => {
    if (
      selectedModeCode2 === "Credit Card" ||
      selectedModeCode2 === "Debit Card"
    ) {
      const paymentModeData1 =
        (await debitCreditCardRef2.current?.getData()) as ICreditDebitDefaultValue;
      setCreditData2(paymentModeData1);
    } else if (selectedModeCode2 === "Cheque") {
      const paymentModeData2 =
        (await chequeRef2.current?.getData()) as IChequeDefaultValue;
      setChequeData2(paymentModeData2);
    } else if (
      selectedModeCode2 === "UPI" ||
      selectedModeCode2 === "Net Banking"
    ) {
      const paymentModeData3 =
        (await upiQrRef2.current?.getData()) as IUpiDefaultValue;
      setUpiData2(paymentModeData3);
    } else {
      const paymentModeData4 =
        (await demandDraftRef2.current?.getData()) as IDemandDraftDefaultValue;
      setDemandDraftData2(paymentModeData4);
    }
    const narationData1 = await narrationRef2?.current?.getData();
    if (narationData1) {
      setNarationData2(narationData1);
    }

    if (narationData) {
      handleClose();
    }
  };
  React.useEffect(() => {
    if (props?.showDetails?.totalAmout > 0) {
      setValue("txt_payment_received_amount", props?.showDetails?.totalAmout);
    }
  }, [props?.showDetails?.totalAmout]);

  const payWatch = watch("txt_pay_amount");
  React.useEffect(() => {
    if (Number(payWatch) === 0) {
      setValue("txt_pay_amount", props?.showDetails?.totalAmout?.toString());
    }
  }, [payWatch, props?.showDetails?.totalAmout]);

  React.useImperativeHandle(ref, () => ({
    getData: async () => {
      const vValues = watch();
      let payment2jsons;
      let payment1jsons;
      let params;
      await handleSubmit((param: IAmountDetailsDefValue) => {
        if (
          selectedModeCode === "Credit Card" ||
          selectedModeCode === "Debit Card"
        ) {
          payment1jsons = {
            txt_price_amount_1:
              Number(param?.txt_pay_amount) > 0
                ? Number(param?.txt_pay_amount)
                : null,
            receipt_mode_id_1: param?.ddl_payment_mode_id,
            receipt_mode_1: paymentMode?.display_name ?? "",
            txt_transaction_number_1: creditData?.txt_transaction_number ?? "",
            txt_card_number_1: creditData?.txt_card_number,
            txt_bank_name_1: creditData?.txt_bank_name ?? "",
            dt_expiry_date_1: creditData?.dt_expiry_date ?? "",
            ddl_deposite_to_id_1: narationData?.ddl_deposite_to_id ?? 0,
          };
        } else if (selectedModeCode === "Cheque") {
          payment1jsons = {
            txt_price_amount_1:
              Number(param?.txt_pay_amount) > 0
                ? Number(param?.txt_pay_amount)
                : null,
            receipt_mode_id_1: param?.ddl_payment_mode_id,
            receipt_mode_1: paymentMode?.display_name ?? "",
            txt_branch_name_1: chequeData?.txt_branch_name ?? "",
            txt_cheque_number_1: chequeData?.txt_cheque_number ?? "",
            txt_bank_name_1: chequeData?.txt_bank_name ?? "",
            dt_cheque_date_1: chequeData?.dt_cheque_date
              ? new Date(chequeData?.dt_cheque_date)
              : "",
            ddl_deposite_to_id_1: narationData?.ddl_deposite_to_id ?? 0,
          };
        } else if (
          selectedModeCode === "UPI" ||
          selectedModeCode === "Net Banking"
        ) {
          payment1jsons = {
            txt_price_amount_1:
              Number(param?.txt_pay_amount) > 0
                ? Number(param?.txt_pay_amount)
                : null,
            receipt_mode_id_1: param?.ddl_payment_mode_id,
            receipt_mode_1: paymentMode?.display_name ?? "",
            txt_transaction_number_1: upiData?.txt_transaction_number ?? "",

            txt_upi_id_1: upiData?.txt_upi_id ?? "",

            ddl_deposite_to_id_1: narationData?.ddl_deposite_to_id ?? 0,
          };
        } else {
          payment1jsons = {
            txt_price_amount_1:
              Number(param?.txt_pay_amount) > 0
                ? Number(param?.txt_pay_amount)
                : null,
            receipt_mode_id_1: param?.ddl_payment_mode_id,
            receipt_mode_1: paymentMode?.display_name ?? "",
            txt_demand_draft_number_1:
              demandDraftData?.txt_demand_draft_number ?? "",
            swt_narration_1: demandDraftData?.swt_narration ?? "",
            txt_bank_name_1: demandDraftData?.txt_bank_name ?? "",
            txt_branch_name_1: demandDraftData?.txt_branch_name ?? "",

            ddl_deposite_to_id_1: narationData?.ddl_deposite_to_id ?? 0,
          };
        }
        if (
          selectedModeCode2 === "Credit Card" ||
          selectedModeCode2 === "Debit Card"
        ) {
          payment2jsons = {
            txt_price_amount_2:
              Number(param?.txt_pay_amount_2) > 0
                ? Number(param?.txt_pay_amount_2)
                : null,
            receipt_mode_id_2: param?.ddl_payment_mode_id_2,
            receipt_mode_2: paymentMode2?.display_name ?? "",
            txt_transaction_number_2: creditData2?.txt_transaction_number ?? "",
            txt_card_number_2: creditData2?.txt_card_number,
            txt_bank_name_2: creditData2?.txt_bank_name ?? "",
            dt_expiry_date_2: creditData2?.dt_expiry_date ?? "",
            ddl_deposite_to_id_2: narationData2?.ddl_deposite_to_id ?? 0,
          };
        } else if (selectedModeCode2 === "Cheque") {
          payment2jsons = {
            txt_price_amount_2:
              Number(param?.txt_pay_amount_2) > 0
                ? Number(param?.txt_pay_amount_2)
                : null,
            receipt_mode_id_2: param?.ddl_payment_mode_id_2,
            receipt_mode_2: paymentMode2?.display_name ?? "",
            txt_branch_name_2: chequeData2?.txt_branch_name ?? "",
            txt_cheque_number_2: chequeData2?.txt_cheque_number ?? "",
            txt_bank_name_2: chequeData2?.txt_bank_name ?? "",
            dt_cheque_date_2: chequeData2?.dt_cheque_date
              ? new Date(chequeData2?.dt_cheque_date)
              : "",
            ddl_deposite_to_id_2: narationData2?.ddl_deposite_to_id ?? 0,
          };
        } else if (
          selectedModeCode2 === "UPI" ||
          selectedModeCode2 === "Net Banking"
        ) {
          payment2jsons = {
            receipt_mode_id_2:
              Number(param?.txt_pay_amount_2) > 0
                ? Number(param?.txt_pay_amount_2)
                : null,
            receipt_mode_2: paymentMode2?.display_name ?? "",
            txt_transaction_number_2: upiData2?.txt_transaction_number ?? "",
            txt_price_amount_2: param?.txt_pay_amount_2 ?? null,
            txt_upi_id_2: upiData2?.txt_upi_id ?? "",

            ddl_deposite_to_id_2: narationData2?.ddl_deposite_to_id ?? 0,
          };
        } else {
          payment2jsons = {
            txt_price_amount_2:
              Number(param?.txt_pay_amount_2) > 0
                ? Number(param?.txt_pay_amount_2)
                : null,
            receipt_mode_id_2: param?.ddl_payment_mode_id_2,
            receipt_mode_2: paymentMode2?.display_name ?? "",
            txt_demand_draft_number_2:
              demandDraftData2?.txt_demand_draft_number ?? "",
            swt_narration_2: demandDraftData2?.swt_narration ?? "",
            txt_bank_name_2: demandDraftData2?.txt_bank_name ?? "",
            txt_branch_name_2: demandDraftData2?.txt_branch_name ?? "",

            ddl_deposite_to_id_1: narationData2?.ddl_deposite_to_id ?? 0,
          };
        }
      })();
      return { params, payment2jsons, payment1jsons };
    },
    crearAll: async () => {
      reset({ ...defaultValue });
    },
  }));

  return (
    <FormProvider {...formMethods}>
      <LayoutSet1
        title={"Bill Detail"}
        toolbar={
          <Grid container spacing={1} width={"100%"}>
            <Grid xs={12} sx={CSSInputStartDecorator}>
              <Stack direction={"row"} spacing={0.5}>
                <InputLabel
                  label={"Recieved Amount"}
                  labelSx={{
                    minWidth: "92px",
                  }}
                ></InputLabel>

                <InputRF
                  name="txt_payment_received_amount"
                  title={"Payment Recieved"}
                  disabled={props?.isEdit}
                  thousand_separator
                  placeholder={"Recieved Amount"}
                  endDecorator={
                    selectedModeCode != "" && (
                      <Button
                        sx={{
                          padding: "0px",
                          minHeight: "unset",
                          height: "18px",
                        }}
                        size="sm"
                        onClick={() => {
                          onHandlePayModeClick();
                        }}
                        startDecorator={<AddIcon fontSize="small" />}
                        title={"Pay Mode"}
                      >
                        {/* {columns?.btn_change_payment_mode?.column_display_name_1} */}
                      </Button>
                    )
                  }
                  startDecorator={
                    <SelectRF
                      name="ddl_payment_mode_id"
                      disabled={props?.isEdit}
                      onChange={() => onHandlePayModeClick()}
                      renderValue={(option: any) => {
                        const code = option?.value;
                        const found = paymentModeData?.find(
                          (x: any) => x?.receipt_mode_id === code,
                        );
                        if (!found) return <span>{code ?? ""}</span>;
                        return (
                          <Box
                            sx={{
                              display: "flex",
                              alignItems: "center",
                              gap: 1,
                            }}
                          >
                            {found.icon}
                            {found.display_name}
                          </Box>
                        );
                      }}
                    >
                      {paymentModeData?.map(
                        (option: IPaymentMode, index: number) => (
                          <Option
                            key={option?.receipt_mode_id}
                            value={option?.receipt_mode_id}
                          >
                            <ListItemDecorator>
                              {option?.icon}
                            </ListItemDecorator>
                            {option?.display_name}
                          </Option>
                        ),
                      )}
                    </SelectRF>
                  }
                  readOnly={
                    !(
                      !selectedReceipt ||
                      Number(selectedReceipt?.length ?? 0) < 2
                    )
                  }
                />
              </Stack>
            </Grid>
          </Grid>
        }
      >
        <Grid
          container
          sx={{
            ".MuiFormControl-root": {
              display: "grid",
            },
          }}
        >
          <Grid
            container
            xs={12}
            md={12}
            lg={12}
            spacing={{ xs: 0.5, md: 0.5 }}
          >
            <Grid xs={12} sm={4} sx={gridSx}>
              <CustomTypography
                label={"Total Amount"}
                tooltip={"Total Amount"}
                value={amountSummary?.total_amount?.toFixed(2) ?? 0.0}
              ></CustomTypography>
            </Grid>

            <Grid xs={12} sm={4} sx={gridSx}>
              <CustomTypography
                label={"Total Discount"}
                tooltip={"Total Discount"}
                value={amountSummary?.total_discount?.toFixed(2) ?? 0.0}
              ></CustomTypography>
            </Grid>
            <Grid xs={12} sm={4} sx={gridSx}>
              <CustomTypography
                label={"Round Off"}
                sxLabel={{
                  minWidth: "unset",
                }}
                tooltip={"Round Off"}
                value={amountSummary?.round_off?.toFixed(2) ?? 0.0}
              ></CustomTypography>
            </Grid>
            <Grid xs={12} sm={4} sx={gridSx}>
              <CustomTypography
                label={"Payable Amount"}
                tooltip={"Payable Amount"}
                value={amountSummary?.payable_amount?.toFixed(2) ?? 0.0}
              ></CustomTypography>
            </Grid>
            <Grid xs={12} sm={4} sx={gridSx}>
              <CustomTypography
                label={"After Disc."}
                tooltip={"After Discount"}
                value={amountSummary?.after_discount?.toFixed(2) ?? 0.0}
                sxLabel={{ minWidth: "75px" }}
              ></CustomTypography>
            </Grid>
            <Grid xs={12} sm={4} sx={gridSx}>
              <CustomTypography
                label={"Return Amount"}
                tooltip={"Return Amount"}
                value={amountSummary?.return_amount?.toFixed(2) ?? 0.0}
              ></CustomTypography>
            </Grid>
            <Grid xs={12} sm={4} sx={gridSx}>
              <CustomTypography
                label={"Paid Amount"}
                tooltip={"Paid Amount"}
                value={amountSummary?.paid_amount?.toFixed(2) ?? 0.0}
              ></CustomTypography>
            </Grid>

            <Grid xs={12} sm={4} sx={gridSx}>
              <CustomTypography
                label={"Billing Amount"}
                tooltip={"Billing Amount"}
                value={amountSummary?.billing_amount?.toFixed(2) ?? 0.0}
                sxLabel={{ minWidth: "56px" }}
              ></CustomTypography>
            </Grid>

            <Grid xs={12} sm={4} sx={gridSx}>
              <CustomTypography
                label={"Dues Amount"}
                tooltip={"Dues Amount"}
                value={amountSummary?.dues_amount?.toFixed(2) ?? 0.0}
                sxLabel={{ minWidth: "56px" }}
              ></CustomTypography>
            </Grid>
          </Grid>
        </Grid>
      </LayoutSet1>
      <Modal onClose={handleClose} open={segProperties.isModelShow}>
        <ModalOverflow>
          <ModalDialog size="sm" sx={{ ...mobileModelCSS, padding: 0 }}>
            <DialogContent
              sx={{
                overflow: "auto",
                flex: 1,
              }}
            >
              <Box sx={{ width: { md: "60vw", padding: 0, margin: 0 } }}>
                <LayoutSet1
                  title={"Payment Details"}
                  sx={{
                    borderRadius: "16px",
                    margin: 0,
                    boxShadow: "none",
                    borderColor: "divider",
                  }}
                  toolbar={
                    <Stack direction={"row"} sx={{ display: "flex" }}>
                      <IconButton onClick={() => handleClose()}>
                        <CloseIcon fontSize="small" />
                      </IconButton>
                    </Stack>
                  }
                >
                  <Grid container sx={containerSpacing2CSS}>
                    <Grid xs={12}>
                      <Box sx={{ display: "flex", justifyContent: "center" }}>
                        <Tooltip
                          arrow
                          title="Total Payable Amount"
                          sx={{ marginRight: "15px" }}
                        >
                          <FormLabelAT
                            sx={{ fontWeight: "bold", fontSize: "13px" }}
                          >
                            ₹ 0
                          </FormLabelAT>
                        </Tooltip>
                        <Divider></Divider>
                      </Box>
                    </Grid>
                    <Grid xs={6}>
                      <LayoutSet1 title={"Payment Mode 1"}>
                        <Grid container sx={containerSpacing2CSS}>
                          <Grid xs={6}>
                            <SelectRF name="ddl_payment_mode_id" label="Mode">
                              {" "}
                              {paymentModeData?.map(
                                (option: IPaymentMode, index: number) => (
                                  <Option
                                    key={option?.receipt_mode_id}
                                    value={option?.receipt_mode_id}
                                  >
                                    <ListItemDecorator>
                                      {option?.icon}
                                    </ListItemDecorator>
                                    {option?.display_name}
                                  </Option>
                                ),
                              )}
                            </SelectRF>
                          </Grid>
                          <Grid xs={6}>
                            <InputRF
                              label={"Amount"}
                              name={"txt_pay_amount"}
                            ></InputRF>
                          </Grid>
                        </Grid>
                        {selectedModeCode === "Credit Card" ||
                        selectedModeCode === "Debit Card" ? (
                          <Bms_payment_mode_credit_debit_card_segement
                            ref={debitCreditCardRef}
                            creditData={creditData}
                            // showSaveButton={false}
                            tab_payment_details={
                              segmentColValues?.tab_payment_details
                            }
                          ></Bms_payment_mode_credit_debit_card_segement>
                        ) : selectedModeCode === "Cheque" ? (
                          <Bms_payment_mode_cheque_segement
                            ref={chequeRef}
                            chequeData={chequeData}
                            tab_payment_details={
                              segmentColValues?.tab_payment_details
                            }
                          ></Bms_payment_mode_cheque_segement>
                        ) : selectedModeCode === "UPI" ||
                          selectedModeCode === "Net Banking" ? (
                          <Bms_payment_mode_upi_or_segement
                            ref={upiQrRef}
                            selectedModeCode={selectedModeCode}
                            upiData={upiData}
                            tab_payment_details={
                              segmentColValues?.tab_payment_details
                            }
                          ></Bms_payment_mode_upi_or_segement>
                        ) : selectedModeCode === "Demand Draft" ? (
                          <Bms_payment_mode_demand_draft
                            ref={demandDraftRef}
                            demandDraftData={demandDraftData}
                            tab_payment_details={
                              segmentColValues?.tab_payment_details
                            }
                          ></Bms_payment_mode_demand_draft>
                        ) : (
                          <React.Fragment></React.Fragment>
                        )}
                        {selectedModeCode != "" && (
                          <Bms_payment_mode_narration_segment
                            isReconcile={false}
                            handleOnSave={handleOnPayModeSaveClick}
                            selectedModeCode={selectedModeCode}
                            ref={narrationRef}
                            receiveDetail={0}
                            tab_payment_details={
                              segmentColValues?.tab_payment_details
                            }
                            toggle={""}
                            narationData={narationData}
                          ></Bms_payment_mode_narration_segment>
                        )}
                      </LayoutSet1>
                    </Grid>
                    <Grid xs={6}>
                      <LayoutSet1 title={"Payment Mode 2"}>
                        <Grid container sx={containerSpacing2CSS}>
                          <Grid xs={6}>
                            <SelectRF name="ddl_payment_mode_id_2" label="Mode">
                              {" "}
                              {paymentModeData?.map(
                                (option: IPaymentMode, index: number) => (
                                  <Option
                                    key={option?.receipt_mode_id}
                                    value={option?.receipt_mode_id}
                                  >
                                    <ListItemDecorator>
                                      {option?.icon}
                                    </ListItemDecorator>
                                    {option?.display_name}
                                  </Option>
                                ),
                              )}
                            </SelectRF>
                          </Grid>
                          <Grid xs={6}>
                            <InputRF
                              label={"Amount"}
                              name={"txt_pay_amount_2"}
                            ></InputRF>
                          </Grid>
                        </Grid>
                        {selectedModeCode2 === "Credit Card" ||
                        selectedModeCode2 === "Debit Card" ? (
                          <Bms_payment_mode_credit_debit_card_segement
                            ref={debitCreditCardRef2}
                            creditData={creditData}
                            // showSaveButton={false}
                            tab_payment_details={
                              segmentColValues?.tab_payment_details
                            }
                          ></Bms_payment_mode_credit_debit_card_segement>
                        ) : selectedModeCode2 === "Cheque" ? (
                          <Bms_payment_mode_cheque_segement
                            ref={chequeRef2}
                            chequeData={chequeData}
                            tab_payment_details={
                              segmentColValues?.tab_payment_details
                            }
                          ></Bms_payment_mode_cheque_segement>
                        ) : selectedModeCode2 === "UPI" ||
                          selectedModeCode2 === "Net Banking" ? (
                          <Bms_payment_mode_upi_or_segement
                            ref={upiQrRef2}
                            upiData={upiData}
                            selectedModeCode={selectedModeCode2}
                            tab_payment_details={
                              segmentColValues?.tab_payment_details
                            }
                          ></Bms_payment_mode_upi_or_segement>
                        ) : selectedModeCode2 === "Demand Draft" ? (
                          <Bms_payment_mode_demand_draft
                            ref={demandDraftRef2}
                            demandDraftData={demandDraftData}
                            tab_payment_details={
                              segmentColValues?.tab_payment_details
                            }
                          ></Bms_payment_mode_demand_draft>
                        ) : (
                          <React.Fragment></React.Fragment>
                        )}
                        {selectedModeCode2 != "" && (
                          <Bms_payment_mode_narration_segment
                            isReconcile={false}
                            handleOnSave={handleOnPayModeSaveClick}
                            selectedModeCode={selectedModeCode2}
                            ref={narrationRef2}
                            receiveDetail={0}
                            tab_payment_details={
                              segmentColValues?.tab_payment_details
                            }
                            toggle={""}
                            narationData={narationData}
                          ></Bms_payment_mode_narration_segment>
                        )}
                      </LayoutSet1>
                    </Grid>
                  </Grid>
                </LayoutSet1>
              </Box>
              <DialogActions
                sx={{
                  px: 2.5,
                  py: 1.25,
                  flexShrink: 0,
                  gap: 1,
                  display: "flex",
                  justifyContent: "center",
                }}
              >
                <Button
                  size="sm"
                  color="primary"
                  onClick={() => {
                    (handleOnPayModeSaveClick(), handleOnPayModeSaveClick2());
                  }}
                  // loading={isSaving}
                  startDecorator={<PaymentsIcon sx={{ fontSize: 16 }} />}
                >
                  {"Submit"}
                </Button>

                <Button
                  variant="outlined"
                  color="neutral"
                  size="sm"
                  onClick={() => handleClose()}
                  // disabled={isSaving}
                >
                  {"Cancel"}
                </Button>
              </DialogActions>
            </DialogContent>
          </ModalDialog>
        </ModalOverflow>
      </Modal>
    </FormProvider>
  );
};
export default React.memo(Emr_opd_advance_booking_payment_details_seg);
Emr_opd_advance_booking_payment_details_seg.displayName =
  "Emr_opd_advance_booking_payment_details_seg";
