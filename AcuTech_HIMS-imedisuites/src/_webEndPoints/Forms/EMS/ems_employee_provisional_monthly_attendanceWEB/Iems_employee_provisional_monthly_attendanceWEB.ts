
export interface IInsertUpdateEmployeeProvMonthlyAttEP {
  flag: string;
  attendance_json: string;
  status: boolean;
  user_id?: number;
  session_id?: string;
  language_id?: number;
  location_id?: number;
  installation_id: number;
  org_id: number;
  json_filter: string;
}
