import { IEmployees1 } from "@acutech_WEP_GLOBAL/EMS/ems_employeesWEB/Iems_employeesWEB";
import {
  ISegmentColumnValue,
  ISegmentTabs,
} from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/ISYM_FormsRulesWEB";

export interface IMonthAtteFormTab {
  tab_monthly_attendance?: IMonthAtteTabDetails;
}

export type IMonthAtteTabDetails = {
  columns?: IColDetails;
} & ISegmentTabs;

export type IColDetails = {
  btn_approved: ISegmentColumnValue;
  btn_save: ISegmentColumnValue;
  btn_validate: ISegmentColumnValue;
};

export type IButtoFlag = "VALIDATE" | "SAVE" | "APPROVED"|"DOWNLOAD" | "UPLOAD";

export interface IButtonLoading {
  isSaving: boolean;
  isValidating: boolean;
  isApprovedButtonVisible: boolean;
}

export interface IJsonAttendanceHeader {
  employee_id: number;
  card_number: string;
  date: string;
  employee_date_ref_id: string;
  duty_assigned_number: string;
  duty_assigned_notes: string;
  is_overtime: boolean;
  overtime_reason: string;
  overtime_hours: Date | number | null | string;
  is_validated: boolean | null;
  employee_provisional_monthly_attendance_id: number | null;
  overtime_approved_by: IEmployees1 | number | null;
  overtime_end_date?: Date | null;
  overtime_start_date?: Date | null;
  is_approved: boolean;
  schedule_check_in?: Date | null;
  schedule_check_out?: Date | null;
}

export interface IJsonAttendanceDetails {
  ref_id: string;
  employee_date_ref_id: string;
  in_id?: number | null;
  in_date?: string | null;
  out_id?: number | null;
  out_date?: string | null;
  punch_time?: string | null;
  punch_biometric_id?: number | null;
  duty_assigned_number: string;
  notes: string;
  flag: "CHECKIN" | "CHECKOUT" | "TEMPIN" | "TEMPOUT" | "WRONG";
  emp_prov_monthly_attd_detail_id: number | null;
  sequence?: number;
  in_ref_id?: string | null;
  out_ref_id?: string | null;
  position: number;
  attendance_id: number | null;
}

export interface IJsonAttendanceRes {
  json_employee_attendance_header: IJsonAttendanceHeader[];
  json_employee_attendance_details: IJsonAttendanceDetails[];
}

export interface IAttendanceData {
  reference_id: string;
  ddl_duty_assigned: number;
  txt_notes?: string;
  in_notes?: string;
  out_notes?: string;
  swt_is_overtime: boolean;
  txt_ot_reason: string;
  atc_ot_approved_by: IEmployees1 | null;
  dt_ot_hours: Date | null;
  flag: "MAIN_CHECKED" | "TEMP" | "WRONG";
  id?: string;
  employee_provisional_monthly_attendance_id?: number | null;
  is_validated?: boolean;
  check_in_ref_id: string | null;
  check_out_ref_id: string | null;
  dt_check_in_wb?: Date | null;
  dt_check_out_wb?: Date | null;
  originalIndex?: number;
  dt_ot_end_time?: Date | null;
  dt_ot_start_time?: Date | null;
  position: number;
  dt_schedule_check_in?: Date | null;
  dt_schedule_check_out?: Date | null;
}

export interface IDutyList {
  employee_id: number;
  card_number: string;
  date: string;
  employee_date_ref_id: string;
  duty_assigned_number: string;
  duty_assigned_notes: string;
  is_overtime: boolean;
  overtime_reason: string;
  overtime_approved_by: IEmployees1 | null;
  overtime_hours: Date | null;
  is_validated: boolean | null;
  overtime_start_date: Date | null;
  overtime_end_date: Date | null;
  duty_assignments: IJsonAttendanceDetails[];
  employee_provisional_monthly_attendance_id: number | null;
  schedule_check_in?: Date | null;
  schedule_check_out?: Date | null;
}

export interface IAttendanceEntry {
  response_value?: string | null;
  duty_list: IDutyList[] | null;
}

export interface IEmpAttendanceRecord {
  card_number: string;
  employee_name: string;
  employee_id: number;
  department_display_name: string;
  department_name: string;
  department_code: string;
  employee_code: string;
  approval_status: boolean;
  [date: string]: string | number | IAttendanceEntry | null | boolean;
}

export interface IDataValidation {
  employee_date_ref_id: string;
  duty_assigned_number: number;
  validation_status: number;
  validation_message: string;
}

export interface IAttenValidationReq {
  attendance_json: string;
  status: boolean;
  org_id: number;
}
