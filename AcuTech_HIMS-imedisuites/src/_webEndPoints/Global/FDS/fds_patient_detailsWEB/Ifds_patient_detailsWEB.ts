import { SxProps } from "@mui/joy/styles/types";
import { IUserInputMethod } from "../../../../_components/Interface/IAutoCompleteInputBoxt";
import { IPhoneInput } from "@acutech_lib/PhoneInputRF";
import { Irefer } from "@acutech_modules/HCS/hcs_ot_booking_request_form/hcs_ot_booking_request_details_segment";

export interface IPatientAdmissionBillingDetails {
  patient_id: number;
  patient_encounter_id: number;
  patient_address_id: number;
  registration_number: string;
  patient_name_w_sal: string;
  patient_name: string;
  cell_phone: string;
  gender: string;
  age: string;
  patient_address: string;
  encounter_type: string;
  ip_number: string;
  ib_number: string;
  doctor_name: string;
  department_name: string;
  admission_number: string;
  admission_date: string;
  registration_date: string;
  bed_number: string;
  facility_name: string;
  room_name: string;
  bed_name: string;
  floor_number: string;
  abha_number: string;
  avtar: string;
  full_name?: string;
  address1?: string;
  address2?: string;
  address3?: string;
  country_id?: null | number;
  state_id?: null | number;
  district_id?: null | number;
  city_id?: null | number;
  txt_zip?: string;
  cell_phone_dialing_code?: string;
  cell_phone_type?: string;
  patient_relation_type?: string;
  salutation_id?: number;
  billing_number?: string;
  admisison_type?: string;
  customer_code?: string;
  in_time?: string;
  customer_type?: string;
  out_time?: string;
  registration_date_with_time?: string;
  spouse_salutation_id?: number | null;
  spouse_name?: string;

  First_name?: string;
  Middle_name?: string;
  last_name?: string;
  date_of_birth?: string | null;
  father_salutation_id?: number | null;
  location_name?: string | null;
  landmark?: string | null;
  address_type_id?: string | null;
  room_number?: string | null;

  father_name?: string
  mother_name?: string
  mother_salutation_id?: number | null;
  city?: string
  customer_number?: string
  customer_name?: string
  abha_address?: string;
}


export interface IBookingDetailsDefault {
  ddl_refer_by: string,
  ddl_refer_type: string,
  pastSurgary: boolean,
  provisionalDiagnosis: string,
  currentDateAndTime: string,
  allergy: boolean,
  covid: boolean,
  diabetes: boolean,
  swt_hiv_serum: boolean,
  txt_past_surgery_description: string,
  txt_allergy_description: string,
  ddl_doctor_department: string,
  txt_other_refer_deatils: string,
  txt_refer_name: string,
  txt_refer_location: string,
  dt_booking_date: Date | null,
  date_time_booking_time: Date | null,
  txt_requested_by: string,
  txt_relation_with_patient: string,
  txt_relation_contact_number: IPhoneInput,
  txt_relation_email: string,
  txt_notes: string,
  auto_complete_doctor: DoctorType,
  auto_complete_procedure_name: ProcedureType,
  txt_tentative: string,
  relation_contact_number_type: string,
  ddl_performing_method: string,
  ddl_procedure_department: string,
  atc_referred_type: Irefer | undefined | null,
  ddl_vaccinated: string
  ddl_anesthesia: string
  swt_hypertension: boolean,
  swt_viral_markers: boolean,
  txt_viral_markers: string
  text_consent_given: string
  txt_hypertension_description: string,
  txt_hiv_description: string,

}


export interface IGetMemoOPDDetails {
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
  booking_number?: string;
  patient_name_w_sal?: string;
  date_of_birth?: string;
  opd_billing_date?: Date | string,
  opd_billing_number?: string,
  opd_billing_status?: string,
  credit_memo_number?: string,
  credit_billing_date?: string | Date,
  credit_billing_status?: string
  billing_number?: string
  billing_date?: string | Date
}

export interface IGetBokingDetails {
  patient_id: number;
  patient_address_id: number;
  patient_name: string;
  cell_phone: string;
  gender: string;
  age: string;
  patient_address: string;
  avtar: string;
  registration_date: string;
  registration_date_with_time: string;
  abha_number: string | null;
  abha_address: string | null;
  email: string | null;
  ssn: string;
  registration_number: string;
  First_name: string;
  Middle_name: string | null;
  last_name: string | null;
  salutation_id: number;
  patient_relative_name: string | null;
  patient_relation_type: string | null;
  full_name: string;
  address1: string;
  address2: string | null;
  address3: string | null;
  country_id: number;
  state_id: number;
  district_id: number;
  location_name: string | null;
  landmark: string | null;
  address_type_id: number;
  city_id: number | null;
  txt_zip: string | null;
  cell_phone_dialing_code: string;
  cell_phone_type: string;
  spouse_name: string;
  father_name: string;
  spouse_salutation_id: number | null;
  mother_name: string;
  mother_salutation_id: number;
  father_salutation_id: number;
  date_of_birth: string;
  city: string | null;
  patient_name_w_sal: string;
  booking_number: string;
  booking_date_time: Date | string;
  consultant_name: string;
  appointment_date_time: Date | string;
  Status: string;
  department_code: string;
}

