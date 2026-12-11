import {
  ISegmentColumnValue,
  ISegmentTabs,
} from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/ISYM_FormsRulesWEB";

export interface IRegistrationFormTab {
  tab_package_details?: IRegistrationFormTabDetails;
  tab_package_items?: IRegistrationFormTabDetails;
  tab_package_items_price?: IRegistrationFormTabDetails;
}

export type IRegistrationFormTabDetails = {
  columns?: IPackageColumnDetails;
} & ISegmentTabs;

export interface IPackageColumnDetails {
  txt_package_name?: ISegmentColumnValue;
  txt_package_code?: ISegmentColumnValue;
  atc_item?: ISegmentColumnValue;
  txt_sequence_number?: ISegmentColumnValue;
  txt_description?: ISegmentColumnValue;
  swt_status?: ISegmentColumnValue;  
  swt_opd_consultation_free_rule?: ISegmentColumnValue;
  swt_package_for_ipd?: ISegmentColumnValue;
  swt_package_for_opd?: ISegmentColumnValue;
  swt_is_amount_show_in_billing?: ISegmentColumnValue;
  swt_is_fixed_item?: ISegmentColumnValue;
  swt_is_package_cost_fixed?: ISegmentColumnValue;
  ddl_package_type_id?: ISegmentColumnValue;
  swt_is_auto_billing?: ISegmentColumnValue;
  txt_notes?: ISegmentColumnValue;
  
  
  ddl_department_group_id?: ISegmentColumnValue;
  ddl_department_id?: ISegmentColumnValue;
  ddl_uom_id?: ISegmentColumnValue;
  txt_quantity?: ISegmentColumnValue;
  atc_employee_id?: ISegmentColumnValue;
  txt_unit_price?: ISegmentColumnValue;
  txt_Actual_price?: ISegmentColumnValue;
  btn_add?: ISegmentColumnValue;
  txt_display_name?: ISegmentColumnValue;
  sl_no?: ISegmentColumnValue;
  ag_reference_id?: ISegmentColumnValue;
  ag_btn_edit?: ISegmentColumnValue;
  ag_btn_delete?: ISegmentColumnValue;
  btn_add_new_price?: ISegmentColumnValue;
  tab_package_items_price?: ISegmentColumnValue;
  price_cash?: ISegmentColumnValue;

  ag_department_name?: ISegmentColumnValue;
  ag_departmentGroup_name?: ISegmentColumnValue;
  ag_atc_item?: ISegmentColumnValue;
  ag_txt_package_name?: ISegmentColumnValue;
  ag_uom_name?: ISegmentColumnValue;
  ag_unit_price?: ISegmentColumnValue;
  ag_txt_sequence_number?: ISegmentColumnValue;
  ag_swt_status?: ISegmentColumnValue;
  ag_txt_quantity?: ISegmentColumnValue;
  ag_price_cash?: ISegmentColumnValue;
ag_doctor_name?: ISegmentColumnValue;
  tab_package_details?: ISegmentColumnValue;
  tab_package_items?: ISegmentColumnValue;
}

export interface IPackageDefaultValue {
  txt_package_name: string;
  txt_package_code: string;
  atc_item: IItemOption | null;
  txt_sequence_number: string;
  txt_description: string;
  swt_status: string;
  swt_opd_consultation_free_rule: boolean;
  swt_package_for_ipd: boolean;
  swt_package_for_opd: boolean;
  swt_is_amount_show_in_billing: boolean;
  swt_is_fixed_item: boolean;
  swt_is_package_cost_fixed: boolean;
  ddl_package_type_id: string;
  swt_is_auto_billing: boolean;
  txt_notes: string;
  package_type: string | null;
}

export interface IPackageItemDefaultValue {
  reference_id: string;
  item_package_id?: number;
  ddl_department_group_id: number;
  ddl_department_id: number;
  atc_item: IItemOption | null;
  ddl_uom_id: number;
  txt_quantity: string;
  txt_display_name: string;
  atc_employee_id: IEmployeeOption | null;
  txt_sequence_number: string;
  txt_unit_price: string;
  swt_status?: string;
  ddl_item_status?: string;  
  price_cash?: number | null;
  [key: string]: any;
}

export type IItemOption = {
  item_id: number;
  item_name: string;
  primary_uom_id?: number | null;
  department_group_id?: number | null;
  department_id?: number | null;
};

export type IEmployeeOption = {
  employee_id: number;
  employee_name: string;
};








