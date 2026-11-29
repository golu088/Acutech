import {
  ISegmentColumnValue,
  ISegmentTabs,
} from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/ISYM_FormsRulesWEB";

export interface IRegistrationFormTabs {
  tba_registration_form_patient_details?: IRegistrationFormTabDetails;
  tba_registration_form_address_details?: IRegistrationFormTabDetails;
  tba_registration_form_additional_details?: IRegistrationFormTabDetails;
  tba_registration_form_document_details?: IRegistrationFormTabDetails;
  tba_registration_form_sub_header?: IRegistrationFormTabDetails;
  tab_registration_charge?: IRegistrationFormTabDetails;
  tab_registration_form_section?: IRegistrationFormTabDetails;
  tab_consultation_details?: IRegConsultationTabDetails;
  tab_opd_adv_booking?: IRegOpdAdvBookingTabDetails;
}

export type IRegOpdAdvBookingTabDetails = {
  columns?: IRegOpdAdvBookingColumnDetails;
} & ISegmentTabs;

export interface IRegOpdAdvBookingColumnDetails {
  ddl_sponsor_type?: ISegmentColumnValue;
  atc_sponsor_name?: ISegmentColumnValue;
  ddl_pay_mode?: ISegmentColumnValue;
  ddl_department?: ISegmentColumnValue;
  ddl_doctor?: ISegmentColumnValue;
  ddl_item?: ISegmentColumnValue;
  dt_appointment_date?: ISegmentColumnValue;
  ddl_appointment_type?: ISegmentColumnValue;
  ddl_ref_type?: ISegmentColumnValue;
  ddl_ref_by?: ISegmentColumnValue;
  is_generate_bill?: ISegmentColumnValue;
  txt_remarks?: ISegmentColumnValue;
}

export type IRegConsultationTabDetails = {
  columns?: IRegConsultationColumnDetails;
} & ISegmentTabs;

export interface IRegConsultationColumnDetails {
  ddl_sponsor_type?: ISegmentColumnValue;
  atc_sponsor_name?: ISegmentColumnValue;
  ddl_pay_mode?: ISegmentColumnValue;
  ddl_department?: ISegmentColumnValue;
  ddl_doctor?: ISegmentColumnValue;
  ddl_item?: ISegmentColumnValue;

  dt_appointment_date?: ISegmentColumnValue;
  ddl_appointment_type?: ISegmentColumnValue;
  ddl_ref_type?: ISegmentColumnValue;
  ddl_ref_by?: ISegmentColumnValue;
}

export type IRegistrationFormTabDetails = {
  columns?: IERegistrationFormColumnDetails;
} & ISegmentTabs;

export interface IERegistrationFormColumnDetails {
  ddl_additional_type?: ISegmentColumnValue;
  btn_edit_update?: ISegmentColumnValue;
  btn_with_abha?: ISegmentColumnValue;
  lbl_abha_no?: ISegmentColumnValue;
  txt_alternative_mobile_num?: ISegmentColumnValue;
  ddl_registration_form_saluation_id?: ISegmentColumnValue;
  txt_registration_form_first_name?: ISegmentColumnValue;
  txt_registration_form_middle_name?: ISegmentColumnValue;
  txt_registration_form_last_name?: ISegmentColumnValue;
  dt_registration_form_dob?: ISegmentColumnValue;
  ddl_registration_form_gender_id?: ISegmentColumnValue;
  txt_registration_form_phone_num?: ISegmentColumnValue;
  txt_registration_form_email?: ISegmentColumnValue;
  txt_registration_form_father_name?: ISegmentColumnValue;
  txt_registration_form_spouse_name?: ISegmentColumnValue;
  txt_registration_form_abha_num?: ISegmentColumnValue;
  txt_registration_form_abha_username?: ISegmentColumnValue;
  img_registration_form_profile_image?: ISegmentColumnValue;
  txt_registration_form_location_name?: ISegmentColumnValue;
  txt_registration_form_adddress1?: ISegmentColumnValue;
  txt_registration_form_adddress2?: ISegmentColumnValue;
  txt_registration_form_adddress3?: ISegmentColumnValue;
  txt_registration_form_landmark?: ISegmentColumnValue;
  ddl_registration_form_country_id?: ISegmentColumnValue;
  ddl_registration_form_state_id?: ISegmentColumnValue;
  ddl_registration_form_district_id?: ISegmentColumnValue;
  txt_registration_form_city?: ISegmentColumnValue;
  txt_registration_form_zip_code?: ISegmentColumnValue;
  txt_registration_form_geo_longitude?: ISegmentColumnValue;
  txt_registration_form_geo_latitude?: ISegmentColumnValue;
  ddl_registration_form_address_type?: ISegmentColumnValue;
  ddl_registration_form_occupation?: ISegmentColumnValue;
  ddl_registration_form_marital_status?: ISegmentColumnValue;
  ddl_registration_form_nationality?: ISegmentColumnValue;
  ddl_registration_form_race?: ISegmentColumnValue;
  ddl_registration_form_religion?: ISegmentColumnValue;
  ddl_registration_form_blood_group?: ISegmentColumnValue;
  ddl_registration_form_home_phone_num?: ISegmentColumnValue;
  ddl_registration_form_work_phone_num?: ISegmentColumnValue;
  ddl_registration_form_document_type?: ISegmentColumnValue;
  txt_registration_form_document_number?: ISegmentColumnValue;
  dt_registration_form_issue_date?: ISegmentColumnValue;
  ddl_registration_form_issue_by?: ISegmentColumnValue;
  ddl_registration_form_valid_till?: ISegmentColumnValue;
  img_document_image_1?: ISegmentColumnValue;
  img_document_image_2?: ISegmentColumnValue;
  txt_registration_charge?: ISegmentColumnValue;
  txt_mo_charge?: ISegmentColumnValue;
  txt_diet_charge?: ISegmentColumnValue;
  lbl_total_payable?: ISegmentColumnValue;
  ddl_payment_mode?: ISegmentColumnValue;
  btn_change_payment_mode?: ISegmentColumnValue;
  lbl_total_payable_top?: ISegmentColumnValue;
  ddl_father_name_salutation?: ISegmentColumnValue;
  ddl_spouse_name_salutation?: ISegmentColumnValue;
  txt_emergency_contact_name?: ISegmentColumnValue;
  ddl_emergency_contact_name_salutation?: ISegmentColumnValue;
  txt_emergency_contact_number?: ISegmentColumnValue;
  img_btn_add_address?: ISegmentColumnValue;
  img_btn_close_address_popup?: ISegmentColumnValue;
  img_btn_add_document?: ISegmentColumnValue;
  tgl_registration_type?: ISegmentColumnValue;
  dt_registration_date?: ISegmentColumnValue;
  lbl_registration_num?: ISegmentColumnValue;
  txt_mother_name?: ISegmentColumnValue;
}

export interface IRegFilterOption {
  registration_type: string;
  value: string;
}
