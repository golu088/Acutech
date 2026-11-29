import { FieldArrayWithId } from "react-hook-form";
import { NumericTextFormTabDetails } from "./IDms_components_details";
import { ITestComponent } from "./dms_componet_master_group_list_type_segment";
import { IGenderClub } from "../dms_component_master_numeric_club/dms_component_master_numeric_club_gender_segment";
import { IEchoTestType } from "./IDms_test_type_echo";
import {
  IDragSeqProperty,
  INumericText,
  INumericTextHorizontal,
  INumericTextVertical,
} from "./INumeric_text";
// import { IGenderClub } from "../dms_component_master_numeric_club/dms_component_master_numeric_club_segment";

export interface IComponentsDetails {
  param: IcomponentsDetails;
  isValidated: boolean;
}
export interface IXrayRef {
  getData(): Promise<{ isValidated: boolean }>;
}
export interface IcomponentsDetails {
  test_component_reference_id: string;
  test_component_group_reference_id: string;
  test_component_group_club_reference_id: string;
  test_component_id: number;
  txt_test_component_code: string;
  txt_test_component: string;
  ddl_product_family_id: string;
  ddl_department_group_id: string;
  ddl_billing_department_id: number;
  ddl_lab_department_id: string;
  txt_test_component_short_name: string;
  txt_test_component_print_name: string;
  txt_test_component_display_name: string;
  swt_existing_billing_item: boolean;
  atc_billing_item_id: { item_id: number; item_name: string };
  ddl_lab_test_method: string;
  ddl_lab_test_material: string;
  swt_sample_required: boolean;
  ddl_sample_type: string;
  txt_sequence_num: string;
  ddl_test_type: string;
  swt_use_formula: boolean;
  ddl_Scale_and_precision: string;
  txt_max_sum: string;
  swt_no_reference_range: boolean;
  status_new: boolean;
}
export interface INumericDetails {
  reference_id: string;
  // test_component_reference_id: string;
  // test_component_nr_id: string | number;
  // test_component_id: string | number;
  ddl_age_from_stream: string;
  ddl_age_to_stream: string;
  txt_caption: string;
  ddl_gender_codes: string[];
  txt_age_to: string;
  txt_age_from: string;

  txt_low_value: string;
  ddl_low_value_start_option: string;
  ddl_low_value_end_option: string;
  txt_high_value: string;
  ddl_high_value_start_option: string;
  ddl_high_value_end_option: string;
  ddl_reporting_uom: string;
  txt_range_label: string;
  ddl_range_label_alignment: string;
  swt_status: boolean;
  dt_active_from: Date | string;
  dt_active_to: Date | string;
  // special_instruction: ISpecialIns;
}
export interface IGenderListType {
  value: string[];
  description: string;
  quick_code_set_id: number;
  quick_code_value_id: number;
  code?: string;
}
export interface IBasicDataRef {
  getData(): IBasicData;
  clearAll(): IBasicData;
}
export interface IBasicData {
  isValidated: boolean;
  params: {
    txt_snomed_code: string;
    txt_icd_10_code: string;
    txt_description: string;
  };
}
export interface IBasicTab {
  txt_snomed_code: string;
  txt_icd_10_code: string;
  txt_description: string;
}
export interface ILIMSTab {
  txt_series_no: number;
  ddl_machine_name: string | null;
  txt_machines_item_code: string | null;
  txt_machines_item_name: string | null;
  swt_status: boolean;
}
export interface IComPageSetupTab {
  swt_print_investigation_name: boolean;
  txt_print_investigation_label: string;
  swt_print_methodology_on_report: boolean;
  swt_print_uom_on_report: boolean;
  txt_uom_label: string;
  swt_print_reference_range: boolean;
  swt_consultant_pathologist_1: boolean;
  txt_consultant_pathologist_1_label: string;
  swt_consultant_pathologist_1_print_name: boolean;
  swt_consultant_pathologist_1_print_degree: boolean;
  swt_consultant_pathologist_1_print_signature: boolean;
  swt_consultant_pathologist_2: boolean;
  txt_consultant_pathologist_2_label: string;
  swt_consultant_pathologist_2_print_name: boolean;
  swt_consultant_pathologist_2_print_degree: boolean;
  swt_consultant_pathologist_2_print_signature: boolean;
  swt_lab_technician: boolean;
  txt_lab_technician_label: string;
  swt_lab_technician_print_name: boolean;
  swt_lab_technician_print_degree: boolean;
  swt_lab_technician_print_signature: boolean;
  ddl_page_break: string;
  swt_print_icd_10_code: boolean;
  swt_print_snomed_code: boolean;
}

