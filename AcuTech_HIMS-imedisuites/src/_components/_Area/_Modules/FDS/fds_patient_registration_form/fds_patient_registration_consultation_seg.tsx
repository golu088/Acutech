import * as React from "react";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import {
  AutocompleteOption,
  AutocompleteRenderGroupParams,
  Avatar,
  Box,
  Button,
  ButtonGroup,
  Chip,
  DialogActions,
  DialogContent,
  Divider,
  Dropdown,
  Grid,
  IconButton,
  ListDivider,
  ListItemButton,
  ListItemContent,
  ListItemDecorator,
  Menu,
  MenuButton,
  MenuItem,
  MenuList,
  Modal,
  ModalDialog,
  ModalOverflow,
  Option,
  SelectOption,
  Sheet,
  Stack,
  Tooltip,
  Typography,
  styled,
} from "@mui/joy";
import AddIcon from "@mui/icons-material/Add";
import { useBackdrop } from "@acutech_LAYOUTS/BackdropProvider";

import {
  containerSpacing2CSS,
  inputStartDecorator1CSS,
  mobileModelCSS,
} from "@acutech_appearance/customStyle";
import SelectRF from "@acutech_lib/SelectRF";
import CloseIcon from "@mui/icons-material/Close";
import CachedIcon from "@mui/icons-material/Cached";
import { GetDepartmentsEP } from "@acutech_WEP_GLOBAL/SYM/sym_departmentsWEB/sym_departmentsWEB";
import { useQuery } from "@tanstack/react-query";
import { GetEmployeesAgainstEmpTypeEP } from "@acutech_WEP_GLOBAL/EMS/ems_employeesWEB/ems_employees";
import { GetReferredByTypeEP } from "@acutech_WEP_MASTER/SYM/sym_referred_byWEB/sym_referred_byWEB";
import { GetReferredByEP } from "@acutech_WEP_GLOBAL/SYM/sym_referred_byWEB/sym_referred_byWEB";
import { GetCommonValueEP } from "@acutech_WEP_GLOBAL/BMS/bms_commonsWEB/bms_commons";
import { IBMSCommonValue } from "@acutech_WEP_GLOBAL/BMS/bms_commonsWEB/Ibms_commonsWEB";
import AutoCompleteRF from "@acutech_lib/AutoCompleteRF";
import { ICustomer } from "@acutech_WEP_GLOBAL/BMS/bms_customersWEB/Ibms_customersWEB";
import { GetCustomersEP } from "@acutech_WEP_GLOBAL/BMS/bms_customersWEB/bms_customersWEB";
import { deepOrange } from "@mui/material/colors";
import { toast } from "react-toastify";
import DateTimePickerRF from "@acutech_lib/DateTimePickerRF";
import {
  GetChargesEP,
  GetConsultationBillDetailsEP,
  GetConsultationBillsEP,
  InsertUpdateConsultationEP,
} from "@acutech_WEP_FORMS/FDS/fds_patientsWEB/fds_patientsWEB";
import { IPatientIds } from "./IRegistrationForm";
import CheckboxRF from "@acutech_lib/CheckboxRF";
import { samplePaymentMode } from "../fds_patient_address_list/SampleData";
import PaymentIcon from "@mui/icons-material/Payment";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import Bms_payment_mode_credit_debit_card_segement from "@acutech_modules/BMS/bms_payment_mode/bms_payment_mode_credit_debit_card_segement";
import Bms_payment_mode_cheque_segement from "@acutech_modules/BMS/bms_payment_mode/bms_payment_mode_cheque_segement";
import Bms_payment_mode_upi_or_segement from "@acutech_modules/BMS/bms_payment_mode/bms_payment_mode_upi_or_segement";
import Bms_payment_mode_demand_draft from "@acutech_modules/BMS/bms_payment_mode/bms_payment_mode_demand_draft";
import Bms_payment_mode_narration_segment, {
  INarrationDefaultValue,
} from "@acutech_modules/BMS/bms_payment_mode/bms_payment_mode_narration_segment";
import {
  IChequeDefaultValue,
  ICreditDebitDefaultValue,
  IDemandDraftDefaultValue,
  IUpiDefaultValue,
} from "@acutech_modules/BMS/bms_payment_mode/ibms_payment_mode";

import PaymentsIcon from "@mui/icons-material/Payments";
import { IMoneyReceiptFormTabs } from "@acutech_modules/BMS/bms_money_receipts/Ibms_money_receipts_segment";
import { GetUserFormRuleEP } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/SYM_FormsRulesWEB";
import InputRF from "@acutech_lib/InputRF";
import UpdateButtonContainer from "@acutech_CONTAINTER/UpdateButtonContainer";
import { IPermissionData } from "@acutech_WEP_GLOBAL/SYM/sym_user_permissionsWEB/Isym_user_permissionsWEB";
import { buttonCodes } from "@acutech_CONTAINTER/ButtonContainer";
import CreditCardIcon from "@mui/icons-material/CreditCard";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";

import QrCodeIcon from "@mui/icons-material/QrCode";
import AccountBalanceIcon from "@mui/icons-material/AccountBalance";

import CurrencyRupeeIcon from "@mui/icons-material/CurrencyRupee";
import { iconSize_15px } from "@acutech_appearance/iconSize";
import { GetDoctorVisitTimeEP } from "@acutech_WEP_GLOBAL/FDS/fds_doctor_visitWEB/fds_doctor_visitWEB";
import {
  applyDefault,
  applyDefaultObject,
  toSqlDate,
  toSqlDateTime,
} from "@acutech_utils/appConstants";
import { IGetDoctorVisitTimeEP } from "@acutech_WEP_GLOBAL/FDS/fds_doctor_visitWEB/Ifds_doctor_visitWEB";
import { formatTime } from "@acutech_modules/BMS/bms_billing/bms_billing_item_entry_sgm";
import DatePickerRF from "@acutech_lib/DatePickerRF";

import { v4 as uuidv4 } from "uuid";
import { format } from "date-fns";
import { IBillingItemWithUom } from "@acutech_modules/BMS/bms_billing/Ibms_billing";
import { GetAllBillingItemsWithUomEP } from "@acutech_WEP_GLOBAL/IMS/ims_itemsWEB/ims_itemsWEB";
import { IDepartment } from "@acutech_WEP_GLOBAL/SYM/sym_departmentsWEB/Isym_departmentsWEB";
import { useBillingItems } from "@acutech_modules/BMS/bms_billing/dexie_hooks/useBillingItems";
import { vGlobalAPIPath } from "@acutech_WEP/Base/baseEndPoints";
import PrintIcon from "@mui/icons-material/Print";
import AddBoxIcon from "@mui/icons-material/AddBox";
import ClickAwayListener from "react-click-away-listener";

import SaveIcon from "@mui/icons-material/Save";
import { GetOPDBillingPrintEP } from "@acutech_WEP/Report/BMS/bms_billing_linesWEB/bms_billing_linesWEB";
import { GetOPDTicketDetailReportEP } from "@acutech_WEP/Report/EMS/ems_employee_service_booking_reportWEB/ems_employee_service_booking_reportWEB";
import { IEmployees1 } from "@acutech_WEP_GLOBAL/EMS/ems_employeesWEB/Iems_employeesWEB";
import { AssignmentReturn } from "@mui/icons-material";
import { IGetBillingPriceListDetailsEP } from "@acutech_WEP_GLOBAL/BMS/bms_item_price_listWEB/Ibms_item_price_listWEB";
import { GetBillingPriceListDetailsEP } from "@acutech_WEP_GLOBAL/BMS/bms_item_price_listWEB/bms_item_price_listWEB";
import { GetCombinedBillingTokenRegistrationReportEP } from "@acutech_WEP/Report/BMS/bms_billing_combined_reportWEB/bms_billing_combined_report";
import { GetProfileValuesEP } from "@acutech_WEP_GLOBAL/SYM/sym_profilesWEB/sym_profilesWEB";
import { IGetProfileValuesEP } from "@acutech_WEP_GLOBAL/SYM/sym_profilesWEB/Isym_profilesWEB";
import { IRegConsultationTabDetails } from "./IRegistrationFormRules";
import * as allVs from "@acutech_utils/validationSchema";
interface IdefaultData {
  txt_pay_amount: string;
  txt_pay_amount_2: string;
  billing_line_id: number;
  ddl_payment_mode_id_2: number;
  billing_header_id: number;
  doctor_full_fee_flag: string;
  dt_appointment_date: Date | null;
  appointment_visit_type_id?: number;
  doctor_visit_id: string;
  ddl_department_id: number;
  ddl_ref_type_id: number;
  ddl_ref_by_id: number;
  ddl_company_type_id: number;
  atc_company_name: ICustomer | null;
  ddl_doctor_name_id: number;
  atc_tpa: ICustomer | null;
  chk_renewal_charge: boolean;
  chk_consultation_fee: boolean;
  chk_diet_charge: boolean;
  chk_registration_charge: boolean;
  chk_mo_charge: boolean;
  ddl_payment_mode_id: number;
  appointment_id?: number;
  ddl_item_name: number;
}

interface IProps {
  billingLineId: number;
  patientIds: IPatientIds;
  handleOnConsultationSave: () => Promise<void>;
  consulSaving: boolean;
  addType: string;
  segmentPermission: IPermissionData;
  tab_consultation_details?: IRegConsultationTabDetails;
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

export interface IButtonSet {
  isPrintAllVisible?: boolean;
  isPrintAllLoading?: boolean;
  isPrintBillVisible?: boolean;
  isPrintBillLoading?: boolean;
  isPrintTokenVisible?: boolean;
  isPrintTokenLoading?: boolean;
  isPrintBillTokenVisible?: boolean;
  isPrintBillTokenLoading?: boolean;

