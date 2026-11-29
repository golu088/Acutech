import { ISegmentColumnValue, ISegmentTabs } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/ISYM_FormsRulesWEB";

export interface IBmsBillFormTab {
  column_form_rule_id?: number | null | undefined;
  form_name?: string | null | undefined;
  display_name?: string | null | undefined;
  tab_filter_section?: IBmsFilterFilterTabDetails;
  tab_billing_details?: IBmsBillDetailsTabDetails;
  tab_billing_items?: IBmsBillingItemsTabDetails;
  tab_bill_details?: IBmsBillDetailsItemsTabDetails;
  tab_new_registration?: IBmsNewRegTabDetails;
  tab_requisition_details?: IBmsRequisDetailsTabDetails;
  tab_requisition_return_details?: IBmsReqReturnDetailsTabDetails;
  tab_cr_with?: IBmsCrWithTabDetails;
  tab_cr_without?: IBmsCrWithoutTabDetails;
  tab_multiple_entry?: IBmsMultipleEntryTabDetails;
}


export type IBmsFilterFilterTabDetails = {
  columns?: IBmsBillFilterTabColumnDetails;
} & ISegmentTabs;

export type IBmsBillDetailsTabDetails = {
  columns?: IBmsBillingDetailsColumnDetails;
} & ISegmentTabs;

export type IBmsBillingItemsTabDetails = {
  columns?: IBmsBillingItemsColumnDetails;
} & ISegmentTabs;

export type IBmsBillDetailsItemsTabDetails = {
  columns?: IBmsBillDetailsColumnDetails;
} & ISegmentTabs;

export type IBmsNewRegTabDetails = {
  columns?: IBmsNewRegColumnDetails;
} & ISegmentTabs;

export type IBmsRequisDetailsTabDetails = {
  columns?: IBmsReqDetailsColumnDetails;
} & ISegmentTabs;

export type IBmsReqReturnDetailsTabDetails = {
  columns?: IBmsReqReturnDetailsColDetails;
} & ISegmentTabs;

export type IBmsCrWithTabDetails = {
  columns?: IBmsBillCrWithColumnDetails;
} & ISegmentTabs;

export type IBmsCrWithoutTabDetails = {
  columns?: IBmsBillCrWithoutColDetails;
} & ISegmentTabs;

export type IBmsMultipleEntryTabDetails = {
  columns?: IBmsBillMultiEntryColDetails;
} & ISegmentTabs;


export interface IBmsBillFilterTabColumnDetails {
  ddl_bill_type?: ISegmentColumnValue;
  ddl_reg_type?: ISegmentColumnValue;
  ddl_cr_ref_type?: ISegmentColumnValue;
  atc_search_result?: ISegmentColumnValue;
}

export interface IBmsBillingDetailsColumnDetails {
  txt_invoice_number?: ISegmentColumnValue;
  dt_billing_date_time?: ISegmentColumnValue;
  ddl_primary_refer_type_by_id?: ISegmentColumnValue;
  ddl_primary_referred_by?: ISegmentColumnValue;
  ddl_secondary_refer_type_by_id?: ISegmentColumnValue;
  ddl_secondary_referred_by?: ISegmentColumnValue;
  atc_consultant?: ISegmentColumnValue;
  ddl_department_id?: ISegmentColumnValue;
  ddl_sponser_type_id?: ISegmentColumnValue;
  ddl_customer_id?: ISegmentColumnValue;
  ddl_tpa_id?: ISegmentColumnValue;
  ddl_price_list?: ISegmentColumnValue;
}