export interface IAtc {
  id: number;
  item_name: string;
  src: string;
  department_name: String;
  item_code: string;
}
export type IPLLoadings = {
  isNewLoading: boolean;
  isSavingLoading: boolean;
};
export type ICDetailsData = {
  isValidated: boolean;
  param: IComponentsDetails;
};
export type IComDetails = {
  numericTestType: string;
  nTestType: boolean;
};
export interface ISpecialIns {
  swt_instruction: boolean;
  tgl_btn_note_type: string | string[] | null;
  swt_print_special_instruction_normal: boolean;
  swt_print_on_report_normal: boolean;
  swt_view_on_test_result_entry_normal: boolean;
  txt_special_instruction_label_normal: string;
  swt_print_special_instruction_abnormal: boolean;
  swt_print_on_report_abnormal: boolean;
  swt_view_on_test_result_entry_abnormal: boolean;
  txt_special_instruction_label_abnormal: string;
  txt_description_normal: string;
  txt_description_abnormal: string;
  swt_show_remarks: boolean;
  tgl_btn_note_type_remarks: string | string[] | null;
  txt_remarks_label: string;
}
export interface ISampleType {
  txt_serial_no: number;
  txt_sample_type_name: string;
  txt_sample_type_code: string;
  swt_sample_type_status: boolean;
}
export interface ISampleFormType {
  sampleTypeName: string;
  sampleTypeCode: string;
  sampleTypeStatus: boolean;
}
export interface ITestMethod {
  txt_serial_no: number;
  txt_method_name: string;
  txt_method_code: string;
  swt_method_status: boolean;
}
export interface IMethodFormType {
  methodName: string;
  methodCode: string;
  methodStatus: boolean;
}
export interface ITestMaterial {
  txt_serial_no: number;
  txt_material_name: string;
  txt_material_code: string;
  swt_material_status: boolean;
}
export interface IMaterialFormType {
  materialName: string;
  materialCode: string;
  materialStatus: boolean;
}
export interface ICommonPlayground {
  ddl_gender_codes: string;
  txt_age_from: string;
  ddl_age_from_stream: string;
  txt_age_to: string;
  ddl_age_to_stream: string;
  dt_date_of_birth?: string | null;
}
export type ICommonPlayform = {
  getData(): ICPData;
  crearAll(): boolean;
};
export type ICPData = {
  isValidated: boolean;
  param: ICommonPlayground;
};
export type ITestTypeform = {
  getData(): ITTFData;
  clearAll(): boolean;
};
export type IInstructionform = {
  getData(): IInsData;
  clearAll(): boolean;
};
export type IInsData = {
  isValidated: boolean;
  param: ISpecialIns;
};
export type ITTFData = {
  isValidated: boolean;
  param: Idata;
};
export type Idata = {
  data: INumericDetails;
};

export type IComPageform = {
  getData(valid: boolean): ICPFData;
  crearAll(): boolean;
};
export type ICPFData = {
  isValidated: boolean;
  param: IComPageSetupTab;
};
export interface IInstruction {
  toggle: string;
  InstructionLabelNormal: string;
  InstructionLabelAbormal: string;
  InstructionDescriptionNormal: string;
  InstructionDescriptionAbormal: string;
}
export interface INumPlay {
  chk_checkbox?: boolean;
  txt_description_normal?: string;
  txt_description_abnormal?: string;
  ddl_uom: string | undefined;
  txt_description?: string | undefined;
  txt_remark: string;
  dt_report_on: string;
  txt_result: string | undefined;
  txt_reference_range: string;
}

export interface IGroupTList {
  sequence_no: number | null;
  test_component: string;
  status: boolean;
  txt_test_display_name: string;
  txt_test_methology_name: string;
  txt_sequence_no_list?: number | string;
  atc_test_component_id?: number;
  txt_test_methodology_name?: string;
  swt_status?: boolean;
}
export interface IlistRef {
  getData(): {
    param: IGroupTList[];
    isValidated: boolean;
  };
}

