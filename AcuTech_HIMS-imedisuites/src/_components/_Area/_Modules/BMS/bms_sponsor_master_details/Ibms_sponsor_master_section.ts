import { IPhoneInput } from "@acutech_lib/PhoneInputRF";
import { ISegmentColumnValue, ISegmentTabs } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/ISYM_FormsRulesWEB";
import { IMLocation } from "./bms_sponsor_master_location_details_segment";
import { IaggrementList } from "./bms_sponsor_master_addinfo_tab_agreement";

export interface ISponsorMasterTabs {
    tab_sponsor_master_details?: ISponsorMasterTabDetails | undefined;
    tab_sponsor_aditional_info?: ISponsorMasterTabDetails | undefined;
    tab_sponsor_location_details?: ISponsorMasterTabDetails | undefined;
    tab_sponsor_addinfo_description?: ISponsorMasterTabDetails | undefined;
    tab_sponsor_addinfo_reference?: ISponsorMasterTabDetails | undefined;
    tab_sponsor_addinfo_commodity?: ISponsorMasterTabDetails | undefined;
    tab_sponsor_addinfo_aggrement?: ISponsorMasterTabDetails | undefined;
    tab_sponsor_addinfo_aurthority?: ISponsorMasterTabDetails | undefined;
    tab_sponsor_location_address?: ISponsorMasterTabDetails | undefined;
    tab_sponsor_location_addinfo?: ISponsorMasterTabDetails | undefined;
    tab_sponsor_location_termcondition?: ISponsorMasterTabDetails | undefined;
    tab_sponsor_termcondition_invoice?: ISponsorMasterTabDetails | undefined;
    tab_sponsor_termcondition_tax?: ISponsorMasterTabDetails | undefined;
    tab_sponsor_termcondition_account?: ISponsorMasterTabDetails | undefined;
    tab_sponsor_termcondition_termnotes?: ISponsorMasterTabDetails | undefined;
    tab_sponsor_location_contactinfo?: ISponsorMasterTabDetails | undefined;
    tab_sponsor_location_bankdetails?: ISponsorMasterTabDetails | undefined;
    tab_sponsor_location_discountrule?: ISponsorMasterTabDetails | undefined;
    tab_sponsor_location_pricelistitem?: ISponsorMasterTabDetails | undefined;
}

