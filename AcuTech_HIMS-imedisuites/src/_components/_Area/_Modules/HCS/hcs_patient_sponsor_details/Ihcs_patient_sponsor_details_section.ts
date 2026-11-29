import { ISegmentColumnValue, ISegmentTabs } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/ISYM_FormsRulesWEB";

export interface IPatientDetailsTabs {
    tab_patient_sponsor_master_details?: IPatientDetailsTabDetails | undefined;
    tab_patient_plan_details?: IPatientDetailsTabDetails | undefined;
    tab_patient_details_tab?: IPatientDetailsTabDetails | undefined;
    tab_patient_details?: IPatientDetailsTabDetails | undefined;
    tab_sponsor_details_template?: IPatientDetailsTabDetails | undefined;
    tab_patient_authorization_details?: IPatientDetailsTabDetails | undefined;
    tab_save_popup?: IPatientDetailsTabDetails | undefined;
    tab_sponsor_authorization_popup?: IPatientDetailsTabDetails | undefined;
    tab_receipt_details?: IPatientDetailsTabDetails | undefined;
    tab_return_details?: IPatientDetailsTabDetails | undefined;
}
export interface IPatientDetailsColumnDetails {
    ddl_type_id?: ISegmentColumnValue;
    ddl_sponsor_name_id?: ISegmentColumnValue;
    ddl_location_id?: ISegmentColumnValue;
    ddl_tpa_id?: ISegmentColumnValue;
    txt_type?: ISegmentColumnValue;
    txt_plan_no?: ISegmentColumnValue;
    txt_policy_no?: ISegmentColumnValue;
    txt_group_no?: ISegmentColumnValue;
    txt_id_no?: ISegmentColumnValue;
    txt_insrd_person?: ISegmentColumnValue;
    ddl_rel_with_patient_id?: ISegmentColumnValue;
    txt_pod_no?: ISegmentColumnValue;
    txt_phs_id?: ISegmentColumnValue;
    txt_ccn_no?: ISegmentColumnValue;
    txt_claim_no?: ISegmentColumnValue;
    txt_icard_no?: ISegmentColumnValue;
    dt_pod_date?: ISegmentColumnValue;
    lbl_authorized_amount?: ISegmentColumnValue;
    lbl_authorized_date?: ISegmentColumnValue;
    lbl_reference_no?: ISegmentColumnValue;
    lbl_reference_date?: ISegmentColumnValue;
    lbl_authorization_remark?: ISegmentColumnValue;
    lbl_edit?: ISegmentColumnValue;
    ddl_sortby_id?: ISegmentColumnValue;
    txt_search_key?: ISegmentColumnValue;
    tgl_btn_filter?: ISegmentColumnValue;
    btn_search?: ISegmentColumnValue;
    lib_savepopup?: ISegmentColumnValue;
    tbl_sl_no?: ISegmentColumnValue;
    tbl_date_time?: ISegmentColumnValue;
    tbl_item?: ISegmentColumnValue;
    tbl_unit_price?: ISegmentColumnValue;
    tbl_new_unit_price?: ISegmentColumnValue;
    btn_change_price_update?: ISegmentColumnValue;
    btn_update_sponsor_only?: ISegmentColumnValue;
    btn_cancel?: ISegmentColumnValue;
    lbl_tpa?: ISegmentColumnValue;
    txt_authorized_amount?: ISegmentColumnValue;
    txt_reference_no?: ISegmentColumnValue;
    dt_authorized_date?: ISegmentColumnValue;
    dt_reference_date?: ISegmentColumnValue;
    txt_authorization_remark?: ISegmentColumnValue;
    btn_save?: ISegmentColumnValue;
    tbl_receipt_sl_no?: ISegmentColumnValue;
    tbl_receipt_date?: ISegmentColumnValue;
    tbl_receipt_no?: ISegmentColumnValue;
    tbl_receipt_amount?: ISegmentColumnValue;
    tbl_receipt_other_no?: ISegmentColumnValue;
    tbl_receipt_deposite_to?: ISegmentColumnValue;
    tbl_receipt_status?: ISegmentColumnValue;
    tbl_button_view?: ISegmentColumnValue;
    tbl_return_sl_no?: ISegmentColumnValue;
    tbl_return_date?: ISegmentColumnValue;
    tbl_return_no?: ISegmentColumnValue;
    tbl_return_amount?: ISegmentColumnValue;
    tbl_return_other_no?: ISegmentColumnValue;
    tbl_return_issue_from?: ISegmentColumnValue;
    tbl_return_status?: ISegmentColumnValue;
    tbl_return_button_view?: ISegmentColumnValue;
    lbl_payable_previous?: ISegmentColumnValue;
    lbl_payable_new?: ISegmentColumnValue;
}
export type IPatientDetailsTabDetails = {
    columns?: IPatientDetailsColumnDetails
} & ISegmentTabs;

