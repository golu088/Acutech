import { buttonCodes } from "../../../../_Layouts/CommonSubheaderButton1";

import {
  ISegmentColumnValue,
  ISegmentTabs,
} from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/ISYM_FormsRulesWEB";



export interface IUserActivityAuditRef
{
    userActivityAudit: (web_page_id:number,web_page_name:string| null | undefined,module_name:string,activity_type:buttonCodes,argument1:string,argument2:string,argument3:string,argument4:string,referrer_url:string) => JSON;

}

export type IUser={
    user_id:number;
    user_name:string;
  }

  
  export interface IInitValue {
    atc_user_name?:IUser | null;
    dt_from_date?: Date;
    dt_to_date?: Date;
    searchText?: string;
    ddl_user_activity_type?:string[] |null;
  }


  export interface IListData{
    user_name: string    ,
    login_name: string,
    full_name: string,
    gender: string,
    user_type: string,
    ip_address: string,
    machine_name: string,
    in_server_time: string,
    out_server_time: string,
    browser_name: string,
    login_source: string,
    mac_address: string,
    os_version: string,
    web_page_name: string,
    web_page_type: string,
    visit_on: string,
    visit_upto: string,
    activity_date: string,
    activity_type: string,
    activity_specification: string,
    activity_module: string,
    session_id: string,
  }
export interface IProps {
  segmentLabelDetails: IUserActivityDetails | undefined;
  rowData: IListData[];
  isLoading:boolean;
}


export interface IUserActivityType
{
  quick_code_value_id:number;
  value:string;
  description:string;
  quick_code_set_id:number;

}
  
export type ActivityFieldType = "USER_NAME" |"FROM_DATE" |"TO_DATE" |"ACTIVITY_TYPE";


export interface IRowData {
  user_name: string,
  login_name: string,
  full_name: string,
  gender: string,
  user_type: string,
  ip_address: string,
  machine_name: string,
  in_server_time: string,
  out_server_time: string,
  browser_name: string,
  login_source: string,
  mac_address: string,
  os_version: string,
  web_page_name: string,
  web_page_type: string,
  visit_on: string,
  visit_upto: string,
  activity_date: string,
  activity_type: string,
  activity_specification: string,
  activity_module: string,
  session_id: string,
}


export interface IUserActivityFilterTab {
  tba_user_login_activity_filter?: IUserActivityFilter;
  tba_user_login_activity_details?: IUserActivityDetails;
  column_form_rule_id?: number | null | undefined;
  form_name?: string | null | undefined;
  display_name?: string | null | undefined;

}

export type IUserActivityFilter = {
  columns?: IUserActivityFilterColumns;
} & ISegmentTabs;
export type IUserActivityDetails = {
  columns?: IUserActivityDetailsColumns;
} & ISegmentTabs;

interface IUserActivityDetailsColumns {
  tbl_user_name: ISegmentColumnValue;
  tbl_user: ISegmentColumnValue;
  tbl_user_type: ISegmentColumnValue;
  tbl_user_details: ISegmentColumnValue;
  tbl_web_page_name: ISegmentColumnValue;
  tbl_visit_on: ISegmentColumnValue;
  tbl_activity_type: ISegmentColumnValue;
  tbl_activity_module: ISegmentColumnValue;
  tbl_web_page_activity: ISegmentColumnValue;
  tbl_ip_address: ISegmentColumnValue;
  tbl_login_source: ISegmentColumnValue;
  tbl_session_id: ISegmentColumnValue;
  tbl_login_details: ISegmentColumnValue;
  tbl_log_in_time:ISegmentColumnValue;
  tbl_log_out_time:ISegmentColumnValue;
  lbl_list:ISegmentColumnValue;
  lbl_table:ISegmentColumnValue;
  tbl_sl_no:ISegmentColumnValue;
}
interface IUserActivityFilterColumns {
  dt_from_date: ISegmentColumnValue;
  dt_to_date: ISegmentColumnValue;
  atc_user_name: ISegmentColumnValue;
  ddl_user_activity_type: ISegmentColumnValue;
  btn_search: ISegmentColumnValue;
}