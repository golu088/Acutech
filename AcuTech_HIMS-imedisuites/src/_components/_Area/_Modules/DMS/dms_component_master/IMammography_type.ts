import {
  ISegmentColumnValue,
  ISegmentTabs,
} from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/ISYM_FormsRulesWEB";
import { ImmutableArray } from "@hookstate/core";

export interface IMammographyFormTabs {
  tab_mammography?: IMammographyFormTabDetails | undefined;
  tab_mammogram_table_list?: IMammographyFormTabDetails | undefined;
  tab_entry_panel?: IMammographyFormTabDetails | undefined;
}

export type IMammographyFormTabDetails = {
  columns?: IMammographyFormColumnDetails;
} & ISegmentTabs;

export interface IMammographyFormColumnDetails {
  txt_caption?: ISegmentColumnValue;
  ddl_gender_codes?: ISegmentColumnValue;
  txt_age_from?: ISegmentColumnValue;
  txt_age_to?: ISegmentColumnValue;
  ddl_age_from_stream?: ISegmentColumnValue;
  ddl_age_to_stream?: ISegmentColumnValue;
  ddl_direction_level?: ISegmentColumnValue;
  ddl_direction?: ISegmentColumnValue;
  swt_mammogram_tabel_image_uploader?: ISegmentColumnValue;
  txt_clinical?: ISegmentColumnValue;
  txt_breast_composition?: ISegmentColumnValue;
  ck_impression?: ISegmentColumnValue;
  txt_technique?: ISegmentColumnValue;
  txt_breast_issue?: ISegmentColumnValue;
  btn_add_field?: ISegmentColumnValue;
  lbl_sl_no?: ISegmentColumnValue;
  lbl_show_direction?: ISegmentColumnValue;
  lbl_field?: ISegmentColumnValue;
  lbl_value?: ISegmentColumnValue;
  btn_add_more?: ISegmentColumnValue;
  txt_field_name?: ISegmentColumnValue;
  ddl_fields_type?: ISegmentColumnValue;
  txt_seq_no?: ISegmentColumnValue;
  btn_dismiss?: ISegmentColumnValue;
  btn_save?: ISegmentColumnValue;
}
export interface IFieldList {
  reference_id?: string | undefined;
  header_reference_id?: string;
  txt_seq_no?: number | string;
  ddl_fields_type?: string;
  txt_field_name?: string;
}
export interface IMammogram_table {
  header_reference_id?: string;
  mammography_header_id?: number;
  mammography_line_id?: number;
  show_direction?: boolean;
  field?: IFieldList[];
  value?: IFieldList[];
  id?: string;
  parent_index?: number;
}
export interface IMammography {
  reference_id?: string;
  mammography_header_id?: number;
  txt_caption?: string;
  ddl_gender_codes?: string[];
  ddl_age_from_stream?: string;
  ddl_age_to_stream?: string;
  txt_age_from?: string;
  txt_age_to?: string;
  ddl_direction?: string;
  ddl_direction_level?: string | null;
  swt_mammogram_tabel_image_uploader?: boolean;
  txt_clinical?: string;
  txt_breast_composition?: string;
  ck_impression?: string;
  txt_technique?: string;
  txt_breast_issue?: string;
  mammogram_table?: IMammogram_table[];
}
export interface IMammographyData {
  reference_id?: string;
  mammography_header_id?: number;
  txt_caption?: string;
  ddl_gender_codes?: string;
  ddl_age_from_stream?: string;
  ddl_age_to_stream?: string;
  txt_age_from?: string;
  txt_age_to?: string;
  ddl_direction?: string;
  swt_mammogram_tabel_image_uploader?: boolean;
  txt_clinical?: string;
  txt_breast_composition?: string;
  ck_impression?: string;
  txt_technique?: string;
  txt_breast_issue?: string;
  ddl_direction_level?: string;
  mammogram_table?: IMammogram_table[];
  swt_instruction?: boolean;
  swt_print_on_report_normal?: boolean;
  swt_print_special_instruction_normal?: boolean;
  swt_view_on_test_result_entry_normal?: boolean;
  tgl_btn_note_type?: string | ImmutableArray<string> | null;
  txt_description_normal?: string;
  txt_special_instruction_label_normal?: string;
  test_component_reference_id?: string;
  test_component_id?: number;
  txt_remarks_label?: string | null;
  swt_show_remarks?: boolean;
  tgl_btn_note_type_remarks?: string | ImmutableArray<string> | null;
}
