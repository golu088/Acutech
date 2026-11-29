/*
 * @Author: Pradum Kumar
 * @Date: 2024-04-19 11:19:06
 * @Last Modified by: Pradum Kumar
 * @Last Modified time: 2024-04-22 18:59:30
 */

import { IDefaultField } from "./fds_patient_registration_form_address_details_segment";

// Created By Pradum On 13 April 2024
export interface IRegistrationDocumentType {
  id: string;
  ddl_document_type_id: number;
  txt_document_number: string;
  dt_issue_date: Date | null;
  ddl_issue_by_id: number;
  dt_valid_till: Date | null;
  txt_abha_address: string;
  document_ids: { upload_document_id: number }[];
  status: boolean;
}

// Created By Pradum On 15 April 2024
export interface IRegistrationAddressDetails {
  addresss_id?: number | null;
  patient_id: number | null;
  location_name: string | null;
  address1: string | null;
  address2: string | null;
  address3: string | null;
  landmark: string | null;
  country_id: number | null;
  country_name: string | null;
  state_id: number | null;
  state_name: string | null;
  district_id: number | null;
  district_name: string | null;
  city: string | null;
  zip_code: string | null;
  geo_longitude: string | null;
  geo_latitude: string | null;
  address_type_id?: string | number | null;
  address_type?: string | null;
  status: boolean;
}
export interface IAddtionData {
  ddl_blood_group_id?: number | null;
  ddl_marital_status_id?: number | null;
  ddl_nationality_id?: number | null;
  ddl_occupation_id?: number | null;
  ddl_race_id?: number | null;
  ddl_religion_id?: number | null;
  txt_home_phone_num?: string | null;
  txt_work_phone_num?: string | null;
}

export interface IPatientDetailsRef {
  getData(): { params: IRegisDetails; isValid: boolean };
  updateGetData(): { params: IRegisDetails };
  crearAll(): boolean;
}

export interface IAddressDetailsRef {
  getData(): { params: Promise<IDefaultField[]>; isValid: boolean };
  crearAll(): boolean;
}

export interface IAdditionalDetailsRef {
  getData(): { params: Promise<IAddtionData>; isValid: boolean };
  crearAll(): boolean;
}

export interface IDocumentDetailsRef {
  getData(): { params: Promise<IRegistrationDocumentType[]>; isValid: boolean };
  crearAll(): boolean;
}

export interface IPaymentMode {
  receipt_mode_id: number;
  receipt_mode_code: string;
  display_name: string;
  name: string;
  icon: React.ReactNode | string;
}
type IPhoneType = "PHONE" | "WHATSAPP" | "BOTH";
export interface IPhoneInput {
  type: IPhoneType;
  value: string;
  dialingCode: string;
}
export interface IRegisDetails {
  swt_is_abha_verified: boolean;
  patient_id: number;
  reference_id: string;
  ddl_salutation_id: number;
  txt_first_name: string;
  txt_last_name: string;
  txt_middle_name: string;
  dt_date_of_birth: Date | null;
  ddl_gender_code: string;
  txt_phone_num: string;
  txt_father_name: string;
  ddl_father_salutation_id: number;
  txt_spouse_name: string;
  ddl_spouse_salutation_id: number;
  txt_abha_num: string;
  txt_abha_address: string;
  txt_abha_address_end: string;
  ddl_mother_salutation_id: number;
  txt_mother_name: string;
  // txt_emergency_contact_name: string;
  // ddl_emergency_contact_name_salutation_id: number;
  // txt_emergency_contact_number: IPhoneInput;
  txt_alternative_phone_num: string;
  dt_registration_date: Date | null;
  txt_patient_email: string;
  img_profile_image: string | null;
  is_new: boolean;
}
export interface IList {
  patient_id: number;
  full_name: string;
  SSN: string;
  patient_registration_date: string;
  age_gender: string;
  status: boolean;
}

export type INavRef = {
  refresh(): Promise<IList>;
};
export interface ISalutation {
  salutation_id: number;
  salutation_value: string;
  sequence_number: number;
}
export interface IGenderListType {
  value: string;
  description: string;
  quick_code_set_id: number;
  quick_code_value_id: number;
  code: string;
}
export interface IPatientIds {
  patient_id: number;
  registration_id: string;
}

export interface IJSONPatientAddress {
  patient_address_id: number;
  ddl_address_type_id: number;
  txt_address1: string;
  txt_address2: string;
  txt_address3: string;
  ddl_state_id: number;
  txt_zip_code: string;
  ddl_city: { city_name: string; city_id: number };
  ddl_country_id: number;
  ddl_district_id: number;
  txt_geo_latitude: string;
  txt_geo_longitude: string;
  txt_location_name: string;
  txt_landmark: string;
  status: boolean;
}
export interface IJSONDocumentDetail {
  document_ids: IJSONDocumentId[];
  ddl_document_type_id: number;
  txt_document_number: string;
  dt_issue_date: string;
  dt_valid_till: string;
  ddl_issue_by_id: number;
  status: boolean;
}
export interface IJSONDocumentId {
  upload_document_id: number;
}

