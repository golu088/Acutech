import { ReferenceType } from "@floating-ui/react";
import {
  ISegmentColumnValue,
  ISegmentTabs,
} from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/ISYM_FormsRulesWEB";
import { ITabularTest } from "./dms_pathology_tabluar_seg";
import { String } from "lodash";
export interface IPathologyTestResultTabs {
  tab_pathology_test_result_entry?: IPathoActionContTabDetails;
  tab_pathology_test_type_details_template?: IPathotestTypeDetailsTabDetails;
  tab_pathology_investigation_list?: IPathoInvestiListTabDetails;
  tab_pathology_navigator_list?: IPathoNavigatorTabDetails;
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
export interface IPathoNavigatorColumnDetails {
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
  tgl_check_all: ISegmentColumnValue;
}
export type IPathoNavigatorTabDetails = {
  columns?: IPathoNavigatorColumnDetails;
} & ISegmentTabs;
export interface IPathoInvestiListColumnDetails {
  ddl_category: ISegmentColumnValue;
  ddl_group_by: ISegmentColumnValue;
  txt_filter_key: ISegmentColumnValue;
}
export type IPathoInvestiListTabDetails = {
  columns?: IPathoInvestiListColumnDetails;
} & ISegmentTabs;

export interface IPathotestTypeDetailsColumnDetails {}
export type IPathotestTypeDetailsTabDetails = {
  columns?: IPathotestTypeDetailsColumnDetails;
} & ISegmentTabs;
export interface IPathoActionContColumnDetails {
  ddl_default_pathologist_1: ISegmentColumnValue;
  ddl_default_pathologist_2: ISegmentColumnValue;
  ddl_default_pathologist_3: ISegmentColumnValue;
  btn_save: ISegmentColumnValue;
  btn_approve: ISegmentColumnValue;
  btn_disapprove: ISegmentColumnValue;
}
export type IPathoActionContTabDetails = {
  columns?: IPathoActionContColumnDetails;
} & ISegmentTabs;
export interface IInvestigationFilter {
  txt_filter_key: string;
  ddl_category: string;
  ddl_group_by: string;
  swt_print_Template: boolean;
}
export interface IGetNumericData {
  params: IBillingLine[];
}
export interface IInvNumericDataRef {
  getData(): IGetNumericData;
}
export interface ISampleNumData {
  chk_checkbox: boolean;
  dt_report_date: Date | string;
  dt_report_time: string;
  test_type: string;
  component_name: string;
  txt_result: string;
  uom_type: string;
  category: string;
  ref_range: string;
  status: string;
  last_result: string;
  entered_by: string;
  collected_by: string;
  sample_date: string;
  sample_type: string;
  machine_details: { machine_name: string; machine_code: string };
  txt_discription: string;
  txt_remarks: string;
  instruction_type: string;
  ddl_pathologist: string;
}
export type buttonCodes = "Print";
export interface INumClubSampleData {
  chk_checkbox: boolean;
  test_type: string;
  test_name: string;
  dt_report_date: Date | string;
  dt_report_time: string;
  numeric_club_lines: {
    component_name: string;
    ddl_uom: string;
    ref_range: string;
    txt_results: string;
    last_result: string;
    entered_by: string;
    machine_details: { machine_name: string; machine_code: string };
  }[];
  status: string;
  txt_discription: string;
  txt_remarks: string;
  instruction_type: string;
  category: string;
  ddl_pathologist: string;
}
export interface INumGroupTypeData {
  numeric_group: IBillingTest[];
}
export interface INumClubData {
  numeric_club: IBillingTest[];
}

export interface INumGroupSampleData {
  chk_checkbox: boolean;
  test_type: string;
  component_name: string;
  dt_report_date: Date | string;
  dt_report_time: string;
  group_line: {
    display_name: string;
    txt_result: string;
    ddl_uom: string;
    ref_range: string;
    last_result: string;
    entered_by: string;
    machine_details: { machine_name: string; machine_code: string };
  }[];
  status: string;
  txt_discription: string;
  txt_remarks: string;
  instruction_type: string;
  ddl_pathologist: string;
  category: string;
}
export interface IGrpTypeData {
  group_type: IGroupBillingLine[];
}
export interface IInvGroupTypeRef {
  getData(): IGroupTypeSampleData[];
}
export interface IInvNumClubRef {
  getData(): IBillingLineClub[];
}
export interface IInvNumericGrpTypeRef {
  getData(): INumGroupSampleData[];
}
export interface IInvGrpTypeListRef {
  getData(): IGroupTypeDetail[];
}
export interface INumGroupTypeListData {
  group_type_list: IGroupBillingLine[];
}
export interface IGroupTypeSampleData {
  chk_checkbox: boolean;
  test_type: string;
  component_name: string;
  ddl_result: string;
  ddl_uom_type: string;
  ref_range: string;
  last_result: string;
  dt_report_date: Date | string;
  dt_report_time: string;
  entered_by: string;
  machine_details: { machine_name: string; machine_code: string };
  status: string;
  txt_discription: string;
  txt_remarks: string;
  instruction_type: string;
  ddl_pathologist: string;
  category: string;
}
export interface IGroupTypeList {
  test_name: string;
  status: string;
  chk_checkbox: boolean;
  txt_remarks: string;
  instruction_type: string;
  txt_description: string;
  ddl_pathologist: string;
  dt_report_date: Date | string;
  dt_report_time: string;
  category: string;
  test_type: string;
  group_type_list_lines: {
    ref_range: string;
    ddl_uom_code: string;
    txt_results: string;
    component_name: string;
    last_result: string;
    entered_by: string;
    machine_details: { machine_name: string; machine_code: string };
  }[];
}
export interface INumericSizeData {
  txt_serial_no: number;
  txt_component_name: string;
  txt_status: string;
  ch_checkbox_1: boolean;
  size: string;
}
export interface IDragSeqList {
  key?: string | null | undefined;
  sequence: number | null | undefined;
}

export interface INumericTextLine {
  name?: string;
  label?: string;
  isShow?: boolean;
  id?: number;
  numerictext_line_id?: number;
  swt_status?: string;
  txt_results: string;
}
export interface INumTextLinesData {
  numeric_text_lines_data: INumericTextLine[];
}
export interface INumericTextLineData {
  chk_checkbox: boolean;
  test_component_id: number;
  billing_line_id: number;