  isSaveVisible?: boolean;
  isSaveLoading?: boolean;
  isSavePrintAllVisible?: boolean;
  isSavePrintAllLoading?: boolean;
  isSavePrintTokenVisible?: boolean;
  isSavePrintTokenLoading?: boolean;
  isSavePrintBillVisible?: boolean;
  isSavePrintBillLoading?: boolean;
}
interface ISplitProps {
  P_ButtonSet: IButtonSet;
  handleOnSubheaderSplitButtonClick?: (
    flag: string,
    value: string,
    anchor?: HTMLElement | null,
    isEditable?: boolean,
  ) => Promise<boolean | undefined | void> | boolean | void | undefined;
}

const Splitbtn = ({
  P_ButtonSet,
  handleOnSubheaderSplitButtonClick,
}: ISplitProps) => {
  const [selectedIndex, setSelectedIndex] = React.useState(0);
  const cancelButtonRef = React.useRef<HTMLButtonElement | null>(null);
  const [Buttonopen, setButtonOpen] = React.useState(false);
  const handleOnClick = (flag: string, value: string) => {
    if (handleOnSubheaderSplitButtonClick) {
      handleOnSubheaderSplitButtonClick(flag, value, cancelButtonRef.current);
    }
  };
  const save_options = [
    {
      icon: <PrintIcon></PrintIcon>,
      action: null,
      label: "Print Token",
      code: "PRINT_TOKEN",
    },

    {
      icon: <PrintIcon></PrintIcon>,
      action: null,
      label: "Print All",
      code: "PRINT_ALL",
    },
    {
      icon: <PrintIcon></PrintIcon>,
      action: null,
      label: "Print Bill",
      code: "PRINT_BILL",
    },

    {
      icon: <PrintIcon></PrintIcon>,
      action: null,
      label: "Print Bill & Token",
      code: "PRINT_BILL_TOKEN",
    },

    {
      icon: <SaveIcon></SaveIcon>,
      action: null,
      label: "Save",
      code: "SAVE",
    },
    {
      icon: <SaveIcon></SaveIcon>,
      action: null,
      label: "Save & Print All",
      code: "SAVE_PRINT_ALL",
    },

    {
      icon: <SaveIcon></SaveIcon>,
      action: null,
      label: "Save & Print Bill",
      code: "SAVE_PRINT_BILL",
    },

    {
      icon: <SaveIcon></SaveIcon>,
      action: null,
      label: "Save & Print Token",
      code: "SAVE_PRINT_TOKEN",
    },
  ];

  const handleOpenChange = React.useCallback(
    (event: React.SyntheticEvent | null, isOpen: boolean) => {
      setButtonOpen(isOpen);
    },
    [],
  );
  const handleMenuItemClick = (
    event: React.MouseEvent<HTMLDivElement, MouseEvent>,
    index: number,
    selectedCode: string,
  ) => {
    if (selectedCode === "SAVE") {
      setSelectedIndex(index);
      setButtonOpen(false);
    }

    handleOnClick(selectedCode, "");
  };
  const handleClose = React.useCallback(() => {
    setButtonOpen(false);
  }, []);
  const ShowHideMenuItem = (code: string) => {
    if (code === "PRINT_ALL") {
      if (P_ButtonSet.isPrintAllVisible === true) {
        return "flex";
      } else {
        return "none";
      }
    } else if (code === "PRINT_BILL_TOKEN") {
      if (P_ButtonSet.isPrintBillTokenVisible === true) {
        return "flex";
      } else {
        return "none";
      }
    } else if (code === "PRINT_BILL") {
      if (P_ButtonSet.isPrintBillVisible === true) {
        return "flex";
      } else {
        return "none";
      }
    } else if (code === "PRINT_TOKEN") {
      if (P_ButtonSet.isPrintTokenVisible === true) {
        return "flex";
      } else {
        return "none";
      }
    } else if (code === "SAVE") {
      if (P_ButtonSet?.isSaveVisible === true) {
        return "flex";
      } else {
        return "none";
      }
    } else if (code === "SAVE_PRINT_ALL") {
      if (P_ButtonSet?.isSavePrintAllVisible === true) {
        return "flex";
      } else {
        return "none";
      }
    } else if (code === "SAVE_PRINT_BILL") {
      if (P_ButtonSet?.isSavePrintAllVisible === true) {
        return "flex";
      } else {
        return "none";
      }
    } else if (code === "SAVE_PRINT_TOKEN") {
      if (P_ButtonSet?.isSavePrintTokenVisible === true) {
        return "flex";
      } else {
        return "none";
      }
    }
  };

  const index = save_options?.findIndex((x) => x?.code === "SAVE");
  return (
    <ButtonGroup
      size="sm"
      variant="solid"
      color="primary"
      aria-label="split button"
      sx={{
        "& .MuiMenuButton-root": {
          padding: 0,
        },
      }}
    >
      {P_ButtonSet?.isPrintAllVisible ? (
        <Button
          loading={Boolean(P_ButtonSet.isPrintAllLoading)}
          onClick={() => handleOnClick("PRINT_TOKEN", "")}
          title={"Print Token"}
          startDecorator={save_options[selectedIndex].icon}
        >
          {/* {save_options[selectedIndex].label} */}
        </Button>
      ) : (
        <Button
          loading={Boolean(P_ButtonSet.isSaveLoading)}
          onClick={() => handleOnClick("SAVE", "")}
          startDecorator={save_options[selectedIndex].icon}
        >
          {save_options[index].label}
        </Button>
      )}

      {save_options.filter((option) => ShowHideMenuItem(option.code) === "flex")
        .length > 1 && (
        <Dropdown open={Buttonopen} onOpenChange={handleOpenChange}>
          <MenuButton
            ref={cancelButtonRef}
            size="sm"
            data-last-child
            variant="solid"
            sx={{
              backgroundColor: "rgb(17 156 177)",
            }}
            color="primary"
          >
            <ArrowDropDownIcon fontSize="small" />
          </MenuButton>

          <Menu size="sm">
            <ClickAwayListener onClickAway={handleClose}>
              <MenuList id="split-button-menu" size="sm">
                {save_options
                  .filter((option) => ShowHideMenuItem(option.code) === "flex")
                  .map((option, index) => (
                    <MenuItem
                      key={option.code}
                      selected={index === selectedIndex}
                      onClick={(event) =>
                        handleMenuItemClick(event, index, option.code)
                      }
                    >
                      <ListItemDecorator>{option.icon}</ListItemDecorator>{" "}
                      {option.label}
                    </MenuItem>
                  ))}
              </MenuList>
            </ClickAwayListener>
          </Menu>
        </Dropdown>
      )}
    </ButtonGroup>
  );
};
const PROFILE_VALUE_KEYS = [
  "ORG_DEFAULT_PRIMARY_CUSTOMER_TYPE_CODE",
  "ORG_DEFAULT_PRIMARY_CUSTOMER_CODE",
  "ORG_DEFAULT_PRIMARY_CASH_PRICE_CODE",
  "ORG_DEFAULT_PRIMARY_REFERED_BY_TYPE_CODE",
  "ORG_DEFAULT_PRIMARY_REFERED_BY_CODE",
  "ORG_DEFAULT_COUNTRY_CODE",
  "ORG_DEFAULT_STATE_CODE",
  "ORG_DEFAULT_DISTRICT_CODE",
  "ORG_DEFAULT_BILLING_RECEIPT_MODE_CODE",
  "VIEW_MEDICINE_EXPIRY_IN_TABLUAR_ON_BILLING",
  "VIEW_MEDICINEBATCHQUANTITY_TABULAR",
  "AUTO_CALCULATION_MEDICINEBATCHQUANTITY",
  "DUES_ON_OPD_ALLOWED",
  "OPD_BILLING_BACK_DATE_RESTRICTION",
  "IPD_BILLING_BACK_DATE_RESTRICTION",
  "ABDM_DATA_LINK",
  "BMS_FILTER_SORT_ITEMS_IN_BILLING",
  "BMS_ALLOW_OPD_CONSULTATION_BOOKING_WITHOUT_SETUP",
  "MONEY_RETURN_BACK_TIME_RESTRICTION",
  "MONEY_RETURN_BACK_DATE_RESTRICTION",
  "IPD_YES_NO",
];
type validationFlag =
  | "SPONSOR_TYPE"
  | "SPONSOR_NAME"
  | "PAY_MODE"
  | "DEPARTMENT"
  | "DOCTOR"
  | "ITEM"
  | "APPOINTMENT_DATE"
  | "APPOINTMENT_TYPE"
  | "REF_BY"
  | "REF_TYPE";
const Fds_consultation_seg = ({
  ref,
  ...props
}: IProps & {
  ref: React.RefObject<unknown>;
}) => {
  const initValues: IdefaultData = {
    txt_pay_amount_2: "",
    txt_pay_amount: "",
    doctor_visit_id: "",
    billing_line_id: 0,
    billing_header_id: 0,
    appointment_id: 0,
    appointment_visit_type_id: 0,
    ddl_payment_mode_id: 1,
    ddl_payment_mode_id_2: 1,
    dt_appointment_date: new Date(),
    ddl_department_id: 0,
    ddl_ref_type_id: 0,
    ddl_company_type_id: 0,
    ddl_ref_by_id: 0,
    atc_company_name: null,
    ddl_doctor_name_id: 0,
    atc_tpa: null,
    chk_renewal_charge: false,
    chk_consultation_fee: false,
    chk_diet_charge: false,
    chk_registration_charge: false,
    chk_mo_charge: false,
    doctor_full_fee_flag: "",
    ddl_item_name: 0,
  };
  const formMethods = useForm({
    defaultValues: initValues,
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
  const backdrop = useBackdrop();

  const { data: departmentList = [] } = useQuery({
    queryKey: ["departments", "APPOINTMENT_DOCTOR"],
    queryFn: async () =>
      (
        await GetDepartmentsEP(
          0,
          0,
          true,
          5,
          1,
          JSON.stringify({ flag: "APPOINTMENT_DOCTOR" }),
        )
      )?.data ?? [],
  });
  const departmentId = watch("ddl_department_id");
  const employeeIdWatch = watch("ddl_doctor_name_id");
  const itemWatch = watch("ddl_item_name");

  const refTypeWatch = watch("ddl_ref_type_id");
  const { data: doctorList = [] } = useQuery<IEmployees1[]>({
    queryKey: ["doctors", departmentId],
    enabled: departmentId > 0,
    queryFn: async () => {
      const jsonFilter = {
        patient_id: props?.patientIds?.patient_id ?? 0,
        bill_type: "OPD",
      };

      const res = await GetEmployeesAgainstEmpTypeEP(
        0,
        "",
        0,
        "DOC",
        departmentId,
        "",
        "BILLING",
        true,
        5,
        1,
        JSON.stringify(jsonFilter),
        "OPD",
      );

      return res?.data ?? [];
    },
  });

  const { data: itemDoctorList = [] } = useQuery<IEmployees1[]>({
    queryKey: ["itemdoctors", departmentId],
    enabled: departmentId > 0,
    queryFn: async () => {
      const jsonFilter = {
        patient_id: props?.patientIds?.patient_id ?? 0,
        bill_type: "OPD",
      };

      const res = await GetEmployeesAgainstEmpTypeEP(
        0,
        "",
        0,
        "DOC",
        departmentId,
        "",
        "BILLING_FROM_REG",
        true,
        5,
        1,
        JSON.stringify(jsonFilter),
        "OPD",
      );

      return res?.data ?? [];
    },
  });

  const getSelectedDoctor = React.useMemo(() => {
    return doctorList?.find(
      (x: IEmployees1) => x?.employee_id === employeeIdWatch,
    );
  }, [employeeIdWatch, doctorList]);

  const { data: reftypeData } = useQuery({
    queryKey: ["GetReferredByTypeEP"],
    queryFn: async () => {
      const res = await GetReferredByTypeEP("", true, 5, 1);
      const data = res?.data;
      if (
        data &&
        data?.length === 1
        // && Number(billingHeaderId < 1    )
      ) {
        const deptObj = data[0];
        setValue("ddl_ref_type_id", Number(deptObj?.referred_type_id));
      }
      return res;
    },
  });
  const [forceReset, setForceReset] = React.useState<string>(uuidv4());

  React.useEffect(() => {
    if (reftypeData?.data && reftypeData?.data?.length === 0) {
      setValue(
        "ddl_ref_type_id",
        Number(reftypeData?.data?.[0]?.referred_type_id),
      );
    }
  }, [reftypeData?.data, forceReset]);

  const { data: primaryReferredByList } = useQuery({
    queryKey: ["Billing", refTypeWatch],
    enabled: Number(refTypeWatch) > 0,
    queryFn: async () => {
      const res = await GetReferredByEP(0, refTypeWatch ?? 0, "", "");

      const data = res?.data;
      if (
        data &&
        data?.length === 1
        // && Number(billingHeaderId < 1    )
      ) {
        const deptObj = data[0];
        setValue("ddl_ref_by_id", Number(deptObj?.referred_by_id));
      }

      return res;
    },
  });

  const { data: sponserTypeList } = useQuery({
    queryKey: ["registration", "CustomerTypeKey"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      return await GetCommonValueEP("CUSTOMER_TYPE", true, 5, 1);
    },
  });
  const locationWatch = watch("atc_company_name");
  const {
    isLoading: isChargeLoading,
    data: chargesData,
    error: chargesError,
    isFetching: ischargesFetching,
    isError: isChargesError,
    isRefetching: isChargesRefetching,
    refetch: refetchCharges,
  } = useQuery({
    queryKey: [
      "fds_consultation_data_charges",
      props?.addType,
      props?.patientIds?.patient_id,
      locationWatch?.customer_location_id,
    ],
    queryFn: async () => {
      const vValues = getValues();
      return await GetChargesEP(
        props?.addType,
        props?.patientIds?.patient_id ?? 0,
        locationWatch?.customer_location_id ?? 0,
        vValues?.ddl_department_id ?? 0,
        vValues?.ddl_doctor_name_id ?? 0,
        true,
      );
    },
  });
  const {
    isLoading: isBillingItemsLoading,
    error: error,
    data: billingItemList,
    isFetching: isBillingItemsFetching,
    isError: isBillingItemsError,
  } = useQuery({
    queryKey: [
      "GetAllBillingItemsWithUom",
      "registration_consultation",
      departmentId,
    ],
    refetchOnWindowFocus: false,

    queryFn: async () => {
      return await GetAllBillingItemsWithUomEP(
        Number(departmentId),
        "",
        true,
        5,
        1,
        "",
        "REGISTRATION",
      );
    },
  });
  const {
    isLoading: iscustomerTypeLoading,
    error: customerTypeerror,
    data: customerType,
    isFetching: iscustomerTypeFetching,
    isError: iscustomerTypeError,
    refetch: customerTyperef,
  } = useQuery({
    queryKey: [
      "customer_religion",
      "ORG_DEFAULT_PRIMARY_CUSTOMER_TYPE_CODE",
      "GetProfileValuesEP",
    ],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      const res = await GetProfileValuesEP(
        "ORG_DEFAULT_PRIMARY_CUSTOMER_TYPE_CODE",
        true,
        5,
        1,
      );
      return res?.data;
    },
  });

  const sponserTypeIdWatch = watch("ddl_company_type_id");
  const { data: customerList } = useQuery({
    queryKey: [
      "fds_registration_consultation_details_sgm",
      "CustomerList",
      sponserTypeIdWatch,
    ],
    enabled: Number(sponserTypeIdWatch ?? 0) > 0,
    refetchOnWindowFocus: false,
    queryFn: async () => {
      const res = await GetCustomersEP(
        0,
        Number(sponserTypeIdWatch ?? 0),
        "",
        "",
        "",
        "CUST_WITH_LOCATION",
        true,
        5,
        1,
      );
      const data = res?.data;
      if (data && data?.length === 1) {
        const obj = data[0];
        // setValue("atc_company_name", obj);
      }
      return res;
    },
  });
  const [billingLineId, setBillingLineId] = React.useState<number>(0);
  const {
    isLoading: isprofileValueLoading,
    error: profileValueerror,
    data: profileValueData,
    isFetching: isprofileValueFetching,
    isError: isprofileValueError,
    refetch: profileValueref,
  } = useQuery<IGetProfileValuesEP[]>({
    queryKey: ["registartion"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      const res = await GetProfileValuesEP(
        PROFILE_VALUE_KEYS.join(","),
        true,
        5,
        1,
      );
      return res?.data;
    },
  });

  const profileMap = React.useMemo(() => {
    return (
      profileValueData?.reduce<Record<string, string>>((acc, cur) => {
        acc[cur.profile_code] = cur.profile_defind_value ?? "";
        return acc;
      }, {}) ?? {}
    );
  }, [profileValueData]);

  const selectedItem = React.useMemo(() => {
    return billingItemList?.data?.find(
      (x: IBillingItemWithUom) => x?.item_id === Number(itemWatch),
    );
  }, [itemWatch, billingItemList?.data]);

  const filteredBillingItems = React.useMemo(() => {
    debugger;
    if (
      (!getSelectedDoctor && !itemDoctorList?.[0]?.fee_item_list) ||
      !billingItemList?.data
    )
      return [];

    const feeItemIds =
      getSelectedDoctor?.fee_item_list
        ?.map((x) => Number(x?.item_id))
        ?.filter(Boolean) ?? [];
    const deptitemIds =
      itemDoctorList?.[0]?.fee_item_list
        ?.map((x) => Number(x?.item_id))
        ?.filter(Boolean) ?? [];
    const allowedIds =
      deptitemIds?.length > 0
        ? deptitemIds
        : feeItemIds?.length > 0
          ? feeItemIds
          : [
              Number(getSelectedDoctor?.opd_first_fee),
              Number(getSelectedDoctor?.opd_emergency_fee),
            ].filter(Boolean);

    return billingItemList?.data?.filter((item: IBillingItemWithUom) =>
      allowedIds.includes(Number(item.item_id)),
    );
  }, [getSelectedDoctor, billingItemList?.data]);

  const departmentWatch = watch("ddl_department_id");
  const department: IDepartment = departmentList?.find(
    (x: IDepartment) => x.department_id === departmentWatch,
  );
  const useBillingItem = useBillingItems();
  const [suggestions, setSuggestions] = React.useState<IBillingItemWithUom[]>(
    [],
  );
  const itemData = React.useMemo(() => {
    return useBillingItem?.getBillingItems;
  }, [useBillingItem?.getBillingItems]);

  const [inputValue, setInputValue] = React.useState<string>("");

  const vSponserType: IBMSCommonValue =
    sponserTypeList?.data &&
    sponserTypeList?.data.find(
      (x: IBMSCommonValue) => x.id === sponserTypeIdWatch,
    );

  const { data: tpaList } = useQuery({
    queryKey: [
      "tpa_registration",
      "tpaList",
      sponserTypeIdWatch,
      vSponserType?.code,
    ],
    enabled: vSponserType?.code === "TPA",
    refetchOnWindowFocus: false,
    queryFn: async () => {
      const res = await GetCustomersEP(0, 0, "", "TPA", "", "", true, 5, 1);

      const data = res?.data;
      if (
        data &&
        data?.length === 1
        // && Number(billingHeaderId < 1)
      ) {
        const deptObj = data[0];
        // setValue("atc_tpa", deptObj);
      }

      return res;
    },
  });
  const appointemntDateWatch = watch("dt_appointment_date");
  const companyWatch = watch("atc_company_name");

  const {
    data: priceDetails,
    isLoading: isPriceListLoading,
    isFetching: isPriceListFetching,
  } = useQuery<IGetBillingPriceListDetailsEP>({
    queryKey: [
      "GetBillingPriceListDetailsEP",
      "ragistration",
      selectedItem?.item_id,
      chargesData?.data,
      props?.patientIds?.patient_id,
      appointemntDateWatch,
      departmentId,
      employeeIdWatch,
    ],
    enabled: !!selectedItem?.item_id,
    refetchOnWindowFocus: false,
    queryFn: async () => {
      const billDate = format(new Date(), "yyyy-MM-dd");

      const apoitnment_date = appointemntDateWatch
        ? toSqlDateTime(appointemntDateWatch)
        : null;
      const department_id = departmentId ?? 0;
      const employee_id = employeeIdWatch ?? 0;

      const jsonFilter = {
        facility_id: 0,
        apoitnment_date,
        employee_id,
        bill_type: "OPD",
      };

      const res = await GetBillingPriceListDetailsEP(
        selectedItem?.item_id ?? 0,
        chargesData?.data?.find(
          (x: { label: string }) => x?.label === "Consultation Fee",
        )?.price_list_id ?? 0,
        companyWatch?.customer_location_id ?? 0,
        billDate,
        true,
        5,
        1,
        JSON.stringify(jsonFilter),
        department_id,
        props?.patientIds?.patient_id,
      );

      if (res?.data) {
        return res?.data;
      } else {
        return {
          uom_list: selectedItem?.uom_list,
        };
      }
    },
  });
  const vValues = watch();
  const totalAmount = React.useMemo(() => {
    const amt =
      (vValues?.chk_registration_charge
        ? Number(
            chargesData?.data?.find(
              (x: { label: string }) => x?.label === "Registration Charge",
            )?.price ?? "0",
          )
        : 0) +
      (priceDetails ? Number(priceDetails?.price_amount ?? "0") : 0) +
      (vValues?.chk_renewal_charge
        ? Number(
            chargesData?.data?.find(
              (x: { label: string }) => x?.label === "Renewal Charge",
            )?.price ?? "0",
          )
        : 0);

    return amt;
  }, [
    chargesData?.data,
    vValues?.chk_renewal_charge,
    vValues?.chk_registration_charge,
    vValues?.chk_consultation_fee,
    priceDetails,
  ]);
  console.log("totalAmount--", totalAmount);
  const debitCreditCardRef = React.useRef<ICreditDebitRef>(null);
  const debitCreditCardRef2 = React.useRef<ICreditDebitRef>(null);
  const chequeRef = React.useRef<IChequeRef>(null);
  const upiQrRef = React.useRef<IUpiQrRef>(null);
  const demandDraftRef = React.useRef<IDemandDraftRef>(null);
  const chequeRef2 = React.useRef<IChequeRef>(null);
  const upiQrRef2 = React.useRef<IUpiQrRef>(null);
  const demandDraftRef2 = React.useRef<IDemandDraftRef>(null);

  React.useImperativeHandle(ref, () => ({
    getData: async () => {
      let params;
      let payment1jsons;
      let payment2jsons;
      let isValid = false;
      let chargeJSONData: any[] = [];
      await handleSubmit(
        (param: IdefaultData) => {
          const [doctorVisitId, appointmentVisitTypeId] = String(
            param?.doctor_visit_id ?? "0|0",
          ).split("|");
          if (
            selectedModeCode === "Credit Card" ||
            selectedModeCode === "Debit Card"
          ) {
            params = {
              doctor_visit_id: doctorVisitId,
              appointment_id: selectedSlotDetails?.appointment_id,
              appointment_visit_type_id: appointmentVisitTypeId,
              ddl_department_id: param?.ddl_department_id,
              ddl_ref_type_id: param?.ddl_ref_type_id,
              ddl_company_type_id: param?.ddl_company_type_id,
              ddl_ref_by_id: param?.ddl_ref_by_id,
              atc_company_name: param?.atc_company_name,
              ddl_doctor_name_id: param?.ddl_doctor_name_id,
              atc_tpa: param?.atc_tpa,
              item_id: priceDetails?.item_id ?? 0,
              item_code: priceDetails?.item_code ?? "",
              item_name: priceDetails?.item_name ?? "",
              price_amount: priceDetails?.price_amount ?? "",
              is_applicable: true,
              price_list_id: priceDetails?.price_list_id ?? "",
              appointment_date: param?.dt_appointment_date
                ? format(new Date(param?.dt_appointment_date), "yyyy-MM-dd")
                : null,
              doctor_full_fee_flag: priceDetails?.doctor_full_fee_flag ?? "",

              receipt_mode_id: param?.ddl_payment_mode_id,
              receipt_mode: paymentMode?.display_name ?? "",
              txt_transaction_number: creditData?.txt_transaction_number ?? "",
              txt_card_number: creditData?.txt_card_number,
              txt_bank_name: creditData?.txt_bank_name ?? "",
              dt_expiry_date: creditData?.dt_expiry_date ?? "",
              ddl_deposite_to_id: narationData?.ddl_deposite_to_id ?? 0,
            };
          } else if (selectedModeCode === "Cheque") {
            params = {
              doctor_visit_id: doctorVisitId,
              appointment_id: selectedSlotDetails?.appointment_id,
              appointment_visit_type_id: appointmentVisitTypeId,
              ddl_department_id: param?.ddl_department_id,
              ddl_ref_type_id: param?.ddl_ref_type_id,
              ddl_company_type_id: param?.ddl_company_type_id,
              ddl_ref_by_id: param?.ddl_ref_by_id,
              atc_company_name: param?.atc_company_name,
              ddl_doctor_name_id: param?.ddl_doctor_name_id,
              atc_tpa: param?.atc_tpa,
              item_id: priceDetails?.item_id ?? 0,
              item_code: priceDetails?.item_code ?? "",
              item_name: priceDetails?.item_name ?? "",
              price_amount: priceDetails?.price_amount ?? "",
              is_applicable: true,
              price_list_id: priceDetails?.price_list_id ?? "",
              appointment_date: param?.dt_appointment_date
                ? format(new Date(param?.dt_appointment_date), "yyyy-MM-dd")
                : null,
              doctor_full_fee_flag: priceDetails?.doctor_full_fee_flag ?? "",

              receipt_mode_id: param?.ddl_payment_mode_id,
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
            selectedModeCode === "UPI" ||
            selectedModeCode === "Net Banking"
          ) {
            params = {
              doctor_visit_id: doctorVisitId,
              appointment_id: selectedSlotDetails?.appointment_id,
              appointment_visit_type_id: appointmentVisitTypeId,
              ddl_department_id: param?.ddl_department_id,
              ddl_ref_type_id: param?.ddl_ref_type_id,
              ddl_company_type_id: param?.ddl_company_type_id,
              ddl_ref_by_id: param?.ddl_ref_by_id,
              atc_company_name: param?.atc_company_name,
              ddl_doctor_name_id: param?.ddl_doctor_name_id,
              atc_tpa: param?.atc_tpa,
              item_id: priceDetails?.item_id ?? 0,
              item_code: priceDetails?.item_code ?? "",
              item_name: priceDetails?.item_name ?? "",
              price_amount: priceDetails?.price_amount ?? "",
              is_applicable: true,
              price_list_id: priceDetails?.price_list_id ?? "",
              appointment_date: param?.dt_appointment_date
                ? format(new Date(param?.dt_appointment_date), "yyyy-MM-dd")
                : null,
              doctor_full_fee_flag: priceDetails?.doctor_full_fee_flag ?? "",

              receipt_mode_id: param?.ddl_payment_mode_id,
              receipt_mode: paymentMode?.display_name ?? "",
              txt_transaction_number: upiData?.txt_transaction_number ?? "",

              txt_upi_id: upiData?.txt_upi_id ?? "",

              ddl_deposite_to_id: narationData?.ddl_deposite_to_id ?? 0,
            };
          } else {
            params = {
              ddl_department_id: param?.ddl_department_id,
              ddl_ref_type_id: param?.ddl_ref_type_id,
              ddl_company_type_id: param?.ddl_company_type_id,
              ddl_ref_by_id: param?.ddl_ref_by_id,
              atc_company_name: param?.atc_company_name,
              ddl_doctor_name_id: param?.ddl_doctor_name_id,
              atc_tpa: param?.atc_tpa,
              item_id: priceDetails?.item_id ?? 0,
              item_code: priceDetails?.item_code ?? "",
              item_name: priceDetails?.item_name ?? "",
              price_amount: priceDetails?.price_amount ?? "",
              is_applicable: true,
              price_list_id: priceDetails?.price_list_id ?? "",
              appointment_date: param?.dt_appointment_date
                ? format(new Date(param?.dt_appointment_date), "yyyy-MM-dd")
                : null,
              doctor_full_fee_flag: priceDetails?.doctor_full_fee_flag ?? "",
              doctor_visit_id: doctorVisitId,
              appointment_id: selectedSlotDetails?.appointment_id,
              appointment_visit_type_id: appointmentVisitTypeId,
              receipt_mode_id: param?.ddl_payment_mode_id,
              receipt_mode: paymentMode?.display_name ?? "",
              txt_demand_draft_number:
                demandDraftData?.txt_demand_draft_number ?? "",
              swt_narration: demandDraftData?.swt_narration ?? "",
              txt_bank_name: demandDraftData?.txt_bank_name ?? "",
              txt_branch_name: demandDraftData?.txt_branch_name ?? "",

              ddl_deposite_to_id: narationData?.ddl_deposite_to_id ?? 0,
            };
          }
          if (vValues?.chk_registration_charge === true) {
            if (
              selectedModeCode === "Credit Card" ||
              selectedModeCode === "Debit Card"
            ) {
              chargeJSONData?.push({
                ddl_department_id: param?.ddl_department_id,
                ddl_ref_type_id: param?.ddl_ref_type_id,
                ddl_company_type_id: param?.ddl_company_type_id,
                ddl_ref_by_id: param?.ddl_ref_by_id,
                atc_company_name: param?.atc_company_name,
                ddl_doctor_name_id: param?.ddl_doctor_name_id,
                atc_tpa: param?.atc_tpa,
                is_registration_charge: true,
                item_id:
                  chargesData?.data?.find(
                    (x: { label: string }) =>
                      x?.label === "Registration Charge",
                  )?.item_id ?? "",
                item_code:
                  chargesData?.data?.find(
                    (x: { label: string }) =>
                      x?.label === "Registration Charge",
                  )?.item_code ?? "",
                item_name:
                  chargesData?.data?.find(
                    (x: { label: string }) =>
                      x?.label === "Registration Charge",
                  )?.item_name ?? "",
                price_amount:
                  chargesData?.data?.find(
                    (x: { label: string }) =>
                      x?.label === "Registration Charge",
                  )?.price ?? "",
                is_applicable: true,
                price_list_id:
                  chargesData?.data?.find(
                    (x: { label: string }) =>
                      x?.label === "Registration Charge",
                  )?.price_list_id ?? "",
                appointment_date: param?.dt_appointment_date
                  ? format(new Date(param?.dt_appointment_date), "yyyy-MM-dd")
                  : null,

                doctor_full_fee_flag:
                  chargesData?.data?.find(
                    (x: { label: string }) =>
                      x?.label === "Registration Charge",
                  )?.doctor_full_fee_flag ?? "",

                receipt_mode_id: param?.ddl_payment_mode_id,
                receipt_mode: paymentMode?.display_name ?? "",
                txt_transaction_number:
                  creditData?.txt_transaction_number ?? "",
                txt_card_number: creditData?.txt_card_number,
                txt_bank_name: creditData?.txt_bank_name ?? "",
                dt_expiry_date: creditData?.dt_expiry_date ?? "",
                ddl_deposite_to_id: narationData?.ddl_deposite_to_id ?? 0,
              });
            } else if (selectedModeCode === "Cheque") {
              chargeJSONData?.push({
                ddl_department_id: param?.ddl_department_id,
                ddl_ref_type_id: param?.ddl_ref_type_id,
                ddl_company_type_id: param?.ddl_company_type_id,
                ddl_ref_by_id: param?.ddl_ref_by_id,
                atc_company_name: param?.atc_company_name,
                ddl_doctor_name_id: param?.ddl_doctor_name_id,
                is_registration_charge: true,
                atc_tpa: param?.atc_tpa,
                item_id:
                  chargesData?.data?.find(
                    (x: { label: string }) =>
                      x?.label === "Registration Charge",
                  )?.item_id ?? "",
                item_code:
                  chargesData?.data?.find(
                    (x: { label: string }) =>
                      x?.label === "Registration Charge",
                  )?.item_code ?? "",
                item_name:
                  chargesData?.data?.find(
                    (x: { label: string }) =>
                      x?.label === "Registration Charge",
                  )?.item_name ?? "",
                price_amount:
                  chargesData?.data?.find(
                    (x: { label: string }) =>
                      x?.label === "Registration Charge",
                  )?.price ?? "",
                is_applicable: true,
                price_list_id:
                  chargesData?.data?.find(
                    (x: { label: string }) =>
                      x?.label === "Registration Charge",
                  )?.price_list_id ?? "",
                appointment_date: param?.dt_appointment_date
                  ? format(new Date(param?.dt_appointment_date), "yyyy-MM-dd")
                  : null,

                doctor_full_fee_flag:
                  chargesData?.data?.find(
                    (x: { label: string }) =>
                      x?.label === "Registration Charge",
                  )?.doctor_full_fee_flag ?? "",
                receipt_mode_id: param?.ddl_payment_mode_id,
                receipt_mode: paymentMode?.display_name ?? "",
                txt_branch_name: chequeData?.txt_branch_name ?? "",
                txt_cheque_number: chequeData?.txt_cheque_number ?? "",
                txt_bank_name: chequeData?.txt_bank_name ?? "",
                dt_cheque_date: chequeData?.dt_cheque_date
                  ? new Date(chequeData?.dt_cheque_date)
                  : "",
                ddl_deposite_to_id: narationData?.ddl_deposite_to_id ?? 0,
              });
            } else if (
              selectedModeCode === "UPI" ||
              selectedModeCode === "Net Banking"
            ) {
              chargeJSONData?.push({
                ddl_department_id: param?.ddl_department_id,
                ddl_ref_type_id: param?.ddl_ref_type_id,
                ddl_company_type_id: param?.ddl_company_type_id,
                ddl_ref_by_id: param?.ddl_ref_by_id,
                atc_company_name: param?.atc_company_name,
                ddl_doctor_name_id: param?.ddl_doctor_name_id,
                atc_tpa: param?.atc_tpa,
                is_registration_charge: true,
                item_id:
                  chargesData?.data?.find(
                    (x: { label: string }) =>
                      x?.label === "Registration Charge",
                  )?.item_id ?? "",
                item_code:
                  chargesData?.data?.find(
                    (x: { label: string }) =>
                      x?.label === "Registration Charge",
                  )?.item_code ?? "",
                item_name:
                  chargesData?.data?.find(
                    (x: { label: string }) =>
                      x?.label === "Registration Charge",
                  )?.item_name ?? "",
                price_amount:
                  chargesData?.data?.find(
                    (x: { label: string }) =>
                      x?.label === "Registration Charge",
                  )?.price ?? "",
                is_applicable: true,
                price_list_id:
                  chargesData?.data?.find(
                    (x: { label: string }) =>
                      x?.label === "Registration Charge",
                  )?.price_list_id ?? "",
                appointment_date: param?.dt_appointment_date
                  ? format(new Date(param?.dt_appointment_date), "yyyy-MM-dd")
                  : null,

                doctor_full_fee_flag:
                  chargesData?.data?.find(
                    (x: { label: string }) =>
                      x?.label === "Registration Charge",
                  )?.doctor_full_fee_flag ?? "",
                receipt_mode_id: param?.ddl_payment_mode_id,
                receipt_mode: paymentMode?.display_name ?? "",
                txt_transaction_number: upiData?.txt_transaction_number ?? "",

                txt_upi_id: upiData?.txt_upi_id ?? "",

                ddl_deposite_to_id: narationData?.ddl_deposite_to_id ?? 0,
              });
            } else {
              chargeJSONData?.push({
                ddl_department_id: param?.ddl_department_id,
                ddl_ref_type_id: param?.ddl_ref_type_id,
                ddl_company_type_id: param?.ddl_company_type_id,
                ddl_ref_by_id: param?.ddl_ref_by_id,
                atc_company_name: param?.atc_company_name,
                ddl_doctor_name_id: param?.ddl_doctor_name_id,
                atc_tpa: param?.atc_tpa,
                is_registration_charge: true,
                item_id:
                  chargesData?.data?.find(
                    (x: { label: string }) =>
                      x?.label === "Registration Charge",
                  )?.item_id ?? "",
                item_code:
                  chargesData?.data?.find(
                    (x: { label: string }) =>
                      x?.label === "Registration Charge",
                  )?.item_code ?? "",
                item_name:
                  chargesData?.data?.find(
                    (x: { label: string }) =>
                      x?.label === "Registration Charge",
                  )?.item_name ?? "",
                price_amount:
                  chargesData?.data?.find(
                    (x: { label: string }) =>
                      x?.label === "Registration Charge",
                  )?.price ?? "",
                is_applicable: true,
                price_list_id:
                  chargesData?.data?.find(
                    (x: { label: string }) =>
                      x?.label === "Registration Charge",
                  )?.price_list_id ?? "",
                appointment_date: param?.dt_appointment_date
                  ? format(new Date(param?.dt_appointment_date), "yyyy-MM-dd")
                  : null,

                doctor_full_fee_flag:
                  chargesData?.data?.find(
                    (x: { label: string }) =>
                      x?.label === "Registration Charge",
                  )?.doctor_full_fee_flag ?? "",
                receipt_mode_id: param?.ddl_payment_mode_id,
                receipt_mode: paymentMode?.display_name ?? "",
                txt_demand_draft_number:
                  demandDraftData?.txt_demand_draft_number ?? "",
                swt_narration: demandDraftData?.swt_narration ?? "",
                txt_bank_name: demandDraftData?.txt_bank_name ?? "",
                txt_branch_name: demandDraftData?.txt_branch_name ?? "",

                ddl_deposite_to_id: narationData?.ddl_deposite_to_id ?? 0,
              });
            }
          }
          if (vValues?.chk_renewal_charge === true) {
            if (
              selectedModeCode === "Credit Card" ||
              selectedModeCode === "Debit Card"
            ) {
              chargeJSONData?.push({
                is_renewal_charge: true,
                ddl_department_id: param?.ddl_department_id,
                ddl_ref_type_id: param?.ddl_ref_type_id,
                ddl_company_type_id: param?.ddl_company_type_id,
                ddl_ref_by_id: param?.ddl_ref_by_id,
                atc_company_name: param?.atc_company_name,
                ddl_doctor_name_id: param?.ddl_doctor_name_id,
                atc_tpa: param?.atc_tpa,
                item_id:
                  chargesData?.data?.find(
                    (x: { label: string }) => x?.label === "Renewal Charge",
                  )?.item_id ?? "",
                item_code:
                  chargesData?.data?.find(
                    (x: { label: string }) => x?.label === "Renewal Charge",
                  )?.item_code ?? "",
                item_name:
                  chargesData?.data?.find(
                    (x: { label: string }) => x?.label === "Renewal Charge",
                  )?.item_name ?? "",
                price_amount:
                  chargesData?.data?.find(
                    (x: { label: string }) => x?.label === "Renewal Charge",
                  )?.price ?? "",
                is_applicable: true,
                price_list_id:
                  chargesData?.data?.find(
                    (x: { label: string }) => x?.label === "Renewal Charge",
                  )?.price_list_id ?? "",
                appointment_date: param?.dt_appointment_date
                  ? format(new Date(param?.dt_appointment_date), "yyyy-MM-dd")
                  : null,

                doctor_full_fee_flag:
                  chargesData?.data?.find(
                    (x: { label: string }) => x?.label === "Renewal Charge",
                  )?.doctor_full_fee_flag ?? "",

                receipt_mode_id: param?.ddl_payment_mode_id,
                receipt_mode: paymentMode?.display_name ?? "",
                txt_transaction_number:
                  creditData?.txt_transaction_number ?? "",
                txt_card_number: creditData?.txt_card_number,
                txt_bank_name: creditData?.txt_bank_name ?? "",
                dt_expiry_date: creditData?.dt_expiry_date ?? "",
                ddl_deposite_to_id: narationData?.ddl_deposite_to_id ?? 0,
              });
            } else if (selectedModeCode === "Cheque") {
              chargeJSONData?.push({
                ddl_department_id: param?.ddl_department_id,
                is_renewal_charge: true,
                ddl_ref_type_id: param?.ddl_ref_type_id,
                ddl_company_type_id: param?.ddl_company_type_id,
                ddl_ref_by_id: param?.ddl_ref_by_id,
                atc_company_name: param?.atc_company_name,
                ddl_doctor_name_id: param?.ddl_doctor_name_id,
                atc_tpa: param?.atc_tpa,
                item_id:
                  chargesData?.data?.find(
                    (x: { label: string }) => x?.label === "Renewal Charge",
                  )?.item_id ?? "",
                item_code:
                  chargesData?.data?.find(
                    (x: { label: string }) => x?.label === "Renewal Charge",
                  )?.item_code ?? "",
                item_name:
                  chargesData?.data?.find(
                    (x: { label: string }) => x?.label === "Renewal Charge",
                  )?.item_name ?? "",
                price_amount:
                  chargesData?.data?.find(
                    (x: { label: string }) => x?.label === "Renewal Charge",
                  )?.price ?? "",
                is_applicable: true,
                price_list_id:
                  chargesData?.data?.find(
                    (x: { label: string }) => x?.label === "Renewal Charge",
                  )?.price_list_id ?? "",
                appointment_date: param?.dt_appointment_date
                  ? format(new Date(param?.dt_appointment_date), "yyyy-MM-dd")
                  : null,

                doctor_full_fee_flag:
                  chargesData?.data?.find(
                    (x: { label: string }) => x?.label === "Renewal Charge",
                  )?.doctor_full_fee_flag ?? "",
                receipt_mode_id: param?.ddl_payment_mode_id,
                receipt_mode: paymentMode?.display_name ?? "",
                txt_branch_name: chequeData?.txt_branch_name ?? "",
                txt_cheque_number: chequeData?.txt_cheque_number ?? "",
                txt_bank_name: chequeData?.txt_bank_name ?? "",
                dt_cheque_date: chequeData?.dt_cheque_date
                  ? new Date(chequeData?.dt_cheque_date)
                  : "",
                ddl_deposite_to_id: narationData?.ddl_deposite_to_id ?? 0,
              });
            } else if (
              selectedModeCode === "UPI" ||
              selectedModeCode === "Net Banking"
            ) {
              chargeJSONData?.push({
                is_renewal_charge: true,
                ddl_department_id: param?.ddl_department_id,
                ddl_ref_type_id: param?.ddl_ref_type_id,
                ddl_company_type_id: param?.ddl_company_type_id,
                ddl_ref_by_id: param?.ddl_ref_by_id,
                atc_company_name: param?.atc_company_name,
                ddl_doctor_name_id: param?.ddl_doctor_name_id,
                atc_tpa: param?.atc_tpa,
                item_id:
                  chargesData?.data?.find(
                    (x: { label: string }) => x?.label === "Renewal Charge",
                  )?.item_id ?? "",
                item_code:
                  chargesData?.data?.find(
                    (x: { label: string }) => x?.label === "Renewal Charge",
                  )?.item_code ?? "",
                item_name:
                  chargesData?.data?.find(
                    (x: { label: string }) => x?.label === "Renewal Charge",
                  )?.item_name ?? "",
                price_amount:
                  chargesData?.data?.find(
                    (x: { label: string }) => x?.label === "Renewal Charge",
                  )?.price ?? "",
                is_applicable: true,
                price_list_id:
                  chargesData?.data?.find(
                    (x: { label: string }) => x?.label === "Renewal Charge",
                  )?.price_list_id ?? "",
                appointment_date: param?.dt_appointment_date
                  ? format(new Date(param?.dt_appointment_date), "yyyy-MM-dd")
                  : null,

                doctor_full_fee_flag:
                  chargesData?.data?.find(
                    (x: { label: string }) => x?.label === "Renewal Charge",
                  )?.doctor_full_fee_flag ?? "",
                receipt_mode_id: param?.ddl_payment_mode_id,
                receipt_mode: paymentMode?.display_name ?? "",
                txt_transaction_number: upiData?.txt_transaction_number ?? "",

                txt_upi_id: upiData?.txt_upi_id ?? "",

                ddl_deposite_to_id: narationData?.ddl_deposite_to_id ?? 0,
              });
            } else {
              chargeJSONData?.push({
                is_renewal_charge: true,
                ddl_department_id: param?.ddl_department_id,
                ddl_ref_type_id: param?.ddl_ref_type_id,
                ddl_company_type_id: param?.ddl_company_type_id,
                ddl_ref_by_id: param?.ddl_ref_by_id,
                atc_company_name: param?.atc_company_name,
                ddl_doctor_name_id: param?.ddl_doctor_name_id,
                atc_tpa: param?.atc_tpa,
                item_id:
                  chargesData?.data?.find(
                    (x: { label: string }) => x?.label === "Renewal Charge",
                  )?.item_id ?? "",
                item_code:
                  chargesData?.data?.find(
                    (x: { label: string }) => x?.label === "Renewal Charge",
                  )?.item_code ?? "",
                item_name:
                  chargesData?.data?.find(
                    (x: { label: string }) => x?.label === "Renewal Charge",
                  )?.item_name ?? "",
                price_amount:
                  chargesData?.data?.find(
                    (x: { label: string }) => x?.label === "Renewal Charge",
                  )?.price ?? "",
                is_applicable: true,
                price_list_id:
                  chargesData?.data?.find(
                    (x: { label: string }) => x?.label === "Renewal Charge",
                  )?.price_list_id ?? "",
                appointment_date: param?.dt_appointment_date
                  ? format(new Date(param?.dt_appointment_date), "yyyy-MM-dd")
                  : null,

                doctor_full_fee_flag:
                  chargesData?.data?.find(
                    (x: { label: string }) => x?.label === "Renewal Charge",
                  )?.doctor_full_fee_flag ?? "",
                receipt_mode_id: param?.ddl_payment_mode_id,
                receipt_mode: paymentMode?.display_name ?? "",
                txt_demand_draft_number:
                  demandDraftData?.txt_demand_draft_number ?? "",
                swt_narration: demandDraftData?.swt_narration ?? "",
                txt_bank_name: demandDraftData?.txt_bank_name ?? "",
                txt_branch_name: demandDraftData?.txt_branch_name ?? "",

                ddl_deposite_to_id: narationData?.ddl_deposite_to_id ?? 0,
              });
            }
          }

          if (
            selectedModeCode === "Credit Card" ||
            selectedModeCode === "Debit Card"
          ) {
            payment1jsons = {
              txt_price_amount_1:
                Number(param?.txt_pay_amount) > 0
                  ? Number(param?.txt_pay_amount)
                  : (totalAmount ?? null),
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
                  : (totalAmount ?? null),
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
                  : (totalAmount ?? null),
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
                  : (totalAmount ?? null),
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
        },
        (param: FieldErrors<IdefaultData>) => {
          isValid = true;
          const fieldError = Object.keys(param)[0] as unknown as IdefaultData;
          const eProperty =
            fieldError as unknown as keyof FieldErrors<IdefaultData>;
          toast.error(param[eProperty]?.message);
        },
      )();
      return { params, chargeJSONData, payment1jsons, payment2jsons, isValid };
    },
    updateData: async () => {
      let params;
      let payment1jsons;
      let payment2jsons;
      let isValid = false;
      await handleSubmit(
        (param: IdefaultData) => {
          const [doctorVisitId, appointmentVisitTypeId] = String(
            param?.doctor_visit_id ?? "0|0",
          ).split("|");

          if (
            selectedModeCode === "Credit Card" ||
            selectedModeCode === "Debit Card"
          ) {
            params = {
              billing_line_id: param?.billing_line_id ?? 0,
              billing_header_id: param?.billing_header_id ?? 0,
              patient_id: props?.patientIds?.patient_id,
              doctor_visit_id: doctorVisitId,
              appointment_id: selectedSlotDetails?.appointment_id,
              appointment_visit_type_id: appointmentVisitTypeId,

              ddl_department_id: param?.ddl_department_id,
              ddl_ref_type_id: param?.ddl_ref_type_id,
              ddl_company_type_id: param?.ddl_company_type_id,
              ddl_ref_by_id: param?.ddl_ref_by_id,
              atc_company_name: param?.atc_company_name,
              ddl_doctor_name_id: param?.ddl_doctor_name_id,
              atc_tpa: param?.atc_tpa,
              item_id: priceDetails?.item_id ?? 0,
              item_code: priceDetails?.item_code ?? "",
              item_name: priceDetails?.item_name ?? "",
              price_amount: priceDetails?.price_amount ?? "",
              is_applicable: true,
              price_list_id: priceDetails?.price_list_id ?? "",
              appointment_date: param?.dt_appointment_date
                ? format(new Date(param?.dt_appointment_date), "yyyy-MM-dd")
                : null,
              doctor_full_fee_flag: priceDetails?.doctor_full_fee_flag ?? "",

              receipt_mode_id: param?.ddl_payment_mode_id,
              receipt_mode: paymentMode?.display_name ?? "",
              txt_transaction_number: creditData?.txt_transaction_number ?? "",
              txt_card_number: creditData?.txt_card_number,
              txt_bank_name: creditData?.txt_bank_name ?? "",
              dt_expiry_date: creditData?.dt_expiry_date ?? "",
              ddl_deposite_to_id: narationData?.ddl_deposite_to_id ?? 0,
            };
          } else if (selectedModeCode === "Cheque") {
            params = {
              billing_line_id: param?.billing_line_id ?? 0,
              billing_header_id: param?.billing_header_id ?? 0,
              patient_id: props?.patientIds?.patient_id,
              doctor_visit_id: doctorVisitId,
              appointment_id: selectedSlotDetails?.appointment_id,
              appointment_visit_type_id: appointmentVisitTypeId,

              ddl_department_id: param?.ddl_department_id,
              ddl_ref_type_id: param?.ddl_ref_type_id,
              ddl_company_type_id: param?.ddl_company_type_id,
              ddl_ref_by_id: param?.ddl_ref_by_id,
              atc_company_name: param?.atc_company_name,
              ddl_doctor_name_id: param?.ddl_doctor_name_id,
              atc_tpa: param?.atc_tpa,
              item_id: priceDetails?.item_id ?? 0,
              item_code: priceDetails?.item_code ?? "",
              item_name: priceDetails?.item_name ?? "",
              price_amount: priceDetails?.price_amount ?? "",
              is_applicable: true,
              price_list_id: priceDetails?.price_list_id ?? "",
              appointment_date: param?.dt_appointment_date
                ? format(new Date(param?.dt_appointment_date), "yyyy-MM-dd")
                : null,
              doctor_full_fee_flag: priceDetails?.doctor_full_fee_flag ?? "",

              receipt_mode_id: param?.ddl_payment_mode_id,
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
            selectedModeCode === "UPI" ||
            selectedModeCode === "Net Banking"
          ) {
            params = {
              billing_line_id: param?.billing_line_id ?? 0,
              billing_header_id: param?.billing_header_id ?? 0,
              patient_id: props?.patientIds?.patient_id,
              doctor_visit_id: doctorVisitId,
              appointment_id: selectedSlotDetails?.appointment_id,
              appointment_visit_type_id: appointmentVisitTypeId,

              ddl_department_id: param?.ddl_department_id,
              ddl_ref_type_id: param?.ddl_ref_type_id,
              ddl_company_type_id: param?.ddl_company_type_id,
              ddl_ref_by_id: param?.ddl_ref_by_id,
              atc_company_name: param?.atc_company_name,
              ddl_doctor_name_id: param?.ddl_doctor_name_id,
              atc_tpa: param?.atc_tpa,
              item_id: priceDetails?.item_id ?? 0,
              item_code: priceDetails?.item_code ?? "",
              item_name: priceDetails?.item_name ?? "",
              price_amount: priceDetails?.price_amount ?? "",
              is_applicable: true,
              price_list_id: priceDetails?.price_list_id ?? "",
              appointment_date: param?.dt_appointment_date
                ? format(new Date(param?.dt_appointment_date), "yyyy-MM-dd")
                : null,
              doctor_full_fee_flag: priceDetails?.doctor_full_fee_flag ?? "",
              receipt_mode_id: param?.ddl_payment_mode_id,
              receipt_mode: paymentMode?.display_name ?? "",
              txt_transaction_number: upiData?.txt_transaction_number ?? "",

              txt_upi_id: upiData?.txt_upi_id ?? "",

              ddl_deposite_to_id: narationData?.ddl_deposite_to_id ?? 0,
            };
          } else {
            params = {
              billing_line_id: param?.billing_line_id ?? 0,
              billing_header_id: param?.billing_header_id ?? 0,
              patient_id: props?.patientIds?.patient_id,
              doctor_visit_id: doctorVisitId,

              appointment_id: selectedSlotDetails?.appointment_id,
              appointment_visit_type_id: appointmentVisitTypeId,

              ddl_department_id: param?.ddl_department_id,
              ddl_ref_type_id: param?.ddl_ref_type_id,
              ddl_company_type_id: param?.ddl_company_type_id,
              ddl_ref_by_id: param?.ddl_ref_by_id,
              atc_company_name: param?.atc_company_name,
              ddl_doctor_name_id: param?.ddl_doctor_name_id,
              atc_tpa: param?.atc_tpa,
              item_id: priceDetails?.item_id ?? 0,
              item_code: priceDetails?.item_code ?? "",
              item_name: priceDetails?.item_name ?? "",
              price_amount: priceDetails?.price_amount ?? "",
              is_applicable: true,
              price_list_id: priceDetails?.price_list_id ?? "",
              appointment_date: param?.dt_appointment_date
                ? format(new Date(param?.dt_appointment_date), "yyyy-MM-dd")
                : null,
              doctor_full_fee_flag: priceDetails?.doctor_full_fee_flag ?? "",

              receipt_mode_id: param?.ddl_payment_mode_id,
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
              ddl_deposite_to_id_2: narationData?.ddl_deposite_to_id ?? 0,
            };
          } else if (
            selectedModeCode2 === "UPI" ||
            selectedModeCode2 === "Net Banking"
          ) {
            payment2jsons = {
              receipt_mode_id_2: param?.ddl_payment_mode_id_2,
              receipt_mode_2: paymentMode2?.display_name ?? "",
              txt_transaction_number_2: upiData2?.txt_transaction_number ?? "",
              txt_price_amount_2:
                Number(param?.txt_pay_amount_2) > 0
                  ? Number(param?.txt_pay_amount_2)
                  : null,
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

          if (
            selectedModeCode === "Credit Card" ||
            selectedModeCode === "Debit Card"
          ) {
            payment1jsons = {
              txt_price_amount_1:
                Number(param?.txt_pay_amount) > 0
                  ? Number(param?.txt_pay_amount)
                  : (totalAmount ?? null),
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
                  : (totalAmount ?? null),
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
                  : (totalAmount ?? null),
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
                  : (totalAmount ?? null),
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
        },
        (param: FieldErrors<IdefaultData>) => {
          isValid = true;
          const fieldError = Object.keys(param)[0] as unknown as IdefaultData;
          const eProperty =
            fieldError as unknown as keyof FieldErrors<IdefaultData>;
          toast.error(param[eProperty]?.message);
        },
      )();
      return { params, payment1jsons, payment2jsons, isValid };
    },
    refresh: async () => {
      ConsultationRefetch();
    },
    crearAll: async () => {
      setBillingLineId(0);
      setForceReset(uuidv4());
      reset({ ...initValues });
      await debitCreditCardRef?.current?.clearData();
      await debitCreditCardRef2?.current?.clearData();
      await upiQrRef?.current?.clearData();
      await upiQrRef2?.current?.clearData();
      await debitCreditCardRef?.current?.clearData();
      await debitCreditCardRef2?.current?.clearData();
      await demandDraftRef?.current?.clearData();
      await demandDraftRef2?.current?.clearData();
      await narrationRef?.current?.crearAll();
      await narrationRef2?.current?.crearAll();

      setIsEdit(false);
    },
  }));

  const [validProperties, setValidProperties] = React.useState({
    isAction: "",
    isValid: true,
  });
  const [segmentProperties, setSegmentProperty] = React.useState({
    isModelShow: false,
  });
  const [isEdit, setIsEdit] = React.useState(false);
  React.useEffect(() => {
    const chargeData = chargesData?.data;
    if (chargeData) {
      reset({
        ...getValues(),
        chk_renewal_charge:
          chargeData?.find(
            (x: { label: string }) => x?.label === "Renewal Charge",
          )?.value_checked === 1
            ? true
            : false,
        chk_consultation_fee:
          chargeData?.find(
            (x: { label: string }) => x?.label === "Consultation Fee",
          )?.value_checked === 1
            ? true
            : false,
        chk_diet_charge:
          chargeData?.find((x: { label: string }) => x?.label === "Diet Charge")
            ?.value_checked === 1
            ? true
            : false,
        chk_registration_charge:
          chargeData?.find(
            (x: { label: string }) => x?.label === "Registration Charge",
          )?.value_checked === 1
            ? true
            : false,
        chk_mo_charge:
          chargeData?.find((x: { label: string }) => x?.label === "MO Charge")
            ?.value_checked === 1
            ? true
            : false,
      });
    }
  }, [chargesData?.data]);
  const onHandlePayModeClick = () => {
    setSegmentProperty({ ...segmentProperties, isModelShow: true });
  };
  const handleClose = React.useCallback(() => {
    setSegmentProperty({ ...segmentProperties, isModelShow: false });
  }, []);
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

  const {
    isLoading: isconsulListLoading,
    error: consulListError,
    data: consulList,
    isFetching: isconsulListFetching,
    isError: isconsulListError,
    isRefetching: isconsulListRefetching,
    refetch: ConsultationRefetch,
  } = useQuery({
    queryKey: ["GetConsultationBills", props?.patientIds?.patient_id],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      return await GetConsultationBillsEP(
        "",
        props?.patientIds?.patient_id ?? 0,
        "",
        true,
        "",
      );
    },
  });

  React.useEffect(() => {
    if (props?.billingLineId) {
      setBillingLineId(props?.billingLineId);
    }
  }, [props?.billingLineId]);
  const {
    isLoading: isconsulDetailsListLoading,
    error: consulDetailsListError,
    data: consulDetailsList,
    isFetching: isconsulDetailsListFetching,
    isError: isconsulDetailsListError,
    isRefetching: isconsulDetailsListRefetching,
    refetch: ConDetailsRefetch,
  } = useQuery({
    queryKey: ["GetConsultationBills", "registration", billingLineId],
    enabled: billingLineId > 0,
    refetchOnWindowFocus: false,
    queryFn: async () => {
      return await GetConsultationBillDetailsEP("", billingLineId, true, "");
    },
  });

  console.log("customerType-----", customerType);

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

    if (narationData1) {
      handleClose();
    }
  };

  React.useEffect(() => {
    const apiData = consulDetailsList?.data && consulDetailsList?.data[0];

    reset({
      doctor_visit_id: apiData?.doctor_visit_id ?? 0,
      billing_line_id: apiData?.billing_line_id ?? 0,
      billing_header_id: apiData?.billing_header_id ?? 0,
      ddl_payment_mode_id: 1,
      ddl_item_name: apiData?.ddl_item_name ?? 0,
      appointment_id: apiData?.appointment_id ?? 0,
      appointment_visit_type_id: apiData?.appointment_visit_type_id ?? 0,
      dt_appointment_date: apiData?.dt_appointment_date
        ? new Date(apiData?.dt_appointment_date)
        : null,
      ddl_department_id: apiData?.ddl_department_id
        ? apiData?.ddl_department_id
        : 0,
      ddl_ref_type_id: apiData?.ddl_ref_type_id ?? 0,
      ddl_company_type_id: apiData?.ddl_company_type_id ?? 0,
      ddl_ref_by_id: apiData?.ddl_ref_by_id ? apiData?.ddl_ref_by_id : 0,
      atc_company_name: apiData?.atc_company_name ?? 0,
      ddl_doctor_name_id: apiData?.ddl_doctor_name_id
        ? apiData?.ddl_doctor_name_id
        : 0,
      atc_tpa: apiData?.atc_tpa ?? 0,
      doctor_full_fee_flag: apiData?.doctor_full_fee_flag ?? "Y",
    });
  }, [consulDetailsList?.data]);

  const UpdateButtonRef = React.useRef(null);
  const [updateProperties, setupdateProperties] = React.useState({
    isDisable: false,
    isCancel: false,
    isEditing: false,
  });
  const segmentDisable = (
    disabled?: boolean,
    isCancel?: boolean,
    isEditing?: boolean,
  ) => {
    setupdateProperties((prev) => ({
      ...prev,
      isDisable: disabled ?? false,
      isCancel: isCancel ?? false,
      isEditing: isEditing ?? false,
    }));
  };
  const getPermission = React.useMemo(() => {
    const segmentList =
      (props?.segmentPermission && props?.segmentPermission.segment_list) || [];

    const permission = segmentList.find(
      (segment: { segment_code?: string }) =>
        segment?.segment_code === "tab_registration_consultation_details",
    );
    return {
      add_allowed: permission?.segment_add_allowed ?? false,
      update_allowed: permission?.segment_update_allowed ?? false,
      delete_allowed: permission?.segment_delete_allowed ?? false,
      print_allowed_allowed: permission?.segment_print_allowed ?? false,
      cancel_allowed: permission?.segment_cancel_allowed ?? false,
    };
  }, [props?.segmentPermission]);
  const watchBillingId = watch("billing_line_id");

  React.useEffect(() => {
    if (props?.patientIds?.patient_id > 0) {
      setIsEdit(true);
    }
  }, [props?.patientIds?.patient_id]);
  React.useEffect(() => {
    if (Number(billingLineId) > 0) {
      setIsEdit(true);
    }
  }, [billingLineId]);

  React.useEffect(() => {
    if (Number(billingLineId) > 0) {
      setupdateProperties((prev) => ({
        ...prev,
        isDisable: true,
        isEditing: false,
      }));
    }
    // setFocus("dt_admission_date_time")
  }, [Number(billingLineId)]);
  const vValue = getValues();
  const docId = doctorList?.find(
    (x) => x?.employee_id === vValue?.ddl_doctor_name_id,
  );
  const [slotDetailsRaw, setSlotDetailsRaw] = React.useState<{
    message: { description: string };
  }>();
  const doctorVisitIdWatch = watch("doctor_visit_id");

  const { data: slotTimeList } = useQuery({
    queryKey: [
      "GetDoctorVisitTimeEP",
      "fds_consultation_seg_registration",
      vValue?.ddl_doctor_name_id,
      docId?.doctor_id,
      vValue?.dt_appointment_date,
      props?.patientIds?.patient_id,
      departmentId,
    ],
    enabled: Number(docId?.doctor_id ?? 0) > 0 || Number(departmentId ?? 0) > 0,
    queryFn: async () => {
      const res = await GetDoctorVisitTimeEP(
        docId?.doctor_id ? Number(docId?.doctor_id) : 0,
        1,
        "Patient",
        true,
        5,
        1,
        JSON.stringify({
          appointment_date: toSqlDate(vValue?.dt_appointment_date),
          invoice_date_time: toSqlDateTime(vValue?.dt_appointment_date),
          patient_id: props?.patientIds?.patient_id,
          billing_header_id: vValue?.billing_header_id,
          department_id: departmentId,
          employee_id: vValue?.ddl_doctor_name_id ?? null,
        }),
      );

      setSlotDetailsRaw(res);

      const data = res?.data ?? [];

      return data;
    },
  });

  console.log("priceDetails--", priceDetails);

  const defaultRegularSlot = React.useMemo(() => {
    if (!slotTimeList?.length) {
      return null;
    }

    if ((selectedItem?.visit_type_id ?? 0) > 0) {
      const visitTypeSlot = slotTimeList.find(
        (x: IGetDoctorVisitTimeEP) =>
          Number(x.visit_type_id ?? 0) === Number(selectedItem?.visit_type_id),
      );

      if (visitTypeSlot) {
        return visitTypeSlot;
      }
    }

    return slotTimeList.find(
      (x: IGetDoctorVisitTimeEP) => x.visit_type?.toLowerCase() === "regular",
    );
  }, [slotTimeList, selectedItem?.visit_type_id]);

  React.useEffect(() => {
    const currentValue = String(doctorVisitIdWatch ?? "");

    const [doctorVisitId, appointmentVisitTypeId] = String(
      currentValue ?? "0|0",
    ).split("|");

    if (Number(doctorVisitId) > 0 || Number(appointmentVisitTypeId) > 0) {
      return;
    }

    if (!defaultRegularSlot) {
      return;
    }

    const defaultVal = `${defaultRegularSlot?.doctor_visit_id ?? 0}|${
      defaultRegularSlot?.appointment_visit_type_id ?? 0
    }`;

    setValue("doctor_visit_id", defaultVal, {
      shouldValidate: true,
      shouldDirty: true,
    });
  }, [defaultRegularSlot, doctorVisitIdWatch, setValue]);
  const [saving, setSaving] = React.useState(false);
  React.useEffect(() => {
    if (Number(billingLineId) < 1) {
      setValue("dt_appointment_date", new Date());
    }
  }, [billingLineId]);
  React.useEffect(() => {
    if (Number(billingLineId ?? 0) < 1) {
      const defCode = profileMap?.["ORG_DEFAULT_PRIMARY_CUSTOMER_TYPE_CODE"];

      applyDefault(
        sponserTypeList?.data,
        defCode,
        "code",
        "id",
        "ddl_company_type_id",
        setValue,
      );
    }
  }, [sponserTypeList?.data, profileMap, forceReset, billingLineId]);

  React.useEffect(() => {
    if (Number(billingLineId < 1)) {
      const defCode = profileMap?.["ORG_DEFAULT_PRIMARY_CUSTOMER_CODE"];

      applyDefaultObject(
        customerList?.data,
        defCode,
        "customer_code",
        "atc_company_name",
        setValue,
      );
    }
  }, [customerList?.data, profileMap, forceReset, billingLineId]);
  React.useEffect(() => {
    if (Number(billingLineId) < 1) {
      const defCode = profileMap?.["ORG_DEFAULT_PRIMARY_REFERED_BY_TYPE_CODE"];

      applyDefault(
        reftypeData?.data,
        defCode,
        "referred_type",
        "referred_type_id",
        "ddl_ref_type_id",
        setValue,
      );
    }
  }, [reftypeData?.data, profileMap, forceReset, billingLineId]);

  React.useEffect(() => {
    if (Number(billingLineId) < 1) {
      const defCode = profileMap?.["ORG_DEFAULT_PRIMARY_REFERED_BY_CODE"];

      applyDefault(
        primaryReferredByList?.data,
        defCode,
        "referred_by_code",
        "referred_by_id",
        "ddl_ref_by_id",
        setValue,
      );
    }
  }, [primaryReferredByList?.data, profileMap, forceReset, billingLineId]);
  console.log(
    "billingLineId",
    billingLineId,
    isEdit,
    getPermission,
    getPermission?.add_allowed,
    props?.patientIds,
  );

  const handleOnNew = () => {
    setIsEdit(false);
    setFocus("ddl_department_id");
    setForceReset(uuidv4());
    reset({ ...initValues });
    setBillingLineId(0);
  };

  const selectedSlotDetails = React.useMemo(() => {
    if (!doctorVisitIdWatch) {
      return null;
    }

    const [doctorVisitId, appointmentVisitTypeId] =
      String(doctorVisitIdWatch).split("|");

    return slotTimeList?.find(
      (x: IGetDoctorVisitTimeEP) =>
        Number(x.doctor_visit_id ?? 0) === Number(doctorVisitId) ||
        Number(x.appointment_visit_type_id ?? 0) ===
          Number(appointmentVisitTypeId),
    ) as IGetDoctorVisitTimeEP;
  }, [slotTimeList, doctorVisitIdWatch]);

  const handleOnSubheaderButtonClick = (flag: buttonCodes, value: string) => {
    if (flag === "UPDATE") {
      props?.handleOnConsultationSave();
    } else if (flag === "EDIT") {
      setIsEdit(false);
    } else if (flag === "CANCEL") {
      setIsEdit(true);
    }
  };
  const [printBillLoading, setPrintBillLoading] = React.useState(false);
  const billingHeaderIdWatch = watch("billing_header_id");
  const [isTokenPrint, setIsTokenPrint] = React.useState(false);

  const handleBillTokenOPDPrint = async () => {
    try {
      setIsTokenPrint(true);

      const res = await GetCombinedBillingTokenRegistrationReportEP({
        web_page_url: "BMS/bms_opd_billing",
        billing_web_page_url: "BMS/bms_opd_billing",
        token_web_page_url: "",
        registration_web_page_url: "FDS/fds_patient_registration_form",
        patient_id: props?.patientIds?.patient_id ?? 0,
        ssn: props?.patientIds?.registration_id ?? "",
        patient_encounter_id: 0,
        billing_header_id: billingHeaderIdWatch,
        web_page_id: 0,
        report_code: "OPD_TICKET_PRINT",
        billing_report_code: "OPD_BILLING_PRINT",
        token_report_code: "OPD_TICKET_PRINT",
        registration_report_code: "REGISTRATION_PRINT",
        user_id: 1,
        status: true,
        flag: "OPD",
        org_id: 5,
        session_id: "",
        language_id: 0,
        location_id: 0,
        installation_id: 1,
        json_filter: "",
        is_header: true,
        argument_one: "",
        report_flag: "PRINT",
        search_key: "",
        output_type: "",
        combo_code: "BILLING_TOKEN",
      });

      let url = URL.createObjectURL(res.body as Blob);

      const printJS = await import("print-js").then((mod) => mod.default);

      const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);

      if (isMobile) {
        window.open(url, "_blank");
      } else {
        printJS({ printable: url, type: "pdf", showModal: true });
      }

      URL.revokeObjectURL(url);
    } catch (error) {
      toast.error("Something went wrong. Please again");
    } finally {
      setIsTokenPrint(false);
    }
  };

  const handleAllOPDPrint = async () => {
    try {
      setIsTokenPrint(true);

      const res = await GetCombinedBillingTokenRegistrationReportEP({
        web_page_url: "BMS/bms_opd_billing",
        billing_web_page_url: "BMS/bms_opd_billing",
        token_web_page_url: "",
        registration_web_page_url: "FDS/fds_patient_registration_form",
        patient_id: props?.patientIds?.patient_id ?? 0,
        ssn: props?.patientIds?.registration_id ?? "",
        patient_encounter_id: 0,
        billing_header_id: billingHeaderIdWatch,
        web_page_id: 0,
        report_code: "OPD_TICKET_PRINT",
        billing_report_code: "OPD_BILLING_PRINT",
        token_report_code: "OPD_TICKET_PRINT",
        registration_report_code: "REGISTRATION_PRINT",
        user_id: 1,
        status: true,
        flag: "OPD",
        org_id: 5,
        session_id: "",
        language_id: 0,
        location_id: 0,
        installation_id: 1,
        json_filter: "",
        is_header: true,
        argument_one: "",
        report_flag: "PRINT",
        search_key: "",
        output_type: "",
        combo_code: "BILLING_TOKEN_REGISTRATION",
      });

      let url = URL.createObjectURL(res.body as Blob);

      const printJS = await import("print-js").then((mod) => mod.default);

      const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
      if (isMobile) {
        window.open(url, "_blank");
      } else {
        const printJS = await import("print-js").then((mod) => mod.default);
        printJS({
          printable: url,
          type: "pdf",
          onLoadingStart: () => {
            backdrop.show("Printing...");
          },
          onLoadingEnd: () => {
            backdrop.update("Printing dialog opening...");
          },
          onPrintDialogClose: () => {
            backdrop.hide();
          },
        });
      }

      URL.revokeObjectURL(url);
    } catch (error) {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsTokenPrint(false);
    }
  };

  const handleOPDTicketPrint = async () => {
    try {
      setIsTokenPrint(true);

      const res = await GetOPDTicketDetailReportEP({
        web_page_url: "BMS/bms_opd_billing",
        billing_header_id: billingHeaderIdWatch,
        report_code: "OPD_TICKET_PRINT",
        flag: "OPD",
        status: true,
        org_id: 5,
        installation_id: 1,
        patient_encounter_id:
          consulDetailsList?.data[0]?.patient_encounter_id ?? 0,
        patient_id: props?.patientIds?.patient_id,
      });

      let url = URL.createObjectURL(res.body as Blob);

      const printJS = await import("print-js").then((mod) => mod.default);

      const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
      if (isMobile) {
        window.open(url, "_blank");
      } else {
        const printJS = await import("print-js").then((mod) => mod.default);
        printJS({
          printable: url,
          type: "pdf",
          onLoadingStart: () => {
            backdrop.show("Printing...");
          },
          onLoadingEnd: () => {
            backdrop.update("Printing dialog opening...");
          },
          onPrintDialogClose: () => {
            backdrop.hide();
          },
        });
      }

      URL.revokeObjectURL(url);
    } catch (error) {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsTokenPrint(false);
    }
  };

  const OnHandlePrintBill = async () => {
    try {
      setPrintBillLoading(true);
      const webPageUrl = "BMS/bms_opd_billing";

      let res = await GetOPDBillingPrintEP({
        web_page_url: webPageUrl,
        billing_header_id: billingHeaderIdWatch ?? 0,
        report_code: "OPD_BILLING_PRINT",
        flag: "",
        status: true,
        org_id: 5,
        installation_id: 1,
      });

      let url = URL.createObjectURL(res.body as Blob);

      const printJS = await import("print-js").then((mod) => mod.default);

      const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
      if (isMobile) {
        window.open(url, "_blank");
      } else {
        const printJS = await import("print-js").then((mod) => mod.default);
        printJS({
          printable: url,
          type: "pdf",
          onLoadingStart: () => {
            backdrop.show("Printing...");
          },
          onLoadingEnd: () => {
            backdrop.update("Printing dialog opening...");
          },
          onPrintDialogClose: () => {
            backdrop.hide();
          },
        });
      }

      URL.revokeObjectURL(url);
    } catch (error) {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setPrintBillLoading(false);
    }
  };
  console.log(
    "billingLineId---",
    Number(billingLineId) > 0 && isEdit && getPermission?.add_allowed,
  );
  const handleOnSubheaderSplitButtonClick = (flag: string, value: string) => {
    if (flag === "PRINT_ALL") {
      handleAllOPDPrint();
    } else if (flag === "PRINT_BILL") {
      OnHandlePrintBill();
    } else if (flag === "PRINT_TOKEN") {
      handleOPDTicketPrint();
    } else if (flag === "BILL_TOKEN") {
      handleBillTokenOPDPrint();
    }
  };

  const handleOnSubheaderSplitButtonClick1 = (flag: string, value: string) => {
    if (flag === "SAVE") {
      props?.handleOnConsultationSave();
    } else if (flag === "SAVE_PRINT_ALL") {
      props?.handleOnConsultationSave();
      handleAllOPDPrint();
    } else if (flag === "SAVE_PRINT_BILL") {
      props?.handleOnConsultationSave();
      OnHandlePrintBill();
    } else if (flag === "SAVE_PRINT_TOKEN") {
      props?.handleOnConsultationSave();
      handleOPDTicketPrint();
    }
  };

  console.log("selectedModeCode---", Number(props?.patientIds?.patient_id));
  const columns = props?.tab_consultation_details?.columns;

  const fieldValidations = React.useCallback(
    (flag: validationFlag) => {
      const defaultReturn = undefined;

      switch (flag) {
        case "SPONSOR_TYPE": {
          return columns?.ddl_sponsor_type?.column_visibility &&
            columns?.ddl_sponsor_type?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.ddl_sponsor_type
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.ddl_sponsor_type?.column_display_name_1,
                  columns?.ddl_sponsor_type?.column_not_null,
                ),
              }
            : defaultReturn;
        }
        case "SPONSOR_NAME": {
          return columns?.atc_sponsor_name?.column_visibility &&
            columns?.atc_sponsor_name?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.atc_sponsor_name
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.atc_sponsor_name?.column_display_name_1,
                  columns?.atc_sponsor_name?.column_not_null,
                ),
              }
            : defaultReturn;
        }
        case "DEPARTMENT": {
          return columns?.ddl_department?.column_visibility &&
            columns?.ddl_department?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.ddl_department
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.ddl_department?.column_display_name_1,
                  columns?.ddl_department?.column_not_null,
                ),
              }
            : defaultReturn;
        }
        case "ITEM": {
          return columns?.ddl_item?.column_visibility &&
            columns?.ddl_item?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.ddl_item
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.ddl_item?.column_display_name_1,
                  columns?.ddl_item?.column_not_null,
                ),
              }
            : defaultReturn;
        }
        case "APPOINTMENT_DATE": {
          return columns?.dt_appointment_date?.column_visibility &&
            columns?.dt_appointment_date?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.dt_appointment_date
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.dt_appointment_date?.column_display_name_1,
                  columns?.dt_appointment_date?.column_not_null,
                ),
              }
            : defaultReturn;
        }
        case "APPOINTMENT_TYPE": {
          return columns?.ddl_appointment_type?.column_visibility &&
            columns?.ddl_appointment_type?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.ddl_appointment_type
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.ddl_appointment_type?.column_display_name_1,
                  columns?.ddl_appointment_type?.column_not_null,
                ),
              }
            : defaultReturn;
        }
        case "DOCTOR": {
          return columns?.ddl_doctor?.column_visibility &&
            columns?.ddl_doctor?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.ddl_doctor
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.ddl_doctor?.column_display_name_1,
                  columns?.ddl_doctor?.column_not_null,
                ),
              }
            : defaultReturn;
        }

        case "PAY_MODE": {
          return columns?.ddl_pay_mode?.column_visibility &&
            columns?.ddl_pay_mode?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.ddl_pay_mode
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.ddl_pay_mode?.column_display_name_1,
                  columns?.ddl_pay_mode?.column_not_null,
                ),
              }
            : defaultReturn;
        }
        case "REF_BY": {
          return columns?.ddl_ref_by?.column_visibility &&
            columns?.ddl_ref_by?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.ddl_ref_by
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.ddl_ref_by?.column_display_name_1,
                  columns?.ddl_ref_by?.column_not_null,
                ),
              }
            : defaultReturn;
        }
        case "REF_TYPE": {
          return columns?.ddl_ref_type?.column_visibility &&
            columns?.ddl_ref_type?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.ddl_ref_type
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.ddl_ref_type?.column_display_name_1,
                  columns?.ddl_ref_type?.column_not_null,
                ),
              }
            : defaultReturn;
        }

        default: {
          return defaultReturn;
        }
      }
    },
    [columns],
  );
  return (
    <FormProvider {...formMethods}>
      <LayoutSet1
        title={"Consultation Details"}
        subtitle={
          <Stack direction="row" flexWrap="wrap">
            {chargesData?.data?.map((x: any) => {
              if (x?.label === "Registration Charge") {
                return (
                  <CheckboxRF
                    key="registration"
                    name="chk_registration_charge"
                    label={x?.label}
                  />
                );
              }

              if (x?.label === "Consultation Fee") {
                return (
                  <CheckboxRF
                    key="consultation"
                    name="chk_consultation_fee"
                    label={x?.label}
                  />
                );
              }

              if (x?.label === "Renewal Charge") {
                return (
                  <CheckboxRF
                    key="renewal"
                    name="chk_renewal_charge"
                    label={x?.label}
                  />
                );
              }

              return null;
            })}
          </Stack>
        }
        toolbar={
          <Stack
            direction={"row"}
            sx={{
              display: "flex",
            }}
            gap={1}
          >
            {columns?.ddl_sponsor_type?.column_visibility && (
              <FormLabelAT>
                {" "}
                {columns?.ddl_sponsor_type?.column_display_name_1}
              </FormLabelAT>
            )}
            {columns?.ddl_sponsor_type?.column_visibility && (
              <SelectRF
                name="ddl_company_type_id"
                disabled={isEdit || Number(billingLineId) > 0}
                isRequired={columns?.ddl_sponsor_type?.column_not_null}
                rules={fieldValidations("SPONSOR_TYPE")}
              >
                {sponserTypeList?.data?.map(
                  (data: { id: number; value: number }) => (
                    <Option key={data.id} value={data.id}>
                      {data.value}
                    </Option>
                  ),
                )}
              </SelectRF>
            )}

            {columns?.atc_sponsor_name?.column_visibility && (
              <FormLabelAT>
                {" "}
                {columns?.atc_sponsor_name?.column_display_name_1 ?? ""}
              </FormLabelAT>
            )}
            {columns?.atc_sponsor_name?.column_visibility && (
              <AutoCompleteRF<ICustomer>
                filterSelectedOptions={true}
                name="atc_company_name"
                isRequired={columns?.atc_sponsor_name?.column_not_null}
                disabled={isEdit || Number(billingLineId) > 0}
                onBlur={() => {
                  refetchCharges();
                }}
                rules={fieldValidations("SPONSOR_NAME")}
                optionList={customerList?.data ?? []}
                getOptionLabel={(option: ICustomer) =>
                  `${option.customer_name}`
                }
                isOptionEqualToValue={(option: ICustomer, value: ICustomer) =>
                  option.customer_id === value.customer_id
                }
                renderOption={(
                  propss: Omit<React.HTMLAttributes<HTMLLIElement>, "color">,
                  option: ICustomer,
                ) => {
                  return (
                    <AutocompleteOption
                      {...propss}
                      key={`${option?.customer_id}_${option?.customer_location_id}`}
                    >
                      <ListItemDecorator>
                        <Avatar
                          sx={{
                            bgcolor: deepOrange[500],
                            color: "white",
                            width: 30,
                            height: 30,
                            fontSize: "12px",
                            fontWeight: 400,
                            alignItems: "center",
                          }}
                        >
                          {option?.photo_base64
                            ? null
                            : option?.customer_name?.[0] || "?"}
                        </Avatar>
                      </ListItemDecorator>
                      <ListItemContent
                        sx={{
                          fontSize: "xs",
                          color: "#080807",
                          fontWeight: 500,
                        }}
                      >
                        {option.customer_name}
                        <Typography fontSize={"10px"}>
                          {option.customer_number} |{" "}
                          {option?.customer_location_name}
                        </Typography>
                      </ListItemContent>
                    </AutocompleteOption>
                  );
                }}
                defaultValue={null}
              ></AutoCompleteRF>
            )}

            <Tooltip
              arrow
              variant="soft"
              title={
                <Box>
                  {vValues?.chk_registration_charge === true && (
                    <Typography level="title-sm">
                      {" "}
                      Registration Charge :
                      {Number(
                        chargesData?.data?.find(
                          (x: { label: string }) =>
                            x?.label === "Registration Charge",
                        )?.price ?? "0",
                      )}
                    </Typography>
                  )}

                  {priceDetails && (
                    <Typography level="title-sm">
                      Consultation Fee :{" "}
                      {Number(priceDetails?.price_amount ?? "0")}
                    </Typography>
                  )}

                  {vValues?.chk_renewal_charge && (
                    <Typography level="title-sm">
                      Renewal Charge :
                      {Number(
                        chargesData?.data?.find(
                          (x: { label: string }) =>
                            x?.label === "Renewal Charge",
                        )?.price ?? "0",
                      )}
                    </Typography>
                  )}
                </Box>
              }
            >
              <FormLabelAT>T.P.Amt : ₹ {totalAmount}</FormLabelAT>
            </Tooltip>

            <IconButton
              onClick={() => ConsultationRefetch()}
              loading={isconsulListRefetching}
              title={"Refresh"}
            >
              <CachedIcon fontSize={"small"} />
            </IconButton>
            {columns?.ddl_pay_mode?.column_visibility && (
              <Tooltip arrow title={"Pay Mode"}>
                <FormLabelAT style={{ marginRight: "-12px" }}>
                  {columns?.ddl_pay_mode?.column_display_name_1 ?? ""} :
                </FormLabelAT>
              </Tooltip>
            )}

            {columns?.ddl_pay_mode?.column_visibility && (
              <SelectRF
                name="ddl_payment_mode_id"
                disabled={billingLineId > 0 || isEdit}
                isRequired={columns?.ddl_pay_mode?.column_not_null}
                onChange={() => onHandlePayModeClick()}
                rules={fieldValidations("PAY_MODE")}
                renderValue={(option: any) => {
                  const code = option?.value;
                  const found = paymentModeData?.find(
                    (x: any) => x?.receipt_mode_id === code,
                  );
                  if (!found) return <span>{code ?? ""}</span>;
                  return (
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                      {found.icon}
                      {found.display_name}
                    </Box>
                  );
                }}
                // onChange={()=> onHandlePayModeClick();}
                endDecorator={
                  selectedModeCode != "CH" && (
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
                {paymentModeData?.map((option: IPaymentMode, index: number) => (
                  <Option
                    key={option?.receipt_mode_id}
                    value={option?.receipt_mode_id}
                  >
                    <ListItemDecorator>{option?.icon}</ListItemDecorator>
                    {option?.display_name}
                  </Option>
                ))}
              </SelectRF>
            )}

            {props?.patientIds?.patient_id > 0 && billingHeaderIdWatch > 0 && (
              <Splitbtn
                P_ButtonSet={{
                  isPrintAllVisible: true,
                  isPrintAllLoading: isTokenPrint,
                  isPrintBillVisible: true,
                  isPrintBillLoading: isTokenPrint,
                  isPrintTokenVisible: true,
                  isPrintTokenLoading: isTokenPrint,
                  isPrintBillTokenVisible: true,
                  isPrintBillTokenLoading: isTokenPrint,
                }}
                handleOnSubheaderSplitButtonClick={
                  handleOnSubheaderSplitButtonClick
                }
              />
            )}
            <UpdateButtonContainer
              handleOnSubheaderButtonClick={handleOnSubheaderButtonClick}
              id={Number(props?.patientIds?.patient_id)}
              P_ButtonSet={{
                isUpdateVisible:
                  getPermission?.update_allowed &&
                  Number(billingLineId) > 0 &&
                  !isEdit,
                isCancelVisible:
                  getPermission?.cancel_allowed &&
                  Number(billingLineId) > 0 &&
                  !isEdit,

                isEditVisible:
                  Number(billingLineId) > 0 &&
                  isEdit &&
                  getPermission?.add_allowed,
                isUpdateLoading: props?.consulSaving,
                // isEditLoading: false,
                // isCancelLoading: false,
              }}
              is_Disable={segmentDisable}
              is_Valid={{
                valid: validProperties?.isValid,
                action: validProperties?.isAction,
              }}
              ref={UpdateButtonRef}
            >
              {props?.patientIds?.patient_id > 0 &&
                (Number(billingLineId) === 0 ||
                  (Number(billingLineId) > 0 && isEdit)) && (
                  <Button onClick={() => handleOnNew()}>New</Button>
                )}
              {Number(billingLineId) === 0 && (
                <Splitbtn
                  P_ButtonSet={{
                    isSaveVisible: true,
                    isSaveLoading: props?.consulSaving,
                    isSavePrintAllVisible: true,
                    isSavePrintAllLoading: props?.consulSaving,
                    isSavePrintBillVisible: true,
                    isSavePrintBillLoading: props?.consulSaving,
                    isSavePrintTokenVisible: true,
                    isSavePrintTokenLoading: props?.consulSaving,
                  }}
                  handleOnSubheaderSplitButtonClick={
                    handleOnSubheaderSplitButtonClick1
                  }
                />
              )}
            </UpdateButtonContainer>
          </Stack>
          // </Grid>
        }
      >
        <Grid container sx={containerSpacing2CSS}>
          <Grid
            xs={consulList?.data?.length > 0 ? 8 : 12}
            container
            sx={containerSpacing2CSS}
          >
            {columns?.ddl_department?.column_visibility && (
              <Grid
                xs={12}
                md={consulList?.data?.length > 0 ? 4 : 1.5}
                sx={{
                  order: columns?.ddl_department?.column_sequence_no,
                }}
              >
                <SelectRF
                  name="ddl_department_id"
                  label={columns?.ddl_department?.column_display_name_1}
                  title={columns?.ddl_department?.column_tool_tip ?? ""}
                  disabled={isEdit || Number(billingLineId) > 0}
                  isRequired={columns?.ddl_department?.column_not_null}
                  rules={fieldValidations("DEPARTMENT")}
                >
                  {departmentList.map((d: any) => (
                    <Option key={d.department_id} value={d.department_id}>
                      {d.department_name}
                    </Option>
                  ))}
                </SelectRF>
              </Grid>
            )}
            {columns?.ddl_doctor?.column_visibility && (
              <Grid
                xs={12}
                md={consulList?.data?.length > 0 ? 4 : 1.5}
                sx={{ order: columns?.ddl_doctor?.column_sequence_no }}
              >
                <SelectRF
                  name="ddl_doctor_name_id"
                  label={columns?.ddl_doctor?.column_display_name_1}
                  disabled={isEdit || Number(billingLineId) > 0}
                  onBlur={() => {
                    refetchCharges();
                  }}
                  isRequired={columns?.ddl_doctor?.column_not_null}
                  rules={fieldValidations("DOCTOR")}
                >
                  {doctorList.map((d) => (
                    <Option key={d.employee_id} value={d.employee_id}>
                      {d.employee_name}
                    </Option>
                  ))}
                </SelectRF>
              </Grid>
            )}
            {columns?.ddl_item?.column_visibility && (
              <Grid
                xs={12}
                md={consulList?.data?.length > 0 ? 4 : 2}
                sx={{ order: columns?.ddl_item?.column_sequence_no }}
              >
                <SelectRF
                  name="ddl_item_name"
                  label={columns?.ddl_item?.column_display_name_1}
                  title={columns?.ddl_item?.column_tool_tip}
                  isRequired={columns?.ddl_item?.column_not_null}
                  disabled={isEdit || Number(billingLineId) > 0}
                  rules={fieldValidations("ITEM")}
                >
                  {filteredBillingItems?.map((x: IBillingItemWithUom) => (
                    <Option key={x?.item_id} value={x?.item_id}>
                      {x?.item_name}
                    </Option>
                  ))}
                </SelectRF>
              </Grid>
            )}
            {columns?.dt_appointment_date?.column_visibility && (
              <Grid
                xs={12}
                md={consulList?.data?.length > 0 ? 3 : 2}
                sx={{ order: columns?.dt_appointment_date?.column_sequence_no }}
              >
                <DatePickerRF
                  name="dt_appointment_date"
                  label={columns?.dt_appointment_date?.column_display_name_1}
                  title={columns?.dt_appointment_date?.column_tool_tip}
                  isRequired={columns?.dt_appointment_date?.column_not_null}
                  disabled={isEdit || Number(billingLineId) > 0}
                  minDate={new Date()}
                  rules={fieldValidations("APPOINTMENT_DATE")}
                ></DatePickerRF>
              </Grid>
            )}
            {columns?.ddl_appointment_type?.column_visibility && (
              <Grid
                xs={12}
                md={consulList?.data?.length > 0 ? 3 : 2}
                sx={{
                  order: columns?.ddl_appointment_type?.column_sequence_no,
                }}
              >
                <SelectRF
                  name="doctor_visit_id"
                  label={columns?.ddl_appointment_type?.column_display_name_1}
                  title={columns?.ddl_appointment_type?.column_tool_tip}
                  isRequired={columns?.ddl_appointment_type?.column_not_null}
                  disabled={isEdit || Number(billingLineId) > 0}
                  rules={fieldValidations("APPOINTMENT_TYPE")}
                  // rules={fieldValidations("TXT_APPOINTEMNT_TYPE")}
                  // isRequired={columns?.txt_appointemnt_type?.column_not_null}
                  // helperText={
                  //   consultationSlotValidation?.isInvalid
                  //     ? consultationSlotValidation?.title
                  //     : undefined
                  // }
                >
                  {Object.entries(
                    (slotTimeList ?? []).reduce(
                      (
                        acc: Record<string, IGetDoctorVisitTimeEP[]>,
                        curr: IGetDoctorVisitTimeEP,
                      ) => {
                        const key = curr.visit_type || "Others";

                        if (!acc[key]) {
                          acc[key] = [];
                        }

                        acc[key].push(curr);

                        return acc;
                      },
                      {},
                    ),
                  ).map(([visitType, items]) => (
                    <Box key={visitType}>
                      <Box
                        sx={{
                          backgroundColor: "var(--Main-Header-Background)",
                          padding: "2px 4px",
                        }}
                      >
                        <FormLabelAT
                          sx={{
                            fontWeight: 700,
                            textAlign: "left",
                            color: "white",
                            mt: "1px",
                          }}
                        >
                          {visitType}
                        </FormLabelAT>
                      </Box>

                      {(items as IGetDoctorVisitTimeEP[]).map(
                        (item: IGetDoctorVisitTimeEP) => {
                          const booked = Number(item?.count_booking ?? 0);

                          const limit = Number(item?.booking_limit ?? 0);

                          const availability = Number(
                            item?.availability_percentage ?? 0,
                          );

                          const isFull = availability <= 0;

                          const extraBooked =
                            booked > limit ? booked - limit : 0;

                          const extraBookingLimit = Number(
                            item?.extra_booking_limit ?? 0,
                          );

                          const showExtraBooking =
                            item?.extra_allowed === true && availability < 1;

                          const chipConfig =
                            availability >= 50
                              ? {
                                  label: "AVL",
                                  color: "success" as const,
                                  tooltip: "Slots are available",
                                }
                              : availability >= 1
                                ? {
                                    label: "AVL",
                                    color: "warning" as const,
                                    tooltip: "Limited slots available",
                                  }
                                : {
                                    label: "FULL",
                                    color: "danger" as const,
                                    tooltip: "All slots are booked",
                                  };

                          return (
                            <Option
                              value={`${item?.doctor_visit_id ?? 0}|${item?.appointment_visit_type_id ?? 0}`}
                              key={`${item.doctor_visit_id}-${item.appointment_visit_type_id}`}
                              label={
                                <React.Fragment>
                                  {item?.booking_number_prefix &&
                                    item?.booking_number_prefix !== "" && (
                                      <React.Fragment>
                                        <Chip
                                          size="sm"
                                          variant="solid"
                                          color={"primary"}
                                          slotProps={{
                                            label: {
                                              sx: {
                                                lineHeight: "10px",
                                              },
                                            },
                                          }}
                                          sx={{
                                            "--Chip-paddingInline": "0px",
                                            padding: "2px 4px",
                                            minHeight: "10px",
                                            borderRadius: "xs",
                                            mr: 0.5,
                                          }}
                                        >
                                          {item?.booking_number_prefix}
                                        </Chip>{" "}
                                      </React.Fragment>
                                    )}

                                  {`${item.description ?? ""} (${formatTime(
                                    item.visit_start_time,
                                  )}-${formatTime(item.visit_end_time)})`}
                                </React.Fragment>
                              }
                            >
                              <Stack
                                direction="row"
                                justifyContent="space-between"
                                alignItems="center"
                                width="100%"
                                spacing={1}
                              >
                                <Stack
                                  spacing={0.2}
                                  sx={{
                                    overflow: "hidden",
                                  }}
                                >
                                  <Typography
                                    level="body-sm"
                                    sx={{
                                      fontWeight: 500,
                                      lineHeight: 1.2,
                                      fontSize: "11.5px",
                                    }}
                                  >
                                    {`${item.description ?? ""} (${formatTime(
                                      item.visit_start_time,
                                    )}-${formatTime(item.visit_end_time)})`}
                                  </Typography>

                                  {showExtraBooking && (
                                    <Typography
                                      level="body-xs"
                                      sx={{
                                        color: "danger.500",
                                        fontWeight: 500,
                                      }}
                                    >
                                      {`Extra Booking : ${extraBooked}/${extraBookingLimit}`}
                                    </Typography>
                                  )}
                                </Stack>
                                {((item?.appointment_id ?? 0) > 0 ||
                                  (item?.doctor_visit_id ?? 0) > 0) && (
                                  <Tooltip
                                    title={chipConfig.tooltip}
                                    arrow
                                    variant="soft"
                                  >
                                    <Chip
                                      size="sm"
                                      color={chipConfig.color}
                                      variant="soft"
                                      sx={{
                                        fontWeight: 700,
                                        borderRadius: "10px",
                                        justifyContent: "center",
                                        flexShrink: 0,
                                        display: "flex",
                                      }}
                                    >
                                      {chipConfig.label}
                                    </Chip>
                                  </Tooltip>
                                )}
                              </Stack>
                            </Option>
                          );
                        },
                      )}
                    </Box>
                  ))}
                </SelectRF>
              </Grid>
            )}

            {columns?.ddl_ref_type?.column_visibility && (
              <Grid
                xs={12}
                md={consulList?.data?.length > 0 ? 3 : 1.5}
                sx={{ order: columns?.ddl_ref_type?.column_sequence_no }}
              >
                <SelectRF
                  name="ddl_ref_type_id"
                  label={columns?.ddl_ref_type?.column_display_name_1}
                  title={columns?.ddl_ref_type?.column_tool_tip}
                  isRequired={columns?.ddl_ref_type?.column_not_null}
                  disabled={isEdit}
                  sx={{ ...inputStartDecorator1CSS }}
                  rules={fieldValidations("REF_TYPE")}
                >
                  {reftypeData?.data?.map(
                    (data: {
                      referred_type: String;
                      referred_type_id: number;
                    }) => (
                      <Option
                        key={data?.referred_type_id}
                        value={data.referred_type_id}
                      >
                        {data.referred_type}
                      </Option>
                    ),
                  )}
                </SelectRF>
              </Grid>
            )}
            {columns?.ddl_ref_by?.column_visibility && (
              <Grid
                xs={12}
                md={consulList?.data?.length > 0 ? 3 : 1.5}
                sx={{ order: columns?.ddl_ref_by?.column_sequence_no }}
              >
                <SelectRF
                  name="ddl_ref_by_id"
                  label={columns?.ddl_ref_by?.column_display_name_1}
                  title={columns?.ddl_ref_by?.column_tool_tip}
                  isRequired={columns?.ddl_ref_by?.column_not_null}
                  disabled={isEdit}
                  rules={fieldValidations("REF_BY")}
                >
                  {primaryReferredByList?.data?.map(
                    (
                      data: {
                        referred_by_name: string;
                        referred_by_id: number;
                      },
                      index: number,
                    ) => (
                      <Option key={index} value={data.referred_by_id}>
                        {data.referred_by_name}
                      </Option>
                    ),
                  )}
                </SelectRF>
              </Grid>
            )}
          </Grid>
          {props?.patientIds?.patient_id > 0 &&
            consulList?.data?.length > 0 && (
              <Grid xs={4} sx={{ height: "80px" }}>
                <Sheet
                  variant="soft"
                  color="neutral"
                  sx={{
                    height: "75px",
                    overflow: "auto",
                    width: "100%",
                    borderRadius: "sm",
                    backgroundColor: "#e8f9fd45",
                    background: "#f0f9fc",
                    borderColor: "rgb(177 207 237)",
                    borderWidth: ".66px",
                    borderStyle: "solid",
                    pt: "4px",
                  }}
                >
                  {consulList?.data &&
                    consulList?.data?.map(
                      (
                        x: {
                          bill_number: string;
                          billing_date: string;
                          doctor_name: string;
                          department_name: string;
                          billing_line_id: number;
                          status: string;
                        },
                        index: number,
                      ) => (
                        <ListItemButton
                          onClick={() => {
                            setBillingLineId(x?.billing_line_id);
                          }}
                          sx={{
                            marginLeft: "5px",
                            backgroundColor:
                              billingLineId === x?.billing_line_id
                                ? x?.status === "Cancel"
                                  ? "#e05555"
                                  : "var(--Highlighter-Hover-Active-Background)"
                                : x?.status === "Cancel"
                                  ? "#ff6666"
                                  : "transparent",
                            "& .MuiTypography-root, & .MuiListItemDecorator-root":
                              {
                                color:
                                  x?.status === "Cancel"
                                    ? "white"
                                    : "canvastext",
                              },
                            "&:hover": {
                              backgroundColor:
                                x?.status === "Cancel"
                                  ? billingLineId === x?.billing_line_id
                                    ? "#cc4444 !important"
                                    : "#ff7b7b !important"
                                  : "#E9EFF3 !important",
                              "&::before": { display: "none !important" },
                            },
                          }}
                        >
                          <ListItemDecorator
                            sx={{ "--ListItemDecorator-size": "20px" }}
                          >
                            <Typography level={"title-sm"}>
                              {index + 1}
                            </Typography>
                          </ListItemDecorator>
                          <ListItemContent>
                            <Typography level="title-sm">
                              {x?.bill_number} |{" "}
                              {new Date(x?.billing_date).toLocaleDateString(
                                "en-GB",
                              )}{" "}
                              {new Date(x?.billing_date).toLocaleTimeString(
                                "en-GB",
                                {
                                  hour: "2-digit",
                                  minute: "2-digit",
                                },
                              )}
                            </Typography>
                            <Typography
                              level="body-sm"
                              noWrap
                              sx={{
                                display: "flex",
                                columnGap: "25px",
                                alignItems: "flex-end",
                              }}
                            >
                              <Typography
                                level="body-sm"
                                sx={{
                                  display: "flex",

                                  alignItems: "flex-end",
                                }}
                              >
                                {x?.doctor_name ? `${x?.doctor_name} | ` : ""}{" "}
                                {x?.department_name}
                              </Typography>
                            </Typography>
                          </ListItemContent>
                        </ListItemButton>
                      ),
                    )}
                </Sheet>
              </Grid>
            )}
        </Grid>
      </LayoutSet1>
      <Modal onClose={handleClose} open={segmentProperties.isModelShow}>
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
                  subtitle={
                    <Stack direction={"row"} gap={1}>
                      {vValues?.chk_registration_charge === true ? (
                        <Typography level="title-sm">
                          Registration Charge :
                          {Number(
                            chargesData?.data?.find(
                              (x: { label: string }) =>
                                x?.label === "Registration Charge",
                            )?.price ?? "0",
                          )}
                        </Typography>
                      ) : (
                        ""
                      )}
                      {priceDetails ? (
                        <Typography level="title-sm">
                          consultation Fee :{" "}
                          {Number(priceDetails?.price_amount)}
                        </Typography>
                      ) : (
                        ""
                      )}
                      {vValues?.chk_renewal_charge === true ? (
                        <Typography level="title-sm">
                          Renewal Charge :
                          {Number(
                            chargesData?.data?.find(
                              (x: { label: string }) =>
                                x?.label === "Renewal Charge",
                            ).price ?? "0",
                          )}
                        </Typography>
                      ) : (
                        ""
                      )}
                      <Typography level="title-sm">
                        Total Amount : ₹{" "}
                        {(vValues?.chk_registration_charge === true
                          ? Number(
                              chargesData?.data?.find(
                                (x: { label: string }) =>
                                  x?.label === "Registration Charge",
                              )?.price ?? "0",
                            )
                          : 0) +
                          (priceDetails
                            ? Number(priceDetails?.price_amount)
                            : 0) +
                          (vValues?.chk_renewal_charge === true
                            ? Number(
                                chargesData?.data?.find(
                                  (x: { label: string }) =>
                                    x?.label === "Renewal Charge",
                                ).price ?? "0",
                              )
                            : 0)}
                      </Typography>
                    </Stack>
                  }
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
                    {/* <Grid xs={12}>
                      <Box sx={{ display: "flex", justifyContent: "center" }}>
                        <Tooltip
                          arrow
                          title="Total Payable Amount"
                          sx={{ marginRight: "15px" }}
                        >
                          <FormLabelAT
                            sx={{ fontWeight: "bold", fontSize: "13px" }}
                          >
                            ₹{" "}
                            {(vValues?.chk_registration_charge === true
                              ? Number(
                                  chargesData?.data?.find(
                                    (x: { label: string }) =>
                                      x?.label === "Registration Charge",
                                  )?.price ?? "0",
                                )
                              : 0) +
                              (priceDetails
                                ? Number(priceDetails?.price_amount)
                                : 0) +
                              (vValues?.chk_renewal_charge === true
                                ? Number(
                                    chargesData?.data?.find(
                                      (x: { label: string }) =>
                                        x?.label === "Renewal Charge",
                                    ).price ?? "0",
                                  )
                                : 0)}
                          </FormLabelAT>
                        </Tooltip>
                        <Divider></Divider>
                      </Box>
                    </Grid> */}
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
                            receiveDetail={
                              (vValues?.chk_registration_charge === true
                                ? Number(
                                    chargesData?.data?.find(
                                      (x: { label: string }) =>
                                        x?.label === "Registration Charge",
                                    )?.price ?? "0",
                                  )
                                : 0) +
                              (priceDetails
                                ? Number(priceDetails?.price_amount)
                                : 0) +
                              (vValues?.chk_renewal_charge === true
                                ? Number(
                                    chargesData?.data?.find(
                                      (x: { label: string }) =>
                                        x?.label === "Renewal Charge",
                                    ).price ?? "0",
                                  )
                                : 0)
                            }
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
                            receiveDetail={
                              (vValues?.chk_registration_charge === true
                                ? Number(
                                    chargesData?.data?.find(
                                      (x: { label: string }) =>
                                        x?.label === "Registration Charge",
                                    )?.price ?? "0",
                                  )
                                : 0) +
                              (priceDetails
                                ? Number(priceDetails?.price_amount)
                                : 0) +
                              (vValues?.chk_renewal_charge === true
                                ? Number(
                                    chargesData?.data?.find(
                                      (x: { label: string }) =>
                                        x?.label === "Renewal Charge",
                                    ).price ?? "0",
                                  )
                                : 0)
                            }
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
export default React.memo(Fds_consultation_seg);
Fds_consultation_seg.displayName = "Fds_consultation_seg";
