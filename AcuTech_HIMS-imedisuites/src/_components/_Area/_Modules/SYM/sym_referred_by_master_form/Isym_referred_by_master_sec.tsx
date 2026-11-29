import { ISegmentColumnValue, ISegmentTabs } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/ISYM_FormsRulesWEB";

export interface IReferredByMasterTabs {
    tab_referred_by?: IReferredByMasterTabDetails | undefined;
    tab_referred_by_address?: IReferredByMasterTabDetails | undefined;
    tab_referred_by_contact?: IReferredByMasterTabDetails | undefined;
}

export interface IReferredByMasterColumnDetails {
    ddl_referred_by_type?: ISegmentColumnValue;
    txt_referred_by_code?: ISegmentColumnValue;
    txt_referred_by_name?: ISegmentColumnValue;
    ddl_authorized_name_salutation_id?: ISegmentColumnValue;
    txt_referred_by_display_name?: ISegmentColumnValue;
    swt_status?: ISegmentColumnValue;
    ddl_country_id: ISegmentColumnValue,
    ddl_state_id: ISegmentColumnValue,
    ddl_district_id: ISegmentColumnValue,
    ddl_city_id: ISegmentColumnValue,
    txt_address_line_1: ISegmentColumnValue,
    txt_address_line_2: ISegmentColumnValue
    txt_address_line_3: ISegmentColumnValue,
    txt_zip_code: ISegmentColumnValue,
    txt_contact_name?: ISegmentColumnValue;
    ddl_designation?: ISegmentColumnValue;
    txt_contact_no?: ISegmentColumnValue;
    txt_cell_phone_no?: ISegmentColumnValue;
    txt_alternative_cell_no?: ISegmentColumnValue;
    txt_email_id?: ISegmentColumnValue;
}
export type IReferredByMasterTabDetails = {
    columns?: IReferredByMasterColumnDetails

} & ISegmentTabs;
