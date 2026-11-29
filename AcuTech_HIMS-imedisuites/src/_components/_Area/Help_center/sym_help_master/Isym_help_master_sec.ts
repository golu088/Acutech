import { ISegmentColumnValue, ISegmentTabs } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/ISYM_FormsRulesWEB";

export interface IHelpMasterFormTabs {
    tab_help_master?: IHelpMasterColumnTabDetails;
    tab_help_master_nav?: IHelpMasterColumnTabDetails;

}

export interface IHelpMasterColumnDetails {
    ddl_content_type?: ISegmentColumnValue;
    chk_text_content?: ISegmentColumnValue;
    txt_url?: ISegmentColumnValue;
    txt_link?: ISegmentColumnValue;
    txt_link_title?: ISegmentColumnValue;
    txt_search_key?: ISegmentColumnValue;
    btn_search?: ISegmentColumnValue;
    btn_clear?: ISegmentColumnValue;
    txt_content_code?: ISegmentColumnValue;
    txt_content_display_name?: ISegmentColumnValue;
}

export type IHelpMasterColumnTabDetails = {
    columns?: IHelpMasterColumnDetails;
} & ISegmentTabs;


export interface Isaving {
    issaving: boolean
    isNewLoading: boolean
    isSavingLoading: boolean
    sectionKey: string
    isNavigator: boolean
}

