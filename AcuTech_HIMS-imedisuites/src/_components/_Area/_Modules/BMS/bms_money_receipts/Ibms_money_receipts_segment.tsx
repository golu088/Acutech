import { ISegmentColumnValue, ISegmentTabs } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/ISYM_FormsRulesWEB";

export interface IMoneyReceiptFormTabs {
    tab_money_receipts_action_container?: IMoneyReceiptFormTabDetails | undefined
    tab_patient_template?: IMoneyReceiptFormTabDetails | undefined;
    tab_ad_booking_template?: IMoneyReceiptFormTabDetails | undefined;
    tab_casualty_template?: IMoneyReceiptFormTabDetails | undefined;
    tab_services_template?: IMoneyReceiptFormTabDetails | undefined;
    tab_bill_details?: IMoneyReceiptFormTabDetails | undefined;
    tab_money_receipts_and_payment_return?: IMoneyReceiptFormTabDetails | undefined;
    tab_reciept_details?: IMoneyReceiptFormTabDetails | undefined;
    tab_return_details?: IMoneyReceiptFormTabDetails | undefined;
    tab_reconcile_transaction?: IMoneyReceiptFormTabDetails | undefined;
    tab_payment_details?: IMoneyReceiptFormTabDetails | undefined;
    tab_patient_sponsor_master_details?: IMoneyReceiptFormTabDetails | undefined;
    tab_payment_details_new?: IMoneyReceiptFormTabDetails | undefined;
}