export interface INumericClubDefault {
  test_group_club_detail_id: number | null | undefined;
  test_group_club_id: number | null | undefined;
  test_component_group_club_reference_id: string | number | null | undefined;
  line_reference_id: string | undefined;
  // test_component_group_reference_id: string | number | null | undefined
  txt_seq_no?: string | number | null | undefined;
  ddl_test_component_group?: string | number | null | undefined;
  txt_group_display_name?: string | undefined;
  txt_print_name?: string | undefined;
  atc_test_component?: ITestComponent | null;
  txt_component_display_name?: string | undefined;
  txt_component_print_name?: string | number | null | undefined;
  txt_group_methodology?: string | undefined;
  swt_group_methodology?: boolean;
  txt_test_methodology?: string | undefined;
  swt_test_methodology?: boolean;
  swt_status?: boolean;
}
export interface INumericClubList {
  test_group_club_detail_id: number | null | undefined;
  test_group_club_id: number | null | undefined;
  test_component_group_club_reference_id: string | number | null | undefined;
  line_reference_id: string | undefined;
  txt_seq_no: string | number | null | undefined;
  ddl_test_component_group?: string | number | null | undefined;
  txt_group_display_name?: string | undefined;
  txt_print_name?: string | undefined;
  atc_test_component?: number | null | undefined;
  txt_component_display_name?: string | undefined;
  txt_component_print_name?: string | number | null | undefined;
  txt_group_methodology?: string | undefined;
  swt_group_methodology?: boolean;
  txt_test_methodology?: string | undefined;
  swt_test_methodology?: boolean;
  swt_status?: boolean;
}
export interface INumericClubDefaultRef {
  getData(): {
    param: IGenderClub;
    rows: INumericClubList[];
    isValidated: boolean;
  };
  refechClubData: () => void;
}

export interface INumericGroupDefault {
  test_component_group_component_id: number;
  test_component_group_id: number;
  line_reference_id: string;
  test_component_group_reference_id: string | number | null | undefined;
  txt_seq_no?: string | number | null | undefined;
  atc_test_component?: ITestComponent | null;
  txt_print_name?: string | undefined;
  txt_display_name?: string | undefined;
  txt_test_methodology?: string | undefined;
}
export interface INumericGroupList {
  test_component_group_component_id: number;
  test_component_group_id: number | null;
  test_component_group_reference_id: string | undefined;
  line_reference_id?: string;
  txt_seq_no?: string | number | null | undefined;
  atc_test_component?: number | null | undefined;
  txt_print_name?: string | undefined;
  txt_display_name?: string | undefined;
  txt_test_methodology?: string | undefined;
  txt_formula?: string;
  formula_id?: string;
}
export interface INumericGroupDefaultRef {
  getData(): {
    isValidated: boolean;
    param: ISpecialIns;
    rows: INumericGroupList[];
  };
}

export interface IGenderEntry {
  reference_id?: string;
  ddl_age_from_stream: string;
  ddl_age_to_stream: string;
  txt_caption: string;
  ddl_gender: string[];
  txt_age_to: string;
  txt_age_from: string;
  txt_year: string;
  txt_range: string;
}
export const GenderDefaultValue: IGenderEntry = {
  reference_id: "",
  ddl_age_from_stream: "",
  ddl_age_to_stream: "",
  txt_caption: "",
  ddl_gender: [],
  txt_age_to: "",
  txt_age_from: "",
  txt_year: "",
  txt_range: "",
};

export interface group_type {
  isValidated: boolean;
}
export interface group_type_ref {
  getData(): group_type;
  clearAll(): group_type;
}

export interface IComponentsDetailsref {
  getData(valid: boolean): IComponentsDetails;
  clearAll(): IComponentsDetails;
}

export interface IAdditionalDetailsref {
  getData(): {
    additionalData: IAdditionalDetails;
    valid1: boolean;
    valid2: boolean;
  };
  clearAll(): IAdditionalDetails;
}

// export interface IAdditionalDetailsref {
//   getData(): [
//     {
//       basic: IBasicData | undefined,

