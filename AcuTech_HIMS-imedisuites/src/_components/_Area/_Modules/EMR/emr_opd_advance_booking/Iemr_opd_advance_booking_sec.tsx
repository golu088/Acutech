import {
  ISegmentColumnValue,
  ISegmentTabs,
} from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/ISYM_FormsRulesWEB";

export interface IOpdAdvFormTabs {
  tab_opd_advance_booking?: IOpdAdvTabDetails;
  tab_patient_details_entry?: IOpdAdvPatientTabDetails;
  tab_billing_details?: IOpdAdvBillingDetailsTabDetails;
}

export type IOpdAdvBillingDetailsTabDetails = {
  columns?: IOpdAdvBillingDetailsColumnDetails;
} & ISegmentTabs;
export interface IOpdAdvBillingDetailsColumnDetails {
  is_billed?: ISegmentColumnValue;
  ddl_sponsor_type?: ISegmentColumnValue;
  ddl_sponsor_name?: ISegmentColumnValue;
  ddl_department?: ISegmentColumnValue;
  ddl_doctor?: ISegmentColumnValue;
  ddl_item_name?: ISegmentColumnValue;
  dt_appointment_date?: ISegmentColumnValue;
  ddl_appointment_type?: ISegmentColumnValue;

  ddl_ref_type?: ISegmentColumnValue;
  ddl_ref_by?: ISegmentColumnValue;
  txt_remarks?: ISegmentColumnValue;
}

export type IOpdAdvTabDetails = {
  columns?: IOpdAdvColumnDetails;
} & ISegmentTabs;
export type IOpdAdvPatientTabDetails = {
  columns?: IOpdAdvPatientDetailsColumnDetails;
} & ISegmentTabs;
export interface IOpdAdvColumnDetails {
  ddl_registration_type?: ISegmentColumnValue;
  atc_search_patient?: ISegmentColumnValue;
}

export interface IOpdAdvPatientDetailsColumnDetails {
  ddl_salutation?: ISegmentColumnValue;
  txt_first_name?: ISegmentColumnValue;
  txt_middle_name?: ISegmentColumnValue;
  txt_last_name?: ISegmentColumnValue;
  dt_date_of_birth?: ISegmentColumnValue;
  ddl_gender?: ISegmentColumnValue;
  txt_fathers_name?: ISegmentColumnValue;
  txt_spouse_name?: ISegmentColumnValue;
  ddl_father_salutation?: ISegmentColumnValue;
  ddl_spouse_salutation?: ISegmentColumnValue;
  txt_cell_phone?: ISegmentColumnValue;
  txt_email?: ISegmentColumnValue;
  txt_address_line_1?: ISegmentColumnValue;
  txt_country?: ISegmentColumnValue;
  txt_state?: ISegmentColumnValue;
  txt_district?: ISegmentColumnValue;
  txt_city?: ISegmentColumnValue;
}
