/*
 * @Author: Pradum Kumar
 * @Date: 2024-04-30 15:35:15
 * @Last Modified by: Sandeep Kumar
 * @Last Modified time: 2024-05-23 13:58:34
 */

import {
  Avatar,
  Box,
  Button,
  DialogActions,
  DialogContent,
  Divider,
  Grid,
  IconButton,
  Modal,
  ModalDialog,
  ModalOverflow,
  Option,
  SelectOption,
  Stack,
  Switch,
  Tooltip,
} from "@mui/joy";
import * as React from "react";

import PaymentsIcon from "@mui/icons-material/Payments";
import { FormProvider, useForm } from "react-hook-form";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import SwitchRF from "@acutech_lib/SwitchRF";
import InputRF from "@acutech_lib/InputRF";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import LayoutSet2 from "../../../../_Layouts/LayoutSet2";
import SelectRF from "@acutech_lib/SelectRF";
import { samplePaymentMode } from "../fds_patient_address_list/SampleData";
import {
  IJSONPatient,
  IPatientItemPriceDetails,
  IPaymentMode,
  IProfileValueData,
} from "./IRegistrationForm";
import PaymentIcon from "@mui/icons-material/Payment";
import CloseIcon from "@mui/icons-material/Close";
import Bms_payment_mode_credit_debit_card_segement from "@acutech_modules/BMS/bms_payment_mode/bms_payment_mode_credit_debit_card_segement";
import {
  button2CSS,
  containerSpacing2CSS,
  inputEndDecorator2CSS,
  mobileModelCSS,
  removeInputSpinner,
} from "@acutech_appearance/customStyle";
import Bms_payment_mode_cheque_segement from "@acutech_modules/BMS/bms_payment_mode/bms_payment_mode_cheque_segement";
import Bms_payment_mode_upi_or_segement from "@acutech_modules/BMS/bms_payment_mode/bms_payment_mode_upi_or_segement";
import Bms_payment_mode_demand_draft from "@acutech_modules/BMS/bms_payment_mode/bms_payment_mode_demand_draft";
import ListItemDecorator from "@mui/joy/ListItemDecorator";
import ListDivider from "@mui/joy/ListDivider";
import { IRegistrationFormTabDetails } from "./IRegistrationFormRules";
import * as allVs from "@acutech_utils/validationSchema";
import { GetCommonValueEP } from "@acutech_WEP_GLOBAL/BMS/bms_commonsWEB/bms_commons";
import CreditCardIcon from "@mui/icons-material/CreditCard";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";

import QrCodeIcon from "@mui/icons-material/QrCode";
import AccountBalanceIcon from "@mui/icons-material/AccountBalance";

import CurrencyRupeeIcon from "@mui/icons-material/CurrencyRupee";
import { iconSize_15px } from "@acutech_appearance/iconSize";
import {
  IChequeDefaultValue,
  ICreditDebitDefaultValue,
  IDemandDraftDefaultValue,
  IUpiDefaultValue,
} from "@acutech_modules/BMS/bms_payment_mode/ibms_payment_mode";
import { numberToMoney } from "@acutech_utils/appConstants";
import { useQuery } from "@tanstack/react-query";
import { GetUserFormRuleEP } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/SYM_FormsRulesWEB";
import { IMoneyReceiptFormTabs } from "@acutech_modules/BMS/bms_money_receipts/Ibms_money_receipts_segment";
import { GetAllBanksEP } from "@acutech_WEP_GLOBAL/SYM/sym_banksWEB/sym_banksWEB";
import Bms_payment_mode_narration_segment, {
  INarrationDefaultValue,
} from "@acutech_modules/BMS/bms_payment_mode/bms_payment_mode_narration_segment";
import AddIcon from "@mui/icons-material/Add";
type IFieldType =
  | "REGISTRATION_CHARGE"
  | "MO_CHARGE"
  | "DIET_CHARGE"
  | "PAYMENT_MODE";

const CustomDivider = React.memo(() => (
  <Divider
    sx={{ marginLeft: "5px", marginRight: "5px" }}
    orientation="vertical"
  />
));

