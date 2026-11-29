import { ISegmentColumnValue, ISegmentTabs } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/ISYM_FormsRulesWEB";

export interface IHelpSetupFormTabs {
    tab_help_setup?: IHelpSetupColumnTabDetails;
    tab_help_setup_nav1?: IHelpSetupColumnTabDetails;
    tab_help_setup_nav2?: IHelpSetupColumnTabDetails;
    tab_popup_help_setup?: IHelpSetupColumnTabDetails;

}

export interface IHelpSetupColumnDetails {
    ddl_module?: ISegmentColumnValue;
    ddl_web_page?: ISegmentColumnValue;
    ddl_help_id?: ISegmentColumnValue;
    ddl_layout_type?: ISegmentColumnValue;
    txt_short_description?: ISegmentColumnValue;
    txt_long_description?: ISegmentColumnValue;
    ddl_layout_content_alignment?: ISegmentColumnValue;
    txt_md_value?: ISegmentColumnValue;
    txt_sm_value?: ISegmentColumnValue;
    txt_layout_style?: ISegmentColumnValue;
    txt_css_style?: ISegmentColumnValue;
    txt_sequence?: ISegmentColumnValue;
    // popup grid
    lbl_sl_no?: ISegmentColumnValue;
    lbl_help_code?: ISegmentColumnValue;
    lbl_help_name?: ISegmentColumnValue;
    lbl_module_name?: ISegmentColumnValue;
    lbl_web_page_name?: ISegmentColumnValue;
    lbl_status?: ISegmentColumnValue;
    lbl_action?: ISegmentColumnValue;
    btn_new?: ISegmentColumnValue;
    btn_save?: ISegmentColumnValue;
    ddl_module_id?: ISegmentColumnValue;
    ddl_web_page_id?: ISegmentColumnValue;
    txt_help_code?: ISegmentColumnValue;
    txt_help_name?: ISegmentColumnValue;
    txt_short_desc?: ISegmentColumnValue;
    txt_long_desc?: ISegmentColumnValue;
    swt_status?: ISegmentColumnValue;
    // Nav1
    txt_search_key1?: ISegmentColumnValue;
    btn_search1?: ISegmentColumnValue;
    btn_clear1?: ISegmentColumnValue;
    // Nav2
    txt_search_key2?: ISegmentColumnValue;
    btn_search2?: ISegmentColumnValue;
    btn_clear2?: ISegmentColumnValue;
}

export type IHelpSetupColumnTabDetails = {
    columns?: IHelpSetupColumnDetails;
} & ISegmentTabs;


export interface Isaving {
    isNewLoading: boolean
    issaving: boolean
    isNewLoading1: boolean
    isSavingLoading1: boolean
    sectionKey: string
    isNavigator: boolean
    isSavingLoading2: boolean,
    isNewLoading2: boolean,
    isNavigator1: boolean
    iscopy: boolean
}

