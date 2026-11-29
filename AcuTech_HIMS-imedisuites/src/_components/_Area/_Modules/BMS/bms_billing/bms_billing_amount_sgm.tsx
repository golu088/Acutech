import * as React from "react";
import {
  Button,
  Divider,
  Grid,
  IconButton,
  Modal,
  ModalDialog,
  Option,
  Stack,
  Tooltip,
  Typography,
  useTheme,
} from "@mui/joy";
import { v4 as uuidv4 } from "uuid";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import InputRF from "@acutech_lib/InputRF";
import SelectRF from "@acutech_lib/SelectRF";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import { SxProps } from "@mui/joy/styles/types";
import { useRouter } from "next/navigation";
import {
  CSSInputStartDecorator,
  inputEndDecorator2CSS,
  inputStartDecorator1CSS,
  mobileModelCSS,
} from "@acutech_appearance/customStyle";
import AddIcon from "@mui/icons-material/Add";
import {
  customLayoutSet3Sx,
  IBillingItemRef,
  titleContainerSx,
} from "./bms_billing_section";
import Bms_billing_overall_discount from "./bms_billing_discount/bms_billing_overall_discount";
import Menu from "@mui/joy/Menu";
import MenuItem from "@mui/joy/MenuItem";
import ButtonGroup from "@mui/joy/ButtonGroup";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import Bms_billing_department_wise_discount from "./bms_billing_discount/bms_billing_department_wise_discount";
import { IPatientResult } from "@acutech_lib/PatientSearchRF";
import * as allVs from "@acutech_utils/validationSchema";
import { IBmsBillDetailsItemsTabDetails } from "./IBmsBillingColumnFormRules";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import { GetReceiptModesEP } from "@acutech_WEP_GLOBAL/BMS/bms_receipt_modesWEB/bms_receipt_modesWEB";
import { useQuery } from "@tanstack/react-query";
import { IGetReceiptModesEP } from "@acutech_WEP_GLOBAL/BMS/bms_receipt_modesWEB/Ibms_receipt_modesWEB";
import { GetAllBanksEP } from "@acutech_WEP_GLOBAL/SYM/sym_banksWEB/sym_banksWEB";
import {
  IBank,
  IBankAccount,
} from "@acutech_WEP_GLOBAL/SYM/sym_banksWEB/Isym_banksWEB";
import {
  IAmountDetailsDefValue,
  IAmountFocus,
  IBillAmountRes,
  IBillDtails,
  IBillingReceiptDetails,
  IBillingTotals,
  IBillType,
  IItemDiscountRow,
  IOverallDiscountRes,
  IPatientBillDtDefVal,
  IPatientDetailsRes,
} from "./Ibms_billing";
import { toast } from "react-toastify";

import {
  GetBillingHeaderDetailsEP,
} from "@acutech_WEP_GLOBAL/BMS/bms_billingWEB/bms_billingWEB";
import { useMediaQuery } from "@mui/material";
import { decoraterSx } from "./bms_billing_item_entry_sgm";
import { GetCommonValueEP } from "@acutech_WEP_GLOBAL/FMS/fms_commonsWEB/fms_commonWEB";
import { IPatientRegDetailsTem1 } from "@acutech_modules/FDS/fds_templates/Ifds_patient_registration_details_segment";
import { GetQuickCodesEP } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/sym_quick_codesWEB";
import { IQuickCode } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/Isym_quick_codesWEB";
import { useBillingNavigatorStore } from "./context/BillingNavigatorZustand";
import dynamic from "next/dynamic";
import Loader2 from "@acutech_LAYOUTS/Loader2";
import { numberToMoney } from "@acutech_utils/appConstants";


const Bms_billing_money_receipt = dynamic(
  () => import("./bms_billing_money_receipt"),
  {
    ssr: false,
    loading: () => <Loader2 size="small" msg="Loading..." sx={{ position: 'relative' }} />,
  }
);


const options = [
  { value: "OVERALL_DISCOUNT", label: "Overall Discount" },
  { value: "DEPARTMENT_WISE DISCOUNT", label: "Department Wise Discount" },
];

const gridSx: SxProps = {
  display: "flex",
  justifyContent: "center",
  alignItems: "flex-end",
};

const stackSx: SxProps = {
  alignItems: "end",
};

interface ICustomTypographyDefVal {
  txt_input: string;
}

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
      setValue("txt_input", value as string);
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
  }
);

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
  }
);

InputLabel.displayName = "InputLabel";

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
};

type IBillingAmountValidationFlag =
  | "TXT_DISCOUNT_VALUE"
  | "DDL_DISCOUNT_TYPE"
  | "TXT_TAX_VALUE"
  | "DDL_TAX_TYPE"
  | "TXT_CHARGE_VALUE"
  | "DDL_CHARGE_TYPE"
  | "DDL_DEPOSITE_TO"
  | "TXT_PAYMENT_RECEIVED"
  | "DDL_PAYMENT_MODE";

export interface IBillingSummary {
  total_amount?: number;
  payable_amount?: number;
  round_off?: number;
  total_discount?: number;
  item_discount?: number;
  mou_discount?: number;
  disallow_discount?: number;
  header_discount?: number;
  org_discount?: number;
  tax_amount?: number;
  after_discount?: number;
  charge?: number;
  billing_amount?: number;
  return_amount?: number;
  paid_amount?: number;
  dues_amount?: number;

  d_total_amount?: number | string;
  d_payable_amount?: number | string;
  d_round_off?: number | string;
  d_total_discount?: number | string;
  d_item_discount?: number | string;
  d_mou_discount?: number | string;
  d_disallow_discount?: number | string;
  d_header_discount?: number | string;
  d_org_discount?: number | string;
  d_tax_amount?: number | string;
  d_after_discount?: number | string;
  d_charge?: number | string;
  d_billing_amount?: number | string;
  d_return_amount?: number | string;
  d_paid_amount?: number | string;
  d_dues_amount?: number | string;
}

export interface IBillAmt {
  billing_header_id: number;
  paid_amt: number;
  total_amount: number;
  dues_amt: number;
  tax_amt: number;
  charge_amt: number;
  return_amt: number;
  bill_amount: number;
  total_discount_amount: number;
  round_off: number;
  after_disc_amount: number;
}

interface IProps {
  patient_detail: IPatientResult | null | undefined;
  tab_details?: IBmsBillDetailsItemsTabDetails | undefined;
  profileMap: Record<string, string>;
  totals?: IBillingTotals;
  billType: IBillType;
  billingHeaderId: number;
  selectedNavBillType: IBillType | undefined;
  isEditable: boolean;
  is_finalize_bill_visible?: boolean;
  is_sponsor_details_visible?: boolean;
  is_view_bill_visible?: boolean;
  isIPDBill?: boolean;
  forceAmountRefresh: string;
  isSavedItemEditedTemp: boolean;
  billdetails: IBillDtails;
  onHandleGetPatientDetails: () => Promise<IPatientDetailsRes>;
  onHandleSetBilledAmt: (data: IBillAmt) => void;
  billDetails: IPatientBillDtDefVal | null | undefined;
  isInfiniteScrollMode: boolean
}