export interface IPatientItemPriceDetails {
  item_code: string;
  item_id: number;
  item_name: string;
  item_price_list_id: number;
  price_amount: number;
  price_list_id: number;
}
export interface IJSONPhone {
  dialingCode: string;
  value: string;
  type: IPhoneType;
}
export interface IJSONPatient {
  charges: {
    item_code: string;
    item_name: string;
    price_amount: number;
    price_list_id: number;
  }[];
  is_registration_charge: boolean;
  patient_id: number;
  txt_patient_number: string;
  dt_registration_date: string;
  txt_reg_no: string;
  txt_first_name: string;
  txt_last_name: string;
  txt_middle_name: string;
  dt_date_of_birth: string;
  hdn_marital_status: string;
  hdn_race: string;
  ddl_nationality_id: number;
  ddl_religion_id: number;
  ddl_occupation_id: number;
  txt_spouse_name: string;
  txt_father_name: string;
  txt_home_phone: IJSONPhone;
  txt_work_phone: IJSONPhone;
  txt_Cell_phone: IJSONPhone;
  txt_mother_name: string;
  ddl_mother_salutation_id: number;
  txt_alternative_phone_num: IJSONPhone;
  txt_patient_email: string;
  txt_emergency_contact_name: string;
  ddl_emergency_contact_name_salutation_id: number;
  Emergency_contact_number: string;
  Emergency_contact_dialing_code: string;
  Emergency_contact_type: IPhoneType;
  ddl_salutation_id: number;
  hdn_blood_group: string;
  status: boolean;
  ddl_gender_code: string;
  ddl_father_salutation_id: number;
  ddl_spouse_salutation_id: number;
  registration_type: string;
  upload_document_id: number;
  txt_abha_num: string;
  txt_abha_address: string;
  swt_is_abha_verified: boolean;
  reference_id: string;
  patient_address_info: IJSONPatientAddress[];
  json_documentDetails: IJSONDocumentDetail[];
}

export interface IChargeDetailRef {
  getData(): {
    params: {
      item_id: number;
      item_code: string;
      item_name: string;
      price_amount: number;
      is_applicable: boolean;
      price_list_id: number;
      is_registration_charge: boolean;
      is_overwrite_allowed: boolean;
      sequence_number: number;
      status: boolean;
      receipt_mode_id: number;
      receipt_mode: string;
      txt_transaction_number: string;
      txt_card_number: string;
      txt_cheque_number: string;
      txt_demand_draft_number: string;
      dt_cheque_date: string;
      dt_demand_draft_date: string;
      txt_bank_name: string;
      txt_branch_name: string;
      txt_upi_id: string;
      dt_expiry_date: string;
      ddl_deposite_to_id: string;
    };
    payment2jsons: any;
    payment1jsons: any;
  };
  clearAll: () => Promise<void>;
}

export interface IProfileValueData {
  profile_id: number;
  profile_code: string;
  profile_defind_value: string;
  profile_default_value: string;
}

export interface IWebFunction {
  function_number: string;
  function_name: string;
  function_description: string | null;
  function_code: string | null;
  is_exclude: boolean | null;
}

export interface IFunctionDetail {
  function_number: string;
  function_name: string;
  function_code: string;
  function_description: string;
  is_exclude: boolean;
  web_page_function_id: number;
}

export interface ISegment {
  web_page_segment_id: number;
  sequence_number: number;
  segment_title: string;
  segment_code: string;
  segment_description: string;
  segment_add_allowed: boolean;
  segment_update_allowed: boolean;
  segment_cancel_allowed: boolean;
  segment_delete_allowed: boolean;
  segment_print_allowed: boolean;
  segment_download_allowed: boolean;
  segment_view_allowed: boolean;
  user_type_web_page_segment_id: number;
  function_list: IFunctionDetail[];
}

export interface IPermissionConfig {
  add_allowed: boolean;
  update_allowed: boolean;
  cancel_allowed: boolean;
  delete_allowed: boolean;
  download_allowed: boolean;
  print_allowed: boolean;
  view_allowed: boolean;
  segment_list: ISegment[];
  web_functions: IWebFunction[];
}

export interface IRegistrationPermission {
  add_allowed: boolean;
  update_allowed: boolean;
  delete_allowed: boolean;
  print_allowed_allowed: boolean;
}
