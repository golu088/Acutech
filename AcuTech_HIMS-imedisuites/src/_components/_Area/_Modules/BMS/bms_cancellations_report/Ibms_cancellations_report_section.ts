import {
    ISegmentColumnValue,
    ISegmentTabs,
} from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/ISYM_FormsRulesWEB";



export interface ICancellationsFormTabs {
    tab_action_cancellation_report?: ICancellationsTabDetails;
}

export type ICancellationsTabDetails = {
    columns?: ICancellationsColumnDetails;
} & ISegmentTabs;
export interface ICancellationsColumnDetails {
    ddl_view?: ISegmentColumnValue;
    dt_from_date?: ISegmentColumnValue;
    dt_to_date?: ISegmentColumnValue;
    ddl_select_user?: ISegmentColumnValue;
    btn_search?: ISegmentColumnValue;
    btn_clear?: ISegmentColumnValue;
    txt_search_key?: ISegmentColumnValue;
}