export interface ISponsorMasterColumnDetails {
    term_type?: ISegmentColumnValue;
    default_display_on_print: ISegmentColumnValue;
    effective_from: ISegmentColumnValue;
    effective_to: ISegmentColumnValue;
    term_notes: ISegmentColumnValue;
    txt_sponsor_name?: ISegmentColumnValue;
    txt_sponsor_code?: ISegmentColumnValue;
    txt_sponsor_display_name?: ISegmentColumnValue;
    txt_sponsor_number?: ISegmentColumnValue;
    ddl_sponsor_type_id?: ISegmentColumnValue;
    swt_status?: ISegmentColumnValue;
    txt_url?: ISegmentColumnValue;
    txt_description?: ISegmentColumnValue;
    txt_sponsor_reference_number?: ISegmentColumnValue;
    txt_original_system_reference_number?: ISegmentColumnValue;
    txt_addinfo_url?: ISegmentColumnValue;
    dt_agreement_start_date_time?: ISegmentColumnValue;
    dt_agreement_end_date_time?: ISegmentColumnValue;
    dt_agreement_next_reneuable_date_time?: ISegmentColumnValue;
    txt_agreement_copy_attachement?: ISegmentColumnValue;
    txt_remark?: ISegmentColumnValue;
    swt_addinfo_status?: ISegmentColumnValue;
    txt_authorized_signatory_name?: ISegmentColumnValue;
    txt_contact_no?: ISegmentColumnValue;
    txt_email?: ISegmentColumnValue;
    txt_location?: ISegmentColumnValue;
    txt_address1?: ISegmentColumnValue;
    txt_address2?: ISegmentColumnValue;
    txt_address3?: ISegmentColumnValue;
    ddl_country_id?: ISegmentColumnValue;
    ddl_state_id?: ISegmentColumnValue;
    ddl_district_id?: ISegmentColumnValue;
    ddl_city_id?: ISegmentColumnValue;
    txt_pincode?: ISegmentColumnValue;
    swt_address_status?: ISegmentColumnValue;
    txt_location_reference?: ISegmentColumnValue;
    txt_location_system_reference?: ISegmentColumnValue;
    txt_location_url?: ISegmentColumnValue;
    txt_longitude?: ISegmentColumnValue;
    atc_business_purpose?: ISegmentColumnValue;
    txt_location_description?: ISegmentColumnValue;
    ddl_payment_term_id?: ISegmentColumnValue;
    ddl_payment_method_id?: ISegmentColumnValue;
    ddl_price_list_id?: ISegmentColumnValue;
    ddl_sales_person_id?: ISegmentColumnValue;
    txt_credit_limit_invoice?: ISegmentColumnValue;
    txt_credit_limit_total?: ISegmentColumnValue;
    txt_invoice_approval_limit?: ISegmentColumnValue;
    swt_credit_check?: ISegmentColumnValue;
    swt_force_price_list?: ISegmentColumnValue;
    txt_reg_no?: ISegmentColumnValue;
    txt_gst_number?: ISegmentColumnValue;
    ddl_payable_tax_code_id?: ISegmentColumnValue;
    txt_revenue_account?: ISegmentColumnValue;
    txt_receivable_account?: ISegmentColumnValue;
    txt_account_description?: ISegmentColumnValue;
    swt_contact_for_all_location?: ISegmentColumnValue;
    txt_contact_name?: ISegmentColumnValue;
    ddl_spouse_saluation_id?: ISegmentColumnValue;
    txt_designation?: ISegmentColumnValue;
    txt_job_title?: ISegmentColumnValue;
    txt_contact_number?: ISegmentColumnValue;
    txt_alternate_contact_number?: ISegmentColumnValue;
    txt_fax_number?: ISegmentColumnValue;
    txt_contactinfo_email?: ISegmentColumnValue;
    txt_role_discription?: ISegmentColumnValue;
    swt_contactinfo_status?: ISegmentColumnValue;
    txt_bank_account_name?: ISegmentColumnValue;
    txt_bank_account_no?: ISegmentColumnValue;
    txt_bank_number?: ISegmentColumnValue;
    ddl_bank_name_id?: ISegmentColumnValue;
    txt_branch_code?: ISegmentColumnValue;
    txt_ifsc_code?: ISegmentColumnValue;
    txt_swift_code?: ISegmentColumnValue;
    txt_routing_no?: ISegmentColumnValue;
    txt_upi_id?: ISegmentColumnValue;
    txt_branch_address1?: ISegmentColumnValue;
    txt_branch_address2?: ISegmentColumnValue;
    ddl_bankdetails_country_id?: ISegmentColumnValue;
    ddl_bankdetails_state_id?: ISegmentColumnValue;
    ddl_bankdetails_district_id?: ISegmentColumnValue;
    ddl_bankdetails_city_id?: ISegmentColumnValue;
    txt_bankdetails_pincode?: ISegmentColumnValue;
    swt_bankdetails_status?: ISegmentColumnValue;
    ddl_department_group_id?: ISegmentColumnValue;
    ddl_department_id?: ISegmentColumnValue;
    ddl_discount_code_ipd_id?: ISegmentColumnValue;
    ddl_discount_code_opd_id?: ISegmentColumnValue;
    dt_effect_date_from?: ISegmentColumnValue;
    dt_effect_date_to?: ISegmentColumnValue;
    swt_discountrule_status?: ISegmentColumnValue;
    atc_commodity?: ISegmentColumnValue;
    txt_latitude?: ISegmentColumnValue;
    txt_micr_code?: ISegmentColumnValue;
    ddl_itemprice_department_group_id?: ISegmentColumnValue;
    ddl_itemprice_department_id?: ISegmentColumnValue;
    txt_search_key?: ISegmentColumnValue;
    tbl_sl_no?: ISegmentColumnValue;
    tbl_department_name?: ISegmentColumnValue;
    tbl_item_name?: ISegmentColumnValue;
    tbl_sponsor_item_code?: ISegmentColumnValue;
    tbl_sponsor_item_name?: ISegmentColumnValue;
    tbl_date_from?: ISegmentColumnValue;
    tbl_date_to?: ISegmentColumnValue;
    btn_search?: ISegmentColumnValue;
    lib_price_list?: ISegmentColumnValue;
    btn_add?: ISegmentColumnValue;
    lbl_start_datetime?: ISegmentColumnValue;
    lbl_end_datetime?: ISegmentColumnValue;
    lbl_next_reneuable_datetime?: ISegmentColumnValue;
    lbl_aggrement_copy_attachment?: ISegmentColumnValue;
    lbl_remark?: ISegmentColumnValue;
    lbl_status?: ISegmentColumnValue;
    lbl_action?: ISegmentColumnValue;
    contactinfo_btn_add?: ISegmentColumnValue;
    lbl_contact_name?: ISegmentColumnValue;
    lbl_designation?: ISegmentColumnValue;
    lbl_job_titile?: ISegmentColumnValue;
    lbl_contact_no?: ISegmentColumnValue;
    lbl_alternate_contact_no?: ISegmentColumnValue;
    lbl_fax_no?: ISegmentColumnValue;
    lbl_contact_status?: ISegmentColumnValue;
    lbl_btn_add?: ISegmentColumnValue;
    lbl_department_group?: ISegmentColumnValue;
    lbl_department?: ISegmentColumnValue;
    lbl_discount_code_ipd?: ISegmentColumnValue;
    lbl_discount_code_opd?: ISegmentColumnValue;
    lbl_date_for?: ISegmentColumnValue;
    lbl_date_to?: ISegmentColumnValue;
    lbl_discount_status?: ISegmentColumnValue;
    lbl_discount_action?: ISegmentColumnValue;
    ddl_contact_name_salutation_id?: ISegmentColumnValue;
}
export type ISponsorMasterTabDetails = {
    columns?: ISponsorMasterColumnDetails

} & ISegmentTabs;
export type ISponsorData = {
    txt_sponsor_number: string | number | undefined;
    txt_sponsor_name?: string

}
export type Iaddinfo = {
    json_bms_agreement: [];
    ddl_authorized_signatory_salutation_id: null;
    txt_authorized_signatory_name: string;
    txt_contact_no: IPhoneInput;
    txt_email: string | number | undefined;
    txt_description: string;
    img_bulding_logo_image: string | number | undefined;
    txt_sponsor_reference_number: number;
    txt_original_system_reference_number: number;
    txt_addinfo_url: string | number | undefined;
    atc_commodity: ICommodity;
    reference_id: string,
    sponsor_agreement_id: number | null,
    dt_agreement_start_date_time: string | number | undefined;
    dt_agreement_end_date_time: string | number | undefined;
    dt_agreement_next_reneuable_date_time: string | number | undefined;
    txt_agreement_copy_attach_file_path: string | number | undefined;
    txt_agreement_copy_attach_drive_file_id: string | number | undefined;
    txt_remark: string | number | undefined;
    swt_addinfo_status: boolean | undefined,
    sponsor_reference_id: string,
    sponsor_id: Number,
    sponsor_agreement_card__id: number,
}

