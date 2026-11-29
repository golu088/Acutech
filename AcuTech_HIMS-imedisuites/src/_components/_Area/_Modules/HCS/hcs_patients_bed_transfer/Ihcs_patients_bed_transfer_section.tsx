
import { ISegmentColumnValue, ISegmentTabs } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/ISYM_FormsRulesWEB";

export interface IBedTransferFormTabs {
    tab_action_container_details?: IBedTransferFormTabDetails;
    tab_transfer_bed_details?: IBedTransferFormTabDetails;

}

export type IBedTransferFormTabDetails = {
    columns?: IBedTransferFormColumnDetails;
} & ISegmentTabs;

export interface IBedTransferFormColumnDetails {
    ddl_facility_type_id?: ISegmentColumnValue,
    ddl_nursing_station_id?: ISegmentColumnValue,
    txt_search?: ISegmentColumnValue,
    btn_search?: ISegmentColumnValue,
    btn_clear?: ISegmentColumnValue,
    lbl_sl_no?: ISegmentColumnValue,
    lbl_patient_detail?: ISegmentColumnValue,
    lbl_admission_detail?: ISegmentColumnValue,
    lbl_bed_details?: ISegmentColumnValue,
    lbl_transfer_bed?: ISegmentColumnValue,
    lbl_bed_number?: ISegmentColumnValue,
    lbl_bed_name?: ISegmentColumnValue,
    lbl_facility_name?: ISegmentColumnValue,
    lbl_room_number?: ISegmentColumnValue,
    lbl_assign_reason?: ISegmentColumnValue,
    lbl_from_date?: ISegmentColumnValue,
    lbl_to_date?: ISegmentColumnValue,
    lbl_release_reason?: ISegmentColumnValue,
    lbl_type?: ISegmentColumnValue,
}




