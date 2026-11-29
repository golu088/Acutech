import {
  ISegmentColumnValue,
  ISegmentTabs,
} from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/ISYM_FormsRulesWEB";

export interface IEmrOpdBookFormTab {
  tab_filter?: IEmrFilterTabDetails;
  tab_table_view?: IEmrTableTabDetails;
  column_form_rule_id?: number | null | undefined;
  form_name?: string | null | undefined;
  display_name?: string | null | undefined;
}

export type IEmrFilterTabDetails = {
  columns?: IEmrFilterColDetails;
} & ISegmentTabs;

export type IEmrFilterColDetails = {
  dt_from_date: ISegmentColumnValue;
  dt_to_date: ISegmentColumnValue;
  ddl_department_id: ISegmentColumnValue;
  ddl_doctor_ids: ISegmentColumnValue;
  ddl_slot_times: ISegmentColumnValue;
  ddl_booking_source: ISegmentColumnValue;
  ddl_status: ISegmentColumnValue;
  txt_search_key: ISegmentColumnValue;
  btn_search_button: ISegmentColumnValue;
  txt_filter_data: ISegmentColumnValue;
  lbl_count: ISegmentColumnValue;
  btn_clear_all: ISegmentColumnValue;
  ddl_display_monitor_num: ISegmentColumnValue;
  ddl_room_name: ISegmentColumnValue;
};


export type IEmrTableTabDetails = {
    columns?: IEmrTableColDetails;
  } & ISegmentTabs;
  
  export type IEmrTableColDetails = {
    lbl_sl_no: ISegmentColumnValue;
    lbl_consultant_name: ISegmentColumnValue;
    lbl_appointment_date: ISegmentColumnValue;
    lbl_slot_time: ISegmentColumnValue;
    lbl_patient_details: ISegmentColumnValue;
    lbl_visiting_status: ISegmentColumnValue;
    lbl_booking_source: ISegmentColumnValue;
    lbl_token_no: ISegmentColumnValue;
    lbl_booking_date: ISegmentColumnValue;
    lbl_advance_booking_no: ISegmentColumnValue;
    lbl_opd_visit_no: ISegmentColumnValue;
    lbl_payment_status: ISegmentColumnValue;
    lbl_appointment_status: ISegmentColumnValue;
    lbl_action: ISegmentColumnValue;
    lbl_cell_phone: ISegmentColumnValue;

  };