export interface IPatientDetailsDefault {
    lbl_authorization_amount?: string | number | undefined;
    lbl_authorized_date?: string | number | undefined;
    lbl_reference_no?: string | number | undefined;
    lbl_reference_date?: string | number | undefined;
    lbl_authorization_remark?: string | number | undefined;
    lbl_edit?: string | number | undefined;
    ddl_sortby_id?: string | number | undefined;
    txt_search_key?: string | number | undefined;
    tgl_btn_filter?: string | number | undefined;
    btn_search?: string | number | undefined;
    lib_savepopup?: string | number | undefined;
    tbl_sl_no?: string | number | undefined;
    tbl_date_time?: string | number | undefined;
    tbl_item?: string | number | undefined;
    tbl_unit_price?: string | number | undefined;
    tbl_new_unit_price?: string | number | undefined;
    btn_change_price_update?: string | number | undefined;
    btn_update_sponsor_only?: string | number | undefined;
    btn_cancel?: string | number | undefined;
    lbl_tpa?: string | number | undefined;
    txt_authorized_amount?: string | number | undefined;
    txt_reference_no?: string | number | undefined;
    dt_authorized_date?: string | number | undefined;
    dt_reference_date?: string | number | undefined;
    txt_authorization_remark?: string | number | undefined;
    btn_save?: string | number | undefined;
    tbl_receipt_sl_no?: string | number | undefined;
    tbl_receipt_date?: string | number | undefined;
    tbl_receipt_no?: string | number | undefined;
    tbl_receipt_amount?: string | number | undefined;
    tbl_receipt_other_no?: string | number | undefined;
    tbl_receipt_deposite_to?: string | number | undefined;
    tbl_receipt_status?: boolean;
    tbl_button_view?: string | number | undefined;
    tbl_return_sl_no?: string | number | undefined;
    tbl_return_date?: string | number | undefined;
    tbl_return_no?: string | number | undefined;
    tbl_return_amount?: string | number | undefined;
    tbl_return_other_no?: string | number | undefined;
    tbl_return_issue_from?: string | number | undefined;
    tbl_return_status?: boolean;
    tbl_return_button_view?: string | number | undefined;
}

export interface IAuthorizationDetail {
    patient_authorization_id?: number;
    patient_encounter_id?: number;
    customer_location_id?: number;
    txt_authorized_amount?: number;
    dt_authorized_date?: Date;
    txt_reference_no?: string;
    dt_reference_date?: Date;
    txt_authorization_remark?: string;
    encounter_billed_to_id?: number;
    patient_id?: number;
    customer_id?: number;
    authorized_reference_id?: string;
    plan_reference_id?: string;
    patient_reference_id?: string;
    tpa_reference_id?: string;
}

export interface IEncounterDetail {
    customer_name: string;
    encounter_billed_to_id: number;
    Patient_id: number;
    patient_encounter_id: number;
    customer_type: string;
    billing_customer_id: number;
    billing_customer_location_id: number;
    txt_type: string;
    txt_plan_no: string;
    txt_group_no: string;
    txt_id_no: string;
    txt_insrd_person: string;
    ddl_rel_with_patient_id: string;
    txt_policy_no: string;
    dt_pod_date: Date;
    txt_phs_id: string;
    txt_ccn_no: string;
    txt_claim_no: string;
    txt_icard_no: string;
    txt_pod_no: string;
    json_authorization_details: IAuthorizationDetail[];
}