export interface IMoneyReceiptFormColumnDetails {
    tgl_receipt_type?: ISegmentColumnValue;
    btn_opd?: ISegmentColumnValue;
    btn_ipd?: ISegmentColumnValue;
    btn_reg?: ISegmentColumnValue;
    btn_adv_booking?: ISegmentColumnValue;
    btn_casualty?: ISegmentColumnValue;
    btn_services?: ISegmentColumnValue;
    ddl_opd_transaction_type?: ISegmentColumnValue;
    ddl_ipd_transaction_type?: ISegmentColumnValue
    ddl_reg_transaction_type?: ISegmentColumnValue;
    ddl_adv_Booking_transaction_type?: ISegmentColumnValue;
    ddl_casualty_transaction_type?: ISegmentColumnValue;
    ddl_services_transaction_type?: ISegmentColumnValue;
    txt_search_key?: ISegmentColumnValue;
    btn_search?: ISegmentColumnValue;
    btn_cancel?: ISegmentColumnValue;
    txt_internal_remark?: ISegmentColumnValue;
    txt_remark?: ISegmentColumnValue;
    ddl_mark_payment_status?: ISegmentColumnValue;
    btn_dismiss?: ISegmentColumnValue;
    btn_ok?: ISegmentColumnValue;
    lbl_request_no?: ISegmentColumnValue;
    lbl_verification_no?: ISegmentColumnValue;
    lbl_transaction_type?: ISegmentColumnValue;
    lbl_transaction_no?: ISegmentColumnValue;
    lbl_transaction_date?: ISegmentColumnValue;
    lbl_registration_no?: ISegmentColumnValue;
    lbl_admission_no?: ISegmentColumnValue;
    lbl_request_date?: ISegmentColumnValue;
    lbl_bill_no?: ISegmentColumnValue;
    lbl_patient_name?: ISegmentColumnValue
    lbl_mode?: ISegmentColumnValue;
    lbl_required_duration?: ISegmentColumnValue;
    lbl_deposite_to?: ISegmentColumnValue;
    lbl_amount?: ISegmentColumnValue;
    lbl_billing_amount?: ISegmentColumnValue;
    lbl_paid_amount?: ISegmentColumnValue;
    lbl_dues_amount?: ISegmentColumnValue;
    lbl_narration?: ISegmentColumnValue;
    lbl_narration_desc?: ISegmentColumnValue;
    lbl_discount_amount?: ISegmentColumnValue;
    lbl_payable_amount?: ISegmentColumnValue;
    lbl_service_availed?: ISegmentColumnValue;
    lbl_remaining_amount?: ISegmentColumnValue;
    lbl_charge_amount?: ISegmentColumnValue;
    lbl_sl_no?: ISegmentColumnValue;
    lbl_receipt_mode?: ISegmentColumnValue
    lbl_receipt_date?: ISegmentColumnValue;
    lbl_receipt_no?: ISegmentColumnValue;
    lbl_receipt_amount?: ISegmentColumnValue;
    lbl_utr_cheq?: ISegmentColumnValue;
    lbl_receipt_deposite_to?: ISegmentColumnValue;
    lbl_paid_by?: ISegmentColumnValue;
    lbl_status?: ISegmentColumnValue;
    lbl_view?: ISegmentColumnValue;
    lbl_return_sl_no?: ISegmentColumnValue;
    lbl_return_date?: ISegmentColumnValue;
    lbl_return_no?: ISegmentColumnValue;
    lbl_return_amount?: ISegmentColumnValue;
    lbl_return_utr_cheq?: ISegmentColumnValue;
    lbl_return_deposite_to?: ISegmentColumnValue;
    lbl_return_to?: ISegmentColumnValue;
    lbl_return_status?: ISegmentColumnValue;
    lbl_return_view?: ISegmentColumnValue;
    tgl_settle?: ISegmentColumnValue;
    btn_settle_with_transaction?: ISegmentColumnValue;
    btn_unsettle_bill?: ISegmentColumnValue;
    ddl_bill_item_departement?: ISegmentColumnValue;
    dt_bill_from_date?: ISegmentColumnValue;
    dt_bill_to_date?: ISegmentColumnValue;
    txt_reconsile_search?: ISegmentColumnValue;
    btn_reconsile_search?: ISegmentColumnValue;
    btn_auto_calculate?: ISegmentColumnValue;
    btn_calculate_against_existing_value?: ISegmentColumnValue;
    btn_clear_all?: ISegmentColumnValue;
    lbl_settled_amount?: ISegmentColumnValue;
    lbl_balance_amount?: ISegmentColumnValue;
    lbl_reconcile_sl_no?: ISegmentColumnValue;
    lbl_bill_date?: ISegmentColumnValue;
    lbl_reconcile_bill_no?: ISegmentColumnValue;
    lbl_item_name?: ISegmentColumnValue;
    lbl_total_payable_amount?: ISegmentColumnValue;
    lbl_reconcile_paid_amount?: ISegmentColumnValue;
    lbl_reconcile_dues_amount?: ISegmentColumnValue;
    lbl_reconcile_payable_amount?: ISegmentColumnValue;
    lbl_settle_amount?: ISegmentColumnValue;
    txt_received_amount?: ISegmentColumnValue;
    dt_received_date?: ISegmentColumnValue;
    txt_payment_remark?: ISegmentColumnValue;
    btn_proceed?: ISegmentColumnValue;
    ddl_deposite_to?: ISegmentColumnValue;
    swt_narration?: ISegmentColumnValue;
    txt_narration_des?: ISegmentColumnValue;
    tgl_reconcile_mode?: ISegmentColumnValue;
    btn_auto?: ISegmentColumnValue;
    btn_custom?: ISegmentColumnValue;
    btn_pay?: ISegmentColumnValue;
    txt_bank_name?: ISegmentColumnValue;
    txt_transaction_number?: ISegmentColumnValue;
    txt_card_number?: ISegmentColumnValue;
    dt_expiry_date?: ISegmentColumnValue;
    txt_cheque_bank_name?: ISegmentColumnValue;
    txt_bank_branch_name?: ISegmentColumnValue;
    txt_cheque_number?: ISegmentColumnValue;
    dt_cheque_date?: ISegmentColumnValue;
    txt_upi_id?: ISegmentColumnValue;
    txt_upi_transaction_number?: ISegmentColumnValue;
    txt_draft_bank_name?: ISegmentColumnValue;
    txt_draft_bank_branch_name?: ISegmentColumnValue;
    txt_demand_draft_number?: ISegmentColumnValue;
    dt_demand_draft_date?: ISegmentColumnValue;
    btn_save?: ISegmentColumnValue;
    txt_authorized_bill_amt?: ISegmentColumnValue;
    tgl_recipt_mode?: ISegmentColumnValue;
    ddl_pos_terminal?: ISegmentColumnValue;
    ddl_payment_getway?: ISegmentColumnValue;
    ddl_mode_type?: ISegmentColumnValue
    txt_branch_name?: ISegmentColumnValue;
    txt_amount?: ISegmentColumnValue
    txt_billing_amount?: ISegmentColumnValue
    txt_paid_amount?: ISegmentColumnValue
    txt_dues_amount?: ISegmentColumnValue
    ddl_deposite_to_id?: ISegmentColumnValue


}
export type IMoneyReceiptFormTabDetails = {
    columns?: IMoneyReceiptFormColumnDetails

} & ISegmentTabs;

