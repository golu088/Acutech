export interface ICountry {
  country_id?: number;
  installation_id?: number;
  country_code?: string;
  country_name?: string;
  description?: string;
  iso_numeric_code?: string;
  iso_country_code?: string;
  address_style?: string;
  status?: string;
  Creation_date?: string;
  Created_by?: number;
  Last_update_date?: string;
  Last_updated_by?: number;
  currency_id?: number;
  default_date_format?: string;
  dialing_code?: string;
  length_of_cell_phone?: number;
  remarks?: string;
  status_new?: boolean;
}

export interface IState {
  state_id: number;
  state_code: string;
  state_name: string;
  country_id: number;
}
export interface IDistrict {
  district_id: number;
  district_name: string;
  district_code: any;
  state_id: number;
}
export interface ICity {
  city_id: number;
  city_code: string | null;
  city_name: string;
  district_id: number;
  state_id: number;
}
export interface IRefferedBy {
  avtar?: string;
  referred_by_id?: number;
  referred_by_name?: string;
  referred_by_type_id?: number;
  referred_type?: string;
  status?: string | null;
}
export interface Ispecialization {
  Name: string;
  provider_type_id: number;
  provider_type_display_name: string;
  code: string;
  specialization_id: number;
  specialization_name: string;
  color: string;
  department_id: number;
}
export interface ICustomer {
  tpa_reference_id: string;
  customer_id: number;
  customer_number: string;
  customer_name: string;
  customer_description: string;
  customer_type_code: string;
  photo_base64: string;
  status: boolean;
  encounter_billed_to_id?: number;
  patient_sponsor_detail_reference_id?: string;
}

export interface IMuiltiList {
  reference_id?: string;
  sl_no?: number;
  department_id?: number | null;
  specialization_id?: number | null;
  team?: number | null;
  doctor?: number | null;
  from_date: Date | string | null;
  to_date: Date | string | null;
  Status?: boolean;
  patient_encounter_id?: number;
  patient_employee_encounter_id?: number | null;
  is_primary?: boolean;
}
