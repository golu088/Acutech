import { IBillingItemWithUom } from "@acutech_modules/BMS/bms_billing/Ibms_billing";
import { ICustomer } from "@acutech_WEP_GLOBAL/BMS/bms_customersWEB/Ibms_customersWEB";
import { IGetBillingPriceListDetailsEP } from "@acutech_WEP_GLOBAL/BMS/bms_item_price_listWEB/Ibms_item_price_listWEB";
import { IEmployees1 } from "@acutech_WEP_GLOBAL/EMS/ems_employeesWEB/Iems_employeesWEB";
import { IGetDoctorVisitTimeEP } from "@acutech_WEP_GLOBAL/FDS/fds_doctor_visitWEB/Ifds_doctor_visitWEB";
import { IDepartmentGroup } from "@acutech_WEP_GLOBAL/SYM/sym_department_groupsWEB/Isym_department_groupsWEB";
import { IDepartment } from "@acutech_WEP_GLOBAL/SYM/sym_departmentsWEB/Isym_departmentsWEB";
import { ISegmentColumnValue, ISegmentTabs } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/ISYM_FormsRulesWEB";
import { IUom } from "./hcs_requition_internal_store_seg";

export interface IPatientReqDetailsTabs {
    tab_action_details?: IPatientReqDetailsTabDetails | undefined;
    tab_patient_details?: IPatientReqDetailsTabDetails | undefined;
    tab_Requisition_details?: IPatientReqDetailsTabDetails | undefined;
    tab_requisition_list?: IPatientReqDetailsTabDetails | undefined;
    tab_nav_details_tab?: IPatientReqDetailsTabDetails | undefined;
    tab_multiple_details_popup_tab?: IPatientReqDetailsTabDetails | undefined;
    tab_common_subheader_button?: IPatientReqDetailsTabDetails | undefined;
    tab_medicine_requisition?: IPatientReqDetailsTabDetails | undefined;
    tab_medicine_return_requisition?: IPatientReqDetailsTabDetails | undefined;
    tab_store_requisition_list?:IPatientReqDetailsTabDetails | undefined;
    tab_store_Requisition_details?:IPatientReqDetailsTabDetails | undefined;
    tab_department_details?:IPatientReqDetailsTabDetails | undefined;





}
export interface IPatientReqDetailsColumnDetails {
    // action
    btn_new?: ISegmentColumnValue;
    btn_save?: ISegmentColumnValue;
    btn_print?: ISegmentColumnValue;
    // reqisition_column
    ddl_product_category_id?: ISegmentColumnValue;
    ddl_department_id?: ISegmentColumnValue;
    ddl_doctor_id?: ISegmentColumnValue;
    atc_item_name?: ISegmentColumnValue;
    ddl_request_to_id?: ISegmentColumnValue;
    txt_quantity?: ISegmentColumnValue;
    txt_notes?: ISegmentColumnValue;
    btn_add?: ISegmentColumnValue;
    ddl_sort_by?: ISegmentColumnValue;
    lbl_chip?: ISegmentColumnValue;
    lbl_total_qty?: ISegmentColumnValue;
    lbl_fullfilled?: ISegmentColumnValue;
    ddl_uom?: ISegmentColumnValue;
    txt_price?: ISegmentColumnValue;

    // requisition_list
    lbl_chk_box?: ISegmentColumnValue;
    lbl_sl_no?: ISegmentColumnValue;
    lbl_department?: ISegmentColumnValue;
    lbl_item_name?: ISegmentColumnValue;
    lbl_doctor?: ISegmentColumnValue;
    lbl_request_to?: ISegmentColumnValue;
    lbl_quantity?: ISegmentColumnValue;
    lbl_fullfilled_qty?: ISegmentColumnValue;
    lbl_notes?: ISegmentColumnValue;
    lbl_action?: ISegmentColumnValue;
    lbl_price?: ISegmentColumnValue;

