import { ISegmentColumnValue, ISegmentTabs } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/ISYM_FormsRulesWEB";

export interface IMoneyReceiptAdjustmentFormTabs {
    tab_money_receipt_adjustment_sponser_list?: IMoneyReceiptAdjustmentFormTabDetails | undefined
    tab_money_receipt_adjustment_sponser_bill_details?:IMoneyReceiptAdjustmentFormTabDetails|undefined
    tab_money_receipt_adjustment_sponser_receipt_return_details?: IMoneyReceiptAdjustmentFormTabDetails | undefined
    tab_money_receipt_adjustment_sponser_bill_settlement?: IMoneyReceiptAdjustmentFormTabDetails | undefined
    tab_money_receipt_adjustment_sponser_receipt_bill_details?: IMoneyReceiptAdjustmentFormTabDetails | undefined
    tab_money_receipt_adjustment_details?: IMoneyReceiptAdjustmentFormTabDetails | undefined
    tab_money_receipt_adjustment_patient_receipt_return_details?: IMoneyReceiptAdjustmentFormTabDetails | undefined
    tab_money_receipt_adjustment_patient_list?: IMoneyReceiptAdjustmentFormTabDetails | undefined
    tab_money_receipt_adjustment_patient_bill_details?: IMoneyReceiptAdjustmentFormTabDetails | undefined
    tab_money_receipt_adjustment_patient_bill_settlement?: IMoneyReceiptAdjustmentFormTabDetails | undefined
}

