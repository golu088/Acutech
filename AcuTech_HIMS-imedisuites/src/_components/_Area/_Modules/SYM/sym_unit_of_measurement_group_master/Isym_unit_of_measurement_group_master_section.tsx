import { ISegmentColumnValue, ISegmentTabs } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/ISYM_FormsRulesWEB";

export interface IUOMGroupMasterTabs {
    tab_uom_group_master?: IUomGroupMasterTabDetails | undefined;
}

export interface IUomGroupMasterColumnDetails {
    txt_uom_group_code?: ISegmentColumnValue;
    txt_uom_group_name?: ISegmentColumnValue;
    txt_uom_name?: ISegmentColumnValue;
    txt_uom_group_display_name?: ISegmentColumnValue;
    swt_uom_group_status?: ISegmentColumnValue;
    txt_description?: ISegmentColumnValue;
    btn_save: ISegmentColumnValue,
    btn_new: ISegmentColumnValue,
}
export type IUomGroupMasterTabDetails = {
    columns?: IUomGroupMasterColumnDetails

} & ISegmentTabs;
