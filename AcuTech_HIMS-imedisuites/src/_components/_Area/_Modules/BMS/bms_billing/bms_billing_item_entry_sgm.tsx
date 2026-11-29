import * as React from "react";
import Table from "@mui/joy/Table";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import {
  AutocompleteOption,
  Box,
  BoxProps,
  Button,
  Chip,
  CircularProgress,
  Divider,
  Grid,
  IconButton,
  ListDivider,
  Option,
  SelectOption,
  Sheet,
  Skeleton,
  Stack,
  Tooltip,
  Typography,
} from "@mui/joy";
import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";
import "@acutech_appearance/responsive_tabel_2.css";
import EditIcon from "@mui/icons-material/Edit";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import SelectRF from "@acutech_lib/SelectRF";
import Bms_billing_item_search_sgm from "./bms_billing_item_search_sgm";
import InputRF from "@acutech_lib/InputRF";
import * as allVs from "@acutech_utils/validationSchema";
import {
  containerSpacing2CSS,
  containerSpacing3CSS,
  CSSInputStartDecorator,
  CSSJoyTable1,
  inputEndDecorator2CSS,
  inputStartDecorator1CSS,
} from "@acutech_appearance/customStyle";
import AddIcon from "@mui/icons-material/Add";
import { toast } from "react-toastify";
import { useQuery } from "@tanstack/react-query";
import { GetDepartmentGroupsEP } from "@acutech_WEP_GLOBAL/SYM/sym_department_groupsWEB/sym_department_groupsWEB";
import { GetDepartmentsEP } from "@acutech_WEP_GLOBAL/SYM/sym_departmentsWEB/sym_departmentsWEB";
import { v4 as uuidv4 } from "uuid";
import {
  defaultAdvancedFilterValues,
  IAdvancedFilterValues,
  IBillingAmountRef,
  IBillingItemRef,
  IBillingItemWithUom,
  IBillingPermission,
  IBillingTotals,
  IBillType,
  IItemDiscontResponse,
  IItemDiscount,
  IItemDiscountProps,
  IItemDiscountRow,
  IItemFilterSortProfileVal,
  IItemResponseRef,
  IItemResult,
  IItemSort,
  IOnHandleClickTempBill,
  IOnHandleRefreshByFlag,
  IOverallDiscountRes,
  IPackageRef,
  IPatientBillDtDefVal,
  IQtyCount,
  ITabularViewRes,
} from "./Ibms_billing";
import { IDepartmentGroup } from "@acutech_WEP_GLOBAL/SYM/sym_department_groupsWEB/Isym_department_groupsWEB";
import { IDepartment } from "@acutech_WEP_GLOBAL/SYM/sym_departmentsWEB/Isym_departmentsWEB";
import { GetEmployeesAgainstEmpTypeEP } from "@acutech_WEP_GLOBAL/EMS/ems_employeesWEB/ems_employees";
import { IEmployees1 } from "@acutech_WEP_GLOBAL/EMS/ems_employeesWEB/Iems_employeesWEB";
import ArrowUpwardIcon from "@mui/icons-material/ArrowUpward";
import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import { GetQuickCodesEP } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/sym_quick_codesWEB";
import { IQuickCode } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/Isym_quick_codesWEB";
import { SxProps } from "@mui/joy/styles/types";
import DatePickerRF from "@acutech_lib/DatePickerRF";
import {
  customLayoutSet1Sx,
  customLayoutSet2Sx,
  titleContainer2Sx,
  titleContainerSx,
} from "./bms_billing_section";
import Bms_billing_virtuoso_row_sgm from "./bms_billing_virtuoso_row_sgm";
import Bms_billing_item_discount from "./bms_billing_discount/bms_billing_item_discount";
import {
  IBmsBillingItemsTabDetails,
  IBmsMultipleEntryTabDetails,
} from "./IBmsBillingColumnFormRules";
import DateTimePickerRF from "@acutech_lib/DateTimePickerRF";
import AutoCompleteRF from "@acutech_lib/AutoCompleteRF";
import { GetBillingPriceListDetailsEP } from "@acutech_WEP_GLOBAL/BMS/bms_item_price_listWEB/bms_item_price_listWEB";
import { format, parse, parseISO } from "date-fns";
import {
  IGetBillingPriceListDetailsEP,
  IUom,
} from "@acutech_WEP_GLOBAL/BMS/bms_item_price_listWEB/Ibms_item_price_listWEB";
import { useAppSelector } from "@my_redux/hooks";
import { selectPageHeaderRd } from "@my_redux/features/HeaderRx/headerSlice";
import { GetDoctorVisitTimeEP } from "@acutech_WEP_GLOBAL/FDS/fds_doctor_visitWEB/fds_doctor_visitWEB";
import { IGetDoctorVisitTimeEP } from "@acutech_WEP_GLOBAL/FDS/fds_doctor_visitWEB/Ifds_doctor_visitWEB";
import {
  DeleteBillingItemEP,
  GetARTaxCalculationDetailsEP,
  GetBillingHeaderDetailsEP,
  GetBillingItemListDetailsEP,
  GetIPDFeeSetupListEP,
  GetOPDPatientLastVisitDetailsEP,
  RecalculateAutoBillingEP,
} from "@acutech_WEP_GLOBAL/BMS/bms_billingWEB/bms_billingWEB";
import Bms_bill_multi_item_entry_v2_sgm, {
  IMultipleItemRow,
} from "./bms_bill_multiple_item_entry/bms_bill_multi_item_entry_v2_sgm";
import Bms_billing_lines_update_popup from "./bms_billing_lines_update/bms_billing_lines_update_popup";
import {
  IBillingHeaderSummary,
  IGetARTaxCalculationDetailsEP,
  IGetIPDFeeSetupListEP,
  IGetOPDPatientLastVisitDetailsEP,
  IGetPackageSubItemsByPackageIdEP,
  IGetRequisitionLinesEP,
} from "@acutech_WEP_GLOBAL/BMS/bms_billingWEB/Ibms_billingWEB";
import { GetUomEP } from "@acutech_WEP_GLOBAL/SYM/SYM_UomWEB/SYM_UomWEB";
import { IUom as IUomEP } from "@acutech_WEP_GLOBAL/SYM/SYM_UomWEB/ISYM_UomWEB";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import {
  IGetItemBatchEP,
  IGetItemPriceBasedOnUomEP,
  IGetMedicineBatchListEP,
} from "@acutech_WEP_GLOBAL/IMS/ims_itemsWEB/Iims_itemsWEB";
import {
  GetItemBatchEP,
  GetItemPriceBasedOnUomEP,
} from "@acutech_WEP_GLOBAL/IMS/ims_itemsWEB/ims_itemsWEB";
import { GetCommonValueEP } from "@acutech_WEP_GLOBAL/BMS/bms_commonsWEB/bms_commonsWEB";
import Bms_billing_tabular_billing from "./bms_billing_tabular_billing";
import TotalAvailableQty from "./TotalAvailableQty";
import { useBillingNavigatorStore } from "./context/BillingNavigatorZustand";
import { vsCheckAutoComplete } from "@acutech_utils/validationSchema";
import { IGetSystemProfileValuesEP } from "@acutech_WEP_GLOBAL/SYM/sym_profilesWEB/Isym_profilesWEB";
import { IGetPriceItemAgainstPriceListEP } from "@acutech_WEP_GLOBAL/BMS/bms_price_listsWEB/Ibms_price_listsWEB";
import { IGetAdmissionDetailsAgainstBillDateEP } from "@acutech_WEP_FORMS/HCS/hcs_patient_bedsWEB/Ihcs_patient_bedsWEB";
import { GetCustomerItemDetailsEP } from "@acutech_WEP_GLOBAL/BMS/bms_customersWEB/bms_customersWEB";
import { IGetCustomerItemDetailsEP } from "@acutech_WEP_GLOBAL/BMS/bms_customersWEB/Ibms_customersWEB";
import CustomerItemDiscountInfo from "./CustomerItemDiscountInfo";
import BmsDiscountApprovalFloating from "./bms_billing_common_popup/BmsDiscountApprovalFloating";
import { fromSqlDateTime, GlobalDateTimeFormat, toSqlDateTime } from "@acutech_utils/appConstants";
import { BackdropContextType } from "@acutech_LAYOUTS/BackdropProvider";
import Bms_billing_package_modal_sgm from "./bms_billing_package/bms_billing_package_modal_sgm";
import { IPackageLineJsonItem, IPackageRes } from "./bms_billing_package/Ibms_billing_package";
import { iconSize_13px, iconSize_15px } from "@acutech_appearance/iconSize";
import { IPatientAdmissionBillingDetails } from "@acutech_WEP_GLOBAL/FDS/fds_patient_detailsWEB/Ifds_patient_detailsWEB";
import { IPatientRegDetailsTem1 } from "@acutech_modules/FDS/fds_templates/Ifds_patient_registration_details_segment";
import AutorenewIcon from "@mui/icons-material/Autorenew";
import Bms_billing_item_entry_grid_sgm from "./Bms_billing_item_entry_grid_sgm";
import { debounce } from "lodash";
import FilterAltRoundedIcon from '@mui/icons-material/FilterAltRounded';
import Bms_billing_advanced_filter_modal_sgm from "./bms_billing_common_popup/bms_billing_advanced_filter_modal_sgm";
interface VirtuosoTableComponentScrolerProps extends BoxProps {
  ref: React.ForwardedRef<HTMLDivElement>;
}

interface ColumnData {
  dataKey: string;
  label: string;
  numeric?: boolean;
  width?: number | string | undefined;
  minWidth?: number | string | undefined;
  isCenter?: boolean;
  isHeaderCenter?: boolean;
  isVisible?: boolean;
  title?: string;
}

const sortByOptions: IItemSort[] = [
  {
    value: "RECENT_ADDED_ASC",
    label: "Last Top",
    src: <ArrowDownwardIcon fontSize="small" />,
  },
  {
    value: "RECENT_ADDED_DESC",
    label: "First Top",
    src: <ArrowUpwardIcon fontSize="small" />,
  },
  {
    value: "DEPARTMENT",
    label: "Department",
    src: <ArrowDownwardIcon fontSize="small" />,
  },
];

const VirtuosoTableComponentScroler = React.forwardRef<
  HTMLDivElement,
  VirtuosoTableComponentScrolerProps
>((props, ref) => <Box {...props} ref={ref} sx={undefined} />);

const VirtuosoTableComponentHead = React.forwardRef<
  HTMLTableSectionElement,
  React.HTMLProps<HTMLTableSectionElement>
>((props, ref) => <thead {...props} ref={ref} style={undefined} />);

const VirtuosoTableComponentBody = React.forwardRef<
  HTMLTableSectionElement,
  React.HTMLProps<HTMLTableSectionElement>
>((props, ref) => <tbody {...props} ref={ref} style={undefined} />);

function sortByRenderValue(option: SelectOption<string> | null) {
  if (!option) {
    return null;
  }
  return (
    <div>
      {/* <Typography
        level="body-sm"
        sx={{
          minWidth: "90px",
        }}
      >
        {option.label}
      </Typography> */}
      {sortByOptions?.find((o: IItemSort) => o.value === option.value)?.src ??
        undefined}
    </div>
  );
}
const stackSx: SxProps = {
  alignItems: "end",
};

const CustomTypography = React.memo(
  ({
    label,
    value,
    sxLabel,
    sxValue,
    order,
    tooltip,
    isNumber = true,
  }: {
    label: string;
    value: string | React.ReactNode;
    sxLabel?: SxProps;
    sxValue?: SxProps;
    order?: number;
    tooltip?: string;
    isNumber?: boolean;
  }) => {
    return (
      <Tooltip title={tooltip}>
        <Stack
          direction={"column"}
          sx={{
            order: order,
            alignSelf: "flex-start",
            ...stackSx,
          }}
          spacing={0.6}
        >
          <FormLabelAT
            sx={{
              alignSelf: "left",
              textAlign: "center",
              width: "100%",
              ...sxLabel,
            }}
          >
            {label}
          </FormLabelAT>
          {/* <FormLabelAT
            sx={{
              alignSelf: "center",
              textAlign: "center",
              minWidth: "6px",
            }}
          >
            {":"}
          </FormLabelAT> */}
          <FormLabelAT
            sx={{
              ...sxValue,
              width: "100%",
              alignSelf: "center",
              textAlign: "center",
              justifyContent: "center",
              color: "blue",
              fontWeight: "500",
              fontSize: "12px",
            }}
          >
            {isNumber
              ? Number(value).toFixed(2)
              : value && value !== ""
                ? value
                : "-"}
          </FormLabelAT>
        </Stack>
      </Tooltip>
    );
  }
);

type IBillingItemValidationFlag =
  | "DDL_BILL_CATE_GROUP_ID"
  | "DDL_BILL_CATERORY_ID"
  | "DDL_EMPLOYEE_ID"
  | "DDL_UOM"
  | "TXT_QUANTITY"
  | "TXT_PRICE"
  | "DDL_BATCH"
  | "TXT_DISCOUNT_VALUE"
  | "DDL_DISCOUNT_TYPE"
  | "TXT_TAX_VALUE"
  | "DDL_TAX_TYPE"
  | "TXT_APPOINTEMNT_DATE"
  | "TXT_APPOINTEMNT_TYPE"
  | "TXT_NOTES"
  | "DDL_SORT_BY"
  | "DT_SERVICE_START_DATE"
  | "DT_SERVICE_END_DATE"
  | "BILLING_FREQ_UOM_ID"
  | "SERVICE_IN_NEW_LINE";

interface IDefaultItemEntryValue {
  ddl_bill_cate_group_id: number;
  ddl_bill_caterory_id: number;
  atc_employee: IEmployees1 | null;
  ddl_uom_id: number;
  txt_quantity?: number | null;
  txt_price?: number | null;
  ddl_batch?: string | null;
  txt_discount_value?: number | string;
  ddl_discount_type?: string;
  txt_tax_value?: number;
  ddl_tax_type?: string;
  dt_appointemnt_date?: Date | string | null;
  dt_service_start_on?: Date | string | null;
  dt_service_end_on?: Date | string | null;
  txt_notes: string;
  ddl_sort_by?: string;
  btn_add?: string;
  ref_id?: string;
  package_id: number | null;
  internal_requisition_line_id: number | null;
  doctor_visit_id: string | null;
  doctor_full_fee_flag: string | null;
  ddl_service_in_new_line: string;
  ddl_billing_frequency_uom_id: number;
  txt_filter?: string;
}

const defaultValue: IDefaultItemEntryValue = {
  ddl_bill_cate_group_id: 0,
  ddl_bill_caterory_id: 0,
  atc_employee: null,
  txt_quantity: null,
  txt_price: null,
  txt_notes: "",
  ddl_sort_by: "RECENT_ADDED_DESC",
  ddl_uom_id: 0,
  ddl_discount_type: "AMOUNT",
  package_id: null,
  internal_requisition_line_id: null,
  doctor_visit_id: null,
  doctor_full_fee_flag: "",
  ddl_service_in_new_line: "",
  ddl_billing_frequency_uom_id: 0,
  dt_service_start_on: new Date(),
  dt_service_end_on: null,
  txt_filter: "",
};

interface ISegmentProperties {
  isItemDiscountPopupVisible: boolean;
  itemDetails?: IItemDiscountProps;
  isShowMultiItemPopup?: boolean;
  isShowItemUpdatePopup?: boolean;
  row?: IItemResult;
}
export const formatTime = (timeStr: string) => {
  const parsed = parse(timeStr, "HH:mm:ss", new Date());
  return format(parsed, "HH:mm");
};

export const decoraterSx = {
  height: { lg: "var(--Input-minHeight)", md: undefined },
  minHeight: { lg: "var(--Input-minHeight)", md: "auto" },
};

export interface IBillingProfileValues {
  isTabluarBill: boolean;
  isTabularBillAutoQtyFill: boolean;
  isExpiryItemShowInTabularMedicine: boolean;
}

interface ITabularBillRef {
  getTabularData: () => Promise<ITabularViewRes>;
}

export const BILLING_ITEM_INFINITE_SCROLL_THRESHOLD = 1000;
export const BILLING_ITEM_INFINITE_SCROLL_INCREMENTAL = 100;
export const BILLING_ITEM_INITIAL_INFINITE_LOAD_COUNT = 500;

interface IProps {
  isItemLoading: boolean;
  billType: string;
  tab_details?: IBmsBillingItemsTabDetails | undefined;
  isTempItemClick: boolean | undefined;
  tab_multiple_entry?: IBmsMultipleEntryTabDetails | undefined;
  billDetails: IPatientBillDtDefVal | undefined;
  onTotalsChange?: (totals: IBillingTotals) => void;
  billingHeaderId: number;
  isEditable: boolean;
  selectedNavBillType: IBillType;
  tempBillDetails: IOnHandleClickTempBill;
  admission_number?: string;
  error_description: string;
  profileMap: Record<string, string>;
  patientId: number;
  getPermission: IBillingPermission;
  isBillingItemsLoading: boolean;
  onIPDNewBillDetect: (isNewBill: boolean) => void;
  onSuccessfullyDelete: () => void;
  billingTotals: IBillingTotals;
  handleBillDateRestriction: () => void;
  toggleBillDateDisabled: (flag: boolean) => void;
  systemProfileValues: IGetSystemProfileValuesEP | undefined;
  priceItemList: IGetPriceItemAgainstPriceListEP[] | undefined;
  admissionDetails: IGetAdmissionDetailsAgainstBillDateEP | undefined;
  onHandlesetIsSavedItemEdited: (isSavedItemEdited: boolean) => void;
  onBillingItemDirtyChange?: (isDirty: boolean) => void;
  isBillLocked: boolean;
  billAmountRef: React.RefObject<IBillingAmountRef | null>;
  onStockableItemChange?: (flag: boolean) => void;
  isAdvancedBooking: boolean;
  advance_booking_id: number;
  patientEncounterId: number;
  backdrop: BackdropContextType;
  patientDetail: (IPatientAdmissionBillingDetails & IPatientRegDetailsTem1) | null | undefined;
  onHandleRefreshByFlag?: (flag: IOnHandleRefreshByFlag) => void;
  billingSummary: IBillingHeaderSummary | undefined;
  onChaneIsInfiniteScrollMode: (isInfiniteScrollMode: boolean) => void
}

