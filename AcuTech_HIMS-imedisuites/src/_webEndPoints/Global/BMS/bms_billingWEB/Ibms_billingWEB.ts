import { IBillingItemWithUom } from "@acutech_modules/BMS/bms_billing/Ibms_billing";
import { IDepartmentGroup } from "@acutech_modules/DMS/dms_component_master/Idms_components_master";
import { IGetBillingPriceListDetailsEP, IUom } from "../bms_item_price_listWEB/Ibms_item_price_listWEB";
import { IDepartment } from "@acutech_WEP_GLOBAL/SYM/sym_departmentsWEB/Isym_departmentsWEB";
import { IEmployees1 } from "@acutech_WEP_GLOBAL/EMS/ems_employeesWEB/Iems_employeesWEB";
import { IGetDoctorVisitTimeEP } from "@acutech_WEP_GLOBAL/FDS/fds_doctor_visitWEB/Ifds_doctor_visitWEB";
import { IGetItemBatchEP } from "@acutech_WEP_GLOBAL/IMS/ims_itemsWEB/Iims_itemsWEB";

export interface IInsertUpdateBillingEP {
  billing_header_id: number;
  billing_type: string;
  json_patient_details: string;
  json_billing_details: string;
  json_billing_items: string;
  json_receipt_details: string;
  json_package_list: string;
  total_discount_amount: number;
  status: number;
  language_id: number;
  location_id: number;
  json_filter: string
}


export interface IGetOPDBillingNavigatorDetailsEP {
  billing_header_id: number;
  billing_number: string;
  ssn: string;
  patient_name: string;
  billing_date: string;
  bill_status: string;
  status: string;
  patient_id: number;
}

export interface IGetOPDReturnBillNavigatorListEP {
  billing_header_id: number;
  billing_number: string;
  ssn: string;
  patient_name: string;
  billing_date: string;
  bill_status: string;
  status: string;
}

export interface IGetBillingItemListDetailsEP {
  billing_line_id: number;
  ddl_bill_cate_group_id: number;
  ddl_bill_caterory_id: number;
  atc_employee: object;
  txt_quantity: number;
  txt_price: number;
  txt_notes: string;
  ddl_sort_by: string;
  ddl_uom_id: number;
  ref_id: string;
  items: IBillingItemWithUom;
  bill_category_group: IDepartmentGroup;
  bill_category: IDepartment;
  uom: IUom;
  line_amount: number;
  discount_precentage: number;
  discount_amount: number;
  payable_amount: number;
  batch_number: string;
  expiry_date: object;
  added_date_time: string;
}

export interface IGetIPDBillingNavigatorDetailsEP {
  billing_header_id: number;
  patient_encounter_id: number;
  billing_number: string;
  patient_admission_number: string;
  patient_name: string;
  bill_status: string;
  encounter_status: string;
  status: string;
  customer_code: string;
}

export interface IGetIPDBillDateListEP {
  billing_date: string;
  actual_billing_date: string | null;
  bill_count: number;
}

export interface IGetIPDTempBillListEP {
  label: string;
  temp_bill_no: string;
  temp: number;
  bill_date: string;
  bill_time: string;
  bill_date_time: string;
  bill_count: number;
}


export interface IGetRequisitionNavigatorOPDDetails {
  requisition_header_id: number;
  requisition_number: string;
  requisition_date: string;
  ssn: string;
  patient_id: number;
  billing_header_id: number;
  patient_name: string;

}

export interface IGetRequisitionNavigatorIPDDetails {
  requisition_header_id: number;
  requisition_number: string;
  requisition_date: string;
  ssn: string;
  patient_name: string;
  bed: string;
  facility_id: number;
  patient_id: number;
  patient_encounter_id: number;
  billing_header_id: number;
}


