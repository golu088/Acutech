import { ISegmentColumnValue, ISegmentTabs } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/ISYM_FormsRulesWEB";

export interface IAccountCombinationTabs {
    tab_account_combination_details?: IAccountCombinationTabDetails | undefined;


}

export interface IAccountCombinationColumnDetails {
    txt_search_key?: ISegmentColumnValue;
    btn_search?: ISegmentColumnValue;
    lib_account_combination?: ISegmentColumnValue;
    fms_sl_no?: ISegmentColumnValue;
    fms_account_combination_name?: ISegmentColumnValue;
    fms_segment1?: ISegmentColumnValue;
    fms_segment2?: ISegmentColumnValue;

}
export type IAccountCombinationTabDetails = {
    columns?: IAccountCombinationColumnDetails

} & ISegmentTabs;

export interface IAccountProps {
    tab_account_combination_details?: IAccountCombinationTabDetails | undefined

}

export interface IAccountCombinationDetailsDefault {
    txt_search_key?: string | number | undefined;
    btn_search?: string | number | undefined;
    lib_account_combination?: string | number | undefined;
    fms_sl_no?: string | number | undefined;
    fms_account_combination_name?: string | number | undefined;
    fms_segment1?: string | number | undefined;
    fms_segment2?: string | number | undefined;
    account_combination_name?: string | number | undefined;
    account_combination_id?: number | undefined;



}
export const initValues: IAccountCombinationDetailsDefault = {
    txt_search_key: '',
    btn_search: '',
    lib_account_combination: '',
    fms_sl_no: '',
    fms_account_combination_name: '',
    fms_segment1: '',
    fms_segment2: ''


}



