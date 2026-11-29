import { ISegmentColumnValue, ISegmentTabs } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/ISYM_FormsRulesWEB";

export interface ISymDepartmentGroupTabs {
    tab_sym_department_group?: ISymDepartmenTGroupTabDetails | undefined;
}

export interface ISymDepartmentGroupColumnDetails {
    txt_department_group_code?: ISegmentColumnValue;
    txt_department_group_name?: ISegmentColumnValue;
    txt_department_group_display_name?: ISegmentColumnValue;
    txt_department_group_head_name?: ISegmentColumnValue;
    swt_department_group_status?: ISegmentColumnValue;
}
export type ISymDepartmenTGroupTabDetails = {
    columns?: ISymDepartmentGroupColumnDetails

} & ISegmentTabs;
