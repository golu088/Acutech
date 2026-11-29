import {
  ISegmentColumnValue,
  ISegmentTabs,
} from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/ISYM_FormsRulesWEB";
import { ReferenceType } from "@floating-ui/react";

export interface IFinalizeBillTabs {
  tab_patient_detail?: IPatientDetailsTempleteTabDetails;
  tab_bill_sattlement?: IBillSattlementTabDetails;
  tab_bill_date?: IBillDateTabDetails;
  tab_temp_bill?: ITempBillTabDetails;
  tab_bill_amount_detail?: IBillAmountDetailTabDetails;
  tab_overall_discount?: IOverAllDisTabDetails;
  tab_department_wise_discount?: IDepartmentWiseTabDetails;
  tab_finalize_btn?: IFinalizeBtnTabDetails;
  tab_reset_btn?: IResetBtnTabDetails;
  tab_freeze_btn?: IFreezeBtnTabDetails;
  tab_confirmation?: IConfirmationTabDetails;
}

export interface IConfirmationColumnDetails {
  sl_no: ISegmentColumnValue;
  billing_date: ISegmentColumnValue;
  billing_no: ISegmentColumnValue;
  doctor: ISegmentColumnValue;
  item_name: ISegmentColumnValue;
  ap_invoice_no: ISegmentColumnValue;
  btn_no: ISegmentColumnValue;
  btn_yes: ISegmentColumnValue;
  txt_msg: ISegmentColumnValue;

}
export type IConfirmationTabDetails = {
  columns?: IConfirmationColumnDetails;
} & ISegmentTabs;
export interface IFreezeBtnColumnDetails {
  ddl_freeze_by: ISegmentColumnValue;
  dt_freeze_on: ISegmentColumnValue;
  txt_remarks: ISegmentColumnValue;
  btn_close: ISegmentColumnValue;
  btn_freeze: ISegmentColumnValue;
  btn_name: ISegmentColumnValue
}
export type IFreezeBtnTabDetails = {
  columns?: IFreezeBtnColumnDetails;
} & ISegmentTabs;
export interface IResetBtnColumnDetails {
  btn_close: ISegmentColumnValue;
  btn_reset: ISegmentColumnValue;
  btn_name: ISegmentColumnValue
}
export type IResetBtnTabDetails = {
  columns?: IResetBtnColumnDetails;
} & ISegmentTabs;
export interface IFinalizeBtnColumnDetails {
  ddl_finalize_by: ISegmentColumnValue;
  dt_finalize_on: ISegmentColumnValue;
  txt_remarks: ISegmentColumnValue;
  btn_close: ISegmentColumnValue;
  btn_finalize: ISegmentColumnValue;
  btn_name: ISegmentColumnValue
}
export type IFinalizeBtnTabDetails = {
  columns?: IFinalizeBtnColumnDetails;
} & ISegmentTabs;
export interface IDepartmentWiseColumnDetails {
  department: ISegmentColumnValue;
  billing_amount: ISegmentColumnValue;
  discountable_amount: ISegmentColumnValue;
  discount_percent: ISegmentColumnValue;
  discount: ISegmentColumnValue;
  amount_after_discount: ISegmentColumnValue;
  btn_close: ISegmentColumnValue;
  btn_save: ISegmentColumnValue;
  btn_name: ISegmentColumnValue
}
export type IDepartmentWiseTabDetails = {
  columns?: IDepartmentWiseColumnDetails;
} & ISegmentTabs;
export interface IOverAllDisColumnDetails {
  ddl_discount_type: ISegmentColumnValue;
  txt_discount_percent: ISegmentColumnValue;
  txt_discount_amount: ISegmentColumnValue;
  ddl_discount_approved_by: ISegmentColumnValue;
  txt_notes: ISegmentColumnValue;
  ddl_discount_given_by: ISegmentColumnValue;
  txt_password: ISegmentColumnValue;
  btn_close: ISegmentColumnValue;
  btn_save: ISegmentColumnValue;
  btn_name: ISegmentColumnValue
}
export type IOverAllDisTabDetails = {
  columns?: IOverAllDisColumnDetails;
} & ISegmentTabs;
export interface IPatientDetailsTempleteColumnDetails { }
export type IPatientDetailsTempleteTabDetails = {
  columns?: IPatientDetailsTempleteColumnDetails;
} & ISegmentTabs;

export interface IBillSattlementColumnDetails {
  sl_no?: ISegmentColumnValue;
  bill_date_time?: ISegmentColumnValue;
  department?: ISegmentColumnValue;
  items_name?: ISegmentColumnValue;
  doctor_name?: ISegmentColumnValue;
  quantity?: ISegmentColumnValue;
  price?: ISegmentColumnValue;
  line_amount?: ISegmentColumnValue;
  discount_percent?: ISegmentColumnValue;
  discount?: ISegmentColumnValue;
  tax_code?: ISegmentColumnValue;
  tax_amount?: ISegmentColumnValue;
  final_line_amount?: ISegmentColumnValue;
  action?: ISegmentColumnValue;
  ddl_view?: ISegmentColumnValue;

}
export type IBillSattlementTabDetails = {
  columns?: IBillSattlementColumnDetails;
} & ISegmentTabs;

export interface IBillDateColumnDetails {
  avtar?: ISegmentColumnValue;
  bill_date?: ISegmentColumnValue;
  bill_times?: ISegmentColumnValue;
}
export type IBillDateTabDetails = {
  columns?: IBillDateColumnDetails;
} & ISegmentTabs;
export interface ITempBillColumnDetails {
  bill_no?: ISegmentColumnValue;
  item_count?: ISegmentColumnValue;
}
export type ITempBillTabDetails = {
  columns?: ITempBillColumnDetails;
} & ISegmentTabs;
export interface IBillAmountDetailColumnDetails {
  transaction_no?: ISegmentColumnValue;
  registration_no?: ISegmentColumnValue;
  mode?: ISegmentColumnValue;
  billing_amount?: ISegmentColumnValue;
  dues_amount?: ISegmentColumnValue;
  narration_desc?: ISegmentColumnValue;
  charge_amount?: ISegmentColumnValue;
  bill_no?: ISegmentColumnValue;
  transaction_type?: ISegmentColumnValue;
  transaction_date?: ISegmentColumnValue;
  patient_name?: ISegmentColumnValue;
  amount?: ISegmentColumnValue;
  paid_amount?: ISegmentColumnValue;
  narration?: ISegmentColumnValue;
  discount_amount?: ISegmentColumnValue;
  deposite_to?: ISegmentColumnValue;
}
export type IBillAmountDetailTabDetails = {
  columns?: IBillAmountDetailColumnDetails;
} & ISegmentTabs;

export interface UnitOfMeasurement {
  uom_id: number;
  uom_group_id: number;
  uom_code: string;
  uom_desc: string;
  value: number;
  conv_allow: number;
  uom_group_code: string;
  uom_display_name: string;
}


export interface IFloadingRefs {
  reference: React.MutableRefObject<ReferenceType | null>;
  floating: React.MutableRefObject<HTMLElement | null>;
  setReference: (node: ReferenceType | null) => void;
  setFloating: (node: HTMLElement | null) => void;
} 