export interface IGetRequisitionLinesEP {
  requisition_line_id: number;
  item_id: number;
  doctor_visit_id: number;
  facility_id: number;
  item_name: string;
  department_group: IDepartmentGroup,
  department: IDepartment,
  doctor: IEmployees1 | null;
  requisition_uom_id: number;
  requisition_quantity: number;
  fulfill_quantity: number | null;
  quantity: number;
  unit_price?: number;
  overwrite_allowed: string;
  line_amount?: number;
  batch_number?: string;
  exp_date?: string;
  exclude?: boolean;
  employee_option?: IEmployees1[];
  slot_details?: IGetDoctorVisitTimeEP[];
  appointment_date?: Date;
  requisition_uom_name?: string;
  item_option?: IGetIPDFeeSetupListEP[];
  batch_option?: IGetItemBatchEP[];
  stockable_item?: string;
  system_batch_no?: string;
  mrp_price?: number;
  uom_avail_qty?: number;
  is_item_option_loading?: boolean;
  is_price_list_available?: boolean;
  is_batch_loading?: boolean;
  is_price_loading?: boolean;
  is_employee_option_loading?: boolean;
  is_batch_fetched?: boolean;
  is_item_fetched?: boolean;
  is_employee_fetched?: boolean;
  sgst_per?: number;
  cgst_per?: number;
  igst_per?: number;
  total_tax_percentage?: number;
  total_tax_amount?: number;
  taxable_amount?: number;
  payable_amount?: number;
  ar_tax_code_id?: number | null;
  ar_tax_code_detail_id?: number | null;
  integrated_tax?: string | null;
  validation_message?: string;
  is_row_disabled?: boolean;
  sgst_amt?: number | null;
  cgst_amt?: number | null;
  igst_amt?: number | null;
  is_quantity_available: boolean
}

export interface IGetChargeCodeListEP {
  charge_code_id: number;
  charge_code: string;
  charge_percent: number;
}

export interface IGetOPDPatientLastVisitDetailsEP {
  patient_id: number;
  doctor_id: number;
  total_visit: number;
  last_visit_on: string;
  new_visit: number;
  re_visit: number;
}

export interface IGetARTaxCalculationDetailsEP {
  sgst_amt: number;
  cgst_amt: number;
  igst_amt: number;
  ar_tax_code_id: number;
  ar_tax_code_detail_id: number;
  sgst_per: number;
  cgst_per: number;
  igst_per: number;
  unit_price_w_Tax: number;
  integrated_tax: string;
}

export interface IGetBillingItemForReturnEP {
  billing_line_id: number
  department_id: number
  department_name: string
  item_id: number
  item_name: string
  quantity_uom_id: number
  uom: string
  quantity: number
  batch_number: string
  system_item_lot_number: string
  lot_expiration_date: string
  unit_price: number
  exp_date_show: string
  returnable_qty: number
  return_qty: string
  original_batch_no: string
  billing_date: string
  billing_header_id: number
  patient_id: number
  billing_number: string;
  quantity_display: string;
  primary_uom_id: number;
  secondary_uom_id: number;
  primary_uom_name: string;
  secondary_uom_name: string;
  return_qty_1: number;
  return_qty_2: number;
  billing_uom_id: number;
  returnable_qty_display: string;
  primary_to_primary_factor: number;
  secondary_to_primary_factor: number;
  return_amount?: number;
  temp_bill_no?: string;
  remarks?: string
}

export interface IBmsBillingStockReturnRef {
  getData: () => IGetBillingItemForReturnEP[];
  validate: () => {
    status: boolean;
    message: string;
  };
}

export interface IStockReturnResult {
  is_valid: boolean;
  message: string;
  data: IGetBillingItemForReturnEP[];
}

export interface IGetIPDFeeSetupListEP {
  doctor_id: number;
  facility_id: number;
  item_id: number;
  item_name: string;
}

export interface IGetRequisitionReturnNavListEP {
  requisition_header_id: number;
  requisition_number: string;
  ssn: string;
  patient_admission_number: string;
  requisition_date: string;
  patient_name: string;
  patient_id: number;
  patient_encounter_id: number;
  remarks: string;
  status_code: string;
}

export interface IGetItemForReqReturnEP {
  requisition_header_id: number;
  requisition_line_id: number;
  department_id: number;
  department_name: string;
  item_id: number;
  item_name: string;
  quantity_uom_id: number;
  uom: string;
  quantity: number;
  batch_number: string;
  system_item_lot_number: string;
  lot_expiration_date: string;
  unit_price: number;
  exp_date_show: string;
  returnable_qty: number;
  return_qty: number | null;
  original_batch_no: string;
  temp_bill_no: string;
  requisition_date: string;
  patient_id: number;
  billing_number: string;
  billing_line_id: number;
  billing_header_id: number;
  billing_date: string;
}

