import {
  ISegmentColumnValue,
  ISegmentTabs,
} from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/ISYM_FormsRulesWEB";

export interface IOrgByDoctor {
  doctor_id: number;
  doctor_code: string;
  salutation_id: number;
  first_name: string;
  middle_name: string;
  last_name: string;
  gender_id: number;
  date_of_birth: string;
  marital_status_id: number;
  father_name: string;
  spouse_name: string;
  primary_nationality_id: number;
  secondary_nationality_id: number;
  primary_language_id: number;
  secondary_language_id: number;
  race_id: number;
  religion_id: number;
  country_id: number;
  emergency_contact_name: string;
  emergency_contact_number: string;
  status: any;
  address: any;
  services: any[];
  specialization: any[];
  cell_phone: string;
  home_phone: string | number;
  email: string;
  share_profile_id: number;
  specialization_type_id: number;
  experience: string;
  experience_type: string;
  degree: string;
  location: Location[];
  users: string;
  gender: string;
  salutation: string;
  full_name_wo_sal: string;
  full_name: string;
  department_id: number;
  department_name: string;
  department_code: string;
}

export interface Location {
  location_id: number;
  location_name: string;
}
export interface IAppointmentListTab {
  tab_vital?: IVitalAppointmentListTab;
  column_form_rule_id?: number | null | undefined;
  form_name?: string | null | undefined;
  display_name?: string | null | undefined;
}

export type IVitalAppointmentListTab = {
  columns?: IVitaAppointmentListColumns;
} & ISegmentTabs;

export interface IVitaAppointmentListColumns {
  dt_vital_date: ISegmentColumnValue;
  txt_vital_weight: ISegmentColumnValue;
  txt_vital_height: ISegmentColumnValue;
  txt_vital_temperature: ISegmentColumnValue;
  txt_vital_bp_systolic: ISegmentColumnValue;
  txt_vital_bp_diastolic: ISegmentColumnValue;
  txt_vital_pulse: ISegmentColumnValue;
  txt_vital_respiratory: ISegmentColumnValue;
  txt_vital_oxygen_level: ISegmentColumnValue;
  txt_vital_bmi: ISegmentColumnValue;
  ddl_vital_height_uom_id: ISegmentColumnValue;
  ddl_vital_weight_uom_id: ISegmentColumnValue;
  ddl_vital_temperature_uom_id: ISegmentColumnValue;
}


export interface IAppoitmentPatient {
  patient_id: number;
  salutation: string;
  first_name: string;
  middle_name: string;
  last_name: string;
  full_name: string;
  SSN: string;
  gender: string;
  booking_datetime: string;
  dob: string;
}

export interface ISavedAppotmentStatus {
  is_saved: number;
  is_investigation_saved: number;
  is_medical_history_saved: number;
  is_vital_saved: number;
  is_immunizations_saved: number;
  is_wellness_saved: number;
  is_healthDocument_saved: number;
}

export interface IAppoitmentDoctor {
  doctor_id: number;
  doctor_name: string;
  avtar: string;
  department_name: string;
  department_id: number;
  department_code: string;
}

export interface IAppointmentBookingRes {
  booking_id: number;
  doctor_id: number;
  prescription_detail_id: number;
  patient_encounter_id: object;
  location_id: number;
  booking_number: string;
  billing_number: string;
  billing_header_id: number;
  status_sequence_number: number;
  visit_type: string;
  status_id: number;
  isFinal: boolean;
  appointment_date: string;
  appointment_date_selected: string;
  appointment_status: string;
  slot_time: string;
  payment_status: string;
  patient_type: string;
  patient: IAppoitmentPatient;
  saved_status: ISavedAppotmentStatus;
  doctor_details: IAppoitmentDoctor;
  file_name: string;
  prescription_number: string;
}