export interface IBmsBillingItemsColumnDetails {
  ddl_bill_cate_group_id?: ISegmentColumnValue;
  ddl_bill_caterory_id?: ISegmentColumnValue;
  lib_item_name?: ISegmentColumnValue;
  ddl_employee_id?: ISegmentColumnValue;
  ddl_uom?: ISegmentColumnValue;
  txt_quantity?: ISegmentColumnValue;
  txt_price?: ISegmentColumnValue;
  ddl_batch?: ISegmentColumnValue;
  txt_discount_value?: ISegmentColumnValue;
  ddl_discount_type?: ISegmentColumnValue;
  txt_tax_value?: ISegmentColumnValue;
  ddl_tax_type?: ISegmentColumnValue;
  txt_appointemnt_date?: ISegmentColumnValue;
  txt_appointemnt_type?: ISegmentColumnValue;
  dt_service_end_on?: ISegmentColumnValue;
  dt_service_start_on?: ISegmentColumnValue;
  txt_notes?: ISegmentColumnValue;
  ddl_sort_by?: ISegmentColumnValue;
  lbl_mrp?: ISegmentColumnValue;
  lbl_exp_date?: ISegmentColumnValue;
  lbl_total_qty?: ISegmentColumnValue;
  lbl_batch_qty?: ISegmentColumnValue;
  btn_add?: ISegmentColumnValue;
  btn_multiple_items?: ISegmentColumnValue;
  lbl_department?: ISegmentColumnValue;
  lbl_item?: ISegmentColumnValue;
  lbl_employee_name?: ISegmentColumnValue;
  lbl_uom?: ISegmentColumnValue;
  lbl_quantity?: ISegmentColumnValue;
  lbl_price?: ISegmentColumnValue;
  lbl_line_amount?: ISegmentColumnValue;
  lbl_discount_precentage?: ISegmentColumnValue;
  lbl_discount_amount?: ISegmentColumnValue;
  lbl_tax_percentage?: ISegmentColumnValue;
  lbl_tax_amount?: ISegmentColumnValue;
  lbl_payable_amount?: ISegmentColumnValue;
  lbl_service?: ISegmentColumnValue;
  lbl_batch_number?: ISegmentColumnValue;
  lbl_expiry_date?: ISegmentColumnValue;
  lbl_serial_number?: ISegmentColumnValue;
  lbl_action?: ISegmentColumnValue;
  lbl_brand_name?: ISegmentColumnValue;
  ddl_billing_frequency_uom_id?: ISegmentColumnValue;
  ddl_service_in_new_line?: ISegmentColumnValue;
}

export interface IBmsBillDetailsColumnDetails {
   txt_discount_value?: ISegmentColumnValue;
  btn_multi_discount?: ISegmentColumnValue;
  ddl_discount_type?: ISegmentColumnValue;
  txt_tax_value?: ISegmentColumnValue;
  ddl_tax_type?: ISegmentColumnValue;
  txt_charge_value?: ISegmentColumnValue;
  ddl_charge_type?: ISegmentColumnValue;
  ddl_deposite_to?: ISegmentColumnValue;
  ddl_payment_mode?: ISegmentColumnValue;
  lbl_total_amt?: ISegmentColumnValue;
  lbl_total_disc?: ISegmentColumnValue;
  lbl_item_discount?: ISegmentColumnValue;
  lbl_mou_discount?: ISegmentColumnValue;
  lbl_disallow_discount?: ISegmentColumnValue;
  lbl_header_discount?: ISegmentColumnValue;
  lbl_org_discount?: ISegmentColumnValue;
  lbl_payable_amt?: ISegmentColumnValue;
  lbl_ro?: ISegmentColumnValue;
  lbl_tax_plus?: ISegmentColumnValue;
  lbl_after_discount?: ISegmentColumnValue;
  lbl_charge_plus?: ISegmentColumnValue;
  lbl_billing_amt?: ISegmentColumnValue;
  lbl_return_amt?: ISegmentColumnValue;
  lbl_paid_amt?: ISegmentColumnValue;
  lbl_dues_amt?: ISegmentColumnValue;
  btn_receipt_return_details?: ISegmentColumnValue;
  btn_view_bill?: ISegmentColumnValue;
  txt_payment_received?: ISegmentColumnValue;
  btn_add_discount?: ISegmentColumnValue;
  btn_add_pament_mode?: ISegmentColumnValue;
}

export interface IBmsNewRegColumnDetails {
  txt_first_name?: ISegmentColumnValue;
  txt_middle_name?: ISegmentColumnValue;
  txt_last_name?: ISegmentColumnValue;
  dt_date_of_birth?: ISegmentColumnValue;
  ddl_gender_id?: ISegmentColumnValue;
  txt_father_name?: ISegmentColumnValue;
  ddl_father_salutation_id?: ISegmentColumnValue;
  ddl_salutation_id?: ISegmentColumnValue;
  txt_spouse_name?: ISegmentColumnValue;
  ddl_spouse_salutation_id?: ISegmentColumnValue;
  dt_mobile_no?: ISegmentColumnValue;
  txt_patient_email?: ISegmentColumnValue;
  img_profile_image?: ISegmentColumnValue;
  txt_location_name?: ISegmentColumnValue;
  txt_address1?: ISegmentColumnValue;
  txt_address2?: ISegmentColumnValue;
  txt_address3?: ISegmentColumnValue;
  txt_landmark?: ISegmentColumnValue;
  ddl_country_id?: ISegmentColumnValue;
  ddl_state_id?: ISegmentColumnValue;
  ddl_district_id?: ISegmentColumnValue;
  ddl_city?: ISegmentColumnValue;
  txt_zip_code?: ISegmentColumnValue;
  ddl_address_type_id?: ISegmentColumnValue;
  btn_add_more_address?: ISegmentColumnValue;
  txt_address?: ISegmentColumnValue;
}

