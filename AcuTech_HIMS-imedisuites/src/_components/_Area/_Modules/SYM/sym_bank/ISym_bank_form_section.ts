import { ISegmentColumnValue, ISegmentTabs } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/ISYM_FormsRulesWEB";

export interface IBankFormTabs {
    tab_bank?: IBankFormTabDetails | undefined
    tab_bank_acount?: IBankFormTabDetails | undefined;

}

export interface IBankAccountFormColumnDetails {
    btn_save?: ISegmentColumnValue;
    btn_new?: ISegmentColumnValue;
    btn_add_account?: ISegmentColumnValue;
    txt_account_info?: ISegmentColumnValue;
    txt_account_holder_name?: ISegmentColumnValue;
    txt_primary_account_holder_name?: ISegmentColumnValue;
    txt_secondary_account_holder_name?: ISegmentColumnValue;
    txt_account_number?: ISegmentColumnValue;
    txt_branch_name?: ISegmentColumnValue;
    txt_ifsc_code?: ISegmentColumnValue;
    txt_micr_code?: ISegmentColumnValue;
    txt_swift_code?: ISegmentColumnValue;
    txt_routing?: ISegmentColumnValue;
    txt_upi_number?: ISegmentColumnValue;
    ddl_account_type?: ISegmentColumnValue;
    txt_user_for?: ISegmentColumnValue;
    dt_opening_balance_date?: ISegmentColumnValue,
    txt_opening_balance_amount?: ISegmentColumnValue;
    txt_primary_signature?: ISegmentColumnValue;
    txt_secondary_signature?: ISegmentColumnValue;
    txt_contact_person_name?: ISegmentColumnValue;
    dt_clouser_date?: ISegmentColumnValue;
    txt_contact_number?: ISegmentColumnValue;
    txt_fax?: ISegmentColumnValue;
    txt_email_id?: ISegmentColumnValue;
    txt_bank_name?: ISegmentColumnValue;
    txt_bank_code?: ISegmentColumnValue;
    txt_bank_display_name?: ISegmentColumnValue;
    txt_bank_print_name?: ISegmentColumnValue;
    ddl_bank_type?: ISegmentColumnValue;
    txt_routing_number?: ISegmentColumnValue;
    txt_address_line_1?: ISegmentColumnValue;
    txt_address_line_2?: ISegmentColumnValue;
    ddl_bank_city?: ISegmentColumnValue;
    ddl_bank_state?: ISegmentColumnValue;
    ddl_bank_country?: ISegmentColumnValue;
    ddl_bank_district?: ISegmentColumnValue;
    txt_bank_pin_code?: ISegmentColumnValue;
    txt_account_discription?: ISegmentColumnValue;
    swt_status?: ISegmentColumnValue;
    account_details?: ISegmentColumnValue;

}
// export interface IBankFormColumnDetails {

// }
export type IBankFormTabDetails = {
    columns?: IBankAccountFormColumnDetails


} & ISegmentTabs;
// export type IBankFormTabDetails = {
//     columns?: IBankFormColumnDetails

// } & ISegmentTabs;

