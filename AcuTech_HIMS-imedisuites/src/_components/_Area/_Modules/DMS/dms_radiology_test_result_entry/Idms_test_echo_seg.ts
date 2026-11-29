export interface IImageUpload {
  upload_document_id: number;
  document_name: string;
  document_description: string;
  id: number;
  status: boolean;
}
//newpr
export interface ITableColumn {
  reference_id: string;
  series_no: number;
  row_position: number;
  column_position: number;
  is_editable: boolean;
  column_value: string;
  font_style: string;
  prefix: string | null;
  field_type: string;
  is_required: boolean;
  is_numeric: boolean;
  suffix: string | null;
}

export interface IResultTable {
  txt_discription_label: string;
  txt_remarks_label: string;
  txt_pap_label: string;
  ddl_impression_label: string;
  ck_impression_label: string;
  entered_by: string;
  entered_by_label: string;
  txt_discription: string;
  txt_remarks: string;
  instruction_type: string;
  ck_impression: string;
  ddl_impression: string;
  txt_pap: string;
  is_measurnment_table_image_uploader: boolean;
  mesurnment_table_image_uploader: IImageUpload[];
  table_caption_mesurnment_table: string;
  mesurnment_table_seq: number;
  mesurnment_table: ITableColumn[];
  is_value_table_image_uploader: boolean;
  value_table_image_uploader: IImageUpload[];
  value_table_seq: number;
  value_table: ITableColumn[];
  is_summary_table_image_uploader: boolean;
  summary_table_image_uploader: IImageUpload[];
  summary_table_seq: number;
  summary_table: ITableColumn[];
  table_caption_summary_table: string;
  table_caption_value_table: string;
}
export interface ILastResultTable {
  txt_discription_label: string;
  txt_remarks_label: string;
  txt_pap_label: string;
  ddl_impression_label: string;
  ck_impression_label: string;
  txt_discription: string;
  txt_remarks: string;
  instruction_type: string;
  ck_impression: string;
  ddl_impression: string;
  txt_pap: string;
  is_measurnment_table_image_uploader: boolean;
  mesurnment_table_image_uploader: IImageUpload[];
  table_caption_mesurnment_table: string;
  mesurnment_table_seq: number;
  mesurnment_table: ITableColumn[];
  is_value_table_image_uploader: boolean;
  value_table_image_uploader: IImageUpload[];
  value_table_seq: number;
  value_table: ITableColumn[];
  is_summary_table_image_uploader: boolean;
  summary_table_image_uploader: IImageUpload[];
  summary_table_seq: number;
  summary_table: ITableColumn[];
  table_caption_summary_table: string;
  table_caption_value_table: string;
  machine_name: string;
  entered_by: string;
  machine_item_code: string;
  machine_detail_label: string;
  entered_by_label: string;
}

export interface IEchoTest {
  reference_id: string;
  chk_checkbox: boolean;
  test_type: string;
  ddl_radiologist: string;
  lab_no: string;
  component_name: string;
  dt_report_date: Date | null | string;
  dt_report_time: string | null;
  sample_date: string;
  sample_type: string;
  collected_by: string;
  status: string;
  category: string;
  current_result: IResultTable;
  last_result: ILastResultTable;
}
