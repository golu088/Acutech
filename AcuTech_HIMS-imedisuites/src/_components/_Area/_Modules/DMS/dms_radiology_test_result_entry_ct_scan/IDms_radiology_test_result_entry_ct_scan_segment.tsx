export interface ICTScan {
  code: string;
  value: string;
  label: string;
  seq_num: number;
  status?: boolean;
}
interface IUploadedDocuments {
  path: string;
}
export interface ILastResult {
  ddl_directions?: string;
  ddl_save_template?: string;
  ddl_result_type?: string;
  swt_is_image_upload?: boolean;
  swt_is_save_template?: boolean;
  ck_free_text?: string;
  instruction_type?: string;
  txt_discription_label?: string;
  txt_remarks_label?: string;
  txt_description?: string;
  txt_remarks?: string;
  entered_by?: string;
  entered_by_label?: string;
  machine_item_code?: string;
  machine_name?: string;
  additionalFieldList?: ICTScan[];
  ct_scan_image_uploader?: IUploadedDocuments[];
}

export interface ICTScanData {
  ddl_radiologist: string | null;
  save_status_value: string;
  billing_date: string | Date;
  result_type: string;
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
  id?: string;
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
  details: ITextDetails[];
  chk_checkbox: boolean;
  ddl_direction: string;
  ddl_templete: string;
  ddl_entered_by: string;
  file_details: string | { upload_document_id: number }[];
}

export interface ITextDetails {
  text_type_result: string;
  test_name: string;
  test_component_nr_id: number;
  result_line_id: number | null;
  component_text_type_textbox_template?: number | null;
  code?: string;
  result_label?: string;
  result_value?: string;
  sequence_number?: number;
}

export interface ITextBoxData {
  additionalFieldList: ICTScan[];
}
export interface ICTScanFeildArrayData {
  CTScan: ICTScanData[];
}
export interface IFreeTextRef {
  getData(): ICTScan;
}
export interface ITextBoxRef {
  getData: () => ICTScan[];
}