  test_type: string;
  dt_report_date: Date | string;
  dt_report_time: string;
  category: string;
  status: string;
  test_name: string;

  current_result: {
    num_text_lines: INumericTextLine[];
    txt_discription: string;
    txt_remarks: string;
    instruction_type: string;
    width: number;
    report_type: string;
  };
  last_result: {
    num_text_lines: INumericTextLine[];
    txt_discription: string;
    txt_remarks: string;
    instruction_type: string;
    width: number;
    report_type: string;
    entered_by: string;
    machine_item_code: string;
    machine_name: string;
  };
  ddl_pathologist: string;
}
export interface INumTextData {
  numeric_text: INumericTextBillingData[];
}
export interface ITabularLine {
  id?: number;
  row_position?: number | string;
  column_position?: number;
  is_editable?: boolean;
  font_style?: string;
  value?: string;
  isRequired?: boolean;
  key?: string;
}

export interface ITabularData {
  component_name?: string;
  test_type?: string;
  status: string;
  discription?: string;
  remarks?: string;
  instruction_type?: string;
  category?: string;
  caption?: string;
  tabular_lines?: ITabularLine[];
}
export interface IFloadingRefs {
  reference: React.MutableRefObject<ReferenceType | null>;
  floating: React.MutableRefObject<HTMLElement | null>;
  setReference: (node: ReferenceType | null) => void;
  setFloating: (node: HTMLElement | null) => void;
}
export interface InavListData {
  age: string;
  approve_status: string;
  billing_class: string;
  billing_date: string;
  billing_header_id: number;
  billing_items: { item_name: string; status: string }[];
  billing_number: string;
  gender: string;
  patient_encounter_id: number;
  patient_id: number;
  patient_name: string;
  patient_test_result_id: string;
  reference_number: string | null;
  save_status: string;
  ssn: string;
}
export interface ICultureResultLine {
  name: string;
  label: string;
  default_value: string;
}

export interface IAntibiotic {
  antibiotic_value: string;
  antibiotic_label: string;
}

export interface ICultureTest {
  test_type: string;
  component_name: string;
  status: string;
  category?: string;
  flag?: string;
  max_result_count: string;
  current_result: {
    culture_result_lines: ICultureResultLine[];
    culture_antibiotic: IAntibiotic[];
    description?: string;
    remarks: string;
    instruction_type: string;
  };
  last_result: {
    culture_result_lines: ICultureResultLine[];
    culture_antibiotic: IAntibiotic[];
    description?: string;
    remarks: string;
    instruction_type: string;
    entered_by: string;
    machine_item_code: string;
    machine_name: string;
  };
}
export interface IresultEntryTabs {
  value: string;
  label: string;
}
export interface IVerticalNumTextDataRef {
  getData(): INumericTextLine;
}
export interface IHorizontalNumTextDataRef {
  getData(): INumericTextLine;
}
export interface INumericTextDataRef {
  getData(): {
    params: INumericTextLineData[];
    verticalData: INumericTextLine[];
    horizontalData: INumericTextLine[];
  };
}

export interface ISamplePathoDetails {
  json_numeric: ISampleNumData[];
  json_numeric_club: INumClubSampleData[];
  json_numeric_text: INumericTextLineData[];
  json_numeric_group: INumGroupSampleData[];
  json_multiple_group_type: IGroupTypeList[];
  json_tabular: ITabularTest[];
  json_culture: ICultureTest[];
  json_group_type: IGroupTypeSampleData[];
}

export interface IBillingItem {
  item_name: string;
  status: string;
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
  patient_admission_number?: string;
}

export interface IHeaderData {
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
  service_department_id: number;
  test_category_ids: string | null;
  test_category_name: string;
  save_status_value: string;
}

//===================

export interface INumericDetail {
  sl_no: number;
  low: string;
  high: string;
  test_name: string;
  uom: string;
  comp_id: number;
  group_id: number;
  club_id: number;
  group_name: string;
  club_name: string;
  test_method: string;
}

export interface IGroupTypeDetail {
  sl_no: number;
  group_type_header_id: number;
  group_type_name: string;
  test_component_id: number;
  item_id: number;
  group_type_result_id: number | null;
  patient_test_result_id: number | null;
  group_type_line_id: number | null;
  line_name: string | null;
  description: string | null;
  result_approved: string | null;
  status: string | null;
  status_id: number | null;
  approval_status: string | null;
  approval_status_id: number | null;
  uom_code: string;
}

// Use union if needed for multiple patho types
export type IBillingDetail = INumericDetail | IGroupTypeDetail;

export interface BillingClubDetail {
  sl_no: number;
  low: string; // If you want numbers, change to: number
  high: string; // If you want numbers, change to: number
  test_name: string;
  uom: string;
  comp_id: number;
  group_id: number;
  club_id: number;
  group_name: string;
  club_name: string;
  test_method: string;
}
export interface IBillingLineClub {
  billing_line_id: number;
  billing_header_id: number;
  line_number: number;
  item_name: string;
  item_id: number;
  service_department_id: number;
  patho_test_type: "Numeric" | "group_type" | "NumericText" | string;
  chk_checkbox: boolean;
  ddl_pathologist: number;
  result_value: string;
  dt_report_date: Date;
  dt_report_time: string;
  txt_remarks: string;
  txt_discription: string;
  save_status: string;
  pending_status: string;
  sample_required: string;
  status: string;
  house_type: string;
  package_name: string | null;
  id?: number;
  details?: BillingClubDetail[];
  //| IGroupTypeDetail[];
}
export interface IPathologyPermission {
  add_allowed: boolean;
  update_allowed: boolean;
  delete_allowed: boolean;
  print_allowed_allowed: boolean;
}
export interface IBillingLine {
  billing_line_id: number;
  billing_header_id: number;
  line_number: number;
  item_name: string;
  item_id: number;
  service_department_id: number;
  patho_test_type: "Numeric" | "group_type" | "NumericText" | string;
  chk_checkbox: boolean;
  ddl_pathologist: number;
  result_value: string;
  dt_report_date: Date;
  dt_report_time: string;
  txt_remarks: string;
  txt_discription: string;
  save_status: string;
  pending_status: string;
  sample_required: string;
  status: string;
  house_type: string;
  package_name: string | null;
  id?: number;
  details?: INumericDetail[];

