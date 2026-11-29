import { ISegmentColumnValue, ISegmentTabs } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/ISYM_FormsRulesWEB";

export interface ISymDepartmentGroupListTabs {
    tab_sym_department_group_list?: ISymDepartmenTGroupListTabDetails | undefined;
}

export interface ISymDepartmentGroupListColumnDetails {
    lbl_sl_no?: ISegmentColumnValue;
    lbl_department_group_code?: ISegmentColumnValue;
    lbl_department_group_name?: ISegmentColumnValue;
    lbl_department_group_display_name?: ISegmentColumnValue;
    lbl_department_group_head?: ISegmentColumnValue;
    lbl_status?: ISegmentColumnValue;
    lbl_action?: ISegmentColumnValue;
}
export type ISymDepartmenTGroupListTabDetails = {
    columns?: ISymDepartmentGroupListColumnDetails

} & ISegmentTabs;
