import {
  ISegmentColumnValue,
  ISegmentTabs,
} from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/ISYM_FormsRulesWEB";

export interface IReFormTab {
  tab_filter?: IReFilterTabDetails;
  tab_table?: IReTableTabDetails;
  column_form_rule_id?: number | null | undefined;
  form_name?: string | null | undefined;
  display_name?: string | null | undefined;
}

export type IReFilterTabDetails = {
  columns?: IReFilterColDetails;
} & ISegmentTabs;

export type IReFilterColDetails = {
  lbl_entry_date: ISegmentColumnValue;
  tbl_btn_date_range: ISegmentColumnValue;
  dt_from_date: ISegmentColumnValue;
  dt_to_date: ISegmentColumnValue;
  txt_search_key: ISegmentColumnValue;
  btn_search: ISegmentColumnValue;
  btn_clear_all: ISegmentColumnValue;
  lbl_re_count: ISegmentColumnValue;
  lbl_row_count: ISegmentColumnValue;
  lbl_selected_count: ISegmentColumnValue;
  lbl_normal_count: ISegmentColumnValue;
  lbl_total_count: ISegmentColumnValue;
};


export type IReTableTabDetails = {
    columns?: IReTableColDetails;
  } & ISegmentTabs;
  
  export type IReTableColDetails = {
  lbl_checkbox_selection: ISegmentColumnValue;
  lbl_sl_no: ISegmentColumnValue;
  lbl_uhid_no: ISegmentColumnValue;
  lbl_billing_date: ISegmentColumnValue;
  lbl_patient_details: ISegmentColumnValue;
  lbl_department_name: ISegmentColumnValue;
  lbl_patient_registration_date: ISegmentColumnValue;
  lbl_total_revisit: ISegmentColumnValue;
  lbl_last_department_id: ISegmentColumnValue;
  lbl_doctor_id: ISegmentColumnValue;
  lbl_is_visit_charge: ISegmentColumnValue;
  lbl_source: ISegmentColumnValue;
  };



export interface IReSearchFilterDefaultValue {
  dt_from_date:Date | null,
  dt_to_date:Date | null,
  tbl_btn_date_range: string;
  txt_search_key:string;
  uid:string;
  dt_entry_date: Date;
}



export interface IGetPatientCountForResearchEP {
  normal_count: number;
  re_count: number;
}
