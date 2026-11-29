export interface IUserList {
    user_id?: number | null;
    user_name?: string;
    first_name?: string;
    last_name?: string;
    ddl_type?: string;
    swt_status?: string;
    full_name?: string;
    salutation_id?: number | null;
}
export interface IUser {
    user_id?: number | null;
    txt_user_name?: string | null;
    first_name?: string | null;
    last_name?: string | null;
    txt_password?: string | null;
    dt_start_date?: string | null;
    dt_end_date?: string | null;
    ddl_type?: number | null;
    swt_status?: string | null;
}

export interface IInsertUpdateUser {

    json_User: string | null,
    status: boolean,
    user_id: number | null,
    session_id: string,
    language_id: number | null,
    location_id: number | null,
    installation_id: number | null,
    org_id: number | null,
    json_filter: string | null

}


export interface IInsertUpdateUserExcludeFunEP {
  v_user_id: number;
  web_page_id: number;
  json_exclude_details: string;
  status: boolean;
  language_id: number | null;
  location_id: number | null;
  installation_id: number;
  org_id: number;
  json_filter: string | null;
}


export interface IInsertUpdateUserDataFilterEP {
  json_payload: string;
  flag: string;
  status: boolean;
  language_id: number | null;
  location_id: number | null;
  installation_id: number;
  org_id: number;
  json_filter: string | null;
}

export interface IInsertUpdateUserSegmentExcludeFunEP {
  v_user_id: number;
  web_page_id: number;
  web_page_segment_id: number;
  job_profile_master_id: number;
  sym_user_profile_form_id: number;
  json_exclude_details: string;
  status: boolean;
  user_id: number;
  language_id: number | null;
  location_id: number | null;
  installation_id: number;
  org_id: number;
  json_filter: string | null;
}
