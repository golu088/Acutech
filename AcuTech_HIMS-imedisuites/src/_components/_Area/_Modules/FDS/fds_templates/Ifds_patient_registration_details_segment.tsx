export interface IPatientRegDetailsTem1 {
  registration_number?: string;
  patient_id: number;
  patient_address_id?: number;
  patient_name?: string;
  cell_phone: string;
  gender: string;
  age: string;
  patient_address: string;
  avtar: string;
  registration_date: string;
  abha_number: string;
  abha_address: string;
  email: string;
  ssn: string;
  admission_date?: string | undefined;
  admission_number?: string;
  billing_number?: string;
  doctor_id?: number;
  patient_encounter_id?: number;
  registration_date_with_time?: string;
  in_time?: string;
  spouse_name?: string;
  father_name?: string;
  dt_casualty_date?: string;
  casual_number?: string;
  customer_code?: string;
  price_list_id?: number;
  customer_location_id?: number;
  booking_id?: number;
  customer_number?: string;
  customer_name?: string
  bed_number?: string;
  facility_name?: string;
  billing_date?: string | Date;
  booking_number?: string;
  patient_name_w_sal?: string;
  date_of_birth?: string;
  opd_billing_date?: Date | string,
  opd_billing_number?: string,
  opd_billing_status?: string,
  credit_memo_number?: string,
  credit_billing_date?: string | Date,
  credit_billing_status?: string
}
