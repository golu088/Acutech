import { ISegmentColumnValue, ISegmentTabs } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/ISYM_FormsRulesWEB";

export interface IPatientDischargeTabs {
    tab_patient_discharge_action_container?: IPatientDischargeTabDetails | undefined
    tab_patient_discharge_ipd_tamplate?: IPatientDischargeTabDetails | undefined
    tab_patient_discharge_checkpoint?: IPatientDischargeTabDetails | undefined
    tab_patient_discharge_bill_details?: IPatientDischargeTabDetails | undefined
}

export interface IPatientDischargeColumnDetails {
    txt_admission_no?: ISegmentColumnValue;
    txt_casualty_no?: ISegmentColumnValue;
    txt_search?: ISegmentColumnValue;
    btn_search?: ISegmentColumnValue;
    ch_checkbox?: ISegmentColumnValue;
    btn_submit?: ISegmentColumnValue;
    ddl_approved_by?: ISegmentColumnValue;
    ddl_approved_department?: ISegmentColumnValue;
    dt_approve_date?: ISegmentColumnValue;
    btn_popper_submit?: ISegmentColumnValue;
    btn_popper_dismiss?: ISegmentColumnValue;
    dt_release_date?: ISegmentColumnValue;
    dt_release_time?: ISegmentColumnValue;
    ddl_discharge_reason?: ISegmentColumnValue;
    txt_internal_remark?: ISegmentColumnValue;
    txt_remark?: ISegmentColumnValue;
    btn_discharge?: ISegmentColumnValue;
    btn_discharge_dismiss?: ISegmentColumnValue;
    lbl_discharge_summery?: ISegmentColumnValue;
    btn_prepare_e_discharge_summry?: ISegmentColumnValue;
    btn_prepare_discharge_summry?: ISegmentColumnValue;
    btn_i_will_do_later?: ISegmentColumnValue;
    btn_finalize_now?: ISegmentColumnValue;
    btn_prepared_now?: ISegmentColumnValue;
    lbl_verification_no?: ISegmentColumnValue;
    lbl_transaction_type?: ISegmentColumnValue;
    lbl_transaction_no?: ISegmentColumnValue;
    lbl_transaction_date?: ISegmentColumnValue;
    lbl_registration_no?: ISegmentColumnValue;
    lbl_patient_name?: ISegmentColumnValue;
    lbl_mode?: ISegmentColumnValue;
    lbl_amount?: ISegmentColumnValue;
    lbl_billing_amount?: ISegmentColumnValue;
    lbl_paid_amount?: ISegmentColumnValue;
    lbl_dues_amount?: ISegmentColumnValue;
    lbl_narration?: ISegmentColumnValue;
    lbl_narration_desc?: ISegmentColumnValue;
    lbl_discount_amount?: ISegmentColumnValue;
    lbl_charge_amount?: ISegmentColumnValue;
    lbl_deposite_to?: ISegmentColumnValue;
    lbl_payable_amount?: ISegmentColumnValue;
    lbl_request_no?: ISegmentColumnValue;
    lbl_admission_no?: ISegmentColumnValue;
    lbl_request_date?: ISegmentColumnValue;
    lbl_bill_no?: ISegmentColumnValue;
    lbl_required_duration?: ISegmentColumnValue;
    lbl_service_availed?: ISegmentColumnValue;
    lbl_remaining_amount?: ISegmentColumnValue;
    ddl_type?: ISegmentColumnValue;
}
export type IPatientDischargeTabDetails = {
    columns?: IPatientDischargeColumnDetails

} & ISegmentTabs;