export interface IlocationListTab {
    sponsor_location_id?: number;
    txt_location?: string;
    source?: string;
    reference_id?: string;
    last_fetched_on?: string
}
export interface Imaggre {
    json_bms_agreement?: IaggrementList[];

}
interface ISponsorAddData {
    ddl_authorized_signatory_salutation_id?: number;
    txt_authorized_signatory_name?: string;
    txt_contact_no?: IPhoneInput;
    txt_email?: string;
    txt_description?: string;
    img_bulding_logo_image?: string;
    txt_sponsor_reference_number?: string;
    txt_original_system_reference_number?: string;
    txt_addinfo_url?: string;
    atc_commodity?: ICommodity[] | [];
    json_bms_agreement?: IaggrementList[] | [];
}
export interface IProps {
    SponsorAddData?: ISponsorAddData;
    tab_sponsor_aditional_info?: ISponsorMasterTabDetails | undefined;
    tab_sponsor_addinfo_description?: ISponsorMasterTabDetails | undefined;
    tab_sponsor_addinfo_reference?: ISponsorMasterTabDetails | undefined;
    tab_sponsor_addinfo_commodity?: ISponsorMasterTabDetails | undefined;
    tab_sponsor_addinfo_aggrement?: ISponsorMasterTabDetails | undefined;
    tab_sponsor_addinfo_aurthority?: ISponsorMasterTabDetails | undefined;
    mdescription?: {
        txt_description?: string | number
        img_bulding_logo_image?: string | null;
    };
    mreference?: {}
    maggre?: Imaggre
    mcommodity?: {}
    mauthority?: {}
    handleOnTabChange?: (event: React.SyntheticEvent | null, newValue: number | string | null) => Promise<{
        isValidated: boolean;
    }>
    SponsorId?: number;
    sponsorContactData?: [];
    vAddress?: string | number | undefined;
    addressData?: string | number | undefined;
    locationData?: IlocationListTab
    sponsorLocationData?: string | number | undefined;
    locationTabList?: IMLocation[]
    SponsorData?: ISponsorData | undefined;
    // SponsorAddData?: ISponsorAddData;
    sponsor_id?: number | null;
    psponsor_id?: number | null;
    VSponsorData?: Iaddinfo[] | undefined;
    pIndex?: number;
    tab_sponsor_master_details?: ISponsorMasterTabDetails | undefined
    tab_sponsor_location_details?: ISponsorMasterTabDetails | undefined;
    tab_sponsor_location_address?: ISponsorMasterTabDetails | undefined;
    tab_sponsor_location_addinfo?: ISponsorMasterTabDetails | undefined;
    tab_sponsor_location_termcondition?: ISponsorMasterTabDetails | undefined;
    tab_sponsor_termcondition_invoice?: ISponsorMasterTabDetails | undefined;
    tab_sponsor_termcondition_tax?: ISponsorMasterTabDetails | undefined;
    tab_sponsor_termcondition_account?: ISponsorMasterTabDetails | undefined;
    tab_sponsor_termcondition_termnotes?: ISponsorMasterTabDetails | undefined;
    tab_sponsor_location_contactinfo?: ISponsorMasterTabDetails | undefined;
    tab_sponsor_location_bankdetails?: ISponsorMasterTabDetails | undefined;
    tab_sponsor_location_discountrule?: ISponsorMasterTabDetails | undefined;
    tab_sponsor_location_pricelistitem?: ISponsorMasterTabDetails | undefined;
    isLoading?: boolean
    selectedLocationTabProperty?: {
        tab_index?: number; sponsor_location_id?: number
    }
    handleOnChildTabChange?: (event: React.SyntheticEvent | null, newValue: number | string | null) => Promise<{
        isValidated: boolean;
    }>
    cIndex?: number;
    last_fetched_on?: string
    sponsor_location_id?: number
    sIndex?: number;
    VselectedLocationTabProperty?: {
        tab_index?: number;
        sponsor_location_id?: number;
    }
    Vlocationdata?: IlocationListTab
}

