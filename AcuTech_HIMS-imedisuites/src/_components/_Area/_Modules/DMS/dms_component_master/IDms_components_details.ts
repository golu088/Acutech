import {
  ISegmentColumnValue,
  ISegmentTabs,
} from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/ISYM_FormsRulesWEB";

export interface IComponentDetailsFormTabs {
  tab_component_details?: IComponentDetailsFormTabDetails | undefined;
  tab_numeric_details?: NumericDetailsFormTabDetails | undefined;
  tab_details_playground?: NumericDetailsPlaygroundFormTabDetails | undefined;
  tab_additonal_details?: AditionalDetailsFormTabDetails | undefined;
  tab_special_instruction?: InstructionFormTabDetails | undefined;
  tab_component_master?: componentMasterFormTabDetails | undefined;
  tab_test_type?: componentMasterFormTabDetails | undefined;
  tab_numeric_text?: NumericTextFormTabDetails | undefined;
  tab_basic_details?: IBasicDetailsFormTabDetails;
  tab_lims_mapping?: ILimsMappingFormTabDetails;
  tab_component_page_setup?: IComponentpageSetupFormTabDetails;
  tab_new_age_gender_segment?: INewAgeGenderSegFormTabDetails;
}
export type INewAgeGenderSegFormTabDetails = {
  columns?: INewAgeGenderSegFormColumnsDetails;
} & ISegmentTabs;
export interface INewAgeGenderSegFormColumnsDetails {
  txt_caption: ISegmentColumnValue;
  ddl_gender: ISegmentColumnValue;
  txt_age_from: ISegmentColumnValue;
  ddl_age_from_stream: ISegmentColumnValue;
  txt_age_to: ISegmentColumnValue;
  ddl_age_to_stream: ISegmentColumnValue;
  txt_range: ISegmentColumnValue;
  btn_dismiss: ISegmentColumnValue;
  btn_submit: ISegmentColumnValue;
}
export type IComponentDetailsFormTabDetails = {
  columns?: IComponentDetailsFormColumnsDetails;
} & ISegmentTabs;
export type NumericDetailsFormTabDetails = {
  columns?: INumericDetailsFormColumnsDetails;
} & ISegmentTabs;

export type NumericDetailsPlaygroundFormTabDetails = {
  columns?: IDetailsPlagroundFormsColumnsDetails;
} & ISegmentTabs;

export type AditionalDetailsFormTabDetails = {
  columns?: IAditionalFormsColumnsDetails;
} & ISegmentTabs;
export type NumericTextFormTabDetails = {
  columns?: INumericTextFormsColumnsDetails;
} & ISegmentTabs;
export type InstructionFormTabDetails = {
  columns?: IInstructionFormsColumnsDetails;
} & ISegmentTabs;
export type componentMasterFormTabDetails = {
  columns?: componentMasterFormsColumnsDetails;
} & ISegmentTabs;

export interface IComponentDetailsFormColumnsDetails {
  txt_test_component_code: ISegmentColumnValue;
  txt_test_component: ISegmentColumnValue;
  ddl_product_family_id: ISegmentColumnValue;
  ddl_department_group_id: ISegmentColumnValue;
  ddl_billing_department_id: ISegmentColumnValue;
  ddl_lab_department_id: ISegmentColumnValue;
  txt_test_component_short_name: ISegmentColumnValue;
  txt_test_component_print_name: ISegmentColumnValue;
  txt_test_component_display_name: ISegmentColumnValue;
  atc_billing_item_id: ISegmentColumnValue;
  swt_existing_billing_item: ISegmentColumnValue;
  ddl_lab_test_method: ISegmentColumnValue;
  ddl_lab_test_material: ISegmentColumnValue;
  swt_sample_required: ISegmentColumnValue;
  ddl_sample_type: ISegmentColumnValue;
  txt_sequence_num: ISegmentColumnValue;
  ddl_test_type: ISegmentColumnValue;
  swt_use_formula: ISegmentColumnValue;
  txt_max_sum: ISegmentColumnValue;
  ddl_Scale_and_precision: ISegmentColumnValue;
  swt_no_reference_range: ISegmentColumnValue;
  btn_save: ISegmentColumnValue;
  lbl_sl: ISegmentColumnValue;
  lbl_material_name: ISegmentColumnValue;
  lbl_material_code: ISegmentColumnValue;
  lbl_status: ISegmentColumnValue;
  lbl_edit: ISegmentColumnValue;
}

export interface INumericDetailsFormColumnsDetails {
  ddl_age_from_stream: ISegmentColumnValue;
  ddl_age_to_stream: ISegmentColumnValue;
  ddl_gender_codes: ISegmentColumnValue;
  ddl_high_value_end_option: ISegmentColumnValue;
  ddl_high_value_start_option: ISegmentColumnValue;
  ddl_low_value_end_option: ISegmentColumnValue;
  ddl_low_value_start_option: ISegmentColumnValue;
  ddl_range_label_alignment: ISegmentColumnValue;
  ddl_reporting_uom: ISegmentColumnValue;
  txt_age_from: ISegmentColumnValue;
  txt_age_to: ISegmentColumnValue;
  txt_caption: ISegmentColumnValue;
  txt_low_value: ISegmentColumnValue;
  txt_high_value: ISegmentColumnValue;
  txt_range_label: ISegmentColumnValue;
  swt_status: ISegmentColumnValue;
  dt_active_from: ISegmentColumnValue;
  dt_active_to: ISegmentColumnValue;
  lbl_sl: ISegmentColumnValue;
}

