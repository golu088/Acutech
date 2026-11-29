import { ISegmentColumnValue, ISegmentTabs } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/ISYM_FormsRulesWEB";

export interface IUOMGroupListTabs {
    tab_uom_group_list?: IUomGroupListTabDetails | undefined;
}

export interface IUomGroupListColumnDetails {
    lbl_sl_no?: ISegmentColumnValue;
    lbl_uom_group_code?: ISegmentColumnValue;
    lbl_uom_group_name?: ISegmentColumnValue;
    lbl_uom_name?: ISegmentColumnValue;
    lbl_display_name?: ISegmentColumnValue;
    lbl_status?: ISegmentColumnValue;
    lbl_action: ISegmentColumnValue
}
export type IUomGroupListTabDetails = {
    columns?: IUomGroupListColumnDetails

} & ISegmentTabs;
