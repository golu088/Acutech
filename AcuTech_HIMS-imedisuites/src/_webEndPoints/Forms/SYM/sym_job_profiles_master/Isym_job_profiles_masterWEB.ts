import { IExcludedFunctions } from "@acutech_modules/SYM/sym_user_master/Isym_user_master";
import { IEmployees1 } from "@acutech_WEP_GLOBAL/EMS/ems_employeesWEB/Iems_employeesWEB";
import { IUser } from "@acutech_WEP_GLOBAL/SYM/sym_user_login_web_page_activityWEB/Isym_user_login_web_page_activityWEB";

export interface IJobProfile { job_profile_master_id?: number | null, job_profile_name: string | null, job_profile_description?: string | null, job_profile_code?: string | null }


export interface IWebPagePermission {
  sym_user_profile_form_id?: number;
  add_allowed_new?: boolean;
  cancel_allowed_new?: boolean;
  delete_allowed_new?: boolean;
  download_allowed?: boolean | null;
  print_allowed?: boolean;
  update_allowed_new?: boolean;
  view_allowed?: boolean | null;
  status_new?: boolean;
  web_page_id?: number;
  job_profile_master_id?: number;
  web_page_name?: string;
  user_id: number;
  excluded_functions: IExcludedFunctions[];
  created_by_data_filter?: string;
  created_by_data_filter_list?: IUser[];

  updated_by_data_filter?: string;
  updated_by_data_filter_list?: IUser[];

  add_allowed?: boolean;
  cancel_allowed?: boolean;
  delete_allowed?: boolean;
  update_allowed?: boolean;
  is_advanced_customize?: boolean;

}
export interface IUserJobProfile {
  profile_name?: string | null;
  sequence_num?: number | null;
  user_jobs_profiles_id?: number | null;
  job_profile_master_id?: number | null;
}
export interface IInsertUpdateUserJobProfileWebpage {

  json_profile_data: string | null,
  status: boolean,
  user_id: number | null,
  session_id: string,
  language_id: number | null,
  location_id: number | null,
  installation_id: number | null,
  org_id: number | null,
  json_filter: string | null

}

export interface IGetUserWebPageSegmentsEP {
  user_type_web_page_segment_id: number;
  web_page_segment_id: number;
  sequence_number: number;
  web_page_id: number;
  segment_title: string;
  segment_code: string;
  segment_description: string;
  add_allowed: boolean;
  update_allowed: boolean;
  delete_allowed: boolean;
  cancel_allowed: boolean;
  print_allowed: boolean;
  view_allowed: boolean;
  user_id: number;
  segment_functions: ISegmentFunction[];
}

export interface ISegmentFunction {
  user_type_web_function_id: number;
  web_page_function_id: number;
  function_number: string;
  function_name: string;
  function_code: string;
  function_description: string;
  is_exclude: boolean;
}

export interface IInsertUpdateUserWebPageSegments {
  v_user_id: number;
  web_page_id: number;
  web_page_segment_id: number;
  job_profile_master_id: number;
  sym_user_profile_form_id: number;
  json_segment_data: string;
  flag: string;
  status: boolean;
  installation_id: number;
  org_id: number;
  json_filter: string;
}