export interface IMoneyReceiptAdjustmentFormColumnDetails {
    dt_from_date?: ISegmentColumnValue;
    dt_to_date?:ISegmentColumnValue;
    txt_search_key?: ISegmentColumnValue;
    ddl_status?: ISegmentColumnValue;
    btn_search?: ISegmentColumnValue;
    lbl_sl_no?: ISegmentColumnValue;
    lbl_receipt_date?: ISegmentColumnValue;
    lbl_company_name?: ISegmentColumnValue;
    lbl_receipt_no?: ISegmentColumnValue;
    lbl_amount?: ISegmentColumnValue;
    tgl_ipd_opd?:ISegmentColumnValue;
    btn_ipd?:ISegmentColumnValue;
    btn_opd?:ISegmentColumnValue;
    tgl_single_bulk?:ISegmentColumnValue;
    btn_single?:ISegmentColumnValue;
    btn_bulk?:ISegmentColumnValue;
    swt_only_finalized?:ISegmentColumnValue;
    txt_bill_details_search?:ISegmentColumnValue;
    btn_bill_details_search?:ISegmentColumnValue;
    lbl_bill_details_sl_no?:ISegmentColumnValue;
    lbl_bill_date?:ISegmentColumnValue;
    lbl_bill_no?:ISegmentColumnValue;
    lbl_adm_no?:ISegmentColumnValue;
    lbl_patient_name?:ISegmentColumnValue;
    lbl_payable_amount?:ISegmentColumnValue;
    lbl_paid_amount?:ISegmentColumnValue;
    lbl_dues_amount?:ISegmentColumnValue;
    lbl_authorized_bill_amt?:ISegmentColumnValue;
    lbl_tds_amount?:ISegmentColumnValue;
    lbl_actual_received?:ISegmentColumnValue;
    lbl_disallow_amount?:ISegmentColumnValue;
    lbl_tax_on_tds_amt?:ISegmentColumnValue;
    lbl_adjust_amount?:ISegmentColumnValue;
    lbl_payment_date?:ISegmentColumnValue;
    lbl_payment_no?:ISegmentColumnValue;
    lbl_return_amount?:ISegmentColumnValue;
    dt_bill_date?:ISegmentColumnValue;
    txt_bill_no?:ISegmentColumnValue;
    txt_adm_no?:ISegmentColumnValue;
    txt_authorized_bill_amount?:ISegmentColumnValue;
    txt_tds?:ISegmentColumnValue;
    txt_tds_amount?:ISegmentColumnValue;
    txt_receipt_amount?:ISegmentColumnValue;
    txt_disallow_amount?:ISegmentColumnValue;
    txt_service_tax?:ISegmentColumnValue;
    txt_service_tax_amount?:ISegmentColumnValue;
    ddl_treate_disallow_amt_as?:ISegmentColumnValue;
    ddl_disallow_amount?:ISegmentColumnValue;
    txt_receipt_bill_details_search?:ISegmentColumnValue;
    btn_receipt_bill_details_search?:ISegmentColumnValue;
    lbl_receipt_bill_details_bill_no?:ISegmentColumnValue;
    lbl_receipt_bill_details_adm_no?:ISegmentColumnValue;
    lbl_paid?:ISegmentColumnValue;
    lbl_disallow?:ISegmentColumnValue;
    lbl_tds?:ISegmentColumnValue;
    lbl_tax_on_tds?:ISegmentColumnValue;
    lbl_print?:ISegmentColumnValue;
    txt_adjustment_details_search?:ISegmentColumnValue;
    btn_adjustment_details_search?:ISegmentColumnValue;
    lbl_adjustment_bill_no?:ISegmentColumnValue;
    lbl_adjust_bill_detail?:ISegmentColumnValue;
    lbl_adjustment_admission_no?:ISegmentColumnValue;
    lbl_adjustment_paid?:ISegmentColumnValue;
    lbl_patient_receipt_sl_no?:ISegmentColumnValue;
    lbl_patient_receipt_date?:ISegmentColumnValue;
    lbl_patient_receipt_no?:ISegmentColumnValue;
    lbl_patient_receipt_amt?:ISegmentColumnValue;
    lbl_patient_receipt_balance_amt?:ISegmentColumnValue;
    lbl_patient_payment_date?:ISegmentColumnValue;
    lbl_patient_payment_no?:ISegmentColumnValue;
    lbl_patient_return_amt?:ISegmentColumnValue;
    dt_patient_adjustment_list_from_date?:ISegmentColumnValue;
    dt_patient_adjustment_list_to_date?:ISegmentColumnValue;
    txt_balance_amt?:ISegmentColumnValue;
    txt_patient_adjustment_list_search?:ISegmentColumnValue;
    btn_patient_adjustment_list_search?:ISegmentColumnValue;
    lbl_patient_adjustment_list_sl_no?:ISegmentColumnValue;
    lbl_patient_adjustment_list_reg_no?:ISegmentColumnValue;
    lbl_patient_adjustment_list_patient_name?:ISegmentColumnValue;
    lbl_patient_adjustment_list_age_gender?:ISegmentColumnValue;
    lbl_patient_adjustment_list_balance_amt?:ISegmentColumnValue;
    tgl_patient_ipd_opd?:ISegmentColumnValue;
    tgl_patient_single_bulk?:ISegmentColumnValue;
    lbl_patient_bill_balance_amt?:ISegmentColumnValue;
    lbl_patient_sl_no?:ISegmentColumnValue;
    lbl_patient_bill_date?:ISegmentColumnValue;
    lbl_patient_bill_no?:ISegmentColumnValue;
    lbl_patient_admission_no?:ISegmentColumnValue;
    lbl_patient_bill_patient_name?:ISegmentColumnValue;
    lbl_patient_payable_amt?:ISegmentColumnValue;
    lbl_patient_paid_amt?:ISegmentColumnValue;
    lbl_patient_dues_amt?:ISegmentColumnValue;
    dt_patient_bill_date?:ISegmentColumnValue;
    txt_patient_amount_to_be_adjust?:ISegmentColumnValue;
    txt_patient_bill_no?:ISegmentColumnValue;
}
export type IMoneyReceiptAdjustmentFormTabDetails = {
    columns?: IMoneyReceiptAdjustmentFormColumnDetails

} & ISegmentTabs;

