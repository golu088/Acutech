"use client";
import * as React from "react";
import {
  Tab,
  TabList,
  Tabs,
  tabClasses,
  TabPanel,
  Stack,
  Grid,
  Option,
  Button,
  Box,
} from "@mui/joy";
import TextAreaRF from "@acutech_lib/TextAreaRF";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import InputRF from "@acutech_lib/InputRF";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import SwitchRF from "@acutech_lib/SwitchRF";
import SelectRF from "@acutech_lib/SelectRF";
import { iconSize_15px } from "@acutech_appearance/iconSize";
import { useQuery } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { GetCommonValueEP } from "@acutech_WEP_GLOBAL/FMS/fms_commonsWEB/fms_commons";
import { GetCommonValueEP as GetCommonValueSYMEP } from "@acutech_WEP_GLOBAL/SYM/sym_commonWEB/sym_commonWEB";
import {
  GetCommonValueEP as GetCommonValuePUSEP,
  GetPaymentModesEP,
} from "@acutech_WEP_GLOBAL/PUS/pus_commonsWEB/pus_commons";
import { GetQuickCodesEP } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/sym_quick_codesWEB";
import {
  ISupplierFormColumnDetails,
  ISupplierFormTabDetails,
} from "./ISupplier_from_section";
import { Edit } from "@mui/icons-material";
import { IAccountCombinationDetailsDefault } from "@acutech_modules/FMS/fms_account_combinations/Ifms_account_combinations_section";
import Fms_account_combination_popup_segment, {
  IData,
} from "@acutech_modules/FMS/fms_account_combinations/fms_account_combination_popup_segment";
import { useSupplierSection } from "./pus_supplier_form_section_store";
import Loader2 from "../../../../_Layouts/Loader2";
import dynamic from "next/dynamic";
import { Loader } from "@acutech_modules/HCS/hcs_patient_edischarge_summary/hcs_patient_edischarge_summary_section";
import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import { useMediaQuery } from "@mui/material";
import * as allVs from "@acutech_utils/validationSchema";
import ClickAwayListener from "react-click-away-listener";
import {
  IlocationListTab,
  ITermNotes,
} from "./pus_supplier_location_tabs_segment";
import Pus_supplier_location_term_segment from "./pus_supplier_location_term_segment";
import { MutableRefObject } from "react";

// import { useMediaQuery } from '@mui/material';
type AdditionalFieldType =
  | "LIABILITYACCOUNT"
  | "ADVANCEACCOUNT"
  | "ACCOUNTDESCRIPTION"
  | "TAX_REG_NO"
  | "PAYABLETAXCODE"
  | "MAX_INVOINCE_AMT"
  | "PO_APPROVE_MIN_AMT"
  | "MAX_PO_AMOUNT_LIMIT"
  | "SHIP_US_LOCATION"
  | "PAYMENT_US_LOCATION"
  | "PO_WITHOUT_QUOTATION"
  | "DESCRIPTION"
  | "ZIP"
  | "REFERENCENO"
  | "URL"
  | "GST"
  | "AUTHORIZEDNAME"
  | "BLANKET_PO_ALLOWED"
  | "PO_APPROVAL_REQUIRED"
  | "INVOICE_WITHOUT_PO"
  | "PAY_GROUP"
  | "PAYMENT_TERM"
  | "TERM_DATE_BASIS"
  | "DEFAULT_PAYMENT_METHOD"
  | "BANK_CHARGE_BEARER"
  | "HOLD_PAYMENT_FOR_UNMATCHED_INVOICE"
  | "ADVANCE_PAYMENT_ALLOWED"
  | "ALL_PAYMENT_HOLD_FLAG"
  | "PAYMENT_HOLD_REASON"
  | "INVOICE_MATCH_OPTION"
  | "OVER_RECEIPT%"
  | "OVER_RECEIPT_DAYS"
  | "UNDER_RECEIPT%"
  | "UNDER_RECEIPT_DAYS";

interface IProps {
  handleOnChildTabChange: (
    event: React.SyntheticEvent | null,
    newValue: number | string | null
  ) => Promise<{
    isValidated: boolean;
  }>;
  tabIndex: string | number | null | undefined;
  termNotesRef: React.RefObject<ITermNotes | null>;
  cIndex: number;
  handleOnTermConditionTabChange: (
    event: React.SyntheticEvent | null,
    newValue: number | string | null
  ) => Promise<false | undefined>;
  locationData: IlocationListTab;
  pIndex: number;
  isLoading: boolean;
  tab_supplier_location_info?: ISupplierFormTabDetails | undefined;
  columns?: ISupplierFormColumnDetails;
}
interface ISipplierTerm {
  label: string;
  description: string;
  editable: boolean;
}
export interface ISupplierLocationTermDefault {
  txt_liability_account?: string | number | undefined;
  txt_advance_account?: string | number | undefined;
  ddl_liability_account_id?: number;
  ddl_advance_account_id?: number;
  ddl_account_description?: number;
  txt_account_description?: string | undefined;
  txt_tax_reg_no?: number | null | undefined;
  ddl_payable_tax_code_id?: number | null | undefined;
  txt_max_invoice_amount?: number | null | undefined;
  txt_po_approval_minimum_amount?: number | null | undefined;
  txt_max_po_amount_limit?: number | null | undefined;
  ddl_default_ship_us_location_id?: number | null | undefined;
  ddl_default_payment_us_location_id?: number | null | undefined;
  swt_po_without_quotation?: boolean | undefined;
  swt_po_approval_required?: boolean | undefined;
  swt_blanket_po_is_allowed?: boolean | undefined;
  swt_invoice_without_po?: boolean | undefined;
  ddl_pay_group_id?: number | null | undefined;
  ddl_payment_term_id?: number | null | undefined;
  ddl_term_date_basis_id?: number | null | undefined;
  ddl_default_payment_method_id?: number | null | undefined;
  ddl_bank_charge_bearer_id?: number | null | undefined;
  swt_advance_payment_allowed?: boolean | undefined;
  swt_hold_payment_for_unmatched_invoice?: boolean | undefined;
  swt_all_payment_hold_flag?: boolean | undefined;
  txt_payment_hold_reason?: string | undefined;
  ddl_invoice_match_option_id?: number | null | undefined;
  txt_over_receipt?: number | null | undefined;
  txt_over_receipt_days?: number | null | undefined;
  txt_under_receipt?: number | null | undefined;
  txt_under_receipt_days?: number | null | undefined;
}
const initValues: ISupplierLocationTermDefault = {
  // supplier_location_id: 0,
  // supplier_location_org_assignment_id: 0,
  txt_liability_account: "",
  txt_advance_account: "",
  txt_account_description: "",
  ddl_liability_account_id: 0,
  ddl_advance_account_id: 0,
  ddl_account_description: 0,
  txt_tax_reg_no: null,
  ddl_payable_tax_code_id: null,
  txt_max_invoice_amount: null,
  txt_po_approval_minimum_amount: null,
  txt_max_po_amount_limit: null,
  ddl_default_ship_us_location_id: null,
  ddl_default_payment_us_location_id: null,
  swt_po_without_quotation: false,
  swt_po_approval_required: false,
  swt_blanket_po_is_allowed: false,
  swt_invoice_without_po: false,
  ddl_pay_group_id: null,
  ddl_payment_term_id: null,
  ddl_term_date_basis_id: null,
  ddl_default_payment_method_id: null,
  ddl_bank_charge_bearer_id: null,
  swt_advance_payment_allowed: false,
  swt_hold_payment_for_unmatched_invoice: false,
  swt_all_payment_hold_flag: false,
  txt_payment_hold_reason: "",
  ddl_invoice_match_option_id: null,
  txt_over_receipt: null,
  txt_over_receipt_days: null,
  txt_under_receipt: null,
  txt_under_receipt_days: null,
  // term_type: 0,
  // default_display_on_print: false,
  // effective_from: '',
  // effective_to: ''
};

