import { IPhoneInput } from "@acutech_lib/PhoneInputRF";
import { IEmployee } from "@acutech_modules/EMS/ems_employee_master_form/Iems_employee_master_form_rule";
import { IPatientRegDetailsTem1 } from "@acutech_modules/FDS/fds_templates/Ifds_patient_registration_details_segment";
import { IGetARTaxCalculationDetailsEP } from "@acutech_WEP_GLOBAL/BMS/bms_billingWEB/Ibms_billingWEB";
import { ICustomer } from "@acutech_WEP_GLOBAL/BMS/bms_customersWEB/Ibms_customersWEB";
import { IUom } from "@acutech_WEP_GLOBAL/BMS/bms_item_price_listWEB/Ibms_item_price_listWEB";
import { IEmployees1 } from "@acutech_WEP_GLOBAL/EMS/ems_employeesWEB/Iems_employeesWEB";
import { IGetMedicineBatchListEP } from "@acutech_WEP_GLOBAL/IMS/ims_itemsWEB/Iims_itemsWEB";
import { IDepartmentGroup } from "@acutech_WEP_GLOBAL/SYM/sym_department_groupsWEB/Isym_department_groupsWEB";
import { IDepartment } from "@acutech_WEP_GLOBAL/SYM/sym_departmentsWEB/Isym_departmentsWEB";
import { IPackageLineJsonItem, IPackageRes } from "./bms_billing_package/Ibms_billing_package";

export interface IBillingItemWithUom {
  id?: number;
  item_id?: number;
  doctor_id?: number;
  product_family_id?: number;
  item_name: string;
  item_description: string | undefined | null;
  uom_list?: IItemUomList[];
  uom_conversion_allowed: string | undefined | null;
  item_type: string | undefined | null;
  stockable_item: string | "Y" | "N" | undefined | null;
  saleable_item: string | undefined | null;
  internal_order_item: string | undefined | null;
  consumable_item: string | undefined | null;
  service_item: string | undefined | null;
  drug_item: string | undefined | null;
  bom_item: string | undefined | null;
  catalog_item: string | undefined | null;
  asset_item: string | undefined | null;
  warrantable_item: string | undefined | null;
  maintenance_required: string | undefined | null;
  maintenance_frequency: string | undefined | null;
  lot_control: string | undefined | null;
  serial_number_control: string | undefined | null;
  self_life_control: string | undefined | null;
  maximum_qty_level: number | undefined | null;
  mimimum_qty_level: number | undefined | null;
  critical_qty_level: number | undefined | null;
  reorder_qty_level: number | undefined | null;
  inventory_location_required: string | undefined | null;
  bin_info_required: string | undefined | null;
  ar_taxable_item: string | undefined | null;
  ap_taxable_item: string | undefined | null;
  purchasable_item: string | undefined | null;
  Quotation_required: string | undefined | null;
  quality_control_required: string | undefined | null;
  Individual_qa_required: string | undefined | null;
  inspection_approval_required: string | undefined | null;
  maximum_order_qty: number | undefined | null;
  minimum_order_qty: number | undefined | null;
  receipt_required: string | undefined | null;
  days_early_receipt_allowed: string | undefined | null;
  days_late_receipt_allowed: string | undefined | null;
  receipt_tolerance_plus: string | undefined | null;
  receipt_tolerance_minus: string | undefined | null;
  weight: string | undefined | null;
  height: string | undefined | null;
  volume: string | undefined | null;
  dimensions_length: number | undefined | null;
  dimensions_width: number | undefined | null;
  dimensions_height: number | undefined | null;
  mrp: number | undefined | null;
  department_id: number | undefined | null;
  department_code?: string | undefined | null;
  department_name?: string | undefined | null;
  department_group_id?: number | string;
  item_code: string | undefined | null;
  manufacturer_barcode: string | undefined | null;
  client_barcode: string | undefined | null;
  cost_price_required: string | undefined | null;
  sale_price_required: string | undefined | null;
  tax_required: string | undefined | null;
  define_price_required: string | undefined | null;
  mrp_required: string | undefined | null;
  emergency_item: string | undefined | null;
  budget_flag: string | undefined | null;
  forecast_flag: string | undefined | null;
  doctor_appointment_required: "Y" | "N" | undefined | null;
  receipt_without_po: string | undefined | null;
  ap_invoice_without_receipt: string | undefined | null;
  sales_credit: string | undefined | null;
  from_to_datetime_required: string | undefined | null;
  production_item: string | undefined | null;
  online_saleable_item: string | undefined | null;
  h1_drug: string | undefined | null;
  manufacture_date_required: string | undefined | null;
  is_entry_required: string | undefined | null;
  status: boolean | null;
  is_mrp_inclusive_tax: string | undefined | null;
  is_ipd_saleable: boolean | undefined | null;
  is_opd_saleable: boolean | undefined | null;
  is_checked: boolean;
  test_category_id?: number;
  price_drive?: string | undefined | null;
  hsn_code?: string;
  doctor_required?: string;
  department_group_code?: string;
  is_Recommended?: boolean;
  visit_type_id?: number;
  billing_frequency_uom_id?: number;
  service_in_new_line?: string;
  avl_qty?:number;
}

