import { ISegmentColumnValue, ISegmentTabs } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/ISYM_FormsRulesWEB";

export interface ISampleCollectionTabs {
    tab_action_container?: ISampleCollectionTabDetails | undefined;
    tab_patient_sample_collection_dashboard?: ISampleCollectionTabDetails | undefined
    tab_patient_sample_collection_tab?: ISampleCollectionTabDetails | undefined
    tab_patient_sample_collection_popup?: ISampleCollectionTabDetails | undefined
    tab_equipment_sample_collection_dashboard?: ISampleCollectionTabDetails | undefined
    tab_equipment_sample_collection_tab?: ISampleCollectionTabDetails | undefined
}

export interface ISampleCollectionColumnDetails {
    //patient case

    lbl_receipt_against?: ISegmentColumnValue;
    //new requisition list
    dt_from_date?: ISegmentColumnValue;
    dt_to_date?: ISegmentColumnValue;
    lbl_sl_no?: ISegmentColumnValue;
    lbl_requisition_no?: ISegmentColumnValue;
    lbl_requisition_status?: ISegmentColumnValue;
    lbl_requisition_date?: ISegmentColumnValue;
    lbl_requisition_type?: ISegmentColumnValue;
    lbl_consultant_detail?: ISegmentColumnValue;
    lbl_patient_detail?: ISegmentColumnValue;
    tgl_requisition_list_type?: ISegmentColumnValue;
    tgl_pending_all?: ISegmentColumnValue;
    ddl_department?: ISegmentColumnValue;
    txt_search_key?: ISegmentColumnValue;
    btn_search?: ISegmentColumnValue;
    btn_save?: ISegmentColumnValue;
    // pending columns
    lbl_pending_sl_no?: ISegmentColumnValue;
    lbl_pending_bill_no?: ISegmentColumnValue;
    lbl_pending_bill_status?: ISegmentColumnValue;
    lbl_pending_bill_date?: ISegmentColumnValue;
    lbl_pending_bill_type?: ISegmentColumnValue;
    lbl_pending_consultant_detail?: ISegmentColumnValue;
    lbl_pending_patient_detail?: ISegmentColumnValue;
    tgl_bill_type?: ISegmentColumnValue;
    ddl_source?: ISegmentColumnValue;
    ddl_pending_department?: ISegmentColumnValue;
    txt_pending_search_key?: ISegmentColumnValue;
    btn_pending_search?: ISegmentColumnValue;
    btn_pending_save?: ISegmentColumnValue;
    // collected columns
    lbl_collected_sl_no?: ISegmentColumnValue;
    lbl_collected_source?: ISegmentColumnValue;
    lbl_collected_reference_no?: ISegmentColumnValue;
    lbl_collected_reference_date?: ISegmentColumnValue;
    lbl_collected_on?: ISegmentColumnValue;
    lbl_collected_result_entry_status?: ISegmentColumnValue;
    lbl_collected_by?: ISegmentColumnValue;
    lbl_collected_patient_details?: ISegmentColumnValue;
    lbl_collected_action?: ISegmentColumnValue;
    tgl_collected_requisition_list_type?: ISegmentColumnValue;
    tgl_collected_tab_all?: ISegmentColumnValue;
    tgl_collected_source?: ISegmentColumnValue;
    ddl_collected_department?: ISegmentColumnValue;
    txt_collected_search_key?: ISegmentColumnValue;
    btn_collected_search?: ISegmentColumnValue;
    btn_collected_save?: ISegmentColumnValue;
    btn_collected_export?: ISegmentColumnValue;
    //rejected list
    lbl_rejected_sl_no?: ISegmentColumnValue;
    lbl_rejected_source?: ISegmentColumnValue;
    lbl_rejected_reference_no?: ISegmentColumnValue;
    lbl_rejected_reference_date?: ISegmentColumnValue;
    lbl_rejected_on?: ISegmentColumnValue;
    lbl_rejected_result_entry_status?: ISegmentColumnValue;
    lbl_rejected_by?: ISegmentColumnValue;
    lbl_rejected_patient_details?: ISegmentColumnValue;
    lbl_rejected_action?: ISegmentColumnValue;
    tgl_rejected_requisition_list_type?: ISegmentColumnValue;
    tgl_rejected_tab_all?: ISegmentColumnValue;
    tgl_rejected_source?: ISegmentColumnValue;
    ddl_rejected_department?: ISegmentColumnValue;
    txt_rejected_search_key?: ISegmentColumnValue;
    btn_rejected_search?: ISegmentColumnValue;
    btn_rejected_save?: ISegmentColumnValue;
    btn_rejected_export?: ISegmentColumnValue;

