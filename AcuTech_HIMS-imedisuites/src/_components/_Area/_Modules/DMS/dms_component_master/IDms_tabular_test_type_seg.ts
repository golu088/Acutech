import {
  ISegmentColumnValue,
  ISegmentTabs,
} from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/ISYM_FormsRulesWEB";
import { Itype } from "./dms_component_tabular_test_type_seg";
export interface ITabularsFormTabs {
  tab_tabular_test_type?: ITabularsFormTabsDetails;
  tab_grid_tabular_testtype?: ITabularsGridTabsDetails;
}
export interface ITabularsFormDetails {
  txt_caption?: ISegmentColumnValue;
  txt_tabular_code?: ISegmentColumnValue;
  txt_set_of?: ISegmentColumnValue;
  swt_status?: ISegmentColumnValue;
  txt_table_caption?: ISegmentColumnValue;
  txt_no_of_rows?: ISegmentColumnValue;
  txt_no_of_columns?: ISegmentColumnValue;
  ddl_gender_codes?: ISegmentColumnValue;
  txt_age_from?: ISegmentColumnValue;
  ddl_age_from_stream?: ISegmentColumnValue;
  txt_age_to?: ISegmentColumnValue;
  ddl_age_to_stream?: ISegmentColumnValue;

  atc_test_component_id?: ISegmentColumnValue;
}
export type ITabularsFormTabsDetails = {
  columns?: ITabularsFormDetails;
} & ISegmentTabs;
export interface IGridDetails {
  uid: string;
  series_no: number | string | null;
  row_position: number;
  column_position: number;
  column_name: string;
  status: boolean;
  font_style: string;
  column_value: string;
  is_editable: boolean;
  tabular_header_id: number;
  tabular_line_id: number;
  test_component_id: string | number;
  isValid: boolean;
}
export interface IGridField {
  reference_id: string;
  tabular_header_id: number | null;
  tabular_line_id: number | null;
  series_no: number | string | null;
  row_position: number | null;
  column_position: number | null;
  is_editable: boolean | null;
  column_name: string | null;
  column_value: string | null;
  font_style: string;
  status: boolean | null;
}
export interface ITabularsGridDetails {
  tbl_series_no: ISegmentColumnValue;
  tbl_row_position: ISegmentColumnValue;
  tbl_column_position: ISegmentColumnValue;
  tbl_column_name: ISegmentColumnValue;
  tbl_status: ISegmentColumnValue;
  tbl_font_style: ISegmentColumnValue;
  tbl_column_value: ISegmentColumnValue;
  tbl_is_editable: ISegmentColumnValue;
}
export type ITabularsGridTabsDetails = {
  columns?: ITabularsGridDetails;
} & ISegmentTabs;
export interface ITabularDataS {
  isValid: boolean;
  test_age_gender_segment_id: null | number;
  tabular_reference_id: string;
  tabular_header_id: number;
  txt_caption: string;
  test_component_id: number | string;
  txt_tabular_code: string;
  txt_set_of: string;
  txt_table_caption: string;
  txt_no_of_rows: string;
  txt_no_of_columns: string;
  ddl_gender_codes: string;
  txt_age_from: string | null;
  ddl_age_from_stream: string;
  txt_age_to: string | null;
  ddl_age_to_stream: string;
  atc_test_component_id: Itype | null;
  swt_status: boolean | undefined;
  tabular_lines: IGridField[];
  swt_instruction: boolean;
  swt_print_on_report_normal: boolean;
  swt_print_special_instruction_normal: boolean;
  swt_view_on_test_result_entry_normal: boolean;
  tgl_btn_note_type: string;
  txt_description_normal: string;
  txt_special_instruction_label_normal: string;
  swt_show_remarks: boolean;
  tgl_btn_note_type_remarks: string;
  txt_remarks_label: string;
}

export interface ITabularGrid {
  reference_id: string;
  tabular_header_id: number | null;
  tabular_line_id: number | null;
  series_no: number | string | null;
  row_position: number | null;
  column_position: number | null;
  is_editable: boolean | null;
  column_name: string | null;
  column_value: string | null;
  font_style: string;
  status: boolean | null;
}
export interface ITabularData {
  isValid: boolean;
  test_age_gender_segment_id: null | number;
  tabular_reference_id: string;
  tabular_header_id: number | null;
  txt_caption: string;

  test_component_id: number | null;

  txt_tabular_code: string;
  txt_set_of: string;
  txt_table_caption: string;
  txt_no_of_rows: string;
  txt_no_of_columns: string;
  ddl_gender_codes: string;
  txt_age_from: string | null;
  ddl_age_from_stream: string;
  txt_age_to: string | null;
  ddl_age_to_stream: string;

  swt_status: boolean | undefined;
  tabular_lines: ITabularGrid[];
}

export interface IGenderListType {
  value: string;
  description: string;
  quick_code_set_id: number;
  quick_code_value_id: number;
  code: string;
}
export interface ITabularGridRef {
  getData(): IGridField[];
}
export interface IFontStyle {
  quick_code_set_id: number;
  quick_code_value_id: number;
  value: string;
  description: string;
  code: string | null;
}
