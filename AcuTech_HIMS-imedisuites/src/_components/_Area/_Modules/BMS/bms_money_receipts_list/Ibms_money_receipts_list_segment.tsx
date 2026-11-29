import { ISegmentColumnValue, ISegmentTabs } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/ISYM_FormsRulesWEB";

export interface IMoneyReceiptListTabs {
    tab_money_receipt_list?: IMoneyReceiptListTabDetails | undefined
}

export interface IMoneyReceiptListColumnDetails {
    ddl_search_criteria?: ISegmentColumnValue
    dt_from_date?: ISegmentColumnValue
    dt_to_date?: ISegmentColumnValue
    ddl_pay_mode?: ISegmentColumnValue
    ddl_user_all?: ISegmentColumnValue
    txt_search_key?: ISegmentColumnValue
    btn_search?: ISegmentColumnValue
    btn_clear_all?: ISegmentColumnValue
    lbl_sl_no?: ISegmentColumnValue
    lbl_receipt_no?: ISegmentColumnValue
    lbl_date_time?: ISegmentColumnValue
    lbl_reg_no?: ISegmentColumnValue
    lbl_patient_name?: ISegmentColumnValue
    lbl_reference_no?: ISegmentColumnValue
    lbl_receipt_amount?: ISegmentColumnValue
    lbl_mode?: ISegmentColumnValue
    lbl_user?: ISegmentColumnValue
    btn_action?: ISegmentColumnValue
}
export type IMoneyReceiptListTabDetails = {
    columns?: IMoneyReceiptListColumnDetails

} & ISegmentTabs;