const Bms_billing_item_entry_sgm = ({
  ref,
  billType,
  tab_details,
  tab_multiple_entry,
  billDetails,
  onTotalsChange,
  billingHeaderId,
  isEditable,
  selectedNavBillType,
  tempBillDetails,
  admission_number,
  isTempItemClick,
  error_description,
  profileMap,
  patientId,
  getPermission,
  isBillingItemsLoading,
  onIPDNewBillDetect,
  onSuccessfullyDelete,
  billingTotals,
  handleBillDateRestriction,
  toggleBillDateDisabled,
  systemProfileValues,
  priceItemList,
  admissionDetails,
  onHandlesetIsSavedItemEdited,
  onBillingItemDirtyChange,
  isBillLocked,
  billAmountRef,
  onStockableItemChange,
  isAdvancedBooking,
  advance_booking_id,
  patientEncounterId,
  backdrop,
  patientDetail,
  onHandleRefreshByFlag,
  billingSummary,
  onChaneIsInfiniteScrollMode,
  ...props
}: IProps & {
  ref: React.RefObject<unknown>;
}) => {
  const columns = React.useMemo(() => tab_details?.columns, [tab_details]);
  const packageBeforeRef = React.useRef<IPackageRef>(null);
  const overallDiscountList = useBillingNavigatorStore(state => state.overallDiscountList);
  const resetTimeoutRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  const frequencyTimeoutRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  const isEditableTemp = isEditable === true || !(billingHeaderId > 0);
  const [errorDescription, setErrorDescription] = React.useState<string>("");
  const tabularBillRef = React.useRef<ITabularBillRef>(null);
  const [qtyDetails, setQtyDetails] = React.useState<IQtyCount>();
  const empRef = React.useRef<HTMLInputElement | null>(null);
  const [itemSelectedWithoutDept, setItemSelectedWithoutDept] = React.useState(false);
  const { isItemLoading } = props;
  const billItemRef = React.useRef<IBillingItemRef>(null);
  const [lastAutoBillUpdatedOn, setLastAutoBillUpdatedOn] = React.useState<string | null>(null);
  const [isReCalculatingAutoBill, setIsReCalculatingAutoBill] = React.useState(false);
  const priceDetailsRef = React.useRef<{
    title: string,
    data: { is_valid: boolean }
  } | null>(null);
  const [discountApprovedMap, setDiscountApprovedMap] = React.useState<
    Record<string, number>
  >({});
  const [segmentProperties, setSegmnetProperties] = React.useState<
    ISegmentProperties
  >({
    isItemDiscountPopupVisible: false,
    isShowMultiItemPopup: false,
    isShowItemUpdatePopup: false,
  });

  const [slotDetailsRaw, setSlotDetailsRaw] = React.useState<{ message: { description: string } }>();


  const [pendingApprovalDiscounts, setPendingApprovalDiscounts] = React.useState<IItemDiscountRow[] | undefined>([]);
  const [approvalAnchorEl, setApprovalAnchorEl] = React.useState<HTMLElement | null>(null);

  const [profileValues, setProfileValues] = React.useState<
    IBillingProfileValues
  >({
    isExpiryItemShowInTabularMedicine: false,
    isTabularBillAutoQtyFill: false,
    isTabluarBill: false,
  });

  const [packageDetails, setPackageDetails] = React.useState<{
    open: boolean;
    row: IItemResult | null;
  }>({
    open: false,
    row: null,
  });

  const [advancedFilterDetails, setAdvancedFilterDetails] = React.useState<{
    open: boolean;
    values: IAdvancedFilterValues;
  }>({
    open: false,
    values: defaultAdvancedFilterValues,
  });

  const ssn = React.useMemo(
    () => patientDetail?.ssn ?? patientDetail?.registration_number,
    [patientDetail]
  );

  const tablecolumns: ColumnData[] = React.useMemo(() => {
    return ([
      {
        width: 140,

        label: columns?.lbl_department?.column_display_name_1 ?? "",
        title: columns?.lbl_department?.column_tool_tip ?? "",
        isVisible: columns?.lbl_department?.column_visibility ?? true,
        dataKey: "bill_category.department_name",
        isHeaderCenter: false,
      },
      {
        width: 260,
        minWidth: 90,
        label: columns?.lbl_item?.column_display_name_1 ?? "",
        title: columns?.lbl_item?.column_tool_tip ?? "",
        isVisible: columns?.lbl_item?.column_visibility ?? true,
        dataKey: "items.item_name",
        isHeaderCenter: false,
      },
      {
        width: 110,
        label: columns?.lbl_employee_name?.column_display_name_1 ?? "",
        title: columns?.lbl_employee_name?.column_tool_tip ?? "",
        isVisible: columns?.lbl_employee_name?.column_visibility ?? true,
        dataKey: "atc_employee.employee_name",
        isHeaderCenter: false,
      },
      {
        width: 70,
        label: columns?.lbl_uom?.column_display_name_1 ?? "",
        title: columns?.lbl_uom?.column_tool_tip ?? "",
        isVisible: columns?.lbl_uom?.column_visibility ?? true,
        dataKey: "uom.display_name",
        isCenter: true,
        isHeaderCenter: false,
      },
      {
        width: 50,
        label: columns?.lbl_quantity?.column_display_name_1 ?? "",
        title: columns?.lbl_quantity?.column_tool_tip ?? "",
        isVisible: columns?.lbl_quantity?.column_visibility ?? true,
        dataKey: "txt_quantity",
        isCenter: true,
        isHeaderCenter: true,
      },
      {
        width: 75,
        label: columns?.lbl_price?.column_display_name_1 ?? "",
        title: columns?.lbl_price?.column_tool_tip ?? "",
        isVisible: columns?.lbl_price?.column_visibility ?? true,
        dataKey: "txt_price",
        numeric: true,
        isHeaderCenter: false,
      },
      {
        width: 85,
        label: columns?.lbl_line_amount?.column_display_name_1 ?? "",
        title: columns?.lbl_line_amount?.column_tool_tip ?? "",
        isVisible: columns?.lbl_line_amount?.column_visibility ?? true,
        dataKey: "line_amount",
        numeric: true,
        isHeaderCenter: false,
      },
      // {
      //   width: 80,
      //   label: columns?.lbl_discount_precentage?.column_display_name_1 ?? "",
      //   title: columns?.lbl_discount_precentage?.column_tool_tip ?? "",
      //   isVisible: columns?.lbl_discount_precentage?.column_visibility ?? true,
      //   dataKey: "discount_precentage",
      //   numeric: true,
      // },
      {
        width: 68,
        label: columns?.lbl_discount_amount?.column_display_name_1 ?? "",
        title: columns?.lbl_discount_amount?.column_tool_tip ?? "",
        isVisible: columns?.lbl_discount_amount?.column_visibility ?? true,
        dataKey: "discount_amount",
        numeric: true,
        isHeaderCenter: false,
      },
      // {
      //   width: 60,
      //   label: columns?.lbl_tax_percentage?.column_display_name_1 ?? "",
      //   title: columns?.lbl_tax_percentage?.column_tool_tip ?? "",
      //   isVisible: columns?.lbl_tax_percentage?.column_visibility ?? true,
      //   dataKey: "tax_precentage",
      //   isCenter: true,
      //   isHeaderCenter: true,
      // },
      {
        width: 60,
        label: columns?.lbl_tax_amount?.column_display_name_1 ?? "",
        title: columns?.lbl_tax_amount?.column_tool_tip ?? "",
        isVisible: columns?.lbl_tax_amount?.column_visibility ?? true,
        dataKey: "total_tax_amount",
        numeric: true,
        isHeaderCenter: false,
      },
      {
        width: 85,
        label: columns?.lbl_payable_amount?.column_display_name_1 ?? "",
        title: columns?.lbl_payable_amount?.column_tool_tip ?? "",
        isVisible: columns?.lbl_payable_amount?.column_visibility ?? true,
        dataKey: "payable_amount",
        numeric: true,
        isHeaderCenter: false,
      },
      {
        width: 250,
        label: columns?.lbl_service?.column_display_name_1 ?? "",
        title: columns?.lbl_service?.column_tool_tip ?? "",
        isVisible: columns?.lbl_service?.column_visibility ?? true,
        dataKey: "lib_service",
        numeric: false,
        isHeaderCenter: false,
      },
      {
        width: 90,
        label: columns?.lbl_batch_number?.column_display_name_1 ?? "",
        title: columns?.lbl_batch_number?.column_tool_tip ?? "",
        isVisible: columns?.lbl_batch_number?.column_visibility ?? true,
        dataKey: "batch_number",
        isHeaderCenter: false,
      },
      {
        width: 65,
        label: columns?.lbl_expiry_date?.column_display_name_1 ?? "",
        title: columns?.lbl_expiry_date?.column_tool_tip ?? "",
        isVisible: columns?.lbl_expiry_date?.column_visibility ?? true,
        dataKey: "exp_date1",
        isHeaderCenter: false,
      },
      {
        width: 150,
        label: columns?.lbl_brand_name?.column_display_name_1 ?? "",
        title: columns?.lbl_brand_name?.column_tool_tip ?? "",
        isVisible: columns?.lbl_brand_name?.column_visibility ?? true,
        dataKey: "brand_name",
        isHeaderCenter: false,
      },
    ])
  }, [columns]);




  const itemFilterSortProfileVal = React.useMemo(() => profileMap["BMS_FILTER_SORT_ITEMS_IN_BILLING"], [profileMap]);

  React.useEffect(() => {
    if (profileMap) {
      setProfileValues({
        isExpiryItemShowInTabularMedicine:
          profileMap["VIEW_MEDICINE_EXPIRY_IN_TABLUAR_ON_BILLING"] === "Yes",
        isTabularBillAutoQtyFill:
          profileMap["AUTO_CALCULATION_MEDICINEBATCHQUANTITY"] === "Yes",
        isTabluarBill:
          profileMap["VIEW_MEDICINEBATCHQUANTITY_TABULAR"] === "Yes",
      });
    }
  }, [profileMap]);

  const recalcItemAfterDiscount = (item: IItemResult): IItemResult => {

    debugger;
    const qty = Number(item.txt_quantity ?? 1);
    const price = Number(item.txt_price ?? 0);

    const lineAmt = price * qty;

    const discountAmt = Number(item.discount_amount ?? 0);

    const taxableAmount = Math.max(lineAmt - discountAmt, 0);

    const sgstPer = Number(item.sgst_per ?? 0);
    const cgstPer = Number(item.cgst_per ?? 0);
    const igstPer = Number(item.igst_per ?? 0);

    debugger;

    const sgstAmt = (taxableAmount * sgstPer) / 100;
    const cgstAmt = (taxableAmount * cgstPer) / 100;
    const igstAmt = (taxableAmount * igstPer) / 100;

    const taxPercent = Number(item.total_tax_percentage ?? 0);

    const totalTaxAmount = (taxableAmount * taxPercent) / 100;

    const payable = taxableAmount + totalTaxAmount;

    return {
      ...item,
      line_amount: Number(lineAmt.toFixed(2)),
      discount_amount: Number(discountAmt.toFixed(2)),
      taxable_amount: Number(taxableAmount.toFixed(2)),
      sgst_amt: Number(sgstAmt.toFixed(2)),
      cgst_amt: Number(cgstAmt.toFixed(2)),
      igst_amt: Number(igstAmt.toFixed(2)),
      total_tax_percentage: taxPercent,
      total_tax_amount: Number(totalTaxAmount.toFixed(2)),
      payable_amount: Number(payable.toFixed(2)),
    };
  };


  const mergeOverallDiscount = (tempItems: IItemResult[], overallDiscountList: IOverallDiscountRes[] | null) =>
    tempItems?.map(item => {

      const isDiscountAllowed = item?.price_list_discount_allowed ?? true;

      if (!isDiscountAllowed) {
        return {
          ...item,
          discount_precentage: 0,
          discount_amount: 0,
          item_dicount_list: [],
        };
      }

      const match = overallDiscountList?.find(x => x.ref_id === item.ref_id);
      return match
        ? {
          ...item,
          discount_precentage: match.discount_precentage,
          discount_amount: match.discount_amount,
          item_dicount_list: match.discounts ?? [],
        }
        : item;
    });

  React.useEffect(() => {


    setTempBillingItem(prev => {
      if (!prev) return prev;

      const merged = mergeOverallDiscount(prev, overallDiscountList);

      return merged.map(item => {
        const updatedList = recalcItemAfterDiscount(item);

        return updatedList;
      });
    });
  }, [overallDiscountList]);

  // React.useEffect(() => {

  //   setTempBillingItem(prev => {
  //     if (!prev) return prev;
  //     const mergedOverall =
  //       mergeOverallDiscount(
  //         prev,
  //         overallDiscountList
  //       );
  //     const mergedDepartment =
  //       mergeDepartmentWiseDiscount(
  //         mergedOverall,
  //         departmentWiseDiscountList
  //       );
  //     return mergedDepartment.map(item => {
  //       return recalcItemAfterDiscount(item);

  //     });

  //   });

  // }, [
  //   overallDiscountList,
  //   departmentWiseDiscountList
  // ]);

  const mergeDepartmentWiseDiscount = (
    tempItems: IItemResult[],
    departmentWiseDiscountList:
      IOverallDiscountRes[] | null
  ) => {

    if (!departmentWiseDiscountList) {
      return tempItems;
    }

    return tempItems.map((item) => {

      const isDiscountAllowed =
        item?.price_list_discount_allowed ?? true;

      if (!isDiscountAllowed) {

        return {
          ...item,

          discount_precentage: 0,

          discount_amount: 0,

          item_dicount_list: [],
        };
      }

      const deptMatch =
        departmentWiseDiscountList.find((x) => {

          const deptItem = tempItems?.find(
            (r) => r.ref_id === x.ref_id
          );

          return (
            String(deptItem?.bill_category?.department_id) ===
            String(item?.bill_category?.department_id)
          );
        });

      if (!deptMatch) {
        return item;
      }

      const totalDiscount =
        (deptMatch?.discounts ?? []).reduce(
          (sum, d) =>
            sum + Number(d.discount_amount ?? 0),
          0
        );

      const totalPercent =
        (deptMatch?.discounts ?? []).reduce(
          (sum, d) =>
            sum + Number(d.discount_percent ?? 0),
          0
        );

      return {

        ...item,

        discount_precentage:
          Number(totalPercent.toFixed(2)),

        discount_amount:
          Number(totalDiscount.toFixed(2)),

        item_dicount_list:
          deptMatch.discounts ?? [],

      };
    });
  };

  const [
    selectedItem,
    setSelecetdItem,
  ] = React.useState<IBillingItemWithUom | null>();

  const formMethods = useForm<IDefaultItemEntryValue>({
    mode: "onBlur",
    defaultValues: defaultValue,
  });


  const isServiceDateVisible = React.useMemo(() => {
    return (
      selectedItem?.service_item === "Y" &&
      selectedItem?.from_to_datetime_required === "Y"
    );
  }, [selectedItem]);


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

  const [tempBillingItem, setTempBillingItem] = React.useState<
    IItemResult[] | undefined | []
  >([]);

  const [
    tempItemDiscount,
    setTempItemDiscount,
  ] = React.useState<IItemDiscontResponse | null>();

  const [
    batchDetails,
    setBatchDetails,
  ] = React.useState<IGetItemPriceBasedOnUomEP | null>();




  const { data: billCategoryGroupList } = useQuery({
    queryKey: ["billCatGroupList", "bms_billing_item_sgm"],
    queryFn: async () => {
      const res = await GetDepartmentGroupsEP(
        0,
        true,
        5,
        1,
        "BILLING",
        "CAT120,CAT130"
      );

      const data = res?.data;
      if (data && data?.length === 1) {
        const deptObj = data[0];
        setValue("ddl_bill_cate_group_id", deptObj?.department_group_id);
      }

      return res;
    },
  });

  const billCatGroupIdWatch = watch("ddl_bill_cate_group_id");
  const billCategoryIdWatch = watch("ddl_bill_caterory_id");
  const sortByWatch = watch("ddl_sort_by");
  const doctorWatch = watch("atc_employee");
  const batchWatch = watch("ddl_batch");
  const uomIdWatch = watch("ddl_uom_id");
  const qtyWatch = watch("txt_quantity");
  const priceWatch = watch("txt_price");
  const refIdWatch = watch("ref_id");
  const filterWatch = watch("txt_filter");

  const appointemntDateWatch = watch("dt_appointemnt_date");
  const doctorVisitIdWatch = watch("doctor_visit_id");

  const [isDataReady, setIsDataReady] = React.useState(true);

  const isEditMode = React.useMemo(() => {
    return refIdWatch && refIdWatch !== "";
  }, [refIdWatch]);

  const [quickFilterText, setQuickFilterText] = React.useState("");

  const debouncedSetQuickFilter = React.useMemo(
    () =>
      debounce((value: string) => {
        setQuickFilterText(value);
      }, 20),
    []
  );

  React.useEffect(() => {
    debouncedSetQuickFilter(filterWatch ?? "");
    return () => {
      debouncedSetQuickFilter.cancel();
    };
  }, [filterWatch, debouncedSetQuickFilter]);

  const {
    data: ipdFeeSetupList,
    isLoading: isIPDFeeSetupLoading,
    isFetching: isIPDFeeSetupFetching,
  } = useQuery<IGetIPDFeeSetupListEP[]>({
    queryKey: ["GetIPDFeeSetupList", patientEncounterId, doctorWatch?.employee_id],
    enabled:
      billType === "IPD" && Number(patientEncounterId ?? 0) > 0 && (doctorWatch?.employee_id ?? 0) > 0,
    refetchOnWindowFocus: false,
    queryFn: async () => {
      const res = await GetIPDFeeSetupListEP(
        patientEncounterId,
        doctorWatch?.employee_id ?? 0,
        0,
        0,
        0,
        true,
        5,
        1
      );
      return res?.data;
    },
  });

  const { data: billCategoryList } = useQuery({
    queryKey: ["billCategoryList", "bms_billing_item_sgm", billCatGroupIdWatch],
    enabled: billCatGroupIdWatch > 0,
    queryFn: async () => {
      const billCatGroupId = billCatGroupIdWatch
        ? Number(billCatGroupIdWatch)
        : 0;

      const jsonFilter = {
        flag: "BILLING",
        bill_type: "CAT120,CAT130",
      };

      const res = await GetDepartmentsEP(
        billCatGroupId,
        1,
        true,
        5,
        1,
        JSON.stringify(jsonFilter)
      );
      const data = res?.data;
      if (data && data?.length === 1) {
        const deptObj = data[0];
        setValue("ddl_bill_caterory_id", deptObj?.department_id);
      }
      return res;
    },
  });

  const { data: employeeList } = useQuery({
    queryKey: ["employeeList", "bms_billing_item_sgm", billCategoryIdWatch, billType],
    queryFn: async () => {

      const jsonFilter = {
        patient_id: patientId ?? 0,
        bill_type: billType
      };

      return await GetEmployeesAgainstEmpTypeEP(
        0,
        "",
        0,
        "DOC",
        billCategoryIdWatch,
        "",
        "BILLING",
        true,
        5,
        1,
        JSON.stringify(jsonFilter),
        billType
      );
    },
  });

  const billCategory: IDepartment = billCategoryList?.data?.find(
    (x: IDepartment) => x.department_id === billCategoryIdWatch
  );

  const billCategoryGroup: IDepartmentGroup = billCategoryGroupList?.data?.find(
    (x: IDepartmentGroup) => x.department_group_id === billCatGroupIdWatch
  );

  React.useEffect(() => {
    if (billCategoryGroup?.department_group_code === "Consultation") {
      setValue("dt_appointemnt_date", new Date());
      setValue("doctor_full_fee_flag", "Y");
    } else {
      setValue("dt_appointemnt_date", null);
      setValue("doctor_full_fee_flag", null);
    }
  }, [billCategoryGroup?.department_group_code]);


  const { data: slotTimeList } = useQuery({
    queryKey: [
      "GetDoctorVisitTimeEP",
      "bms_billing_item_sgm",
      doctorWatch?.doctor_id,
      appointemntDateWatch,
      billDetails?.dt_billing_date_time,
      billCategoryIdWatch
    ],
    enabled:
      Number(doctorWatch?.doctor_id ?? 0) > 0 &&
      billCategoryGroup?.department_group_code === "Consultation",
    queryFn: async () => {
      const res = await GetDoctorVisitTimeEP(
        Number(doctorWatch?.doctor_id),
        1,
        "Patient",
        true,
        5,
        1,
        JSON.stringify({
          appointment_date: toSqlDateTime(appointemntDateWatch),
          invoice_date_time: toSqlDateTime(billDetails?.dt_billing_date_time),
          patient_id: patientId,
          billing_header_id: billingHeaderId,
          department_id: billCategoryIdWatch,
          employee_id: doctorWatch?.employee_id
        })
      );

      setSlotDetailsRaw(res);

      const data = res?.data ?? [];

      // if (data && data?.length === 1) {
      //   const deptObj = data[0];
      //   const defaultVal = `${deptObj?.doctor_visit_id ?? 0}|${deptObj?.appointment_visit_type_id ?? 0
      // }`;

      // setValue("doctor_visit_id", defaultVal);
      // }

      return data;
    },
  });


  // const defaultRegularSlot = React.useMemo(() => {

  //   if (!slotTimeList?.length) {
  //     return null;
  //   }
  //   return slotTimeList?.find(
  //     (x: IGetDoctorVisitTimeEP) =>
  //       x.visit_type?.toLowerCase() === "regular"
  //   );
  // }, [slotTimeList]);


  const defaultRegularSlot = React.useMemo(() => {

    if (!slotTimeList?.length) {
      return null;
    }

    debugger;
    if ((selectedItem?.visit_type_id ?? 0) > 0) {

      const visitTypeSlot = slotTimeList.find(
        (x: IGetDoctorVisitTimeEP) =>
          Number(x.visit_type_id ?? 0) ===
          Number(selectedItem?.visit_type_id)
      );

      if (visitTypeSlot) {
        return visitTypeSlot;
      }
    }

    return slotTimeList.find(
      (x: IGetDoctorVisitTimeEP) =>
        x.visit_type?.toLowerCase() === "regular"
    );

  }, [
    slotTimeList,
    selectedItem?.visit_type_id,
  ]);

  React.useEffect(() => {

    const currentValue =
      String(doctorVisitIdWatch ?? "");

    const isConsultation =
      billCategoryGroup?.department_group_code ===
      "Consultation";

    if (!isConsultation) {
      return;
    }

    const [doctorVisitId, appointmentVisitTypeId] = String(currentValue ?? "0|0").split("|");


    if (Number(doctorVisitId) > 0 || Number(appointmentVisitTypeId) > 0) {
      return;
    }

    if (!defaultRegularSlot) {
      return;
    }

    const defaultVal =
      `${defaultRegularSlot?.doctor_visit_id ?? 0}|${defaultRegularSlot?.appointment_visit_type_id ?? 0
      }`;


    setValue(
      "doctor_visit_id",
      defaultVal,
      {
        shouldValidate: true,
        shouldDirty: true,
      }
    );

  }, [
    defaultRegularSlot,
    doctorVisitIdWatch,
    setValue,
    billCategoryGroup?.department_group_code,
  ]);



  const { data: discountType } = useQuery({
    queryKey: ["DISCOUNT_TYPE", "Discount Type"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      const res = await GetQuickCodesEP("DISCOUNT_TYPE", true, 5, 1);
      return res?.data;
    },
  });


  const { data: taxType } = useQuery({
    queryKey: ["BILLING_TAX_TYPE", "Tax Type"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      const res = await GetQuickCodesEP("BILLING_TAX_TYPE", true, 5, 1);
      return res?.data;
    },
  });

  const { data: serviceNewLineList } = useQuery({
    queryKey: ["BILLING_SERVICE_IN_NEW_LINE", "Servie New Line", billType],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      const res = await GetQuickCodesEP(
        "BILLING_SERVICE_IN_NEW_LINE",
        true,
        5,
        1
      );

      let data = res?.data?.filter(
        (x: IQuickCode) => x.code !== "CUMULATIVE_TEMP_BILL"
      );

      if (billType === "OPD") {
        data = data?.filter(
          (x: IQuickCode) => x.code !== "SEPRATE_BILL"
        );
      }

      return data;
    },
  });

  const { data: billFreqUomList } = useQuery<IUomEP[]>({
    queryKey: ["BILL_FREQ", "Bill"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      const res = await GetUomEP("BILLING_FREQUENCY");
      return res?.data;
    },
  });

  const { data: priceDetails,
    isLoading: isPriceListLoading,
    isFetching: isPriceListFetching,
  } = useQuery<IGetBillingPriceListDetailsEP>({
    queryKey: [
      "GetBillingPriceListDetailsEP",
      selectedItem?.item_id,
      billDetails,
      admissionDetails?.facility_id,
      billType, appointemntDateWatch, billCategoryIdWatch, doctorWatch
    ],
    enabled:
      !!selectedItem?.item_id &&
      !!billDetails?.ddl_price_list_id,
    refetchOnWindowFocus: false,
    queryFn: async () => {
      const billDate = format(
        (billDetails?.dt_billing_date_time as Date) ?? new Date(),
        "yyyy-MM-dd"
      );

      const apoitnment_date = appointemntDateWatch ? toSqlDateTime(appointemntDateWatch) : null;
      const department_id = billCategoryIdWatch ?? 0;
      const employee_id = doctorWatch?.employee_id ?? 0;

      const jsonFilter = {
        facility_id: admissionDetails?.facility_id ?? 0,
        apoitnment_date,
        employee_id,
        bill_type: billType,
        is_opd_consultation_free_rule: 1
      };

      const res = await GetBillingPriceListDetailsEP(
        selectedItem?.item_id ?? 0,
        billDetails?.ddl_price_list_id ?? 0,
        billDetails?.atc_customer?.customer_location_id ?? 0,
        billDate,
        true,
        5,
        1,
        JSON.stringify(jsonFilter),
        department_id,
        patientId
      );
      priceDetailsRef.current = res;

      if (billCategoryGroup?.department_group_code !== "Medicine" && res?.action !== "success") {
        toast[res?.action as "success"](res?.title);
      }

      if (res?.data) {
        return res?.data;
      } else {
        return {
          uom_list: selectedItem?.uom_list
        };
      }

    },
  });

  const { data: customerItemDetails, isLoading: isCustomerItemLoading } =
    useQuery<IGetCustomerItemDetailsEP>({
      queryKey: [
        "GetCustomerItemDetailsEP",
        selectedItem?.item_id,
        billDetails?.atc_customer?.customer_id,
        billDetails?.atc_customer?.customer_location_id,
      ],
      enabled:
        !!selectedItem?.item_id &&
        !!billDetails?.atc_customer?.customer_id &&
        !!billDetails?.atc_customer?.customer_location_id,
      refetchOnWindowFocus: false,
      queryFn: async () => {
        const res = await GetCustomerItemDetailsEP(
          billDetails?.atc_customer?.customer_id ?? 0,
          billDetails?.atc_customer?.customer_location_id ?? 0,
          selectedItem?.item_id ?? 0,
          "flag",
          true,
          5,
          1
        );

        return res?.data;
      },
    });



  const isShowLastVisit =
    billCategoryGroup?.department_group_code === "Consultation" &&
    (patientId ?? 0) > 0 &&
    (billCategory?.department_id ?? 0) > 0 &&
    (doctorWatch?.doctor_id ?? 0) > 0;


  const {
    data: lastvisitDetails,
    isLoading: lastvisitDetailsIsLoading,
  } = useQuery<IGetOPDPatientLastVisitDetailsEP>({
    queryKey: [
      "GetOPDPatientLastVisitDetailsEP",
      selectedItem?.item_id,
      billCategoryIdWatch,
      patientId,
      billCategory?.department_id,
      billType,
      doctorWatch?.doctor_id,
    ],
    refetchOnWindowFocus: false,
    enabled: isShowLastVisit,
    queryFn: async () => {

      const jsonFilter = {
        employee_id: doctorWatch?.employee_id
      }
      const res = await GetOPDPatientLastVisitDetailsEP(
        patientId,
        billCategory?.department_id ?? 0,
        billType,
        doctorWatch?.doctor_id ?? 0,
        true,
        5,
        1,
        JSON.stringify(jsonFilter)
      );
      return res?.data;
    },
  });

  const { data: batchList } = useQuery<IGetItemBatchEP[]>({
    queryKey: ["IGetItemBatchEP", selectedItem?.item_id, billCategoryIdWatch],
    refetchOnWindowFocus: false,
    enabled: (selectedItem?.item_id ?? 0) > 0,
    queryFn: async () => {
      const res = await GetItemBatchEP(
        selectedItem?.item_id,
        billCategoryIdWatch,
        true,
        5,
        1
      );

      const data = res?.data;
      const isEditMode = !!getValues("ref_id");
      if (!isEditMode && data && data?.length > 0) {
        const vDef: IGetItemBatchEP = data[0];
        setValue("ddl_batch", vDef?.system_item_lot_number);
      }

      return data;
    },
  });

  const { data: tempBatchDetails, isLoading: isBatchDetailsLoading } = useQuery<
    IGetItemPriceBasedOnUomEP
  >({
    queryKey: [
      "IGetItemBatchEP",
      selectedItem?.item_id,
      batchWatch,
      uomIdWatch,
      billCategoryIdWatch,
    ],
    refetchOnWindowFocus: false,
    enabled: Boolean(
      (selectedItem?.item_id ?? 0) > 0 &&
      batchWatch &&
      batchWatch !== "" &&
      (uomIdWatch ?? 0) > 0
    ),
    queryFn: async () => {
      const res = await GetItemPriceBasedOnUomEP(
        selectedItem?.item_id ?? 0,
        batchWatch ?? "",
        uomIdWatch,
        billCategoryIdWatch,
        true,
        5,
        1
      );
      return res?.data;
    },
  });

  const { data: discountTypeLineList } = useQuery<IItemDiscountRow[]>({
    queryKey: ["DISCOUNT_TYPE_LINE"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      const res = await GetCommonValueEP("DISCOUNT_TYPE_LINE", true, 5, 1);
      return res?.data ?? [];
    },
  });

  const mouDiscountType = React.useMemo(() => {
    return discountTypeLineList?.find((x) => x.code === "MOU_DISC");
  }, [discountTypeLineList]);

  React.useEffect(() => {
    setBatchDetails(tempBatchDetails ?? null);
  }, [tempBatchDetails]);

  React.useEffect(() => {
    setDefFrequency();
  }, [
    columns?.ddl_billing_frequency_uom_id?.column_default_value,
    billFreqUomList,
  ]);

  const setDefFrequency = () => {
    // const defValue =
    //   columns?.ddl_billing_frequency_uom_id?.column_default_value;

    // if (defValue && (billFreqUomList?.length ?? 0) > 0) {
    //   const obj = billFreqUomList?.find(
    //     (x: IUomEP) => x?.uom_code === defValue
    //   );
    //   if (obj) {
    //     setValue("ddl_billing_frequency_uom_id", obj?.uom_id);
    //   }
    // }
  };

  React.useEffect(() => {
    debugger;
    const batchPrice = batchDetails?.mrp_price ?? 0;
    const price =
      billCategoryGroup?.department_group_code === "Medicine"
        ? batchPrice ?? 0
        : priceDetails?.price_amount ?? null;

    setValue("txt_price", price ?? (("" as unknown) as number));
    if (priceDetails) {
      if (priceDetails?.uom_list && priceDetails?.uom_list?.length > 0) {
        const defUom = priceDetails?.uom_list[0];
        const vValue = getValues();
        if (defUom && (vValue?.ddl_uom_id ?? 0) < 1) {
          setValue("ddl_uom_id", defUom?.uom_id);
        }
      }
    }
  }, [priceDetails, batchDetails, billCategoryGroup?.department_group_code]);


  React.useEffect(() => {
    if (!tempItemDiscount) return;

    const discountList = tempItemDiscount?.discount_list ?? [];

    const isEditMode = Boolean(getValues("ref_id"));

    const existingDiscountValue = Number(
      getValues("txt_discount_value") ?? 0
    );

    if (isEditMode && existingDiscountValue > 0) {
      return;
    }
    const hasMOU = discountList.some((x) => x.code === "MOU_DISC");

    const totalDiscount = discountList?.reduce((sum, item) => sum + Number(item.discount_amount ?? 0),
      0
    );

    if (hasMOU && discountList.length === 1) {
      return;
    }

    setValue("txt_discount_value", totalDiscount);
    setValue("ddl_discount_type", "AMOUNT");
  }, [tempItemDiscount]);


  // React.useEffect(() => {
  //   setFocus("ddl_bill_cate_group_id");
  // }, []);

  // React.useEffect(() => {
  //   setFocus("ddl_bill_cate_group_id");
  // }, []);

  React.useEffect(() => {
    let sortedItem: IItemResult[] | undefined = tempBillingItem;

    if (sortByWatch === "RECENT_ADDED_ASC") {
      sortedItem =
        tempBillingItem &&
        tempBillingItem.sort(
          (a: IItemResult, b: IItemResult) =>
            b?.added_date_time?.valueOf() - a?.added_date_time.valueOf()
        );
    } else if (sortByWatch === "RECENT_ADDED_DESC") {
      sortedItem = tempBillingItem?.sort(
        (a: IItemResult, b: IItemResult) =>
          a?.added_date_time?.valueOf() - b?.added_date_time.valueOf()
      );
    } else if (sortByWatch === "DEPARTMENT") {
      sortedItem = sortItemByDep(tempBillingItem);
    }

    if (sortedItem) {
      setTempBillingItem([...sortedItem]);
    } else {
      setTempBillingItem([]);
    }
  }, [sortByWatch]);

  const sortItemByDep = (data: IItemResult[] | undefined) => {
    return data?.sort(
      (a: IItemResult, b: IItemResult) =>
        (a?.bill_category?.department_id ?? 0) -
        (b?.bill_category?.department_id ?? 0)
    );
  };

  React.useEffect(() => {

    const isDirty =
      tempBillingItem?.some(
        (x) =>
          Number(
            x?.billing_line_id ?? 0
          ) < 1
      ) ?? false;

    onBillingItemDirtyChange?.(
      isDirty
    );

  }, [
    tempBillingItem,
    onBillingItemDirtyChange,
  ]);

  React.useEffect(() => {
    if (error_description) {
      setErrorDescription(error_description);
    }
  }, [error_description]);

  const getDefaultSPDiscount = async ({
    lineAmt,
    def_discount_value,
    def_discount_type,
    discount_code,
    existingDiscounts = [],
  }: {
    lineAmt: number;
    def_discount_type: string;
    def_discount_value: number;
    discount_code?: string;
    existingDiscounts?: IItemDiscountRow[];
  }) => {

    const res = await GetCommonValueEP(
      "DISCOUNT_TYPE_LINE",
      true,
      5,
      1
    );

    const discountTypes: IItemDiscountRow[] | undefined =
      res?.data;

    const disTypeObj =
      discountTypes?.find(
        (x) => x?.code === discount_code
      ) ||
      discountTypes?.find(
        (x) => x?.code === "ITEM_DISC"
      );

    const defValue = Number(def_discount_value ?? 0);

    let discountPercent = 0;
    let discountAmount = 0;

    if (def_discount_type === "PERCENT") {
      discountPercent = defValue;
      discountAmount = (lineAmt * defValue) / 100;
    }
    else if (def_discount_type === "AMOUNT") {
      discountAmount = defValue;
      discountPercent =
        lineAmt > 0
          ? (defValue / lineAmt) * 100
          : 0;
    }

    const existingIndex = existingDiscounts.findIndex(
      (x) => x.code === disTypeObj?.code
    );

    const updatedRow: IItemDiscountRow = {
      ...(existingIndex > -1
        ? existingDiscounts[existingIndex]
        : {}),

      id: disTypeObj?.id ?? 0,
      code: disTypeObj?.code ?? "",
      value: disTypeObj?.value ?? "",

      discount_percent: Number(
        discountPercent.toFixed(2)
      ),

      discount_amount: Number(
        discountAmount.toFixed(2)
      ),
    };

    if (existingIndex > -1) {

      const updatedList = [...existingDiscounts];

      updatedList[existingIndex] = updatedRow;

      return updatedList;
    }

    return [...existingDiscounts, updatedRow];
  };



  const inventryValidation = (
    inputQty: number,
    inputItemId: number,
    batchNo: string
  ) => {
    let isValid = true;

    const avlQty = batchDetails?.uom_avail_qty ?? 0;
    const findItem = tempBillingItem?.find(
      (x: IItemResult) =>
        x?.items?.item_id === inputItemId && x?.batch_number === batchNo
    );

    if (!validateQuantity(inputQty)) {
      return false;
    }

    if (inputQty > avlQty) {
      toast.error("Quantity should be less or equal to available quantity.");
      isValid = false;
    } else if (findItem) {
      toast.error("You have already added this item.");
      isValid = false;
    } else if (isBatchDetailsLoading === true) {
      toast.error(
        "You can't add this item. Because batch details still loading."
      );
      isValid = false;
    }
    return isValid;
  };
  const stateId = 0;

  const validateQuantity = (qty?: number | null) => {
    const quantity = Number(qty ?? 0);

    if (quantity <= 0) {
      toast.error("Quantity should be greater than 0.");
      return false;
    }

    return true;
  };

  const InsertTabularViewIntoList = async (
    data: IGetMedicineBatchListEP[],
    param: IDefaultItemEntryValue
  ) => {

    const invalidItem = data?.find(
      x => Number(x?.req_qty ?? 0) <= 0
    );

    if (invalidItem) {
      toast.error(
        `Quantity should be greater than 0 for item "${invalidItem.item_name}".`
      );
      return;
    }

    const res: IItemResult[] = await Promise.all(data?.map(async (x: IGetMedicineBatchListEP) => {
      const billCategoryGroup = billCategoryGroupList?.data?.find(
        (x: IDepartmentGroup) =>
          x.department_group_id === x?.department_group_id
      );

      const selectedUom = priceDetails?.uom_list?.find(
        (y: IUom) => y.uom_id === x?.out_uom_id
      );

      const qty = Number(x?.req_qty ?? 1);



      const rate = Number(x?.unit_base_amount ?? 0) || 0;
      const lineAmt = rate > 0 ? rate * qty : 0;


      const taxableAmount = Math.max(0, lineAmt);

      const res = await GetARTaxCalculationDetailsEP(
        x?.item_id ?? 0,
        x?.item_lot_number_1 ?? "",
        x?.system_item_lot_number ?? "",
        x?.uom_id ?? 0,
        rate,
        qty,
        stateId ?? 0,
        true,
        5,
        1
      );

      const taxDt = res?.data;

      const sgst = Number(taxDt?.sgst_per ?? 0);
      const cgst = Number(taxDt?.cgst_per ?? 0);
      const igst = Number(taxDt?.igst_per ?? 0);
      const totalTaxPercent = sgst + cgst + igst;

      const sgstAmt = (taxableAmount * sgst) / 100;
      const cgstAmt = (taxableAmount * cgst) / 100;
      const igstAmt = (taxableAmount * igst) / 100;

      const taxAmount =
        taxableAmount > 0
          ? ((sgstAmt ?? 0) + (cgstAmt ?? 0) + (igstAmt ?? 0))
          : 0;

      const payableAmt = Number((taxableAmount + taxAmount).toFixed(2));

      const data: IItemResult = {
        ddl_bill_cate_group_id: billCategoryGroup?.department_group_id ?? 0,
        ddl_bill_caterory_id: billCategory?.department_id ?? 0,
        txt_notes: "",
        billing_line_id: 0,
        ref_id: uuidv4(),
        items: selectedItem as IBillingItemWithUom,
        bill_category_group: billCategoryGroup,
        bill_category: billCategory,
        atc_employee: param?.atc_employee as IEmployees1,
        txt_quantity: qty,
        uom: selectedUom as IUom,
        txt_price: rate.toFixed(2),
        line_amount: lineAmt.toFixed(2),
        payable_amount: isNaN(payableAmt) ? "0.00" : payableAmt.toFixed(2),
        added_date_time: new Date(),
        item_dicount_list: tempItemDiscount?.discount_list as IItemDiscountRow[],
        ddl_uom_id: selectedUom?.uom_id,
        package_id: null,
        internal_requisition_line_id: null,
        batch_number: x?.item_lot_number_1 ?? "",
        system_batch_no: x?.system_item_lot_number ?? "",
        expiry_date: x?.exp_date ?? "",
        discount_precentage: 0,
        discount_amount: 0,
        patient_visit_type: null,
        total_tax_percentage: totalTaxPercent,
        total_tax_amount: taxAmount,
        exp_date1: x?.exp_date1 ?? "",
        ar_tax_code_id: taxDt?.ar_tax_code_id ?? null,
        ar_tax_code_detail_id: taxDt?.ar_tax_code_detail_id ?? null,
        integrated_tax: taxDt?.integrated_tax ?? null,
        taxable_amount: taxableAmount ?? null,
        sgst_amt: sgstAmt,
        cgst_amt: cgstAmt,
        igst_amt: igstAmt,
        sgst_per: sgst,
        cgst_per: cgst,
        igst_per: igst,
        brand_name: x?.company_name ?? "",
        price_list_max_discount_allowed:
          priceDetails?.price_list_max_discount_allowed,
        price_list_discount_allowed:
          priceDetails?.price_list_discount_allowed ?? true,
      };

      return data;
    }));


    if (!res) {
      return;
    }
    if (sortByWatch === "RECENT_ADDED_ASC") {
      setTempBillingItem((prev) => prev && [...res, ...prev] as IItemResult[]);
    } else if (sortByWatch === "DEPARTMENT") {
      if (tempBillingItem) {
        const tempItemList = [...tempBillingItem, ...res];
        const vTempItemList = sortItemByDep(tempItemList as IItemResult[]);
        if (vTempItemList) {
          setTempBillingItem([...vTempItemList]);
        }
      }
    } else {
      setTempBillingItem((prev) => prev && [...prev, ...res] as IItemResult[]);
    }

    resetAll();
  };

  const {
    data: taxDetails,
    isLoading: isTaxLoading,
    refetch: refetchTaxDetails,
  } = useQuery<IGetARTaxCalculationDetailsEP>({
    queryKey: [
      "GetARTaxCalculationDetailsEP",
      selectedItem?.item_id,
      tempBatchDetails?.item_lot_number_1,
      tempBatchDetails?.system_item_lot_number,
      uomIdWatch,
      qtyWatch,
      priceWatch,
      stateId,
    ],

    enabled:
      Boolean((selectedItem?.item_id ?? 0) > 0) &&
      Boolean(tempBatchDetails) &&
      Boolean(uomIdWatch > 0) &&
      Boolean((priceWatch ?? 0) > 0),

    refetchOnWindowFocus: false,

    queryFn: async () => {
      const qty =
        qtyWatch && String(qtyWatch) !== "" ? Number(qtyWatch ?? 1) : 1;

      const res = await GetARTaxCalculationDetailsEP(
        selectedItem?.item_id ?? 0,
        tempBatchDetails?.item_lot_number_1 ?? "",
        tempBatchDetails?.system_item_lot_number ?? "",
        uomIdWatch ?? 0,
        Number(priceWatch ?? 0),
        qty,
        stateId ?? 0,
        true,
        5,
        1
      );

      return res?.data;
    },
  });


  const isConsultAllowWithoutSetup = profileMap?.["BMS_ALLOW_OPD_CONSULTATION_BOOKING_WITHOUT_SETUP"]?.toLowerCase() === "yes";

  const selectedSlotDetails = React.useMemo(() => {

    if (!doctorVisitIdWatch) {
      return null;
    }

    const [
      doctorVisitId,
      appointmentVisitTypeId,
    ] = String(doctorVisitIdWatch).split("|");

    return slotTimeList?.find(
      (x: IGetDoctorVisitTimeEP) =>
        Number(x.doctor_visit_id ?? 0) === Number(doctorVisitId) ||
        Number(x.appointment_visit_type_id ?? 0) ===
        Number(appointmentVisitTypeId)
    ) as IGetDoctorVisitTimeEP;
  }, [slotTimeList, doctorVisitIdWatch]);

  const consultationSlotValidation = React.useMemo(() => {

    const isConsultation =
      billCategoryGroup?.department_group_code === "Consultation";

    if (!isConsultation) {
      return {
        isInvalid: false,
        title: "",
        description: "",
      };
    }

    const [
      doctorVisitId,
      appointmentVisitTypeId,
    ] = String(doctorVisitIdWatch ?? "0|0").split("|");

    const hasVisit = Number(doctorVisitId) > 0 || Number(appointmentVisitTypeId) > 0;

    const isInvalid = isConsultAllowWithoutSetup === false && !hasVisit;


    return {
      isInvalid,
      title:
        isInvalid
          ? selectedSlotDetails?.description ??
          "Doctor consultation slot setup not found."
          : "",

      description:
        isInvalid
          ? selectedSlotDetails?.description ??
          "Doctor consultation slot setup not found."
          : "",
    };

  }, [
    billCategoryGroup?.department_group_code,
    isConsultAllowWithoutSetup,
    doctorVisitIdWatch,
    selectedSlotDetails,
  ]);


  const validateConsultationSlot = React.useCallback(() => {

    debugger;

    const isConsultation =
      billCategoryGroup?.department_group_code === "Consultation";

    if (!isConsultation) {
      return true;
    }

    if (!doctorWatch) {
      toast.error("Please select doctor.");
      empRef?.current?.focus();
      return false;
    }
    const [
      doctorVisitId,
      appointmentVisitTypeId,
    ] = String(doctorVisitIdWatch ?? "0|0").split("|");

    const hasVisit =
      Number(doctorVisitId) > 0 ||
      Number(appointmentVisitTypeId) > 0;

    if (
      isConsultAllowWithoutSetup === false &&
      !hasVisit
    ) {
      toast.error(
        slotDetailsRaw?.message?.description ||
        "Doctor consultation slot setup not found."
      );

      return false;
    }

    return true;

  }, [
    billCategoryGroup?.department_group_code,
    doctorWatch,
    isConsultAllowWithoutSetup,
    doctorVisitIdWatch,
    selectedSlotDetails,
  ]);

  const validateMinMaxQty = (
    itemId: number,
    uomId: number,
    qty: number,
    refId?: string
  ) => {

    const uom = priceDetails?.uom_list?.find(
      (x: IUom) => x.uom_id === uomId
    );

    if (!uom) {
      return true;
    }

    const minQty = Number(
      uom.minimum_sale_quantity ?? 0
    );

    const maxQty = Number(
      uom.maximum_sale_quantity ?? 2147483647
    );

    const existingQty =
      tempBillingItem
        ?.filter(
          (x: IItemResult) =>
            x.ref_id !== refId &&
            Number(x?.items?.item_id) === Number(itemId) &&
            Number(x?.uom?.uom_id) === Number(uomId)
        )
        ?.reduce(
          (sum, x) =>
            sum + Number(x?.txt_quantity ?? 1),
          0
        ) ?? 0;

    const totalQty = existingQty + Number(qty ?? 0);

    if (totalQty < minQty) {
      toast.error(
        `Minimum qty should be ${minQty} ${uom?.display_name ?? ""}`
      );
      return false;
    }

    if (totalQty > maxQty) {
      toast.error(
        `Maximum qty should be ${maxQty} ${uom?.display_name ?? ""}`
      );
      return false;
    }

    return true;
  };
  React.useEffect(() => {
    setValue("dt_service_start_on", billDetails?.dt_billing_date_time ?? new Date())
  }, [billDetails?.dt_billing_date_time])


  console.log('handleOnAddButtonClick-', tempBillingItem);


  const handleOnAddButtonClick = async (event: any, updatedDiscounts?: IItemDiscountRow[] | undefined) => {

    const anchor = event?.currentTarget;

    const priceListId = billDetails?.ddl_price_list_id ?? 0;


    if (priceListId < 1) {
      toast.error("Price List Not Find.");
      return;
    }

    if (selectedItem?.item_type?.toUpperCase() === "PACKAGE") {
      if (
        billType === "IPD" &&
        !(priceDetails?.package_for_ipd ?? false)
      ) {
        toast.error("This package is not allowed for IPD.");
        return;
      }

      if (
        billType === "OPD" &&
        !(priceDetails?.package_for_opd ?? false)
      ) {
        toast.error("This package is not allowed for OPD.");
        return;
      }
    }

    if (billCategoryGroup?.department_group_code && billCategory?.department_code) {
      const isConsultation = billCategoryGroup?.department_group_code === "Consultation";

      if (isConsultation) {

        if (!doctorWatch) {
          toast.error("Please select doctor.");
          empRef?.current?.focus();
          return;
        }


        const items = await billItemRef.current?.getData();
        if (!items) return;

      }
      else {

        const items = await billItemRef.current?.getData();
        if (!items) return;

        if (selectedItem?.doctor_required === "Y") {
          if (!doctorWatch) {
            toast.error("Please select doctor.");
            empRef?.current?.focus();
            return;
          }
        }

      }
    }

    const priceRes = priceDetailsRef.current;

    if (priceDetailsRef.current && priceRes?.data?.is_valid === false) {
      toast.error(priceRes.title);
      return;
    }

    await handleSubmit(
      async (param: IDefaultItemEntryValue) => {

        const billCategoryGroup = billCategoryGroupList?.data?.find(
          (x: IDepartmentGroup) =>
            x.department_group_id === param.ddl_bill_cate_group_id
        );

        if (
          billCategoryGroup?.department_group_code === "Consultation" &&
          (patientId ?? 0) <= 0
        ) {
          toast.error("Please select patient.");
          return;
        }

        const items = await billItemRef.current?.getData();

        const qty = param?.txt_quantity && String(param?.txt_quantity) !== ""
          ? Number(param?.txt_quantity ?? 1)
          : 1;

        if (!validateQuantity(qty)) {
          return;
        }

        const qtyValidation = validateMinMaxQty(
          items?.item_id ?? 0,
          param.ddl_uom_id,
          qty,
          param?.ref_id
        );

        if (!qtyValidation) {
          return;
        }

        const isValidConsultation = validateConsultationSlot();

        if (!isValidConsultation) {
          return;
        }

        const discountValue = Number(param?.txt_discount_value ?? 0);
        const discountType = param?.ddl_discount_type;

        const price = Number(param?.txt_price ?? 0) || 0;

        const baseAmtPrice = Number(batchDetails?.base_amount_price ?? 0);
        const baseAmount = (baseAmtPrice ?? 0) > 0 ? baseAmtPrice : price;

        const lineAmt = (baseAmount ?? 0) > 0 ? baseAmount * qty : 0;

        const tmpDisc = tempItemDiscount?.discount_list?.filter((x) => Number(x.discount_amount ?? 0) > 0);

        const discountList = updatedDiscounts ?? (
          discountValue > 0 &&
            (tmpDisc?.length ?? 0) < 1
            ? await getDefaultSPDiscount({
              lineAmt: lineAmt,
              def_discount_type: discountType ?? "",
              def_discount_value: discountValue,
              discount_code: "ITEM_DISC",
              existingDiscounts: tmpDisc ?? []
            })
            : tmpDisc);

        const invalid = getInvalidDiscounts(discountList);

        if (((invalid?.length ?? 0) > 0) && anchor) {
          setPendingApprovalDiscounts(invalid);
          setApprovalAnchorEl(anchor);
          return;
        }

        if (isTabluralView) {
          const res = await tabularBillRef.current?.getTabularData();

          if (!res?.is_valid) return;

          InsertTabularViewIntoList(res.data, param);
          return;
        }

        const isEditMode = tempBillingItem?.some(
          (x: IItemResult) => x.ref_id === param?.ref_id
        );


        const isDuplicateItemDoctor = tempBillingItem?.some(
          (x: IItemResult) =>
            x.ref_id !== param?.ref_id &&
            Number(x?.items?.item_id ?? 0) === Number(items?.item_id ?? 0) &&
            Number(x?.atc_employee?.doctor_id ?? 0) ===
            Number(param?.atc_employee?.doctor_id ?? 0)
        );

        if (isDuplicateItemDoctor) {
          toast.error("This item already exists.");
          return;
        }

        const batchObj = batchList?.find(
          (x: IGetItemBatchEP) => x.system_item_lot_number === param.ddl_batch
        );

        if (!isEditMode && isItemStockable === true) {
          const isValid = inventryValidation(
            qty ?? 1,
            items?.item_id ?? 0,
            batchObj?.batch_number ?? ""
          );
          if (!isValid) {
            return;
          }
        }

        const serviceNewLine: IQuickCode = serviceNewLineList?.find(
          (x: IQuickCode) => x.value === param.ddl_service_in_new_line
        );

        const billFreqUom: IUomEP | undefined = billFreqUomList?.find(
          (x: IUomEP) => x.uom_id === param.ddl_billing_frequency_uom_id
        );




        const selectedUom = priceDetails?.uom_list?.find(
          (x: IUom) => x.uom_id === param.ddl_uom_id
        );

        let discountAmt = 0;
        let discPer = 0;

        if (discountType === "PERCENT") {
          discPer = discountValue || 0;
          discountAmt = (lineAmt * discPer) / 100;
        } else if (discountType === "AMOUNT") {
          discountAmt = discountValue || 0;
          discPer = lineAmt > 0 ? (discountAmt / lineAmt) * 100 : 0;
        }

        if (discountAmt > lineAmt) {
          toast.error("Discount amount cannot be more than billed amount.");
          return;
        }

        const discountPer =
          (discountType === "PERCENT" ||
            (tempItemDiscount?.total_discount_percent ?? 0) > 0
            ? (tempItemDiscount?.total_discount_percent ?? 0) > 0
              ? tempItemDiscount?.total_discount_percent
              : discountValue
            : undefined) ??
          discPer ??
          0.0;
        const maxAllowed = Number(
          priceDetails?.price_list_max_discount_allowed ?? 0
        );

        if (maxAllowed > 0 && discountPer > maxAllowed) {
          toast.error(
            `The total discount (${discountPer.toFixed(
              2
            )}%) is higher than the allowed limit of ${maxAllowed.toFixed(
              2
            )}%. Please reduce the discount before submitting.`
          );
          return;
        }

        const taxableAmount = Math.max(0, lineAmt - discountAmt);

        const sgst = Number(taxDetails?.sgst_per ?? 0);
        const cgst = Number(taxDetails?.cgst_per ?? 0);
        const igst = Number(taxDetails?.igst_per ?? 0);
        const totalTaxPercent = sgst + cgst + igst;

        const sgstAmt = (taxableAmount * sgst) / 100;
        const cgstAmt = (taxableAmount * cgst) / 100;
        const igstAmt = (taxableAmount * igst) / 100;

        const taxAmount =
          taxableAmount > 0
            ? ((sgstAmt ?? 0) + (cgstAmt ?? 0) + (igstAmt ?? 0))
            : 0;

        const payableAmt = Number((taxableAmount + taxAmount).toFixed(2));

        const isServiceItem = items?.service_item === "Y";

        const [doctorVisitId, appointmentVisitTypeId,] = String(param?.doctor_visit_id ?? "0|0").split("|");

        const hasVisit = Number(doctorVisitId) > 0 || Number(appointmentVisitTypeId) > 0;

        const data: IItemResult = {
          ...param,
          billing_line_id: 0,
          ref_id: param?.ref_id ?? uuidv4(),
          items: items,
          bill_category_group: billCategoryGroup,
          bill_category: billCategory,
          atc_employee: param?.atc_employee as IEmployees1,
          txt_quantity: qty,
          uom: selectedUom as IUom,
          txt_price: Number(baseAmount).toFixed(2),
          line_amount: lineAmt.toFixed(2),
          discount_precentage: isNaN(Number(discountPer))
            ? "0.00"
            : Number(discountPer).toFixed(2),
          discount_amount: isNaN(Number(discountAmt))
            ? "0.00"
            : Number(discountAmt).toFixed(2),
          payable_amount: isNaN(payableAmt) ? "0.00" : payableAmt.toFixed(2),
          added_date_time: new Date(),
          item_dicount_list: discountList ?? ([] as IItemDiscountRow[]),
          patient_visit_type: selectedSlotDetails?.visit_type ?? null,
          service_in_new_line_name:
            isServiceItem === true ? serviceNewLine?.description : undefined,
          frequency_uom_name: billFreqUom?.uom_display_name,
          dt_service_start_on:
            isServiceItem === true &&
              param?.dt_service_start_on &&
              param?.dt_service_start_on !== ""
              ? format(
                param?.dt_service_start_on as Date,
                "yyyy-MM-dd HH:mm:ss"
              )
              : null,
          batch_number: batchObj?.batch_number ?? "",
          system_batch_no: param?.ddl_batch ?? "",
          expiry_date: batchDetails?.exp_date ?? "",
          exp_date1: batchDetails?.exp_date1 ?? "",
          ar_tax_code_id: taxDetails?.ar_tax_code_id ?? null,
          ar_tax_code_detail_id: taxDetails?.ar_tax_code_detail_id ?? null,
          integrated_tax: taxDetails?.integrated_tax ?? null,
          taxable_amount: taxableAmount ?? null,
          total_tax_amount: taxAmount ?? null,
          sgst_amt: sgstAmt,
          cgst_amt: cgstAmt,
          igst_amt: igstAmt,
          brand_name: batchDetails?.company_name ?? "",
          ddl_billing_frequency_uom_id:
            isServiceItem === true
              ? param?.ddl_billing_frequency_uom_id
              : undefined,
          price_list_max_discount_allowed:
            priceDetails?.price_list_max_discount_allowed,
          total_tax_percentage: totalTaxPercent,
          price_list_discount_allowed: priceDetails?.price_list_discount_allowed ?? true,
          dt_appointemnt_date: hasVisit ? toSqlDateTime(param?.dt_appointemnt_date) : null,
          doctor_visit_id: Number(doctorVisitId ?? 0),
          appointment_id: selectedSlotDetails?.appointment_id ?? 0,
          appointment_visit_type_id: Number(appointmentVisitTypeId ?? 0),
          doctor_full_fee_flag: hasVisit ? priceDetails?.doctor_full_fee_flag ?? "Y" : null,
          sgst_per: sgst,
          cgst_per: cgst,
          igst_per: igst,
        };

        setTempBillingItem((prev) => {
          if (!prev) return [data];
          const existingIndex = prev.findIndex((x) => x.ref_id === data.ref_id);
          if (existingIndex > -1) {
            const updated = [...prev];
            updated[existingIndex] = data;
            return updated;
          }
          if (sortByWatch === "RECENT_ADDED_DESC") {
            return [data, ...prev];
          } else if (sortByWatch === "DEPARTMENT") {
            const tempItemList = [...prev, data];
            const vTempItemList = sortItemByDep(tempItemList);
            return vTempItemList ?? [];
          } else {
            return [...prev, data];
          }
        });

        resetAll();
        removeError(items, param);
        setTimeout(() => {

          if (billCategoryGroup.department_group_code === "Consultation") {
            empRef?.current?.focus();
          } else {
            billItemRef.current?.setFocus();
          }

        }, 155);

        return
      },
      (param: FieldErrors<IDefaultItemEntryValue>) => {
        const fieldError = (Object.keys(
          param
        )[0] as unknown) as IDefaultItemEntryValue;
        const eProperty = (fieldError as unknown) as keyof FieldErrors<
          IDefaultItemEntryValue
        >;
        toast.error(param[eProperty]?.message);
      }
    )();
  };



  const removeError = (
    items: IBillingItemWithUom | undefined,
    param: IDefaultItemEntryValue
  ) => {
    try {
      if (errorDescription && errorDescription !== "") {
        const parsedErrors = JSON.parse(errorDescription);
        const updatedErrors = parsedErrors?.filter(
          (err: any) =>
            !(
              Number(err.item_id) === Number(items?.item_id) &&
              err.system_item_lot_number === param?.ddl_batch
            )
        );
        const updatedErrorJson = JSON.stringify(updatedErrors);
        setErrorDescription(updatedErrorJson);
      }
    } catch (e) {
      console.error("Error parsing error_description:", e);
    }
  };

  const itemWatch = React.useCallback((data: IBillingItemWithUom | null) => {
    setSelecetdItem(data);
    setValue("ddl_billing_frequency_uom_id", 0);
    setValue("ddl_service_in_new_line", "");

    const vValue1 = getValues();

    // const qty = vValue1.txt_quantity;
    // if ((data?.item_id ?? 0) > 0 && (!qty || Number(qty) <= 0)) {
    //   setValue("txt_quantity", 1, {
    //     shouldDirty: true,
    //     shouldValidate: true,
    //   });
    // }

    const deptGroup = vValue1.ddl_bill_cate_group_id;
    const dept = vValue1.ddl_bill_caterory_id;

    if (((deptGroup ?? 0) === 0) && ((dept ?? 0) === 0)) {
      setItemSelectedWithoutDept(true);

      if (data) {
        setValue("ddl_bill_cate_group_id", Number(data.department_group_id ?? 0));
        setValue("ddl_bill_caterory_id", data.department_id ?? 0);
      }
    } else {
      setItemSelectedWithoutDept(false);
    }

  }, [billCategoryGroup, getValues, setValue]);

  React.useEffect(() => {
    if (onTotalsChange) {
      const totals = (tempBillingItem || []).reduce<IBillingTotals>(
        (acc, item) => {
          const lineAmt = Number(item.line_amount ?? 0);
          const payableAmt = Number(item.payable_amount ?? 0);

          const discountAmt = Number(item.discount_amount ?? 0);
          acc.total_line_amount += lineAmt;
          acc.total_discount += discountAmt;
          acc.after_discount += lineAmt - discountAmt;
          acc.total_payable_amount += payableAmt;
          acc.total_tax_amount += Number(item.total_tax_amount ?? 0);

          return acc;
        },
        {
          total_line_amount: 0,
          total_payable_amount: 0,
          total_discount: 0,
          billing_amount: 0,
          total_tax_amount: 0,
          after_discount: 0,
        }
      );

      totals.billing_amount = totals.after_discount + totals.total_tax_amount;

      totals.total_payable_amount = Math.round(
        totals.total_payable_amount
      );

      onTotalsChange(totals);
    }
  }, [tempBillingItem, onTotalsChange]);

  const closeMultiplePanel = () => {
    setSegmnetProperties((prev) => ({
      ...prev,
      isShowMultiItemPopup: false,
    }));
  };

  const resetAll = (isAdditionalClear?: boolean) => {
    const vValues = getValues();
    setTempItemDiscount(null);
    billItemRef.current?.clearData(isAdditionalClear ?? false);

    if (isAdditionalClear) {
      setDiscountApprovedMap({});
    }

    if (segmentProperties?.isShowMultiItemPopup === true) {
      closeMultiplePanel();
    }
    setTimeout(() => {
      setBatchDetails(null);

      reset({
        ...defaultValue,
        ddl_bill_cate_group_id: itemSelectedWithoutDept === true ? defaultValue.ddl_bill_cate_group_id : vValues.ddl_bill_cate_group_id,
        ddl_bill_caterory_id: itemSelectedWithoutDept === true ? defaultValue.ddl_bill_caterory_id : vValues.ddl_bill_caterory_id,
        ddl_sort_by: vValues?.ddl_sort_by,
        txt_price: ("" as unknown) as number,
        txt_discount_value: ("" as unknown) as number,
        txt_quantity: ("" as unknown) as number,
        dt_appointemnt_date: new Date()
      });
    }, 151);
    setItemSelectedWithoutDept(false);
    setTimeout(() => {
      setDefFrequency();
    }, 155);
  };

  const onHandleSaveClick = React.useCallback(
    async (vData: IBillingItemWithUom[] | undefined) => {
      // const res = vData?.map((item: IBillingItemWithUom) => {
      //   const billCategoryGroup = billCategoryGroupList?.data?.find(
      //     (x: IDepartmentGroup) =>
      //       x.department_group_id === item?.department_group_id
      //   );
      //   const billCategoryObj: IDepartment = {
      //     department_id: item?.department_id ?? 0,
      //     department_name: item?.department_name ?? "",
      //   };
      //   const data: IItemResult = {
      //     items: item,
      //     bill_category_group: billCategoryGroup,
      //     bill_category: billCategoryObj,
      //     quantity: 1,
      //     item: item?.item_name,
      //     uom: "",
      //     line_amount: 0,
      //     discount_precentage: 0,
      //     discount_amount: 0,
      //     payable_amount: 0,
      //     batch_number: "",
      //     expiry_date: "",
      //     added_date_time: new Date(),
      //     department: billCategoryObj?.department_name ?? "",
      //     ddl_bill_cate_group_id: 0,
      //     ddl_bill_caterory_id: 0,
      //     ddl_employee_id: 0,
      //     txt_notes: "",
      //     price: 0,
      //   };
      //   return data;
      // });
      // if (!res) {
      //   return;
      // }
      // if (sortByWatch === "RECENT_ADDED_ASC") {
      //   setTempBillingItem((prev) => prev && [...res, ...prev]);
      // } else if (sortByWatch === "DEPARTMENT") {
      //   if (tempBillingItem) {
      //     const tempItemList = [...tempBillingItem, ...res];
      //     const vTempItemList = sortItemByDep(tempItemList);
      //     if (vTempItemList) {
      //       setTempBillingItem([...vTempItemList]);
      //     }
      //   }
      // } else {
      //   setTempBillingItem((prev) => prev && [...prev, ...res]);
      // }
      // billItemRef.current?.closeMultiItemPopup();
      // resetAll();
    },
    [
      billCategoryGroupList,
      sortByWatch,
      tempBillingItem,
      setTempBillingItem,
      resetAll,
      sortItemByDep,
    ]
  );

  const isItemStockable = React.useMemo(
    () => selectedItem?.stockable_item === "Y",
    [selectedItem?.stockable_item]
  );

  const isAppointment = React.useMemo(
    () =>
    (selectedItem?.doctor_appointment_required === "Y" &&
      Number(doctorWatch?.employee_id ?? 0) > 0 && billType === "OPD"),
    [selectedItem?.doctor_appointment_required, doctorWatch, billType]
  );

  const onHandleChangeQty = React.useCallback((data: IQtyCount) => {
    setQtyDetails(data);
  }, []);

  const fieldValidations = React.useCallback(
    (flag: IBillingItemValidationFlag) => {
      const defaultReturn = undefined;

      switch (flag) {
        case "DDL_BILL_CATE_GROUP_ID": {
          return columns?.ddl_bill_cate_group_id?.column_visibility &&
            columns?.ddl_bill_cate_group_id?.column_validation_schema_name
            ? {
              ...allVs[
                columns?.ddl_bill_cate_group_id
                  ?.column_validation_schema_name as "vsCheckLength"
              ](
                columns?.ddl_bill_cate_group_id?.column_display_name_1,
                columns?.ddl_bill_cate_group_id?.column_not_null
              ),
            }
            : defaultReturn;
        }
        case "DDL_BILL_CATERORY_ID": {
          return columns?.ddl_bill_caterory_id?.column_visibility &&
            columns?.ddl_bill_caterory_id?.column_validation_schema_name
            ? {
              ...allVs[
                columns?.ddl_bill_caterory_id
                  ?.column_validation_schema_name as "vsCheckLength"
              ](
                columns?.ddl_bill_caterory_id?.column_display_name_1,
                columns?.ddl_bill_caterory_id?.column_not_null
              ),
            }
            : defaultReturn;
        }
        case "DT_SERVICE_START_DATE": {
          return columns?.dt_service_start_on?.column_visibility &&
            columns?.dt_service_start_on?.column_validation_schema_name
            ? {
              ...allVs[
                columns?.dt_service_start_on
                  ?.column_validation_schema_name as "vsCheckLength"
              ](
                columns?.dt_service_start_on?.column_display_name_1,
                columns?.dt_service_start_on?.column_not_null
              ),
            }
            : defaultReturn;
        }
        case "DT_SERVICE_END_DATE": {
          return columns?.dt_service_end_on?.column_visibility &&
            columns?.dt_service_end_on?.column_validation_schema_name
            ? {
              ...allVs[
                columns?.dt_service_end_on
                  ?.column_validation_schema_name as "vsCheckLength"
              ](
                columns?.dt_service_end_on?.column_display_name_1,
                columns?.dt_service_end_on?.column_not_null
              ),
            }
            : defaultReturn;
        }
        case "DDL_EMPLOYEE_ID": {
          return columns?.ddl_employee_id?.column_visibility &&
            columns?.ddl_employee_id?.column_validation_schema_name
            ? {
              ...allVs[
                columns?.ddl_employee_id
                  ?.column_validation_schema_name as "vsCheckLength"
              ](
                columns?.ddl_employee_id?.column_display_name_1,
                columns?.ddl_employee_id?.column_not_null
              ),
            }
            : defaultReturn;
        }
        case "DDL_UOM": {
          return columns?.ddl_uom?.column_visibility &&
            columns?.ddl_uom?.column_validation_schema_name
            ? {
              ...allVs[
                columns?.ddl_uom
                  ?.column_validation_schema_name as "vsCheckLength"
              ](
                columns?.ddl_uom?.column_display_name_1,
                columns?.ddl_uom?.column_not_null
              ),
            }
            : defaultReturn;
        }
        case "TXT_QUANTITY": {
          return columns?.txt_quantity?.column_visibility &&
            columns?.txt_quantity?.column_validation_schema_name
            ? {
              ...allVs[
                columns?.txt_quantity
                  ?.column_validation_schema_name as "vsCheckLength"
              ](
                columns?.txt_quantity?.column_display_name_1,
                columns?.txt_quantity?.column_not_null
              ),
            }
            : defaultReturn;
        }
        case "TXT_PRICE": {
          return columns?.txt_price?.column_visibility &&
            columns?.txt_price?.column_validation_schema_name
            ? {
              ...allVs[
                columns?.txt_price
                  ?.column_validation_schema_name as "vsCheckLength"
              ](
                columns?.txt_price?.column_display_name_1,
                columns?.txt_price?.column_not_null
              ),
            }
            : defaultReturn;
        }
        case "DDL_BATCH": {
          return columns?.ddl_batch?.column_visibility &&
            columns?.ddl_batch?.column_validation_schema_name
            ? {
              ...allVs[
                columns?.ddl_batch
                  ?.column_validation_schema_name as "vsCheckLength"
              ](
                columns?.ddl_batch?.column_display_name_1,
                columns?.ddl_batch?.column_not_null
              ),
            }
            : defaultReturn;
        }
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
        case "TXT_APPOINTEMNT_DATE": {
          return columns?.txt_appointemnt_date?.column_visibility &&
            columns?.txt_appointemnt_date?.column_validation_schema_name
            ? {
              ...allVs[
                columns?.txt_appointemnt_date
                  ?.column_validation_schema_name as "vsCheckLength"
              ](
                columns?.txt_appointemnt_date?.column_display_name_1,
                columns?.txt_appointemnt_date?.column_not_null
              ),
            }
            : defaultReturn;
        }
        case "TXT_APPOINTEMNT_TYPE": {
          return columns?.txt_appointemnt_type?.column_visibility &&
            columns?.txt_appointemnt_type?.column_validation_schema_name
            ? {
              ...allVs[
                columns?.txt_appointemnt_type
                  ?.column_validation_schema_name as "vsCheckLength"
              ](
                columns?.txt_appointemnt_type?.column_display_name_1,
                columns?.txt_appointemnt_type?.column_not_null
              ),
            }
            : defaultReturn;
        }
        case "TXT_NOTES": {
          return columns?.txt_notes?.column_visibility &&
            columns?.txt_notes?.column_validation_schema_name
            ? {
              ...allVs[
                columns?.txt_notes
                  ?.column_validation_schema_name as "vsCheckLength"
              ](
                columns?.txt_notes?.column_display_name_1,
                columns?.txt_notes?.column_not_null
              ),
            }
            : defaultReturn;
        }
        case "DDL_SORT_BY": {
          return columns?.ddl_sort_by?.column_visibility &&
            columns?.ddl_sort_by?.column_validation_schema_name
            ? {
              ...allVs[
                columns?.ddl_sort_by
                  ?.column_validation_schema_name as "vsCheckLength"
              ](
                columns?.ddl_sort_by?.column_display_name_1,
                columns?.ddl_sort_by?.column_not_null
              ),
            }
            : defaultReturn;
        }
        case "BILLING_FREQ_UOM_ID": {
          return columns?.ddl_billing_frequency_uom_id?.column_visibility &&
            columns?.ddl_billing_frequency_uom_id?.column_validation_schema_name
            ? {
              ...allVs[
                columns?.ddl_billing_frequency_uom_id
                  ?.column_validation_schema_name as "vsCheckLength"
              ](
                columns?.ddl_billing_frequency_uom_id?.column_display_name_1,
                columns?.ddl_billing_frequency_uom_id?.column_not_null
              ),
            }
            : defaultReturn;
        }
        case "SERVICE_IN_NEW_LINE": {
          return columns?.ddl_service_in_new_line?.column_visibility &&
            columns?.ddl_service_in_new_line?.column_validation_schema_name
            ? {
              ...allVs[
                columns?.ddl_service_in_new_line
                  ?.column_validation_schema_name as "vsCheckLength"
              ](
                columns?.ddl_service_in_new_line?.column_display_name_1,
                columns?.ddl_service_in_new_line?.column_not_null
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

  React.useEffect(() => {
    const aTimeOut = setTimeout(() => {
      setValue("atc_employee", null);
      setValue("doctor_visit_id", null);
      setValue("txt_discount_value", 0);
      setValue("txt_tax_value", 0);
      setValue("txt_price", ("" as unknown) as number);
    }, 150)

    return () => {
      if (aTimeOut) {
        clearTimeout(aTimeOut);
      }
    }
  }, [billCategoryIdWatch, billCatGroupIdWatch]);

  const getInvalidDiscounts = (discounts: IItemDiscountRow[] | undefined) => {
    return discounts?.filter((x) => {
      if (x.code === "MOU_DISC") return false;

      const amt = Number(x.discount_amount ?? 0);
      return amt > 0 && !x.ddl_discount_approved_by?.employee_id;
    });
  };


  React.useEffect(() => {
    const itemCount = tempBillingItem?.length ?? 0;

    if (itemCount > 0) {
      toggleBillDateDisabled(true); // safe call
    } else {
      handleBillDateRestriction();
    }
  }, [tempBillingItem]);

  React.useEffect(() => {
    if (!selectedItem) return;

    setValue("dt_service_start_on", new Date());

    const serviceInLine =
      selectedItem.service_in_new_line?.trim() ?? "";

    if (
      serviceInLine &&
      serviceNewLineList?.some((x: IQuickCode) => x.code === serviceInLine)
    ) {
      setValue("ddl_service_in_new_line", serviceInLine);
    }
    else if ((serviceNewLineList?.length ?? 0) === 1) {
      setValue(
        "ddl_service_in_new_line",
        serviceNewLineList![0].code
      );
    }

    if (Number(selectedItem.billing_frequency_uom_id ?? 0) > 0) {
      setValue(
        "ddl_billing_frequency_uom_id",
        Number(selectedItem.billing_frequency_uom_id)
      );
    }
  }, [selectedItem, serviceNewLineList]);

  const applyDefaultDiscount = async () => {
    const price = Number(getValues("txt_price") ?? 0);
    const qty = Number(getValues("txt_quantity") ?? 1);
    const discountValue = Number(getValues("txt_discount_value") ?? 0);
    const discountType = getValues("ddl_discount_type");

    const lineAmt = price * (qty && qty > 0 ? qty : 1);

    if (discountValue <= 0) return;

    const existingDisc = tempItemDiscount?.discount_list ?? [];

    const hasRealDiscount =
      existingDisc.length > 0 &&
      existingDisc.some(d => Number(d.discount_amount ?? 0) > 0);

    if (hasRealDiscount) {
      return;
    }

    const defaultDisc = await getDefaultSPDiscount({
      lineAmt,
      def_discount_type: discountType ?? "AMOUNT",
      def_discount_value: discountValue,
      discount_code: "ITEM_DISC",
      existingDiscounts: tempItemDiscount?.discount_list ?? [],
    });

    setTempItemDiscount({
      discount_list: defaultDisc,
      total_discount_amount: defaultDisc?.[0]?.discount_amount ?? 0,
      total_discount_percent: defaultDisc?.[0]?.discount_percent ?? 0,
      payable_amount: 0,
    });

    setValue("txt_discount_value", defaultDisc?.[0]?.discount_amount ?? 0);
    setValue("ddl_discount_type", "AMOUNT");
  };

  const onHandleOpenItemDiscountPopup = React.useCallback(async () => {
    const vValue = getValues();
    const selectedUom = priceDetails?.uom_list?.find(
      (x: IUom) => x.uom_id === vValue.ddl_uom_id
    );

    const qty =
      vValue?.txt_quantity && String(vValue?.txt_quantity) !== ""
        ? Number(vValue?.txt_quantity ?? 1)
        : 1;

    const batchMRP = batchDetails?.mrp_price ?? 0.0;
    const mrp = batchMRP > 0 ? batchMRP : priceDetails?.price_amount;

    const basePrice = Number(batchDetails?.base_amount_price ?? 0);
    const baseAmount = basePrice > 0 ? basePrice : mrp;
    const lineAmount = (baseAmount ?? 0) * qty;

    const itemDetails: IItemDiscountProps = {
      department_name: billCategory?.department_name ?? "",
      item_name: selectedItem?.item_name ?? "",
      uom: selectedUom?.display_name ?? "",
      qty: qty,
      mrp: mrp ?? 0.0,
      def_discount_type: vValue?.ddl_discount_type ?? "",
      def_discount_value: vValue?.txt_discount_value ?? 0,
      max_discount_allowed:
        priceDetails?.price_list_max_discount_allowed ?? null,
      line_amount: lineAmount,
      taxDetails: taxDetails as IGetARTaxCalculationDetailsEP,
      base_amount: basePrice,
    };
    await applyDefaultDiscount();

    setSegmnetProperties((prev) => ({
      ...prev,
      isItemDiscountPopupVisible: true,
      itemDetails: itemDetails,
    }));
  }, [
    getValues,
    billCategory,
    priceDetails,
    selectedItem,
    batchDetails,
    priceDetails?.price_list_max_discount_allowed,
    taxDetails,
    tempItemDiscount
  ]);

  const onHandleSubmitItemDiscount = React.useCallback(
    (data: IItemDiscontResponse, map: Record<string, number>) => {


      setDiscountApprovedMap((prev) => ({
        ...prev,
        ...map,
      }));


      setTempItemDiscount(data);
      onHandleCloseDiscountPopup();
    },
    []
  );

  const onHandleCloseDiscountPopup = React.useCallback(() => {
    setSegmnetProperties((prev) => ({
      ...prev,
      isItemDiscountPopupVisible: false,
      itemDetails: undefined,
      isShowItemUpdatePopup: false,
      row: undefined,
    }));
  }, []);

  React.useEffect(() => {
    setTempItemDiscount(null);
  }, [selectedItem])

  React.useEffect(() => {
    if (!selectedItem) return;
    if (!mouDiscountType) return;

    const unitPrice = Number(priceDetails?.price_amount ?? 0);

    let discountAmount = Number(
      customerItemDetails?.default_discount_amount ?? 0
    );

    let discountPercent = Number(
      (customerItemDetails as any)?.default_discount_percent ?? 0
    );

    // 🔥 derive (same as SP logic)
    if (discountAmount > 0 && discountPercent === 0 && unitPrice > 0) {
      discountPercent = (discountAmount / unitPrice) * 100;
    } else if (
      discountPercent > 0 &&
      discountAmount === 0 &&
      unitPrice > 0
    ) {
      discountAmount = (unitPrice * discountPercent) / 100;
    }

    // ✅ 👉 FORM UPDATE (THIS YOU MISSED)
    setValue("ddl_discount_type", "AMOUNT");
    setValue("txt_discount_value", Number(discountAmount.toFixed(2)));


    setTempItemDiscount((prev) => {
      const existingList = prev?.discount_list ?? [];

      let isMouExists = false;

      const updatedList = existingList.map((d) => {
        if (d.code === mouDiscountType.code) {
          isMouExists = true;

          let discountAmount = Number(
            customerItemDetails?.default_discount_amount ?? 0
          );

          let discountPercent = Number(
            customerItemDetails?.default_discount_percent ?? 0
          );

          if (discountAmount > 0 && discountPercent === 0 && unitPrice > 0) {
            discountPercent = (discountAmount / unitPrice) * 100;
          } else if (
            discountPercent > 0 &&
            discountAmount === 0 &&
            unitPrice > 0
          ) {
            discountAmount = (unitPrice * discountPercent) / 100;
          }

          return {
            ...d,
            discount_amount: Number(discountAmount.toFixed(2)),
            discount_percent: Number(discountPercent.toFixed(2)),
          };
        }
        return d;
      });

      // 👉 add MOU if not exists
      if (!isMouExists) {
        let discountAmount = Number(
          customerItemDetails?.default_discount_amount ?? 0
        );

        let discountPercent = Number(
          customerItemDetails?.default_discount_percent ?? 0
        );

        if (discountAmount > 0 && discountPercent === 0 && unitPrice > 0) {
          discountPercent = (discountAmount / unitPrice) * 100;
        } else if (
          discountPercent > 0 &&
          discountAmount === 0 &&
          unitPrice > 0
        ) {
          discountAmount = (unitPrice * discountPercent) / 100;
        }

        updatedList.push({
          id: mouDiscountType.id,
          code: mouDiscountType.code,
          value: mouDiscountType.value,
          discount_amount: Number(discountAmount.toFixed(2)),
          discount_percent: Number(discountPercent.toFixed(2)),
        });
      }

      // 🔥 IMPORTANT: calculate total
      const totalDiscountAmount = updatedList.reduce(
        (acc, d) => acc + Number(d.discount_amount ?? 0),
        0
      );

      const totalDiscountPercent =
        unitPrice > 0
          ? (totalDiscountAmount / unitPrice) * 100
          : 0;

      return {
        ...(prev ?? {}),
        discount_list: updatedList,
        total_discount_amount: Number(totalDiscountAmount.toFixed(2)),
        total_discount_percent: Number(totalDiscountPercent.toFixed(2)),
        payable_amount: prev?.payable_amount ?? 0,
      };
    });

  }, [customerItemDetails, selectedItem, priceDetails, mouDiscountType]);


  const getTempBillNumber = React.useMemo(
    () => tempBillDetails?.temp_bill_number,
    [tempBillDetails?.temp_bill_number]
  );

  const getBillDate = React.useMemo(() => tempBillDetails?.bill_date, [
    tempBillDetails?.bill_date,
  ]);

  const isItemListEnabled = React.useMemo(() => {
    if (billType === "OPD" || (billType === "OPD" && selectedNavBillType === "OPD_RETURN")) {
      return Number(billingHeaderId ?? 0) > 0 || (advance_booking_id) > 0;
    }
    if (selectedNavBillType === "IPD") {
      return !!getBillDate?.trim();
    }

    return false

  }, [billingHeaderId, selectedNavBillType, getTempBillNumber, getBillDate, advance_booking_id, billType]);


  const totalItemCount = React.useMemo(() => {
    const tempBillCount = Number(tempBillDetails?.bill_count ?? 0);

    return tempBillCount > 0
      ? tempBillCount
      : Number(billingSummary?.total_bill_count ?? 0);
  }, [
    tempBillDetails?.bill_count,
    billingSummary?.total_bill_count,
  ]);

  const isInfiniteScrollMode = React.useMemo(() => {
    const isNewBill =
      (billType === "IPD" && tempBillDetails == null) ||
      (billType === "OPD" && Number(billingHeaderId ?? 0) < 1);

    if (isNewBill) {
      return false;
    }

    return (totalItemCount ?? 0) > BILLING_ITEM_INFINITE_SCROLL_THRESHOLD;
  }, [
    billType,
    tempBillDetails,
    billingHeaderId,
    totalItemCount,
  ]);


  const isServiceItemExist = React.useMemo(() => {
    if (isInfiniteScrollMode) {
      return billingSummary?.is_service_item_exist ?? false;
    }

    return (
      tempBillingItem?.some(
        (x: IItemResult) => x?.items?.service_item === "Y"
      ) ?? false
    );
  }, [
    isInfiniteScrollMode,
    billingSummary?.is_service_item_exist,
    tempBillingItem,
  ]);

  const hasStockableItem = React.useMemo(() => {
    if (isInfiniteScrollMode) {
      return billingSummary?.has_stockable_item ?? false;
    }

    return tempBillingItem?.some(
      x => x?.items?.stockable_item === "Y"
    ) ?? false;
  }, [isInfiniteScrollMode, billingSummary?.has_stockable_item, tempBillingItem]);


  React.useEffect(() => {
    onStockableItemChange?.(hasStockableItem);
  }, [hasStockableItem]);


  React.useEffect(() => {
    if (!hasStockableItem && billDetails?.has_stockable_item === true) {
      onStockableItemChange?.(true);
    }

  }, [billDetails?.has_stockable_item, hasStockableItem]);


  const {
    data: savedBillingLines,
    isLoading: isBillingItemLoading,
    isFetching: isBillingItemFetching,
    refetch: refreshBillLine,
  } = useQuery({
    queryKey: [
      "GetBillingItemListDetailsEP",
      "Billing Lines",
      billingHeaderId,
      getTempBillNumber,
      getBillDate,
      admission_number,
      billType,
      advance_booking_id
    ],
    refetchOnWindowFocus: false,
    enabled: (isInfiniteScrollMode !== true && isItemListEnabled),
    gcTime: 1000,
    queryFn: async () => {
      const jsonFilter = {
        bill_date: getBillDate,
        admision_number: admission_number ?? "",
        advance_booking_id: advance_booking_id ?? 0
      };

      const res = await GetBillingItemListDetailsEP(
        billingHeaderId,
        billType,
        getTempBillNumber,
        isAdvancedBooking ? "ADV_BOOKING" : "",
        true,
        5,
        1,
        JSON.stringify(jsonFilter)
      );
      return res?.data;
    },
  });

  React.useEffect(() => {
    setTempBillingItem(savedBillingLines ?? []);
  }, [savedBillingLines]);

  React.useEffect(() => {
    if (isBillingItemLoading || isBillingItemFetching) {
      setIsDataReady(false);
    } else {
      setIsDataReady(true);
      // const timer = setTimeout(() => {

      // }, 1);
      // return () => clearTimeout(timer);
    }
  }, [isBillingItemLoading, tempBillingItem, isBillingItemFetching]);

  const getOverallDisocuntData = React.useMemo(() => {

    const dt = tempBillingItem?.map((x) => ({
      ref_id: x?.ref_id,
      department: x?.bill_category?.department_name,
      item: x?.items?.item_name,
      rate: Number(x?.txt_price ?? 0),
      uom: x?.uom?.display_name,
      qty: Number(x?.txt_quantity ?? 1),
      billing_amount: Number(x?.line_amount ?? 0),
      item_discount_list: x?.item_dicount_list ?? [],
      total_tax_percentage: x?.total_tax_percentage ?? 0,
      department_id: x?.bill_category?.department_id,
      price_list_discount_allowed: x?.price_list_discount_allowed ?? true
    }))

    return dt
  }, [tempBillingItem])



  React.useEffect(() => {
    return () => {
      if (resetTimeoutRef.current) {
        clearTimeout(resetTimeoutRef.current);
      }

      if (frequencyTimeoutRef.current) {
        clearTimeout(frequencyTimeoutRef.current);
      }
    };
  }, []);

  const getPackageJson = (dt_service_date_time: Date, data: IGetPackageSubItemsByPackageIdEP[], parent_line_ref: string): IPackageLineJsonItem[] => {


    const payload: IPackageLineJsonItem[] = data?.map((x, index) => ({
      billing_head_id: billingHeaderId,
      package_line_number: x.sl_no ?? index + 1,
      billing_date: toSqlDateTime(billDetails?.dt_billing_date_time ?? new Date()),
      service_date: toSqlDateTime(dt_service_date_time ?? new Date()),
      item_id: x.item_id,
      Item_name: x.item_name,
      quantity_uom_id: x.uom_id,
      quantity: x.qty,
      price_list_id: billDetails?.ddl_price_list_id ?? 0,
      unit_price: x.apply_rate ?? x.unit_price ?? 0,
      line_discount: 0,
      line_amount: x.apply_total ?? 0,
      total_discount_amount: 0,
      total_line_amount: x.apply_total ?? 0,
      line_accounted_amount: x.apply_total ?? 0,
      service_department_id: x.department_id,
      doctor_id: x?.doctor_id ?? 0,
      package_id: x.package_id,
      is_package_item: true,
      line_number: index + 1,
      reserve_billing_line_id: x?.reserve_billing_line_id ?? 0,
      original_line_number: 0,
      ssn: ssn ?? "",
      patient_encounter_id: patientEncounterId,
      department_id: x.department_id,
      doctor_full_fee_flag: x.doctor_full_fee_flag ?? null,
      appointment_date: x.dt_appointemnt_date ?? "",
      doctor_visit_id: x.doctor_visit_id ?? 0,
      patient_visit_type: x.patient_visit_type ?? null,
      batch_number: x.batch_number ?? "",
      additional_info_field28: "",
      system_item_lot_number: x.system_batch_no ?? "",
      lot_expiration_date: x.expiry_date || x.exp_date1 || "",
      sgst_amt: x.sgst_amt ?? 0,
      cgst_amt: x.cgst_amt ?? 0,
      igst_amt: x.igst_amt ?? 0,
      ar_tax_code_id: x.ar_tax_code_id ?? null,
      ar_tax_code_detail_id: x.ar_tax_code_detail_id ?? null,
      integrated_tax: x.integrated_tax ?? null,
      taxable_amount: x.taxable_amount ?? null,
      total_tax_amount: x.total_tax_amount ?? null,
      service_employee_id: x?.employee_id ?? 0,
      appointment_id: x.appointment_id ?? 0,
      appointment_visit_type_id: x.appointment_visit_type_id ?? 0,
      parent_ref_id: parent_line_ref,
      created_session_id: ""
    }));

    return payload;
  };

  const addRequistionItemToList = React.useCallback(
    (data: IGetRequisitionLinesEP[]) => {
      const res = data?.map((x: IGetRequisitionLinesEP) => {
        const selectedSlotDetails:
          | IGetDoctorVisitTimeEP
          | undefined = x?.slot_details?.find(
            (y: IGetDoctorVisitTimeEP) => y.doctor_visit_id === x?.doctor_visit_id
          );

        const selectedUom: IUom = {
          uom_id: x?.requisition_uom_id,
          uom_code: x?.requisition_uom_name ?? "",
          display_name: x?.requisition_uom_name ?? "",
          uom_type: "primary",
          minimum_sale_quantity: 0,
          maximum_sale_quantity: 0
        };

        const qty = Number(x?.quantity ?? 1) || 0;
        const rate = Number(x?.unit_price ?? 0) || 0;
        const lineAmt = Number(x?.line_amount ?? 0) ?? 0;

        let discountAmt = 0;
        let discPer = 0;

        const payableAmt = x?.payable_amount ?? x?.line_amount ?? 0;


        const data: IItemResult = {
          ddl_bill_cate_group_id: x?.department_group?.department_group_id ?? 0,
          ddl_bill_caterory_id: x?.department?.department_id ?? 0,
          txt_notes: "",
          billing_line_id: 0,
          ref_id: uuidv4(),
          items: {
            item_id: x?.item_id ?? 0,
            item_name: x?.item_name,
          } as IBillingItemWithUom,
          bill_category_group: x?.department_group as IDepartmentGroup,
          bill_category: x?.department,
          atc_employee: x?.doctor as IEmployees1,
          txt_quantity: qty,
          uom: selectedUom as IUom,
          txt_price: rate.toFixed(2),
          line_amount: lineAmt.toFixed(2),
          discount_precentage: "0.00",
          discount_amount: "0.00",
          payable_amount: isNaN(payableAmt) ? "0.00" : payableAmt.toFixed(2),
          batch_number: "",
          expiry_date: "",
          added_date_time: new Date(),
          item_dicount_list: [],
          ddl_uom_id: selectedUom?.uom_id,
          package_id: null,
          internal_requisition_line_id: x?.requisition_line_id,
          doctor_full_fee_flag: null,
          patient_visit_type: selectedSlotDetails?.visit_type ?? null,
          doctor_visit_id: x?.doctor_visit_id ?? null,
          dt_appointemnt_date: x?.appointment_date as Date,
          sgst_per: x?.sgst_per,
          cgst_per: x?.cgst_per,
          igst_per: x?.igst_per,

          sgst_amt: x?.sgst_amt,
          cgst_amt: x?.cgst_amt,
          igst_amt: x?.igst_amt,

          total_tax_percentage: x?.total_tax_percentage,
          total_tax_amount: x?.total_tax_amount,
          taxable_amount: x?.taxable_amount,
          ar_tax_code_id: x?.ar_tax_code_id,
          ar_tax_code_detail_id: x?.ar_tax_code_detail_id,
          integrated_tax: x?.integrated_tax,
          system_batch_no: x?.system_batch_no

        };

        return data;
      });

      if (!res) {
        return;
      }
      if (sortByWatch === "RECENT_ADDED_ASC") {
        setTempBillingItem((prev) => prev && [...res, ...prev]);
      } else if (sortByWatch === "DEPARTMENT") {
        if (tempBillingItem) {
          const tempItemList = [...tempBillingItem, ...res];
          const vTempItemList = sortItemByDep(tempItemList);
          if (vTempItemList) {
            setTempBillingItem([...vTempItemList]);
          }
        }
      } else {
        setTempBillingItem((prev) => prev && [...prev, ...res]);
      }
    },
    []
  );


  React.useImperativeHandle(
    ref,
    () => ({
      initFocus: async () => {
        billItemRef.current?.setFocus();
      },
      getData: async () => {
        let res: IItemResponseRef = {
          isValid: false,
          data: [],
        };

        if (tempBillingItem && tempBillingItem.length > 0) {
          const transformed = tempBillingItem.map((x) => {
            const discList = (x?.item_dicount_list as IItemDiscountRow[])?.map(
              (y: IItemDiscountRow) => ({
                discount_type_id: y?.id ?? 0,
                discount_percent: y?.discount_percent ?? 0,
                discount_amount: y?.discount_amount ?? 0,
                billing_discount_id: y?.billing_discount_id,
                ddl_discount_approved_by: y?.ddl_discount_approved_by,
                ddl_given_by_user_id: y?.ddl_given_by_user_id,
                txt_notes: y?.txt_notes,
                isVerfied: true
              })
            );

            const isServiceItem = x?.items?.service_item === "Y";

            const obj: any = {
              ...x,
              items: x.items
                ? {
                  item_id: x.items.item_id,
                  item_name: x.items.item_name,
                  service_item: x.items.service_item,
                }
                : null,
              atc_employee: x.atc_employee
                ? { employee_id: x.atc_employee.employee_id }
                : null,
              item_dicount_list: discList as IItemDiscount[],
              service_in_new_line_name:
                isServiceItem === true ? x?.service_in_new_line_name : null,
              ddl_billing_frequency_uom_id:
                isServiceItem === true ? x?.ddl_billing_frequency_uom_id : null,
              dt_service_start_on:
                isServiceItem === true ? x?.dt_service_start_on : null,
              dt_service_end_on:
                isServiceItem === true ? x?.dt_service_end_on : null,
            };

            delete obj.bill_category_group;
            delete obj.bill_category;
            delete obj.item;
            delete obj.uom_name;
            delete obj.department;
            delete obj.added_date_time;
            delete obj.txt_discount_value;
            delete obj.ddl_sort_by;
            delete obj.uom;
            delete obj.package_data;

            return obj;
          });

          res = {
            isValid: true,
            data: transformed,
          };
        } else {
          toast.error("Please add atleast one item.");
          res = {
            isValid: false,
            data: [],
          };
        }

        return res;
      },
      reset: async (isAdditionalClear?: boolean) => {
        resetAll(isAdditionalClear);
        setSelecetdItem(null);
        setTempBillingItem([]);



        if (resetTimeoutRef.current) {
          clearTimeout(resetTimeoutRef.current);
        }

        if (frequencyTimeoutRef.current) {
          clearTimeout(frequencyTimeoutRef.current);
        }
        const defaultDepartmentGroupId =
          billCategoryGroupList?.data?.length === 1
            ? billCategoryGroupList.data[0]?.department_group_id
            : 0;

        const defaultDepartmentId =
          billCategoryList?.data?.length === 1
            ? billCategoryList.data[0]?.department_id
            : 0;


        resetTimeoutRef.current = setTimeout(() => {
          reset({
            ...defaultValue,
            ddl_bill_cate_group_id: defaultDepartmentGroupId,
            ddl_bill_caterory_id: defaultDepartmentId,
            txt_price: ("" as unknown) as number,
            txt_discount_value: ("" as unknown) as number,
            txt_quantity: ("" as unknown) as number,
          });
        }, 160);

        frequencyTimeoutRef.current = setTimeout(() => {
          setDefFrequency();
        }, 165);
      },
      addRequistionItemToList: (data: IGetRequisitionLinesEP[]) => {
        addRequistionItemToList(data);
      },
      getOverallDiscountData: () => {
        return getOverallDisocuntData;
      },
      refreshBillLine: async () => {
        await refreshBillLine();
      },
      additional_reset: async () => {
        setSelecetdItem(null);
        setValue("atc_employee", null);
        billItemRef.current?.clearData?.(true);
        setValue("txt_price", ("" as unknown) as number);
      },

      getPackageJson: (): IPackageLineJsonItem[] => {
        return (tempBillingItem ?? []).flatMap(item => {
          const packageData = item.package_data?.data ?? [];

          if (packageData.length === 0) {
            return [];
          }

          return getPackageJson(
            item.package_data?.dt_service_date_time ?? new Date(),
            packageData,
            item?.ref_id ?? ""
          );
        });
      },

    }),
    [
      tempBillingItem,
      resetAll,
      columns?.ddl_billing_frequency_uom_id,
      getOverallDisocuntData,
      addRequistionItemToList,
    ]
  );

  const onDelete = React.useCallback(
    async (row: IItemResult) => {
      if (billType === "IPD") {
        const res = await DeleteBillingItemEP(
          row?.billing_line_id,
          "",
          true,
          5,
          1
        );
        const action = res?.action;
        toast[action as "success"](res?.title);

        if (action === "success") {
          deleteItemFromList(row);
        }
      } else {
        deleteItemFromList(row);
      }

      if (billAmountRef.current) {
        billAmountRef.current?.clearSelectedAmount();
      }

    },
    [billType]
  );

  const deleteItemFromList = (row: IItemResult) => {
    setTempBillingItem((prev) =>
      prev ? prev.filter((x) => x.ref_id !== row.ref_id) : []
    );
    onSuccessfullyDelete();
  };

  const onEdit = React.useCallback(
    (row: IItemResult) => {

      let dTimeOut: NodeJS.Timeout | null = null;

      if (Number(billingHeaderId ?? 0) < 1) {
        setSelecetdItem(row?.items);
        const discList = row?.item_dicount_list as IItemDiscountRow[];

        const totalPercent = discList?.reduce(
          (sum, d) => sum + (Number(d.discount_percent) || 0),
          0
        );

        const totalDiscAmount = discList?.reduce(
          (sum, d) => sum + (Number(d.discount_amount) || 0),
          0
        );

        dTimeOut = setTimeout(() => {
          reset({
            ...row,
            ddl_uom_id: row.uom?.uom_id ?? 0,
            txt_quantity: row.txt_quantity,
            txt_price: Number(row.txt_price),
            txt_notes: row.txt_notes ?? "",
            txt_discount_value: Number(totalDiscAmount.toFixed(2)),
            ddl_discount_type: "AMOUNT",
            dt_appointemnt_date: fromSqlDateTime(
              row?.dt_appointemnt_date
            ),
            doctor_visit_id: String(row?.doctor_visit_id ?? "")

          });



          requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              setTempItemDiscount((prev) => ({
                ...prev!,
                discount_list: discList,
                total_discount_percent: totalPercent,
                total_discount_amount: totalDiscAmount,
                payable_amount: row?.payable_amount ?? 0,
              }));
            });
          });


        }, 151);
      } else {

        setSegmnetProperties((prev) => ({
          ...prev,
          isShowItemUpdatePopup: true,
          row: row,
        }));
      }

      return () => {
        if (dTimeOut) {
          clearTimeout(dTimeOut);
        }
      }

    },
    [
      billingHeaderId,
      setSelecetdItem,
      setTempItemDiscount,
      reset,
      setSegmnetProperties,
    ]
  );

  const onHandleMultipleItem = (isVisible: boolean) => {
    const deptGroup = billCategoryGroup?.department_group_code;

    if (deptGroup && deptGroup !== "") {
      setSegmnetProperties((prev) => ({
        ...prev,
        isShowMultiItemPopup: true,
      }));
    } else {
      toast.error("Please select department group.");
    }
  };

  const isNewIPDBill = React.useMemo(() => {
    if (selectedNavBillType !== "IPD") return false;

    const hasPersistedItem = tempBillingItem?.some(
      (x) => (x.billing_line_id ?? 0) > 0
    );
    return !hasPersistedItem && (tempBillingItem?.length ?? 0) > 0;
  }, [selectedNavBillType, tempBillingItem]);


  React.useEffect(() => {
    onIPDNewBillDetect?.(isNewIPDBill);
  }, [isNewIPDBill]);


  console.log('isNewIPDBillppp-', isNewIPDBill);


  const onDiscountApply = (
    updatedDiscounts: IItemDiscountRow[],
    isMultiple: boolean,
    totalDiscount: number,
    payable: number,
    rowIndex: number,
    totalDiscPercent: number
  ) => {
    setTempBillingItem((prevRows) => {
      const newRows = [...(prevRows ?? [])];
      newRows[rowIndex] = {
        ...newRows[rowIndex],
        item_dicount_list: updatedDiscounts ?? [],
        payable_amount: payable,
        is_multiple_discount: isMultiple,
        discount_amount: totalDiscount,
        discount_precentage: totalDiscPercent,
      };
      return newRows;
    });

    onHandlesetIsSavedItemEdited(true);

  };

  const validateMultipleItemQty = (
    rowData: IMultipleItemRow[]
  ) => {

    const invalidItem = rowData.find(
      x => Number(x?.quantity ?? 1) <= 0
    );

    if (invalidItem) {
      toast.error(
        `${invalidItem.item_name} : Quantity should be greater than 0.`
      );
      return false;
    }

    const qtyMap: Record<string, number> = {};

    for (const row of rowData) {

      const key = `${row.item_id}_${row.uom_id}`;

      qtyMap[key] =
        Number(qtyMap[key] ?? 0) +
        Number(row.quantity ?? 1);

      const selectedUom =
        row?.price_details?.uom_list?.find(
          (u: IUom) =>
            Number(u.uom_id) === Number(row.uom_id)
        );

      const minQty = Number(
        selectedUom?.minimum_sale_quantity ?? 0
      );

      const maxQty = Number(
        selectedUom?.maximum_sale_quantity ?? 2147483647
      );

      const existingQty =
        tempBillingItem
          ?.filter(
            (x: IItemResult) =>
              Number(x?.items?.item_id) ===
              Number(row.item_id) &&
              Number(x?.uom?.uom_id) ===
              Number(row.uom_id)
          )
          ?.reduce(
            (sum, x) =>
              sum + Number(x?.txt_quantity ?? 1),
            0
          ) ?? 0;

      const totalQty =
        existingQty + qtyMap[key];

      if (totalQty < minQty) {

        toast.error(
          `Minimum qty should be ${minQty} ${selectedUom?.display_name ?? ""
          }`
        );

        return false;
      }

      if (totalQty > maxQty) {

        toast.error(
          `Maximum qty should be ${maxQty} ${selectedUom?.display_name ?? ""
          }`
        );

        return false;
      }
    }

    return true;
  };

  const onHandleSaveMultipleItemClick = React.useCallback(
    async (rowData: IMultipleItemRow[]) => {

      const isValidQty = validateMultipleItemQty(rowData);

      if (!isValidQty) {
        return false;
      }

      const res = rowData?.map((x: IMultipleItemRow) => {
        const selectedSlotDetails:
          | IGetDoctorVisitTimeEP
          | undefined = x?.slot_details?.find(
            (y: IGetDoctorVisitTimeEP) => y.doctor_visit_id === x?.doctor_visit_id
          );

        const billCategoryGroup = billCategoryGroupList?.data?.find(
          (x: IDepartmentGroup) =>
            x.department_group_id === x?.department_group_id
        );

        const selectedUom = x?.price_details?.uom_list?.find(
          (x: IUom) => x.uom_id === x?.uom_id
        );

        const qty = Number(x?.quantity ?? 1) || 0;
        const rate = Number(x?.price_details?.price_amount ?? 0) || 0;
        const lineAmt = rate > 0 ? rate * qty : 0;

        let discountAmt = 0;
        let discPer = 0;

        const discountType = x?.discount_type;
        const discountValue = x?.discount_value;

        if (discountType === "PERCENT") {
          discPer = Number(discountValue ?? 0) || 0;
          discountAmt = (lineAmt * discPer) / 100;
        } else if (discountType === "AMOUNT") {
          discountAmt = Number(discountValue ?? 0) || 0;
          if (!tempItemDiscount?.discount_list && lineAmt > 0) {
            discPer = (discountAmt / lineAmt) * 100;
          }
        }

        const discountPer =
          (discountType === "PERCENT" ||
            (tempItemDiscount?.total_discount_percent ?? 0) > 0
            ? (tempItemDiscount?.total_discount_percent ?? 0) > 0
              ? tempItemDiscount?.total_discount_percent
              : discountValue
            : undefined) ??
          discPer ??
          0.0;

        const itemoObj = x?.item_list?.find((x) => x?.item_id === x?.item_id);
        const payableAmt = lineAmt - Number(discountAmt);

        const data: IItemResult = {
          ddl_bill_cate_group_id: x?.department_group_id ?? 0,
          ddl_bill_caterory_id: x?.department_id ?? 0,
          txt_notes: x?.notes ?? "",
          billing_line_id: 0,
          ref_id: uuidv4(),
          items: {
            item_id: x?.item_id ?? 0,
            item_name: x?.item_name ?? itemoObj?.item_name ?? "",
          } as IBillingItemWithUom,
          bill_category_group: billCategoryGroup,
          bill_category: {
            department_id: x?.department_id,
            department_name: x?.department_name,
          },
          atc_employee: x?.doctor as IEmployees1,
          txt_quantity: qty,
          uom: selectedUom as IUom,
          txt_price: rate.toFixed(2),
          line_amount: lineAmt.toFixed(2),
          discount_precentage: isNaN(Number(discountPer))
            ? "0.00"
            : Number(discountPer).toFixed(2),
          discount_amount: isNaN(Number(discountAmt))
            ? "0.00"
            : Number(discountAmt).toFixed(2),
          payable_amount: isNaN(payableAmt) ? "0.00" : payableAmt.toFixed(2),
          batch_number: "",
          expiry_date: "",
          added_date_time: new Date(),
          item_dicount_list: tempItemDiscount?.discount_list as IItemDiscountRow[],
          ddl_uom_id: selectedUom?.uom_id,
          package_id: null,
          internal_requisition_line_id: null,
          doctor_full_fee_flag: x?.price_details?.doctor_full_fee_flag ?? "Y",
          patient_visit_type: selectedSlotDetails?.visit_type ?? null,
          doctor_visit_id: x?.doctor_visit_id ?? null,
          dt_appointemnt_date: x?.appointment_date as Date,
        };

        return data;
      });

      if (!res) {
        return false;
      }
      if (sortByWatch === "RECENT_ADDED_ASC") {
        setTempBillingItem((prev) => prev && [...res, ...prev]);
      } else if (sortByWatch === "DEPARTMENT") {
        if (tempBillingItem) {
          const tempItemList = [...tempBillingItem, ...res];
          const vTempItemList = sortItemByDep(tempItemList);
          if (vTempItemList) {
            setTempBillingItem([...vTempItemList]);
          }
        }
      } else {
        setTempBillingItem((prev) => prev && [...prev, ...res]);
      }
      return true;
    },
    [billCategoryGroup]
  );

  const handleAfterLineUpdate = React.useCallback(
    (updatedRow: IItemResult) => {
      setTempBillingItem((prev) => {
        if (!prev) return [];
        const index = prev.findIndex((x) => x.ref_id === updatedRow.ref_id);
        if (index === -1) return prev;

        const updatedList = [...prev];
        updatedList[index] = updatedRow;
        return updatedList;
      });
      onHandlesetIsSavedItemEdited(true);
    },
    [setTempBillingItem]
  );



  const commonItemSearchProps = {
    label: columns?.lib_item_name?.column_display_name_1,
    departmentGroup: billCategoryGroup,
    department: billCategory,
    doctor_id: doctorWatch?.employee_id ?? 0,
    ref: billItemRef,
    itemWatch: itemWatch,
    billType: billType,
    isItemLoading: isItemLoading,
    onHandleSaveClick: onHandleSaveClick,
    selectedDoctor: doctorWatch,
    tab_multiple_entry: tab_multiple_entry,
    column: columns?.lib_item_name,
    defaultItem: selectedItem,
    onHandleMultipleItem: onHandleMultipleItem,
    showMultiItemEntry: billCategoryGroup?.department_group_code !== "Medicine",
    itemSelectedWithoutDept: itemSelectedWithoutDept,
    isBillingItemsLoading: isBillingItemsLoading,
    systemProfileValues: systemProfileValues,
    priceItemList: priceItemList,
    admissionDetails: admissionDetails,
    itemFilterSortProfileVal: itemFilterSortProfileVal as IItemFilterSortProfileVal,
    customerItemDetails: customerItemDetails,
    ipdFeeSetupList: ipdFeeSetupList
  };

  const doctorAutoCompleteProps = {
    name: "atc_employee",
    getOptionLabel: (option: IEmployees1) => `${option.employee_name}`,
    isOptionEqualToValue: (option: IEmployees1, value: IEmployees1) =>
      option.employee_name === value.employee_name &&
      option?.department_id === value?.department_id,
    renderOption: (propss: any, option: IEmployees1) => (
      <AutocompleteOption {...propss} key={option.employee_id}>
        {option.employee_name}
      </AutocompleteOption>
    ),
    defaultValue: null,
  };


  const onHandleClearQty = React.useCallback(() => {
    setValue("txt_quantity", ("" as unknown) as number);
  }, []);

  const isTabluralView = React.useMemo(() => {
    return isItemStockable === true && profileValues?.isTabluarBill === true;
  }, [profileValues?.isTabluarBill, isItemStockable]);

  const isShowBillDateMessage = isBillLocked && (tempBillingItem?.length ?? 0) < 1;

  const DoctorPanel = () => (
    <Stack direction={"row"} justifyContent={"space-between"} sx={{ marginBottom: '1px' }}>
      <FormLabelAT>
        {columns?.ddl_employee_id?.column_display_name_1}
      </FormLabelAT>

      {(isShowLastVisit === true && lastvisitDetailsIsLoading === false && billType === "OPD") && (
        <Tooltip
          arrow
          variant="outlined"
          title={
            Number(lastvisitDetails?.total_visit ?? 0) > 0 ? (
              <Box sx={{ p: 0.5, minWidth: 180 }}>
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    mb: 0.8,
                    pb: 0.8,
                    borderBottom: "1px solid",
                    borderColor: "divider",
                  }}
                >
                  <Typography
                    level="body-xs"
                    sx={{ color: "text.secondary", fontWeight: 600 }}
                  >
                    Total Visits
                  </Typography>
                  <Typography
                    level="body-xs"
                    sx={{
                      fontWeight: 700,
                      color: "primary.600",
                      fontSize: "13px",
                    }}
                  >
                    {lastvisitDetails?.total_visit ?? 0}
                  </Typography>
                </Box>

                {/* New Visit row */}
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    mb: 0.5,
                  }}
                >
                  <Box sx={{ display: "flex", alignItems: "center", gap: 0.6 }}>
                    <Box
                      sx={{
                        width: 7,
                        height: 7,
                        borderRadius: "50%",
                        bgcolor: "success.400",
                        flexShrink: 0,
                      }}
                    />
                    <Typography level="body-xs" sx={{ color: "text.secondary" }}>
                      New Visit (1st Cycle)
                    </Typography>
                  </Box>
                  <Typography level="body-xs" sx={{ fontWeight: 600 }}>
                    {lastvisitDetails?.new_visit ?? 0}
                  </Typography>
                </Box>

                {/* Re-Visit row */}
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <Box sx={{ display: "flex", alignItems: "center", gap: 0.6 }}>
                    <Box
                      sx={{
                        width: 7,
                        height: 7,
                        borderRadius: "50%",
                        bgcolor: "warning.400",
                        flexShrink: 0,
                      }}
                    />
                    <Typography level="body-xs" sx={{ color: "text.secondary" }}>
                      Re-Visit
                    </Typography>
                  </Box>
                  <Typography level="body-xs" sx={{ fontWeight: 600 }}>
                    {lastvisitDetails?.re_visit ?? 0}
                  </Typography>
                </Box>
              </Box>
            ) : undefined
          }
        >
          <Typography
            level="body-xs"
            color="primary"
            sx={{
              fontSize: "10px",
              fontWeight: "bold",
            }}
          >
            {Number(lastvisitDetails?.total_visit ?? 0) > 0
              ? `Last visit on ${lastvisitDetails?.last_visit_on}`
              : "New Visit."}
          </Typography>
        </Tooltip>
      )}
    </Stack>
  );


  const isOnlyItemDiscountType = React.useMemo(() => {
    const validDiscountList = (
      tempItemDiscount?.discount_list ?? []
    ).filter(
      (x) => Number(x?.discount_amount ?? 0) > 0
    );

    return (
      validDiscountList.length > 0 &&
      validDiscountList.every(
        (x) => x?.code === "ITEM_DISC"
      )
    );
  }, [tempItemDiscount?.discount_list]);


  const isDiacountExists = React.useMemo(() => {
    return (
      tempItemDiscount?.discount_list?.filter(
        (x) => Number(x?.discount_amount ?? 0) > 0
      )?.length ?? 0
    ) > 0;
  }, [tempItemDiscount?.discount_list]);

  const handlePackageOpen = React.useCallback((row: IItemResult) => {
    setPackageDetails({
      open: true,
      row,
    });
  }, []);

  const handlePackageClose = React.useCallback(() => {
    setPackageDetails({
      open: false,
      row: null,
    });
  }, []);

  const isPackageItems = React.useMemo(() => {
    return (
      (tempBillingItem?.length ?? 0) > 0 &&
      tempBillingItem!.every(
        (item) =>
          Number(item.billing_line_id ?? 0) > 0 &&
          item.is_included_in_package === true
      )
    );
  }, [tempBillingItem]);


  const getPackageName = React.useMemo(() => {
    return (isPackageItems && tempBillingItem && tempBillingItem[0] && tempBillingItem[0]?.package_name) ?? ""
  }, [isPackageItems, tempBillingItem])

  const {
    packageItems,
    normalItems,
    displayItems,
    itemCount,
    isMixed,
    tooltipMessage,
  } = React.useMemo(() => {
    const items = tempBillingItem ?? [];

    const packageItems = items.filter(
      item => item.is_included_in_package === true
    );

    const normalItems = items.filter(
      item => item.is_included_in_package !== true
    );

    const isMixed =
      packageItems.length > 0 && normalItems.length > 0;

    const packageTempBills = [
      ...new Set(
        packageItems
          .map(item => item.temp_bill_no)
          .filter(Boolean)
      ),
    ];

    const baseItems = isMixed ? normalItems : items;

    const filteredItems = baseItems.filter((item) => {
      if (advancedFilterDetails.values.chk_auto_billed_started === true) {
        return (
          item?.items?.service_item === "Y" &&
          Boolean(item?.auto_generate) === false &&
          item?.dt_service_start_on &&
          !item?.dt_service_end_on &&
          item?.frequency_uom_name !== "ONCE"
        );
      }
      if (advancedFilterDetails.values.chk_auto_billed === true) {
        return Boolean(item?.auto_generate) === true;
      }
      return true;
    });

    return {
      packageItems,
      normalItems,
      isMixed,
      displayItems: filteredItems,
      itemCount: filteredItems.length,
      tooltipMessage: isMixed
        ? `Items from [${packageTempBills.join(
          ", "
        )}] are not shown here because they are included in a package.`
        : "",
    };
  }, [tempBillingItem, advancedFilterDetails.values]);

  console.log('displayItems--', displayItems);


  const handlePackageClick = async () => {
    try {
      backdrop.show("Loading Package Details...");

      const packageParentlineld = tempBillingItem && tempBillingItem[0] && tempBillingItem[0]?.package_parent_line_id

      const res = await GetBillingItemListDetailsEP(
        billingHeaderId,
        billType,
        "",
        "BILLING_LINE_WISE",
        true,
        5,
        1,
        JSON.stringify({
          billing_line_id: packageParentlineld,
        })
      );

      const packageRow = res?.data?.find(
        (x: IItemResult) => x?.items?.item_type === "Package"
      );

      if (packageRow) {
        setPackageDetails({
          open: true,
          row: packageRow,
        });
      } else {
        toast.info("Package details not found.");
      }
    } catch (err) {
      toast.error("Unable to load package details.");
    } finally {
      backdrop.hide();
    }
  };

  const isShowReCalculateAutoBill = React.useMemo(() => {
    return (
      Number(billingHeaderId ?? 0) > 0 &&
      (isInfiniteScrollMode
        ? (billingSummary?.has_recalculate_auto_bill ?? false)
        : (
          tempBillingItem?.some(
            (x) =>
              Number(x?.billing_line_id ?? 0) > 0 &&
              x?.items?.service_item === "Y" &&
              Boolean(x?.auto_generate) === false
          ) ?? false
        )) &&
      profileMap?.["BMS_AUTO_BILLING"] === "Yes"
    );
  }, [
    billingHeaderId,
    isInfiniteScrollMode,
    billingSummary?.has_recalculate_auto_bill,
    tempBillingItem,
    profileMap,
  ]);

  React.useEffect(() => {
    onChaneIsInfiniteScrollMode(isInfiniteScrollMode)
  }, [isInfiniteScrollMode])


  const handleReCalculateAutoBill = React.useCallback(async () => {
    try {
      setIsReCalculatingAutoBill(true);

      debugger;

      const res = await RecalculateAutoBillingEP(
        billingHeaderId,
        billType,
        patientEncounterId,
        "RECALCULATE_AUTO_BILL",
        true,
        5,
        1
      );

      const action = res?.action;
      if (action) {
        toast[action as "success"](res?.title);
      }

      if (action === "success") {
        const executedOn = res?.data?.service_executed_on;

        if (executedOn) {
          setLastAutoBillUpdatedOn(
            format(parseISO(executedOn), GlobalDateTimeFormat())
          );
        }

        refreshBillLine();

        if (billType === "IPD") {
          onHandleRefreshByFlag && onHandleRefreshByFlag("TEMP_BILL_LIST");
        }

      }
    } catch (err) {
      toast.error("Unable to re-calculate auto bill.");
    } finally {
      setIsReCalculatingAutoBill(false);
    }
  }, [billingHeaderId, billType, patientEncounterId, refreshBillLine, onHandleRefreshByFlag]);

  const { isFrequencyDisabled, isServiceInNewLineDisabled } = React.useMemo(() => {
    const isServiceItem = selectedItem?.service_item === "Y";

    const isFrequencyValid =
      Number(selectedItem?.billing_frequency_uom_id ?? 0) > 0 &&
      (billFreqUomList?.some(
        x => x.uom_id === selectedItem?.billing_frequency_uom_id
      ) ?? false);

    const isServiceInNewLineValid =
      !!selectedItem?.service_in_new_line &&
      (serviceNewLineList?.some(
        (x: IQuickCode) => x.code === selectedItem?.service_in_new_line?.trim()
      ) ?? false);

    return {
      isFrequencyDisabled: isServiceItem && isFrequencyValid,
      isServiceInNewLineDisabled: isServiceItem && isServiceInNewLineValid,
    };
  }, [
    selectedItem?.service_item,
    selectedItem?.billing_frequency_uom_id,
    selectedItem?.service_in_new_line,
    billFreqUomList,
    serviceNewLineList,
  ]);

  const hasBillingItems = React.useMemo(() => {
    return (tempBillingItem?.length ?? 0) > 0;
  }, [tempBillingItem]);

  return (
    <React.Fragment>
      <Grid container spacing={1}>
        <Grid xs={12}>
          <FormProvider {...formMethods}>
            <LayoutSet1
              title={isPackageItems ? "Package Items" : "Billing Item"}
              subtitle={(getPackageName && getPackageName !== "") && (
                <Tooltip title="Package Name" arrow >
                  <FormLabelAT sx={{ marginLeft: '4px' }}>{getPackageName}11</FormLabelAT>
                </Tooltip>)}
              sx={
                isTabluralView === true ? customLayoutSet2Sx : customLayoutSet1Sx
              }
              titleContainerSx={
                isTabluralView === true ? titleContainer2Sx : titleContainerSx
              }
              toolbarSx={{ flexGrow: 1, padding: 0 }}
              toolbar={
                customerItemDetails?.discount_allowed === true ? (
                  <CustomerItemDiscountInfo
                    customerItemDetails={customerItemDetails}
                    tempItemDiscount={tempItemDiscount}
                    priceDetails={priceDetails}
                    quantity={qtyWatch}
                  />
                ) :
                  (<Stack direction={'row'} spacing={1} justifyContent={'flex-end'}>

                    {(hasBillingItems && !isInfiniteScrollMode && !isTabluralView) && (
                      <Box >
                        <InputRF
                          name="txt_filter"
                          label=""
                          placeholder="Search Item..."
                          title="Search item in billed list"
                          endDecorator={
                            isServiceItemExist && (
                              <Tooltip arrow title="Advanced Filter">
                                <IconButton
                                  sx={{ minHeight: "fit-content" }}
                                  color={
                                    (advancedFilterDetails.values.chk_auto_billed ||
                                      advancedFilterDetails.values.chk_auto_billed_started)
                                      ? "primary"
                                      : "neutral"
                                  }
                                  onClick={() =>
                                    setAdvancedFilterDetails((prev) => ({ ...prev, open: true }))
                                  }
                                >
                                  <FilterAltRoundedIcon sx={iconSize_15px} />
                                </IconButton>
                              </Tooltip>)
                          }
                        />
                      </Box>
                    )}

                    {isTabluralView === true && (
                      <Box width={"100%"} marginRight={2}>
                        <Grid
                          container
                          sx={{
                            ...containerSpacing2CSS,
                            display: "flex",
                            justifyContent: "flex-end",
                          }}
                        >
                          <Grid xs={12} md={3} lg={3.3}>
                            <TotalAvailableQty
                              label="Primary Avail. Qty"
                              qty={(qtyDetails?.primary_count ?? 0)?.toFixed(2)}
                              unitLabel={qtyDetails?.primary_label ?? ""}
                              sx={{ justifyContent: "flex-end" }}
                            ></TotalAvailableQty>
                          </Grid>

                          <Grid>
                            <Divider
                              orientation="vertical"
                              color=""
                              sx={{ height: "15px", margin: "0px 10px" }}
                            />
                          </Grid>

                          <Grid xs={12} md={3} lg={3.3}>
                            <TotalAvailableQty
                              label="Second. Avail. Qty"
                              qty={(qtyDetails?.secondary_count ?? 0)?.toFixed(2)}
                              unitLabel={qtyDetails?.secondary_label ?? ""}
                            ></TotalAvailableQty>
                          </Grid>
                        </Grid>
                      </Box>
                    )}
                    {(isTempItemClick === true && !isInfiniteScrollMode) && (
                      <Stack direction={'row'} spacing={1}>

                        {isPackageItems === true && (
                          <Tooltip title="View Package Details" arrow>
                            <IconButton
                              aria-label="Package Details"
                              variant="plain"
                              color="primary"
                              size="sm"
                              onClick={handlePackageClick}
                              sx={{
                                minHeight: '0px'
                              }}
                            >
                              <Inventory2OutlinedIcon sx={iconSize_15px} />
                            </IconButton>
                          </Tooltip>
                        )}

                        <Stack direction={'row'} spacing={1}
                          sx={{
                            '& .MuiFormLabel-root': {
                              color: "#007475",
                              fontSize: '13px'
                            }
                          }}>
                          <FormLabelAT>Selected Invoice Payable</FormLabelAT>
                          <FormLabelAT>:</FormLabelAT>
                          <FormLabelAT sx={{ fontWeight: "bold" }}>{(billingTotals?.total_payable_amount ?? 0).toFixed(2)}</FormLabelAT>
                        </Stack>
                      </Stack>

                    )}

                    {isShowReCalculateAutoBill && (
                      <Tooltip
                        variant="outlined"
                        arrow
                        title={
                          lastAutoBillUpdatedOn
                            ? `Last auto bill updated on: ${lastAutoBillUpdatedOn}`
                            : "Re-Calculate Auto Bill"
                        }
                      >
                        <Button
                          size="sm"
                          color="success"
                          loading={isReCalculatingAutoBill}
                          startDecorator={
                            <AutorenewIcon
                              sx={{
                                fontSize: '16px !important'
                              }}
                            />
                          }
                          onClick={handleReCalculateAutoBill}
                          sx={{
                            minHeight: 'unset',
                            height: "18px",
                            padding: '4px'
                          }}
                        >
                          Re-Calc Bill
                        </Button>
                      </Tooltip>
                    )}

                    {((billType === "OPD" && (billingHeaderId ?? 0) > 0) || (billType === "IPD" &&
                      (tempBillDetails?.bill_date && tempBillDetails?.bill_date !== ""))) && (

                        <Tooltip
                          title={tooltipMessage}
                          disableHoverListener={!isMixed}
                          variant="outlined"
                          sx={{
                            maxWidth: '300px'
                          }}
                        >
                          <Chip
                            size="sm"
                            variant="soft"
                            color={isMixed ? "danger" : "neutral"}
                          >
                            Item Count :{" "}
                            {isDataReady ? (
                              Number(totalItemCount ?? 0) > 0 ? totalItemCount : itemCount
                            ) : (
                              <CircularProgress
                                size="sm"
                                sx={{ "--CircularProgress-size": "8px" }}
                              />
                            )}
                          </Chip>
                        </Tooltip>

                      )}
                  </Stack>)
              }
            >

              <Grid container sx={containerSpacing3CSS}>
                {(!isBillLocked && (Number(billingHeaderId ?? 0) < 1 ||
                  (billType === "IPD" && tempBillDetails == null))) && (
                    <Grid container xs={12}>
                      {columns?.ddl_bill_cate_group_id?.column_visibility && (
                        <Grid xs={12} sm={4} md={2.5} lg={2.2} order={1}>
                          <SelectRF
                            name="ddl_bill_cate_group_id"
                            label={
                              columns?.ddl_bill_cate_group_id
                                ?.column_display_name_1
                            }
                            title={
                              columns?.ddl_bill_cate_group_id?.column_tool_tip ??
                              ""
                            }
                            rules={fieldValidations("DDL_BILL_CATE_GROUP_ID")}
                            isRequired={
                              columns?.ddl_bill_cate_group_id?.column_not_null
                            }
                          >
                            <Option value={0}>-Select-</Option>
                            {billCategoryGroupList?.data &&
                              billCategoryGroupList?.data?.map(
                                (data: IDepartmentGroup) => (
                                  <Option
                                    key={data.department_group_id}
                                    value={data.department_group_id}
                                  >
                                    {data.department_group_name}
                                  </Option>
                                )
                              )}
                          </SelectRF>
                        </Grid>
                      )}

                      {columns?.ddl_bill_caterory_id?.column_visibility && (
                        <Grid
                          xs={12}
                          sm={4}
                          md={2}
                          lg={isTabluralView ? 1.3 : 2}
                          order={2}
                        >
                          <SelectRF
                            name="ddl_bill_caterory_id"
                            label={
                              columns?.ddl_bill_caterory_id?.column_display_name_1
                            }
                            title={
                              columns?.ddl_bill_caterory_id?.column_tool_tip ?? ""
                            }
                            rules={fieldValidations("DDL_BILL_CATERORY_ID")}
                            isRequired={
                              columns?.ddl_bill_caterory_id?.column_not_null
                            }
                          >
                            <Option value={0}>-Select-</Option>
                            {billCategoryList?.data &&
                              billCategoryList?.data?.map((dep: IDepartment) => (
                                <Option
                                  key={dep.department_id}
                                  value={dep.department_id}
                                >
                                  {dep.department_name}
                                </Option>
                              ))}
                          </SelectRF>
                        </Grid>
                      )}

                      {billCategoryGroup?.department_group_code ===
                        "Consultation" ? (
                        <React.Fragment>
                          {columns?.ddl_employee_id?.column_visibility && (
                            <Grid xs={12} sm={4} md={3.5} lg={isTabluralView ? 3 : 3.9} order={3}>
                              <DoctorPanel ></DoctorPanel>
                              <AutoCompleteRF<IEmployees1>
                                {...doctorAutoCompleteProps}
                                eleAutoCompleteRef={empRef}
                                rules={{
                                  ...vsCheckAutoComplete("Doctor", true),
                                  validate: (value: IEmployees1 | null) => {
                                    if ((selectedItem?.doctor_required === "Y" || billCategoryGroup?.department_group_code === "Consultation") && !value) {
                                      return "Doctor can't be left blank";
                                    }
                                    return true;
                                  },
                                }}
                                isRequired={
                                  columns?.ddl_employee_id?.column_not_null ||
                                  selectedItem?.doctor_required === "Y" ||
                                  billCategoryGroup?.department_group_code === "Consultation"
                                }
                                optionList={employeeList?.data ?? []}
                                slotProps={{
                                  popper: {
                                    style: { zIndex: 3000 },
                                  },
                                }}
                              />

                            </Grid>
                          )}

                          {columns?.lib_item_name?.column_visibility && (
                            <Grid
                              xs={12}
                              sm={4}
                              lg={isTabluralView ? 3 : 3.9}
                              order={4}
                            >
                              <Bms_billing_item_search_sgm
                                {...commonItemSearchProps}

                              />
                            </Grid>
                          )}
                        </React.Fragment>
                      ) : (
                        <React.Fragment>
                          {columns?.lib_item_name?.column_visibility && (
                            <Grid
                              xs={12}
                              sm={4}
                              lg={isTabluralView ? 3 : 3.9}
                              order={4}
                            >
                              <Bms_billing_item_search_sgm
                                {...commonItemSearchProps} />
                            </Grid>
                          )}
                          {columns?.ddl_employee_id?.column_visibility && (
                            <Grid xs={12} sm={4} md={3.5} lg={isTabluralView ? 2.8 : 3.9} order={4}>
                              <DoctorPanel ></DoctorPanel>
                              <AutoCompleteRF<IEmployees1>
                                {...doctorAutoCompleteProps}
                                eleAutoCompleteRef={empRef}
                                rules={{
                                  ...vsCheckAutoComplete("Doctor", true),
                                  validate: (value: IEmployees1 | null) => {
                                    if ((selectedItem?.doctor_required === "Y" || billCategoryGroup?.department_group_code === "Consultation") && !value) {
                                      return "Doctor can't be left blank";
                                    }
                                    return true;
                                  },
                                }}
                                isRequired={
                                  columns?.ddl_employee_id?.column_not_null ||
                                  selectedItem?.doctor_required === "Y" ||
                                  billCategoryGroup?.department_group_code === "Consultation"
                                }
                                optionList={employeeList?.data ?? []}
                              />

                            </Grid>
                          )}
                        </React.Fragment>
                      )}

                      {columns?.ddl_batch?.column_visibility &&
                        isItemStockable &&
                        isTabluralView !== true && (
                          <Grid xs={12} sm={4} md={2} order={5}>
                            <SelectRF
                              name="ddl_batch"
                              label={columns?.ddl_batch?.column_display_name_1}
                              title={columns?.ddl_batch?.column_tool_tip ?? ""}
                              rules={fieldValidations("DDL_BATCH")}
                              isRequired={columns?.ddl_batch?.column_not_null}
                            >
                              {batchList?.map((data: IGetItemBatchEP) => (
                                <Option
                                  key={data.system_item_lot_number}
                                  value={data.system_item_lot_number}
                                >
                                  {data.batch_number}
                                </Option>
                              ))}
                            </SelectRF>
                          </Grid>
                        )}

                      {columns?.ddl_uom?.column_visibility && (
                        <Grid
                          xs={12}
                          sm={4}
                          lg={
                            isServiceDateVisible
                              ? 1
                              : isItemStockable
                                ? 1.65
                                : 1.2
                          }
                          md={isServiceDateVisible ? 2 : 2.2}
                          order={5}
                        >
                          <SelectRF
                            name="ddl_uom_id"
                            label={columns?.ddl_uom?.column_display_name_1}
                            title={columns?.ddl_uom?.column_tool_tip ?? ""}
                            rules={fieldValidations("DDL_UOM")}
                            isRequired={columns?.ddl_uom?.column_not_null}
                          >
                            {priceDetails?.uom_list?.map((data: IUom) => (
                              <Option key={data.uom_id} value={data.uom_id}>
                                {data.display_name}
                              </Option>
                            ))}
                          </SelectRF>
                        </Grid>
                      )}

                      {columns?.txt_quantity?.column_visibility && (
                        <Grid
                          xs={12}
                          sm={4}
                          md={1}
                          lg={isTabluralView ? 1 : 0.8}
                          order={5}
                        >
                          <InputRF
                            name="txt_quantity"
                            label={columns?.txt_quantity?.column_display_name_1}
                            title={columns?.txt_quantity?.column_tool_tip ?? ""}
                            rules={fieldValidations("TXT_QUANTITY")}
                            isRequired={columns?.txt_quantity?.column_not_null}
                          ></InputRF>
                        </Grid>
                      )}

                      {columns?.txt_price?.column_visibility &&
                        isTabluralView !== true && (
                          <Grid xs={12} sm={4} md={2} lg={1.1} order={6}>
                            <InputRF
                              name="txt_price"
                              label={columns?.txt_price?.column_display_name_1}
                              title={columns?.txt_price?.column_tool_tip ?? ""}
                              rules={fieldValidations("TXT_PRICE")}
                              isRequired={columns?.txt_price?.column_not_null}
                              thousand_separator
                              disabled={
                                !(priceDetails?.overwrite_allowed === "Y")
                              }
                            ></InputRF>
                          </Grid>
                        )}

                      {columns?.ddl_batch?.column_visibility &&
                        isItemStockable &&
                        isTabluralView !== true && (
                          <React.Fragment>
                            {isBatchDetailsLoading === true ? (
                              <React.Fragment>
                                {columns?.lbl_mrp?.column_visibility && (
                                  <Grid
                                    xs={12}
                                    sm={4}
                                    md={1}
                                    lg={1.5}
                                    order={7}
                                    sx={{
                                      display: "flex",
                                      justifyContent: "center",
                                      alignItems: "end",
                                    }}
                                  >
                                    <Skeleton
                                      variant="rectangular"
                                      width={70}
                                      height={26}
                                      sx={{
                                        borderRadius: "8px",
                                        bgcolor: "neutral.softBg",
                                        opacity: 0.8,
                                      }}
                                    />
                                  </Grid>
                                )}

                                {columns?.lbl_exp_date?.column_visibility && (
                                  <Grid
                                    xs={12}
                                    sm={4}
                                    md={1.2}
                                    lg={1.65}
                                    order={7}
                                    sx={{
                                      display: "flex",
                                      justifyContent: "center",
                                      alignItems: "end",
                                    }}
                                  >
                                    <Skeleton
                                      variant="rectangular"
                                      width={80}
                                      height={26}
                                      sx={{
                                        borderRadius: "8px",
                                        bgcolor: "neutral.softBg",
                                        opacity: 0.8,
                                      }}
                                    />
                                  </Grid>
                                )}

                                {columns?.lbl_total_qty?.column_visibility && (
                                  <Grid
                                    xs={12}
                                    sm={4}
                                    md={2}
                                    lg={1.65}
                                    order={7}
                                    sx={{
                                      display: "flex",
                                      justifyContent: "center",
                                      alignItems: "end",
                                    }}
                                  >
                                    <Skeleton
                                      variant="rectangular"
                                      width={80}
                                      height={26}
                                      sx={{
                                        borderRadius: "8px",
                                        bgcolor: "neutral.softBg",
                                        opacity: 0.8,
                                      }}
                                    />
                                  </Grid>
                                )}

                                <Grid
                                  xs={12}
                                  sm={4}
                                  md={1.2}
                                  lg={1.65}
                                  order={10}
                                  sx={{
                                    display: "flex",
                                    justifyContent: "center",
                                    alignItems: "end",
                                  }}
                                >
                                  <Skeleton
                                    variant="rectangular"
                                    width={80}
                                    height={26}
                                    sx={{
                                      borderRadius: "8px",
                                      bgcolor: "neutral.softBg",
                                      opacity: 0.8,
                                    }}
                                  />
                                </Grid>
                              </React.Fragment>
                            ) : (
                              <React.Fragment>
                                {columns?.lbl_mrp?.column_visibility && (
                                  <Grid
                                    xs={12}
                                    sm={4}
                                    md={1}
                                    lg={1.5}
                                    order={7}
                                    sx={{
                                      display: "flex",
                                      justifyContent: "center",
                                    }}
                                  >
                                    <CustomTypography
                                      label={
                                        columns?.lbl_mrp?.column_display_name_1 ??
                                        ""
                                      }
                                      sxLabel={{ minWidth: "28px" }}
                                      value={batchDetails?.mrp_price ?? 0}
                                    />
                                  </Grid>
                                )}

                                {columns?.lbl_exp_date?.column_visibility && (
                                  <Grid
                                    xs={12}
                                    sm={4}
                                    md={1.2}
                                    lg={1.65}
                                    order={7}
                                    sx={{
                                      display: "flex",
                                      justifyContent: "center",
                                    }}
                                  >
                                    <CustomTypography
                                      label={
                                        columns?.lbl_exp_date
                                          ?.column_display_name_1 ?? ""
                                      }
                                      isNumber={false}
                                      sxLabel={{ minWidth: "56px" }}
                                      value={batchDetails?.exp_date1 ?? ""}
                                    />
                                  </Grid>
                                )}

                                {columns?.lbl_total_qty?.column_visibility && (
                                  <Grid
                                    xs={12}
                                    sm={4}
                                    md={2}
                                    lg={1.65}
                                    order={7}
                                    sx={{
                                      display: "flex",
                                      justifyContent: "center",
                                    }}
                                  >
                                    <CustomTypography
                                      label={
                                        columns?.lbl_total_qty
                                          ?.column_display_name_1 ?? ""
                                      }
                                      sxLabel={{ minWidth: "56px" }}
                                      value={
                                        batchDetails?.total_uom_avalable_quantity ??
                                        0
                                      }
                                    />
                                  </Grid>
                                )}

                                <Grid
                                  xs={12}
                                  sm={4}
                                  md={1.2}
                                  lg={1.65}
                                  order={10}
                                  sx={{
                                    display: "flex",
                                    justifyContent: "center",
                                  }}
                                >
                                  <CustomTypography
                                    label={
                                      columns?.lbl_batch_qty
                                        ?.column_display_name_1 ?? ""
                                    }
                                    sxLabel={{ minWidth: "59px" }}
                                    value={
                                      <>
                                        {batchDetails?.uom_avail_qty ?? 0}{" "}
                                        {batchDetails?.current_uom_name && (
                                          <Typography
                                            component="span"
                                            level="body-sm"
                                            sx={{ color: "gray", ml: 0.3 }}
                                          >
                                            ({batchDetails?.current_uom_name})
                                          </Typography>
                                        )}
                                      </>
                                    }
                                    isNumber={false}
                                  />
                                </Grid>
                              </React.Fragment>
                            )}
                          </React.Fragment>
                        )}

                      {columns?.txt_discount_value?.column_visibility &&
                        isTabluralView !== true && (
                          <Grid
                            xs={12}
                            sm={4}
                            md={isItemStockable ? 4.1 : isAppointment ? 3.5 : 3.8}
                            lg={isItemStockable ? 2.6 : isAppointment ? 2.5 : 2.3}
                            order={11}
                            sx={{
                              ...CSSInputStartDecorator,
                              "& .MuiInput-input": {
                                paddingRight: "6px",
                              },
                              "& .MuiSelect-root": decoraterSx,
                            }}
                          >
                            <InputRF
                              name="txt_discount_value"
                              label={
                                columns?.txt_discount_value?.column_display_name_1
                              }
                              title={
                                columns?.txt_discount_value?.column_tool_tip ?? ""
                              }
                              rules={fieldValidations("TXT_DISCOUNT_VALUE")}
                              isRequired={
                                columns?.txt_discount_value?.column_not_null
                              }
                              thousand_separator
                              disabled={
                                !(Number(priceDetails?.price_amount ?? 0) > 0) ||
                                !((selectedItem?.item_id ?? 0) > 0)
                              }
                              readOnly={
                                billType === "IPD" || (isOnlyItemDiscountType !== true && isDiacountExists) ||
                                priceDetails?.price_list_discount_allowed !== true
                              }
                              startDecorator={billType !== "IPD" &&
                                <SelectRF
                                  name="ddl_discount_type"
                                  rules={fieldValidations("DDL_DISCOUNT_TYPE")}
                                  isRequired={
                                    columns?.ddl_discount_type?.column_not_null
                                  }
                                  sx={{ ...inputStartDecorator1CSS }}
                                  disabled={
                                    Number(
                                      tempItemDiscount?.total_discount_amount ?? 0
                                    ) > 0
                                  }
                                >
                                  {discountType?.map((data: IQuickCode) => (
                                    <Option key={data.value} value={data.value}>
                                      {data.description}
                                    </Option>
                                  ))}
                                </SelectRF>
                              }
                              endDecorator={
                                billType === "IPD" ? (

                                  (tempItemDiscount?.discount_list?.filter((x) => (x?.discount_amount ?? 0) > 0)?.length ?? 0) > 0 &&
                                  <Tooltip
                                    arrow
                                    variant="outlined"
                                    title={
                                      <Box>
                                        {tempItemDiscount?.discount_list
                                          ?.filter((x) => Number(x?.discount_amount ?? 0) > 0)
                                          ?.map((x, index) => (
                                            <Typography key={index} level="body-sm">
                                              {x?.value ?? x?.code}:{" "}
                                              {Number(x?.discount_amount ?? 0).toFixed(2)}
                                            </Typography>
                                          ))}
                                      </Box>
                                    }
                                  >
                                    <InfoOutlinedIcon
                                      sx={{
                                        fontSize: 18,
                                        color: "primary.500",
                                        cursor: "pointer",
                                      }}
                                    />
                                  </Tooltip>
                                ) : <Stack direction={"row"}>
                                  <Divider orientation="vertical"></Divider>
                                  <IconButton
                                    size="sm"
                                    variant="plain"
                                    color="primary"
                                    sx={{
                                      ...inputEndDecorator2CSS,
                                      ...decoraterSx,
                                    }}
                                    onClick={() => {
                                      if (
                                        priceDetails?.price_list_discount_allowed !==
                                        false
                                      ) {
                                        onHandleOpenItemDiscountPopup();
                                      } else {
                                        toast.error(
                                          `Discount not allowed for this item[${selectedItem?.item_name}].`
                                        );
                                      }
                                    }}
                                  >
                                    <ArrowDropDownIcon fontSize="small" />
                                  </IconButton>
                                </Stack>
                              }
                            />
                          </Grid>
                        )}

                      {columns?.txt_tax_value?.column_visibility &&
                        isTabluralView !== true && (
                          <Grid
                            xs={12}
                            sm={4}
                            md={
                              isAppointment ? 3.1 : isServiceDateVisible ? 2.8 : 3
                            }
                            lg={
                              isAppointment ? 2.1 : isServiceDateVisible ? 1.8 : 2
                            }
                            order={12}
                            sx={{
                              ...CSSInputStartDecorator,
                              "& .MuiSelect-root": decoraterSx,
                            }}
                          >
                            <InputRF
                              name="txt_tax_value"
                              label={
                                columns?.txt_tax_value?.column_display_name_1
                              }
                              title={
                                columns?.txt_tax_value?.column_tool_tip ?? ""
                              }
                              rules={fieldValidations("TXT_TAX_VALUE")}
                              isRequired={columns?.txt_tax_value?.column_not_null}
                              thousand_separator
                              startDecorator={
                                <SelectRF
                                  name="ddl_tax_type"
                                  rules={fieldValidations("DDL_TAX_TYPE")}
                                  isRequired={
                                    columns?.ddl_tax_type?.column_not_null
                                  }
                                >
                                  {taxType?.map((data: IQuickCode) => (
                                    <Option key={data.value} value={data.value}>
                                      {data.description}
                                    </Option>
                                  ))}
                                </SelectRF>
                              }
                            />
                          </Grid>
                        )}

                      {isAppointment && (
                        <React.Fragment>
                          {columns?.txt_appointemnt_date?.column_visibility && (
                            <Grid
                              xs={12}
                              sm={4}
                              md={1.7}
                              order={13}
                              sx={{ ...CSSInputStartDecorator }}
                            >
                              <Tooltip arrow title="Appointment Date">
                                <DatePickerRF
                                  name="dt_appointemnt_date"
                                  label={
                                    columns?.txt_appointemnt_date
                                      ?.column_display_name_1
                                  }
                                  title={
                                    columns?.txt_appointemnt_date
                                      ?.column_tool_tip ?? ""
                                  }
                                  rules={fieldValidations("TXT_APPOINTEMNT_DATE")}
                                  isRequired={
                                    columns?.txt_appointemnt_date?.column_not_null
                                  }
                                  minDate={billDetails?.dt_billing_date_time}
                                />
                              </Tooltip>
                            </Grid>
                          )}

                          {columns?.txt_appointemnt_type?.column_visibility && (
                            <Grid
                              xs={12}
                              sm={4}
                              md={2.6}
                              order={14}
                              sx={{ ...CSSInputStartDecorator }}
                            >
                              {/* <SelectRF
                                name="doctor_visit_id"
                                label={
                                  columns?.txt_appointemnt_type
                                    ?.column_display_name_1
                                }
                                title={
                                  columns?.txt_appointemnt_type
                                    ?.column_tool_tip ?? ""
                                }
                                rules={fieldValidations("TXT_APPOINTEMNT_TYPE")}
                                isRequired={
                                  columns?.txt_appointemnt_type?.column_not_null
                                }
                              helperText={
                                consultationSlotValidation?.isInvalid
                                  ? consultationSlotValidation?.title
                                  : undefined
                              }
                              >
                                {slotTimeList?.map(
                                  (item: IGetDoctorVisitTimeEP) => (
                                    <Option
                                      key={item.doctor_visit_id}
                                      value={item.doctor_visit_id}
                                    >
                                      {`${item.type ? `${item.type} - ` : ""}${item.description || ""}${item.visit_start_time !== "00:00:00" &&
                                        item.visit_end_time !== "00:00:00"
                                        ? ` (${formatTime(item.visit_start_time)}-${formatTime(
                                          item.visit_end_time
                                        )})`
                                        : ""
                                        }`}
                                    </Option>
                                  )
                                )}
                              </SelectRF> */}

                              <SelectRF
                                name="doctor_visit_id"
                                label={
                                  columns?.txt_appointemnt_type
                                    ?.column_display_name_1
                                }
                                title={
                                  columns?.txt_appointemnt_type
                                    ?.column_tool_tip ?? ""
                                }
                                rules={fieldValidations("TXT_APPOINTEMNT_TYPE")}
                                isRequired={
                                  columns?.txt_appointemnt_type?.column_not_null
                                }
                                helperText={
                                  consultationSlotValidation?.isInvalid
                                    ? consultationSlotValidation?.title
                                    : undefined
                                }
                              >
                                {Object.entries(
                                  (slotTimeList ?? []).reduce(
                                    (
                                      acc: Record<string, IGetDoctorVisitTimeEP[]>,
                                      curr: IGetDoctorVisitTimeEP
                                    ) => {
                                      const key = curr.visit_type || "Others";

                                      if (!acc[key]) {
                                        acc[key] = [];
                                      }

                                      acc[key].push(curr);

                                      return acc;
                                    },
                                    {}
                                  )
                                ).map(([visitType, items]) => (
                                  <Box key={visitType}>

                                    <Box
                                      sx={{
                                        backgroundColor: "var(--Main-Header-Background)",
                                        padding: '2px 4px',
                                      }}
                                    >
                                      <FormLabelAT
                                        sx={{
                                          fontWeight: 700,
                                          textAlign: "left",
                                          color: 'white',
                                          mt: '1px'
                                        }}
                                      >
                                        {visitType}
                                      </FormLabelAT>

                                    </Box>


                                    {(items as IGetDoctorVisitTimeEP[]).map((item: IGetDoctorVisitTimeEP) => {
                                      const booked =
                                        Number(item?.count_booking ?? 0);

                                      const limit =
                                        Number(item?.booking_limit ?? 0);

                                      const availability =
                                        Number(item?.availability_percentage ?? 0);

                                      const isFull =
                                        availability <= 0;

                                      const extraBooked =
                                        booked > limit
                                          ? booked - limit
                                          : 0;

                                      const extraBookingLimit =
                                        Number(item?.extra_booking_limit ?? 0);

                                      const showExtraBooking =
                                        item?.extra_allowed === true &&
                                        availability < 1;

                                      const chipConfig =
                                        availability >= 50
                                          ? {
                                            label: "AVL",
                                            color: "success" as const,
                                            tooltip:
                                              "Slots are available",
                                          }
                                          : availability >= 1
                                            ? {
                                              label: "AVL",
                                              color: "warning" as const,
                                              tooltip:
                                                "Limited slots available",
                                            }
                                            : {
                                              label: "FULL",
                                              color: "danger" as const,
                                              tooltip:
                                                "All slots are booked",
                                            };

                                      return (
                                        <Option
                                          value={`${item?.doctor_visit_id ?? 0}|${item?.appointment_visit_type_id ?? 0}`}
                                          key={`${item.doctor_visit_id}-${item.appointment_visit_type_id}`}
                                          label={
                                            (<React.Fragment>

                                              {(item?.booking_number_prefix && item?.booking_number_prefix !== "") && (
                                                <React.Fragment>
                                                  <Chip
                                                    size="sm"
                                                    variant="solid"
                                                    color={"primary"}
                                                    slotProps={{
                                                      label: {
                                                        sx: {
                                                          lineHeight: "10px"
                                                        }
                                                      }
                                                    }}
                                                    sx={{
                                                      '--Chip-paddingInline': '0px',
                                                      padding: '2px 4px',
                                                      minHeight: '10px',
                                                      borderRadius: 'xs',
                                                      mr: .5,

                                                    }}
                                                  >
                                                    {item?.booking_number_prefix}
                                                  </Chip>{' '}</React.Fragment>
                                              )}

                                              {`${item.description ?? ""} (${formatTime(
                                                item.visit_start_time
                                              )}-${formatTime(
                                                item.visit_end_time
                                              )})`}
                                            </React.Fragment>)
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
                                                  fontSize: '11.5px'
                                                }}
                                              >
                                                {`${item.description ?? ""} (${formatTime(
                                                  item.visit_start_time
                                                )}-${formatTime(
                                                  item.visit_end_time
                                                )})`}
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
                                            {((item?.appointment_id ?? 0) > 0 || (item?.doctor_visit_id ?? 0) > 0) && (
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
                                                    display: 'flex',

                                                  }}
                                                >
                                                  {chipConfig.label}
                                                </Chip>
                                              </Tooltip>
                                            )}


                                          </Stack>
                                        </Option>
                                      );
                                    })}
                                  </Box>
                                ))}
                              </SelectRF>

                            </Grid>
                          )}
                        </React.Fragment>
                      )}

                      {selectedItem?.service_item === "Y" && (
                        <React.Fragment>
                          {isServiceDateVisible && (
                            <React.Fragment>
                              {columns?.dt_service_start_on
                                ?.column_visibility && (
                                  <Grid
                                    xs={6}
                                    sm={4}
                                    md={2.5}
                                    order={15}
                                    sx={{
                                      "& .MuiInput-input": {
                                        fontSize: "11px",
                                        width: "100%",
                                      },
                                    }}
                                  >
                                    <DateTimePickerRF
                                      name="dt_service_start_on"
                                      label={
                                        columns?.dt_service_start_on
                                          ?.column_display_name_1
                                      }
                                      title={
                                        columns?.dt_service_start_on
                                          ?.column_tool_tip ?? ""
                                      }
                                      rules={fieldValidations(
                                        "DT_SERVICE_START_DATE"
                                      )}
                                      isRequired={
                                        columns?.dt_service_start_on
                                          ?.column_not_null
                                      }
                                      formControlSx={{
                                        "& .MuiInput-root": {
                                          width: "100%",
                                        },
                                      }}
                                      minDate={billDetails?.dt_billing_date_time ?? new Date()}
                                      format={GlobalDateTimeFormat()}
                                      ampm={false}
                                    ></DateTimePickerRF>
                                  </Grid>
                                )}
                              {/* {columns?.dt_service_end_on?.column_visibility && (
                              <Grid
                                xs={6}
                                sm={4}
                                md={2.5}
                                order={15}
                                sx={{
                                  "& .MuiInput-input": {
                                    fontSize: "11px",
                                  },
                                }}
                              >
                                <DateTimePickerRF
                                  name="dt_service_end_on"
                                  label={
                                    columns?.dt_service_end_on
                                      ?.column_display_name_1
                                  }
                                  title={
                                    columns?.dt_service_end_on
                                      ?.column_tool_tip ?? ""
                                  }
                                  rules={fieldValidations(
                                    "DT_SERVICE_END_DATE"
                                  )}
                                  isRequired={
                                    columns?.dt_service_end_on?.column_not_null
                                  }
                                  formControlSx={{
                                    "& .MuiInput-root": {
                                      width: "100%",
                                    },
                                  }}
                                      format={GlobalDateTimeFormat()}
                                                            ampm={false}
                                ></DateTimePickerRF>
                              </Grid>
                            )} */}
                            </React.Fragment>
                          )}

                          {columns?.ddl_billing_frequency_uom_id
                            ?.column_visibility && (
                              <Grid
                                xs={6}
                                sm={4}
                                md={2.5}
                                lg={isServiceDateVisible ? 2.5 : 2.27}
                                order={15}
                              >
                                <SelectRF
                                  name="ddl_billing_frequency_uom_id"
                                  rules={fieldValidations("BILLING_FREQ_UOM_ID")}
                                  isRequired={
                                    columns?.ddl_billing_frequency_uom_id
                                      ?.column_not_null
                                  }
                                  label={
                                    columns?.ddl_billing_frequency_uom_id
                                      ?.column_display_name_1
                                  }
                                  disabled={isFrequencyDisabled}
                                >
                                  {billFreqUomList?.map((data: IUomEP) => (
                                    <Option key={data.uom_id} value={data.uom_id}>
                                      {data.uom_display_name}
                                    </Option>
                                  ))}
                                </SelectRF>
                              </Grid>
                            )}
                          {columns?.ddl_service_in_new_line
                            ?.column_visibility && (
                              <Grid
                                xs={6}
                                sm={4}
                                md={2.5}
                                lg={isServiceDateVisible ? 2 : 2.27}
                                order={15}
                              >
                                <SelectRF
                                  name="ddl_service_in_new_line"
                                  rules={fieldValidations("SERVICE_IN_NEW_LINE")}
                                  isRequired={
                                    columns?.ddl_service_in_new_line
                                      ?.column_not_null
                                  }
                                  label={
                                    columns?.ddl_service_in_new_line
                                      ?.column_display_name_1
                                  }
                                  disabled={isServiceInNewLineDisabled}
                                >
                                  {serviceNewLineList?.map((data: IQuickCode) => (
                                    <Option key={data.value} value={data.value}>
                                      {data.description}
                                    </Option>
                                  ))}
                                </SelectRF>
                              </Grid>
                            )}
                        </React.Fragment>
                      )}

                      {isItemStockable && isTabluralView && (
                        <Grid xs={12} order={15}>
                          <Bms_billing_tabular_billing
                            quantity={qtyWatch ?? 0}
                            uom_id={uomIdWatch}
                            item_id={selectedItem?.item_id ?? 0}
                            department_id={billCategory?.department_id ?? 0}
                            profileValues={profileValues as IBillingProfileValues}
                            uom_list={priceDetails?.uom_list}
                            onHandleClearQty={onHandleClearQty}
                            ref={tabularBillRef}
                            onHandleChangeQty={onHandleChangeQty}
                          ></Bms_billing_tabular_billing>
                        </Grid>
                      )}

                      {columns?.txt_notes?.column_visibility && (
                        <Grid
                          xs={12}
                          sm={4}
                          // md={isAppointment ? 6 : isItemStockable ? 5.2 : 6}
                          md={
                            isAppointment
                              ? 4
                              : isItemStockable
                                ? 5.2
                                : isServiceDateVisible
                                  ? 6
                                  : 7
                          }
                          lg={
                            isAppointment
                              ? 6
                              : isItemStockable
                                ? isTabluralView
                                  ? 10
                                  : 4.5
                                : isServiceDateVisible
                                  ? 5
                                  : selectedItem?.service_item === "Y" &&
                                    selectedItem?.from_to_datetime_required === "N"
                                    ? 6
                                    : 2.5
                          }
                          order={15}
                        >
                          <InputRF
                            name="txt_notes"
                            label={columns?.txt_notes?.column_display_name_1}
                            title={columns?.txt_notes?.column_tool_tip ?? ""}
                            rules={fieldValidations("TXT_NOTES")}
                            isRequired={columns?.txt_notes?.column_not_null}
                          ></InputRF>
                        </Grid>
                      )}

                      {columns?.btn_add?.column_visibility && (
                        <Grid
                          xs={12}
                          sm={4}
                          md={0.5}
                          order={16}
                          sx={{
                            display: "flex",
                            justifyContent: "center",
                          }}
                        ><Tooltip title={isEditMode ? "Update Item" : "Add Item"}>
                            <IconButton
                              size="sm"
                              variant="solid"
                              color="primary"
                              sx={{
                                alignSelf: "flex-end",
                                minHeight: "23px",
                                height: "23px",
                                marginBottom: "1px",
                              }}
                              onClick={(e) => {
                                handleOnAddButtonClick(e);
                              }}
                              disabled={
                                isPriceListLoading ||
                                isPriceListFetching
                              }
                            >
                              {isEditMode ? <EditIcon fontSize="small" /> : <AddIcon fontSize="small" />}
                            </IconButton>
                          </Tooltip>
                        </Grid>
                      )}

                      {columns?.ddl_sort_by?.column_visibility &&
                        isTabluralView !== true && (
                          <Grid
                            xs={12}
                            sm={4}
                            // md={isAppointment ? 5.5 : isItemStockable ? 4.5 : 5.5}
                            md={
                              isAppointment
                                ? 3
                                : isItemStockable
                                  ? 4.3
                                  : isServiceDateVisible
                                    ? 5.5
                                    : 3
                            }
                            lg={
                              isAppointment
                                ? 5.5
                                : isItemStockable
                                  ? 2.4
                                  : isServiceDateVisible
                                    ? 4.5
                                    : 1.6
                            }
                            order={17}
                            sx={{
                              display:
                                isAppointment ||
                                  isItemStockable ||
                                  isServiceDateVisible
                                  ? "flex"
                                  : "inline",
                              justifyContent:
                                isAppointment ||
                                  isItemStockable ||
                                  isServiceDateVisible
                                  ? "flex-end"
                                  : undefined,
                            }}
                          >
                            <Stack
                              sx={{
                                minWidth: "100px",
                                justifyContent: "flex-end",
                              }}
                            >
                              <SelectRF
                                name="ddl_sort_by"
                                label={
                                  columns?.ddl_sort_by?.column_display_name_1
                                }
                                title={
                                  columns?.ddl_sort_by?.column_tool_tip ?? ""
                                }
                                rules={fieldValidations("DDL_SORT_BY")}
                                isRequired={columns?.ddl_sort_by?.column_not_null}
                              //renderValue={sortByRenderValue}
                              >
                                {sortByOptions?.map(
                                  (option: IItemSort, index) => (
                                    <div key={option.value}>
                                      {index !== 0 ? (
                                        <ListDivider role="none" />
                                      ) : null}
                                      <Option
                                        value={option.value}
                                        label={option.label}
                                      >
                                        <Box
                                          sx={{
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "space-between",
                                            width: "100%",
                                          }}
                                        >
                                          <Typography
                                            level="body-sm"
                                            sx={{
                                              whiteSpace: "nowrap",
                                              overflow: "hidden",
                                              textOverflow: "ellipsis",
                                            }}
                                          >
                                            {option.label}
                                          </Typography>
                                          <Box
                                            sx={{
                                              ml: 1,
                                              display: "flex",
                                              alignItems: "center",
                                            }}
                                          >
                                            {option.src}
                                          </Box>
                                        </Box>
                                      </Option>
                                    </div>
                                  )
                                )}
                              </SelectRF>
                            </Stack>
                          </Grid>
                        )}

                      {tempBillingItem && (tempBillingItem?.length ?? 0) > 0 && (
                        <Grid xs={12} order={18}>
                          <Divider></Divider>
                        </Grid>
                      )}
                    </Grid>
                  )}

                <Grid xs={12} order={19}>
                  <React.Fragment>

                    {(isShowBillDateMessage && (!tempBillDetails || isInfiniteScrollMode !== true)) && (
                      <Sheet
                        sx={{
                          textAlign: "center",
                          py: 1
                        }}
                      >
                        <Typography level="body-md">
                          Please select the billing date to view billing items.
                        </Typography>
                      </Sheet>
                    )}

                    {!((billType === "OPD" && (Number(billingHeaderId ?? 0) < 1) || (billType === "IPD" && tempBillDetails == null)) && (displayItems?.length ?? 0) < 1) && (
                      <Bms_billing_item_entry_grid_sgm
                        displayItems={displayItems}
                        tablecolumns={tablecolumns}
                        isDataReady={isDataReady}
                        tab_column={columns}
                        billingHeaderId={billingHeaderId}
                        isEditable={isEditableTemp}
                        billType={billType}
                        isServiceItemExist={isServiceItemExist ?? false}
                        isTempItemClick={isTempItemClick ?? false}
                        error_description={errorDescription}
                        getPermission={getPermission}
                        tempBillDetails={tempBillDetails}
                        isNewIPDBill={isNewIPDBill}
                        patientId={patientId}
                        backdrop={backdrop}
                        onEdit={onEdit}
                        onDelete={onDelete}
                        onDiscountApply={onDiscountApply}
                        onPackageClick={handlePackageOpen}
                        quickFilterText={quickFilterText}
                        refresh={() => {
                          refreshBillLine();
                          onHandleRefreshByFlag && onHandleRefreshByFlag("TEMP_BILL_LIST");
                        }}
                        advancedFilterDetails={advancedFilterDetails}
                        admission_number={admission_number}
                        advance_booking_id={advance_booking_id}
                        isAdvancedBooking={isAdvancedBooking}
                        billingSummary={billingSummary}
                        isInfiniteScrollMode={isInfiniteScrollMode}
                        billingItemInfiniteScrollIncremental={BILLING_ITEM_INFINITE_SCROLL_INCREMENTAL}
                        initialInfiniteScrollLoadCount={BILLING_ITEM_INITIAL_INFINITE_LOAD_COUNT}
                      />
                    )}

                  </React.Fragment>
                </Grid>
              </Grid>

            </LayoutSet1>
          </FormProvider>
        </Grid>

        {segmentProperties?.isShowMultiItemPopup === true && (
          <Grid xs={12}>
            <Bms_bill_multi_item_entry_v2_sgm
              billCategoryGroup={billCategoryGroup}
              billType={billType}
              billCategory={billCategory}
              onClose={() => {
                setSegmnetProperties((prev) => ({
                  ...prev,
                  isShowMultiItemPopup: false,
                }));
              }}
              billDetails={billDetails}
              onHandleSaveMultipleItemClick={onHandleSaveMultipleItemClick}
            />
          </Grid>
        )}
      </Grid>

      {segmentProperties?.isItemDiscountPopupVisible && (
        <Bms_billing_item_discount
          onClose={onHandleCloseDiscountPopup}
          itemDetails={segmentProperties?.itemDetails as IItemDiscountProps}
          onHandleSubmitItemDiscount={onHandleSubmitItemDiscount}
          defaultDiscount={tempItemDiscount?.discount_list}
          discountApprovedMap={discountApprovedMap}
        ></Bms_billing_item_discount>
      )}

      {segmentProperties?.isShowItemUpdatePopup && (
        <Bms_billing_lines_update_popup
          handleClose={onHandleCloseDiscountPopup}
          billDetails={billDetails}
          row={segmentProperties?.row as IItemResult}
          refreshAfterLineUpdate={handleAfterLineUpdate}
          columns={columns}
        ></Bms_billing_lines_update_popup>
      )}

      {Boolean(approvalAnchorEl) && (
        <BmsDiscountApprovalFloating
          open={Boolean(approvalAnchorEl)}
          anchorEl={approvalAnchorEl}
          discounts={pendingApprovalDiscounts}
          onClose={() => setApprovalAnchorEl(null)}
          onSubmit={(updatedDiscounts?: IItemDiscountRow[]) => {
            handleOnAddButtonClick(null, updatedDiscounts);
            setApprovalAnchorEl(null);
          }}
        />
      )}


      {packageDetails.open === true && (
        <Bms_billing_package_modal_sgm
          open={packageDetails.open}
          row={packageDetails.row}
          onClose={handlePackageClose}
          patientDetail={patientDetail}
          billDetails={billDetails}
          billType={billType as IBillType}
          patientId={patientId}
          patientEncounterId={patientEncounterId}
          billingHeaderId={billingHeaderId}
          isItemLoading={isItemLoading}
          isBillingItemsLoading={isBillingItemsLoading}
          systemProfileValues={systemProfileValues}
          priceItemList={priceItemList}
          admissionDetails={admissionDetails}
          profileMap={profileMap}
          ssn={ssn}
          ref={packageBeforeRef}
          getPermission={getPermission}
          backdrop={backdrop}
          onHanldeClickPackageSave={(data: IPackageRes, row: IItemResult | null) => {
            if (!row) return;

            setTempBillingItem(prev =>
              prev?.map(item =>
                item.ref_id === row.ref_id
                  ? {
                    ...item,
                    package_data: data,
                  }
                  : item
              )
            );
          }}
        />

      )}

      {advancedFilterDetails.open === true && (
        <Bms_billing_advanced_filter_modal_sgm
          open={advancedFilterDetails.open}
          onClose={() =>
            setAdvancedFilterDetails((prev) => ({ ...prev, open: false }))
          }
          defaultValues={advancedFilterDetails.values}
          onApply={(values) =>
            setAdvancedFilterDetails({ open: false, values })
          }
        />
      )}


    </React.Fragment>
  );
};

export default React.memo(Bms_billing_item_entry_sgm);
Bms_billing_item_entry_sgm.displayName = "Bms_billing_item_entry_sgm";
VirtuosoTableComponentScroler.displayName = "VirtuosoTableComponentScroler";
VirtuosoTableComponentHead.displayName = "VirtuosoTableComponentHead";
VirtuosoTableComponentBody.displayName = "VirtuosoTableComponentBody";
CustomTypography.displayName = "CustomTypography";