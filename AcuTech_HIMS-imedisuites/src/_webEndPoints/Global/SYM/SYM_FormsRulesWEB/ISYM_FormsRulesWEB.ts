import { IDiseases } from "@acutech_WEP_FORMS/HCS/hcs_Edischarge_summaryWEB/Ihcs_Edischarge_summaryWEB";
import { IMetaData } from "@acutech_WEP_GLOBAL/EMR/EMR_MetadataWEB/IEMR_MetadataWEB";

export type IFormColumns = {
  column_internal_label_id: string;
  column_internal_control_id: string;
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

export type IFormTabs = {
  tab_name: string;
  internal_tab_id: number | null;
  tab_internal_label_id: number | null;
  tab_internal_control_id: string | null;
  tab_column_rule_id: number;
  tab_table_name: string;
  tab_column_name: string;
  tab_display_name_1: string;
  tab_display_name_2: string | null;
  tab_display_name_3: string | null;
  tab_default_display_name_1: string | null;
  tab_default_display_name_2: string | null;
  tab_default_display_name_3: string | null;
  tab_column_not_null: boolean;
  tab_column_default_value: string | null;
  tab_column_default_id: number | null;
  tab_validation_schema_name: string | null;
  tab_place_holder: string | null;
  tab_tool_tip: string | null;
  tab_sequence_no: number;
  tab_is_header: boolean;
  tab_is_tab: boolean;
  columns: IFormColumns[];
};

export interface IFormRules {
  column_form_rule_id?: number;
  form_name?: string;
  display_name?: string;
  tabs?: IFormTabs[];
}

export interface IEDishchargeAdditionalField {
  add_tab_name?: null | string;
  add_internal_tab_id?: string | null | undefined;
  add_internal_label_id?: string | null | undefined;
  add_internal_control_id?: string | null | undefined;
  add_column_rule_code?: string;
  add_column_rule_id?: number;
  add_table_name?: string;
  add_column_name?: string;
  add_display_name_1?: string;
  add_display_name_2?: string;
  add_display_name_3?: string;
  add_column_visibility?: boolean;
  add_default_display_name_1?: string;
  add_default_display_name_2?: null | string;
  add_default_display_name_3?: null | string;
  add_column_not_null?: boolean;
  add_column_default_value?: null | string;
  add_column_default_id?: null | string;
  add_validation_schema_name?: null | string;
  add_place_holder?: null | string;
  add_tool_tip?: null | string;
  add_sequence_no?: number;
  add_is_header?: boolean;
  add_default_mode?: string;
  add_hcs_edischarge_summary_detail_id?: number | null | undefined;
  add_result?: IMetaData[] | null | undefined;
}

export interface IAdditionalColumnVal {
  lib_additional_1?: IEDishchargeAdditionalField;
  lib_additional_2?: IEDishchargeAdditionalField;
  lib_additional_3?: IEDishchargeAdditionalField;
  lib_additional_4?: IEDishchargeAdditionalField;
  lib_additional_5?: IEDishchargeAdditionalField;
  lib_additional_6?: IEDishchargeAdditionalField;
  lib_additional_7?: IEDishchargeAdditionalField;
  lib_additional_8?: IEDishchargeAdditionalField;
  lib_additional_9?: IEDishchargeAdditionalField;
  lib_additional_10?: IEDishchargeAdditionalField;
}

export type ISegmentTabs = {
  tab_name?: string;
  tab_rule_code?: string;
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
  tab_filter_values?: string;
  tab_default_mode?: string;
};
export type ItransformType =
  | "Regular"
  | "SentenceCase"
  | "TitleCase"
  | "UpperCase"
  | "LowerCase"
  | undefined;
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
  column_field_type?: string;
  column_rule_code?: string;
  column_filter_values?: string;
  text_transformation: ItransformType;
  

}

export interface IRuleFilterValue {
  min_height: number | undefined;
  min_width: number | undefined;
  height: number | undefined;
  width: number | undefined;
  max_height: number | undefined;
  max_width: number | undefined;
  is_static: boolean;
  is_expanded: boolean;
  x: number | undefined;
  y: number | undefined;
  card_type?: string;
}

export interface IFilterValueTable {
  min_height: number;
  min_width: number;
  height: number;
  width: number;
  max_height: number;
  max_width: number;
}
