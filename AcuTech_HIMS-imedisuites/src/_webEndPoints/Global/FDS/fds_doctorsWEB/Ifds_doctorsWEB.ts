export type IDoctors = {
  doctor_id?: number;
  doctor_code?: string;
  salutation_id?: number;
  first_name?: string;
  middle_name?: string;
  last_name?: string;
  gender_id?: number;
  date_of_birth?: string;
  marital_status_id?: number;
  father_name?: string;
  spouse_name?: string;
  primary_nationality_id?: number;
  secondary_nationality_id?: number;
  primary_language_id?: number;
  secondary_language_id?: number;
  race_id?: number;
  religion_id?: number;
  country_id?: number;
  emergency_contact_name?: string;
  emergency_contact_number?: string;
  status?: boolean;
  address?: [];
  services?: [];
  specialization?: [];
  cell_phone?: string;
  home_phone?: number|string;
  email?: string;
  share_profile_id?: number;
  specialization_type_id?: number;
  experience?: [];
  experience_type?: string;
  degree?: string;
  location?: [{
    location_id: number;
    location_name: string;
  }];
  users?: string;
  gender?: string;
  salutation?: string;
  full_name_wo_sal?: string;
  full_name?: string;
}

export interface IDoctorNameJsonFilter {
  flag?: string;
  patient_encounter_id?:number
  patient_id?:number
  department_ids?:string
}
