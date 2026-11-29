import { ReferenceType } from "@floating-ui/react";
import {
  ISegmentColumnValue,
  ISegmentTabs,
} from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/ISYM_FormsRulesWEB";
export interface IFloadingRefs {
  reference: React.MutableRefObject<ReferenceType | null>;
  floating: React.MutableRefObject<HTMLElement | null>;
  setReference: (node: ReferenceType | null) => void;
  setFloating: (node: HTMLElement | null) => void;
}

export interface IElectItemsTabs {
  tab_billing_elect_items?: IBillingElectTabDetails;
  tab_patient_details?: IPatientDetailsTabDetails;
  tab_bill_details?: IBillDetailsTabDetails;
  tab_item_details?: IItemDetailsTabDetails;
  tab_identified_lab?: IIdentifiedLabTabDetails;
  tab_unidentified_lab?: IUnidentifiedLabTabDetails;
  tab_update_single_item?: IUpdateSingleItemTabDetails;
}

export interface IBillingElectColumnDetails {
  tgl_house_type: ISegmentColumnValue;
  ddl_department: ISegmentColumnValue;
  txt_search_key: ISegmentColumnValue;
  btn_search: ISegmentColumnValue;
  btn_clear: ISegmentColumnValue;
}
export type IBillingElectTabDetails = {
  columns?: IBillingElectColumnDetails;
} & ISegmentTabs;
export interface IPatientDetailsColumnDetails {}
export type IPatientDetailsTabDetails = {
  columns?: IPatientDetailsColumnDetails;
} & ISegmentTabs;
export interface IBillDetailsColumnDetails {
  temp_bill_no: ISegmentColumnValue;
  bill_on: ISegmentColumnValue;
  bill_by: ISegmentColumnValue;
}
export type IBillDetailsTabDetails = {
  columns?: IBillDetailsColumnDetails;
} & ISegmentTabs;

export interface IItemDetailsColumnDetails {
  btn_save: ISegmentColumnValue;
  btn_revoke: ISegmentColumnValue;
  atc_lab_name: ISegmentColumnValue;
  dt_request_date: ISegmentColumnValue;
}
export type IItemDetailsTabDetails = {
  columns?: IItemDetailsColumnDetails;
} & ISegmentTabs;

export interface IIdentifiedLabColumnDetails {
  lbl_lab_name: ISegmentColumnValue;
  sl_no: ISegmentColumnValue;
  item_name: ISegmentColumnValue;
  status: ISegmentColumnValue;
  action: ISegmentColumnValue;
}
export type IIdentifiedLabTabDetails = {
  columns?: IIdentifiedLabColumnDetails;
} & ISegmentTabs;
export interface IUnidentifiedLabColumnDetails {
  count: ISegmentColumnValue;
  sl_no: ISegmentColumnValue;
  item_name: ISegmentColumnValue;
  atc_lab_name: ISegmentColumnValue;
  status: ISegmentColumnValue;
  action: ISegmentColumnValue;
}
export type IUnidentifiedLabTabDetails = {
  columns?: IUnidentifiedLabColumnDetails;
} & ISegmentTabs;
export interface IUpdateSingleItemColumnDetails {
  department_name: ISegmentColumnValue;
  item_name: ISegmentColumnValue;
  current_status: ISegmentColumnValue;
  atc_lab_name: ISegmentColumnValue;
  dt_request_date: ISegmentColumnValue;
  btn_dismiss: ISegmentColumnValue;
  btn_update: ISegmentColumnValue;
}
export type IUpdateSingleItemTabDetails = {
  columns?: IUpdateSingleItemColumnDetails;
} & ISegmentTabs;
