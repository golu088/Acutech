import { ISegmentColumnValue, ISegmentTabs } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/ISYM_FormsRulesWEB";
export interface IOPDIPDFormTab {
    tab_action_container?: IOPDIPDFormTabDetails;
    tab_patient_template?: IOPDIPDFormTabDetails;
    tab_ipd_opd_department?: IOPDIPDFormTabDetails;
    tab_ipd_opd_item?: IOPDIPDFormTabDetails;
    tab_ipd_opd_bill_date?: IOPDIPDFormTabDetails;
    tab_ipd_bill_detail?: IOPDIPDFormTabDetails;
    tab_opd_bill_detail?: IOPDIPDFormTabDetails;
    tab_ipd_hims_bill_detail?: IOPDIPDFormTabDetails;
    tab_ipd_pharmacy_bill_detail?: IOPDIPDFormTabDetails;
    tab_ipd_opd_bill_detail?: IOPDIPDFormTabDetails;
    tab_bill_break_popup?: IOPDIPDFormTabDetails;

}
export type IOPDIPDFormTabDetails = {
    columns?: IOPDIPDColumnDetails;
} & ISegmentTabs;

export interface IOPDIPDColumnDetails {
    tgl_btn_bill_mode?: ISegmentColumnValue;
    tgl_btn_view_mode?: ISegmentColumnValue;
    btn_print?: ISegmentColumnValue;
    btn_item_wise_summary?: ISegmentColumnValue;
    btn_item_wise_rate_summary?: ISegmentColumnValue;
    btn_bill_summary?: ISegmentColumnValue;
    btn_bill_breakup?: ISegmentColumnValue;

    lbl_department_print?: ISegmentColumnValue;
    lbl_department_sl_no?: ISegmentColumnValue;
    lbl_department_code?: ISegmentColumnValue;
    lbl_department_scode?: ISegmentColumnValue;
    lbl_department_item_name?: ISegmentColumnValue;
    lbl_department_doc?: ISegmentColumnValue;
    lbl_department_mou_discount?: ISegmentColumnValue;
    lbl_department_action?: ISegmentColumnValue;
    lbl_department_quantity?: ISegmentColumnValue;
    lbl_department_amount?: ISegmentColumnValue;
    lbl_department_discount?: ISegmentColumnValue;
    lbl_department_billdate?: ISegmentColumnValue;

    lbl_item_print?: ISegmentColumnValue;
    lbl_item_sl_no?: ISegmentColumnValue;
    lbl_item_code?: ISegmentColumnValue;
    lbl_item_item_name?: ISegmentColumnValue;
    lbl_item_doc?: ISegmentColumnValue;
    lbl_item_mou_discount?: ISegmentColumnValue;
    lbl_item_action?: ISegmentColumnValue;
    lbl_item_quantity?: ISegmentColumnValue;
    lbl_item_amount?: ISegmentColumnValue;
    lbl_item_discount?: ISegmentColumnValue;
    lbl_item_billdate?: ISegmentColumnValue;

    lbl_date_print?: ISegmentColumnValue;
    lbl_date_sl_no?: ISegmentColumnValue;
    lbl_date_department?: ISegmentColumnValue;
    lbl_date_amount?: ISegmentColumnValue;
    lbl_date_item_name?: ISegmentColumnValue;
    lbl_date_doc?: ISegmentColumnValue;
    lbl_date_mou_discount?: ISegmentColumnValue;
    lbl_date_action?: ISegmentColumnValue;
    lbl_date_quantity?: ISegmentColumnValue;
    lbl_date_discount?: ISegmentColumnValue;

    lbl_department?: ISegmentColumnValue;
    lbl_ipd_varification_no?: ISegmentColumnValue;
    lbl_ipd_charges?: ISegmentColumnValue;
    lbl_ipd_refund_amount?: ISegmentColumnValue;
    lbl_ipd_mou_discount_amount?: ISegmentColumnValue;
    lbl_ipd_invoice_amount?: ISegmentColumnValue;
    lbl_ipd_taxes?: ISegmentColumnValue;
    lbl_ipd_mode?: ISegmentColumnValue;
    lbl_ipd_amount?: ISegmentColumnValue;
    lbl_ipd_billing_amount?: ISegmentColumnValue;
    lbl_ipd_paid_amount?: ISegmentColumnValue;
    lbl_ipd_dues_amount?: ISegmentColumnValue;
    lbl_ipd_narration?: ISegmentColumnValue;
    lbl_ipd_narration_desc?: ISegmentColumnValue;
    lbl_ipd_discount_amount?: ISegmentColumnValue;
    lbl_ipd_charge_amount?: ISegmentColumnValue;
    lbl_ipd_deposite_to?: ISegmentColumnValue;
    lbl_ipd_bill_no?: ISegmentColumnValue;

