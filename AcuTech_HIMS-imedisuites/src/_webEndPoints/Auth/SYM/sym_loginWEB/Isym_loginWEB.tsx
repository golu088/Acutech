export interface IExpireSessionEP {
  session_id: string;
  flag?: string | null;
  status?: boolean;
  user_id: number;
  session_id_current?: string;
  language_id?: number;
  location_id?: number;
  org_id?: number;
  installation_id?: number;
  json_filter?: string;
}