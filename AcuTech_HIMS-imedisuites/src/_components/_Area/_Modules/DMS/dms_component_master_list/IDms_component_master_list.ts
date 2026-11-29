import { ISegmentColumnValue, ISegmentTabs } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/ISYM_FormsRulesWEB";

export interface IComponentMasterListTabs {
    tab_component_master_list?: IComponentMasterList | undefined;

}

export type IComponentMasterList = {
    columns?: IComponentMasterListDetails,

} & ISegmentTabs;


export interface IComponentMasterListDetails {
    swt_status: ISegmentColumnValue,
    dt_from: ISegmentColumnValue,
    dt_to: ISegmentColumnValue,
    txt_search_key: ISegmentColumnValue,
    btn_search: ISegmentColumnValue,
    btn_clear: ISegmentColumnValue,
    btn_new: ISegmentColumnValue,
    lbl_sl: ISegmentColumnValue,
    lbl_test_component_code: ISegmentColumnValue,
    lbl_test_component_print_name: ISegmentColumnValue,
    lbl_edit: ISegmentColumnValue,
    test_component_display_name: ISegmentColumnValue
    lbl_component_master_list: ISegmentColumnValue


}
