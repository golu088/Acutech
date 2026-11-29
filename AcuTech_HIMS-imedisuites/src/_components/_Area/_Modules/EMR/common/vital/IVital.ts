import { IUom } from "@acutech_WEP_GLOBAL/SYM/SYM_UomWEB/ISYM_UomWEB";

export interface IVitalField {
  id: string;
  vital_setup_master_id: number;
  code: string;
  description: string;
  sequence_number: number;
  from_date: Date;
  to_date: Date;
  vital_setup_field_id: number;
  vital_field_code: string;
  vital_field_group_code: string;
  internal_control_id: string;
  is_logo: boolean;
  logo: string;
  status: boolean;
  formula: string;
  vital_reference_range_id: number;
  gender_codes: string;
  age_from: number;
  age_from_stream: string;
  age_to: number;
  age_to_stream: string;
  numeric_normal_low_value: number | string;
  numeric_normal_high_value: number | string;
  expected_text_values: number | string;
  result: string;
  post_fix_reference_id: number;
  is_child: boolean;
  api_path: string;
  key_value: string;
  uom_display_name: string;
  display_name: string;
  vital_line_id: number;
}

export interface IVitalResult {
  vital_line_id: number;
  display_name: string;
  vital_field_code: string;
  result?: string | null;
  vital_setup_field_id?: number;
  field_type: string;
}


export interface IFinalVitalResult {
  isValidated?: boolean,
  vital_setup_master_id?: number,
  vital_department_doctors_id?: number,
  vital_header_id?: number;
  results?: IVitalResult[] | undefined,
}

