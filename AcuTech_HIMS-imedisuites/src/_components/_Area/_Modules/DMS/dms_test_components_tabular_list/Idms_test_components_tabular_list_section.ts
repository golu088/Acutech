import { ISegmentColumnValue, ISegmentTabs } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/ISYM_FormsRulesWEB";

export interface ITabularComponentsListTabs{
 tab_tabular_header_list?:ITabularComponentsListTabsDetails

}
export interface ITabularComponentsListDetails{
    
    tbl_gender_code:ISegmentColumnValue,
    tbl_tabular_code:ISegmentColumnValue,
    tbl_test_component:ISegmentColumnValue,
    tbl_action:ISegmentColumnValue,
    tbl_sl_no:ISegmentColumnValue
}

export type ITabularComponentsListTabsDetails={
    columns?:ITabularComponentsListDetails;
}& ISegmentTabs;
export interface IList{
    tabular_code:number |string | null,
    gender_codes:string  | null,
    test_component_print_name:string |null,
    tabular_header_id:number;
    test_component_id:number;
}
export type ILoadings={
    isNewLoading: boolean;
    isSavingLoading: boolean;
    sectionKey: string;
  }