export interface ISponsorMasterDetailsDefault {
    effective_date_from?: Date | string | null;
    effective_date_to?: Date | string | null;
    sequence_no?: number;
    sponsor_location_contact_card_id?: number | null;
    isNew?: boolean
    SponsorData?: string | number | undefined;
    vsponsor?: string | number | undefined;
    VSponsorData?: string | number | undefined;
    sponsor_id?: number | null;
    psponsor_id?: number | null;
    reference_id?: string | number;
    img_sponsor_photo?: string | null;
    txt_sponsor_name?: string;
    txt_sponsor_code?: string | undefined;
    txt_sponsor_display_name?: string | undefined;
    txt_sponsor_number?: string | undefined;
    ddl_sponsor_type_id?: number | null | undefined;
    txt_url?: string | number | undefined;
    swt_status?: boolean | undefined;
    txt_description?: string | number | undefined;
    img_bulding_logo_image?: string | null;
    sponsor_agreement_id?: number | null | undefined;
    txt_sponsor_reference_number?: string | number | undefined;
    txt_original_system_reference_number?: string | number | undefined;
    txt_addinfo_url?: string | number | undefined;
    dt_agreement_start_date_time?: Date | undefined | null;
    dt_agreement_end_date_time?: Date | undefined | null;
    dt_agreement_next_reneuable_date_time?: Date | undefined | null;
    txt_agreement_copy_attach_file_path?: string;
    txt_remark?: string | number | undefined;
    swt_addinfo_status?: boolean | undefined;
    txt_authorized_signatory_name?: string;
    txt_contact_no?: IPhoneInput;
    txt_email?: string | number | undefined;
    txt_location?: number | string | undefined;
    txt_address1?: number | string | undefined;
    txt_address2?: number | string | undefined;
    txt_address3?: number | string | undefined;
    ddl_country_id?: number | null | undefined;
    ddl_state_id?: number | null | undefined;
    ddl_district_id?: number | null | undefined;
    ddl_city_id?: number | null | undefined;
    txt_pincode?: number | string | undefined;
    swt_address_status?: boolean | undefined;
    txt_location_reference?: number | string | undefined;
    txt_location_system_reference?: number | string | undefined;
    txt_location_url?: string | number | undefined;
    txt_longitude?: string | number | undefined;
    atc_business_purpose?: IBusinessPurpose[] | undefined;
    txt_location_description?: string | number | undefined;
    ddl_payment_term_id?: number | null | undefined;
    ddl_payment_method_id?: number | null | undefined;
    ddl_price_list_id?: number | null | undefined;
    ddl_sales_person_id?: number | null | undefined;
    txt_credit_limit_invoice?: string | number;
    txt_credit_limit_total?: string | number;
    txt_invoice_approval_limit?: string | number;
    swt_credit_check?: boolean | undefined;
    swt_force_price_list?: boolean | undefined;
    txt_reg_no?: number | string | undefined;
    txt_gst_number?: number | string | undefined;
    ddl_payable_tax_code_id?: number | null | undefined;
    hdn_revenue_account_id?: number | null | undefined;
    hdn_receivable_account_id?: number | null | undefined;
    txt_account_description?: string | number | undefined;

