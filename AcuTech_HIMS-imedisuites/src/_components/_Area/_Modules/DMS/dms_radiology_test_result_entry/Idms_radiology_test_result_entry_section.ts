import { ReferenceType } from "@floating-ui/react";

import {
  ISegmentColumnValue,
  ISegmentTabs,
} from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/ISYM_FormsRulesWEB";
export interface IRadiologyTestResultTabs {
  tab_radiology_test_result_entry?: IRadioActionContTabDetails;
  tab_radiology_test_type_details_template?: IRadiotestTypeDetailsTabDetails;
  tab_radiology_investigation_list?: IRadioInvestiListTabDetails;
  tab_radiology_navigator_list?: IRadioNavigatorTabDetails;
  tab_investigation_list_filter_tabs?: IInvetigationFilterTabDetails;
}
export interface IInvetigationFilterColumnDetails {
  swt_print_with_heading: ISegmentColumnValue;
  swt_attached_digital_signature: ISegmentColumnValue;
  btn_print: ISegmentColumnValue;
}
export type IInvetigationFilterTabDetails = {
  columns?: IInvetigationFilterColumnDetails;
} & ISegmentTabs;
export interface IRadioNavigatorColumnDetails {
  btn_advance_filter: ISegmentColumnValue;
  btn_clear: ISegmentColumnValue;
  btn_search: ISegmentColumnValue;
  ddl_category: ISegmentColumnValue;
  ddl_entry_status: ISegmentColumnValue;
  ddl_result_status: ISegmentColumnValue;
  dt_from_date: ISegmentColumnValue;
  dt_to_date: ISegmentColumnValue;
  txt_search_key: ISegmentColumnValue;
  tabs_test_types: ISegmentColumnValue;
}
export type IRadioNavigatorTabDetails = {
  columns?: IRadioNavigatorColumnDetails;
} & ISegmentTabs;
export interface IRadioInvestiListColumnDetails {
  lbl_totalcount: ISegmentColumnValue;
  btn_width: ISegmentColumnValue;
  ddl_category: ISegmentColumnValue;
  ddl_group_by: ISegmentColumnValue;
  txt_filter_key: ISegmentColumnValue;
}
export type IRadioInvestiListTabDetails = {
  columns?: IRadioInvestiListColumnDetails;
} & ISegmentTabs;

export interface IRadiotestTypeDetailsColumnDetails {}
export type IRadiotestTypeDetailsTabDetails = {
  columns?: IRadiotestTypeDetailsColumnDetails;
} & ISegmentTabs;
export interface IRadioActionContColumnDetails {
  ddl_default_radiologist_1: ISegmentColumnValue;
  ddl_default_radiologist_2: ISegmentColumnValue;
  ddl_default_radiologist_3: ISegmentColumnValue;
  btn_save: ISegmentColumnValue;
  btn_approve: ISegmentColumnValue;
  btn_disapprove: ISegmentColumnValue;
}
export type IRadioActionContTabDetails = {
  columns?: IRadioActionContColumnDetails;
} & ISegmentTabs;

export interface INavigatorItem {
  requisition_no?: string;
  registration_no?: string;
  test_result_id?: number;
  bill_type?: string;
  from_date?: string;
  test_name?: string;
  to_date?: string;
  equipment_no?: string;
  casuality_no?: string;
  category?: string;
  entry_status?: string;
  result_entry?: string;
  serial_no?: string;
  bill_date_time?: string;
  temp_bill?: string;
  addmission_no?: string;
  patients_name?: string;
  age?: string;
  gender?: string;
  equipment_name?: string;
  equipment_model_no?: string;
  requisition_date?: string;
  manufacturer?: string;
  opd_bill_no?: string;
}
export interface IFloadingRefs {
  reference: React.MutableRefObject<ReferenceType | null>;
  floating: React.MutableRefObject<HTMLElement | null>;
  setReference: (node: ReferenceType | null) => void;
  setFloating: (node: HTMLElement | null) => void;
}

export interface IMammogramImageUploader {
  path?: string;
}

export interface IMammogramTableImageUploader {
  upload_document_id?: number;
  document_name?: string;
  document_description?: string;
  id?: number;
  status?: boolean;
}

export interface IMammogramField {
  id?: number;
  field_name?: string | null;
  field_type?: string;
  seq_no?: number;
  is_pridefine?: boolean;
  Field_value?: string;
}

export interface IMammogramTable {
  id?: number;
  show_direction?: boolean;
  field?: IMammogramField[];
  value?: IMammogramField[];
}

export interface ICurrentResult {
  txt_discription_label: string;
  txt_remarks_label: string;
  txt_pap_label?: string;
  ddl_impression_label?: string;
  ck_impression_label?: string;
  txt_discription?: string | undefined;
  entered_by?: string | undefined;
  txt_remarks?: string | undefined;
  instruction_type?: string;
  ck_impression?: string;
  ddl_impression: string;
  txt_pap?: string;
  is_mammogram_table_image_uploader?: boolean;
  ddl_direction_level?: string;
  entered_by_label?: string;
  machine_detail_label?: string;
  machine_item_code?: string;
  machine_name?: string;
  mammogram_table_image_uploader?: IMammogramTableImageUploader[];
  mammogram_table?: IMammogramTable[];
}

export interface IJsonMammogram {
  reference_id?: string;
  id?: number;
  billing_line_id?: number;
  item_id?: number;
  chk_checkbox?: boolean;
  test_type?: string;
  ddl_radiologist?: string;
  item_name?: string;
  status: string;
  category?: string;
  sample_date?: string;
  sample_type?: string;
  collected_by?: string;
  lab_no?: string;
  current_result?: ICurrentResult;
  last_result?: ILastResult;
}
export interface ILastResult {
  txt_discription: string;
  txt_remarks: string;
  machine_detail_label: string;
  machine_item_code: string;
  machine_name: string;
  txt_discription_label: string;
  txt_remarks_label: string;
  txt_pap_label?: string;
  ddl_impression_label?: string;
  ck_impression_label?: string;
  entered_by?: string | undefined;
  instruction_type?: string;
  ck_impression?: string;
  ddl_impression: string;
  txt_pap?: string;
  is_mammogram_table_image_uploader?: boolean;
  ddl_direction_level?: string;
  entered_by_label?: string;
  mammogram_table_image_uploader?: IMammogramImageUploader[];
  mammogram_table?: IMammogramTable[];
}
export interface IJsonData {
  status?: string;
  patients_id?: string;
  billing_header_id?: string;
  temp_bill_no?: string;
  count?: string;
  json_mammogram?: IJsonMammogram[];
  json_echo?: [];
}

export interface INavigatorData {
  billing_number: string;
  billing_class: string;
  patient_name: string;
  patient_id: number;
  billing_header_id: number;
  ssn: string;
  billing_date: string;
  save_status: string;
  valuecolor: string;
  approve_status: string;
  billing_items: {
    item_name: string;
    status: string;
    billing_line_id: number;
  }[];
  reference_number: number | null;
  gender: string;
  age: string;
  patient_test_result_id: number | null;
  tested_by: string | null;
  tested_by_2: string | null;
  tested_by_3: string | null;
  patient_encounter_id?: number;
  opd_bill_no?: string;
}

export interface IHeaderData {
  department_name: string;
  billing_header_id: number;
  billing_line_id: number;
  item_id: number;
  item_name: string;
  line_number: number;
  package_name: string | null;
  patho_test_type: string;
  pending_status: string;
  sample_required: string;
  save_status: string;
  save_status_value: string;
  service_department_id: number;
  test_category_ids: string | null;
  test_category_name: string;
}
