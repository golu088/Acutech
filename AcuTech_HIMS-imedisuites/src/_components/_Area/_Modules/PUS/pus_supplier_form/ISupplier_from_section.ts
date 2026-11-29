import { ISegmentColumnValue, ISegmentTabs } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/ISYM_FormsRulesWEB";

export interface ISupplierFormTabs {
    tab_supplier_subheader?: ISupplierFormTabDetails | undefined
    tab_supplier_basic_info?: ISupplierFormTabDetails | undefined;
    tab_supplier_aditional_info?: ISupplierFormTabDetails | undefined;
    tab_supplier_location_info?: ISupplierFormTabDetails | undefined;
}

export interface ISupplierFormColumnDetails {
    txt_supplier_name?: ISegmentColumnValue;
    txt_supplier_code?: ISegmentColumnValue;
    txt_supplier_display_name?: ISegmentColumnValue;
    txt_supplier_number?: ISegmentColumnValue;
    ddl_supplier_type_id?: ISegmentColumnValue;
    swt_status?: ISegmentColumnValue;
    txt_description?: ISegmentColumnValue;
    txt_no_of_employee?: ISegmentColumnValue;
    dt_year_of_establishment?: ISegmentColumnValue;
    txt_revenue?: ISegmentColumnValue;
    txt_original_system_reference?: ISegmentColumnValue;
    txt_supplier_reference_number?: ISegmentColumnValue;
    txt_url?: ISegmentColumnValue;
    ddl_related_customer_name_id?: ISegmentColumnValue;
    ddl_related_employee_name_id?: ISegmentColumnValue;
    ddl_parent_supplier_name_id?: ISegmentColumnValue;
    txt_bussiness_details?: ISegmentColumnValue;
    atc_commodity?: ISegmentColumnValue;
    lbl_description?: ISegmentColumnValue,
    lbl_statistics?: ISegmentColumnValue,
    lbl_business_details?: ISegmentColumnValue,
    lbl_references?: ISegmentColumnValue,
    lbl_relations?: ISegmentColumnValue,
    lbl_commodity?: ISegmentColumnValue,
    lbl_address?: ISegmentColumnValue,
    lbl_terms_conditions?: ISegmentColumnValue,
    lbl_contact_info?: ISegmentColumnValue,
    lbl_Bank_details?: ISegmentColumnValue,
    lbl_accounts?: ISegmentColumnValue,
    lbl_tax?: ISegmentColumnValue,
    lbl_purchasing?: ISegmentColumnValue,
    lbl_payment?: ISegmentColumnValue,
    lbl_receipt?: ISegmentColumnValue,
    lbl_terms?: ISegmentColumnValue,
    lbl_field_label?: ISegmentColumnValue,
    lbl_field_description?: ISegmentColumnValue,
    lbl_field_status?: ISegmentColumnValue,
    ddl_country_id?: ISegmentColumnValue;
    ddl_state_id?: ISegmentColumnValue;
    ddl_district_id?: ISegmentColumnValue;
    ddl_location_city_id?: ISegmentColumnValue;
    txt_location_zip?: ISegmentColumnValue;
    txt_address_line_one?: ISegmentColumnValue;
    txt_address_line_two?: ISegmentColumnValue;
    txt_address_line_three?: ISegmentColumnValue;
    txt_address_line_four?: ISegmentColumnValue;
    txt_location_reference?: ISegmentColumnValue;
    txt_location_name?: ISegmentColumnValue;
    txt_location_url?: ISegmentColumnValue;
    swt_is_primary?: ISegmentColumnValue;
    swt_location_status?: ISegmentColumnValue;
    txt_gst?: ISegmentColumnValue;
    txt_authorized_name?: ISegmentColumnValue;
    txt_contact_number?: ISegmentColumnValue;
    atc_business_purpose?: ISegmentColumnValue;
    txt_location_description?: ISegmentColumnValue;
    txt_liability_account?: ISegmentColumnValue;
    txt_advance_account?: ISegmentColumnValue;
    txt_account_description?: ISegmentColumnValue;
    txt_tax_reg_no?: ISegmentColumnValue;
    ddl_payable_tax_code_id?: ISegmentColumnValue;
    txt_max_invoice_amount?: ISegmentColumnValue;
    txt_po_approval_minimum_amount?: ISegmentColumnValue;
    txt_max_po_amount_limit?: ISegmentColumnValue;
    ddl_default_ship_us_location_id?: ISegmentColumnValue;
    ddl_default_payment_us_location_id?: ISegmentColumnValue;
    swt_po_without_quotation?: ISegmentColumnValue;
    swt_po_approval_required?: ISegmentColumnValue;
    swt_blanket_po_is_allowed?: ISegmentColumnValue;
    swt_invoice_without_po?: ISegmentColumnValue;
    ddl_pay_group_id?: ISegmentColumnValue;
    ddl_payment_term_id?: ISegmentColumnValue;
    ddl_term_date_basis_id?: ISegmentColumnValue;
    ddl_default_payment_method_id?: ISegmentColumnValue;
    ddl_bank_charge_bearer_id?: ISegmentColumnValue;
    swt_advance_payment_allowed?: ISegmentColumnValue;
    swt_hold_payment_for_unmatched_invoice?: ISegmentColumnValue;
    swt_all_payment_hold_flag?: ISegmentColumnValue;
    txt_payment_hold_reason?: ISegmentColumnValue;
    ddl_invoice_match_option_id?: ISegmentColumnValue;
    txt_over_receipt?: ISegmentColumnValue;
    txt_over_receipt_days?: ISegmentColumnValue;
    txt_under_receipt?: ISegmentColumnValue;
    txt_under_receipt_days?: ISegmentColumnValue;
    txt_bank_account_name?: ISegmentColumnValue;
    txt_bank_account_number?: ISegmentColumnValue;
    ddl_bank_id?: ISegmentColumnValue;
    txt_bank_name?: ISegmentColumnValue;
    txt_bank_number?: ISegmentColumnValue;
    txt_upi_id?: ISegmentColumnValue;
    txt_ifsc_code?: ISegmentColumnValue;
    txt_bank_address_line1?: ISegmentColumnValue;
    txt_bank_address_line2?: ISegmentColumnValue;
    txt_branch_name?: ISegmentColumnValue;
    txt_branch_code?: ISegmentColumnValue;
    txt_routing_number?: ISegmentColumnValue;
    ddl_bank_details_country_id?: ISegmentColumnValue;
    ddl_bank_details_state_id?: ISegmentColumnValue;
    ddl_bank_details_district_id?: ISegmentColumnValue;
    ddl_bank_details_city_id?: ISegmentColumnValue;
    txt_bank_details_zip?: ISegmentColumnValue;
    swt_bank_details_status?: ISegmentColumnValue;
    txt_contact_name?: ISegmentColumnValue;
    txt_designation?: ISegmentColumnValue;
    txt_job_title?: ISegmentColumnValue;
    txt_role_description?: ISegmentColumnValue;
    txt_phone_number1?: ISegmentColumnValue;
    txt_phone_number2?: ISegmentColumnValue;
    txt_fax_number1?: ISegmentColumnValue;
    txt_fax_number2?: ISegmentColumnValue;
    txt_cell_number?: ISegmentColumnValue;
    txt_email?: ISegmentColumnValue;
    btn_contact_add?: ISegmentColumnValue;
    btn_contact_update?: ISegmentColumnValue;
    txt_swift_code?: ISegmentColumnValue;
    txt_micr_code?: ISegmentColumnValue;
    ddl_authorized_name_salutation_id?: ISegmentColumnValue;
    effective_from?: ISegmentColumnValue;
    txt_location?: ISegmentColumnValue;
    term_type?: ISegmentColumnValue;
}
export type ISupplierFormTabDetails = {
    columns?: ISupplierFormColumnDetails

} & ISegmentTabs;