export interface IItemUomList {
  uom_id: number;
  uom_code: string;
  uom_desc: string;
  display_name: string;
  sequence_no: number;
  is_primary: boolean | number;
}

export interface IBillingItemRef {
  getData: () => Promise<IBillingItemWithUom>;
  clearData: (isAdditionalClear?: boolean) => void;
  setFocus: () => void;
  closeMultiItemPopup: () => void;
}

export interface IItemDiscount {
  discount_type_id: number;
  billing_discount_id?: number;
  discount_type: string;
  discount_percent?: number;
  discount_amount?: number;
  ddl_discount_approved_by?: number;
  ddl_given_by_user_id?: number;
  txt_notes?: string;
  isVerfied?: boolean;
}

export interface IItemResult {
  billing_line_id: number;
  ddl_bill_cate_group_id: number;
  ddl_bill_caterory_id: number;
  atc_employee: IEmployees1;
  ddl_sort_by?: string;
  txt_notes: string;
  items?: IBillingItemWithUom | undefined;
  bill_category_group: IDepartmentGroup;
  bill_category: IDepartment;
  txt_quantity: number;
  uom: IUom;
  txt_price: number | string;
  line_amount: number | string;
  discount_precentage: number | string;
  discount_amount: number | string;
  tax_precentage?: number;
  payable_amount: number | string;
  added_date_time: Date;
  brand_name?: string;
  item_dicount_list?: IItemDiscount[] | IItemDiscountRow[];
  ref_id?: string;
  dt_service_start_on?: Date | string | null;
  dt_service_end_on?: Date | string | null;
  patient_visit_type: string | null;
  is_multiple_discount?: boolean;
  appointment_details?: IAppointmentDetails;
  doctor_full_fee_flag?: string | null;
  ddl_uom_id?: number | null;
  doctor_visit_id?: number | null;
  package_id?: number | null;
  credit_memo_line_id?: number | null;
  internal_requisition_line_id?: number | null;
  dt_appointemnt_date?: Date | string | null;
  ddl_service_in_new_line?: string;
  ddl_billing_frequency_uom_id?: number;
  frequency_uom_name?: string;
  service_in_new_line_name?: string;
  batch_number?: string;
  expiry_date?: Date | string;
  exp_date1?: Date | string;
  system_batch_no?: string;
  ar_tax_code_id?: number | null;
  ar_tax_code_detail_id?: number | null;
  package_parent_line_id?: number | null;
  integrated_tax?: string | null;
  taxable_amount?: number | null;
  total_tax_amount?: number;
  total_tax_percentage?: number;
  sgst_amt?: number | null;
  cgst_amt?: number | null;
  igst_amt?: number | null;
  auto_generate?: boolean;
  price_list_discount_allowed?: boolean;
  price_list_max_discount_allowed?: number | null;
  appointment_visit_type_id?: number | null;
  appointment_id?: number | null;
  sgst_per?: number | null;
  cgst_per?: number | null;
  igst_per?: number | null;
  patient_encounter_id?: number;
  package_data?: IPackageRes;
  is_included_in_package?: boolean;
  package_name?: string;
  temp_bill_no?: string;
  billing_frequency_uom_code?: string;
  original_temp_bill_no?: string;
  original_temp_bill_date?: string;
}

export interface IAppointmentDetails {
  token_number: string;
  calendar_value_id: number;
  appointment_date: string;
  calendar_status: string;
  doctor_visit_id: number;
}

export interface IItemSort {
  value: string;
  label: string;
  src: React.ReactNode | undefined;
}

export interface IReferredType {
  referred_by_name: string;
  referred_by_id: number;
  referred_by_code?: string;
}