//     }
//     {
//       componentPageSetup: ICPFData | undefined
//     }
//   ]
// }

export interface INumericGroup {
  ddl_age_from_stream: string;
  ddl_age_to_stream: string;
  txt_caption: string | null;
  ddl_gender: string[];
  txt_age_to: string;
  txt_age_from: string;
  txt_year: string;
  txt_range: string;
  ddl_gender_codes: string[];
  txt_low_value: string;
  ddl_low_value_start_option: string;
  ddl_low_value_end_option: string;
  txt_high_value: string;
  ddl_high_value_start_option: string;
  ddl_high_value_end_option: string;
  ddl_reporting_uom: string;
  txt_range_label: string;
  ddl_range_label_alignment: string;
  dt_active_from: string | null;
  dt_active_to: string | null;
  ddl_uom: string;
  txt_sequence_no: number | null;
  txt_line_code: number | string;
  txt_display_name: string;
  txt_print_name: string;
  txt_short_name: number | string;
  txt_item_icon_path: string;
  swt_status: boolean;
  swt_special_instruction: boolean;
  txt_special_instruction: string;
  swt_show_special_instruction: boolean;
  txt_show_special_instruction_on_result: string;
}

export interface ITestTypeCommonData {
  id: number | null;
  caption: string;
  ddl_gender: string[];
  txt_age_from: string;
  ddl_age_from_stream: string;
  txt_age_to: string;
  ddl_age_to_stream: string;
  txt_range: string;
}
export interface testTypeNumCopyData {
  LowValue: string;
  HighValue: string;
  ReportingUOM: string;
  RangeLabel: string;
  Status: boolean;
}
export interface IProductFamily {
  product_family_name: string | undefined;
  product_family_id: number | null | undefined;
  product_family_code: string | undefined;
}

export interface ITestType {
  code: string | undefined;
  description: string | undefined;
  quick_code_set_id: number | null | undefined;
  quick_code_value_id: number | null | undefined;
  value: string | undefined;
}
export interface IDepartmentGroup {
  department_group_name: string | undefined;
  department_group_id: number | null | undefined;
  department_group_code: string | undefined;
  status: boolean | null;
}
export interface IBillingDepartment {
  department_name: string | undefined;
  department_id: number | null | undefined;
}
export interface ILabDepartment {
  department_name: string | undefined;
  test_category_id: number | null | undefined;
  test_category_name: string;
  department_code: string;
  department_id: number;

  description: string;
  status: boolean;
  test_category_code: string;
}
export interface UOM {
  uom_id: number;
  uom_code: string;
  uom_desc: string;
  display_name: string;
  sequence_no: number;
  is_primary: number;
}
export type IOption = {
  item_id: number;
  item_name: string;
  item_description: string;
  uom_list: UOM[];
  uom_conversion_allowed: string;
  item_type: string;
  stockable_item: string;
  saleable_item: string;
  internal_order_item: string;
  consumable_item: string | null;
  service_item: string | null;
  drug_item: string;
  bom_item: string | null;
  catalog_item: string | null;
  asset_item: string | null;
  warrantable_item: string | null;
  maintenance_required: string | null;
  maintenance_frequency: string | null;
  lot_control: string;
  serial_number_control: string;
  self_life_control: string;
  maximum_qty_level: number;
  mimimum_qty_level: number;
  critical_qty_level: number;
  reorder_qty_level: number;
  inventory_location_required: string | null;
  bin_info_required: string | null;
  ar_taxable_item: string | null;
  ap_taxable_item: string | null;
  purchasable_item: string;
  Quotation_required: string | null;
  quality_control_required: string | null;
  Individual_qa_required: string | null;
  inspection_approval_required: string | null;
  maximum_order_qty: string | null;
  minimum_order_qty: string | null;
  receipt_required: string | null;
  days_early_receipt_allowed: string | null;
  days_late_receipt_allowed: string | null;
  receipt_tolerance_plus: string | null;
  receipt_tolerance_minus: string | null;
  weight: number | null;
  height: number | null;
  volume: number | null;
  dimensions_length: number | null;
  dimensions_width: number | null;
  dimensions_height: number | null;
  mrp: number | null;
  department_id: number;
  department_code: string;
  item_code: string;
  manufacturer_barcode: string | null;
  client_barcode: string | null;
  cost_price_required: string;
  sale_price_required: string;
  tax_required: string;
  define_price_required: string;
  mrp_required: string;
  emergency_item: string;
  budget_flag: string | null;
  forecast_flag: string | null;
  doctor_appointment_required: string;
  receipt_without_po: string;
  ap_invoice_without_receipt: string | null;
  sales_credit: string | null;
  from_to_datetime_required: string | null;
  production_item: string;
  online_saleable_item: string;
  h1_drug: string | null;
  manufacture_date_required: string | null;
  is_entry_required: string | null;
  status: string | null;
  is_mrp_inclusive_tax: string | null;
  is_ipd_saleable: string | null;
  is_opd_saleable: string | null;
};

