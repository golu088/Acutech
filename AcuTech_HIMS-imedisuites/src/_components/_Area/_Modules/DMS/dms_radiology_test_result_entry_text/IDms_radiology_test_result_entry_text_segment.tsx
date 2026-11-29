import { ICTScanData } from "../dms_radiology_test_result_entry_ct_scan/IDms_radiology_test_result_entry_ct_scan_segment";

export interface IText {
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
  additionalFieldList?: IText[];
  text_image_uploader?: IUploadedDocuments[];
}

export interface ITextData {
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
  ddl_radiologist: string | null;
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

  file_details: { upload_document_id: number }[] | string;
}

export interface IEchoData {
  dms_echocardiography_result_id: number;
  conclusion: string;
  dms_echocardiography_id: number;
  comments: string;
  billing_date: string | Date;
  rsvp: string;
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
  tr_vel: string;
  package_name: string | null;
  test_category_id: string;
  test_category_name: string;
  test_category_code: string;
  pending_status_value: string;
  save_status_value: string;
  id?: string;
  ddl_radiologist: string | null;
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
  chk_checkbox: boolean;
  measurements_details: IMeasureData[];
  value_details: IValueData[];
  comment_details: ICommentData[];
  format_details: IFormatData;
}
export interface IFormatData {
  format_id: number;
  format_name: string;
  Value: string;
  vmax: string;
  pg: string;
  mg: string;
  edg: string;
  "Orifice area(cm^2)": string;
  Regurgitation: string;
  velocity_peak: string;
  velocity_mean: string;
  velocity_edg: string;
  gradient_peak: string;
  gradient_mean: string;
  gradient_edg: string;
  valve_area_pht: string;
}
export interface ICommentData {
  comment_name: string;
  comment_value: string;
  echo_comment_id: number;
  echo_comment_result_id: number;
}

export interface IValueData {
  value: string;
  regurgitation_sufix: string;
  echo_doppler_study_id: number;
  velocity_peak: string;
  velocity_mean: string;
  velocity_edg: string;
  gradient_peak: string;
  gradient_mean: string;
  gradient_edg: string;
  valve_area_pht: string;
  regurgitation: string;
  vmax: string;
  pg: string;
  mg: string;
  edg: string;
  orifice_area: string;
  echo_doppler_stydy_result_id: number;
}

export interface IMeasureData {
  measurements: string;
  pt_value: string;
  normal_value: string;
  echo_color_doppler__id: number;
  echo_color_doppler_result__id: number;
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
  additionalFieldList: IText[];
}
export interface ITextFeildArrayData {
  textData: ICTScanData[];
}
export interface IFreeTextRef {
  getData(): IText;
}
export interface ITextBoxRef {
  getData: () => IText[];
}