    swt_contact_for_all_location?: boolean | undefined;
    txt_contact_name?: string | number | undefined;
    txt_designation?: string | number | undefined;
    txt_job_title?: string | number | undefined;
    txt_contact_number?: IPhoneInput;
    txt_alternate_contact_number?: IPhoneInput;
    txt_fax_number?: string | number | undefined;
    txt_contactinfo_email?: string | number | undefined;
    txt_role_discription?: string | number | undefined;
    sponsor_location_contact_id?: string | number | null,
    ddl_contact_name_salutation_id?: number | null | undefined;
    swt_contactinfo_status?: boolean | undefined;
    txt_bank_account_name?: string | number | undefined;
    txt_bank_account_no?: string | number | undefined;
    ddl_bank_name_id?: string | number | undefined;
    txt_bank_number?: string | number | undefined;
    ddl_branch_name?: string | number | undefined;
    txt_branch_code?: string | number | undefined;
    txt_ifsc_code?: string | number | undefined;
    txt_swift_code?: string | number | undefined;
    txt_routing_no?: string | number | undefined;
    txt_upi_id?: string | number | undefined;
    txt_branch_address1?: string | number | undefined;
    txt_branch_address2?: string | number | undefined;
    ddl_bankdetails_country_id?: number | null | undefined;
    ddl_bankdetails_state_id?: number | null | undefined;
    ddl_bankdetails_district_id?: number | null | undefined;
    ddl_bankdetails_city_id?: number | null | undefined;
    txt_bankdetails_pincode?: number | string | undefined;
    swt_bankdetails_status?: boolean | undefined;
    // ddl_department_group_id?: number | null | undefined;
    // ddl_department_id: number[];
    // ddl_discount_code_ipd_id?: number | null | undefined;
    // ddl_discount_code_opd_id?: number | null | undefined;
    // dt_effect_date_from?: Date | string | undefined;
    // dt_effect_date_to?: Date | string | undefined;
    // swt_discountrule_status?: boolean | undefined;
    atc_commodity?: ICommodity[] | null | undefined;
    txt_latitude?: string | number | undefined;
    txt_micr_code?: string | number | undefined;
    ddl_itemprice_department_group_id?: number | null | undefined;
    ddl_itemprice_department_id?: number[] | null;
    txt_search_key?: string;
    tbl_sl_no?: number | null | undefined;
    tbl_department_name?: string | number | undefined;
    tbl_item_name?: string | number | undefined;
    tbl_sponsor_item_code?: string | number | undefined;
    tbl_sponsor_item_name?: string | number | undefined;
    tbl_date_from?: Date | string | undefined;
    tbl_date_to?: Date | string | undefined;
    btn_search?: string | number | undefined;
    lib_price_list?: string | number | undefined;
    ddl_authorized_signatory_salutation_id?: number | null | undefined;
    sponsor_location_id?: number | null | undefined;
    txt_revenue_account?: string | number | undefined;
    txt_receivable_account?: string | number | undefined;
    sponsor_aggrement_id?: number | null | undefined;
    txt_agreement_copy_attach_drive_file_id?: number | null | undefined;
    sponsor_bank_id?: number | null | undefined;
    tab_agreement?: IAggrementTab[] | undefined;
    contact_info_list?: IContactinfolist[] | undefined;
    sponsor_reference_id?: string | number;
    sponsor_discount_id?: string | number;
    location_reference_id?: string | number;
    sponsor_location_org_assignment_id?: string | number;
    sponsor_agreement_card__id?: string | number;
    sponsor_item_id?: string | number;
    sponsor_item_code?: string | number | undefined;
    sponsor_item_name?: string | number | undefined;
    item_id?: number | null | undefined;
    price_list_id?: number | null | undefined;
    status?: boolean | undefined;
}

