import { IMetaData } from "@acutech_WEP_GLOBAL/EMR/EMR_MetadataWEB/IEMR_MetadataWEB";
import {
  ISegmentColumnValue,
  ISegmentTabs,
} from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/ISYM_FormsRulesWEB";

export interface ICasualtyFormTab {
  tab_casualty_form_action?: ICasualtyFormTabDetails;
  tab_patients_details?: ICasualtyFormTabDetails;
  tab_casualty_address_detail?: ICasualtyFormTabDetails;
  tab_casualty_attendant_detail?: ICasualtyFormTabDetails;
  tab_casualty_detail?: ICasualtyFormTabDetails;
  tab_casualty_complain_detail?: ICasualtyFormTabDetails;
  tab_vital?: ICasualtyFormTabDetails;
  tab_select_multiple_doctor?: IMultiDoctorTabDetails;
}

export type IMultiDoctorTabDetails = {
  columns?: IMultiDoctorColumnDetails;
} & ISegmentTabs;
export interface IMultiDoctorColumnDetails {
  sl_no?: ISegmentColumnValue;
  specialization_name?: ISegmentColumnValue;
  team?: ISegmentColumnValue;
  doctor?: ISegmentColumnValue;
  from_date?: ISegmentColumnValue;
  to_date?: ISegmentColumnValue;
  status?: ISegmentColumnValue;
}

