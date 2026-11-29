import { IMetaData } from "@acutech_WEP_GLOBAL/EMR/EMR_MetadataWEB/IEMR_MetadataWEB";

export interface IAdditionalFieldCom1 {
  header_reference_id?: string;
  numerictext_additional_id?: null;
  numerictext_header_id?: null;
  field_number: number;
  code: string;
  value: string;
  label: string;
  seq_num: number;
  field_type: string;
  swtich_value: boolean;
}
export interface IHorizontalColumns {
  id: number | null;
  label: string | null;
  swt_name: string | null;
  width: number | null;
  name: string | null;
  swt_value?: boolean;
}
export interface IGetnumericData {
  reference_id: string;
  numerictext_header_id: number | null;
  test_component_id: number;
  txt_caption: string;
  tgl_button_numeric_text: string;
  additionalFieldList: IAdditionalFieldCom1[];
  columnsData: IHorizontalColumns[];
  horizontal_data: IHorizontalData[];
  ddl_gender_codes: string;
  txt_age_from: string;
  ddl_age_from_stream: string;
  txt_age_to: string;
  ddl_age_to_stream: string;
  swt_instruction: boolean;
  tgl_btn_note_type: string;
  swt_print_special_instruction_normal: boolean;
  swt_print_on_report_normal: boolean;
  swt_view_on_test_result_entry_normal: boolean;
  txt_special_instruction_label_normal: string;
  swt_print_special_instruction_abnormal: boolean;
  swt_print_on_report_abnormal: boolean;
  swt_view_on_test_result_entry_abnormal: boolean;
  txt_special_instruction_label_abnormal: string;
  txt_description_normal: string;
  txt_description_abnormal: string;
  swt_show_remarks: Boolean;
  tgl_btn_note_type_remarks: string | string[] | null;
  txt_remarks_label: string;
}
export interface INumericTextData {
  test_age_gender_segment_id?: number;
  txt_sequence?: number;
  isValid?: boolean;
  reference_id?: string;
  numerictext_header_id?: number | null;
  txt_caption?: string;
  ddl_gender_codes?: string;
  ddl_age_from_stream?: string;
  ddl_age_to_stream?: string;
  txt_age_from?: string;
  txt_age_to?: string;
  tgl_button_numeric_text?: string;
  horizontal_data?: IHorizontalData[];
  columnsData?: IHorizontalColumns[];
  swt_instruction?: boolean;
  swt_print_on_report_normal?: boolean;
  swt_print_special_instruction_normal?: boolean;
  swt_view_on_test_result_entry_normal?: boolean;
  tgl_btn_note_type?: string;
  txt_description_normal?: string;
  txt_special_instruction_label_normal?: string;
  test_component_reference_id?: string;
  test_component_id?: number;
  additionalFieldList?: IAdditionalFieldCom1[];
}

export interface IHorizontalData {
  header_reference_id?: string;
  numerictext_line_id?: number | null;
  numerictext_header_id?: number | null;
  swt_header?: boolean;
  swt_investigation?: string;
  swt_is_numeric?: boolean;
  swt_methodology?: string;
  swt_postfix?: string;
  swt_ref_range?: string;
  swt_result?: string;
  swt_sl?: string | number | null;
  swt_status?: boolean;
  swt_uom?: string;
}
export interface INumericTextHorizontal {
  rowData: IHorizontalData[];
}
export interface INumericText {
  reference_id?: string;
  numerictext_header_id?: number | null;
  txt_caption: string;
  ddl_gender_codes: string[];
  ddl_age_from_stream: string;
  ddl_age_to_stream: string;
  txt_age_from: string;
  txt_age_to: string;
  tgl_button_numeric_text: string;
  swt_header: boolean;
}
export interface IhorizontalRef {
  columnsData(): IHorizontalColumns[];
  AddData(): IHorizontalData[];
  rowData(): IHorizontalData[];
}
export interface IverticalRef {
  getData(): IAdditionalFieldCom[];
  addAdditionField(): IAdditionalFieldCom[];
}
export interface IAdditionalFieldCom {
  header_reference_id: string;
  numerictext_additional_id: null;
  numerictext_header_id: null;
  field_number: number;
  code: string;
  value: string;
  label: string;
  seq_num: number;
  field_type: string;
  swtich_value: boolean;
}

export interface INumericTextVertical {
  additionalFieldList: IAdditionalFieldCom[] | null;
}

export interface IDragSeqProperty {
  json_status?: number | null;
  json_specialInstruction?: number | null | undefined;
}

export interface IStatusField {
  tab_name?: string | null | undefined;
  internal_tab_id?: string | null;
  tab_internal_control_id?: string | null;
  tab_column_rule_id?: number | null;
  column_rule_id?: number | null;
  column_internal_label_id?: string | null;
  column_internal_control_id?: string | null;
  column_sequence_no?: number | null;
  mode?: string | null;
  display_name_1?: string | null;
  display_name_2?: string | null;
  display_name_3?: string | null;
  hcs_edischarge_summary_detail_id?: number | null;
  column_visibility?: boolean | null;
}

export type IStatus = {
  status_details?: IMetaData[] | null | undefined;
} & IStatusField;
export type ISpecialInstruction = {
  special_instruction_details?: IMetaData[] | null | undefined;
} & IStatusField;

export interface Iplayground {
  testcomponent?: string;
  reference_id?: string;
  txt_caption?: string;
  swt_header?: boolean;
  ddl_gender_codes?: string;
  ddl_age_from_stream?: string;
  ddl_age_to_stream?: string;
  txt_age_from?: string;
  txt_age_to?: string;
  tgl_button_numeric_text?: string;
  horizontal_data?: IHorizontalData[];
  columnsData?: IColumnData[];
  swt_instruction?: boolean;
  swt_print_on_report_normal?: boolean;
  swt_print_special_instruction_normal?: boolean;
  swt_view_on_test_result_entry_normal?: boolean;
  tgl_btn_note_type?: string;
  txt_description_normal?: string;
  txt_special_instruction_label_normal: string;
  test_component_reference_id?: string;
  test_component_id?: number;
  isValidated?: boolean;
  additionalFieldList?: IAdditionalFieldCom[];
  txt_sl?: string;
  txt_investigation?: string;
  txt_uom?: string;
  txt_postfix?: string;
  txt_result?: string;
  txt_methology?: string;
  ckEditor_header?: string;
  ckEditor_sl?: string;
  ckEditor_investigation?: string;
  ckEditor_uom?: string;
  ckEditor_postfix?: string;
  ckEditor_result?: string;
  ckEditor_methology?: string;
  ddl_status?: boolean;
  swt_sl?: boolean;
  swt_investigation?: boolean;
  swt_uom?: boolean;
  swt_postfix?: boolean;
  swt_result?: boolean;
  swt_methology?: boolean;
  swt_status?: boolean;
  sampletype?: string;
  txt_remarks_label?: string;
  swt_show_remarks?: boolean;
  tgl_btn_note_type_remarks?: string;
}

export interface IHorizontalData {
  id?: number;
  swt_header?: boolean;
  swt_investigation?: string;
  swt_is_numeric?: boolean;
  swt_methology?: string;
  swt_postfix?: string;
  swt_ref_range?: string;
  swt_result?: string;
  swt_sl?: string | number | null;
  swt_status?: boolean;
  swt_uom?: string;
}

export interface IColumnData {
  id?: number;
  label?: string;
  swt_name?: string;
  width?: number;
  name?: string;
  swt_value?: boolean;
}