export interface IbillItem {
  item_id: number | null | undefined;
}

export interface InumericTextData {
  // getHorizontal(checkValid: boolean): IHorizontal;
  getGender(): INumericText | undefined;
}
export interface InumericText {
  tgl_button: string | null;
  tab_numeric_text: NumericTextFormTabDetails | undefined;
  verticalData: {
    verticalData: INumericTextVertical | undefined;
    sequence_no: IDragSeqProperty;
  };
}

export interface IHearderField {
  tab_name?: string | null | undefined;
  internal_tab_id?: string | null;
  tab_internal_control_id?: string | null;
  tab_column_rule_id?: number | null;
  column_rule_id?: number | null;
  column_internal_label_id?: string | null;
  column_internal_control_id?: string | null;
  column_sequence_no?: number | null;
  mode?: string | null;
  display_name_1?: string | null;
  display_name_2?: string | null;
  display_name_3?: string | null;
  hcs_edischarge_summary_detail_id?: number | null;
  column_visibility?: boolean | null;
}
export interface IDoctorField {
  tab_name?: string | null | undefined;
  internal_tab_id?: string | null;
  tab_internal_control_id?: string | null;
  tab_column_rule_id?: number | null;
  column_rule_id?: number | null;
  column_internal_label_id?: string | null;
  column_internal_control_id?: string | null;
  column_sequence_no?: number | null;
  mode?: string | null;
  display_name_1?: string | null;
  display_name_2?: string | null;
  display_name_3?: string | null;
  hcs_edischarge_summary_detail_id?: number | null;
  column_visibility?: boolean | null;
}
export interface IPatientsField {
  tab_name?: string | null | undefined;
  internal_tab_id?: string | null;
  tab_internal_control_id?: string | null;
  tab_column_rule_id?: number | null;
  column_rule_id?: number | null;
  column_internal_label_id?: string | null;
  column_internal_control_id?: string | null;
  column_sequence_no?: number | null;
  mode?: string | null;
  display_name_1?: string | null;
  display_name_2?: string | null;
  display_name_3?: string | null;
  hcs_edischarge_summary_detail_id?: number | null;
  column_visibility?: boolean | null;
}
export interface IIsHeaderField {
  tab_name?: string | null | undefined;
  internal_tab_id?: string | null;
  tab_internal_control_id?: string | null;
  tab_column_rule_id?: number | null;
  column_rule_id?: number | null;
  column_internal_label_id?: string | null;
  column_internal_control_id?: string | null;
  column_sequence_no?: number | null;
  mode?: string | null;
  display_name_1?: string | null;
  display_name_2?: string | null;
  display_name_3?: string | null;
  hcs_edischarge_summary_detail_id?: number | null;
  column_visibility?: boolean | null;
}
export interface ISlField {
  tab_name?: string | null | undefined;
  internal_tab_id?: string | null;
  tab_internal_control_id?: string | null;
  tab_column_rule_id?: number | null;
  column_rule_id?: number | null;
  column_internal_label_id?: string | null;
  column_internal_control_id?: string | null;
  column_sequence_no?: number | null;
  mode?: string | null;
  display_name_1?: string | null;
  display_name_2?: string | null;
  display_name_3?: string | null;
  hcs_edischarge_summary_detail_id?: number | null;
  column_visibility?: boolean | null;
}
export interface IInvestigationField {
  tab_name?: string | null | undefined;
  internal_tab_id?: string | null;
  tab_internal_control_id?: string | null;
  tab_column_rule_id?: number | null;
  column_rule_id?: number | null;
  column_internal_label_id?: string | null;
  column_internal_control_id?: string | null;
  column_sequence_no?: number | null;
  mode?: string | null;
  display_name_1?: string | null;
  display_name_2?: string | null;
  display_name_3?: string | null;
  hcs_edischarge_summary_detail_id?: number | null;
  column_visibility?: boolean | null;
}
export interface IResultField {
  tab_name?: string | null | undefined;
  internal_tab_id?: string | null;
  tab_internal_control_id?: string | null;
  tab_column_rule_id?: number | null;
  column_rule_id?: number | null;
  column_internal_label_id?: string | null;
  column_internal_control_id?: string | null;
  column_sequence_no?: number | null;
  mode?: string | null;
  display_name_1?: string | null;
  display_name_2?: string | null;
  display_name_3?: string | null;
  hcs_edischarge_summary_detail_id?: number | null;
  column_visibility?: boolean | null;
}
export interface IUomField {
  tab_name?: string | null | undefined;
  internal_tab_id?: string | null;
  tab_internal_control_id?: string | null;
  tab_column_rule_id?: number | null;
  column_rule_id?: number | null;
  column_internal_label_id?: string | null;
  column_internal_control_id?: string | null;
  column_sequence_no?: number | null;
  mode?: string | null;
  display_name_1?: string | null;
  display_name_2?: string | null;
  display_name_3?: string | null;
  hcs_edischarge_summary_detail_id?: number | null;
  column_visibility?: boolean | null;
}
export interface IPostFixField {
  tab_name?: string | null | undefined;
  internal_tab_id?: string | null;
  tab_internal_control_id?: string | null;
  tab_column_rule_id?: number | null;
  column_rule_id?: number | null;
  column_internal_label_id?: string | null;
  column_internal_control_id?: string | null;
  column_sequence_no?: number | null;
  mode?: string | null;
  display_name_1?: string | null;
  display_name_2?: string | null;
  display_name_3?: string | null;
  hcs_edischarge_summary_detail_id?: number | null;
  column_visibility?: boolean | null;
}
export interface IIsNumericField {
  tab_name?: string | null | undefined;
  internal_tab_id?: string | null;
  tab_internal_control_id?: string | null;
  tab_column_rule_id?: number | null;
  column_rule_id?: number | null;
  column_internal_label_id?: string | null;
  column_internal_control_id?: string | null;
  column_sequence_no?: number | null;
  mode?: string | null;
  display_name_1?: string | null;
  display_name_2?: string | null;
  display_name_3?: string | null;
  hcs_edischarge_summary_detail_id?: number | null;
  column_visibility?: boolean | null;
}
export interface IMethologyField {
  tab_name?: string | null | undefined;
  internal_tab_id?: string | null;
  tab_internal_control_id?: string | null;
  tab_column_rule_id?: number | null;
  column_rule_id?: number | null;
  column_internal_label_id?: string | null;
  column_internal_control_id?: string | null;
  column_sequence_no?: number | null;
  mode?: string | null;
  display_name_1?: string | null;
  display_name_2?: string | null;
  display_name_3?: string | null;
  hcs_edischarge_summary_detail_id?: number | null;
  column_visibility?: boolean | null;
}
export interface IStatusField {
  tab_name?: string | null | undefined;
  internal_tab_id?: string | null;
  tab_internal_control_id?: string | null;
  tab_column_rule_id?: number | null;
  column_rule_id?: number | null;
  column_internal_label_id?: string | null;
  column_internal_control_id?: string | null;
  column_sequence_no?: number | null;
  mode?: string | null;
  display_name_1?: string | null;
  display_name_2?: string | null;
  display_name_3?: string | null;
  hcs_edischarge_summary_detail_id?: number | null;
  column_visibility?: boolean | null;
}