    lbl_opd_varification_no?: ISegmentColumnValue;
    lbl_opd_charges?: ISegmentColumnValue;
    lbl_opd_refund_amount?: ISegmentColumnValue;
    lbl_opd_mou_discount_amount?: ISegmentColumnValue;
    lbl_opd_invoice_amount?: ISegmentColumnValue;
    lbl_opd_taxes?: ISegmentColumnValue;
    lbl_opd_mode?: ISegmentColumnValue;
    lbl_opd_amount?: ISegmentColumnValue;
    lbl_opd_billing_amount?: ISegmentColumnValue;
    lbl_opd_paid_amount?: ISegmentColumnValue;
    lbl_opd_dues_amount?: ISegmentColumnValue;
    lbl_opd_narration?: ISegmentColumnValue;
    lbl_opd_narration_desc?: ISegmentColumnValue;
    lbl_opd_discount_amount?: ISegmentColumnValue;
    lbl_opd_charge_amount?: ISegmentColumnValue;
    lbl_opd_deposite_to?: ISegmentColumnValue;
    lbl_opd_bill_no?: ISegmentColumnValue;

    lbl_hims_charges?: ISegmentColumnValue;
    lbl_hims_refund_amount?: ISegmentColumnValue;
    lbl_hims_mou_discount_amount?: ISegmentColumnValue;
    lbl_hims_invoice_amount?: ISegmentColumnValue;
    lbl_hims_taxes?: ISegmentColumnValue;
    lbl_hims_billing_amount?: ISegmentColumnValue;
    lbl_hims_paid_amount?: ISegmentColumnValue;
    lbl_hims_dues_amount?: ISegmentColumnValue;
    lbl_hims_discount_amount?: ISegmentColumnValue;

    lbl_pharmacy_charges?: ISegmentColumnValue;
    lbl_pharmacy_refund_amount?: ISegmentColumnValue;
    lbl_pharmacy_mou_discount_amount?: ISegmentColumnValue;
    lbl_pharmacy_invoice_amount?: ISegmentColumnValue;
    lbl_pharmacy_taxes?: ISegmentColumnValue;
    lbl_pharmacy_billing_amount?: ISegmentColumnValue;
    lbl_pharmacy_paid_amount?: ISegmentColumnValue;
    lbl_pharmacy_dues_amount?: ISegmentColumnValue;
    lbl_pharmacy_discount_amount?: ISegmentColumnValue;

    lbl_ipd_opd_varification_no?: ISegmentColumnValue;
    lbl_ipd_opd_charges?: ISegmentColumnValue;
    lbl_ipd_opd_refund_amount?: ISegmentColumnValue;
    lbl_ipd_opd_mou_discount_amount?: ISegmentColumnValue;
    lbl_ipd_opd_invoice_amount?: ISegmentColumnValue;
    lbl_ipd_opd_taxes?: ISegmentColumnValue;
    lbl_ipd_opd_mode?: ISegmentColumnValue;
    lbl_ipd_opd_amount?: ISegmentColumnValue;
    lbl_ipd_opd_billing_amount?: ISegmentColumnValue;
    lbl_ipd_opd_paid_amount?: ISegmentColumnValue;
    lbl_ipd_opd_dues_amount?: ISegmentColumnValue;
    lbl_ipd_opd_narration?: ISegmentColumnValue;
    lbl_ipd_opd_narration_desc?: ISegmentColumnValue;
    lbl_ipd_opd_discount_amount?: ISegmentColumnValue;
    lbl_ipd_opd_charge_amount?: ISegmentColumnValue;
    lbl_ipd_opd_deposite_to?: ISegmentColumnValue;
    lbl_ipd_opd_bill_no?: ISegmentColumnValue;
    lbl_ipd_opd_total_amount?: ISegmentColumnValue;

    ddl_department_group_id?: ISegmentColumnValue;
    ddl_department_id?: ISegmentColumnValue;
    dt_from_date?: ISegmentColumnValue;
    dt_to_date?: ISegmentColumnValue;
    txt_search?: ISegmentColumnValue;
    btn_search?: ISegmentColumnValue;
    btn_clear?: ISegmentColumnValue;
    lbl_aggrid?: ISegmentColumnValue;
    btn_close?: ISegmentColumnValue;
    btn_submit?: ISegmentColumnValue;
    lbl_sl_no?: ISegmentColumnValue;
    lbl_departments?: ISegmentColumnValue;
    lbl_item?: ISegmentColumnValue;
    lbl_doctor?: ISegmentColumnValue;
    lbl_billing_date?: ISegmentColumnValue;
    lbl_service_date?: ISegmentColumnValue;
    lbl_price?: ISegmentColumnValue;
    lbl_unit_price?: ISegmentColumnValue;
    lbl_quantity?: ISegmentColumnValue;
    lbl_mou_discount?: ISegmentColumnValue;
    lbl_discount?: ISegmentColumnValue;
    lbl_tax?: ISegmentColumnValue;
    lbl_amount?: ISegmentColumnValue;

}