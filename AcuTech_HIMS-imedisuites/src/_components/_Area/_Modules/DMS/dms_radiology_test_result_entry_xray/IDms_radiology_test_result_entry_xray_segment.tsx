import { ICTScanData } from "../dms_radiology_test_result_entry_ct_scan/IDms_radiology_test_result_entry_ct_scan_segment";

export interface IXray {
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
  additionalFieldList?: IXray[];
  xray_image_uploader?: IUploadedDocuments[];
}
export interface IXrayData {
  reference_id?: string;
  chk_checkbox?: boolean;
  test_type?: string;
  ddl_radiologist?: string;
  dt_report_date?: Date | null;
  dt_report_time?: Date | null;
  status?: string;
  category?: string;
  sample_date?: string;
  sample_type?: string;
  collected_by: string;
  component_name?: string;
  ddl_directions?: string;
  lab_no?: string;
  current_result: {
    xray_image_uploader?: IUploadedDocuments[];
    swt_is_image_upload?: boolean;
    swt_is_save_template?: boolean;
    ddl_result_type?: string;
    ddl_save_template?: string;
    ck_free_text?: string;
    instruction_type?: string;
    txt_discription_label?: string;
    txt_remarks_label?: string;
    txt_description?: string;
    txt_remarks?: string;
    entered_by?: string;
    entered_by_label?: string;
    additionalFieldList?: IXray[];
  };
  last_result: {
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
    additionalFieldList?: IXray[];
    xray_image_uploader?: IUploadedDocuments[];
  };
}
export interface ITextBoxData {
  additionalFieldList: IXray[];
}
export interface IXrayFeildArrayData {
  xray: ICTScanData[];
}
export interface IFreeTextRef {
  getData(): IXray;
}
export interface ITextBoxRef {
  getData: () => IXray[];
}
