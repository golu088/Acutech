export interface IDataTrasnferStatus {
  label: string;
  code: string;
}

export interface ABDMDataUploaderRequestModel {
  json_abdm_filter: string;
  flag?: string | null;
  user_id?: number | null;
  session_id?: string | null;
  language_id?: number | null;
  location_id?: number | null;
  org_id: number;
  installation_id?: number | null;
  json_filter?: string | null;
}


export interface IAbdmDataLinkTransPermission {
      add_allowed: boolean;
      view_allowed: boolean;
      update_allowed: boolean;
      delete_allowed: boolean;
      print_allowed_allowed: boolean;
}

export interface IABDMPushDataEP {
  ref_id: number;
  ref_number: string;
  hi_type: string;
  flag: string;
  status: boolean;
  user_id: number;
  session_id: string;
  language_id: number;
  location_id: number;
  org_id: number;
  installation_id: number;
  json_filter: string;
}