export interface IPatientBillDtDefVal {
  ddl_sponser_type_id: number;
  atc_consultant: IEmployees1 | null;
  ddl_department_id: number;
  txt_invoice_number?: string;
  dt_billing_date_time?: Date | string | null;
  ddl_primary_refer_type_by_id?: number;
  ddl_primary_referred_by?: number;
  ddl_secondary_refer_type_by_id?: number;
  ddl_secondary_referred_by?: number;
  ddl_price_list_id?: number;
  atc_customer: ICustomer | null;
  atc_tpa: ICustomer | null;
  bill_status?: string;
  encounter_status?: string;
  cancelled_by_user_name?: string;
  approved_by_employee_name?: string;
  cancel_reason?: string;
  cancel_on?: Date | string | null;
  is_return_bill?: boolean;
  has_stockable_item?: boolean;

  discharge_date?: Date | string | null;
  discharge_number?: string;
  discharge_reason?: string;
  discharge_by?: string;
  discharge_remarks?: string;
  discharge_internal_remark?: string;

  finalised_by?: string;
  bill_finalised_date?: Date | string | null;
  bill_finalized_remarks?: string;
  sponser_type_code?: string;

}

export interface IPatientBillDetailsRes {
  isValidate: boolean;
  data: IPatientBillDtDefVal | undefined;
}

export type IBillType = "OPD" | "IPD" | "CR" | null | "" | "OPD_RETURN" | "REQUISITION";

export type INavType = "OPD" | "IPD" | "REQUISITION" | "REQUISITION_RETURN";
export interface INavSegmentProps {
  flag: INavType;
}

export interface IClickNavItem {
  patient_id: number;
  patient_encounter_id: number;
  flag: INavType;
  requisition_number?: string;
  requisition_date?: string;
  remarks?: string;
}

export interface IItemDiscountProps {
  department_name: string;
  item_name: string;
  uom: string;
  qty: number;
  mrp: number;
  def_discount_type: string;
  def_discount_value: string | number | undefined;
  max_discount_allowed?: number | null;
  base_amount: number;
  line_amount?: number;
  taxDetails: IGetARTaxCalculationDetailsEP;
}

export interface IItemDiscountRow {
  id: number;
  code: string;
  value: string;
  discount_percent?: number;
  discount_amount?: number;
  billing_discount_id?: number;
  sequence_number?: number;
  ddl_discount_approved_by?: IEmployees1;
  ddl_given_by_user_id?: number;
  txt_notes?: string;
  isVerfied?: boolean;
  discount_percent_display?: string;
  discount_amount_display?: string;
}

export interface IItemDiscontResponse {
  total_discount_percent: number;
  total_discount_amount: number | string;
  payable_amount: number | string;
  discount_list: IItemDiscountRow[];
}

export interface IItemResponseRef {
  isValid: boolean;
  data: IItemResult[];
}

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
}

export interface IBillAmountRes {
  isValid: boolean;
  data: IBillingReceiptDetails[] | null;
}

export interface IBillingTotals {
  total_line_amount: number;
  total_payable_amount: number;
  total_discount: number;
  billing_amount: number;
  after_discount: number;
  total_tax_amount: number;
}

export interface IIWORefDefaultValueRes {
  isValid: boolean;
  data: IWORefDefaultValue | null;
}

export interface IWORefDefaultValue {
  reference_id: string;
  ddl_saluation_id?: number | null;
  txt_first_name?: string | undefined;
  txt_middle_name?: string | undefined;
  txt_last_name?: string | undefined;
  dt_date_of_birth?: Date | string | null;
  ddl_gender_code?: string | undefined;
  txt_father_name?: string;
  ddl_father_salutation_id?: number | null;
  txt_spouse_name?: string;
  ddl_spouse_salutation_id?: number | null;
  lib_mobile_no?: IPhoneInput;
  txt_patient_email?: string;
  patient_id: number | null;
  img_profile_image: string | null;
  ddl_city_id: number | null;
  txt_address?: string;
  ddl_country_id?: number | null;
  ddl_state_id?: number | null;
  ddl_district_id?: number | null;
  txt_location_name?: string;
  txt_address1?: string;
  txt_address2?: string;
  txt_address3?: string;
  txt_zip_code?: string;
  txt_landmark?: string;
  admission_number?: string;
  ddl_address_type_id?: number | null;
}

