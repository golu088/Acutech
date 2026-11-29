import { ISegmentColumnValue, ISegmentTabs } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/ISYM_FormsRulesWEB";

export interface ISYmDepartmentsTabs {
    tab_sym_departments?: ISymDepartmentsTabDetails | undefined;
}

export interface ISymDepartmentsColumnDetails {
    ddl_department_group?: ISegmentColumnValue;
    txt_department_code?: ISegmentColumnValue;
    txt_department_name?: ISegmentColumnValue;
    txt_department_display_name?: ISegmentColumnValue;
    ddl_price_drive?: ISegmentColumnValue;
    txt_department_head_name?: ISegmentColumnValue;
    ddl_open_with_form?: ISegmentColumnValue;
    ddl_reference_department?: ISegmentColumnValue;
    ddl_open_with_bill_category?: ISegmentColumnValue;
    swt_revenue_flag?: ISegmentColumnValue;
    swt_inventory_flag?: ISegmentColumnValue;
    swt_pathology_flag?: ISegmentColumnValue;
    swt_radiology_flag?: ISegmentColumnValue;
    swt_reporting_required?: ISegmentColumnValue;
    txt_description?: ISegmentColumnValue;
    swt_status?: ISegmentColumnValue;
}
export type ISymDepartmentsTabDetails = {
    columns?: ISymDepartmentsColumnDetails

} & ISegmentTabs;