    // navigator
    txt_search_key?: ISegmentColumnValue;
    ddl_status?: ISegmentColumnValue;
    btn_search?: ISegmentColumnValue;
    btn_clear?: ISegmentColumnValue;
    dt_from_date?: ISegmentColumnValue;
    dt_to_date?: ISegmentColumnValue;
    // MultipleDataEntry
    ddl_bill_caterory_group_id?: ISegmentColumnValue;
    ddl_bill_caterory_id?: ISegmentColumnValue;
    ddl_test_category_id?: ISegmentColumnValue;
    swt_selection_mode?: ISegmentColumnValue;
    atc_referral_to_location_id?: ISegmentColumnValue;
    txt_filter?: ISegmentColumnValue;
    lbl_selected_item?: ISegmentColumnValue;
    btn_clear_all?: ISegmentColumnValue;
    btn_multi_close?: ISegmentColumnValue;
    btn_multi_submit?: ISegmentColumnValue;
       tgl_btn_patient_type?: ISegmentColumnValue;
       atc_search_result?: ISegmentColumnValue;
       ddl_reference_type_code?: ISegmentColumnValue;
lbl_tab_list ?: ISegmentColumnValue;
lbl_sl_number?: ISegmentColumnValue;
  lbl_bill_details?: ISegmentColumnValue;
  lbl_Item_Details?: ISegmentColumnValue;
  lbl_uom?: ISegmentColumnValue;
  lbl_qty?: ISegmentColumnValue;
  lbl_mrp?: ISegmentColumnValue;
  lbl_rem_qty?: ISegmentColumnValue;
  lbl_rrtn_qty?: ISegmentColumnValue;
  lbl_rtnd_qty?: ISegmentColumnValue;
  lbl_con_qty?: ISegmentColumnValue;
  lbl_batch?: ISegmentColumnValue;
  lbl_Exp?: ISegmentColumnValue;
  lbl_line_id?: ISegmentColumnValue;
ddl_req_by_id ?: ISegmentColumnValue;


}
export type IPatientReqDetailsTabDetails = {
    columns?: IPatientReqDetailsColumnDetails
} & ISegmentTabs;


export interface IRequisitionItemWithUom {
    department_group_id: number;
    department_name: any;
    price_drive: any;
    id?: number;
    item_id: number ;
    item_name: string ;
    item_description: string | undefined | null;
    uom_list: IItemUomList[]
    uom_conversion_allowed: string | undefined | null;
    item_type: string | undefined | null;
    stockable_item: string | undefined | null;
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
    department_code: string | undefined | null;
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
    doctor_appointment_required: string | undefined | null;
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
    is_ipd_saleable: string | undefined | null;
    is_opd_saleable: string | undefined | null;
    is_checked: boolean;
    reference_id?: string;
    requisition_id?: number;
    ddl_product_category_id?: number;
    ddl_department_id?: number | null;
    ddl_doctor_id?: number | null;
    // atc_item_name: Iitems;
    atc_item_name?: IBillingItemWithUom | null;
    ddl_request_to_id?: number | null | string;
    txt_quantity?: string | number | readonly string[];
    txt_notes?: string;
    ddl_department_name?: string;
    ddl_doctor_name: string;
    ddl_sort_by?: string;
    chk_name?: boolean
    bg_color?: string;
    txt_fullfilled_quantity?: number | null;
    added_date_time?: Date | null;
    txt_price?:number |null
}


export interface IhcsItemWithUom {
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
}

export interface IItemUomList {
    uom_id: number;
    uom_code: string;
    uom_desc: string;
    display_name: string;
    sequence_no: number;
    is_primary: boolean | number;
}
export interface IStatus {
    id: number;
    value: string;
    valuecolor: string;
    color_name: string | null;
    code: string;
    sequence_number: number;
    numerical_value: number | null;
}

export interface IMultipleItemRow {
  department_id?: number;
  department_group_id?: number;
  department_name?: string;
  item_id?: number;
  item_name?: string;
  doctor?: IEmployees1 | null;
  employee_option?: IEmployees1[] | null;
  uom_id?: number | null;
  quantity?: number | string | null;
  doctor_visit_id?: number | null;
  notes?: string | null;
  appointment_date?: Date | string | null;
  appointment_type?: string | null;
  price_details?: IGetBillingPriceListDetailsEP | null;
  discount_type?: string | null;
  price_drive?: string | null;
  discount_value?: number | string | null;
  slot_details?: IGetDoctorVisitTimeEP[];
  item_list: IBillingItemWithUom[];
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
  tax_amount?: number;
  payable_amount: number | string;
  batch_number: string;
  expiry_date: Date | string;
  added_date_time: Date;
  brand_name?: string;
  item_dicount_list?: IItemDiscount[] | IItemDiscountRow[];
  ref_id?: string;
  dt_service_start_on?: string;
  dt_service_end_on?: string;
  patient_visit_type: string | null;
  is_multiple_discount?: boolean;
  appointment_details?: IAppointmentDetails;
  doctor_full_fee_flag?:string | null;
  ddl_uom_id?:number | null;
  doctor_visit_id?:number | null;
  package_id?:number | null;
  credit_memo_line_id?:number | null;
  internal_requisition_line_id?:number | null;
  dt_appointemnt_date?: Date | string | null;
}

export interface IItemDiscount {
  discount_type_id: number;
  discount_type: string;
  discount_percent?: number;
  discount_amount?: number;
}

export interface IItemDiscountRow {
  id: number;
  code: string;
  value: string;
  discount_percent?: number;
  discount_amount?: number;
  
}

export interface IAppointmentDetails {
  token_number: string;
  calendar_value_id: number;
  appointment_date: string;
  calendar_status: string;
  doctor_visit_id: number;
}