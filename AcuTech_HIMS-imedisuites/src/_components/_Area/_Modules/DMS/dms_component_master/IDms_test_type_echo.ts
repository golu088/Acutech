import { ISegmentColValue } from "@acutech_WEP_FORMS/HCS/hcs_Edischarge_summaryWEB/Ihcs_EdischargeFormRulesWEB";
import {
  ISegmentColumnValue,
  ISegmentTabs,
} from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/ISYM_FormsRulesWEB";
export interface IEchoComponentsFormTabs {
  tab_dms_component_test_type_echo?: IEchoComponentsFormTabsDetails;
  tab_echo_measurement_table?: IEchoMeasurementTblFormTabsDetails;
  tab_echo_value_table?: IEchoValueTblFormTabsDetails;
  tab_echo_summary_table?: IEchoSummaryTblFormTabsDetails;
  tab_echo_test_type_impression?: IEchoImpressionFormTabsDetails;
}

export interface IEchoImpressionFormDetails {
  chk_impression?: ISegmentColumnValue;
  btn_close?: ISegmentColumnValue;
  btn_save?: ISegmentColumnValue;
}
export type IEchoImpressionFormTabsDetails = {
  columns?: IEchoImpressionFormDetails;
} & ISegmentTabs;

export interface IEchoComponentsFormDetails {
  txt_caption?: ISegmentColumnValue;
  ddl_gender?: ISegmentColumnValue;
  ddl_age_from?: ISegmentColumnValue;
  ddl_age_to?: ISegmentColumnValue;
  ddl_age_from_stream?: ISegmentColumnValue;
  ddl_age_to_stream?: ISegmentColumnValue;
  atc_doctor?: ISegmentColumnValue;
  txt_pap?: ISegmentColumnValue;
  ddl_impression?: ISegmentColumnValue;
  chk_impression?: ISegmentColumnValue;
}
export type IEchoComponentsFormTabsDetails = {
  columns?: IEchoComponentsFormDetails;
} & ISegmentTabs;
export type IEchoMeasurementTblFormTabsDetails = {
  columns?: IEchoMeasurementTblFormDetails;
} & ISegmentTabs;
export interface IEchoMeasurementTblFormDetails {
  swt_has_image_uploader?: ISegmentColumnValue;
  txt_table_caption?: ISegmentColumnValue;
  txt_sequence_no?: ISegmentColumnValue;
  txt_no_of_rows?: ISegmentColumnValue;
  txt_no_of_columns?: ISegmentColumnValue;
  txt_sl_no?: ISegmentColumnValue;
  txt_row_position?: ISegmentColValue;
  txt_column_position?: ISegmentColValue;
  swt_is_editable?: ISegmentColValue;
  swt_is_required?: ISegmentColValue;
  ddl_field_type?: ISegmentColValue;
  swt_is_numeric?: ISegmentColValue;
  txt_prefix?: ISegmentColValue;
  txt_column_value?: ISegmentColValue;
  txt_suffix?: ISegmentColValue;
  ddl_font_style?: ISegmentColValue;
}
export type IEchoValueTblFormTabsDetails = {
  columns?: IEchoValueTblFormDetails;
} & ISegmentTabs;
export interface IEchoValueTblFormDetails {
  swt_has_image_uploader?: ISegmentColumnValue;
  txt_table_caption?: ISegmentColumnValue;
  txt_sequence_no?: ISegmentColumnValue;
  txt_no_of_rows?: ISegmentColumnValue;
  txt_no_of_columns?: ISegmentColumnValue;
  txt_sl_no?: ISegmentColumnValue;
  txt_row_position?: ISegmentColValue;
  txt_column_position?: ISegmentColValue;
  swt_is_editable?: ISegmentColValue;
  swt_is_required?: ISegmentColValue;
  ddl_field_type?: ISegmentColValue;
  swt_is_numeric?: ISegmentColValue;
  txt_prefix?: ISegmentColValue;
  txt_column_value?: ISegmentColValue;
  txt_suffix?: ISegmentColValue;
  ddl_font_style?: ISegmentColValue;
}

export type IEchoSummaryTblFormTabsDetails = {
  columns?: IEchoSummaryTblFormDetails;
} & ISegmentTabs;
export interface IEchoSummaryTblFormDetails {
  swt_has_image_uploader?: ISegmentColumnValue;
  txt_table_caption?: ISegmentColumnValue;
  txt_sequence_no?: ISegmentColumnValue;
  txt_no_of_rows?: ISegmentColumnValue;
  txt_no_of_columns?: ISegmentColumnValue;
  txt_sl_no?: ISegmentColumnValue;
  txt_row_position?: ISegmentColValue;
  txt_column_position?: ISegmentColValue;
  swt_is_editable?: ISegmentColValue;
  swt_is_required?: ISegmentColValue;
  ddl_field_type?: ISegmentColValue;
  swt_is_numeric?: ISegmentColValue;
  txt_prefix?: ISegmentColValue;
  txt_column_value?: ISegmentColValue;
  txt_suffix?: ISegmentColValue;
  ddl_font_style?: ISegmentColValue;
}
export interface IFontStyle {
  quick_code_set_id: number;
  quick_code_value_id: number;
  value: string;
  description: string;
  code: string | null;
}
export interface IDoctorIDS {
  doctor_id: number;
  doctor_code: string;
  doctor_name: string;
}
export interface IEchoTestType {
  reference_id: string;
  ddl_age_from_stream: string;
  ddl_age_to_stream: string;
  txt_caption: string;
  ddl_gender_codes: string[];
  txt_age_to: string | number;
  txt_age_from: string | number;
  atc_doctor_ids: IDoctorIDS[];
  ddl_impression: string;
  txt_pap: string;
  ck_impression: string;
}

export interface IGridFieldData {
  reference_id: string;
  series_no: number | string | null;
  row_position: number | null;
  column_position: number | null;
  is_editable: boolean | null;
  column_value: string | null;
  font_style: string;
  prefix: string | null;
  field_type: string;
  is_required: boolean;
  suffix: string | null;
  is_numeric: boolean;
}
export interface IMeasureData {
  swt_measurement_table_image_uploader: boolean;
  txt_no_of_rows_measurement_table: string;
  txt_no_of_columns_measurement_table: string;
  txt_table_caption_measurement_table: string;
  txt_seq_no_measurement_table: number | null;
  measurement_table: IGridFieldData[];
}
export interface IValueData {
  swt_value_table_image_uploader: boolean;
  txt_table_caption_value_table: string;
  txt_no_of_rows_value_table: string;
  txt_no_of_columns_value_table: string;
  txt_seq_no_value_table: number | null;
  value_table: IGridFieldData[];
}
export interface ISummaryData {
  swt_summary_table_image_uploader: boolean;
  txt_table_caption_summary_table: string;
  txt_no_of_rows_summary_table: string;
  txt_no_of_columns_summary_table: string;
  txt_seq_no_summary_table: number | null;
  summary_table: IGridFieldData[];
}
export interface IValueTableRef {
  getData(): IValueData;
}

export interface IMeasureTableRef {
  getData(): IMeasureData;
}
export interface ISummaryTableRef {
  getData(): ISummaryData;
}