interface IDefaultValue {
  txt_registration_charge: string;
  txt_mo_charge: string;
  txt_diet_charge: string;
  txt_total_payable: string;
  is_registration_charge: boolean;
  is_mo_charge: boolean;
  is_diet_charge: boolean;
  ddl_payment_mode_id: number;
  ddl_deposite_to_id: number | null;
  ddl_payment_mode_id_2: number;
  txt_pay_amount: string;
  txt_pay_amount_2: string;
}

const defaultValue: IDefaultValue = {
  txt_registration_charge: "",
  txt_mo_charge: "",
  txt_diet_charge: "",
  txt_total_payable: "",
  is_registration_charge: false,
  is_mo_charge: false,
  is_diet_charge: false,
  ddl_payment_mode_id: 1,
  ddl_payment_mode_id_2: 0,
  ddl_deposite_to_id: null,
  txt_pay_amount: "",
  txt_pay_amount_2: "",
};

function renderPaymentModeValue(option: SelectOption<string> | null) {
  if (!option) {
    return null;
  }

  return (
    <React.Fragment>
      <ListItemDecorator
        sx={{
          height: "13px",
          width: "13px",
        }}
      >
        {
          samplePaymentMode.find(
            (mode: IPaymentMode) => `${mode.receipt_mode_id}` == option.value,
          )?.icon
        }
      </ListItemDecorator>
      {option.label}
    </React.Fragment>
  );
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
  tab_registration_charge: IRegistrationFormTabDetails | undefined;
  PriceDetailAgainstItemData: IPatientItemPriceDetails;
  profileValueData: IProfileValueData[];
  patientDetailsData?: IJSONPatient[];
  patient_id?: number;
}

