import { ISegmentColumnValue, ISegmentTabs } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/ISYM_FormsRulesWEB";

export interface IUOMListTabs {
    tab_uom_list?: IUomListTabDetails | undefined;
}

export interface IUomListColumnDetails {
    lbl_sl_no?: ISegmentColumnValue;
    lbl_uom_group?: ISegmentColumnValue;
    lbl_uom_code?: ISegmentColumnValue;
    lbl_uom_name?: ISegmentColumnValue;
    lbl_display_name?: ISegmentColumnValue;
    lbl_seq_no?: ISegmentColumnValue;
    lbl_value: ISegmentColumnValue,
    lbl_status: ISegmentColumnValue,
    lbl_convert_to_unit: ISegmentColumnValue,
    lbl_action: ISegmentColumnValue
}
export type IUomListTabDetails = {
    columns?: IUomListColumnDetails

} & ISegmentTabs;
