import type {
  ISegmentColumnValue,
  ISegmentTabs,
} from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/ISYM_FormsRulesWEB";

export interface ISymInstallationColumns {
  txt_company_name?: ISegmentColumnValue;
  txt_installation_code?: ISegmentColumnValue;
  swt_status?: ISegmentColumnValue;
  img_company_logo?: ISegmentColumnValue;
  img_company_alternate_logo?: ISegmentColumnValue;
  txt_location_name?: ISegmentColumnValue;
  txt_location_code?: ISegmentColumnValue;
  txt_loc_Des?: ISegmentColumnValue;
  txt_address_1?: ISegmentColumnValue;
  txt_address_2?: ISegmentColumnValue;
  txt_address_3?: ISegmentColumnValue;
  txt_address_4?: ISegmentColumnValue;
  txt_country?: ISegmentColumnValue;
  txt_state?: ISegmentColumnValue;
  txt_district?: ISegmentColumnValue;
  txt_city?: ISegmentColumnValue;
  txt_pincode?: ISegmentColumnValue;
  txt_weburl?: ISegmentColumnValue;
  txt_email?: ISegmentColumnValue;
  txt_phone_no?: ISegmentColumnValue;
  txt_gst?: ISegmentColumnValue;
  txt_dl_no?: ISegmentColumnValue;
  txt_cin_no?: ISegmentColumnValue;
  txt_rohini_id?: ISegmentColumnValue;
  txt_long?: ISegmentColumnValue;
  txt_lati?: ISegmentColumnValue;
  txt_org_code?: ISegmentColumnValue;
  txt_org_name?: ISegmentColumnValue;
  txt_org_Displayname?: ISegmentColumnValue;
  txt_remarks?: ISegmentColumnValue;
  swt_status_org?: ISegmentColumnValue;
  txt_org_remarks?: ISegmentColumnValue;
  txt_country_code?: ISegmentColumnValue;
  txt_area_code?: ISegmentColumnValue;
  txt_time_zone?: ISegmentColumnValue;
  txt_report_footer_content?: ISegmentColumnValue;
  txt_pathology_footer?: ISegmentColumnValue;
  txt_x_ray_footer?: ISegmentColumnValue;
  txt_ultra_sound_footer?: ISegmentColumnValue;
  txt_echo_footer?: ISegmentColumnValue;
  txt_ct_scan_footer?: ISegmentColumnValue;
  txt_mri_footer?: ISegmentColumnValue;
  txt_discharge_footer?: ISegmentColumnValue;
  txt_service_area_no?: ISegmentColumnValue;
  txt_description?: ISegmentColumnValue;
  ddl_type?: ISegmentColumnValue;
  txt_HRF_id?: ISegmentColumnValue;
  txt_print_org_code?: ISegmentColumnValue;
  txt_part_code?: ISegmentColumnValue;

}

export interface ISymInstallationDetails {
  txt_company_name: string;
  txt_installation_code: string;
  swt_status: boolean;
  img_company_logo: string | null;
  img_company_alternate_logo: string | null;
}

export interface ISymLocationDetails {
  txt_location_name: string;
  txt_location_code: string;
  txt_loc_Des: string;
  txt_address_1: string;
  txt_address_2: string;
  txt_address_3: string;
  txt_address_4: string;
  txt_country: string;
  txt_state: string;
  txt_district: string;
  txt_city: string;
  txt_pincode: string;
  txt_weburl: string;
  txt_email: string;
  txt_phone_no: string;
  txt_gst: string;
  txt_dl_no: string;
  txt_cin_no: string;
  txt_rohini_id: string;
  txt_long: string;
  txt_lati: string;
  txt_country_code: string;
  txt_area_code: string;
  txt_time_zone: string;
  txt_report_footer_content: string;
  txt_pathology_footer: string;
  txt_x_ray_footer: string;
  txt_ultra_sound_footer: string;
  txt_echo_footer: string;
  txt_ct_scan_footer: string;
  txt_mri_footer: string;
  txt_discharge_footer: string;
  txt_service_area_no: string;

}

export interface ISymOrgDetails {
  txt_org_code: string;
  txt_org_name: string;
  txt_org_Displayname: string;
  txt_remarks: string;
  swt_status_org: boolean;
  txt_description: string;
  ddl_type: string;
  txt_HRF_id: string;
  txt_print_org_code: string;
  txt_part_code: string;
}


export type ISymInstallationTabDetails = ISegmentTabs & {
  columns?: ISymInstallationColumns;
};

export interface ISymInstallationFormTabs {
  tab_installation?: ISymInstallationTabDetails;
  tab_organization?: ISymInstallationTabDetails;
  tab_location?: ISymInstallationTabDetails;
}