export interface IHorizontalColumns {
  id: number | null;
  label: string | null;
  swt_name: string | null;
  width: number | null;
  name: string;
  swt_value?: boolean;
}
export interface IHorizontalColumnsPlayground {
  id: number | null;
  label: string | null;
  swt_name: string | null;
  width: number | null;
  name: string;
}

export interface IVertical {
  getData: () => {
    verticalData: Promise<INumericTextVertical>;
    sequence_no: Promise<IDragSeqProperty>;
  };
  addAdditionField: () => void;
}

export interface IIhorizontalRef {
  getStatusColumnValues: () => Promise<(string | true)[]>;
  AddData: () => void;
  rowData(): {
    cells: {
      swt_header: boolean;
      swt_investigation: string;
      swt_is_numeric: boolean;
      swt_methology: string;
      swt_postfix: string;
      swt_ref_range: string;
      swt_result: string;
      swt_sl: string;
      swt_status: true;
      swt_uom: string;
    };
    id: number;
  }[];
  columnsData():
    | {
        columns: IHorizontalColumns[];
      }
    | undefined;
  getData(checkValid: boolean): INumericTextHorizontal;
  rowFields(): {
    rowFields: FieldArrayWithId<INumericTextHorizontal, "rowData", "id">[];
  };
}
export interface IHorizontal {
  getData: INumericTextHorizontal | undefined;
  columnsData:
    | {
        columns: IHorizontalColumns[];
      }
    | undefined;
  rowData:
    | {
        cells: number[];
        id: number;
      }[]
    | undefined;
}

