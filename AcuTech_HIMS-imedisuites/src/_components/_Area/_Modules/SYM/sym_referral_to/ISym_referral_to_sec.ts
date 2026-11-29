import { ISegmentColumnValue, ISegmentTabs } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/ISYM_FormsRulesWEB";

export interface IReferralToFormTabs {
    tab_referral_to?: IReferralToFormTabDetails | undefined
    tab_referral_to_location?: IReferralToFormTabDetails | undefined;

}

export interface IReferralToFormColumnDetails {
    ddl_referral_type?: ISegmentColumnValue;
    txt_referral_name?: ISegmentColumnValue;
    txt_referral_code?: ISegmentColumnValue;
    ddl_category?: ISegmentColumnValue;
    ddl_house_type?: ISegmentColumnValue;
    ddl_address?: ISegmentColumnValue;
    swt_default?: ISegmentColumnValue;
    swt_status?: ISegmentColumnValue;
    txt_referral_location_name?: ISegmentColumnValue;
    txt_address_line_1?: ISegmentColumnValue;
    txt_address_line_2?: ISegmentColumnValue;
    txt_address_line_3?: ISegmentColumnValue;
    ddl_country?: ISegmentColumnValue;
    ddl_state?: ISegmentColumnValue;
    ddl_district?: ISegmentColumnValue;
    ddl_city?: ISegmentColumnValue;
    txt_contact_no?: ISegmentColumnValue;
    txt_zip?: ISegmentColumnValue;
    txt_url?: ISegmentColumnValue;
    ddl_product_family?: ISegmentColumnValue;
    ddl_price_list?: ISegmentColumnValue;
    txt_description?: ISegmentColumnValue;
    swt_location_status?: ISegmentColumnValue;
    btn_add?: ISegmentColumnValue;
    btn_update?: ISegmentColumnValue;

}

export type IReferralToFormTabDetails = {
    columns?: IReferralToFormColumnDetails


} & ISegmentTabs;


