export interface Ilist {
    sponsor_id: number
    sponsor_name: string
    sponsor_number: number | string
    sponsor_type_name: string | number
    sponsor_code: number | string
    sponsor_display_name: string
    status: boolean
    sl_no: number
    action: string | number;
}
export interface IJsonObjSponsor {
    flag_for: string;
    json_bms_sponsor: string;
    json_bms_commodity: string;
    json_bms_agreement: string;
    json_bms_sponsor_location_list: string;
    json_bms_contact_info_list: string;
    json_terms_note_list: string;
    json_discount_notes: string;
    sponsor_image: string;
    web_page_url: string;
    status: boolean;
    user_id: number;
    session_id: string;
    language_id: number;
    location_id: number;
    installation_id: number;
    org_id: number;
    json_filter: string;
}
export interface IjsonobjItem {
    flag_for: string;
    json_bms_customer_item_list: string;
    web_page_url: string;
    status: boolean;
    user_id: number;
    session_id: string;
    language_id: number;
    location_id: number;
    installation_id: number;
    org_id: number;
    json_filter: string;
}
