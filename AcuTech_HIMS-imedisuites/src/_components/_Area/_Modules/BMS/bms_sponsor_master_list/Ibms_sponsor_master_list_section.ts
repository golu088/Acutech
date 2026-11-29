import { ISegmentColumnValue, ISegmentTabs } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/ISYM_FormsRulesWEB";


export interface ISponsorListTabs {
    tab_sponsor_list?: ISponsorListTabDetails | undefined;
}

export interface ISponsorListColumnDetails {
    lbl_sponsor_name?: ISegmentColumnValue;
    lbl_sponsor_code?: ISegmentColumnValue;
    lbl_sponsor_display_name?: ISegmentColumnValue;
    lbl_sponsor_number?: ISegmentColumnValue;
    lbl_sponsor_type_id?: ISegmentColumnValue;
    lbl_status?: ISegmentColumnValue;
    lbl_edit?: ISegmentColumnValue;
    lbl_sl_no?: ISegmentColumnValue;
}
export type ISponsorListTabDetails = {
    columns?: ISponsorListColumnDetails

} & ISegmentTabs;

export interface IProps {
    tab_sponsor_list?: ISponsorListTabDetails | undefined;
    sponsorlist: Ilist[];
    isLoading: boolean;
}
export interface Ilist {
    sponsor_id: number
    sponsor_name: string
    sponsor_number: number | string
    sponsor_type_name: string | number
    sponsor_code: number | string
    sponsor_display_name: string
    status: boolean
    action: string | number;
    sl_no: number
}