export interface IrowData {
  rowData: {
    id: number;
    cells: string[];
  }[];
}

export interface INumericRefData {
  test_component_reference_id: string;
  test_component_id: number;
  reference_id: string;
  ddl_age_from_stream: string;
  ddl_age_to_stream: string;
  txt_caption: string;
  txt_age_to: number;
  txt_age_from: number;
  ddl_gender_codes: string;
  txt_low_value: string;
  txt_high_value: string;
  ddl_reporting_uom: string | null;
  txt_range_label: string;
  ddl_range_label_alignment: string | null;
  swt_status: boolean;
  dt_active_from: string;
  dt_active_to: string;
  ddl_high_value_start_option: string | null;
  ddl_high_value_end_option: string | null;
  ddl_low_value_start_option: string | null;
  ddl_low_value_end_option: string | null;
  swt_instruction: boolean;
  tgl_btn_note_type: string;
  swt_print_special_instruction_normal: boolean;
  swt_print_on_report_normal: boolean;
  swt_view_on_test_result_entry_normal: boolean;
  txt_special_instruction_label_normal: string;
  swt_print_special_instruction_abnormal: boolean;
  swt_print_on_report_abnormal: boolean;
  swt_view_on_test_result_entry_abnormal: boolean;
  txt_special_instruction_label_abnormal: string;
  txt_description_normal: string;
  txt_description_abnormal: string;
}

