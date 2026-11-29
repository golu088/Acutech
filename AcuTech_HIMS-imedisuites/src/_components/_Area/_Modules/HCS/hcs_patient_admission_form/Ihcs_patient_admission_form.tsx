import { ISegmentColumnValue, ISegmentTabs } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/ISYM_FormsRulesWEB";

export interface IAdmissionFormTabs {
    tab_common_subheader_button1?: IAdmissionFormTabDetails;
    tab_addmission_details?: IAdmissionFormTabDetails;
    tab_additional_details?: IAdmissionFormTabDetails;
    tab_attendant_details?: IAdmissionFormTabDetails;
    tab_bed_history?: IAdmissionFormTabDetails;
    tab_message?: IAdmissionFormTabDetails;
    tab_dues?: IAdmissionFormTabDetails;
    tab_multiple_doctor?: IAdmissionFormTabDetails;
}

export type IAdmissionFormTabDetails = {
    columns?: IAdmissionFormColumnDetails;
} & ISegmentTabs;

export interface IAdmissionFormColumnDetails {

    atc_search_result?: ISegmentColumnValue,
    txt_casualty_reference_number?: ISegmentColumnValue,
    txt_patient_reference_number?: ISegmentColumnValue;
    tgl_btn_patient_type?: ISegmentColumnValue;
    ddl_reference_type_code?: ISegmentColumnValue,
    dt_admission_date_time?: ISegmentColumnValue,
    ddl_primary_refer_type_by_id?: ISegmentColumnValue,
    ddl_secondary_refer_type_by_id?: ISegmentColumnValue,
    ddl_primary_consultant_department_id?: ISegmentColumnValue,
    ddl_primary_consultant_id?: ISegmentColumnValue,
    ddl_secondary_consultant_id?: ISegmentColumnValue,
    ddl_sponsor_type_id?: ISegmentColumnValue,
    ddl_company_name_id?: ISegmentColumnValue,
    ddl_tpa_name_id?: ISegmentColumnValue,
    lbl_admission_bed?: ISegmentColumnValue,
    lbl_bed_number?: ISegmentColumnValue,
    lbl_room_number?: ISegmentColumnValue,
    btn_select_bed?: ISegmentColumnValue,
    lbl_facility_name?: ISegmentColumnValue,
    lbl_room_name?: ISegmentColumnValue,
    lbl_tooltip_room_name?: ISegmentColumnValue,
    lbl_tooltip_room_number?: ISegmentColumnValue,
    tgl_btn_case?: ISegmentColumnValue,
    btn_delivery_case?: ISegmentColumnValue,
    btn_accidental_case?: ISegmentColumnValue,
    btn_police_case?: ISegmentColumnValue,
    btn_emergency_case?: ISegmentColumnValue,
    txt_dependent_name?: ISegmentColumnValue,
    ddl_dependent_relation_type_id?: ISegmentColumnValue,
    txt_attendant_name?: ISegmentColumnValue,
    ddl_relation_type_id?: ISegmentColumnValue,
    txt_attendant_phone_number?: ISegmentColumnValue,
    txt_attendant_address_Line_1?: ISegmentColumnValue,
    txt_attendant_address_Line_2?: ISegmentColumnValue,
    txt_attendant_address_Line_3?: ISegmentColumnValue,
    ddl_country_id?: ISegmentColumnValue,
    ddl_state_id?: ISegmentColumnValue,
    ddl_district_id?: ISegmentColumnValue,
    ddl_city_id?: ISegmentColumnValue,
    txt_zip?: ISegmentColumnValue,
    chk_same_as_patient?: ISegmentColumnValue,
    ddl_attendant_saluation?: ISegmentColumnValue,
    ddl_dependant_saluation_id?: ISegmentColumnValue,
    lbl_sl_no?: ISegmentColumnValue,
    lbl_department_name?: ISegmentColumnValue,
    lbl_team?: ISegmentColumnValue,
    lbl_doctor?: ISegmentColumnValue,
    lbl_chip_doctor?: ISegmentColumnValue,
    lbl_to_date?: ISegmentColumnValue,
    lbl_from_date?: ISegmentColumnValue,
    lbl_status?: ISegmentColumnValue,
    lbl_bed_his_number?: ISegmentColumnValue,
    lbl_bed_name?: ISegmentColumnValue,
    lbl_facility_his_name?: ISegmentColumnValue,
    lbl_his_room_number?: ISegmentColumnValue,
    lbl_assign_reason?: ISegmentColumnValue,
    lbl_his_from_date?: ISegmentColumnValue,
    lbl_his_to_date?: ISegmentColumnValue,
    lbl_release_reason?: ISegmentColumnValue,
    lbl_type?: ISegmentColumnValue,
    dt_message_admission_date_time?: ISegmentColumnValue,
    ddl_message_visible_to?: ISegmentColumnValue,
    chk_message_Editor?: ISegmentColumnValue,
    dt_dues_admission_date_time?: ISegmentColumnValue,
    ddl_dues_visible_to?: ISegmentColumnValue,
    chk_dues_Editor?: ISegmentColumnValue,

}


export interface ISessionUser {
    action?: string;
    doctor_id?: number;
    email_id?: string;
    error?: string;
    first_name?: string;
    full_name?: string;
    installation_id?: number;
    isLoggedIn?: boolean;
    org_code?: string;
    org_id?: number;
    selected_location_id?: number;
    selected_org_id?: number;
    user_id?: number;
    user_name?: string;
    user_type?: string;
}
