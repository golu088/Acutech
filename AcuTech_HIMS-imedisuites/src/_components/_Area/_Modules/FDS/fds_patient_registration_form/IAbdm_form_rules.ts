import {
  ISegmentColumnValue,
  ISegmentTabs,
} from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/ISYM_FormsRulesWEB";

export interface IAbdmFormTabs {
  tab_abha_details_sec?: IAbhaSecFormTabDetails;
  tab_abha_by_abha_num?: IAbhaByAbhaNumberFormTabDetails;
  tab_abha_by_mobile_num?: IAbhaByMobileFormTabDetails;
  tab_abha_by_aadhar_num?: IAbhaByAadharFormTabDetails;
  tab_abdm_details_form?: IAbdmDetailsFormTabDetails;
}
export type IAbhaSecFormTabDetails = {
  columns?: IAbhaSecFormColumnDetails;
} & ISegmentTabs;
export interface IAbhaSecFormColumnDetails {
  stepper_view: ISegmentColumnValue;
  tgl_search_abha_by: ISegmentColumnValue;
}
export type IAbhaByAbhaNumberFormTabDetails = {
  columns?: IAbhaByAbhaNumberFormColumnDetails;
} & ISegmentTabs;
export interface IAbhaByAbhaNumberFormColumnDetails {
  txt_enter_abha_no: ISegmentColumnValue;
  btn_search: ISegmentColumnValue;
  btn_clear: ISegmentColumnValue;
  txt_enter_otp: ISegmentColumnValue;
  btn_verify: ISegmentColumnValue;
}

export type IAbhaByMobileFormTabDetails = {
  columns?: IAbhaByMobileFormColumnDetails;
} & ISegmentTabs;
export interface IAbhaByMobileFormColumnDetails {
  txt_enter_mobile_no: ISegmentColumnValue;
  btn_search: ISegmentColumnValue;
  btn_clear: ISegmentColumnValue;
  txt_sl_no: ISegmentColumnValue;
  txt_profile: ISegmentColumnValue;
  txt_name: ISegmentColumnValue;
  txt_abha_no: ISegmentColumnValue;
  txt_verified_status: ISegmentColumnValue;
  txt_abha_address: ISegmentColumnValue;
  txt_action: ISegmentColumnValue;
  txt_enter_otp: ISegmentColumnValue;
  btn_verify: ISegmentColumnValue;
}
export type IAbhaByAadharFormTabDetails = {
  columns?: IAbhaByAadharFormColumnDetails;
} & ISegmentTabs;
export interface IAbhaByAadharFormColumnDetails {
  txt_enter_aadhar_no: ISegmentColumnValue;
  btn_search: ISegmentColumnValue;
  btn_clear: ISegmentColumnValue;
  txt_mobile_no: ISegmentColumnValue;
  txt_enter_otp: ISegmentColumnValue;
  btn_verify: ISegmentColumnValue;
}

export type IAbdmDetailsFormTabDetails = {
  columns?: IAbdmDetailsFormColumnDetails;
} & ISegmentTabs;
export interface IAbdmDetailsFormColumnDetails {
  txt_abha_num: ISegmentColumnValue;
  txt_abha_address: ISegmentColumnValue;
  txt_abha_status: ISegmentColumnValue;
  txt_salutation: ISegmentColumnValue;
  txt_first_name: ISegmentColumnValue;
  txt_middle_name: ISegmentColumnValue;
  txt_last_name: ISegmentColumnValue;
  txt_date_of_birth: ISegmentColumnValue;
  txt_gender: ISegmentColumnValue;
  txt_mobile: ISegmentColumnValue;
  txt_mobile_verified: ISegmentColumnValue;
  txt_state: ISegmentColumnValue;
  txt_district: ISegmentColumnValue;
  txt_subdistrict: ISegmentColumnValue;
  txt_town: ISegmentColumnValue;
  txt_address: ISegmentColumnValue;
  txt_pin_code: ISegmentColumnValue;
  txt_kyc_verified: ISegmentColumnValue;
  txt_verification_status: ISegmentColumnValue;
  txt_verification_type: ISegmentColumnValue;
  txt_source: ISegmentColumnValue;
  txt_abha_created_date: ISegmentColumnValue;
  txt_auth_method: ISegmentColumnValue;
  txt_localized_detail_name: ISegmentColumnValue;
  txt_localized_detail_state: ISegmentColumnValue;
  txt_localized_detail_district: ISegmentColumnValue;
  txt_localized_detail_village: ISegmentColumnValue;
  txt_localized_detail_ward: ISegmentColumnValue;
  txt_localized_detail_gender: ISegmentColumnValue;
  profile_photo: ISegmentColumnValue;
  kyc_photo: ISegmentColumnValue;
  btn_close: ISegmentColumnValue;
  btn_save: ISegmentColumnValue;
}

export interface IAbhaProfile {
  abha_number: string;
  preferred_abha_address: string;
  mobile: string;
  mobile_verified: boolean;
  first_name: string;
  middle_name: string;
  last_name: string;
  full_name: string;
  year_of_birth: number;
  day_of_birth: number;
  month_of_birth: number;
  gender: string;
  abha_status: string;
  state_code: string;
  district_code: string;
  pincode: string;
  address: string;
  state_name: string;
  district_name: string;
  subdistrict_name: string;
  town_name: string;
  kyc_verified: boolean;
  verification_status: string;
  verification_type: string;
  source: string;
  abha_created_date: string;
  profile_photo: string;
  kyc_photo: string;
  auth_method: string;
  localized_detail_name: string;
  localized_detail_state: string;
  localized_detail_district: string;
  localized_detail_village: string;
  localized_detail_ward: string;
  localized_detail_gender: string;
  localized_label_name: string;
  localized_label_abha_number: string;
  localized_label_abha_address: string;
  localized_label_gender: string;
  localized_label_dob: string;
  localized_label_mobile: string;
  abha_profile_master_id: number;
  state_id: number;
  district_id: number;
}

export interface IAbhaProfileTbl {
  authResult: string;
  message: string;
  txnId: string;
  ABHANumber: string;
  preferredAbhaAddress: string;
  name: string;
  abhaStatus: string;
  mobileVerified: boolean;
  verifiedStatus: string;
  verificationType: string;
  kycVerified: boolean;
  abha_profile_response_id: number;
}