const Bms_billing_amount_sgm = ({
  patient_detail,
  tab_details,
  profileMap,
  totals,
  billType,
  ref,
  billingHeaderId,
  selectedNavBillType,
  billItemRef,
  isEditable,
  is_finalize_bill_visible,
  is_sponsor_details_visible,
  is_view_bill_visible,
  isIPDBill,
  forceAmountRefresh,
  isSavedItemEditedTemp,
  billdetails,
  onHandleGetPatientDetails,
  onHandleSetBilledAmt,
  billDetails,
  isInfiniteScrollMode
}: IProps & {
  ref: React.RefObject<unknown>;
  billItemRef: React.RefObject<IBillingItemRef | null>;
}) => {
  const router = useRouter();
  const columns = React.useMemo(() => tab_details?.columns, [tab_details]);
  const [forceReset, setForceReset] = React.useState<string>();
  const formMethods = useForm<IAmountDetailsDefValue>({
    defaultValues: defaultValue,
  });

  const [amountSummary, setAmountSummary] = React.useState<IBillingSummary>();
  const [isSavedItemEdited, setIsSavedItemEdited] = React.useState<boolean>();

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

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

  const [patientTempDetail, setPatientTempDetail] = React.useState<IPatientRegDetailsTem1>();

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
    rawData: []
  });

  console.log('amountSummaryppp-',amountSummary);
  

  const [selectedReceipt, setSelectedReceipt] = React.useState<
    IBillingReceiptDetails[]
  >();

  const [isExternalDiscountApplied, setIsExternalDiscountApplied] = React.useState(false);

  console.log('amountSummary-', amountSummary);


  const [open, setOpen] = React.useState(false);
  const actionRef = React.useRef<() => void>(null);
  const anchorRef = React.useRef<HTMLDivElement>(null);
  const [selectedIndex, setSelectedIndex] = React.useState(1);
  const [billedDetails, setBilledDetails] = React.useState<IBillAmt>();

  const receiptModeWatch = watch("ddl_receipt_mode_id");

  const { data: receiptModeList, refetch: refechReceiptMode } = useQuery<
    IGetReceiptModesEP[]
  >({
    queryKey: ["Billing"],
    queryFn: async () => {
      const res = await GetReceiptModesEP(0, "", "", true, 5, 1);
      return res?.data;
    },
  });

  const { data: discountTypeList, isLoading } = useQuery<IItemDiscountRow[]>({
    queryKey: ["DISCOUNT_TYPE_LINE"],
    queryFn: async () => {
      const res = await GetCommonValueEP("DISCOUNT_TYPE_LINE", true, 5, 1);
      return res?.data;
    },
  });

  // const { data: chargeCodeList } = useQuery<IGetChargeCodeListEP[]>({
  //   queryKey: ["Billing", "GetChargeCodeListEP"],
  //   queryFn: async () => {
  //     const res = await GetChargeCodeListEP(0, "", true, 5, 1);
  //     return res?.data;
  //   },
  // });

  // const { data: taxList } = useQuery<IFMSGetCommonValueEP[]>({
  //   queryKey: ["Billing", "GetCommonValueEP"],
  //   refetchOnWindowFocus: false,
  //   queryFn: async () => {
  //     const res = await GetCommonValueEP("BILLING_TAX_LIST", true, 5, 1);
  //     return res?.data ?? [];
  //   },
  // });

  const { data: discountType } = useQuery({
    queryKey: ["DISCOUNT_TYPE", "Discount Type"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      const res = await GetQuickCodesEP("DISCOUNT_TYPE", true, 5, 1);
      return res?.data;
    },
  });

  React.useEffect(() => {
    setIsSavedItemEdited(isSavedItemEditedTemp);
  }, [isSavedItemEditedTemp])

  React.useEffect(() => {
    setValue("ddl_discount_type", "AMOUNT");
  }, [])

  const getReceiptModes = React.useMemo(() => {
    if (receiptModeList) {
      const mode = receiptModeList?.find(
        (x: IGetReceiptModesEP) => x?.receipt_mode_id === receiptModeWatch
      );
      return mode?.receipt_mode_code?.toUpperCase();
    }
  }, [receiptModeWatch, receiptModeList]);

  const { data: GetAllBanks } = useQuery({
    queryKey: ["Allbank", getReceiptModes],
    staleTime: 4 * 60 * 1000,
    enabled: getReceiptModes !== undefined && getReceiptModes !== "",
    queryFn: async () => {
      const res = await GetAllBanksEP(
        0,
        true,
        5,
        1,
        JSON.stringify({
          used_for: "BILL",
          account_type: getReceiptModes === "CASH" ? "cash" : "cashless",
        })
      );

      const data = res.data;
      // if (data && data?.length === 1) {
      //   const obj = data[0];
      //   const acList = obj?.account_lists;
      //   if (acList && acList?.length === 1) {
      //     const objAc = acList[0];
      //     setTimeout(() => {
      //       setValue("ddl_deposite_to_id", objAc.bank_account_id);
      //     }, 150);
      //   }
      // }

      return data;
    },
  });


  const onHandleSetPatientDetails = async () => {
    const vPatientDetailRes = await onHandleGetPatientDetails && await onHandleGetPatientDetails();
    if (vPatientDetailRes?.is_valid === false) {
      return;
    }

    const vPatientDetail = vPatientDetailRes?.data;
    setPatientTempDetail(vPatientDetail);
    return vPatientDetail;
  }

  const handleOverallDiscountPopup = async () => {
    if (segmentProperties.isOverallDiscountPopupVisible) return;

    const rawData = await billItemRef?.current?.getOverallDiscountData() ?? [];

    const vPatientDetail = await onHandleSetPatientDetails();

    if (((billdetails?.billing_header_id ?? 0) > 0) || (vPatientDetail && (vPatientDetail?.patient_name ?? '') !== "")) {
      setSegmnetProperties((prev) => ({
        ...prev,
        isOverallDiscountPopupVisible: true,
        rawData: rawData as []
      }));
    } else {
      toast.error("Please select or enter patient details.");
    }
  };

  const handleDepartmentWiseDiscountPopup = async () => {
    if (segmentProperties.isDeptWiseDiscPopupVisible) return;

    const rawData = await billItemRef?.current?.getOverallDiscountData() ?? [];

    const vPatientDetail = await onHandleSetPatientDetails();

    if (((billdetails?.billing_header_id ?? 0) > 0) || (vPatientDetail && (vPatientDetail?.patient_name ?? '') !== "")) {
      setSegmnetProperties((prev) => ({
        ...prev,
        isDeptWiseDiscPopupVisible: true,
        rawData: rawData as []
      }));
    } else {
      toast.error("Please select or enter patient details.");
    }
  };

  const handleMenuItemClick = async (
    event: React.MouseEvent<HTMLElement, MouseEvent>,
    index: number
  ) => {
    setSelectedIndex(index);
    setOpen(false);

    if (index === 0) {
      handleOverallDiscountPopup();
    } else if (index === 1) {
      handleDepartmentWiseDiscountPopup();
    }

  };

  const fieldValidations = React.useCallback(
    (flag: IBillingAmountValidationFlag) => {
      const defaultReturn = undefined;

      switch (flag) {
        case "TXT_DISCOUNT_VALUE": {
          return columns?.txt_discount_value?.column_visibility &&
            columns?.txt_discount_value?.column_validation_schema_name
            ? {
              ...allVs[
                columns?.txt_discount_value
                  ?.column_validation_schema_name as "vsCheckLength"
              ](
                columns?.txt_discount_value?.column_display_name_1,
                columns?.txt_discount_value?.column_not_null
              ),
            }
            : defaultReturn;
        }
        case "DDL_DISCOUNT_TYPE": {
          return columns?.ddl_discount_type?.column_visibility &&
            columns?.ddl_discount_type?.column_validation_schema_name
            ? {
              ...allVs[
                columns?.ddl_discount_type
                  ?.column_validation_schema_name as "vsCheckLength"
              ](
                columns?.ddl_discount_type?.column_display_name_1,
                columns?.ddl_discount_type?.column_not_null
              ),
            }
            : defaultReturn;
        }
        case "TXT_TAX_VALUE": {
          return columns?.txt_tax_value?.column_visibility &&
            columns?.txt_tax_value?.column_validation_schema_name
            ? {
              ...allVs[
                columns?.txt_tax_value
                  ?.column_validation_schema_name as "vsCheckLength"
              ](
                columns?.txt_tax_value?.column_display_name_1,
                columns?.txt_tax_value?.column_not_null
              ),
            }
            : defaultReturn;
        }
        case "DDL_TAX_TYPE": {
          return columns?.ddl_tax_type?.column_visibility &&
            columns?.ddl_tax_type?.column_validation_schema_name
            ? {
              ...allVs[
                columns?.ddl_tax_type
                  ?.column_validation_schema_name as "vsCheckLength"
              ](
                columns?.ddl_tax_type?.column_display_name_1,
                columns?.ddl_tax_type?.column_not_null
              ),
            }
            : defaultReturn;
        }
        case "TXT_CHARGE_VALUE": {
          return columns?.txt_charge_value?.column_visibility &&
            columns?.txt_charge_value?.column_validation_schema_name
            ? {
              ...allVs[
                columns?.txt_charge_value
                  ?.column_validation_schema_name as "vsCheckLength"
              ](
                columns?.txt_charge_value?.column_display_name_1,
                columns?.txt_charge_value?.column_not_null
              ),
            }
            : defaultReturn;
        }
        case "DDL_CHARGE_TYPE": {
          return columns?.ddl_charge_type?.column_visibility &&
            columns?.ddl_charge_type?.column_validation_schema_name
            ? {
              ...allVs[
                columns?.ddl_charge_type
                  ?.column_validation_schema_name as "vsCheckLength"
              ](
                columns?.ddl_charge_type?.column_display_name_1,
                columns?.ddl_charge_type?.column_not_null
              ),
            }
            : defaultReturn;
        }
        case "DDL_DEPOSITE_TO": {
          return columns?.ddl_deposite_to?.column_visibility &&
            columns?.ddl_deposite_to?.column_validation_schema_name
            ? {
              ...allVs[
                columns?.ddl_deposite_to
                  ?.column_validation_schema_name as "vsCheckLength"
              ](
                columns?.ddl_deposite_to?.column_display_name_1,
                columns?.ddl_deposite_to?.column_not_null
              ),
            }
            : defaultReturn;
        }
        case "TXT_PAYMENT_RECEIVED": {
          return columns?.txt_payment_received?.column_visibility &&
            columns?.txt_payment_received?.column_validation_schema_name
            ? {
              ...allVs[
                columns?.txt_payment_received
                  ?.column_validation_schema_name as "vsCheckLength"
              ](
                columns?.txt_payment_received?.column_display_name_1,
                columns?.txt_payment_received?.column_not_null
              ),
            }
            : defaultReturn;
        }
        case "DDL_PAYMENT_MODE": {
          return columns?.ddl_payment_mode?.column_visibility &&
            columns?.ddl_payment_mode?.column_validation_schema_name
            ? {
              ...allVs[
                columns?.ddl_payment_mode
                  ?.column_validation_schema_name as "vsCheckLength"
              ](
                columns?.ddl_payment_mode?.column_display_name_1,
                columns?.ddl_payment_mode?.column_not_null
              ),
            }
            : defaultReturn;
        }
        default:
          return defaultReturn;
      }
    },
    [columns]
  );

  const getData = React.useCallback(() => {
    const vValue = getValues();
    let data: IBillingReceiptDetails[] | undefined = [
      {
        ddl_receipt_mode_id: vValue?.ddl_receipt_mode_id ?? 0,
        txt_received_amount:
          (vValue?.txt_payment_received_amount as string) ?? 0,
        ddl_deposit_to_id: vValue?.ddl_deposite_to_id,
        type: "PAYMENT_1",
      },
    ];

    if (selectedReceipt && selectedReceipt?.length > 0) {
      data = selectedReceipt;
    }

    return data;
  }, [selectedReceipt, getValues]);

  React.useImperativeHandle(ref, () => ({
    getData: async () => {
      let res: IBillAmountRes | undefined = undefined;

      await handleSubmit(
        (param: IAmountDetailsDefValue) => {
          res = {
            isValid: true,
            data: getData(),
          };
        },
        (param: FieldErrors<IAmountDetailsDefValue>) => {
          res = {
            isValid: true,
            data: null,
          };
          const fieldError = (Object.keys(
            param
          )[0] as unknown) as IAmountDetailsDefValue;
          const eProperty = (fieldError as unknown) as keyof FieldErrors<
            IAmountDetailsDefValue
          >;
          toast.error(param[eProperty]?.message);
        }
      )();

      return res;
    },
    reset: () => {

      setSelectedReceipt([]);
      setSelectedIndex(1);
      setOpen(false);
      setIsExternalDiscountApplied(false);


      // setOverallDiscountList([]);


      overallDiscountListRef.current = [];

      reset({ ...defaultValue });

      if (billType !== "IPD") {
        setAmountSummary({
          total_amount: 0,
          payable_amount: 0,
          round_off: 0,
          total_discount: 0,
          item_discount: 0,
          mou_discount: 0,
          disallow_discount: 0,
          header_discount: 0,
          org_discount: 0,
          tax_amount: 0,
          after_discount: 0,
          charge: 0,
          billing_amount: 0,
          return_amount: 0,
          paid_amount: 0,
          dues_amount: 0,
        });

        setBilledDetails(undefined);
      }

      setForceReset(uuidv4());
    },
    setFocus: (type: IAmountFocus) => {

      if (type === "RECEIVED_AMOUNT") {
        setFocus("txt_payment_received_amount");
      }
    },
    clearSelectedAmount: () => {
      setSelectedReceipt([]);
      setDefaultReceiptMode();
    }
  }), [
    getData,
    billType,
  ]);
  React.useEffect(() => {
    let dTimeOut: NodeJS.Timeout | null = setDefaultReceiptMode();

    return () => {
      if (dTimeOut) {
        clearTimeout(dTimeOut);
      }
    }

  }, [profileMap, columns, receiptModeList, reset, forceReset]);

  const setDefaultReceiptMode = () => {

    let dTimeOut: NodeJS.Timeout | null = null;

    let paymentModeDefCode =
      profileMap?.["ORG_DEFAULT_BILLING_RECEIPT_MODE_CODE"];

    if (
      columns?.ddl_payment_mode?.column_default_value &&
      columns?.ddl_payment_mode?.column_default_value !== ""
    ) {
      paymentModeDefCode = columns?.ddl_payment_mode?.column_default_value;
    }
    const newDefault: Partial<IAmountDetailsDefValue> = {};

    if (paymentModeDefCode && receiptModeList) {
      const modeObj = receiptModeList?.find(
        (x: IGetReceiptModesEP) => x?.receipt_mode_code === paymentModeDefCode
      );
      if (modeObj) {
        newDefault.ddl_receipt_mode_id = modeObj.receipt_mode_id;

        setSegmnetProperties((prev) => ({
          ...prev,
          defaultData: {
            receipt_mode_id: modeObj.receipt_mode_id,
            deposite_to_id: 0,
            selected_deposite_to_id: 0,
            selected_receipt_mode_id: 0,
            received_amount: 0,
            total_payable: totals?.total_payable_amount ?? 0.0,
          },
        }));
      }
    }

    if (Object.keys(newDefault).length > 0) {
      dTimeOut = setTimeout(() => {
        reset((prev) => ({ ...prev, ...newDefault }));
      }, 100);
    }

    return dTimeOut;

  }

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

  const onHandleCloseMoneyReceipt = React.useCallback(() => {
    const receivedAmt = getValues().txt_payment_received_amount;
    setSegmnetProperties((prev) => ({
      ...prev,
      isMoneyReceiptPopupVisible: false,
      defaultData: {
        receipt_mode_id: prev?.defaultData?.receipt_mode_id,
        deposite_to_id: prev?.defaultData?.deposite_to_id,
        selected_deposite_to_id: 0,
        selected_receipt_mode_id: 0,
        received_amount: (receivedAmt as number) ?? "",
        total_payable: totals?.total_payable_amount ?? 0.0,
      },
    }));
    setValue(
      "ddl_receipt_mode_id",
      segmentProperties?.defaultData?.receipt_mode_id
    );
  }, [segmentProperties, getValues().txt_payment_received_amount]);

  const onHandleSubmit = React.useCallback((data: IBillingReceiptDetails[]) => {

    setSelectedReceipt(data);
    onHandleCloseMoneyReceipt();

    if (data && data?.length > 0) {
      if (data?.length === 1) {
        const rcpt = data[0];
        setValue(
          "txt_payment_received_amount",
          Number(rcpt?.txt_received_amount ?? 0).toFixed(2)
        );
        setValue("ddl_receipt_mode_id", rcpt.ddl_receipt_mode_id);
        setValue("ddl_deposite_to_id", rcpt.ddl_deposit_to_id ?? 0);
      } else if (data?.length > 1) {
        const totalAmount = data?.reduce((sum, item) => {
          return sum + (parseFloat(item.txt_received_amount) || 0);
        }, 0);

        setValue(
          "txt_payment_received_amount",
          Number(totalAmount ?? 0).toFixed(2)
        );
      }
    }
  }, []);

  const calculateRoundOff = (value: number | undefined) => {
    if (value === undefined) return "0.00";
    return parseFloat(
      (
        Math.round(parseFloat(value.toString())) - parseFloat(value.toString())
      ).toFixed(2)
    ).toFixed(2);
  };

  const bindAmount = React.useCallback(async () => {
    try {
      const res = await GetBillingHeaderDetailsEP(
        billingHeaderId,
        "AMOUNT_DETAILS",
        true,
        5,
        1
      );
      const data: IBillAmt = res?.data;
      setBilledDetails(data);

      // if (data) {
      //   setAmountSummary((prev) => ({
      //     ...prev,
      //     paid_amount: data?.paid_amt ?? 0,
      //     billing_amount: data?.bill_amount ?? 0,
      //     dues_amount: Math.round(data?.dues_amt ?? 0) ?? 0,
      //     tax_amount: data?.tax_amt,
      //     return_amount:data?.return_amt ?? 0
      //   }));

      //   setTimeout(() => {
      //     setValue("txt_payment_received_amount", data?.paid_amt?.toFixed(2));
      //   }, 150);
      // }
    } catch (error) {
      toast.error(
        "Something went wrong while loading billing details. Please try again later."
      );
    }
  }, [billingHeaderId]);

  const onConvertIntoMoney = React.useCallback((flag: string, args: string) => {
    let dTimeOut: NodeJS.Timeout | null = null;

    requestIdleCallback(() => {
      dTimeOut = setTimeout(() => {
        if (flag === "AMMOUNT_SUMMARY") {
          setAmountSummary((prev) => ({
            ...prev,

            d_total_amount: numberToMoney(prev?.total_amount ?? 0),
            d_total_discount: numberToMoney(prev?.total_discount ?? 0),
            d_payable_amount: numberToMoney(Math.round(prev?.payable_amount ?? 0)),
            d_dues_amount: numberToMoney(prev?.dues_amount ?? 0),
            d_paid_amount: numberToMoney(prev?.paid_amount ?? 0),
            d_return_amount: numberToMoney(prev?.return_amount ?? 0),
            d_billing_amount: numberToMoney(prev?.billing_amount ?? 0),
            d_after_discount: numberToMoney(prev?.after_discount ?? 0),
            d_round_off: numberToMoney(prev?.round_off ?? 0),
            d_tax_amount: numberToMoney(prev?.tax_amount ?? 0),
            d_charge: numberToMoney(prev?.charge ?? 0),
          }));
        }
      }, 500);
    });

    return () => {
      if (dTimeOut) {
        clearTimeout(dTimeOut);
      }
    };
  }, []);

  React.useEffect(() => {

    let totalDiscAmt = 0;

    let dTimeOut: NodeJS.Timeout | null = null;

    if (billType === "IPD") {
      const isBilled = (billingHeaderId ?? 0) > 0;


      totalDiscAmt = ((isBilled && isIPDBill === false) ? billedDetails?.total_discount_amount : totals?.total_discount ?? 0) ?? 0;


      const totalAmount = (isBilled && isIPDBill === false) ? billedDetails?.total_amount : totals?.total_line_amount ?? 0;

      const paidAmt = billedDetails?.paid_amt ?? 0;
      const returnAmt = billedDetails?.return_amt ?? 0;

      const billingAmt = (isBilled && isIPDBill === false) ? billedDetails?.bill_amount : totals?.billing_amount ?? 0;

      const afterDiscount = (isBilled && isIPDBill === false) ? billedDetails?.after_disc_amount : totals?.after_discount ?? 0;

      const totalTaxAmt = ((isBilled && isIPDBill === false) ? billedDetails?.tax_amt : (totals?.total_tax_amount ?? 0)) ?? 0;
      const chargeAmt = billedDetails?.charge_amt ?? 0;


      setAmountSummary((prev) => ({
        ...prev,
        total_amount: totalAmount,
        total_discount: totalDiscAmt,
        payable_amount: (isBilled && isIPDBill === false) ? (billedDetails?.bill_amount ?? 0) : (totals?.total_payable_amount ?? 0),
        dues_amount: (isBilled && isIPDBill === false) ? billedDetails?.dues_amt : (totals?.total_payable_amount ?? 0),
        paid_amount: paidAmt,
        return_amount: returnAmt,
        billing_amount: billingAmt,
        after_discount: afterDiscount,
        round_off: isBilled?billedDetails?.round_off:Number(calculateRoundOff(afterDiscount) ?? 0),
        tax_amount: totalTaxAmt,
        charge: chargeAmt,


        d_total_amount: totalAmount,
        d_total_discount: totalDiscAmt,
        d_payable_amount: (isBilled && isIPDBill === false) ? Math.round(billedDetails?.bill_amount ?? 0) : Math.round(totals?.total_payable_amount ?? 0) ?? 0,
        d_dues_amount: (isBilled && isIPDBill === false) ? billedDetails?.dues_amt : Math.round(totals?.total_payable_amount ?? 0) ?? 0,
        d_paid_amount: paidAmt,
        d_return_amount: returnAmt,
        d_billing_amount: billingAmt,
        d_after_discount: afterDiscount,
        d_round_off: isBilled?billedDetails?.round_off: parseFloat(calculateRoundOff(afterDiscount)),
        d_tax_amount: totalTaxAmt,
        d_charge: chargeAmt,

      }));

      dTimeOut = setTimeout(() => {
        setValue("txt_payment_received_amount", "");
      }, 150);
    } else {
      const isBilled = (billingHeaderId ?? 0) > 0 && isSavedItemEdited === false;

      const afterDiscount = isBilled ? billedDetails?.after_disc_amount : totals?.after_discount ?? 0;

      totalDiscAmt = ((isBilled ? billedDetails?.total_discount_amount : totals?.total_discount ?? 0) ?? 0);


      const totalAmount = isBilled ? billedDetails?.total_amount : totals?.total_line_amount ?? 0;

      const paidAmt = billedDetails?.paid_amt ?? 0;
      const returnAmt = billedDetails?.return_amt ?? 0;

      const billingAmt = isBilled ? billedDetails?.bill_amount : totals?.billing_amount ?? 0;

      const totalTaxAmt = (isBilled ? billedDetails?.tax_amt : (totals?.total_tax_amount ?? 0)) ?? 0;
      const chargeAmt = billedDetails?.charge_amt ?? 0;

      setAmountSummary((prev) => ({
        ...prev,
        total_amount: totalAmount,
        total_discount: totalDiscAmt,
        payable_amount: isBilled ? (billedDetails?.bill_amount ?? 0) : (totals?.total_payable_amount ?? 0),
        dues_amount: isBilled ? billedDetails?.dues_amt : ((totals?.total_payable_amount ?? 0) - (billedDetails?.paid_amt ?? 0)),
        paid_amount: paidAmt,
        return_amount: returnAmt,
        billing_amount: billingAmt,
        after_discount: afterDiscount,
        round_off: isBilled?billedDetails?.round_off: Number(calculateRoundOff(afterDiscount)),
        tax_amount: totalTaxAmt,
        charge: chargeAmt,

        d_total_amount: totalAmount,
        d_total_discount: totalDiscAmt,
        d_payable_amount: isBilled ? Math.round(billedDetails?.bill_amount ?? 0) : Math.round(totals?.total_payable_amount ?? 0) ?? 0,
        d_dues_amount: isBilled ? billedDetails?.dues_amt : Math.round((totals?.total_payable_amount ?? 0) - (billedDetails?.paid_amt ?? 0)) ?? 0,
        d_paid_amount: paidAmt,
        d_return_amount: returnAmt,
        d_billing_amount: billingAmt,
        d_after_discount: afterDiscount,
        d_round_off:isBilled?billedDetails?.round_off:parseFloat(calculateRoundOff(afterDiscount)),
        d_tax_amount: totalTaxAmt,
        d_charge: chargeAmt,
      }));

      dTimeOut = setTimeout(() => {
        setValue("txt_payment_received_amount", billedDetails?.paid_amt?.toFixed(2));
      }, 150);

    }
    onConvertIntoMoney("AMMOUNT_SUMMARY", "");
    if (!isUpdatingFromListRef.current) {
      setValue("txt_discount_value", totalDiscAmt.toFixed(2));
    }
    onHandleSetBilledAmt(billedDetails as IBillAmt);

    return () => {
      if (dTimeOut) {
        clearTimeout(dTimeOut);
      }
    }

  }, [totals, billedDetails, billingHeaderId, billType]);

  React.useEffect(() => {
    if (Number(billingHeaderId ?? 0) > 0) {
      bindAmount();
    }
  }, [billingHeaderId, bindAmount, isIPDBill, forceAmountRefresh]);


  const isDisabled =
    billType === "IPD"
      ? true
      : !(isEditable === true || !(billingHeaderId > 0));


  const onHandleViewBillClick = React.useCallback(() => {
    const encounterId = patient_detail?.patient_encounter_id;
    const admissionNo = patient_detail?.admission_number;

    if (!encounterId) return;

    router.push(
      `/BMS/bms_ipd_opd_bill_details?patient_encounter_id=${encounterId}&admission_number=${admissionNo}`
    );
  }, [patient_detail]);


  const onHandleSponsorClick = React.useCallback(() => {
    const encounterId = patient_detail?.patient_encounter_id;
    if (!encounterId) return;

    router.push(
      `/HCS/hcs_patient_sponsor_details?patient_encounter_id=${encounterId}`
    );
  }, [patient_detail]);

  const onHandlefinalizeBillClick = React.useCallback(() => {
    const encounterId = patient_detail?.patient_encounter_id;
    const billHeaderId = billingHeaderId;
    const admissionNo = patient_detail?.admission_number;

    if (!encounterId || !billHeaderId) return;

    router.push(
      `/BMS/bms_finalize_bill?patient_encounter_id=${encounterId}&billing_header_id=${billHeaderId}&admission_number=${encodeURIComponent(admissionNo ?? "")}`
    );
  }, [patient_detail, billingHeaderId]);

  const setOverallDiscountList = useBillingNavigatorStore(state => state.setOverallDiscountList);
  const overallDiscountList = useBillingNavigatorStore(state => state.overallDiscountList);
  const isDiscountFieldLocked = isDisabled || isExternalDiscountApplied;

  const discountDebounceRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  const [, startTransition] = React.useTransition();

  const discountValueWatch = watch("txt_discount_value");
  const discountTypeWatch = watch("ddl_discount_type");
  const overallDiscountListRef = React.useRef<IOverallDiscountRes[] | null>(null);

  const isUpdatingFromListRef = React.useRef(false);
  const processingDiscountRef = React.useRef(false);

  const totalsRef = React.useRef<IBillingTotals | undefined>(undefined);

  const prevDiscountTypeRef = React.useRef<string>("AMOUNT");

  React.useEffect(() => {
    totalsRef.current = totals;
  }, [totals]);


  React.useEffect(() => {
    overallDiscountListRef.current = overallDiscountList ?? null;
  }, [overallDiscountList]);


  React.useEffect(() => {
    if (prevDiscountTypeRef.current === discountTypeWatch) return;
    prevDiscountTypeRef.current = discountTypeWatch ?? "AMOUNT";

    if (isUpdatingFromListRef.current) return;
    if (isExternalDiscountApplied) return;
    if (billType === "IPD") return;

    isUpdatingFromListRef.current = true;
    setValue("txt_discount_value", "");
    Promise.resolve().then(() => {
      isUpdatingFromListRef.current = false;
    });

  }, [discountTypeWatch]);

  const disTypeObj = React.useMemo(() => {
    return discountTypeList?.find((x) => x?.code === "ITEM_DISC")
  }, [discountTypeList]);

  React.useEffect(() => {
    const discountList = overallDiscountList ?? [];

    const hasExternalDiscount = discountList.some((row) =>
      (row.discounts ?? []).some(
        (d: any) =>
          d.code !== "ITEM_DISC" &&
          Number(d.discount_amount ?? 0) > 0
      )
    );

    setIsExternalDiscountApplied(hasExternalDiscount);

    if (hasExternalDiscount) {
      isUpdatingFromListRef.current = true;

      setValue("ddl_discount_type", "AMOUNT");
      setValue("txt_discount_value", "");

      Promise.resolve().then(() => {
        isUpdatingFromListRef.current = false;
      });
    }
  }, [overallDiscountList]);


  const onHandleAmountBlur = () => {

    if (isExternalDiscountApplied) return;
    if (billType === "IPD") return;
    if (isUpdatingFromListRef.current) return;
    if (!disTypeObj) return;

    if (discountDebounceRef.current) {
      clearTimeout(discountDebounceRef.current);
    }

    discountDebounceRef.current = setTimeout(async () => {

      try {

        if (isUpdatingFromListRef.current) return;
        if (processingDiscountRef.current) return;

        processingDiscountRef.current = true;

        const val = Number(discountValueWatch ?? 0);
        const type = discountTypeWatch;
        const totalLineAmt = totalsRef.current?.total_line_amount ?? 0;
        const rawItems = (await billItemRef?.current?.getOverallDiscountData() ?? []) as any[];

        const discountableTotal = rawItems.reduce((sum: number, item: any) => {
          if (item?.price_list_discount_allowed === true) {
            return sum + Number(item.billing_amount ?? 0);
          }
          return sum;
        }, 0);

        if (type === "PERCENT" && val > 100) {
          toast.error("Discount percentage cannot exceed 100%.");
          isUpdatingFromListRef.current = true;
          setValue("txt_discount_value", "");
          setTimeout(() => { isUpdatingFromListRef.current = false; }, 200);
          processingDiscountRef.current = false;
          return;
        }

        if (type === "AMOUNT" && val > 0 && val > discountableTotal) {
          toast.error("Discount amount cannot exceed discountable amount.");
          isUpdatingFromListRef.current = true;
          setValue("txt_discount_value", "");
          setTimeout(() => { isUpdatingFromListRef.current = false; }, 200);
          processingDiscountRef.current = false;
          return;
        }
        ;
        if (billingHeaderId < 1 && (val <= 0 || totalLineAmt <= 0)) {
          const currentList = overallDiscountListRef.current;
          processingDiscountRef.current = false;
          if (!currentList || currentList.length === 0) return;

          const cleared: IOverallDiscountRes[] = currentList?.map((row) => {
            const filteredDiscounts = (row.discounts ?? []).filter(
              (d) => d.code !== "ITEM_DISC"
            );

            return {
              ...row,
              discount_precentage: 0,
              discount_amount: filteredDiscounts.reduce(
                (s, d) => s + Number(d.discount_amount ?? 0),
                0
              ),
              discounts: filteredDiscounts,
            };
          }) as IOverallDiscountRes[];
          isUpdatingFromListRef.current = true;
          overallDiscountListRef.current = cleared;
          setOverallDiscountList(cleared);
          setTimeout(() => { isUpdatingFromListRef.current = false; }, 500);
          processingDiscountRef.current = false;
          return;
        }

        if (!rawItems || rawItems.length === 0) return;

        let discountPercent = 0;
        if (type === "PERCENT") {
          discountPercent = val;
        } else {
          discountPercent = discountableTotal > 0
            ? parseFloat(((val / discountableTotal) * 100).toFixed(2))
            : 0;
        }

        const updatedList: IOverallDiscountRes[] = rawItems?.map((item: any) => {
          const lineAmt = Number(item.billing_amount ?? 0);

          const existingDiscounts: any[] = item.item_discount_list ?? [];

          const isDiscountAllowed =
            item?.price_list_discount_allowed === true;

          // NON DISCOUNTABLE ITEM
          if (!isDiscountAllowed) {
            const filteredDiscounts = existingDiscounts.filter(
              (d: any) => d.code !== "ITEM_DISC"
            );

            const totalDiscount = filteredDiscounts.reduce(
              (s: number, d: any) =>
                s + Number(d.discount_amount ?? 0),
              0
            );

            return {
              ref_id: item.ref_id,
              discount_precentage: 0,
              discount_amount: totalDiscount,
              discounts: filteredDiscounts,
            } as IOverallDiscountRes;
          }

          let itemPercent = 0;
          let itemDiscAmount = 0;

          // PERCENT TYPE
          if (type === "PERCENT") {
            itemPercent = Number(discountPercent ?? 0);

            itemDiscAmount = parseFloat(
              ((lineAmt * itemPercent) / 100).toFixed(2)
            );
          }
          // AMOUNT TYPE
          else {
            itemDiscAmount =
              discountableTotal > 0
                ? parseFloat(
                  ((lineAmt / discountableTotal) * val).toFixed(2)
                )
                : 0;

            itemPercent =
              lineAmt > 0
                ? parseFloat(
                  ((itemDiscAmount / lineAmt) * 100).toFixed(2)
                )
                : 0;
          }

          // REMOVE OLD ITEM_DISC
          const nonItemDiscounts = existingDiscounts.filter(
            (d: any) => d.code !== "ITEM_DISC"
          );

          // CREATE FRESH ITEM_DISC
          const itemDiscountObj = {
            ...disTypeObj,
            code: "ITEM_DISC",
            discount_percent: itemPercent,
            discount_amount: itemDiscAmount,
            billing_discount_id: null,
            isVerfied: true,
          };

          const updatedDiscounts =
            itemDiscAmount > 0
              ? [...nonItemDiscounts, itemDiscountObj]
              : nonItemDiscounts;

          const totalItemDiscount = updatedDiscounts.reduce(
            (s: number, d: any) =>
              s + Number(d.discount_amount ?? 0),
            0
          );

          return {
            ref_id: item.ref_id,
            discount_precentage: itemPercent,
            discount_amount: parseFloat(
              totalItemDiscount.toFixed(2)
            ),
            discounts: updatedDiscounts,
          } as IOverallDiscountRes;
        });

        isUpdatingFromListRef.current = true;

        startTransition(() => {
          setOverallDiscountList(updatedList);
        });

        setTimeout(() => {
          isUpdatingFromListRef.current = false;
        }, 500);

      } finally {
        processingDiscountRef.current = false;
      }
    }, 400);

    setIsSavedItemEdited(true);

  };

  React.useEffect(() => {
    if (getReceiptModes === "CASH" && Array.isArray(GetAllBanks)) {
      const firstAccount = GetAllBanks
        ?.flatMap((bank: IBank) =>
          Array.isArray(bank?.account_lists) ? bank.account_lists : []
        )
        ?.find((account: IBankAccount) => account?.bank_account_id);

      if (firstAccount?.bank_account_id) {
        setValue(
          "ddl_deposite_to_id",
          firstAccount.bank_account_id
        );
      }
    }
  }, [getReceiptModes, GetAllBanks]);

  return (
    <React.Fragment>

      <FormProvider {...formMethods}>
        <LayoutSet1
          title={"Bill Detail"}
          toolbarSx={{
            flexGrow: 1,
          }}
          sx={isMobile ? undefined : customLayoutSet3Sx}
          titleContainerSx={isMobile ? undefined : titleContainerSx}
          showDivider={false}
          toolbar={
            billType === "OPD" && billDetails?.is_return_bill !== true && (
              <Grid
                container
                spacing={0.5}
                sx={{
                  justifyContent: { xs: "flex-start", lg: "flex-end" },
                  ".MuiFormControl-root": {
                    display: "grid",
                  },
                  "& .MuiInput-input": {
                    paddingRight: "6px",
                    textAlign: "end",
                  },
                  "& .MuiSelect-root": decoraterSx,
                }}
                width={"100%"}
              >
                {columns?.txt_payment_received?.column_visibility && (
                  <Grid
                    xs={12}
                    sm={6}
                    md={7}
                    lg={
                      selectedNavBillType === "IPD"
                        ? 5.5
                        : billingHeaderId > 0
                          ? 3.3
                          : 4.5
                    }

                    sx={CSSInputStartDecorator}
                  >
                    <Stack direction={"row"} spacing={0.5}>
                      <InputLabel
                        label={
                          columns?.txt_payment_received?.column_display_name_1
                        }
                        labelSx={{
                          minWidth: "92px",
                        }}
                      ></InputLabel>

                      <InputRF
                        name="txt_payment_received_amount"
                        title={
                          columns?.txt_payment_received?.column_tool_tip ?? ""
                        }
                        rules={fieldValidations("TXT_PAYMENT_RECEIVED")}
                        label={null}
                        isRequired={
                          columns?.txt_payment_received?.column_not_null
                        }
                        disabled={Number(billingHeaderId ?? 0) > 0}
                        thousand_separator
                        placeholder={
                          columns?.txt_payment_received?.column_place_holder ??
                          columns?.txt_payment_received?.column_display_name_1
                        }
                        startDecorator={
                          (!selectedReceipt ||
                            Number(selectedReceipt?.length ?? 0) < 2) &&
                          Number(billingHeaderId ?? 0) < 1 && (
                            <SelectRF
                              name="ddl_receipt_mode_id"
                              title={
                                columns?.ddl_payment_mode?.column_tool_tip ?? ""
                              }
                              rules={fieldValidations("DDL_PAYMENT_MODE")}
                              isRequired={
                                columns?.ddl_payment_mode?.column_not_null
                              }
                              sx={inputStartDecorator1CSS}
                            >
                              {receiptModeList?.map((x: IGetReceiptModesEP) => (
                                <Option
                                  key={x.receipt_mode_id}
                                  value={x.receipt_mode_id}
                                  onClick={(ev) => {
                                    if (x?.receipt_mode_code !== "Cash") {
                                      onHandleOpenMoneyReceipt(
                                        x.receipt_mode_id
                                      );
                                    }
                                  }}
                                >
                                  {x.display_name}
                                </Option>
                              ))}
                            </SelectRF>
                          )
                        }
                        readOnly={
                          !(
                            !selectedReceipt ||
                            Number(selectedReceipt?.length ?? 0) < 2
                          )
                        }
                        endDecorator={
                          Number(billingHeaderId ?? 0) < 1 && (
                            <IconButton
                              variant="solid"
                              color="primary"
                              sx={{
                                ...inputEndDecorator2CSS,
                                ...decoraterSx,
                              }}
                              onClick={() =>
                                onHandleOpenMoneyReceipt(undefined)
                              }
                            >
                              <AddIcon fontSize="small"></AddIcon>
                            </IconButton>
                          )
                        }
                      />
                    </Stack>
                  </Grid>
                )}

                {(!selectedReceipt ||
                  Number(selectedReceipt?.length ?? 0) < 2) &&
                  Number(billingHeaderId ?? 0) < 1 &&
                  columns?.ddl_deposite_to?.column_visibility && (
                    <Grid xs={12} sm={6} md={5} lg={3.5}>
                      <Stack direction={"row"} spacing={0.5}>
                        <InputLabel
                          label={
                            columns?.ddl_deposite_to?.column_display_name_1
                          }
                          labelSx={{
                            minWidth: "70px",
                          }}
                        ></InputLabel>
                        <SelectRF
                          name="ddl_deposite_to_id"
                          title={
                            columns?.ddl_deposite_to?.column_tool_tip ?? ""
                          }
                          rules={fieldValidations("DDL_DEPOSITE_TO")}
                          isRequired={columns?.ddl_deposite_to?.column_not_null}
                          formControlSx={{
                            flexGrow: 1,
                            minWidth: 0,
                          }}
                        >
                          <Option value={0}>-Select-</Option>
                          {GetAllBanks?.map((bank: IBank, index: number) =>
                            bank?.account_lists?.map(
                              (account: IBankAccount, subIndex: number) => (
                                <Option
                                  key={`${index}-${subIndex}`}
                                  value={account?.bank_account_id}
                                >
                                  {bank.bank_name}
                                  {" - "}
                                  {account.branch_name}
                                  {" - "}
                                  {account.account_number}
                                </Option>
                              )
                            )
                          )}
                        </SelectRF>
                      </Stack>
                    </Grid>
                  )}
              </Grid>
            )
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

            {(billType !== "IPD" && billDetails?.is_return_bill !== true && !isInfiniteScrollMode) && (
              <Grid
                container
                xs={12}
                md={4.5}
                lg={2}
                spacing={0.5}
                sx={{
                  "& .MuiInput-input": {
                    paddingRight: "6px",
                  },
                  "& .MuiSelect-root": decoraterSx,
                }}
              >
                {(columns?.txt_discount_value?.column_visibility) && (
                  <Grid
                    xs={12}
                    sx={{
                      ...CSSInputStartDecorator,
                    }}
                  >
                    <InputLabel
                      label={columns?.txt_discount_value?.column_display_name_1}
                    ></InputLabel>

                    <InputRF
                      name="txt_discount_value"
                      rules={fieldValidations("TXT_DISCOUNT_VALUE")}
                      isRequired={columns?.txt_discount_value?.column_not_null}
                      readOnly={isDiscountFieldLocked}
                      //  readOnly={true}
                      thousand_separator
                      onBlur={onHandleAmountBlur}
                      startDecorator={
                        columns?.ddl_discount_type?.column_visibility && (
                          <SelectRF
                            name="ddl_discount_type"
                            title={
                              columns?.ddl_discount_type?.column_tool_tip ?? ""
                            }
                            rules={fieldValidations("DDL_DISCOUNT_TYPE")}
                            isRequired={
                              columns?.ddl_discount_type?.column_not_null
                            }
                            disabled={isDiscountFieldLocked}
                          // disabled={true}
                          //sx={inputStartDecorator1CSS}
                          >
                            {discountType?.map((data: IQuickCode) => (
                              <Option key={data.value} value={data.value}>
                                {data.description}
                              </Option>
                            ))}
                          </SelectRF>
                        )
                      }
                      endDecorator={
                        (columns?.txt_discount_value?.column_visibility && !isDisabled) && (
                          <React.Fragment>
                            <ButtonGroup
                              ref={anchorRef}
                              variant="outlined"
                              size="sm"
                              aria-label="split button"
                              sx={{
                                ...inputEndDecorator2CSS,
                                ...decoraterSx,
                              }}
                            >
                              <Stack direction={"row"}>
                                <Divider orientation="vertical"></Divider>

                                <IconButton
                                  variant="plain"
                                  aria-controls={
                                    open ? "split-button-menu" : undefined
                                  }
                                  aria-expanded={open ? "true" : undefined}
                                  aria-label="select merge strategy"
                                  aria-haspopup="menu"
                                  onMouseDown={() => {
                                    // @ts-ignore
                                    actionRef.current = () => setOpen(!open);
                                  }}
                                  onKeyDown={() => {
                                    // @ts-ignore
                                    actionRef.current = () => setOpen(!open);
                                  }}
                                  onClick={() => {
                                    actionRef.current?.();
                                  }}
                                  sx={{
                                    ...inputEndDecorator2CSS,
                                    ...decoraterSx,
                                  }}
                                >
                                  <ArrowDropDownIcon fontSize="small" />
                                </IconButton>
                              </Stack>
                            </ButtonGroup>
                            <Menu
                              open={open}
                              onClose={() => setOpen(false)}
                              anchorEl={anchorRef.current}
                            >
                              {options.map((option, index) => (
                                <MenuItem
                                  key={option?.value}
                                  disabled={index === 2}
                                  selected={index === selectedIndex}
                                  onClick={(event) =>
                                    handleMenuItemClick(event, index)
                                  }
                                  sx={{ fontSize: "13px" }}
                                >
                                  {option?.label}
                                </MenuItem>
                              ))}
                            </Menu>
                          </React.Fragment>
                        )
                      }
                    />
                  </Grid>
                )}

                {(columns?.txt_tax_value?.column_visibility) && (
                  <Grid
                    xs={12}
                    sx={{
                      ...CSSInputStartDecorator,
                      display: "flex",
                      flexDirection: "row",
                    }}
                  >
                    {/* <InputLabel
                      label={columns?.txt_tax_value?.column_display_name_1}
                    />
                    <InputRF
                      name="txt_tax_value"
                      title={columns?.txt_tax_value?.column_tool_tip ?? ""}
                      rules={fieldValidations("TXT_TAX_VALUE")}
                      isRequired={columns?.txt_tax_value?.column_not_null}
                      thousand_separator
                      readOnly={isDisabled}
                      startDecorator={
                        columns?.ddl_tax_type?.column_visibility && (
                          <SelectRF
                            name="ddl_tax_type"
                            title={columns?.ddl_tax_type?.column_tool_tip ?? ""}
                            rules={fieldValidations("DDL_TAX_TYPE")}
                            isRequired={columns?.ddl_tax_type?.column_not_null}
                            disabled={isDisabled}
                          // sx={inputStartDecorator1CSS}
                          >
                            {taxList?.map((data: IFMSGetCommonValueEP) => (
                              <Option key={data.id} value={data.id}>
                                {data.code}
                              </Option>
                            ))}
                          </SelectRF>
                        )
                      }
                    /> */}
                  </Grid>
                )}

                {(columns?.txt_charge_value?.column_visibility) && (
                  <Grid
                    xs={12}
                    sx={{
                      ...CSSInputStartDecorator,
                      display: "flex",
                      flexDirection: "row",
                    }}
                  >
                    {/* <InputLabel
                      label={columns?.txt_charge_value?.column_display_name_1}
                    />
                    <InputRF
                      name="txt_charge_value"
                      title={columns?.txt_charge_value?.column_tool_tip ?? ""}
                      rules={fieldValidations("TXT_CHARGE_VALUE")}
                      thousand_separator
                      readOnly={isDisabled}
                      isRequired={columns?.txt_charge_value?.column_not_null}
                      startDecorator={
                        columns?.ddl_charge_type?.column_visibility && (
                          <SelectRF
                            name="ddl_charge_type"
                            title={
                              columns?.ddl_charge_type?.column_tool_tip ?? ""
                            }
                            rules={fieldValidations("TXT_CHARGE_VALUE")}
                            isRequired={columns?.ddl_charge_type?.column_not_null}
                            disabled={isDisabled}
                          //sx={inputStartDecorator1CSS}
                          >
                            {chargeCodeList?.map((data: IGetChargeCodeListEP) => (
                              <Option
                                key={data.charge_code_id}
                                value={data.charge_code_id}
                              >
                                {data.charge_code}
                              </Option>
                            ))}
                          </SelectRF>
                        )
                      }
                    /> */}
                  </Grid>
                )}
              </Grid>
            )}


            <Grid
              container
              xs={12}
              md={7.5}
              lg={billType !== "IPD" && billDetails?.is_return_bill !== true && isInfiniteScrollMode !== true ? 10 : 12}
              spacing={{ xs: 0.5, md: 0.5 }}
            >
              {columns?.lbl_total_amt?.column_visibility && (
                <Grid xs={4} sm={3} md={6} lg={3} sx={gridSx}>
                  <CustomTypography
                    label={columns?.lbl_total_amt?.column_display_name_1 ?? ""}
                    tooltip={columns?.lbl_total_amt?.column_tool_tip ?? ""}
                    value={amountSummary?.d_total_amount ?? 0.0}
                  ></CustomTypography>
                </Grid>
              )}

              {columns?.lbl_total_disc?.column_visibility && (
                <Grid xs={4} sm={3} md={6} lg={3} sx={gridSx}>
                  <CustomTypography
                    label={columns?.lbl_total_disc?.column_display_name_1 ?? ""}
                    tooltip={columns?.lbl_total_disc?.column_tool_tip ?? ""}
                    value={amountSummary?.d_total_discount ?? 0.0}
                  ></CustomTypography>
                </Grid>
              )}

              {columns?.lbl_ro?.column_visibility && (
                <Grid xs={4} sm={3} md={6} lg={3} sx={gridSx}>
                  <CustomTypography
                    label={columns?.lbl_ro?.column_display_name_1 ?? ""}
                    sxLabel={{
                      minWidth: "unset",
                    }}
                    tooltip={columns?.lbl_ro?.column_tool_tip ?? ""}
                    value={amountSummary?.d_round_off ?? 0.0}
                  ></CustomTypography>
                </Grid>
              )}

              {columns?.lbl_payable_amt?.column_visibility && (
                <Grid xs={4} sm={3} md={6} lg={3} sx={gridSx}>
                  <CustomTypography
                    label={
                      columns?.lbl_payable_amt?.column_display_name_1 ?? ""
                    }
                    tooltip={columns?.lbl_payable_amt?.column_tool_tip ?? ""}
                    value={amountSummary?.d_payable_amount ?? 0.0}
                  ></CustomTypography>
                </Grid>
              )}

              {columns?.lbl_tax_plus?.column_visibility && (
                <Grid xs={4} sm={3} md={6} lg={3} sx={gridSx}>
                  <CustomTypography
                    label={columns?.lbl_tax_plus?.column_display_name_1 ?? ""}
                    tooltip={columns?.lbl_tax_plus?.column_tool_tip ?? ""}
                    value={amountSummary?.d_tax_amount ?? 0.0}
                  ></CustomTypography>
                </Grid>
              )}

              {columns?.lbl_after_discount?.column_visibility && (
                <Grid xs={4} sm={3} md={6} lg={3} sx={gridSx}>
                  <CustomTypography
                    label={
                      columns?.lbl_after_discount?.column_display_name_1 ?? ""
                    }
                    tooltip={columns?.lbl_after_discount?.column_tool_tip ?? ""}
                    value={amountSummary?.d_after_discount ?? 0.0}
                    sxLabel={{ minWidth: "75px" }}
                  ></CustomTypography>
                </Grid>
              )}


              {columns?.lbl_return_amt?.column_visibility && (
                <Grid xs={4} sm={3} md={6} lg={3} sx={gridSx}>
                  <CustomTypography
                    label={columns?.lbl_return_amt?.column_display_name_1 ?? ""}
                    tooltip={columns?.lbl_return_amt?.column_tool_tip ?? ""}
                    value={amountSummary?.d_return_amount ?? 0.0}
                  ></CustomTypography>
                </Grid>
              )}


              {columns?.lbl_paid_amt?.column_visibility && (
                <Grid xs={4} sm={3} md={6} lg={3} sx={gridSx}>
                  <CustomTypography
                    label={columns?.lbl_paid_amt?.column_display_name_1 ?? ""}
                    tooltip={columns?.lbl_paid_amt?.column_tool_tip ?? ""}
                    value={amountSummary?.d_paid_amount ?? 0.0}
                  ></CustomTypography>
                </Grid>
              )}
              {columns?.lbl_charge_plus?.column_visibility && (
                <Grid xs={4} sm={3} md={6} lg={3} sx={gridSx}>
                  <CustomTypography
                    label={
                      columns?.lbl_charge_plus?.column_display_name_1 ?? ""
                    }
                    tooltip={columns?.lbl_charge_plus?.column_tool_tip ?? ""}
                    value={amountSummary?.d_charge ?? 0.0}
                  ></CustomTypography>
                </Grid>
              )}

              {columns?.lbl_billing_amt?.column_visibility && (
                <Grid xs={4} sm={3} md={6} lg={3} sx={gridSx}>
                  <CustomTypography
                    label={
                      columns?.lbl_billing_amt?.column_display_name_1 ?? ""
                    }
                    tooltip={columns?.lbl_billing_amt?.column_tool_tip ?? ""}
                    value={amountSummary?.d_billing_amount ?? 0.0}
                    sxLabel={{ minWidth: "56px" }}
                  ></CustomTypography>
                </Grid>
              )}



              {columns?.lbl_dues_amt?.column_visibility && (
                <React.Fragment>
                  <Grid xs={4} sm={3} md={6} lg={3} sx={{
                    display: {
                      xs: "none",
                      sm: "none",
                      md: "none",
                      lg: "block",
                    },
                  }} />
                  <Grid xs={4} sm={3} md={6} lg={3} sx={gridSx}>
                    <CustomTypography
                      label={columns?.lbl_dues_amt?.column_display_name_1 ?? ""}
                      tooltip={columns?.lbl_dues_amt?.column_tool_tip ?? ""}
                      value={amountSummary?.d_dues_amount ?? 0.0}
                      sxLabel={{ minWidth: "56px" }}
                    ></CustomTypography>
                  </Grid>
                </React.Fragment>
              )}
            </Grid>

            {(billType === "IPD") && (
              <React.Fragment>
                <Grid xs={12} sx={{
                  marginBottom: "10px",
                  marginTop: '10px'
                }}>
                  <Divider />
                </Grid>

                <Grid xs={12} sx={{
                  '& .MuiGrid-root': {
                    display: "flex", justifyContent: "center"
                  }
                  , display: "flex", justifyContent: "flex-end"
                }}>

                  <Stack direction={'row'} spacing={0.7}>
                    {is_view_bill_visible === true && (
                      <Button onClick={onHandleViewBillClick} sx={{
                        minWidth: "76px"
                      }}>
                        {columns?.btn_view_bill?.column_display_name_1}
                      </Button>

                    )}

                    {is_sponsor_details_visible === true && (
                      <Button onClick={onHandleSponsorClick}
                        sx={{
                          minWidth: "120px"
                        }}
                      >
                        Sponsor Details
                      </Button>

                    )}

                    {is_finalize_bill_visible === true && (
                      <Button onClick={onHandlefinalizeBillClick}
                        sx={{
                          minWidth: "105px"
                        }}
                      >Finalize Bill</Button>
                    )}
                  </Stack>



                </Grid>
              </React.Fragment>
            )}

            {/* <Grid xs={12} display="flex" justifyContent={'center'}>
              <Stack direction={"row"} spacing={1} alignSelf={"center"}>
                {/* {columns?.btn_receipt_return_details?.column_visibility && (
                  <Button>
                    {columns?.btn_receipt_return_details?.column_display_name_1}
                  </Button>
                )} 

                {columns?.btn_view_bill?.column_visibility &&
                  billType === "IPD" && (
                    
                  )}

                
              </Stack>
            </Grid> */}
          </Grid>
        </LayoutSet1>
      </FormProvider>
      {segmentProperties?.isOverallDiscountPopupVisible && (
        <Bms_billing_overall_discount
          onClose={(isApply?: boolean) => {
            setSegmnetProperties((prev) => ({
              ...prev,
              isOverallDiscountPopupVisible: false,
              rawData: []
            }));

            if (isApply) {
              setIsSavedItemEdited(true);
            }
          }}
          billdetails={billdetails}
          patientTempDetail={patientTempDetail as IPatientRegDetailsTem1}
          rawData={segmentProperties?.rawData}
        ></Bms_billing_overall_discount>
      )}

      {segmentProperties?.isDeptWiseDiscPopupVisible && (
        <Bms_billing_department_wise_discount
          onClose={(isApply?: boolean) => {
            setSegmnetProperties((prev) => ({
              ...prev,
              isDeptWiseDiscPopupVisible: false,
            }));

            if (isApply) {
              setIsSavedItemEdited(true);
            }

          }}
          billdetails={billdetails}
          patientTempDetail={patientTempDetail as IPatientRegDetailsTem1}
          rawData={segmentProperties?.rawData}
        ></Bms_billing_department_wise_discount>
      )}

      {segmentProperties?.isMoneyReceiptPopupVisible && (

        <Modal open={true} onClose={onHandleCloseMoneyReceipt}
          sx={{
            '& .ToolBarContainer': {
              borderRadius: '10px 10px 0 0'
            }
          }}
        >

          <ModalDialog
            size="sm"
            sx={{
              ...mobileModelCSS, ":root": {
                "--Card-padding": "0px",
              }
            }}
          >
            <Bms_billing_money_receipt
              onHandleClose={onHandleCloseMoneyReceipt}
              defaultData={segmentProperties?.defaultData}
              onHandleSubmit={onHandleSubmit}
              selectedData={selectedReceipt ?? []}
            ></Bms_billing_money_receipt>
          </ModalDialog>

        </Modal>


      )}
    </React.Fragment>
  );
};

export default React.memo(Bms_billing_amount_sgm);
Bms_billing_amount_sgm.displayName = "Bms_billing_amount_sgm";
CustomTypography.displayName = "CustomTypography";




