import { IMetaData } from "@acutech_WEP_GLOBAL/EMR/EMR_MetadataWEB/IEMR_MetadataWEB";



export interface IEmployeeListFormTab {

    tab_employee_list?: IRegistrationFormTabDetails;
    tab_employee_list_segment?: IRegistrationFormTabDetails;
    

}
export type IRegistrationFormTabDetails = {
    columns?: IEPrescriptionColumnDetails;
} & ISegmentTabs;


export interface IEPrescriptionColumnDetails {


    tab_degrees_Info: ISegmentColumnValue,
    tab_employee_list: ISegmentColumnValue,
    dt_from_date: ISegmentColumnValue,
    dt_to_date: ISegmentColumnValue,
    txt_searchtext: ISegmentColumnValue,
    tab_employee_list_segment: ISegmentColumnValue,
    lbl_provider_type: ISegmentColumnValue,
    lbl_gender: ISegmentColumnValue,
    lbl_location: ISegmentColumnValue,
    lbl_Identity: ISegmentColumnValue,
    lbl_qualification: ISegmentColumnValue,
    lbl_experience: ISegmentColumnValue,
    lbl_cellphone: ISegmentColumnValue,
    lbl_email: ISegmentColumnValue,
    lbl_language: ISegmentColumnValue,
}
export type ISegmentTabs = {
    tab_name?: string;
    internal_tab_id?: string;
    tab_internal_label_id?: string;
    tab_internal_control_id?: string;
    tab_column_rule_id?: number;
    tab_table_name?: string;
    tab_column_name?: string;
    tab_display_name_1?: string;
    tab_display_name_2?: string | null;
    tab_display_name_3?: string | null;
    tab_default_display_name_1?: null | string;
    tab_default_display_name_2?: null | string;
    tab_default_display_name_3?: null | string;
    tab_column_not_null?: boolean;
    tab_column_default_value?: string | boolean | null;
    tab_column_default_id?: number;
    tab_validation_schema_name?: null | string;
    tab_place_holder?: null | string;
    tab_tool_tip?: null | string;
    tab_sequence_no?: number;
    tab_is_header?: boolean;
    tab_is_tab?: boolean;
    tab_visibility?: boolean;
    tab_field_type?: string;
  };

export interface ISegmentColumnValue {
    column_internal_label_id: string;
    column_internal_control_id: string;
    column_rule_id: number;
    column_table_name: string;
    column_name: string;
    column_display_name_1: string;
    column_display_name_2: null | string;
    column_display_name_3: null | string;
    column_visibility: boolean;
    column_default_display_name_1: null | string;
    column_default_display_name_2: null | string;
    column_default_display_name_3: null | string;
    column_not_null: boolean;
    column_default_value: null | string;
    column_default_id: number;
    column_validation_schema_name: null | string;
    column_place_holder: null | string;
    column_tool_tip: null | string;
    column_sequence_no: number;
    column_is_header: boolean;
    default_mode: null | string;
    column_not_null_alert_message: string;
    column_length_min_size: number;
    column_length_max_size: number;
    hcs_edischarge_summary_detail_id?: number | null | undefined;
    result?: IMetaData[] | null | undefined;
    Follow_Up_value?: number;
    Follow_Up_unit?: number;
    Follow_Up_date?: Date;
    column_field_type?: string;
  }

  export type IFormColumns = {
    column_internal_label_id: string;
    column_internal_control_id: number;
    column_rule_id: number;
    column_table_name: string;
    column_name: string;
    column_display_name_1: string;
    column_display_name_2: string | null;
    column_display_name_3: string | null;
    column_visibility: boolean;
    column_default_display_name_1: string | null;
    column_default_display_name_2: string | null;
    column_default_display_name_3: string | null;
    column_not_null: boolean;
    column_default_value: string;
    column_default_id: number;
    column_validation_schema_name: string | null;
    column_place_holder: string | null;
    column_tool_tip: string | null;
    column_sequence_no: number;
    column_is_header: boolean;
  };