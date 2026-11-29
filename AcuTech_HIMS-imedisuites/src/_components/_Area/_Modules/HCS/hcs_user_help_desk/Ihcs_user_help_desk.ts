import { IAppoitmentDoctor, IAppoitmentPatient, ISavedAppotmentStatus } from "@acutech_modules/MSM/AppointmentList/IAppointmentList";
import {
  ISegmentColumnValue,
  ISegmentTabs,
} from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/ISYM_FormsRulesWEB";

export interface IHelpDesh1DefValue {
  tgl_filter_flag: string;
  ddl_sponsor_id: number;
  dt_from_date: Date;
  dt_to_date: Date;
  txt_search_key: string;
  txt_page_size: number;
  ddl_nursing_station_id: number;
  uid?: string;
}

export interface IHelpDesh1OPDDefValue {
  ddl_doctor_id?: number;
  ddl_department_id?: number;
  ddl_room_display_group_ids?: string[] | string | null;
  ddl_room_ids?: string[] | string | null;
  ddl_status_ids?: string[] | string | null;
  dt_from_date?: Date;
  dt_to_date?: Date;
  txt_search_key?: string;
  uid?: string;
  ddl_slot_time?: string;
  ddl_booking_source?: number;
  txt_filter?: string;
}

export interface IHelpDesh1OPDDefValue2 {
  ddl_doctor_ids?: string[] | string | [];
  ddl_department_id?: number;
  ddl_room_display_group_ids?: string | [];
  ddl_room_ids?: string | [];
  ddl_status_ids?: string | [];
  dt_from_date?: Date;
  dt_to_date?: Date;
  txt_search_key?: string;
  uid?: string;
  ddl_slot_time?: string;
  ddl_booking_source?: number;
  txt_filter?: string;
}

export interface IUserHelpDesk1Response {
  installation_id: number;
  pt_attd_name: string;
  patient_admission_number: string;
  transaction_org_id: number;
  patient_encounter_id: number;
  encounter_type: string;
  contact_number: string;
  patient_address_details: string | IPatientAddressDetails;
  doctor_list: string | IDoctorList[];
  Adm_Date: string;
  adjusted_encounter_date_time: string;
  actual_encounter_date_time: string;
  fath_spouse: string;
  patient_details: string | IPatientDetails;
  Release_Date: Date;
  released_date_time: Date;
  encounter_date: string;
  STATUS: string;
  discharge_reason: string;
  bed_number: string;
  customer_number: string;
  customer_name: string;
  attendent_details: IAttendentDetails;
  billing_number: string;
}

export interface IDoctorList {
  employee_name?: string;
}

export interface IPatientAddressDetails {
  add_line1: string;
  add_line2: string;
  city: string;
  address_type_code: string;
}

export interface IPatientDetails {
  patient_id: number;
  ssn: string;
  patient_name: string;
  gender: string;
  age: string;
  avatar: string;
}

export interface IAttendentDetails {
  bed_number?: string;
  attendent_detail?: string;
}

export interface IHcsUserHelpDeskFormTab {
  tab_filter?: IHcsUserHelpDeskFilterTabDetails;
  tab_table_view?: IHcsUserHelpDeskTableTabDetails;
  tab_bill_type_tabs?: IHcsUserHelpDeskBillTabDetails;
  tab_opd_filter?: IHcsOpdFilterTabDetails;
  tab_opd_table_view?: IHcsOpdTableTabDetails;
  column_form_rule_id?: number | null | undefined;
  form_name?: string | null | undefined;
  display_name?: string | null | undefined;
}

export type IHcsUserHelpDeskFilterTabDetails = {
  columns?: IHcsUserHelpDeskFilterColDetails;
} & ISegmentTabs;

export type IHcsUserHelpDeskFilterColDetails = {
  dt_to_date: ISegmentColumnValue;
  dt_from_date: ISegmentColumnValue;
  txt_search_key: ISegmentColumnValue;
  ddl_sponsor_id: ISegmentColumnValue;
  txt_page_size: ISegmentColumnValue;
  dt_all_between: ISegmentColumnValue;
  dt_admitted: ISegmentColumnValue;
  dt_disc_between: ISegmentColumnValue;
  dt_admitted_between: ISegmentColumnValue;
  btn_search: ISegmentColumnValue;
  btn_clear_all: ISegmentColumnValue;
  lbl_count: ISegmentColumnValue;
  tbl_btn_filter: ISegmentColumnValue;
  lib_button_set: ISegmentColumnValue;
};

export type IHcsUserHelpDeskTableTabDetails = {
  columns?: IHcsUserHelpDeskTablerColDetails;
} & ISegmentTabs;

export type IHcsUserHelpDeskTablerColDetails = {
  lbl_serial_number: ISegmentColumnValue;
  lbl_registration_number: ISegmentColumnValue;
  lbl_admission_num: ISegmentColumnValue;
  lbl_patient_details: ISegmentColumnValue;
  lbl_sponsor: ISegmentColumnValue;
  lbl_bed_number: ISegmentColumnValue;
  lbl_adm_disc_date: ISegmentColumnValue;
  lbl_disc_reason: ISegmentColumnValue;
  lbl_address_city: ISegmentColumnValue;
  lbl_ipd_number: ISegmentColumnValue;
  lbl_father_spouse: ISegmentColumnValue;
  lbl_status: ISegmentColumnValue;
  lbl_attendentent: ISegmentColumnValue;
  lbl_consultation_name: ISegmentColumnValue;
  discharge_number: ISegmentColumnValue;
};

export type IHcsUserHelpDeskBillTabDetails = {
  columns?: IHcsUserHelpDeskBillColDetails;
} & ISegmentTabs;

export type IHcsUserHelpDeskBillColDetails = {
  tab_ipd: ISegmentColumnValue;
  tab_opd: ISegmentColumnValue;
};

export interface IPatientVisitorDetail {
  patient_id: number;
  ssn: string;
  gender: string;
  age: string;
  avatar: string;
  patient_visitor_name: string;
}

export interface IGetUserOPDHelpDeskEP {
  calendar_value_id: number;
  employee_id: number;
  status_id: number;
  display_group_id: number;
  exam_room_id: number;
  service_booking_id: number;
  status: string;
  token_number: string;
  visited_on: object;
  visit_against: string;
  patient_visitor_details: IPatientVisitorDetail;
  doctor_name: string;
  visit_time: string;
  appointment_date: string;
  billing_number: string;
  advance_booking_number: string;
  status_value: string;
  is_bill_created: boolean;
  is_advanced_booking_only?: boolean;
  advance_booking_id?: number;
  booking_date?: string;
  booking_number?: string;

  patient_encounter_id: number;
  booking_id: number;
  billing_header_id?: number;
  department_id?: number;
  doctor_id?: number;
  prescription_detail_id?: number;
  saved_status: ISavedAppotmentStatus;
  patient?: IAppoitmentPatient,
  doctor_details: IAppoitmentDoctor;
  prescription_number: string;
  visit_type: string;
  appointment_status: string;
  slot_time: string;
  file_name: string;
}

export type IHcsOpdFilterTabDetails = {
  columns?: IHcsOpdFilterColDetails;
} & ISegmentTabs;

export type IHcsOpdFilterColDetails = {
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
};


export type IHcsOpdTableTabDetails = {
  columns?: IHcsOpdTableColDetails;
} & ISegmentTabs;

export type IHcsOpdTableColDetails = {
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
  lbl_department: ISegmentColumnValue;
};