export interface IBillingReceiptDetails {
  ddl_receipt_mode_id: number;
  txt_received_amount: string;
  txt_instrument_no?: string;
  dt_instrument_date?: string | Date;
  txt_card_holder_name?: string;
  txt_card_no?: string;
  dt_transaction_or_instrument?: string;
  txt_bank_name?: string;
  txt_branch_name?: string;
  txt_bank_address?: string;
  ddl_deposit_to_id?: number | null;
  type?: "PAYMENT_1" | "PAYMENT_2";
}

export interface IOnHandleClickTempBill {
  bill_date: string;
  temp_bill_number: string;
  is_temp_bill_exists: boolean;
  bill_date_time: string;
  bill_count: number;
}
export interface IIPDNavSelectedDetails {
  admissionNumber: string;
}
export interface IGetIPDBillDateListEP {
  Billing_date: string;
  actual_billing_date: string;
}

export interface IGetIPDTempBillListEP {
  temp_bill_no: string;
  temp: number;
  bill_date: string;
  bill_time: string;
}

export interface IRequistionDefaultValue {
  refId: string;
  dt_from_date: Date | null;
  dt_to_date: Date | null;
  ddl_facility_id: number;
  txt_search_key: string;
  tgl_btn_bill_type: IBillType;
}

export interface ITabularViewRes {
  is_valid: boolean;
  data: IGetMedicineBatchListEP[];
}

export interface IQtyCount {
  primary_count: number;
  secondary_count: number;
  primary_label: string;
  secondary_label: string;
}



export interface IOverallDiscountData {
  department: string | null;
  item: string | null;
  rate: number | null;
  uom: string | null;
  qty: number | null;
  billing_amount: number | null;
  item_discount_list?: IItemDiscountRow[];
  ref_id: string;
  total_tax_percentage?: number;
  department_id?: number;
  price_list_discount_allowed: boolean;
}


export interface IOverallDiscountRes {
  ref_id: string;
  discount_precentage: number;
  discount_amount: number;
  discounts: IItemDiscountRow[];
}

export type IAmountFocus = "RECEIVED_AMOUNT"

export interface IBillingAmountRef {
  clearSelectedAmount: () => void;
  reset: () => void;
  setFocus: (flag: IAmountFocus) => void;
  getData: () => Promise<IBillAmountRes>;
}


export interface IBillingPermission {
  add_allowed: boolean;
  view_allowed: boolean;
  update_allowed: boolean;
  delete_allowed: boolean;
  print_allowed: boolean;
  download_allowed?: boolean;
  view_abha_link_bn?: boolean;
  cancel_allowed?: boolean;
  is_view_bill_visible?: boolean;
  is_sponsor_details_visible?: boolean;
  is_finalize_bill_visible?: boolean;
  is_dues_allowed?: boolean;
  isOPDVisbile?: boolean;
  isIPDVisible?: boolean;
  isOPDReturnVisible?: boolean;
  isCasualReturnVisible?: boolean;
  isRequisitionVisible?: boolean;
  isStockReturnVisible?: boolean;
}

export type IItemFilterSortProfileVal =
  | "ALPHA_(Item_Name)"
  | "ALPHA_(item_Code)"
  | "Recommended_WITH_ALL"
  | "Only_Recommended";

export interface IBillDtails {
  billing_header_id?: number;
  bill_type?: string;
  billing_number: string;
  billing_date: string
}

export interface IPatientDetailsRes {
  is_valid: boolean;
  data: IPatientRegDetailsTem1
}

export interface IReqHeaderDetails {
  employee_name?: string
}

export interface IRequisitionReturnRef {
  getData: (
    flag: "SAVE" | "REJECT",
    onLoading?: (loading: boolean) => void
  ) => Promise<any>;
}


export interface IPackageRef {
  getPackageJson: () => IPackageLineJsonItem[];
}

export type IOnHandleRefreshByFlag = "TEMP_BILL_LIST"

export interface IGetItemDetailWithComposition {
  item_id: number;
  item_name: string;
  composition_list: IMedicineComposition[];
  match_items: IMedicineMatchItem[];
}

export interface IMedicineComposition {
  composition_id: number;
  composition_name: string;
  power: string;
  power_uom_name: string;
}

export interface IMedicineMatchItem {
  item_id: number;
  item_name: string;
  qty: number;
}

export interface IAdvancedFilterValues {
  chk_auto_billed: boolean;
  chk_auto_billed_started: boolean;
}

export const defaultAdvancedFilterValues: IAdvancedFilterValues = {
  chk_auto_billed: false,
  chk_auto_billed_started: false,
};

export interface IStockableItemList {
  item_id: number
  item_name: string
  avail_qty: number
}