export interface IAdditionalDetails {
  txt_description: string;
  txt_icd_10_code: string;
  txt_snomed_code: string;
  swt_print_investigation_name: boolean;
  txt_print_investigation_label: string;
  swt_print_methodlogy_on_report: boolean;
  swt_print_uom_on_report: boolean;
  txt_uom_label: string;
  swt_print_reference_range: boolean;
  swt_consultant_pathologist_1: boolean;
  txt_consultant_pathologist_1_label: string;
  swt_consultant_pathologist_1_print_name: boolean;
  swt_consultant_pathologist_1_print_degree: boolean;
  swt_consultant_pathologist_1_print_signature: boolean;
  swt_consultant_pathologist_2: boolean;
  txt_consultant_pathologist_2_label: string;
  swt_consultant_pathologist_2_print_name: boolean;
  swt_consultant_pathologist_2_print_degree: boolean;
  swt_consultant_pathologist_2_print_signature: boolean;
  swt_lab_technician: boolean;
  txt_lab_technician_label: string;
  swt_lab_technician_print_name: boolean;
  swt_lab_technician_print_degree: boolean;
  swt_lab_technician_print_signature: boolean;
  ddl_page_break: string;
  swt_print_icd_10_code: boolean;
  swt_print_snomed_code: boolean;
}
export interface IAdditionalDetailsData {
  FLAG: string;
  ddl_page_break: string;
  reference_id: number;
  swt_consultant_pathologist_1: boolean;
  swt_consultant_pathologist_1_print_degree: boolean;
  swt_consultant_pathologist_1_print_name: boolean;
  swt_consultant_pathologist_1_print_signature: boolean;
  swt_consultant_pathologist_2: boolean;
  swt_consultant_pathologist_2_print_degree: boolean;
  swt_consultant_pathologist_2_print_name: boolean;
  swt_consultant_pathologist_2_print_signature: boolean;
  swt_lab_technician: boolean;
  swt_lab_technician_print_degree: boolean;
  swt_lab_technician_print_name: boolean;
  swt_lab_technician_print_signature: boolean;
  swt_print_icd_10_code: boolean;
  swt_print_investigation_name: boolean;
  swt_print_methodology_on_report: boolean;
  swt_print_reference_range: boolean;
  swt_print_snomed_code: boolean;
  swt_print_uom_on_report: boolean;
  txt_consultant_pathologist_1_label: string | null;
  txt_consultant_pathologist_2_label: string | null;
  txt_description: string | null;
  txt_icd_10_code: string | null;
  txt_lab_technician_label: string | null;
  txt_print_investigation_label: string | null;
  txt_snomed_code: string | null;
  txt_uom_label: string | null;
}
export interface IGroupTypeData {
  reference_id?: string;
  ddl_uom?: string;
  txt_caption?: string | null;
  txt_sequence_no?: string | number | null;
  txt_line_code?: number | string;
  txt_display_name?: string;
  txt_print_name?: string;
  txt_short_name?: number | string;
  txt_item_icon_path?: string;
  swt_status?: boolean;
  swt_special_instruction?: boolean;
  txt_special_instruction?: string;
  swt_show_special_instruction?: boolean;
  txt_show_special_instruction_on_result?: string;
  ddl_gender_codes?: readonly (string | undefined)[];
  txt_age_from?: string;
  ddl_age_from_stream?: string;
  txt_age_to?: string;
  ddl_age_to_stream?: string;
  swt_instruction?: boolean;
  tgl_btn_note_type?: string | string[] | null;
  swt_print_special_instruction_normal?: boolean;
  swt_print_on_report_normal?: boolean;
  swt_view_on_test_result_entry_normal?: boolean;
  txt_special_instruction_label_normal?: string;
  txt_description_normal?: string;
}
export interface INavData {
  reference_id: number;
  reference_type: string;
  status_new: boolean;
  test_component: string;
  test_component_code: string;
  test_component_display_name: string;
  test_component_print_name: string;
}

export interface ISpecialInstruction {
  swt_instruction: boolean;
  tgl_btn_note_type: string | string[] | null;
  swt_print_special_instruction_normal: boolean;
  swt_print_on_report_normal: boolean;
  swt_view_on_test_result_entry_normal: boolean;
  txt_special_instruction_label_normal: string;
  swt_print_special_instruction_abnormal: boolean;
  swt_print_on_report_abnormal: boolean;
  swt_view_on_test_result_entry_abnormal: boolean;
  txt_special_instruction_label_abnormal: string;
  txt_description_normal: string;
  txt_description_abnormal: string;
  swt_show_remarks: boolean;
  tgl_btn_note_type_remarks: string | string[] | null;
  txt_remarks_label: string;
}
export interface IEchoTypeRef {
  getData(): { param: IEchoTestType; isValidated: boolean };
}
export interface ITabularTypeRef {
  getData(): { isValided: boolean };
}
// by satendra--26-02-2025
export interface IMultipleGroup {
  group_type_header_id: number;
  swt_status: boolean;
  swt_is_special_instruction: boolean;
  txt_special_instruction: string;
  swt_show_special_instruction: boolean;
  txt_show_special_instruction_on_result: string;
  txt_sequence_no: number | null;
  multiple_group_type: IMultipleGroupType[];
}
export interface IMultipleGroupType {
  group_type_header_id: number;
  group_type_line_id: number;
  txt_test_methodology_name: string;
  txt_sequence_no_list: number;
  atc_test_component_id: number;
  txt_test_display_name: string;
  swt_status: boolean;
}
export interface TestAgeGenderSegment {
  test_age_gender_segment_id: number;
  txt_caption: string;
  ddl_gender_codes: string;
  txt_age_from: number;
  txt_age_to: number;
  ddl_age_from_stream: string;
  ddl_age_to_stream: string;
  txt_sequence: number;
}