  //| IGroupTypeDetail[];
}
//=========================================================

export interface TestDetail {
  sl_no: number;
  low: string;
  high: string;
  test_name: string;
  uom: string;
  comp_id: number;
  group_id: number;
  club_id: number;
  group_name: string;
  club_name: string;
  result: string;
  created_by: string | null;
  last_result: string | null;
  machine_code: string | null;
  machine_name: string | null;
  patient_test_result_line_id: number;
  critical_low_value: string;
  critical_high_value: string;
  critical_value_list: string | null;
  test_component_id: number | null;
  use_formula: string;
  formula_1: string;
  test_method: string;
  formula: string;
  max_sum: string;
  result_type: string;
}

export interface IBillingTest {
  conclusion: string;
  billing_date: Date | string;
  billing_line_id: number;
  billing_header_id: number;
  line_number: number;
  item_name: string;
  item_id: number;
  service_department_id: number;
  patho_test_type: string;
  save_status: string;
  pending_status: string;
  sample_required: string;
  status: string;
  house_type: string;
  package_name: string | null;
  save_status_value: string;
  remarks_label: string;
  special_instruction_label_abnormal: string;
  special_instruction_label_normal: string;
  test_component_id: number | null;
  note_type: string;
  note_type_remarks: string;
  special_instruction_normal: string;
  special_instruction_abnormal: string | null;
  remarks: string | null;
  sample_type: string;
  sample_collection_date: string;
  sample_collected_by: string;
  report_date: Date | null;
  report_time: Date | null;
  is_show_remarks: boolean;
  is_special_instruction: boolean;
  details: TestDetail[];
  chk_checkbox: boolean;
  ddl_pathologist: number;
  special_instruction?: string;
  test_category_id: number;
}

//====
export interface IGroupBillingLine {
  billing_date: Date | string;
  billing_line_id: number;
  billing_header_id: number;
  line_number: number;
  item_name: string;
  item_id: number;
  service_department_id: number;
  patho_test_type: string;
  save_status: string;
  pending_status: string;
  sample_required: string;
  status: string;
  house_type: string;
  package_name: string | null;
  // id: number;
  test_category_id: number;
  ddl_pathologist: string | null;
  remarks_label: string | null;
  special_instruction_label_abnormal: string | null;
  special_instruction_label_normal: string | null;
  test_component_id: number | null;
  note_type: string | null;
  note_type_remarks: string | null;
  special_instruction_normal: string | null;
  special_instruction_abnormal: string | null;
  remarks: string | null;
  sample_type: string;
  sample_collection_date: string;
  sample_collected_by: string;
  report_date: Date | null;
  report_time: Date | null;
  is_show_remarks: boolean | null;
  is_special_instruction: boolean | null;
  chk_checkbox: boolean;
  conclusion: string;
  details: IGroupTypeDetail[];
  save_status_value: string;
}

export interface IGroupTypeDetail {
  group_type_name: string;
  group_type_header_id: number;
  test_method: string;
  created_by: string | null;
  sl_no: number;
  uom_id: string;
  group_type_result_id: number | null;
  group_type_line_id: number | null;
  lines: IGroupTypeLine[];
}

export interface IGroupTypeLine {
  group_type_line_id: number;
  line_name: string;
  line_description: string | null;
  display_name: string | null;
}
//==========================================================
export interface ITabularDataDetails {
  conclusion: string;
  save_status_value: string;
  billing_date: Date | string;
  billing_line_id: number;
  billing_header_id: number;
  line_number: number;
  item_name: string;
  item_id: number;
  service_department_id: number;
  patho_test_type: string;
  save_status: string;
  pending_status: string;
  sample_required: string;
  status: string;
  house_type: string;
  package_name: string | null;
  // id: number;
  ddl_pathologist: string | null;
  remarks_label: string | null;
  special_instruction_label_abnormal: string | null;
  special_instruction_label_normal: string | null;
  test_component_id: number | null;
  note_type: string | null;
  note_type_remarks: string | null;
  special_instruction_normal: string | null;
  special_instruction_abnormal: string | null;
  remarks: string | null;
  sample_type: string;
  sample_collection_date: string; // ISO date string
  sample_collected_by: string;
  report_date: Date | null;
  report_time: Date | null;
  is_show_remarks: boolean | null;
  is_special_instruction: boolean | null;
  details: TabularDetail[];
  chk_checkbox: boolean;
  result: string;
  test_category_id: number;
}

export interface TabularDetail {
  tabular_header_id: number;
  tabular_code: string;
  set_of: number;
  table_caption: string;
  no_of_rows: number;
  no_of_columns: number;
  test_method: string;
  lines: TabularLine[];
  patient_test_tabular_id: string | number;
}

export interface TabularLine {
  tabular_line_id: number;
  column_name: string;
  column_value: string | null;
  row_position: number;
  column_position: number;
  is_editable: boolean;
  font_style: "crBold" | "crRegular"; // restrict to known values
  originalIndex: number;
  isRequired?: boolean;
}
//=========================
export interface INumericTextBillingData {
  conclusion: string;
  billing_date: string | Date;
  billing_line_id: number;
  save_status_value: string;
  billing_header_id: number;
  line_number: number;
  item_name: string;
  item_id: number;
  service_department_id: number;
  patho_test_type: string;
  save_status: string;
  pending_status: string;
  sample_required: string;
  status: string;
  house_type: string;
  package_name: string | null;
  id: number;
  ddl_pathologist: string | null;
  remarks_label: string;
  special_instruction_label_abnormal: string | null;
  special_instruction_label_normal: string | null;
  test_component_id: number;
  note_type: string;
  note_type_remarks: string;
  special_instruction_normal: string;
  special_instruction_abnormal: string | null;
  remarks: string | null;
  sample_type: string;
  sample_collection_date: string; // ISO datetime
  sample_collected_by: string;
  report_date: Date | null;
  report_time: Date | null;
  is_show_remarks: boolean;
  is_special_instruction: boolean;
  details: INumTextDetail[];
  chk_checkbox: boolean;
  test_category_id: number;
}

export interface INumTextDetail {
  numerictext_header_id: number;
  test_component_id: number;
  test_name_label: string;
  result_label: string;
  uom_label: string;
  reference_range_label: string;
  is_test_label: boolean;
  is_uom_label: boolean;
  numeric_text_orientation: string;
  is_result_label: boolean;
  test_method: string;
  is_reference_label: boolean;
  test_name_width_size: number;
  uom_width_size: number;
  result_width_size: number;
  reference_range_width_size: number;
  interperatation_1: string | null;
  interperatation_2: string | null;
  header_button_column_name: string;
  header_column_name: string;
  header_label: string;
  header_seq_no: number;
  header_width_size: number;
  is_header_label: boolean;
  is_isnumeric_label: boolean;
  is_methodology_label: boolean;
  is_postfix_label: boolean;
  is_sl_label: boolean;
  is_status_label: boolean;
  isnumeric_button_column_name: string;
  isnumeric_column_name: string;
  isnumeric_label: string;
  isnumeric_seq_no: number;
  isnumeric_width_size: number;
  methodology_button_column_name: string;
  methodology_column_name: string;
  methodology_label: string;
  methodology_seq_no: number;
  methodology_width_size: number;
  postfix_button_column_name: string;
  postfix_column_name: string;
  postfix_label: string;
  postfix_seq_no: number;
  postfix_width_size: number;
  reference_range_button_column_name: string;
  reference_range_column_name: string;
  reference_range_seq_no: number;
  result_button_column_name: string;
  result_column_name: string;
  result_seq_no: number;
  sl_button_column_name: string;
  sl_column_name: string;
  sl_label: string;
  sl_seq_no: number;
  sl_width_size: number;
  test_name_button_column_name: string;
  test_name_column_name: string;
  test_name_seq_no: number;
  uom_button_column_name: string;
  uom_column_name: string;
  uom_seq_no: number;
  horizontal_lines: HorizontalLine[];
  vertical_lines: IVerticalData[];
}

export interface HorizontalLine {
  is_heading: boolean;
  sequence_no: number;
  test_name: string;
  uom: string;
  reference_range: string;
  result_value: string;
  methodology: string;
  is_numeric: boolean | null;
  id: string;
  postfix: string | null;
  dms_patient_test_numerictext_result_id: number | null;
}

export interface IVerticalData {
  seq_num: number;
  field_number: number;
  code: string;
  value: string;
  label: string;
  field_type: string;
  swtich_value: boolean;
}

export interface IDoctors {
  Id: number;
  employee_id: number;
  Name: string;
  type: string;
  specialization_name: string;
}
//======================================
export interface CultureTestLine {
  culture_test_line_id: number;
  gram_strain_id: number | null;
  anti_medicine_list_id: number;
  sequence_no: number;
  anti_medicine_list_code: string;
  anti_medicine_list_name: string;
  result_value: string | null;
  patient_test_culture_line_result_id?: number;
}

export interface CultureTestDetail {
  gram_strain_id: string;
  cultured_iso_organism_id: string;
  culture_test_header_id: number;
  culture_code: string;
  is_colony_count: boolean;
  colony_count_default_value: string | null;
  colony_count_label: string;
  colony_count: string;
  is_gram_strain: boolean;
  gram_strain_default_value: string | null;
  gram_strain_label: string;
  is_organism_isolated: boolean;
  organism_isolated_default_value: string | null;
  organism_isolated_label: string;
  is_solid_media: boolean;
  solid_media_default_value: string | null;
  solid_media_label: string;
  is_liquid_media: boolean;
  liquid_media_default_value: string | null;
  liquid_media_label: string;
  result_value: string | null;
  culture_type: string;
  max_result_count: number;
  is_report_type: boolean;
  report_type_default_value: string | null;
  report_type_label: string;
  patient_test_result_line_id?: number;
  lines: CultureTestLine[];
  test_method: string;
}

export interface ICultureBillingDetail {
  conclusion: string;
  billing_date: string | Date;
  billing_line_id: number;
  billing_header_id: number;
  line_number: number;
  item_name: string;
  item_id: number;
  service_department_id: number;
  patho_test_type: string;
  save_status: string;
  pending_status: string;
  sample_required: string;
  status: string;
  house_type: string;
  package_name: string | null;
  // id: number;
  ddl_pathologist: string | null;
  remarks_label: string | null;
  special_instruction_label_abnormal: string | null;
  special_instruction_label_normal: string | null;
  test_component_id: number;
  note_type: string | null;
  note_type_remarks: string | null;
  special_instruction_normal: string | null;
  special_instruction_abnormal: string | null;
  remarks: string | null;
  sample_type: string;
  sample_collection_date: string;
  sample_collected_by: string;
  report_date: Date | null;
  report_time: Date | null;
  is_show_remarks: boolean | null;
  is_special_instruction: boolean | null;
  details: CultureTestDetail[];
  chk_checkbox: boolean;
  save_status_value: string;
  test_category_id: number;
}
///======================================
export interface PathologyTestDetail {
  text_type_result: string;
  test_name: string;
  test_component_nr_id: number;
  result_line_id: number | null;
  test_method: string;
}

export interface TextPathologyTest {
  conclusion: string;
  billing_date: string | Date;
  billing_line_id: number;
  billing_header_id: number;
  line_number: number;
  item_name: string;
  item_id: number;
  service_department_id: number;
  patho_test_type: string;
  save_status: string;
  pending_status: string;
  sample_required: string;
  status: string;
  house_type: string;
  package_name: string | null;
  // id: number;
  ddl_pathologist: string | null;
  remarks_label: string;
  special_instruction_label_abnormal: string;
  special_instruction_label_normal: string;
  test_component_id: number;
  note_type: string;
  note_type_remarks: string;
  special_instruction_normal: string | null;
  special_instruction_abnormal: string | null;
  remarks: string;
  sample_type: string;
  sample_collection_date: string;
  sample_collected_by: string;
  report_date: Date | string | null;
  report_time: Date | string | null;
  is_show_remarks: boolean | null;
  is_special_instruction: boolean | null;
  details: PathologyTestDetail[];
  chk_checkbox: boolean;
  test_category_id: number;
}
///===========================================
export interface PathologyResultDetail {
  result_line_id: number;
  text_test_type: string;
  test_name: string;
  test_component_nr_id: number;
  test_method: string;
}

export interface ITextPathologyResult {
  save_status_value: string;
  conclusion: string;
  billing_date: string | Date;
  pending_status: string;
  sample_required: string;
  status: string;
  house_type: string;
  package_name: string | null;
  line_number: number;
  service_department_id: number;
  save_status: string;
  patient_test_result_id: number;
  requisition_line_id: number | null;
  billing_line_id: number;
  billing_header_id: number;
  item_name: string;
  patho_test_type: string;
  ddl_pathologist: string | null;
  remarks_label: string;
  special_instruction_label_abnormal: string;
  special_instruction_label_normal: string;
  test_component_id: number;
  item_id: number;
  note_type: string;
  note_type_remarks: string;
  special_instruction_normal: string | null;
  special_instruction_abnormal: string | null;
  remarks: string;
  sample_type: string;
  sample_collection_date: string;
  sample_collected_by: string;
  report_date: Date | null;
  report_time: Date | null;
  is_show_remarks: boolean | null;
  is_special_instruction: boolean | null;
  details: PathologyResultDetail[];
  test_category_id: number;
}
//=============================================================

export interface IFluidTest {
  test_category_id: number;
  conclusion: string;
  billing_date: string | Date;
  chk_checkbox: boolean;
  billing_line_id: number;
  billing_header_id: number;
  line_number: number;
  item_name: string;
  item_id: number;
  service_department_id: number;
  patho_test_type: string;
  save_status: string;
  pending_status: string;
  sample_required: string;
  status: string;
  house_type: string;
  package_name: string | null;
  // id: number;
  ddl_pathologist: string | null;
  remarks_label: string;
  special_instruction_label_abnormal: string;
  special_instruction_label_normal: string;
  test_component_id: number;
  note_type: string;
  note_type_remarks: string;
  special_instruction_normal: string | null;
  special_instruction_abnormal: string | null;
  remarks: string | null;
  sample_type: string;
  sample_collection_date: string | null;
  sample_collected_by: string | null;
  report_date: Date | null;
  report_time: Date | null;
  is_show_remarks: boolean;
  is_special_instruction: boolean | null;
  details: FluidTestDetail[];
  save_status_value: string;
}

export interface FluidTestDetail {
  test_sub_component_id: number;
  test_component_id: number;
  test_method: string;
  examination_type_id: number;
  test_id: number;
  sl_no: number;
  uom: string | null;
  uom_code: string | null;
  examination_type: string;
  Test_name: string;
  result_value: string | null;
  fluid_test_result_id: number | null;
}
export interface IImg {
  document_reference_id: string | undefined;
  upload_document_id: number | null;
  document_description: string | undefined;
  document_id: number | null;
  status: boolean;
}

export interface BillingInfo {
  billing_date: string;
  billing_header_id: number;
  billing_number: string;
  comp_name: string;
  result_value: string;
}