export interface ICommodity {
    reference_id: string | number | null,
    product_family_id: number | null,
    product_family_name: string | null,
    product_family_code: string | null,
    sponsor_reference_id: number | null,
}

export interface IBusinessPurpose {
    reference_id: string | number | null,
    sponsor_location_business_purpose_id: number | null,
    quick_code_set_id: number | null,
    value: string | null,
    quick_code_value_id: number | null,
    description: string | null,
}

export interface IAggrementTab {
    reference_id?: string | number;
    sponsor_agreement_id?: string | number | null,
    dt_agreement_start_date_time?: Date | undefined | null;
    dt_agreement_end_date_time?: Date | undefined | null;
    dt_agreement_next_reneuable_date_time?: Date | undefined | null;
    txt_agreement_copy_attach_file_path?: string;
    txt_agreement_copy_attach_drive_file_id?: string | number | null,
    txt_remark?: string | number | undefined;
    swt_addinfo_status?: boolean | undefined;
    btn_add?: string | number | undefined;

}

export interface IContactinfolist {
    reference_id?: string | number | null,
    sponsor_location_contact_id?: string | number | null,
    ddl_contact_name_salutation_id?: number | null | undefined;
    swt_contact_for_all_location?: boolean | undefined;
    txt_contact_name?: string | number | undefined;
    txt_designation?: string | number | undefined;
    txt_job_title?: string | number | undefined;
    txt_contact_number?: string | number | undefined;
    txt_alternate_contact_number?: string | number | undefined;
    txt_fax_number?: string | number | undefined;
    txt_contactinfo_email?: string | number | undefined;
    txt_role_discription?: string | number | undefined;
    swt_contactinfo_status?: boolean | undefined;

}
export interface IDiscountRule {
    // reference_id: string | number | null,
    // ddl_department_group_id?: number | null | undefined;
    // ddl_department_id: number[];
    // ddl_discount_code_ipd_id?: number | null | undefined;
    // ddl_discount_code_opd_id?: number | null | undefined;
    // dt_effect_date_from?: Date | string | null;
    // dt_effect_date_to?: Date | string | null;
    // swt_discountrule_status?: boolean | undefined;
    // sponsor_discount_id?: string | number | null,
    // sponsor_reference_id: string | number | null,
    // sponsor_id?: number
    // location_reference_id: string | number | null,
    // department_group_name: string | null;
    // department_name: string | null;
    // discount_code_name_ipd: string | null;
    // discount_code_name_opd: string | null;
    sponsor_id?: number
    ddl_department_group_id?: number;
    ddl_department_id?: number[];
    ddl_discount_code_ipd_id?: number;
    ddl_discount_code_opd_id?: number;
    dt_effect_date_from?: string | Date | null;
    dt_effect_date_to?: string | Date | null;
    swt_discountrule_status?: boolean;
    txt_status?: string;
    sponsor_discount_id?: number;
    location_reference_id?: string;
    sponsor_reference_id?: string;
    department_group_name?: string;
    department_name?: string;
    discount_code_name_ipd?: string;
    discount_code_name_opd?: string;
    reference_id?: string;

}