export type ICasualtyFormTabDetails = {
  columns?: ICasualtyColumnDetails;
} & ISegmentTabs;
export interface IComplainField {
  tab_name?: string | null | undefined;
  internal_tab_id?: string | null;
  tab_internal_control_id?: string | null;
  tab_column_rule_id?: number | null;
  column_rule_id?: number | null;
  column_internal_label_id?: string | null;
  column_internal_control_id?: string | null;
  column_sequence_no?: number | null;
  mode?: string | null;
  display_name_1?: string | null;
  display_name_2?: string | null;
  display_name_3?: string | null;
  hcs_edischarge_summary_detail_id?: number | null;
  column_visibility?: boolean | null;
}
export interface IDoctorField {
  tab_name?: string | null | undefined;
  internal_tab_id?: string | null;
  tab_internal_control_id?: string | null;
  tab_column_rule_id?: number | null;
  column_rule_id?: number | null;
  column_internal_label_id?: string | null;
  column_internal_control_id?: string | null;
  column_sequence_no?: number | null;
  mode?: string | null;
  display_name_1?: string | null;
  display_name_2?: string | null;
  display_name_3?: string | null;
  hcs_edischarge_summary_detail_id?: number | null;
  column_visibility?: boolean | null;
}
export interface IPatientsField {
  tab_name?: string | null | undefined;
  internal_tab_id?: string | null;
  tab_internal_control_id?: string | null;
  tab_column_rule_id?: number | null;
  column_rule_id?: number | null;
  column_internal_label_id?: string | null;
  column_internal_control_id?: string | null;
  column_sequence_no?: number | null;
  mode?: string | null;
  display_name_1?: string | null;
  display_name_2?: string | null;
  display_name_3?: string | null;
  hcs_edischarge_summary_detail_id?: number | null;
  column_visibility?: boolean | null;
}
export interface ITreatmentField {
  tab_name?: string | null | undefined;
  internal_tab_id?: string | null;
  tab_internal_control_id?: string | null;
  tab_column_rule_id?: number | null;
  column_rule_id?: number | null;
  column_internal_label_id?: string | null;
  column_internal_control_id?: string | null;
  column_sequence_no?: number | null;
  mode?: string | null;
  display_name_1?: string | null;
  display_name_2?: string | null;
  display_name_3?: string | null;
  hcs_edischarge_summary_detail_id?: number | null;
  column_visibility?: boolean | null;
}
export interface IDischargeField {
  tab_name?: string | null | undefined;
  internal_tab_id?: string | null;
  tab_internal_control_id?: string | null;
  tab_column_rule_id?: number | null;
  column_rule_id?: number | null;
  column_internal_label_id?: string | null;
  column_internal_control_id?: string | null;
  column_sequence_no?: number | null;
  mode?: string | null;
  display_name_1?: string | null;
  display_name_2?: string | null;
  display_name_3?: string | null;
  hcs_edischarge_summary_detail_id?: number | null;
  column_visibility?: boolean | null;
}
export interface IDragSeqProperty {
  json_chief_complaint?: number | null | undefined;
  json_doctor_notes?: number | null | undefined;
  json_patients_details?: number | null | undefined;
  json_treatment_plan?: number | null | undefined;
  json_patient_disease?: number | null | undefined;
}
export interface ICasualtyColumnDetails {
  tgl_btn_reg?: ISegmentColumnValue;
  txt_search?: ISegmentColumnValue;
  btn_search?: ISegmentColumnValue;
  lbl_template?: ISegmentColumnValue;
  ddl_saluation_id?: ISegmentColumnValue;
  txt_first_name?: ISegmentColumnValue;
  txt_middle_name?: ISegmentColumnValue;
  txt_last_name?: ISegmentColumnValue;
  dt_date_of_birth?: ISegmentColumnValue;
  ddl_gender_id?: ISegmentColumnValue;
  ddl_blood_group_id?: ISegmentColumnValue;
  dt_mobile_no?: ISegmentColumnValue;
  txt_abha_num?: ISegmentColumnValue;
  lbl_avtar?: ISegmentColumnValue;
  txt_location_name?: ISegmentColumnValue;
  txt_address1?: ISegmentColumnValue;
  txt_address2?: ISegmentColumnValue;
  txt_address3?: ISegmentColumnValue;
  txt_landmark?: ISegmentColumnValue;
  ddl_country_id?: ISegmentColumnValue;
  ddl_state_id?: ISegmentColumnValue;
  ddl_district_id?: ISegmentColumnValue;
  txt_city?: ISegmentColumnValue;
  txt_zip_code?: ISegmentColumnValue;
  txt_geo_longitude?: ISegmentColumnValue;
  txt_geo_latitude?: ISegmentColumnValue;
  ddl_address_type_id?: ISegmentColumnValue;
  btn_add?: ISegmentColumnValue;
  txt_attendant_name?: ISegmentColumnValue;
  ddl_relation_type_id?: ISegmentColumnValue;
  txt_attendant_phone_number?: ISegmentColumnValue;
  txt_attendant_address_Line_1?: ISegmentColumnValue;
  txt_attendant_address_Line_2?: ISegmentColumnValue;
  txt_attendant_address_Line_3?: ISegmentColumnValue;
  ddl_attendant_country_id?: ISegmentColumnValue;
  ddl_attendant_state_id?: ISegmentColumnValue;
  ddl_attendant_district_id?: ISegmentColumnValue;
  ddl_attendant_city_id?: ISegmentColumnValue;
  txt_zip?: ISegmentColumnValue;
  chk_same_as_patient?: ISegmentColumnValue;
  dt_casualty_date?: ISegmentColumnValue;
  ddl_primary_ref_type_id?: ISegmentColumnValue;
  ddl_secondary_ref_type_ddl_id?: ISegmentColumnValue;
  ddl_primary_consultant_department_id?: ISegmentColumnValue;
  ddl_primary_consultant_id?: ISegmentColumnValue;
  ddl_secondary_consultant_department_id?: ISegmentColumnValue;
  ddl_sponsor_type_id?: ISegmentColumnValue;
  lbl_bed_details?: ISegmentColumnValue;
  lbl_facility_name?: ISegmentColumnValue;
  lbl_bed_no?: ISegmentColumnValue;
  lbl_room_name?: ISegmentColumnValue;
  lbl_room_no?: ISegmentColumnValue;
  lbl_bed_history?: ISegmentColumnValue;
  txt_chef_complain?: ISegmentColumnValue;
  txt_doctor_notes?: ISegmentColumnValue;
  txt_patients_condition?: ISegmentColumnValue;
  txt_treatment_plan?: ISegmentColumnValue;
  ddl_admission_advice_facilty_id?: ISegmentColumnValue;
  ddl_department_id?: ISegmentColumnValue;
  ddl_consultant_id?: ISegmentColumnValue;
  tgl_btn_patient_arrival?: ISegmentColumnValue;
  tgl_btn_type?: ISegmentColumnValue;
  lbl_status?: ISegmentColumnValue;
  txt_disease?: ISegmentColumnValue;
}
export interface IDragSeqList {
  key?: string | null | undefined;
  sequence: number | null | undefined;
}
export interface IBookingStatus {
  action?: string;
  error?: string;
  isFinal?: boolean;
  isLoading?: boolean;
  patient_id?: number;
  isEdit?: boolean;
}
export interface IEprescriptionParam {
  booking_id: number;
  doctor_id: number;
  patient_encounter_id: number;
  prescription_detail_id?: number;
  flag?: string;
}

export interface IEprescriptionInputData {
  mode: string;
  value?: IMetaData[] | null | undefined;
  For?: string;
  labelName?: string;
}
