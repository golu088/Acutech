import { ISegmentColumnValue, ISegmentTabs } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/ISYM_FormsRulesWEB";

export interface IMasterCTScanFormTabs {
    tab_ct_scan?: IMasterCTScanFormTabDetails | undefined
}

export interface IMasterCTScanFormColumnDetails {
    ddl_gender_codes?: ISegmentColumnValue;
    ddl_age_from_stream?: ISegmentColumnValue;
    ddl_age_to_stream?: ISegmentColumnValue;
    txt_age_from?: ISegmentColumnValue;
    txt_age_to?: ISegmentColumnValue;
    txt_caption?: ISegmentColumnValue;
    ddl_result_type?: ISegmentColumnValue;
    swt_is_save_template?: ISegmentColumnValue;
    swt_is_image_upload?: ISegmentColumnValue;
    ck_free_text?: ISegmentColumnValue;
    swt_is_image_upload_text_box?: ISegmentColumnValue;
    lbl_special_instruction?: ISegmentColumnValue;
    btn_add?: ISegmentColumnValue;
}
export type IMasterCTScanFormTabDetails = {
    columns?: IMasterCTScanFormColumnDetails

} & ISegmentTabs;