export interface IGetPackageSubItemsByPackageIdEP {
  line_ref_id: string,
  sl_no: number;
  v_count: number;
  item_package_id: number;
  package_item_id: number;
  package_id: number;
  item_name: string;
  item_id: number;
  department_id: number;
  department_name: string;
  is_stockable?: boolean;
  uom_id: number;
  uom_name: string;
  qty: number;
  unit_price: number | null;
  status: string;
  is_doctor_required: boolean;
  sequence_number: number | null;
  actual_rate: number;
  apply_rate: number;
  actual_total: number;
  apply_total: number;
  doctor_id: number;
  employee_id: number;
  employee_code: string;
  employee_name: string;
  employee_option?: IEmployees1[];
  is_employee_fetched?: boolean;
  is_employee_option_loading?: boolean;
  doctor_appointment_required: "Y" | "N" | null | undefined;
  doctor_required: "Y" | "N" | null | undefined;
  item_option: {
    item_id: number | undefined;
    item_name: string;
  }[];
  is_item_fetched: boolean;
  department_group_id: number;
  system_batch_no: string;
  dt_appointemnt_date: string;
  doctor_visit_id: number;
  appointment_visit_type_id: number;

  patient_visit_type: string | number | null;
  batch_number: string;
  expiry_date: string;
  exp_date1: string;

  ar_tax_code_id: number | null;
  ar_tax_code_detail_id: number | null;

  integrated_tax: number | null;
  taxable_amount: number | null;
  total_tax_amount: number | null;

  sgst_amt: number;
  cgst_amt: number;
  igst_amt: number;

  total_tax_percentage: number;

  appointment_id: number;
  doctor_full_fee_flag: string | null;

  sgst_per: number;
  cgst_per: number;
  igst_per: number;
  reserve_billing_line_id?: number;
  is_bill_created: boolean;
  department_group_code?: string;
  has_employee_id: boolean;
}

export interface IGetPackageDetailsByItemIdEP {
  item_name: string;
  item_id: number;
  package_id: number | null;
  price_amount: number | null;
  is_fixed_item: boolean;
  is_package_cost_fixed: boolean;
  is_opd_consultation_free_rule: boolean;
  is_amount_show_in_billing: boolean;
}


export interface IGetBilledPackageItemsEPRes {
  billing_header_id: number;
  package_line_number: number;
  bill_type: string;
  status: boolean;
  org_id: number;
  installation_id: number;
  flag?: string;
  json_filter?: string;
}

export interface IInsertPackageItemsInBillingEPRes {
  billing_header_id: number;
  json_package_list: string;
  bill_type: string;
  status: boolean;
  org_id: number;
  installation_id: number;
  flag?: string;
  json_filter?: string;
}

export interface IGetBilledPackageItemsEP {
  billing_line_id: number;
  item_id: number;
  package_id: number;
  item_name: string;
  billing_date: string;
  service_date: string;
  bill_number: string;
  is_stockable?: boolean;
  quantity: number;
  unit_price: number;
  doctor_visit_id: number;
  appointment_visit_type_id: number;
  appointment_id: number;
  doctor_id: number;
  department_id: number;
  department: string;
  doctor_required: string;
  billing_notes: string;
  discount_percent: number;
  apply_total: number;
  discount_amount: number;
  package_cost: number;
  uom_code: string;
  doc_bed: string;
  patient_id: number;
  billing_header_id: number;
  patient_encounter_id: number;
  appointment_details: {
    token_number: string;
    appointment_date: string;
    calendar_value_id: number;
  };
  employee_id: number;
  employee_code: string;
  employee_name: string;
  employee_option?: IEmployees1[];
  is_employee_fetched?: boolean;
  is_employee_option_loading?: boolean;
  department_group_code?: string;
  is_item_fetched?: boolean;
  item_option: {
    item_id: number | undefined;
    item_name: string;
  }[];
  actual_rate: number;
  apply_rate: number;
  actual_total: number;
  doctor_full_fee_flag: string;
  return_unit: string;
  return_count: number;
  auto_generate?: boolean | number;
  original_temp_bill_no?: string;
  original_temp_bill_date?: Date | string
}

export interface IInsertPackageReserveEP {
  parent_ref_id?: string | null;
  billing_header_id: number;
  bill_type?: string;
  package_line_number: number;
  json_package_list?: string | null;
  price_list_id?: number | null;
  line_package_id: number;
  status?: number;
}

export interface IUpdatePackageBilledItemsEP {
  billing_header_id: number;
  json_item_details: string;
  status: boolean;
  flag?: string;
}

export interface IBillingHeaderSummary {
  billing_header_id: number;
  total_bill_count: number;
  total_quantity: number;
  total_line_amount: number;
  total_discount: number;
  after_discount: number;
  total_tax_amount: number;
  total_charge_amount: number;
  total_payable_amount: number;
  billing_amount: number;
  total_payable_amount_round: number;
  total_sgst: number;
  total_cgst: number;
  total_igst: number;
  has_stockable_item:boolean;
  is_service_item_exist:boolean;
  has_recalculate_auto_bill:boolean;
}