export interface IBmsReqDetailsColumnDetails {
  lbl_serial_number?: ISegmentColumnValue;
  lbl_department?: ISegmentColumnValue;
  lbl_itemName?: ISegmentColumnValue;
  lbl_doctor?: ISegmentColumnValue;
  lbl_qty?: ISegmentColumnValue;
  lbl_uom?: ISegmentColumnValue;
  lbl_price?: ISegmentColumnValue;
  lbl_lineAmt?: ISegmentColumnValue;
  lbl_batchNo?: ISegmentColumnValue;
  lbl_expDate?: ISegmentColumnValue;
  lbl_exclude?: ISegmentColumnValue;
  btn_actions?: ISegmentColumnValue;
  lbl_req_qty?: ISegmentColumnValue;
  lbl_fulfill_qty?: ISegmentColumnValue;
}

export interface IBmsReqReturnDetailsColDetails {
  lbl_sl_no?: ISegmentColumnValue;
  lbl_bill_no?: ISegmentColumnValue;
  lbl_bill_date?: ISegmentColumnValue;
  lbl_department?: ISegmentColumnValue;
  lbl_item_name?: ISegmentColumnValue;
  lbl_uom_name?: ISegmentColumnValue;
  lbl_qty?: ISegmentColumnValue;
  lbl_price_incl_tax?: ISegmentColumnValue;
  lbl_batch_no?: ISegmentColumnValue;
  lbl_exp?: ISegmentColumnValue;
  lbl_org_batch_no?: ISegmentColumnValue;
}

export interface IBmsBillCrWithColumnDetails {
  lbl_sr_no?: ISegmentColumnValue;
  lbl_is_selected?: ISegmentColumnValue;
  lbl_billing_date?: ISegmentColumnValue;
  lbl_temp_bill_no?: ISegmentColumnValue;
  lbl_bill_no?: ISegmentColumnValue;
  lbl_department?: ISegmentColumnValue;
  lbl_item_name?: ISegmentColumnValue;
  lbl_quantity?: ISegmentColumnValue;
  lbl_uom?: ISegmentColumnValue;
  lbl_price?: ISegmentColumnValue;
  lbl_batch_no?: ISegmentColumnValue;
  lbl_expiry?: ISegmentColumnValue;
  lbl_remain_qty?: ISegmentColumnValue;
  lbl_return_qty?: ISegmentColumnValue;
  txt_return_remarks?: ISegmentColumnValue;
  txt_filter?: ISegmentColumnValue;
}

export interface IBmsBillCrWithoutColDetails {
  lbl_department?: ISegmentColumnValue;
  lbl_item_name?: ISegmentColumnValue;
  lbl_uom_name?: ISegmentColumnValue;
  lbl_price_incl_tax?: ISegmentColumnValue;
  lbl_qty?: ISegmentColumnValue;
  lbl_tax_percent?: ISegmentColumnValue;
  lbl_unit_price?: ISegmentColumnValue;
  lbl_unit_tax_amount?: ISegmentColumnValue;
  lbl_line_amount?: ISegmentColumnValue;
  lbl_total_tax?: ISegmentColumnValue;
  lbl_batch_no?: ISegmentColumnValue;
  lbl_exp?: ISegmentColumnValue;
  lbl_total_line_amount?: ISegmentColumnValue;
  lbl_actions?: ISegmentColumnValue;
  ddl_department_group?: ISegmentColumnValue;
  ddl_department?: ISegmentColumnValue;
  lib_item?: ISegmentColumnValue;
  txt_quantity?: ISegmentColumnValue;
  txt_price?: ISegmentColumnValue;
  ddl_tax_type?: ISegmentColumnValue;
  btn_add_update?: ISegmentColumnValue;
  txt_batch?: ISegmentColumnValue;
  dt_expiry_date?: ISegmentColumnValue;
  txt_return_remarks?: ISegmentColumnValue;
  txt_filter?: ISegmentColumnValue;
  lbl_serial_number?: ISegmentColumnValue;
}

export interface IBmsBillMultiEntryColDetails {
  ddl_bill_caterory_group_id?: ISegmentColumnValue;
  ddl_bill_caterory_id?: ISegmentColumnValue;
  ddl_test_category_id?: ISegmentColumnValue;
  atc_referral_to_location_id?: ISegmentColumnValue;
  txt_filter?: ISegmentColumnValue;
  lib_table?: ISegmentColumnValue;
}