    //equipment case
    //new requisition list
    dt_equipment_from_date?: ISegmentColumnValue;
    dt_equipment_to_date?: ISegmentColumnValue;
    lbl_equipment_sl_no?: ISegmentColumnValue;
    lbl_equipment_requisition_no?: ISegmentColumnValue;
    lbl_equipment_requisition_status?: ISegmentColumnValue;
    lbl_equipment_requisition_date?: ISegmentColumnValue;
    lbl_equipment_requisition_type?: ISegmentColumnValue;
    lbl_equipment_requisition_department?: ISegmentColumnValue;
    lbl_equipment_detail?: ISegmentColumnValue;
    tgl_equipment_requisition_list_type?: ISegmentColumnValue;
    tgl_equipment_pending_all?: ISegmentColumnValue;
    ddl_equipment_department?: ISegmentColumnValue;
    txt_equipment_search_key?: ISegmentColumnValue;
    btn_equipment_search?: ISegmentColumnValue;
    btn_equipment_save?: ISegmentColumnValue;

    // collected columns
    lbl_equipment_collected_sl_no?: ISegmentColumnValue;
    lbl_equipment_collected_source?: ISegmentColumnValue;
    lbl_equipment_collected_reference_no?: ISegmentColumnValue;
    lbl_equipment_collected_reference_date?: ISegmentColumnValue;
    lbl_equipment_collected_on?: ISegmentColumnValue;
    lbl_equipment_collected_result_entry_status?: ISegmentColumnValue;
    lbl_equipment_collected_by?: ISegmentColumnValue;
    lbl_collected_equipment_details?: ISegmentColumnValue;
    lbl_equipment_collected_action?: ISegmentColumnValue;
    tgl_equipment_collected_requisition_list_type?: ISegmentColumnValue;
    tgl_equipment_collected_tab_all?: ISegmentColumnValue;
    tgl_equipment_collected_source?: ISegmentColumnValue;
    ddl_equipment_collected_department?: ISegmentColumnValue;
    txt_equipment_collected_search_key?: ISegmentColumnValue;
    btn_equipment_collected_search?: ISegmentColumnValue;
    btn_equipment_collected_save?: ISegmentColumnValue;
    btn_equipment_collected_export?: ISegmentColumnValue;
    //rejected list
    lbl_equipment_rejected_sl_no?: ISegmentColumnValue;
    lbl_equipment_rejected_source?: ISegmentColumnValue;
    lbl_equipment_rejected_reference_no?: ISegmentColumnValue;
    lbl_equipment_rejected_reference_date?: ISegmentColumnValue;
    lbl_equipment_rejected_on?: ISegmentColumnValue;
    lbl_equipment_rejected_result_entry_status?: ISegmentColumnValue;
    lbl_equipment_rejected_by?: ISegmentColumnValue;
    lbl_rejected_equipment_details?: ISegmentColumnValue;
    lbl_equipment_rejected_action?: ISegmentColumnValue;
    tgl_equipment_rejected_requisition_list_type?: ISegmentColumnValue;
    tgl_equipment_rejected_tab_all?: ISegmentColumnValue;
    tgl_equipment_rejected_source?: ISegmentColumnValue;
    ddl_equipment_rejected_department?: ISegmentColumnValue;
    txt_equipment_rejected_search_key?: ISegmentColumnValue;
    btn_equipment_rejected_search?: ISegmentColumnValue;
    btn_equipment_rejected_save?: ISegmentColumnValue;
    btn_equipment_rejected_export?: ISegmentColumnValue;

    // sample collection popup columns item details
    lbl_item_details_sl_no?: ISegmentColumnValue
    lbl_item_details_lab_category?: ISegmentColumnValue;
    lbl_item_details_lab_details?: ISegmentColumnValue;
    lbl_item_details_test_details?: ISegmentColumnValue;
    lbl_item_details_status?: ISegmentColumnValue;
    lbl_item_details_sample_date_time?: ISegmentColumnValue;
    lbl_item_details_sample_no?: ISegmentColumnValue;
    lbl_item_details_sample_type?: ISegmentColumnValue;
    lbl_item_details_bar_code?: ISegmentColumnValue;
    lbl_item_details_receipt_details?: ISegmentColumnValue;
    lbl_item_details_print?: ISegmentColumnValue;
    lbl_item_details_action?: ISegmentColumnValue;
    lbl_item_reciver_details?: ISegmentColumnValue;
    btn_popup_save?: ISegmentColumnValue;
    btn_popup_dismiss?: ISegmentColumnValue;
    ddl_Status?: ISegmentColumnValue;

    // sample collection popup columns requisition details



    // sample collection popup columns bill details
}
export type ISampleCollectionTabDetails = {
    columns?: ISampleCollectionColumnDetails

} & ISegmentTabs;