const FDS_patient_registration_charge_form_segment = ({
  ref,
  tab_registration_charge,
  PriceDetailAgainstItemData,
  profileValueData,
  patientDetailsData,
  patient_id,
}: IProps & {
  ref?: React.RefObject<unknown>;
}) => {
  const columns = tab_registration_charge?.columns;

  const debitCreditCardRef = React.useRef<ICreditDebitRef>(null);
  const chequeRef = React.useRef<IChequeRef>(null);
  const upiQrRef = React.useRef<IUpiQrRef>(null);
  const demandDraftRef = React.useRef<IDemandDraftRef>(null);
  const debitCreditCardRef2 = React.useRef<ICreditDebitRef>(null);

  const chequeRef2 = React.useRef<IChequeRef>(null);
  const upiQrRef2 = React.useRef<IUpiQrRef>(null);
  const demandDraftRef2 = React.useRef<IDemandDraftRef>(null);

  const [segmentProperties, setSegmentProperty] = React.useState({
    isModelShow: false,
  });

  const formMethods = useForm<IDefaultValue>({
    mode: "onBlur",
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
    formState: { isValid: fromIsValid },
  } = formMethods;

  const registrationChargeWatch = watch("txt_registration_charge");
  console.log("jjj--", profileValueData);

  React.useEffect(() => {
    const Vvalues = profileValueData?.find(
      (x) => x.profile_code === "REG_REGISTRATION_CHARGE",
    );
    if (Vvalues && Vvalues?.profile_defind_value === "Yes") {
      setValue("is_registration_charge", true);
    } else if (Vvalues && Vvalues?.profile_defind_value === "No") {
      setValue("is_registration_charge", false);
    }
  }, [profileValueData]);
  const isRegWatch = watch("is_registration_charge");
  React.useEffect(() => {
    if (PriceDetailAgainstItemData && isRegWatch) {
      setValue(
        "txt_registration_charge",
        PriceDetailAgainstItemData?.price_amount?.toString(),
      );
    }
  }, [PriceDetailAgainstItemData, isRegWatch]);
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
  React.useEffect(() => {
    if (patientDetailsData && patient_id && patient_id > 0) {
      reset({
        is_registration_charge: patientDetailsData[0]?.is_registration_charge,
        txt_registration_charge: patientDetailsData[0]?.charges
          ? patientDetailsData[0]?.charges[0]?.price_amount.toString()
          : "",
      });
    }
  }, [patientDetailsData]);
  const moChargeWatch = watch("txt_mo_charge");
  const dietChargeWatch = watch("txt_diet_charge");

  const isRegChargeWatch = watch("is_registration_charge");
  const isMoChargeWatch = watch("is_mo_charge");
  const isDietChargeWatch = watch("is_diet_charge");

  const paymentModeIdWatch = watch("ddl_payment_mode_id");

  const paymentMode = paymentModeData?.find(
    (x: IPaymentMode) => x.receipt_mode_id === paymentModeIdWatch,
  );
  const selectedModeCode = paymentMode?.receipt_mode_code;

  const paymentModeIdWatch2 = watch("ddl_payment_mode_id_2");

  const paymentMode2 = paymentModeData?.find(
    (x: IPaymentMode) => x.receipt_mode_id === paymentModeIdWatch2,
  );
  const selectedModeCode2 = paymentMode2?.receipt_mode_code;
  const onHandlePayModeClick = () => {
    setSegmentProperty({ ...segmentProperties, isModelShow: true });
  };

  const handleClose = React.useCallback(() => {
    setSegmentProperty({ ...segmentProperties, isModelShow: false });
  }, []);
  const narrationRef = React.useRef<INarrationRef>(null);
  const totalPayableAmount = React.useMemo(() => {
    const regCharge = Number(
      isRegChargeWatch &&
        registrationChargeWatch &&
        Number(registrationChargeWatch) >= 0
        ? registrationChargeWatch
        : 0,
    );
    const moCharge = Number(
      isMoChargeWatch && moChargeWatch && Number(moChargeWatch) >= 0
        ? moChargeWatch
        : 0,
    );
    const dietCharge = Number(
      isDietChargeWatch && dietChargeWatch && Number(dietChargeWatch) >= 0
        ? dietChargeWatch
        : 0,
    );

    const totalPayable: number = regCharge + moCharge + dietCharge;

    return numberToMoney(totalPayable);
  }, [
    registrationChargeWatch,
    moChargeWatch,
    dietChargeWatch,
    isDietChargeWatch,
    isMoChargeWatch,
    isRegChargeWatch,
  ]);

  React.useEffect(() => {
    if (isRegWatch === false) {
      reset({ ...defaultValue });
    }
  }, [isRegWatch]);
  console.log("selectedModeCode---1", selectedModeCode, segmentProperties);
  React.useEffect(() => {
    debugger;
    if (selectedModeCode && selectedModeCode.toUpperCase() !== "CASH") {
      onHandlePayModeClick();
    }
  }, [paymentModeIdWatch]);

  const fieldValidations = React.useCallback(
    (flag: IFieldType) => {
      const defaultReturn = undefined;

      switch (flag) {
        case "REGISTRATION_CHARGE": {
          return columns?.txt_registration_charge?.column_visibility &&
            columns?.txt_registration_charge?.column_validation_schema_name
            ? {
              ...allVs[
                columns?.txt_registration_charge
                  ?.column_validation_schema_name as "vsCheckLength"
              ](
                columns?.txt_registration_charge?.column_display_name_1,
                columns?.txt_registration_charge?.column_not_null,
              ),
            }
            : defaultReturn;
        }
        case "MO_CHARGE": {
          return columns?.txt_mo_charge?.column_visibility &&
            columns?.txt_mo_charge?.column_validation_schema_name
            ? {
              ...allVs[
                columns?.txt_mo_charge
                  ?.column_validation_schema_name as "vsCheckLength"
              ](
                columns?.txt_mo_charge?.column_display_name_1,
                columns?.txt_mo_charge?.column_not_null,
              ),
            }
            : defaultReturn;
        }
        case "DIET_CHARGE": {
          return columns?.txt_diet_charge?.column_visibility &&
            columns?.txt_diet_charge?.column_validation_schema_name
            ? {
              ...allVs[
                columns?.txt_diet_charge
                  ?.column_validation_schema_name as "vsCheckLength"
              ](
                columns?.txt_diet_charge?.column_display_name_1,
                columns?.txt_diet_charge?.column_not_null,
              ),
            }
            : defaultReturn;
        }
        case "PAYMENT_MODE": {
          return columns?.ddl_payment_mode?.column_visibility &&
            columns?.ddl_payment_mode?.column_validation_schema_name
            ? {
              ...allVs[
                columns?.ddl_payment_mode
                  ?.column_validation_schema_name as "vsCheckLength"
              ](
                columns?.ddl_payment_mode?.column_display_name_1,
                columns?.ddl_payment_mode?.column_not_null,
              ),
            }
            : defaultReturn;
        }

        default: {
          defaultReturn;
        }
      }
    },
    [columns],
  );
  const { data: GetAllBanks } = useQuery({
    queryKey: ["Allbank"],
    queryFn: async () => {
      return await GetAllBanksEP(
        0,
        true,
        5,
        1,
        JSON.stringify({ used_for: "BILL", account_type: "cashless" }),
      );
    },
  });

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

  const narrationRef2 = React.useRef<INarrationRef>(null);

  const handleOnPayModeSaveClick = async () => {
    if (
      selectedModeCode === "Credit Card" ||
      selectedModeCode === "Debit Card"
    ) {
      // DEBIT CARD / CREDIT CARD
      const paymentModeData1 =
        (await debitCreditCardRef.current?.getData()) as ICreditDebitDefaultValue;
      setCreditData(paymentModeData1);
    } else if (selectedModeCode === "Cheque") {
      // CHEQUE
      const paymentModeData2 =
        (await chequeRef.current?.getData()) as IChequeDefaultValue;
      setChequeData(paymentModeData2);
    } else if (
      selectedModeCode === "Net Banking" ||
      selectedModeCode === "UPI"
    ) {
      // UPI / QR
      const paymentModeData3 =
        (await upiQrRef.current?.getData()) as IUpiDefaultValue;
      setUpiData(paymentModeData3);
    } else {
      // DEMAND DRAFT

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

  console.log(
    "paymentModeData-",
    selectedModeCode,
    paymentModeDetailsData,
    narationData,
  );
  React.useImperativeHandle(
    ref,
    () => ({
      getData: async () => {
        const vValues = watch();
        let payment2jsons;
        let payment1jsons;
        let params;
        await handleSubmit((param: IDefaultValue) => {
          if (
            selectedModeCode === "Credit Card" ||
            selectedModeCode === "Debit Card"
          ) {
            params = {
              is_registration_charge: vValues?.is_registration_charge,
              item_id: PriceDetailAgainstItemData?.item_id ?? 0,
              item_code: PriceDetailAgainstItemData?.item_code ?? "",
              item_name: PriceDetailAgainstItemData?.item_name ?? "",
              price_amount: vValues?.txt_registration_charge ?? "0",
              is_applicable: true,
              price_list_id: PriceDetailAgainstItemData?.price_list_id ?? 0,
              is_overwrite_allowed: true,
              sequence_number: 0,
              status: true,
              receipt_mode_id: vValues?.ddl_payment_mode_id,
              receipt_mode: paymentMode?.display_name ?? "",
              txt_transaction_number: creditData?.txt_transaction_number ?? "",
              txt_card_number: creditData?.txt_card_number,
              txt_bank_name: creditData?.txt_bank_name ?? "",
              dt_expiry_date: creditData?.dt_expiry_date ?? "",
              ddl_deposite_to_id: narationData?.ddl_deposite_to_id ?? 0,
            };
          } else if (selectedModeCode === "Cheque") {
            params = {
              is_registration_charge: vValues?.is_registration_charge,
              item_id: PriceDetailAgainstItemData?.item_id ?? 0,
              item_code: PriceDetailAgainstItemData?.item_code ?? "",
              item_name: PriceDetailAgainstItemData?.item_name ?? "",
              price_amount: vValues?.txt_registration_charge ?? "0",
              is_applicable: true,
              price_list_id: PriceDetailAgainstItemData?.price_list_id ?? 0,
              is_overwrite_allowed: true,
              sequence_number: 0,
              status: true,
              receipt_mode_id: vValues?.ddl_payment_mode_id,
              receipt_mode: paymentMode?.display_name ?? "",
              txt_branch_name: chequeData?.txt_branch_name ?? "",
              txt_cheque_number: chequeData?.txt_cheque_number ?? "",
              txt_bank_name: chequeData?.txt_bank_name ?? "",
              dt_cheque_date: chequeData?.dt_cheque_date
                ? new Date(chequeData?.dt_cheque_date)
                : "",
              ddl_deposite_to_id: narationData?.ddl_deposite_to_id ?? 0,
            };
          } else if (
            selectedModeCode === "Net Banking" ||
            selectedModeCode === "UPI"
          ) {
            params = {
              is_registration_charge: vValues?.is_registration_charge,
              item_id: PriceDetailAgainstItemData?.item_id ?? 0,
              item_code: PriceDetailAgainstItemData?.item_code ?? "",
              item_name: PriceDetailAgainstItemData?.item_name ?? "",
              price_amount: vValues?.txt_registration_charge ?? "0",
              is_applicable: true,
              price_list_id: PriceDetailAgainstItemData?.price_list_id ?? 0,
              is_overwrite_allowed: true,
              sequence_number: 0,
              status: true,
              receipt_mode_id: vValues?.ddl_payment_mode_id,
              receipt_mode: paymentMode?.display_name ?? "",
              txt_transaction_number: upiData?.txt_transaction_number ?? "",

              txt_upi_id: upiData?.txt_upi_id ?? "",

              ddl_deposite_to_id: narationData?.ddl_deposite_to_id ?? 0,
            };
          } else {
            params = {
              is_registration_charge: vValues?.is_registration_charge,
              item_id: PriceDetailAgainstItemData?.item_id ?? 0,
              item_code: PriceDetailAgainstItemData?.item_code ?? "",
              item_name: PriceDetailAgainstItemData?.item_name ?? "",
              price_amount: vValues?.txt_registration_charge ?? "0",
              is_applicable: true,
              price_list_id: PriceDetailAgainstItemData?.price_list_id ?? 0,
              is_overwrite_allowed: true,
              sequence_number: 0,
              status: true,
              receipt_mode_id: vValues?.ddl_payment_mode_id,
              receipt_mode: paymentMode?.display_name ?? "",
              txt_demand_draft_number:
                demandDraftData?.txt_demand_draft_number ?? "",
              swt_narration: demandDraftData?.swt_narration ?? "",
              txt_bank_name: demandDraftData?.txt_bank_name ?? "",
              txt_branch_name: demandDraftData?.txt_branch_name ?? "",

              ddl_deposite_to_id: narationData?.ddl_deposite_to_id ?? 0,
            };
          }

          if (
            selectedModeCode === "Credit Card" ||
            selectedModeCode === "Debit Card"
          ) {
            payment1jsons = {
              txt_price_amount_1:
                Number(param?.txt_pay_amount) > 0
                  ? Number(param?.txt_pay_amount)
                  : (param?.txt_registration_charge ?? null),
              receipt_mode_id_1: param?.ddl_payment_mode_id,
              receipt_mode_1: paymentMode?.display_name ?? "",
              txt_transaction_number_1:
                creditData?.txt_transaction_number ?? "",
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
                  : (param?.txt_registration_charge ?? null),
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
                  : (param?.txt_registration_charge ?? null),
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
                  : (param?.txt_registration_charge ?? null),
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
              txt_transaction_number_2:
                creditData2?.txt_transaction_number ?? "",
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
      clearAll: async () => {
        if (patientDetailsData) {
          reset({
            is_registration_charge:
              patientDetailsData[0]?.is_registration_charge,
            txt_registration_charge: patientDetailsData[0]?.charges
              ? patientDetailsData[0]?.charges[0]?.price_amount.toString()
              : "",
          });
        } else {
          reset({ ...defaultValue });
        }

        await narrationRef?.current?.crearAll();
        await demandDraftRef?.current?.clearData();
        await upiQrRef?.current?.clearData();
        await chequeRef?.current?.clearData();
        await debitCreditCardRef?.current?.clearData();
      },
    }),
    [
      PriceDetailAgainstItemData,
      paymentMode,
      narationData,
      narrationRef,
      demandDraftRef,
      upiQrRef,
      chequeRef,
      debitCreditCardRef,
    ],
  );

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
  const [disabled, setDisabled] = React.useState(false);
  React.useEffect(() => {
    if (patient_id && patient_id > 0) {
      setDisabled(true);
    } else if (patient_id === 0) {
      setDisabled(false);
    }
  }, [patient_id]);
  console.log("selectedModeCode--", selectedModeCode);

  return (
    <React.Fragment>
      <FormProvider {...formMethods}>
        {/* <LayoutSet2
          title={tab_registration_charge?.tab_display_name_1}
          expanded={true}
          sx={{ paddingBottom: "7px", marginTop: "unset" }}
          toolbar={
            <React.Fragment>
              {columns?.lbl_total_payable_top?.column_visibility && (
                <Tooltip
                  arrow
                  title={columns?.lbl_total_payable_top?.column_display_name_1}
                >
                  <FormLabelAT sx={{ fontWeight: "bold", fontSize: "13px" }}>
                    ₹ {totalPayableAmount}
                  </FormLabelAT>
                </Tooltip>
              )}
            </React.Fragment>
          }
        > */}
        <Grid container spacing={1} xs={12}>
          {columns?.txt_registration_charge?.column_visibility && (
            <Grid
              xs={disabled ? 12 : 4}
              sx={{
                order: columns?.txt_registration_charge?.column_sequence_no,
                width: disabled ? "50%" : "35%",
              }}
            >
              <InputRF
                name="txt_registration_charge"
                label={columns?.txt_registration_charge?.column_display_name_1}
                title={columns?.txt_registration_charge?.column_tool_tip ?? ""}
                readOnly={!isRegChargeWatch}
                thousand_separator
                allow_leading_zeros="true"
                rules={fieldValidations("REGISTRATION_CHARGE")}
                disabled={disabled}
                startDecorator={
                  <Stack direction={"row"}>
                    <SwitchRF
                      size="sm"
                      name="is_registration_charge"
                      startDecorator={""}
                      endDecorator={""}
                    />
                    <CustomDivider></CustomDivider>
                  </Stack>
                }
              ></InputRF>
            </Grid>
          )}
          {/* {columns?.txt_mo_charge?.column_visibility && (
            <Grid
              xs={6}
              sm={4}
              md={2}
              sx={{ order: columns?.txt_mo_charge?.column_sequence_no }}
            >
              <InputRF
                name="txt_mo_charge"
                label={columns?.txt_mo_charge?.column_display_name_1}
                title={columns?.txt_mo_charge?.column_tool_tip ?? ""}
                readOnly={!isMoChargeWatch}
                thousand_separator
                allow_leading_zeros="true"
                rules={fieldValidations("MO_CHARGE")}
                startDecorator={
                  <Stack direction={"row"}>
                    <SwitchRF
                      size="sm"
                      name="is_mo_charge"
                      startDecorator={""}
                      endDecorator={""}
                    />
                    <CustomDivider></CustomDivider>
                  </Stack>
                }
              ></InputRF>
            </Grid>
          )} */}

          {/* {columns?.txt_diet_charge?.column_visibility && (
            <Grid
              xs={6}
              sm={4}
              md={2}
              sx={{ order: columns?.txt_diet_charge?.column_sequence_no }}
            >
              <InputRF
                name="txt_diet_charge"
                title={columns?.txt_diet_charge?.column_tool_tip ?? ""}
                label={columns?.txt_diet_charge?.column_display_name_1}
                readOnly={!isDietChargeWatch}
                thousand_separator
                allow_leading_zeros="true"
                rules={fieldValidations("DIET_CHARGE")}
                startDecorator={
                  <Stack direction={"row"}>
                    <SwitchRF
                      size="sm"
                      name="is_diet_charge"
                      startDecorator={""}
                      endDecorator={""}
                    />
                    <CustomDivider></CustomDivider>
                  </Stack>
                }
              ></InputRF>
            </Grid>
          )} */}

          {/* {columns?.lbl_total_payable?.column_visibility && (
            <Tooltip arrow title={columns?.lbl_total_payable?.column_tool_tip}>
              <Grid
                xs={6}
                sm={4}
                md={1.5}
                sx={{ order: columns?.lbl_total_payable?.column_sequence_no }}
              >
                <Box sx={{ marginLeft: "10px" }}>
                  <FormLabelAT>
                    {columns?.lbl_total_payable?.column_display_name_1}
                  </FormLabelAT>
                  <FormLabelAT sx={{ fontWeight: "bold", fontSize: "13px" }}>
                    ₹ {totalPayableAmount}
                  </FormLabelAT>
                </Box>
              </Grid>
            </Tooltip>
          )} */}

          {columns?.ddl_payment_mode?.column_visibility && !disabled && (
            // <Tooltip arrow title={columns?.ddl_payment_mode?.column_tool_tip}>
            <Grid xs={6} sx={{ order: 2 }}>
              {isRegWatch && (
                <SelectRF
                  name="ddl_payment_mode_id"
                  label={columns?.ddl_payment_mode?.column_display_name_1}
                  rules={fieldValidations("PAYMENT_MODE")}
                  renderValue={(option: any) => {
                    const code = option?.value;
                    const found = paymentModeData?.find(
                      (x: any) => x?.receipt_mode_id === code,
                    );
                    if (!found) return <span>{code ?? ""}</span>;
                    return (
                      <Box
                        sx={{ display: "flex", alignItems: "center", gap: 1 }}
                      >
                        {found.icon}
                        {found.display_name}
                      </Box>
                    );
                  }}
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
                >
                  {paymentModeData?.map(
                    (option: IPaymentMode, index: number) => (
                      <Option
                        key={option?.receipt_mode_id}
                        value={option?.receipt_mode_id}
                      >
                        <ListItemDecorator>{option?.icon}</ListItemDecorator>
                        {option?.display_name}
                      </Option>
                    ),
                  )}
                </SelectRF>
              )}
            </Grid>
            // </Tooltip>
          )}

          {/* {columns?.btn_change_payment_mode?.column_visibility &&
            selectedModeCode !== "CH" && (
              <Tooltip
                arrow
                title={columns?.btn_change_payment_mode?.column_tool_tip}
              >
                <Grid
                  xs={5}
                  sm={4}
                  md={2}
                  sx={{
                    order: columns?.btn_change_payment_mode?.column_sequence_no,
                  }}
                >
                 
                </Grid>
              </Tooltip>
            )} */}
        </Grid>
        {/* / </LayoutSet2> */}
        <Modal onClose={handleClose} open={segmentProperties.isModelShow}>
          <ModalOverflow>
            <ModalDialog size="sm" sx={{ ...mobileModelCSS, padding: 0 }}>
              <DialogContent
                sx={{
                  overflow: "auto",
                  flex: 1,
                }}
              >
                {" "}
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
                        <IconButton
                          onClick={() => {
                            handleClose();
                          }}
                        >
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
                              ₹ {totalPayableAmount}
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
                              upiData={upiData}
                              selectedModeCode={selectedModeCode}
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
                              <SelectRF
                                name="ddl_payment_mode_id_2"
                                label="Mode"
                              >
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
                              selectedModeCode={selectedModeCode2}
                              upiData={upiData}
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
              </DialogContent>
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
            </ModalDialog>
          </ModalOverflow>
        </Modal>{" "}
      </FormProvider>
    </React.Fragment>
  );
};

export default React.memo(FDS_patient_registration_charge_form_segment);
FDS_patient_registration_charge_form_segment.displayName =
  "FDS_patient_registration_charge_form_segment";
CustomDivider.displayName = "CustomDivider";
