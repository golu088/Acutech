import {
  ISegmentColumnValue,
  ISegmentTabs,
} from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/ISYM_FormsRulesWEB";

export interface IReciptData {
  sl_no: number;
  receipt_date1: string;
  receipt_id: number;
  receipt_number: string;
  receipt_date: string;
  receipt_date_time: string;
  receipt_type: string;
  receipt_mode: string;
  receipt_amount: string;
  patient_id: number;
  customer_name: string;
  admn_no: string;
  reg_no: string;
  bill_number: string;
  patient_name: string;
  pay_for: string;
  billing_header_id: number;
  user: string;
  receipt_by: number;
  instrument_number: string;
  customer_bank_name: string;
}

export interface IDailyCashFormTabs {
  tab_bms_daily_cash_collection_report?: IDailyCashTabDetails;
}

export type IDailyCashTabDetails = {
  columns?: IDailyCashColumnDetails;
} & ISegmentTabs;
export interface IDailyCashColumnDetails {
  ddl_view?: ISegmentColumnValue;
  dt_from?: ISegmentColumnValue;
  dt_to?: ISegmentColumnValue;
  ddl_pay_for?: ISegmentColumnValue;

  ddl_pay_mode?: ISegmentColumnValue;
  ddl_select_user?: ISegmentColumnValue;
  btn_search?: ISegmentColumnValue;
  btn_clear?: ISegmentColumnValue;
}