export interface IDetailsPlagroundFormsColumnsDetails {
  txt_age_to: ISegmentColumnValue;
  txt_age_from: ISegmentColumnValue;
  btn_preview: ISegmentColumnValue;
  btn_full_screen: ISegmentColumnValue;
  ddl_gender_codes: ISegmentColumnValue;
  lbl_sample_date: ISegmentColumnValue;
  lbl_sample_type: ISegmentColumnValue;
  lbl_report_date: ISegmentColumnValue;
  lbl_report_time: ISegmentColumnValue;
  ddl_pathologist: ISegmentColumnValue;
  lbl_collected: ISegmentColumnValue;
  lbl_collected_by: ISegmentColumnValue;
  ddl_age_from_stream?: ISegmentColumnValue;
  ddl_age_to_stream?: ISegmentColumnValue;
}
//tab_basic_details
export type IBasicDetailsFormTabDetails = {
  columns?: IBasicDetailsFormsColumnsDetails;
} & ISegmentTabs;
export type ILimsMappingFormTabDetails = {
  columns?: ILimsMappingFormsColumnsDetails;
} & ISegmentTabs;
export type IComponentpageSetupFormTabDetails = {
  columns?: IComponentpageSetupFormsColumnsDetails;
} & ISegmentTabs;
export interface IBasicDetailsFormsColumnsDetails {
  txt_snomed_code: ISegmentColumnValue;
  txt_icd_10_code: ISegmentColumnValue;
  chk_description: ISegmentColumnValue;
}

export interface ILimsMappingFormsColumnsDetails {
  txt_series_no: ISegmentColumnValue;
  ddl_machine_name: ISegmentColumnValue;
  txt_machines_item_code: ISegmentColumnValue;
  txt_machines_item_name: ISegmentColumnValue;
  swt_status: ISegmentColumnValue;
}

export interface IComponentpageSetupFormsColumnsDetails {
  swt_print_investigation_name: ISegmentColumnValue;
  txt_print_investigation_label: ISegmentColumnValue;
  swt_print_methodlogy_on_report: ISegmentColumnValue;
  swt_print_uom_on_report: ISegmentColumnValue;
  txt_uom_label: ISegmentColumnValue;
  swt_print_reference_range: ISegmentColumnValue;
  swt_consultant_pathologist_1: ISegmentColumnValue;
  txt_consultant_pathologist_1_label: ISegmentColumnValue;
  swt_consultant_pathologist_1_print_name: ISegmentColumnValue;
  swt_consultant_pathologist_1_print_degree: ISegmentColumnValue;
  swt_consultant_pathologist_1_print_signature: ISegmentColumnValue;
  swt_consultant_pathologist_2: ISegmentColumnValue;
  txt_consultant_pathologist_2_label: ISegmentColumnValue;
  swt_consultant_pathologist_2_print_name: ISegmentColumnValue;
  swt_consultant_pathologist_2_print_degree: ISegmentColumnValue;
  swt_consultant_pathologist_2_print_signature: ISegmentColumnValue;
  swt_lab_technician: ISegmentColumnValue;
  txt_lab_technician_label: ISegmentColumnValue;
  swt_lab_technician_print_name: ISegmentColumnValue;
  swt_lab_technician_print_degree: ISegmentColumnValue;
  swt_lab_technician_print_signature: ISegmentColumnValue;
  ddl_page_break: ISegmentColumnValue;
  swt_print_icd_10_code: ISegmentColumnValue;
  swt_print_snomed_code: ISegmentColumnValue;
  divider: ISegmentColumnValue;
}
export interface IAditionalFormsColumnsDetails {}
export interface INumericTextFormsColumnsDetails {
  txt_sequence_no: ISegmentColumnValue;
  ddl_gender_codes: ISegmentColumnValue;
  ddl_age_from_stream: ISegmentColumnValue;
  ddl_age_to_stream: ISegmentColumnValue;
  txt_age_from: ISegmentColumnValue;
  txt_age_to: ISegmentColumnValue;
  txt_caption: ISegmentColumnValue;
  swt_sl: ISegmentColumnValue;
  swt_investigation: ISegmentColumnValue;
  swt_result: ISegmentColumnValue;
  swt_uom: ISegmentColumnValue;
  swt_postfix: ISegmentColumnValue;
  swt_methology: ISegmentColumnValue;
  swt_status: ISegmentColumnValue;
  swt_header: ISegmentColumnValue;
  lbl_special_instruction: ISegmentColumnValue;
  swt_ref_range: ISegmentColumnValue;
  swt_is_numeric: ISegmentColumnValue;
  btn_horizontal: ISegmentColumnValue;
  btn_vertical: ISegmentColumnValue;
  btn_add: ISegmentColumnValue;
}
export interface IInstructionFormsColumnsDetails {
  swt_instruction: ISegmentColumnValue;
  tgl_btn_toggle: ISegmentColumnValue;
  swt_print_special_instruction_normal: ISegmentColumnValue;
  swt_print_on_report_normal: ISegmentColumnValue;
  swt_view_on_test_result_entry_normal: ISegmentColumnValue;
  txt_special_instruction_label_normal: ISegmentColumnValue;
  ckEditor: ISegmentColumnValue;
  swt_print_special_instruction_abnormal: ISegmentColumnValue;
  swt_print_on_report_abnormal: ISegmentColumnValue;
  swt_view_on_test_result_entry_abnormal: ISegmentColumnValue;
  txt_special_instruction_label_abnormal: ISegmentColumnValue;
  txt_description_normal: ISegmentColumnValue;
  txt_description_abnormal: ISegmentColumnValue;
}
export interface componentMasterFormsColumnsDetails {
  btn_save: ISegmentColumnValue;
  new_save: ISegmentColumnValue;
  copy_save: ISegmentColumnValue;
}
export interface IDoctorIDS {
  doctor_id: number;
  doctor_code: string;
  doctor_name: string;
}