const Pus_supplier_location_term_and_conditions_segment = ({
  ref,
  ...props
}: IProps & {
  ref: React.RefObject<unknown>;
}) => {
  const isXs = useMediaQuery("(max-width:575.98px)");
  const isSm = useMediaQuery("(min-width:576px) and (max-width:767.98px)");
  const isMd = useMediaQuery("(min-width:768px) and (max-width:1024.98px)");
  const isLg = useMediaQuery("(min-width:1025px) and (max-width:1199.98px)");
  const isXl = useMediaQuery("(min-width:1200px)");
  const width = isXs
    ? "98%"
    : isSm
    ? "100%"
    : isMd
    ? "90%"
    : isLg || isXl
    ? "75%"
    : "auto";

  var istab = true;
  if (width == "98%") {
    istab = false;
  }
  const pIndex = props?.pIndex;

  const columns = props?.columns;
  const formMethods = useForm({
    defaultValues: initValues,
  });
  const {
    getValues,
    reset,
    handleSubmit,
    getFieldState,
    watch,
    register,
    setFocus,
    setValue,
    formState: { isValid: fromIsValid },
  } = formMethods;

  const {
    isLoading: isliabilityAccountLoading,
    error: GetliabilityAccountError,
    data: liabilityAccount,
    isFetching: isliabilityAccountFetching,
  } = useQuery({
    queryKey: ["liabilityAccount"],
    queryFn: async () => {
      return await GetCommonValueEP("ACCOUNT_COMBINATIONS", true);
    },
  });
  const {
    isLoading: isPayableTaxCodeLoading,
    error: GetPayableTaxCodeError,
    data: PayableTaxCode,
    isFetching: isPayableTaxCodeFetching,
  } = useQuery({
    queryKey: ["PayableTaxCode"],
    queryFn: async () => {
      return await GetCommonValueEP("PAYABLE_TAX", true);
    },
  });
  const {
    isLoading: isDefaultShipUsLocationLoading,
    error: DefaultShipUsLocationError,
    data: DefaultShipUsLocation,
    isFetching: isDefaultShipUsLocationFetching,
  } = useQuery({
    queryKey: ["DefaultShipUsLocation"],
    queryFn: async () => {
      return await GetCommonValueSYMEP("LOCATION");
    },
  });
  const {
    isLoading: isPayGroupLoading,
    error: PayGroupError,
    data: PayGroup,
    isFetching: isPayGroupFetching,
  } = useQuery({
    queryKey: ["PayGroupKey"],
    queryFn: async () => {
      return await GetCommonValuePUSEP("PAY_GROUP", true);
    },
  });
  const {
    isLoading: isPaymentTermLoading,
    error: PaymentTermError,
    data: PaymentTerm,
    isFetching: isPaymentTermFetching,
  } = useQuery({
    queryKey: ["PaymentTerm"],
    queryFn: async () => {
      return await GetCommonValuePUSEP("PAYMENT_TERM", true);
    },
  });
  const {
    isLoading: isTermDateBasisLoading,
    error: TermDateBasisError,
    data: TermDateBasis,
    isFetching: isTermDateBasisFetching,
  } = useQuery({
    queryKey: ["TermDateBasis"],
    queryFn: async () => {
      return await GetQuickCodesEP("TERM_DATE_BASIS_TYPE", true, 5, 1);
    },
  });
  console.log("TermDateBasis", TermDateBasis?.data);

  const {
    isLoading: isBankChargeBearerLoading,
    error: BankChargeBearerError,
    data: BankChargeBearer,
    isFetching: isBankChargeBearerFetching,
  } = useQuery({
    queryKey: ["BankChargeBearer"],
    queryFn: async () => {
      return await GetQuickCodesEP("BANK CHARGE BEARER TYPE", true, 5, 1);
    },
  });
  const {
    isLoading: InvoiceMatchOptionLoading,
    error: InvoiceMatchOptionError,
    data: InvoiceMatchOption,
    isFetching: InvoiceMatchOptionFetching,
  } = useQuery({
    queryKey: ["InvoiceMatchOption"],
    queryFn: async () => {
      return await GetQuickCodesEP("INVOICE_MATCH_OPTION", true, 5, 1);
    },
  });
  const {
    isLoading: isGetPaymentModesLoading,
    error: GetPaymentModesError,
    data: GetPaymentModes,
    isFetching: isGetPaymentModesFetching,
  } = useQuery({
    queryKey: ["GetPaymentModes"],
    queryFn: async () => {
      return await GetPaymentModesEP(true);
    },
  });
  // React.useImperativeHandle(
  //     ref,
  //     () => ({
  //         getData: async () => {
  //             var param = { data: initValues, isValidated: false };
  //             await handleSubmit(
  //                 (param1: ISupplierLocationTermDefault) => {
  //                     param = {
  //                         data: param1,
  //                         isValidated: true
  //                     }
  //                 },
  //                 (param: FieldErrors<ISupplierLocationTermDefault>) => {
  //                     const fieldError = Object.keys(param)[0] as unknown as ISupplierLocationTermDefault;
  //                     const eProperty = fieldError as unknown as keyof FieldErrors<ISupplierLocationTermDefault>;
  //                     toast.error(param[eProperty]?.message);
  //                 }
  //             )();
  //             return param;
  //         },
  //         clearAll: async () => {
  //             reset({ ...initValues })
  //         }
  //     }),
  //     [props.handleOnTermConditionTabChange]
  // );

  // React.useEffect(() => {
  //     if (props?.termData) {
  //         const vTerm: ISupplierLocationTermDefault = props?.termData
  //         reset(vTerm)
  //     }
  // }, [props?.termData])
  React.useImperativeHandle(
    ref,
    () => ({
      getData: async () => {
        var param = { data: initValues, isValidated: false };
        let valid = false;
        await handleSubmit(
          (param1: ISupplierLocationTermDefault) => {
            param = {
              data: param1,
              isValidated: true,
            };
          },
          (param: FieldErrors<ISupplierLocationTermDefault>) => {
            valid = true;
            const fieldError = (Object.keys(
              param
            )[0] as unknown) as ISupplierLocationTermDefault;
            const eProperty = (fieldError as unknown) as keyof FieldErrors<
              ISupplierLocationTermDefault
            >;
            toast.error(param[eProperty]?.message);
          }
        )();
        return { param, valid };
      },
      clearAll: async () => {
        reset({ ...initValues });
      },
    }),
    [props.handleOnTermConditionTabChange]
  );
  const [segmentCkProperties, setSegmentCkProperties] = React.useState<{
    isCkEditorLoaded: boolean;
  }>({
    isCkEditorLoaded: false,
  });
  const [segmentProperties, setSegmentProperties] = React.useState({
    isRevenueModelShow: false,
    isReceivableModelShow: false,
    popup_flag: "",
    modal_flag: "",
  });

  const handleLiabilityEditClick = () => {
    setSegmentProperties({
      ...segmentProperties,
      isRevenueModelShow: true,
      popup_flag: "Liabilities",
    });
  };

  const handleAdvanceAccountEditClick = () => {
    setSegmentProperties({
      ...segmentProperties,
      isReceivableModelShow: true,
      popup_flag: "Assets",
    });
  };

  const onHandlePopupClose = React.useCallback(() => {
    setSegmentProperties({
      ...segmentProperties,
      isRevenueModelShow: false,
      isReceivableModelShow: false,
    });
  }, [
    segmentProperties.isReceivableModelShow,
    segmentProperties.isRevenueModelShow,
  ]);

  const accountComSelectedData = React.useCallback(
    (flag?: string, data?: IData | undefined) => {
      if (flag === "Liabilities") {
        setValue(
          "txt_liability_account",
          data?.param[0].account_combination_name
        );
        setValue(
          "ddl_liability_account_id",
          data?.param[0].account_combination_id
        );
      }
      if (flag === "Assets") {
        setValue(
          "txt_advance_account",
          data?.param[0].account_combination_name
        );
        setValue(
          "ddl_advance_account_id",
          data?.param[0].account_combination_id
        );
      }
    },
    []
  );
  const supplierSectionStore = useSupplierSection();

  const fieldValidations = React.useCallback(
    (Flag: AdditionalFieldType) => {
      const defaultReturn = undefined;
      switch (Flag) {
        case "LIABILITYACCOUNT": {
          return columns?.ddl_country_id?.column_visibility
            ? {
                ...allVs[
                  columns?.ddl_country_id
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.ddl_country_id?.column_display_name_1,
                  columns?.ddl_country_id?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "ADVANCEACCOUNT": {
          return columns?.ddl_state_id?.column_visibility
            ? {
                ...allVs[
                  columns?.ddl_state_id
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.ddl_state_id?.column_display_name_1,
                  columns?.ddl_state_id?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "ACCOUNTDESCRIPTION": {
          return columns?.ddl_district_id?.column_visibility
            ? {
                ...allVs[
                  columns?.ddl_district_id
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.ddl_district_id?.column_display_name_1,
                  columns?.ddl_district_id?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "TAX_REG_NO": {
          return columns?.ddl_location_city_id?.column_visibility
            ? {
                ...allVs[
                  columns?.ddl_location_city_id
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.ddl_location_city_id?.column_display_name_1,
                  columns?.ddl_location_city_id?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "PAYABLETAXCODE": {
          return columns?.txt_location_name?.column_visibility
            ? {
                ...allVs[
                  columns?.txt_location_name
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_location_name?.column_display_name_1,
                  columns?.txt_location_name?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "MAX_INVOINCE_AMT": {
          return columns?.swt_is_primary?.column_visibility
            ? {
                ...allVs[
                  columns?.swt_is_primary
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.swt_is_primary?.column_display_name_1,
                  columns?.swt_is_primary?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "PO_APPROVE_MIN_AMT": {
          return columns?.swt_status?.column_visibility
            ? {
                ...allVs[
                  columns?.swt_status
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.swt_status?.column_display_name_1,
                  columns?.swt_status?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "MAX_PO_AMOUNT_LIMIT": {
          return columns?.txt_address_line_one?.column_visibility
            ? {
                ...allVs[
                  columns?.txt_address_line_one
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_address_line_one?.column_display_name_1,
                  columns?.txt_address_line_one?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "SHIP_US_LOCATION": {
          return columns?.txt_address_line_two?.column_visibility
            ? {
                ...allVs[
                  columns?.txt_address_line_two
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_address_line_two?.column_display_name_1,
                  columns?.txt_address_line_two?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "PAYMENT_US_LOCATION": {
          return columns?.txt_address_line_three?.column_visibility
            ? {
                ...allVs[
                  columns?.txt_address_line_three
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_address_line_three?.column_display_name_1,
                  columns?.txt_address_line_three?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "PO_WITHOUT_QUOTATION": {
          return columns?.txt_address_line_four?.column_visibility
            ? {
                ...allVs[
                  columns?.txt_address_line_four
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_address_line_four?.column_display_name_1,
                  columns?.txt_address_line_four?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "BLANKET_PO_ALLOWED": {
          return columns?.txt_description?.column_visibility
            ? {
                ...allVs[
                  columns?.txt_description
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_description?.column_display_name_1,
                  columns?.txt_description?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "PO_APPROVAL_REQUIRED": {
          return columns?.txt_location_zip?.column_visibility
            ? {
                ...allVs[
                  columns?.txt_location_zip
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_location_zip?.column_display_name_1,
                  columns?.txt_location_zip?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "INVOICE_WITHOUT_PO": {
          return columns?.txt_location_reference?.column_visibility
            ? {
                ...allVs[
                  columns?.txt_location_reference
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_location_reference?.column_display_name_1,
                  columns?.txt_location_reference?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "PAY_GROUP": {
          return columns?.txt_url?.column_visibility
            ? {
                ...allVs[
                  columns?.txt_url
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_url?.column_display_name_1,
                  columns?.txt_url?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "PAYMENT_TERM": {
          return columns?.txt_gst?.column_visibility
            ? {
                ...allVs[
                  columns?.txt_gst
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_gst?.column_display_name_1,
                  columns?.txt_gst?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "TERM_DATE_BASIS": {
          return columns?.txt_authorized_name?.column_visibility
            ? {
                ...allVs[
                  columns?.txt_authorized_name
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_authorized_name?.column_display_name_1,
                  columns?.txt_authorized_name?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "DEFAULT_PAYMENT_METHOD": {
          return columns?.txt_contact_number?.column_visibility
            ? {
                ...allVs[
                  columns?.txt_contact_number
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_contact_number?.column_display_name_1,
                  columns?.txt_contact_number?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "BANK_CHARGE_BEARER": {
          return columns?.atc_business_purpose?.column_visibility
            ? {
                ...allVs[
                  columns?.atc_business_purpose
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.atc_business_purpose?.column_display_name_1,
                  columns?.atc_business_purpose?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "HOLD_PAYMENT_FOR_UNMATCHED_INVOICE": {
          return columns?.atc_business_purpose?.column_visibility
            ? {
                ...allVs[
                  columns?.atc_business_purpose
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.atc_business_purpose?.column_display_name_1,
                  columns?.atc_business_purpose?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "ADVANCE_PAYMENT_ALLOWED": {
          return columns?.atc_business_purpose?.column_visibility
            ? {
                ...allVs[
                  columns?.atc_business_purpose
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.atc_business_purpose?.column_display_name_1,
                  columns?.atc_business_purpose?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "ALL_PAYMENT_HOLD_FLAG": {
          return columns?.atc_business_purpose?.column_visibility
            ? {
                ...allVs[
                  columns?.atc_business_purpose
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.atc_business_purpose?.column_display_name_1,
                  columns?.atc_business_purpose?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "PAYMENT_HOLD_REASON": {
          return columns?.atc_business_purpose?.column_visibility
            ? {
                ...allVs[
                  columns?.atc_business_purpose
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.atc_business_purpose?.column_display_name_1,
                  columns?.atc_business_purpose?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "INVOICE_MATCH_OPTION": {
          return columns?.atc_business_purpose?.column_visibility
            ? {
                ...allVs[
                  columns?.atc_business_purpose
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.atc_business_purpose?.column_display_name_1,
                  columns?.atc_business_purpose?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "OVER_RECEIPT%": {
          return columns?.txt_over_receipt?.column_visibility
            ? {
                ...allVs[
                  columns?.txt_over_receipt
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_over_receipt?.column_display_name_1,
                  columns?.txt_over_receipt?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "OVER_RECEIPT_DAYS": {
          return columns?.txt_over_receipt_days?.column_visibility
            ? {
                ...allVs[
                  columns?.txt_over_receipt_days
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_over_receipt_days?.column_display_name_1,
                  columns?.txt_over_receipt_days?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "UNDER_RECEIPT%": {
          return columns?.txt_under_receipt?.column_visibility
            ? {
                ...allVs[
                  columns?.txt_under_receipt
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_under_receipt?.column_display_name_1,
                  columns?.txt_under_receipt?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "UNDER_RECEIPT_DAYS": {
          return columns?.txt_under_receipt_days?.column_visibility
            ? {
                ...allVs[
                  columns?.txt_under_receipt_days
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_under_receipt_days?.column_display_name_1,
                  columns?.txt_under_receipt_days?.column_not_null
                ),
              }
            : defaultReturn;
        }
      }
    },
    [columns]
  );
  React.useEffect(() => {
    // if (props?.termData) {
    //     const vTerm: ISupplierLocationTermDefault = props?.termData
    //     supplierSectionStore.setLocationList(pIndex, vTerm)
    // }
    if (props.locationData && props.locationData?.reference_id) {
      const storeLocationTab = supplierSectionStore.getTermListByIndex(pIndex);
      console.log("props.locationData>>>>", storeLocationTab);
      if (storeLocationTab) {
        setFocus("txt_liability_account");
        reset({ ...storeLocationTab });
      }
    }
  }, [props.locationData?.reference_id, props.cIndex]);
  const onClickAway = async () => {
    React.startTransition(() => {
      const vValues = getValues();
      supplierSectionStore.setLocationList(pIndex, 0, vValues);
    });
  };
  const [selectedTabProperty, setSelectedTabProperty] = React.useState({
    tab_index: 0,
  });
  const handleOnLTabChange = React.useCallback(
    (event: React.SyntheticEvent | null, newValue: number | string | null) => {
      setSelectedTabProperty({
        tab_index: Number(newValue),
      });
    },
    []
  );
  return (
    <FormProvider {...formMethods}>
      <ClickAwayListener onClickAway={onClickAway}>
        <Box>
          <Loader2
            sx={{ display: Boolean(props.isLoading) ? "flex" : "none" }}
            msg={`Loading ${props.locationData?.txt_location_name}'s data ..`}
          ></Loader2>
          <Grid
            sx={{ visibility: Boolean(props.isLoading) ? "hidden" : "visible" }}
          >
            <Tabs
              onChange={props?.handleOnTermConditionTabChange}
              // aria-label="tabs"
              defaultValue={0}
              // sx={{ marginTop: '20px' }}
              variant="outlined"
              aria-label="Pricing plan"
              orientation={istab ? "horizontal" : "vertical"}
              value={props?.tabIndex}
              // sx={{
              //     borderRadius: 'lg',
              //     boxShadow: 'sm',
              //     overflow: 'auto',
              // }}
            >
              <TabList
                variant="soft"
                sx={{
                  [`& .${tabClasses.root}`]: {
                    '&[aria-selected="true"]': {
                      bgcolor: "background.surface",
                      borderColor: "divider",
                      "&::before": {
                        content: '""',
                        display: "block",
                        position: "absolute",
                        height: 2,
                        bottom: -2,
                        left: 0,
                        right: 0,
                        bgcolor: "background.surface",
                      },
                    },
                  },
                }}
              >
                {columns?.lbl_accounts?.column_visibility && (
                  <Grid>
                    <Tab
                      indicatorPlacement="top"
                      name="tab_accounts"
                      sx={{ order: columns?.lbl_accounts?.column_sequence_no }}
                    >
                      {columns?.lbl_accounts?.column_display_name_1}
                    </Tab>
                  </Grid>
                )}
                {columns?.lbl_tax?.column_visibility && (
                  <Grid>
                    <Tab
                      indicatorPlacement="top"
                      name="tab_tax"
                      sx={{ order: columns?.lbl_tax?.column_sequence_no }}
                    >
                      {columns?.lbl_tax?.column_display_name_1}
                    </Tab>
                  </Grid>
                )}
                {columns?.lbl_purchasing?.column_visibility && (
                  <Grid>
                    <Tab
                      indicatorPlacement="top"
                      name="tab_purchasing"
                      sx={{
                        order: columns?.lbl_purchasing?.column_sequence_no,
                      }}
                    >
                      {columns?.lbl_purchasing.column_display_name_1}
                    </Tab>
                  </Grid>
                )}
                {columns?.lbl_payment?.column_visibility && (
                  <Grid>
                    <Tab
                      indicatorPlacement="top"
                      name="tab_payment"
                      sx={{ order: columns?.lbl_payment?.column_sequence_no }}
                    >
                      {columns?.lbl_payment?.column_display_name_1}
                    </Tab>
                  </Grid>
                )}
                {columns?.lbl_receipt?.column_visibility && (
                  <Grid>
                    <Tab
                      indicatorPlacement="top"
                      name="tab_receipt"
                      sx={{ order: columns?.lbl_receipt?.column_sequence_no }}
                    >
                      {columns?.lbl_receipt?.column_display_name_1}
                    </Tab>
                  </Grid>
                )}
                {columns?.lbl_terms?.column_visibility && (
                  <Grid>
                    <Tab
                      indicatorPlacement="top"
                      name="tab_term"
                      sx={{ order: columns?.lbl_terms?.column_sequence_no }}
                    >
                      {columns?.lbl_terms?.column_display_name_1}
                    </Tab>
                  </Grid>
                )}
              </TabList>
              <TabPanel value={0}>
                <Grid container sx={containerSpacing2CSS}>
                  {columns?.txt_liability_account?.column_visibility && (
                    <Grid
                      md={6}
                      xs={12}
                      sm={6}
                      sx={{
                        order:
                          columns?.txt_liability_account?.column_sequence_no,
                      }}
                    >
                      <InputRF
                        name="txt_liability_account"
                        label={
                          columns?.txt_liability_account?.column_display_name_1
                        }
                        slotProps={{
                          input: { disabled: true },
                        }}
                        title={
                          columns?.txt_liability_account?.column_tool_tip ?? ""
                        }
                        endDecorator={
                          <Button
                            sx={{
                              minHeight: "1.6rem",
                              width: "30px",
                            }}
                            onClick={handleLiabilityEditClick}
                            size="sm"
                          >
                            <Edit sx={{ ...iconSize_15px }} />
                          </Button>
                        }
                      ></InputRF>
                    </Grid>
                  )}
                  {columns?.txt_advance_account?.column_visibility && (
                    <Grid
                      md={6}
                      xs={12}
                      sm={6}
                      sx={{
                        order: columns?.txt_advance_account?.column_sequence_no,
                      }}
                    >
                      <InputRF
                        name="txt_advance_account"
                        label={
                          columns?.txt_advance_account?.column_display_name_1
                        }
                        slotProps={{
                          input: { disabled: true },
                        }}
                        title={
                          columns?.txt_advance_account?.column_tool_tip ?? ""
                        }
                        endDecorator={
                          <Button
                            sx={{
                              minHeight: "1.6rem",
                              width: "30px",
                            }}
                            onClick={handleAdvanceAccountEditClick}
                            size="sm"
                          >
                            <Edit sx={{ ...iconSize_15px }} />
                          </Button>
                        }
                      ></InputRF>
                    </Grid>
                  )}
                </Grid>
              </TabPanel>
              <TabPanel value={1}>
                <Grid container sx={containerSpacing2CSS}>
                  {columns?.txt_tax_reg_no?.column_visibility && (
                    <Grid
                      md={6}
                      xs={12}
                      sm={6}
                      sx={{
                        order: columns?.txt_tax_reg_no?.column_sequence_no,
                      }}
                    >
                      <InputRF
                        label={columns?.txt_tax_reg_no?.column_display_name_1}
                        name="txt_tax_reg_no"
                        autoComplete="off"
                        title={columns?.txt_tax_reg_no?.column_tool_tip ?? ""}
                      ></InputRF>
                    </Grid>
                  )}
                  {columns?.ddl_payable_tax_code_id?.column_visibility && (
                    <Grid
                      md={6}
                      xs={12}
                      sm={6}
                      sx={{
                        order:
                          columns?.ddl_payable_tax_code_id?.column_sequence_no,
                      }}
                    >
                      <SelectRF
                        name="ddl_payable_tax_code_id"
                        label={
                          columns?.ddl_payable_tax_code_id
                            ?.column_display_name_1
                        }
                        title={
                          columns?.ddl_payable_tax_code_id?.column_tool_tip ??
                          ""
                        }
                      >
                        {PayableTaxCode?.data?.map(
                          (data: { id: number; value: string }) => (
                            <Option key={data.id} value={data.id}>
                              {data.value}
                            </Option>
                          )
                        )}
                      </SelectRF>
                    </Grid>
                  )}
                </Grid>
              </TabPanel>
              <TabPanel value={2}>
                <Grid container sx={containerSpacing2CSS}>
                  {columns?.txt_max_invoice_amount?.column_visibility && (
                    <Grid
                      md={3}
                      xs={12}
                      sm={3}
                      sx={{
                        order:
                          columns?.txt_max_invoice_amount?.column_sequence_no,
                      }}
                    >
                      <InputRF
                        label={
                          columns?.txt_max_invoice_amount?.column_display_name_1
                        }
                        autoComplete="off"
                        thousand_separator
                        name="txt_max_invoice_amount"
                      ></InputRF>
                    </Grid>
                  )}
                  {columns?.txt_po_approval_minimum_amount
                    ?.column_visibility && (
                    <Grid
                      md={3}
                      xs={12}
                      sm={3}
                      sx={{
                        order:
                          columns?.txt_po_approval_minimum_amount
                            ?.column_sequence_no,
                      }}
                    >
                      <InputRF
                        label={
                          columns?.txt_po_approval_minimum_amount
                            ?.column_display_name_1
                        }
                        autoComplete="off"
                        thousand_separator
                        name="txt_po_approval_minimum_amount"
                      ></InputRF>
                    </Grid>
                  )}
                  {columns?.txt_max_po_amount_limit?.column_visibility && (
                    <Grid
                      md={3}
                      xs={12}
                      sm={3}
                      sx={{
                        order:
                          columns?.txt_max_po_amount_limit?.column_sequence_no,
                      }}
                    >
                      <InputRF
                        label={
                          columns?.txt_max_po_amount_limit
                            ?.column_display_name_1
                        }
                        autoComplete="off"
                        thousand_separator
                        name="txt_max_po_amount_limit"
                      ></InputRF>
                    </Grid>
                  )}
                  {columns?.ddl_default_ship_us_location_id
                    ?.column_visibility && (
                    <Grid
                      md={3}
                      xs={12}
                      sm={3}
                      sx={{
                        order:
                          columns?.ddl_default_ship_us_location_id
                            ?.column_sequence_no,
                      }}
                    >
                      <SelectRF
                        name="ddl_default_ship_us_location_id"
                        label={
                          columns?.ddl_default_ship_us_location_id
                            ?.column_display_name_1
                        }
                      >
                        {DefaultShipUsLocation?.data?.map(
                          (data: {
                            location_id: number;
                            location_code: string;
                          }) => (
                            <Option
                              key={data.location_id}
                              value={data.location_id}
                            >
                              {data.location_code}
                            </Option>
                          )
                        )}
                      </SelectRF>
                    </Grid>
                  )}
                  {columns?.ddl_default_payment_us_location_id
                    ?.column_visibility && (
                    <Grid
                      md={6}
                      xs={12}
                      sm={6}
                      sx={{
                        order:
                          columns?.ddl_default_payment_us_location_id
                            ?.column_sequence_no,
                      }}
                    >
                      <SelectRF
                        name="ddl_default_payment_us_location_id"
                        label={
                          columns?.ddl_default_payment_us_location_id
                            ?.column_display_name_1
                        }
                      >
                        {DefaultShipUsLocation?.data?.map(
                          (data: {
                            location_id: number;
                            location_code: string;
                          }) => (
                            <Option
                              key={data.location_id}
                              value={data.location_id ?? ""}
                            >
                              {data.location_code}
                            </Option>
                          )
                        )}
                      </SelectRF>
                    </Grid>
                  )}
                  {columns?.swt_po_without_quotation?.column_visibility && (
                    <Grid
                      sm={6}
                      xs={12}
                      md={6}
                      sx={{
                        marginTop: "13px",
                        justifyContent: "flex-end",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "flex-end",
                        order:
                          columns?.swt_po_without_quotation?.column_sequence_no,
                      }}
                    >
                      <Stack direction={"row"} spacing={1}>
                        <FormLabelAT>
                          {
                            columns?.swt_po_without_quotation
                              ?.column_display_name_1
                          }
                        </FormLabelAT>
                        <SwitchRF
                          size="sm"
                          name="swt_po_without_quotation"
                        ></SwitchRF>
                      </Stack>
                    </Grid>
                  )}
                  {columns?.swt_po_approval_required?.column_visibility && (
                    <Grid
                      sm={6}
                      xs={12}
                      md={6}
                      sx={{
                        marginTop: "13px",
                        order:
                          columns?.swt_po_approval_required?.column_sequence_no,
                      }}
                    >
                      <Stack direction={"row"} spacing={1}>
                        <FormLabelAT>
                          {
                            columns?.swt_po_approval_required
                              ?.column_display_name_1
                          }
                        </FormLabelAT>
                        <SwitchRF
                          size="sm"
                          name="swt_po_approval_required"
                        ></SwitchRF>
                      </Stack>
                    </Grid>
                  )}
                  {columns?.swt_blanket_po_is_allowed?.column_visibility && (
                    <Grid
                      sm={6}
                      xs={12}
                      md={6}
                      sx={{
                        marginTop: "13px",
                        justifyContent: "flex-end",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "flex-end",
                        order:
                          columns?.swt_blanket_po_is_allowed
                            ?.column_sequence_no,
                      }}
                    >
                      <Stack direction={"row"} spacing={1}>
                        <FormLabelAT>
                          {
                            columns?.swt_blanket_po_is_allowed
                              ?.column_display_name_1
                          }
                        </FormLabelAT>
                        <SwitchRF
                          size="sm"
                          name="swt_blanket_po_is_allowed"
                        ></SwitchRF>
                      </Stack>
                    </Grid>
                  )}
                  {columns?.swt_invoice_without_po?.column_visibility && (
                    <Grid
                      sm={6}
                      xs={12}
                      md={6}
                      sx={{
                        marginTop: "13px",
                        order:
                          columns?.swt_invoice_without_po?.column_sequence_no,
                      }}
                    >
                      <Stack direction={"row"} spacing={1}>
                        <FormLabelAT>
                          {
                            columns?.swt_invoice_without_po
                              ?.column_display_name_1
                          }
                        </FormLabelAT>
                        <SwitchRF
                          size="sm"
                          name="swt_invoice_without_po"
                        ></SwitchRF>
                      </Stack>
                    </Grid>
                  )}
                </Grid>
              </TabPanel>
              <TabPanel value={3}>
                <Grid container sx={containerSpacing2CSS}>
                  {columns?.ddl_pay_group_id?.column_visibility && (
                    <Grid
                      md={3}
                      xs={12}
                      sm={3}
                      sx={{
                        order: columns?.ddl_pay_group_id?.column_sequence_no,
                      }}
                    >
                      <SelectRF
                        name="ddl_pay_group_id"
                        label={columns?.ddl_pay_group_id?.column_display_name_1}
                      >
                        {PayGroup?.data?.map(
                          (data: {
                            pay_group_id: number;
                            pay_group_name: string;
                          }) => (
                            <Option
                              key={data.pay_group_id}
                              value={data.pay_group_id ?? ""}
                            >
                              {data.pay_group_name}
                            </Option>
                          )
                        )}
                      </SelectRF>
                    </Grid>
                  )}
                  {columns?.ddl_payment_term_id?.column_visibility && (
                    <Grid
                      md={3}
                      xs={12}
                      sm={3}
                      sx={{
                        order: columns?.ddl_payment_term_id?.column_sequence_no,
                      }}
                    >
                      <SelectRF
                        name="ddl_payment_term_id"
                        label={
                          columns?.ddl_payment_term_id?.column_display_name_1
                        }
                      >
                        {PaymentTerm?.data?.map(
                          (data: {
                            payment_term_id: number;
                            payment_term_name: string;
                          }) => (
                            <Option
                              key={data.payment_term_id}
                              value={data.payment_term_id ?? ""}
                            >
                              {data.payment_term_name}
                            </Option>
                          )
                        )}
                      </SelectRF>
                    </Grid>
                  )}
                  {columns?.ddl_term_date_basis_id?.column_visibility && (
                    <Grid
                      md={3}
                      xs={12}
                      sm={3}
                      sx={{
                        order:
                          columns?.ddl_term_date_basis_id?.column_sequence_no,
                      }}
                    >
                      <SelectRF
                        name="ddl_term_date_basis_id"
                        label={
                          columns?.ddl_term_date_basis_id?.column_display_name_1
                        }
                      >
                        {TermDateBasis?.data?.map(
                          (data: {
                            quick_code_value_id: number;
                            value: string;
                          }) => (
                            <Option key={data.value} value={data.value ?? ""}>
                              {data.value}
                            </Option>
                          )
                        )}
                      </SelectRF>
                    </Grid>
                  )}
                  {columns?.ddl_default_payment_method_id
                    ?.column_visibility && (
                    <Grid
                      md={3}
                      xs={12}
                      sm={3}
                      sx={{
                        order:
                          columns?.ddl_default_payment_method_id
                            ?.column_sequence_no,
                      }}
                    >
                      <SelectRF
                        name="ddl_default_payment_method_id"
                        label={
                          columns?.ddl_default_payment_method_id
                            ?.column_display_name_1
                        }
                      >
                        {GetPaymentModes?.data?.map(
                          (data: {
                            payment_method_id: number;
                            payment_method_code: string;
                          }) => (
                            <Option
                              key={data.payment_method_id}
                              value={data.payment_method_id ?? ""}
                            >
                              {data.payment_method_code}
                            </Option>
                          )
                        )}
                      </SelectRF>
                    </Grid>
                  )}
                  {columns?.ddl_bank_charge_bearer_id?.column_visibility && (
                    <Grid
                      md={6}
                      xs={12}
                      sm={6}
                      sx={{
                        order:
                          columns?.ddl_bank_charge_bearer_id
                            ?.column_sequence_no,
                      }}
                    >
                      <SelectRF
                        name="ddl_bank_charge_bearer_id"
                        label={
                          columns?.ddl_bank_charge_bearer_id
                            ?.column_display_name_1
                        }
                      >
                        {BankChargeBearer?.data?.map(
                          (data: {
                            quick_code_value_id: number;
                            value: string;
                          }) => (
                            <Option key={data.value} value={data.value ?? ""}>
                              {data.value}
                            </Option>
                          )
                        )}
                      </SelectRF>
                    </Grid>
                  )}
                  {columns?.swt_advance_payment_allowed?.column_visibility && (
                    <Grid
                      sm={6}
                      xs={12}
                      md={6}
                      sx={{
                        marginTop: "13px",
                        order:
                          columns?.swt_advance_payment_allowed
                            ?.column_sequence_no,
                        justifyContent: "flex-end",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "flex-end",
                      }}
                    >
                      <Stack direction={"row"} spacing={1}>
                        <FormLabelAT>
                          {
                            columns?.swt_advance_payment_allowed
                              ?.column_display_name_1
                          }
                        </FormLabelAT>
                        <SwitchRF
                          size="sm"
                          name="swt_advance_payment_allowed"
                        ></SwitchRF>
                      </Stack>
                    </Grid>
                  )}
                  {columns?.swt_hold_payment_for_unmatched_invoice
                    ?.column_visibility && (
                    <Grid
                      sm={6}
                      xs={12}
                      md={6}
                      sx={{
                        marginTop: "13px",
                        order:
                          columns?.swt_hold_payment_for_unmatched_invoice
                            ?.column_sequence_no,
                      }}
                    >
                      <Stack direction={"row"} spacing={1}>
                        <FormLabelAT>
                          {
                            columns?.swt_hold_payment_for_unmatched_invoice
                              ?.column_display_name_1
                          }
                        </FormLabelAT>
                        <SwitchRF
                          size="sm"
                          name="swt_hold_payment_for_unmatched_invoice"
                        ></SwitchRF>
                      </Stack>
                    </Grid>
                  )}
                  {columns?.swt_all_payment_hold_flag?.column_visibility && (
                    <Grid
                      sm={6}
                      xs={12}
                      md={6}
                      sx={{
                        marginTop: "13px",
                        order:
                          columns?.swt_all_payment_hold_flag
                            ?.column_sequence_no,
                        justifyContent: "flex-end",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "flex-end",
                      }}
                    >
                      <Stack direction={"row"} spacing={1}>
                        <FormLabelAT>
                          {
                            columns?.swt_all_payment_hold_flag
                              ?.column_display_name_1
                          }
                        </FormLabelAT>
                        <SwitchRF
                          size="sm"
                          name="swt_all_payment_hold_flag"
                        ></SwitchRF>
                      </Stack>
                    </Grid>
                  )}
                  {columns?.txt_payment_hold_reason?.column_visibility && (
                    <Grid
                      md={12}
                      xs={12}
                      sm={12}
                      sx={{
                        order:
                          columns?.txt_payment_hold_reason?.column_sequence_no,
                      }}
                    >
                      <TextAreaRF
                        label={
                          columns?.txt_payment_hold_reason
                            ?.column_display_name_1
                        }
                        name="txt_payment_hold_reason"
                        minRows={2}
                      ></TextAreaRF>
                    </Grid>
                  )}
                </Grid>
              </TabPanel>
              <TabPanel value={4}>
                <Grid container sx={containerSpacing2CSS}>
                  {columns?.ddl_invoice_match_option_id?.column_visibility && (
                    <Grid
                      md={12}
                      xs={12}
                      sm={12}
                      sx={{
                        order:
                          columns?.ddl_invoice_match_option_id
                            ?.column_sequence_no,
                      }}
                    >
                      <SelectRF
                        name="ddl_invoice_match_option_id"
                        label={
                          columns?.ddl_invoice_match_option_id
                            ?.column_display_name_1
                        }
                      >
                        {InvoiceMatchOption?.data?.map(
                          (data: {
                            quick_code_set_id: number;
                            value: string;
                          }) => (
                            <Option key={data.value} value={data.value ?? ""}>
                              {data.value}
                            </Option>
                          )
                        )}
                      </SelectRF>
                    </Grid>
                  )}
                  {columns?.txt_over_receipt?.column_visibility && (
                    <Grid
                      md={3}
                      xs={12}
                      sm={3}
                      sx={{
                        order: columns?.txt_over_receipt?.column_sequence_no,
                      }}
                    >
                      <InputRF
                        rules={fieldValidations("OVER_RECEIPT%")}
                        // isRequired={columns?.txt_over_receipt?.column_not_null}
                        label={columns?.txt_over_receipt?.column_display_name_1}
                        autoComplete="off"
                        name="txt_over_receipt"
                      ></InputRF>
                    </Grid>
                  )}
                  {columns?.txt_over_receipt_days?.column_visibility && (
                    <Grid
                      md={3}
                      xs={12}
                      sm={3}
                      sx={{
                        order:
                          columns?.txt_over_receipt_days?.column_sequence_no,
                      }}
                    >
                      <InputRF
                        rules={fieldValidations("OVER_RECEIPT_DAYS")}
                        label={
                          columns?.txt_over_receipt_days?.column_display_name_1
                        }
                        autoComplete="off"
                        name="txt_over_receipt_days"
                      ></InputRF>
                    </Grid>
                  )}
                  {columns?.txt_under_receipt?.column_visibility && (
                    <Grid
                      md={3}
                      xs={12}
                      sm={3}
                      sx={{
                        order: columns?.txt_under_receipt?.column_sequence_no,
                      }}
                    >
                      <InputRF
                        rules={fieldValidations("UNDER_RECEIPT%")}
                        // isRequired={columns?.txt_under_receipt?.column_not_null}
                        label={
                          columns?.txt_under_receipt?.column_display_name_1
                        }
                        autoComplete="off"
                        name="txt_under_receipt"
                      ></InputRF>
                    </Grid>
                  )}
                  {columns?.txt_under_receipt_days?.column_visibility && (
                    <Grid
                      md={3}
                      xs={12}
                      sm={3}
                      sx={{
                        order:
                          columns?.txt_under_receipt_days?.column_sequence_no,
                      }}
                    >
                      <InputRF
                        rules={fieldValidations("OVER_RECEIPT_DAYS")}
                        label={
                          columns?.txt_under_receipt_days?.column_display_name_1
                        }
                        autoComplete="off"
                        name="txt_under_receipt_days"
                      ></InputRF>
                    </Grid>
                  )}
                </Grid>
              </TabPanel>
              <TabPanel value={5} data-test-id="tab_contact_info">
                <Pus_supplier_location_term_segment
                  pIndex={pIndex}
                  locationData={props.locationData}
                  cIndex={props.cIndex}
                  columns={columns}
                  ref={props?.termNotesRef}
                  sIndex={selectedTabProperty.tab_index}
                ></Pus_supplier_location_term_segment>
              </TabPanel>
            </Tabs>
          </Grid>

          {(segmentProperties?.isRevenueModelShow ||
            segmentProperties?.isReceivableModelShow) && (
            <Fms_account_combination_popup_segment
              flag={
                segmentProperties.popup_flag || segmentProperties.modal_flag
              }
              search={
                segmentProperties.popup_flag || segmentProperties.modal_flag
              }
              onHandlePopupClose={onHandlePopupClose}
              accountComSelectedData={accountComSelectedData}
            ></Fms_account_combination_popup_segment>
          )}
        </Box>
      </ClickAwayListener>
    </FormProvider>
  );
};
export default React.memo(Pus_supplier_location_term_and_conditions_segment);
Pus_supplier_location_term_and_conditions_segment.displayName =
  "Pus_supplier_location_term_and_conditions_segment";
